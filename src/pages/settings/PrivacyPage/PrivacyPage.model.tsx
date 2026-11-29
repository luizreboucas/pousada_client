import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ApiError, errorMessage, StaleContextError } from '../../../api/api-error';
import { useServices } from '../../../app/services';
import { useSession } from '../../../app/session/session.model';
import { useLogout } from '../../../hooks/session/identity.model';
import { downloadBlob } from '../../../utils/download';

type Action = 'export' | 'download' | 'close' | 'withdraw';
const titles = { export: 'Solicitar exportação', download: 'Baixar exportação', close: 'Solicitar encerramento', withdraw: 'Desistir do encerramento' };
const exportStates = { queued: 'Na fila', building: 'Preparando', ready: 'Disponível para baixar', failed: 'Falhou', cancelled: 'Cancelada', expired: 'Expirada' };
const closureStates = { grace: 'Em carência', withdrawn: 'Encerramento retirado', awaiting_disposal: 'Aguardando destinação conforme a política' };
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const readinessLabels = {
  open_requests: 'Solicitações abertas', pending_bookings: 'Reservas pendentes', confirmed_bookings: 'Reservas confirmadas',
  pending_messages: 'Mensagens pendentes', uncertain_messages: 'Mensagens incertas', accepted_messages: 'Mensagens aceitas',
  running_simulations: 'Simulações em execução', active_turns: 'Atendimentos em execução', uncertain_turns: 'Atendimentos incertos',
};
const date = (value: string) => new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));

