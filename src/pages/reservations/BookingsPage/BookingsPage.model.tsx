import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import type { components } from '../../../api/contracts/generated';
import { useScope } from '../../../app/scope/scope';
import { useServices, type Services } from '../../../app/services';
import { ApiError, errorMessage, StaleContextError } from '../../../api/api-error';
import { catalogPageSize } from '../../../api/catalog/catalog.api';
import { formatRate, units } from '../../catalog/CatalogPage/catalog-form';
import { periodLabel } from '../../../hooks/reservations/period';
import { explainOperationError, initialItems, operationPending, parseBooking, type Booking, type Draft, type Item, type Request } from './booking-form';

type S = components['schemas'];
type Editor = Draft | { mode: 'request' } | { mode: 'close-request'; request: Request } | { mode: 'cancel'; booking: Booking };
const sessionOperations = new WeakMap<Services['session'], { revision: number; operationId: string; intents: Map<string, string> }>();

function tracking(session: Services['session'], revision: number) {
  const existing = sessionOperations.get(session);
  if (existing?.revision === revision) return existing;
  const next = { revision, operationId: '', intents: new Map<string, string>() };
  sessionOperations.set(session, next);
  return next;
}

type Command = (key: string) => Promise<S['OperationAccepted']>;
const requestLabels = { open: 'Aberta', closed: 'Encerrada', converted: 'Convertida' };
const bookingLabels = { pending: 'Pendente', confirmed: 'Confirmada', cancelled: 'Cancelada' };
const titles = {
  create: 'Criar reserva', amend: 'Alterar reserva', confirm: 'Confirmar reserva', cancel: 'Cancelar reserva',
  request: 'Abrir solicitação', 'close-request': 'Encerrar solicitação',
};

