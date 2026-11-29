import { useState } from 'react';
import type { ChangeEvent, FormEvent, KeyboardEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useScope } from '../../../app/scope/scope';
import { useServices } from '../../../app/services';
import { useSession } from '../../../app/session/session.model';
import { ApiError, errorMessage } from '../../../api/api-error';
import { conversationKeys } from '../../../hooks/conversations/conversations.keys';

interface SendIntent {
  key: string;
  version: number;
  text: string;
  mode: 'reply' | 'note';
  file: File | null;
}

export interface ComposerDraft {
  text: string;
  mode: 'reply' | 'note';
  file: File | null;
  intent: SendIntent | null;
}

export interface ComposerProps {
  conversationId: string;
  controlVersion: number;
  canReply: boolean;
  canNote: boolean;
  stateLabel: string;
  draft: ComposerDraft;
  onDraft: (id: string, draft: ComposerDraft) => void;
  onSent: (id: string, intentKey: string) => void;
}

export function useComposer(props: ComposerProps) {
  const { conversations: api, session } = useServices();
  const scope = useScope();
  const user = useSession().user!;
  const client = useQueryClient();
  const [validation, setValidation] = useState('');
  const note = props.draft.mode === 'note';
  const allowed = note ? props.canNote : props.canReply;
  const mutation = useMutation({
    mutationFn: async (intent: SendIntent) => {
      if (intent.mode === 'note') await api.note(scope.tenant.id, props.conversationId, { body: intent.text, client_message_key: intent.key });
      else if (intent.file) {
        const body = new FormData();
        body.set('file', intent.file);
        body.set('body', intent.text);
        body.set('client_message_key', intent.key);
        body.set('expected_control_version', String(intent.version));
        await api.sendAttachment(scope.tenant.id, props.conversationId, body);
      } else await api.send(scope.tenant.id, props.conversationId, { body: intent.text, client_message_key: intent.key, expected_control_version: intent.version });
      if (session.isCurrent(scope.revision)) {
        props.onSent(props.conversationId, intent.key);
        void client.invalidateQueries({ queryKey: conversationKeys.all(scope) });
      }
    },
    onError: (error) => {
      if (session.isCurrent(scope.revision) && error instanceof ApiError && error.status === 409) {
        props.onDraft(props.conversationId, { ...props.draft, intent: null });
        void client.invalidateQueries({ queryKey: conversationKeys.all(scope) });
      }
    },
  });
  function update(draft: ComposerDraft) {
    setValidation(''); mutation.reset();
    props.onDraft(props.conversationId, { ...draft, intent: null });
  }
  function send() {
    if (!allowed || mutation.isPending) return;
    const text = props.draft.text.trim();
    if (!text && !props.draft.file) { setValidation(note ? 'Escreva a nota interna.' : 'Escreva uma mensagem ou escolha um anexo.'); return; }
    if (text.length > (note ? 10000 : 1600)) { setValidation(`Use até ${note ? '10.000' : '1.600'} caracteres.`); return; }
    const intent = props.draft.intent ?? { key: crypto.randomUUID(), version: props.controlVersion, text, mode: props.draft.mode, file: props.draft.file };
    props.onDraft(props.conversationId, { ...props.draft, intent });
    mutation.mutate(intent);
  }
  return {
    ...props, note, allowed, mutation,
    identity: note ? 'Somente equipe' : props.canReply ? user.name : props.stateLabel,
    placeholder: note ? 'Escrever nota interna…' : props.canReply ? 'Escrever mensagem…' : 'Assumir para responder…',
    error: validation || (mutation.error ? errorMessage(mutation.error) : ''),
    maxLength: note ? 10000 : 1600,
    changeText: (value: string) => update({ ...props.draft, text: value }),
    changeMode: (mode: ComposerDraft['mode']) => update({ ...props.draft, mode, file: mode === 'note' ? null : props.draft.file }),
    removeFile: () => update({ ...props.draft, file: null }),
    chooseFile: (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]; event.target.value = '';
      if (file) update({ ...props.draft, file });
    },
    submit: (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); send(); },
    keyDown: (event: KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); send(); }
    },
  };
}
