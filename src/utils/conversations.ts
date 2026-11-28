import type { Conversation, Message } from '../api/conversations/conversations.api';

export function conversationState(conversation: Conversation, membershipId: string) {
  if (conversation.status === 'closed') return { label: 'Encerrada', className: 'closed' };
  if (conversation.mode === 'waiting_human') return { label: 'Aguardando equipe', className: 'waiting' };
  if (conversation.mode === 'human') return { label: conversation.assigned_membership_id === membershipId ? 'Com você' : 'Com a equipe', className: 'human' };
  return { label: 'Assistente', className: 'ai' };
}

const deliveryLabels: Record<Message['status'], string> = {
  received: 'Recebida', recorded: 'Registrada', queued: 'Na fila de envio', sending: 'Enviando…',
  accepted: 'Aceita pelo canal', delivered: 'Entregue', read: 'Lida', failed: 'Não enviada',
  cancelled: 'Envio cancelado', uncertain: 'Envio não confirmado',
};

export function messagePresentation(message: Message, guestName: string, ownMembershipId: string, ownName: string) {
  const kind = message.direction === 'internal' ? 'note' : message.author_type === 'contact' ? 'client' : message.author_type === 'agent' ? 'ai' : 'human';
  return {
    kind,
    author: kind === 'client' ? guestName : kind === 'ai' ? 'Assistente · IA' : `${message.author_membership_id === ownMembershipId ? ownName : 'Equipe'}${kind === 'note' ? ' · Nota interna' : ''}`,
    delivery: message.direction === 'outbound' ? deliveryLabels[message.status] : '',
    deliveryError: ['failed', 'uncertain', 'cancelled'].includes(message.status),
  };
}
