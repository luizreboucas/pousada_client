import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import type { components } from '../../../api/contracts/generated';
import type { PeriodInput } from '../../../api/reservations/reservations.api';
import { ApiError, errorMessage, StaleContextError } from '../../../api/api-error';
import { useScope } from '../../../app/scope/scope';
import { useServices } from '../../../app/services';
import { dateInZone, periodFields, periodLabel, readPeriod, shiftDate } from '../../../hooks/reservations/period';

type S = components['schemas'];
type Resource = S['AgendaResource'];
type Editor = { mode: 'create' | 'edit' | 'release' | 'availability'; resource: Resource; id?: string };
const kindLabels = { maintenance: 'Manutenção', internal: 'Bloqueio interno', booking: 'Reserva' };
const statusLabels = { blocked: 'Bloqueado', reserved: 'Reservado', held: 'Retido', released: 'Liberado', expired: 'Expirado' };

export function useAgendaPage() {
  const scope = useScope();
  const { reservations, session, queryClient } = useServices();
  const property = { tenantId: scope.tenant.id, propertyId: scope.property.id };
  const timezone = scope.property.timezone;
  const role = scope.authorization.membership.role;
  const canManage = role === 'owner' || role === 'manager';
  const [start, setStart] = useState(() => dateInZone(new Date(), timezone));
  const [editor, setEditor] = useState<Editor | null>(null);
  const [validation, setValidation] = useState('');
  const [availabilityDraft, setAvailabilityDraft] = useState<{ resource: string; period: PeriodInput; quantity: number } | null>(null);
  const agendaKey = [...scope.queryKey, 'agenda'];
  const agenda = useInfiniteQuery({
    queryKey: [...agendaKey, start],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam, signal }) => reservations.agenda(property, start, pageParam, signal),
    getNextPageParam: (page) => page.next_after_resource_id ?? undefined,
  });
  const block = useQuery({
    queryKey: [...agendaKey, 'block', editor?.id],
    queryFn: ({ signal }) => reservations.block(property, editor!.id!, signal),
    enabled: !!editor?.id,
    staleTime: 0,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
  const availability = useQuery({
    queryKey: [...agendaKey, 'availability', availabilityDraft],
    queryFn: ({ signal }) => reservations.availability(property, availabilityDraft!.resource, availabilityDraft!.period, availabilityDraft!.quantity, signal),
    enabled: !!availabilityDraft,
    gcTime: 0,
  });
  const save = useMutation({
    mutationFn: async (data: FormData) => {
      if (!session.isCurrent(scope.revision)) throw new StaleContextError();
      if (!canManage || !editor) throw new ApiError(403, 'forbidden', 'Sem permissão para alterar a agenda.');
      if (editor.mode === 'release' && block.data) return reservations.releaseBlock(property, block.data.id, { expected_version: block.data.version });
      const value = (key: string) => String(data.get(key) ?? '').trim();
      const period = readPeriod(editor.resource.basis, value('start'), value('end'));
      const quantity = Number(value('quantity'));
      const reason = value('reason');
      if (editor.mode === 'edit' && block.data) {
        return reservations.editBlock(property, block.data.id, { period, quantity, reason, expected_version: block.data.version });
      }
      return reservations.createBlock(property, {
        resource_id: editor.resource.id, kind: value('kind') === 'maintenance' ? 'maintenance' : 'internal', period, quantity, reason,
      });
    },
    onSuccess: async () => {
      if (!session.isCurrent(scope.revision)) return;
      setEditor(null);
      await queryClient.invalidateQueries({ queryKey: agendaKey });
    },
    onError: async (error) => {
      if (session.isCurrent(scope.revision) && error instanceof ApiError && [0, 409, 503].includes(error.status)) {
        await queryClient.invalidateQueries({ queryKey: [...agendaKey, start] });
      }
    },
  });
  const open = (mode: Editor['mode'], resource: Resource, id?: string) => {
    save.reset();
    setValidation('');
    setAvailabilityDraft(null);
    setEditor({ mode, resource, id });
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editor || save.isPending || (editor.id && (!block.data || block.isError || block.isFetching))) return;
    if (editor.mode === 'create' && save.error instanceof ApiError && [0, 503].includes(save.error.status)) return;
    if (editor.mode === 'release') { save.mutate(new FormData()); return; }
    const form = new FormData(event.currentTarget);
    try {
      const period = readPeriod(editor.resource.basis, String(form.get('start')), String(form.get('end')));
      const quantity = Number(form.get('quantity'));
      if (!Number.isInteger(quantity) || quantity < 1) throw new Error('Informe uma quantidade inteira positiva.');
      if (editor.mode !== 'availability' && !String(form.get('reason') ?? '').trim()) throw new Error('Informe o motivo do bloqueio.');
      setValidation('');
      if (editor.mode === 'availability') {
        if (availabilityDraft && JSON.stringify(availabilityDraft.period) === JSON.stringify(period) && availabilityDraft.quantity === quantity) {
          void availability.refetch();
        } else setAvailabilityDraft({ resource: editor.resource.id, period, quantity });
      } else save.mutate(form);
    } catch (error) {
      setValidation(error instanceof Error ? error.message : 'Verifique o período.');
    }
  };

  const days = Array.from({ length: 7 }, (_, index) => {
    const date = shiftDate(start, index);
    const label = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC', weekday: 'short', day: '2-digit', month: '2-digit' })
      .format(new Date(`${date}T12:00:00Z`));
    return { date, label };
  });
  const overlaps = (period: S['ObservedAllocation']['period'], day: string) => {
    const fields = periodFields(period, timezone)!;
    if (fields.basis === 'stay_date') return fields.start <= day && day < fields.end;
    return fields.start.slice(0, 10) <= day && (fields.end.slice(0, 10) > day ||
      (fields.end.slice(0, 10) === day && !/T00:00:00(?:\.0+)?[+-]/.test(fields.end)));
  };
  const fields = block.data && editor?.id === block.data.id ? periodFields(block.data.period, timezone) : null;
  return {
    start, setStart: (date: string) => { if (/^\d{4}-\d{2}-\d{2}$/.test(date)) setStart(date); },
    shift: (days: number) => setStart((date) => shiftDate(date, days)),
    timezone, canManage, canReadBookings: role !== 'finance', days, agenda, editor, block, availability,
    availabilityVisible: !!availabilityDraft,
    rows: agenda.data?.pages.flatMap((page) => page.resources).map((resource) => ({
      resource,
      cells: days.map(({ date }) => ({
        date,
        free: resource.segments.filter((segment) => overlaps(segment.period, date)).reduce<number | null>(
          (min, segment) => min === null ? segment.free : Math.min(min, segment.free), null),
        allocations: resource.allocations.filter((item) => overlaps(item.period, date)).map((item) => ({
          id: item.id, label: `${kindLabels[item.kind]} · ${statusLabels[item.effective_status]}`,
          period: periodLabel(item.period, timezone),
          editable: canManage && item.kind !== 'booking' && item.effective_status === 'blocked',
        })),
      })),
    })) ?? [],
    form: {
      start: fields?.start ?? (editor?.resource.basis === 'stay_date' ? start : ''),
      end: fields?.end ?? (editor?.resource.basis === 'stay_date' ? shiftDate(start, 1) : ''),
      quantity: block.data?.quantity ?? 1,
      reason: block.data?.reason ?? '',
    },
    error: validation || (save.error instanceof ApiError && save.error.status === 409
      ? 'A capacidade ou a versão mudou. A agenda foi atualizada. Revise a disponibilidade antes de tentar novamente.'
      : save.error instanceof ApiError && [0, 503].includes(save.error.status) && editor?.mode === 'create'
        ? 'O resultado do bloqueio é incerto. Confira a agenda antes de enviar novamente.'
        : save.error ? errorMessage(save.error) : ''),
    pending: save.isPending,
    submitDisabled: !!editor?.id && (!block.data || block.isError || block.isFetching),
    open, close: () => { setEditor(null); setAvailabilityDraft(null); }, submit,
    title: editor?.mode === 'edit' ? 'Editar bloqueio' : editor?.mode === 'release' ? 'Liberar bloqueio'
      : editor?.mode === 'availability' ? 'Consultar disponibilidade' : 'Criar bloqueio',
  };
}