export function usePrivacyPage() {
  const tenant = useParams().tenantId ?? '';
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const snapshot = useSession();
  const { settings, session, queryClient } = useServices();
  const logout = useLogout();
  const liveTenant = useRef(tenant);
  useEffect(() => {
    liveTenant.current = tenant;
    return () => { liveTenant.current = ''; };
  }, [tenant]);
  const current = () => liveTenant.current === tenant && session.isCurrent(snapshot.revision);
  const [action, setAction] = useState<Action | null>(null);
  const [notice, setNotice] = useState('');
  const secret = useRef('');
  const exportIntent = useRef<string | null>(null);
  const closeIntent = useRef<string | null>(null);
  const hasTenant = uuid.test(tenant);
  const rawJob = params.get('exportacao') ?? '';
  const rawClosure = params.get('encerramento') ?? '';
  const jobId = uuid.test(rawJob) ? rawJob : '';
  const closureId = uuid.test(rawClosure) ? rawClosure : '';
  const active = !!snapshot.user && hasTenant;
  const inContext = snapshot.selected?.tenant.id === tenant;
  const key = ['session', snapshot.revision, 'tenant', tenant, 'privacy'];
  const job = useQuery({
    queryKey: [...key, 'export', jobId], enabled: active && !!jobId,
    queryFn: ({ signal }) => settings.exportStatus(tenant, jobId, signal),
    refetchInterval: (query) => query.state.data?.status === 'queued' || query.state.data?.status === 'building' ? 3500 : false,
  });
  const closure = useQuery({
    queryKey: [...key, 'closure', closureId], enabled: active && !!closureId,
    queryFn: ({ signal }) => settings.closureStatus(tenant, closureId, signal),
    refetchInterval: (query) => query.state.data?.status === 'grace' ? 30000 : false,
  });
  const showReadiness = !closureId || closure.data?.status === 'withdrawn';
  const readiness = useQuery({
    queryKey: [...key, 'readiness'], enabled: active && showReadiness,
    queryFn: ({ signal }) => settings.readiness(tenant, signal), refetchInterval: 30000,
  });
  const allowed = { export: (showReadiness && !!readiness.data && !readiness.isError) || (closure.data?.status === 'grace' && !closure.isError),
    download: job.data?.status === 'ready' && !job.isError,
    close: showReadiness && !!readiness.data && !readiness.isError, withdraw: closure.data?.status === 'grace' && !closure.isError };
  const putParam = (name: 'exportacao' | 'encerramento', id: string | null) => {
    setParams((old) => {
      const next = new URLSearchParams(old);
      if (id) next.set(name, id); else next.delete(name);
      return next;
    }, { replace: true });
  };
  const write = useMutation({
    mutationFn: async (input: { action: Action; reviewed: boolean }) => {
      const password = secret.current;
      secret.current = '';
      if (!active || !allowed[input.action] || !current()) throw new StaleContextError();
      switch (input.action) {
        case 'export': {
          exportIntent.current ??= crypto.randomUUID();
          const proof = await settings.confirmExport(tenant, { password, purpose: 'request_confirmation' });
          if (!current()) throw new StaleContextError();
          const result = await settings.requestExport(tenant, {
            client_request_key: exportIntent.current, confirmation_id: proof.id, confirmation_token: proof.token,
          });
          return { action: input.action, result };
        }
        case 'download': {
          const proof = await settings.confirmExport(tenant, { password, purpose: 'download_confirmation', job_id: jobId });
          if (!current()) throw new StaleContextError();
          const ticket = await settings.exportTicket(tenant, jobId, { confirmation_id: proof.id, confirmation_token: proof.token });
          if (!current()) throw new StaleContextError();
          const result = await settings.downloadExport(tenant, jobId, ticket);
          if (!current()) throw new StaleContextError();
          downloadBlob(result, `exportacao-${jobId}.zip`);
          return { action: input.action, result: null };
        }
        case 'close': {
          closeIntent.current ??= crypto.randomUUID();
          const result = await settings.confirmClosure(tenant, {
            client_request_key: closeIntent.current, password, human_reviewed: input.reviewed,
          });
          return { action: input.action, result };
        }
        case 'withdraw':
          return { action: input.action, result: await settings.withdraw(tenant, closureId, { password }) };
      }
    },
    onSuccess: (outcome) => {
      if (!current()) return;
      setAction(null);
      if (outcome.action === 'export') {
        exportIntent.current = null;
        putParam('exportacao', outcome.result.id);
        queryClient.setQueryData([...key, 'export', outcome.result.id], outcome.result);
        setNotice('Solicitação de exportação registrada.');
      } else if (outcome.action === 'close') {
        closeIntent.current = null;
        putParam('encerramento', outcome.result.id);
        if (inContext) session.clearContext();
        else queryClient.setQueryData([...key, 'closure', outcome.result.id], outcome.result);
        setNotice('Pedido registrado. Consulte o recibo e o prazo de carência nesta página.');
      } else if (outcome.action === 'withdraw') {
        queryClient.setQueryData([...key, 'closure', outcome.result.id], outcome.result);
        setNotice('Desistência registrada.');
      } else setNotice('Arquivo ZIP recebido.');
    },
    onError: (error, input) => {
      if (error instanceof ApiError && error.status === 409 && input.action === 'close' && current()) {
        void readiness.refetch();
      }
    },
  });
  const close = () => { secret.current = ''; setAction(null); };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!action || write.isPending || !allowed[action]) return;
    const form = new FormData(event.currentTarget);
    secret.current = String(form.get('password') ?? '');
    event.currentTarget.reset();
    write.mutate({ action, reviewed: form.has('reviewed') });
  };
  const facts = readiness.data ? {
    ...readiness.data.reservations, ...readiness.data.messages, ...readiness.data.agents,
  } : null;
  return {
    user: snapshot.user, hasTenant, inContext, tenant, logout, action, notice, readiness, job, closure, jobId, closureId, allowed,
    login: `/entrar?${new URLSearchParams({ retorno: location.pathname + location.search })}`,
    open: (next: Action) => { secret.current = ''; setNotice(''); write.reset(); setAction(next); },
    close, submit, pending: write.isPending, title: action ? titles[action] : '',
    error: write.error instanceof ApiError && write.error.status === 409 && action === 'close'
      ? 'A empresa possui pendências ou outro encerramento em andamento. Consulte o estado atualizado.'
      : write.error ? errorMessage(write.error) : '',
    facts: facts ? Object.entries(facts).map(([name, present]) => ({ name: readinessLabels[name as keyof typeof readinessLabels], present })) : [],
    jobState: job.data ? exportStates[job.data.status] : '',
    jobDeadline: job.data ? date(job.data.deadline_at) : '',
    jobExpiry: job.data?.expires_at ? date(job.data.expires_at) : '',
    closureState: closure.data ? closureStates[closure.data.status] : '',
    grace: closure.data ? date(closure.data.grace_until) : '',
    showReadiness,
    consult: (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const target = String(data.get('target')) === 'encerramento' ? 'encerramento' : 'exportacao';
      const id = String(data.get('id') ?? '').trim();
      if (uuid.test(id)) putParam(target, id);
    },
  };
}
