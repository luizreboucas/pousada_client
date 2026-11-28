import { describe, expect, it } from 'vitest';
import { conversationState, messagePresentation } from './conversations';
import type { Conversation, Message } from '../api/conversations/conversations.api';

describe('estados públicos de atendimento', () => {
  it('não confunde aceitação pelo canal com entrega confirmada', () => {
    const message = { direction: 'outbound', author_type: 'member', status: 'accepted' } as Message;
    expect(messagePresentation(message, 'Ana', 'member-1', 'Manu').delivery).toBe('Aceita pelo canal');
    expect(messagePresentation({ ...message, status: 'delivered' }, 'Ana', 'member-1', 'Manu').delivery).toBe('Entregue');
    expect(messagePresentation({ ...message, status: 'uncertain' }, 'Ana', 'member-1', 'Manu')).toMatchObject({ delivery: 'Envio não confirmado', deliveryError: true });
  });

  it('identifica nota interna e atendimento de outra pessoa', () => {
    const message = { direction: 'internal', author_type: 'member', status: 'recorded' } as Message;
    expect(messagePresentation(message, 'Ana', 'member-1', 'Manu')).toMatchObject({ kind: 'note', delivery: '' });
    expect(conversationState({ status: 'open', mode: 'human', assigned_membership_id: 'member-2' } as Conversation, 'member-1').label).toBe('Com a equipe');
  });
});
