import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useInfiniteQuery, useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { useServices } from '../../../app/services';
import { useScope } from '../../../app/scope/scope';
import { useSession } from '../../../app/session/session.model';
import { errorMessage, ApiError } from '../../../api/api-error';
import type { ConversationAction } from '../../../api/conversations/conversations.api';
import { conversationKeys } from '../../../hooks/conversations/conversations.keys';
import { formatDate, formatTime, initials, roleLabels } from '../../../utils/format';
import { conversationState } from '../../../utils/conversations';
import type { ComposerDraft } from '../../../components/conversations/Composer/Composer.model';

export function useConversationsPage() {
  const { conversations: api, tenancy, session } = useServices();
  const user = useSession().user!;
  const scope = useScope();
  const client = useQueryClient();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [queue, setQueue] = useState<'all' | 'waiting' | 'mine'>('all');
  const [mobilePane, setMobilePane] = useState<'list' | 'chat'>('list');
  const [showContext, setShowContext] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, ComposerDraft>>({});
  const [dialogAction, setDialogAction] = useState<ConversationAction | 'transfer' | null>(null);
  const history = useRef<HTMLDivElement>(null);
  const nearBottom = useRef(true);
  const contextButton = useRef<HTMLButtonElement>(null);
  const selectedId = params.get('conversa') ?? '';
  const enabled = scope.authorization.permissions.read_conversations;
  const list = useInfiniteQuery({
    queryKey: conversationKeys.list(scope),
    queryFn: ({ pageParam, signal }) => api.list(scope.tenant.id, pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (last, pages) => last.length === 50 ? pages.length * 50 : undefined,
    enabled,
    refetchInterval: 15_000,
    staleTime: 10_000,
  });
  const contacts = useQuery({ queryKey: [...scope.queryKey, 'contacts'], queryFn: ({ signal }) => api.contacts(scope.tenant.id, signal), enabled, staleTime: 30_000 });
  const channels = useQuery({ queryKey: [...scope.queryKey, 'channels'], queryFn: ({ signal }) => api.channels(scope.tenant.id, signal), enabled, staleTime: 30_000 });
  const all = useMemo(() => [...new Map((list.data?.pages.flat() ?? []).map((item) => [item.id, item])).values()], [list.data]);
  const identityMap = useMemo(() => new Map(contacts.data?.flatMap((contact) => contact.identities.map((identity) => [identity.id, { contact, identity }] as const)) ?? []), [contacts.data]);
  const previews = useQueries({
    queries: all.map((conversation) => ({
      queryKey: [...conversationKeys.all(scope), conversation.id, 'preview', conversation.updated_at],
      queryFn: ({ signal }: { signal: AbortSignal }) => api.messages(scope.tenant.id, conversation.id, undefined, signal, 1),
      staleTime: Infinity,
      gcTime: 60_000,
      enabled,
    })),
  });
  const rows = all.map((conversation, index) => {
    const person = identityMap.get(conversation.contact_identity_id);
    const name = person?.contact.display_name || person?.identity.external_contact_id || 'Contato';
    const preview = previews[index]?.data?.items[0];
    return {
      ...conversation,
      name, initials: initials(name), phone: person?.identity.external_contact_id ?? '',
      state: conversationState(conversation, scope.authorization.membership.id),
      time: formatTime(conversation.last_message_at, scope.property.timezone),
      preview: preview ? preview.body || 'Anexo' : previews[index]?.isError ? 'Histórico indisponível' : 'Carregando mensagem…',
      previewAuthor: preview?.direction === 'internal' ? 'Nota interna: ' : preview?.author_type === 'agent' ? 'Assistente: ' : preview?.author_type === 'member' ? 'Equipe: ' : '',
      channel: channels.data?.find((channel) => channel.id === conversation.channel_id),
    };
  });
  const normalized = search.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
  const visibleRows = rows.filter((row) => (queue === 'all' || queue === 'waiting' && row.mode === 'waiting_human' && row.status === 'open' || queue === 'mine' && row.mode === 'human' && row.assigned_membership_id === scope.authorization.membership.id && row.status === 'open')
    && `${row.name} ${row.phone} ${row.preview}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').includes(normalized));
  const activeId = selectedId || visibleRows[0]?.id || '';
  const selectedRow = rows.find((row) => row.id === activeId);
  const detail = useQuery({ queryKey: conversationKeys.detail(scope, activeId), queryFn: ({ signal }) => api.detail(scope.tenant.id, activeId, signal), enabled: enabled && !!activeId, staleTime: 4_000, refetchInterval: 5_000 });
  const messages = useInfiniteQuery({
    queryKey: conversationKeys.messages(scope, activeId),
    queryFn: ({ pageParam, signal }) => api.messages(scope.tenant.id, activeId, pageParam, signal),
    initialPageParam: undefined as number | undefined,
    getNextPageParam: (last) => last.next_before_sequence ?? undefined,
    enabled: enabled && !!activeId,
    staleTime: 4_000,
    refetchInterval: 5_000,
  });
  const historyMessages = [...new Map((messages.data?.pages.flatMap((page) => page.items) ?? []).map((message) => [message.id, message])).values()].sort((a, b) => a.sequence - b.sequence);
  const lastSequence = historyMessages.at(-1)?.sequence;
  useEffect(() => {
    nearBottom.current = true;
    setShowContext(false);
  }, [activeId]);
  useEffect(() => {
    if (nearBottom.current && history.current) history.current.scrollTop = history.current.scrollHeight;
  }, [activeId, lastSequence]);
  useEffect(() => {
    if (!showContext) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setShowContext(false); contextButton.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [showContext]);
  const members = useQuery({ queryKey: [...scope.queryKey, 'members'], queryFn: ({ signal }) => tenancy.members(scope.tenant.id, signal), enabled: dialogAction === 'transfer' && scope.authorization.permissions.read_team });
  const control = useMutation({
    mutationFn: async ({ action, target }: { action: ConversationAction | 'transfer'; target?: string }) => {
      if (!detail.data || detail.isError) throw new ApiError(409, 'conflict', 'Atualize a conversa antes de continuar.');
      const version = { expected_control_version: detail.data.control_version };
      return action === 'transfer'
        ? api.transfer(scope.tenant.id, activeId, { ...version, target_membership_id: target! })
        : api.control(scope.tenant.id, activeId, action, version);
    },
    onSuccess: () => { if (session.isCurrent(scope.revision)) setDialogAction(null); },
    onSettled: () => { if (session.isCurrent(scope.revision)) void client.invalidateQueries({ queryKey: conversationKeys.all(scope) }); },
  });
  const state = detail.data ? conversationState(detail.data, scope.authorization.membership.id) : selectedRow?.state;
  const canHandle = scope.authorization.permissions.handle_conversations;
  const canReply = canHandle && !detail.isError && detail.data?.status === 'open' && detail.data.mode === 'human'
    && detail.data.assigned_membership_id === scope.authorization.membership.id && detail.data.assigned_membership_active !== false;
  return {
    scope, user, enabled, list, contacts, channels, search, setSearch, queue, mobilePane, showContext, contextButton,
    visibleRows, activeId, selectedRow, detail, messages, historyMessages, history, state, canHandle, canReply,
    name: selectedRow?.name ?? 'Contato', initials: selectedRow?.initials ?? 'C', phone: selectedRow?.phone ?? '',
    date: formatDate(historyMessages[0]?.created_at, scope.property.timezone),
    connected: channels.data?.filter((channel) => channel.status === 'connected').length,
    queues: [
      { id: 'all' as const, label: 'Todas', count: all.length },
      { id: 'waiting' as const, label: 'Aguardando', count: all.filter((item) => item.mode === 'waiting_human' && item.status === 'open').length },
      { id: 'mine' as const, label: 'Minhas', count: all.filter((item) => item.mode === 'human' && item.status === 'open' && item.assigned_membership_id === scope.authorization.membership.id).length },
    ],
    chooseQueue: (value: typeof queue) => { setQueue(value); setParams({}, { replace: true }); setMobilePane('list'); control.reset(); },
    selectConversation: (id: string) => { setParams({ conversa: id }, { replace: true }); setMobilePane('chat'); control.reset(); },
    backToList: () => setMobilePane('list'),
    toggleContext: () => setShowContext((visible) => !visible),
    onScroll: () => { const node = history.current; if (node) nearBottom.current = node.scrollHeight - node.scrollTop - node.clientHeight < 80; },
    loadOlder: async () => {
      const height = history.current?.scrollHeight ?? 0;
      await messages.fetchNextPage();
      requestAnimationFrame(() => { if (history.current) history.current.scrollTop += history.current.scrollHeight - height; });
    },
    draft: drafts[activeId] ?? { text: '', mode: 'reply' as const, file: null, intent: null },
    updateDraft: (id: string, draft: ComposerDraft) => setDrafts((current) => ({ ...current, [id]: draft })),
    clearDraft: (id: string, key: string) => setDrafts((current) => current[id]?.intent?.key === key ? { ...current, [id]: { text: '', mode: current[id]!.mode, file: null, intent: null } } : current),
    control, controlError: control.error ? errorMessage(control.error) : '', dialogAction, members,
    memberOptions: members.data?.filter((member) => member.status === 'active' && ['owner', 'manager', 'attendant'].includes(member.role) && member.id !== scope.authorization.membership.id).map((member) => ({ id: member.id, label: `${roleLabels[member.role]} · ${member.id.slice(0, 8)}` })) ?? [],
    openAction: (action: ConversationAction | 'transfer') => {
      control.reset();
      if (action === 'close' || action === 'transfer') setDialogAction(action);
      else control.mutate({ action });
    },
    closeDialog: () => { if (!control.isPending) { setDialogAction(null); control.reset(); } },
    confirmAction: (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (dialogAction) control.mutate({ action: dialogAction, target: String(new FormData(event.currentTarget).get('target') ?? '') });
    },
    actionTitle: dialogAction === 'release' ? 'Devolver ao assistente' : dialogAction === 'close' ? 'Encerrar conversa' : dialogAction === 'reopen' ? 'Reabrir conversa' : dialogAction === 'transfer' ? 'Transferir atendimento' : 'Assumir conversa',
    refresh: () => { void list.refetch(); void contacts.refetch(); void channels.refetch(); },
  };
}