export function useBookingsPage() {
  const scope = useScope();
  const { reservations, conversations, catalog, session, queryClient } = useServices();
  const property = { tenantId: scope.tenant.id, propertyId: scope.property.id };
  const timezone = scope.property.timezone;
  const root = [...scope.queryKey, 'bookings'];
  const agenda = [...scope.queryKey, 'agenda'];
  const role = scope.authorization.membership.role;
  const canRead = role !== 'finance';
  const canManage = role === 'owner' || role === 'manager';
  const [tab, setTab] = useState<'bookings' | 'requests'>('bookings');
  const [selected, setSelected] = useState('');
  const [editor, setEditor] = useState<Editor | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const nextItem = useRef(0);
  const nextPart = useRef(0);
  const [validation, setValidation] = useState('');
  const [review, setReview] = useState<{ body: S['BookingData']; result: S['TermsPreview'] } | null>(null);
  const [operationId, setOperationId] = useState(() => sessionOperations.get(session)?.revision === scope.revision
    ? sessionOperations.get(session)!.operationId : '');
  const handled = useRef<string | null>(null);
  const bookingList = useInfiniteQuery({
    queryKey: [...root, 'list'], initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam, signal }) => reservations.bookings(property, pageParam, signal),
    getNextPageParam: (page) => page.next_after_id ?? undefined, enabled: canRead && tab === 'bookings',
  });
  const requestList = useInfiniteQuery({
    queryKey: [...root, 'requests'], initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam, signal }) => reservations.requests(property, pageParam, signal),
    getNextPageParam: (page) => page.next_after_id ?? undefined, enabled: canRead && tab === 'requests',
  });
  const operation = useQuery({
    queryKey: [...root, 'operation', operationId], enabled: !!operationId && canRead,
    queryFn: ({ signal }) => reservations.operation(property, operationId, signal),
    refetchInterval: (query) => operationPending(query.state.data) ? 1500 : false,
  });
  const busyOperation = !!operationId && operationPending(operation.data);
  const bookingId = selected || operation.data?.accepted_result?.booking_id || '';
  const detail = useQuery({
    queryKey: [...root, 'detail', bookingId], enabled: !!bookingId && canRead && tab === 'bookings',
    queryFn: ({ signal }) => reservations.booking(property, bookingId, signal),
  });
  const communications = useInfiniteQuery({
    queryKey: [...root, 'communications', bookingId], enabled: !!bookingId && canRead && tab === 'bookings',
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam, signal }) => reservations.communications(property, bookingId, pageParam, signal),
    getNextPageParam: (page) => page.next_after_id ?? undefined, refetchInterval: 10000,
  });
  const operationData = operation.data;
  useEffect(() => {
    if (!operationData || operationPending(operationData) || handled.current === operationData.current_event_id) return;
    if (!session.isCurrent(scope.revision)) return;
    handled.current = operationData.current_event_id;
    const key = scope.queryKey;
    void queryClient.invalidateQueries({ queryKey: [...key, 'bookings'], predicate: (query) => query.queryKey[key.length + 1] !== 'operation' });
    void queryClient.invalidateQueries({ queryKey: [...key, 'agenda'] });
  }, [operationData, queryClient, scope, session]);

  const draft = editor && (editor.mode === 'create' || editor.mode === 'amend' || editor.mode === 'confirm') ? editor : null;
  const contacts = useQuery({
    queryKey: [...root, 'contacts'], enabled: canRead && scope.authorization.permissions.read_conversations,
    queryFn: ({ signal }) => conversations.contacts(property.tenantId, signal),
  });
  const resources = useInfiniteQuery({
    queryKey: [...root, 'form-resources'], enabled: !!draft, initialPageParam: 0,
    queryFn: ({ pageParam, signal }) => catalog.resources.list(property, pageParam, signal),
    getNextPageParam: (page, _, offset) => page.length === catalogPageSize ? offset + page.length : undefined,
  });
  const services = useInfiniteQuery({
    queryKey: [...root, 'form-services'], enabled: !!draft, initialPageParam: 0,
    queryFn: ({ pageParam, signal }) => catalog.services.list(property, pageParam, signal),
    getNextPageParam: (page, _, offset) => page.length === catalogPageSize ? offset + page.length : undefined,
  });
  const rates = useInfiniteQuery({
    queryKey: [...root, 'form-rates'], enabled: !!draft, initialPageParam: 0,
    queryFn: ({ pageParam, signal }) => catalog.rates.list(property, pageParam, signal),
    getNextPageParam: (page, _, offset) => page.length === catalogPageSize ? offset + page.length : undefined,
  });
  const policies = useInfiniteQuery({
    queryKey: [...root, 'form-policies'], enabled: !!draft, initialPageParam: 0,
    queryFn: ({ pageParam, signal }) => catalog.policies.list(property, pageParam, signal),
    getNextPageParam: (page, _, offset) => page.length === catalogPageSize ? offset + page.length : undefined,
  });
  const preview = useMutation({
    mutationFn: (body: S['BookingData']) => reservations.preview(property, body),
    onSuccess: (result, body) => { if (session.isCurrent(scope.revision)) setReview({ body, result }); },
  });
  const write = useMutation({
    mutationFn: ({ action, body, command }: { action: string; body: unknown; command: Command }) => {
      if (!session.isCurrent(scope.revision)) throw new StaleContextError();
      const fingerprint = JSON.stringify([action, body]);
      const { intents } = tracking(session, scope.revision);
      const key = intents.get(fingerprint) ?? crypto.randomUUID();
      intents.set(fingerprint, key);
      return command(key);
    },
    onSuccess: (accepted, variables) => {
      if (!session.isCurrent(scope.revision)) return;
      const state = tracking(session, scope.revision);
      state.intents.delete(JSON.stringify([variables.action, variables.body]));
      state.operationId = accepted.operation_id;
      setEditor(null);
      setOperationId(accepted.operation_id);
      if (variables.action === 'create') { setSelected(''); setTab('bookings'); }
    },
    onError: (error) => {
      if (session.isCurrent(scope.revision) && error instanceof ApiError && error.status === 409) {
        void queryClient.invalidateQueries({ queryKey: root });
        void queryClient.invalidateQueries({ queryKey: agenda });
      }
    },
  });
  const retry = useMutation({
    mutationFn: () => {
      if (!session.isCurrent(scope.revision)) throw new StaleContextError();
      return reservations.retry(property, operationId, { expected_event_id: operation.data!.current_event_id });
    },
    onSuccess: () => { if (session.isCurrent(scope.revision)) void operation.refetch(); },
  });
  const mutate = (action: string, body: unknown, command: Command) => write.mutate({ action, body, command });
  const open = (value: Editor) => {
    if (busyOperation || write.isPending) return;
    const lines = initialItems('booking' in value ? value.booking : undefined, timezone);
    nextItem.current = lines.length;
    nextPart.current = Math.max(0, ...lines.map((line) => line.parts.length));
    setItems(lines);
    setValidation('');
    setReview(null);
    preview.reset();
    write.reset();
    setEditor(value);
  };
  const inspect = (form: HTMLFormElement) => {
    if (!draft || !form.reportValidity() || write.isPending || preview.isPending) return;
    try {
      const body = parseBooking(new FormData(form), items, draft);
      setValidation('');
      setReview(null);
      preview.mutate(body);
    } catch (error) {
      setValidation(error instanceof Error ? error.message : 'Revise a proposta.');
    }
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editor || busyOperation || write.isPending || preview.isPending) return;
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? '').trim();
    try {
      setValidation('');
      if (editor.mode === 'request' && canRead) {
        const body: Omit<S['CreateRequestInput'], 'client_operation_key'> = {
          contact_id: value('contact'), notes: value('notes'), missing_fields: [],
          requested_dates: value('dates') ? { stay: value('dates') } : {},
        };
        if (!body.contact_id) throw new Error('Selecione o contato.');
        mutate('request', body, (key) => reservations.createRequest(property, { ...body, client_operation_key: key }));
        return;
      }
      if (editor.mode === 'close-request' && canRead) {
        const { id, version } = editor.request;
        const body = { expected_version: version, reason: value('reason') };
        if (!body.reason) throw new Error('Informe o motivo.');
        mutate(`close:${id}`, body, (key) => reservations.closeRequest(property, id, { ...body, client_operation_key: key }));
        return;
      }
      if (!canManage) return;
      if (editor.mode === 'cancel') {
        const { id, version } = editor.booking;
        const body = { expected_version: version, reason: value('reason') };
        if (!body.reason) throw new Error('Informe o motivo.');
        mutate(`cancel:${id}`, body, (key) => reservations.cancel(property, id, { ...body, client_operation_key: key }));
        return;
      }
      if (!draft) return;
      const proposal = parseBooking(form, items, draft);
      if (!review?.result.terms || JSON.stringify(review.body) !== JSON.stringify(proposal)) {
        throw new Error('Consulte a prévia atual desta proposta antes de salvar.');
      }
      const expected_terms_hash = review.result.terms.terms_hash;
      if (editor.mode === 'create') {
        mutate('create', proposal, (key) => reservations.create(property, { ...proposal, client_operation_key: key }));
        return;
      }
      const current = draft.booking!;
      const approval = editor.mode === 'confirm' || current.status === 'confirmed';
      if (approval && review.result.blockers.length) throw new Error('Resolva as pendências da prévia antes de confirmar.');
      const reason = value('acceptance');
      if (approval && !reason) throw new Error('Registre o motivo e a evidência do aceite do hóspede.');
      const acceptance = approval ? { kind: 'manual_record' as const, reason } : null;
      const expected_version = current.version;
      if (editor.mode === 'confirm' && acceptance && proposal.conditions) {
        const body = { expected_version, expected_terms_hash, conditions: proposal.conditions, acceptance };
        mutate(`confirm:${current.id}`, body, (key) => reservations.confirm(property, current.id, { ...body, client_operation_key: key }));
      } else {
        const body = { ...proposal, expected_version, expected_terms_hash: approval ? expected_terms_hash : null, acceptance };
        mutate(`amend:${current.id}`, body, (key) => reservations.amend(property, current.id, { ...body, client_operation_key: key }));
      }
    } catch (error) {
      setValidation(error instanceof Error ? error.message : 'Revise os dados.');
    }
  };

  const resourceRows = resources.data?.pages.flat() ?? [];
  const serviceRows = services.data?.pages.flat() ?? [];
  const rateRows = rates.data?.pages.flat() ?? [];
  const policyRows = policies.data?.pages.flat() ?? [];
  const contactName = (id: string) => contacts.data?.find((contact) => contact.id === id)?.display_name || `Contato ${id.slice(0, 8)}`;
  const patch = (key: number, fn: (item: Item) => Item) => setItems((current) => current.map((item) => item.key === key ? fn(item) : item));
  const totalParts = items.reduce((sum, item) => sum + item.parts.length, 0);
  const currentBooking = detail.data;
  const policyDefaults = draft?.booking?.terms.conditions.policy_reviews ?? [];
  const policyChoices = policyRows.filter((policy) => policy.status === 'published' ||
    policyDefaults.some((value) => value.id === policy.id && value.version === policy.version));
  const priorPolicies = policyDefaults.filter((value) => !policyChoices.some((row) => row.id === value.id && row.version === value.version));
  return {
    canRead, canManage, tab, setTab, bookingList, requestList, detail, communications, bookingId, setSelected,
    bookings: bookingList.data?.pages.flatMap((page) => page.items).map((booking) => ({ ...booking, state: bookingLabels[booking.status] })) ?? [],
    requests: requestList.data?.pages.flatMap((page) => page.items).map((request) => ({ request, contact: contactName(request.contact_id), state: requestLabels[request.status] })) ?? [],
    bookingSummary: currentBooking ? {
      ...currentBooking, state: bookingLabels[currentBooking.status], total: formatRate(currentBooking.total_minor, currentBooking.currency),
      periods: currentBooking.items.map((item) => ({ id: item.id, name: item.description, period: periodLabel(item.period, timezone) })),
      payment: currentBooking.terms.conditions.payment_requirement === 'required' ? 'Exigido'
        : currentBooking.terms.conditions.payment_requirement === 'none' ? 'Sem exigência registrada' : 'A revisar',
    } : null,
    messages: communications.data?.pages.flatMap((page) => page.items).map((message) => ({
      id: message.id, kind: message.kind,
      failed: ['failed', 'undelivered', 'uncertain'].includes(message.delivery_status ?? '') || ['failed', 'manual_action'].includes(message.effective_preparation_status),
      status: message.delivery_status ?? message.effective_preparation_status,
    })) ?? [],
    operation, operationId, busyOperation, retry, showRetry: operation.data?.effective_status === 'failed',
    operationMessage: operation.data?.logical_status === 'blocked' ? explainOperationError(operation.data.safe_error_code ?? 'blocked')
      : operation.data?.logical_status === 'succeeded' ? 'Operação concluída.' : operation.data?.effective_status === 'failed'
        ? 'O processamento falhou. É possível tentar novamente com a operação original.' : 'Operação recebida. Aguardando processamento.',
    contacts, contactName, editor, draft, title: editor ? titles[editor.mode] : '', open, close: () => setEditor(null), submit, inspect,
    error: validation || (write.error instanceof ApiError && [0, 503].includes(write.error.status)
      ? 'O resultado é incerto. Repita o envio com os mesmos dados para recuperar a operação original.'
      : write.error ? errorMessage(write.error) : preview.error ? errorMessage(preview.error) : ''),
    pending: write.isPending || preview.isPending, preview: review ? {
      total: review.result.terms ? formatRate(review.result.terms.total_minor, review.result.terms.currency) : null,
      blockers: review.result.blockers.map(explainOperationError),
    } : null,
    needsAcceptance: editor?.mode === 'confirm' || (editor?.mode === 'amend' && editor.booking?.status === 'confirmed'),
    resourceRows, serviceRows, units,
    referenceQueries: [{ label: 'recursos', query: resources }, { label: 'serviços', query: services },
      { label: 'tarifas', query: rates }, { label: 'políticas', query: policies }],
    rateRows: rateRows.filter((rate) => rate.status === 'published').map((rate) => ({ value: `${rate.id}:${rate.version}`,
      label: `${formatRate(rate.amount_minor, rate.currency)} · ${units[rate.price_unit]} · ${rate.valid_from ?? 'sem início'} · ${rate.id.slice(0, 8)}` })),
    policyChoices, priorPolicies, policyDefaults, timezone, items,
    itemEditors: items.map((item, index) => {
      const prefix = `item-${item.key}-`;
      const offers = [
        ...resourceRows.filter((row) => row.status === 'available' || item.target === `resource:${row.id}`)
          .map((row) => ({ value: `resource:${row.id}`, name: `Recurso · ${row.name}` })),
        ...serviceRows.filter((row) => row.status === 'available' || item.target === `service:${row.id}`)
          .map((row) => ({ value: `service:${row.id}`, name: `Serviço · ${row.name}` })),
      ];
      if (item.target && !offers.some((offer) => offer.value === item.target)) {
        offers.push({ value: item.target, name: draft?.booking?.items[index]?.description || 'Oferta atual' });
      }
      return { ...item, prefix, offers, number: index + 1,
        partEditors: item.parts.map((part) => ({ ...part, prefix: `${prefix}part-${part.key}-`,
          rate: part.rate_rule_id && part.rate_version ? `${part.rate_rule_id}:${part.rate_version}` : '',
          amount: Number.isSafeInteger(part.unit_amount_minor) ? part.unit_amount_minor : undefined,
          billing: Number.isSafeInteger(part.billing_units) ? part.billing_units : undefined,
          quote: part.quote_valid_until ? new Date(part.quote_valid_until).toISOString().slice(0, -1) : '',
        })),
      };
    }),
    addItem: () => {
      if (items.length >= 32 || totalParts >= 128) return;
      const key = nextItem.current++;
      setItems((current) => [...current, { key, target: '', basis: '', start: '', end: '', quantity: 1, partySize: null, parts: [{ key: 0 }] }]);
    },
    removeItem: (key: number) => setItems((current) => current.length > 1 ? current.filter((item) => item.key !== key) : current),
    setTarget: (key: number, target: string) => {
      const [type, id] = target.split(':');
      const resource = resourceRows.find((row) => row.id === id);
      const service = serviceRows.find((row) => row.id === id);
      const inventory = service?.inventory_resource_id ? resourceRows.find((row) => row.id === service.inventory_resource_id) : null;
      patch(key, (item) => ({ ...item, target, basis: type === 'resource' ? resource?.occupancy_basis ?? ''
        : inventory?.occupancy_basis ?? (service?.requires_schedule ? 'time_slot' : ''), start: '', end: '' }));
    },
    setBasis: (key: number, basis: Item['basis']) => patch(key, (item) => ({ ...item, basis, start: '', end: '' })),
    setPartOrigin: (key: number, partKey: number, origin: S['PriceOrigin']) => patch(key, (item) => ({
      ...item, parts: item.parts.map((part) => part.key === partKey ? { ...part, origin } : part),
    })),
    addPart: (key: number) => {
      if (totalParts >= 128) return;
      const part = nextPart.current++;
      patch(key, (item) => ({ ...item, parts: [...item.parts, { key: part }] }));
    },
    removePart: (key: number, partKey: number) => patch(key, (item) => ({ ...item,
      parts: item.parts.length > 1 ? item.parts.filter((part) => part.key !== partKey) : item.parts })),
  };
}
