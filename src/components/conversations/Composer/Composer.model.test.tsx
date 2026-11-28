import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { useComposer } from './Composer.model';
import type { ComposerDraft } from './Composer.model';
import { createServices } from '../../../app/services';
import { AppProviders } from '../../../app/providers';
import { ScopeContext } from '../../../app/scope/scope';
import type { ActiveScope } from '../../../app/scope/scope';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

function harness(fetcher: typeof fetch, canReply = true) {
  vi.stubGlobal('fetch', fetcher);
  const services = createServices();
  const user = { id: 'user-1', name: 'Manu', email: 'manu@example.com' };
  services.session.establish({ user, access_token: 'synthetic-token', token_type: 'bearer', expires_in: 900 });
  const membership = { id: 'member-1', user_id: user.id, tenant_id: 'tenant-1', role: 'owner' as const, status: 'active' as const };
  const scope: ActiveScope = {
    revision: services.session.getSnapshot().revision,
    tenant: { id: 'tenant-1', name: 'Empresa de teste', slug: 'teste', membership },
    property: { id: 'property-1', name: 'Pousada de teste', slug: 'praia', timezone: 'America/Fortaleza' },
    authorization: { tenant_id: 'tenant-1', property_id: 'property-1', membership, permissions: { read_team: true, manage_team: true, transfer_owner: true, manage_files: true, manage_branding: true, manage_channels: true, manage_catalog: true, read_conversations: true, handle_conversations: true, manage_conversation_policy: true } },
    queryKey: ['session', services.session.getSnapshot().revision, 'tenant', 'tenant-1', 'property', 'property-1'],
  };
  const onSent = vi.fn();
  const wrapper = ({ children }: { children: ReactNode }) => <AppProviders services={services}><ScopeContext.Provider value={scope}>{children}</ScopeContext.Provider></AppProviders>;
  const hook = renderHook(() => {
    const [draft, setDraft] = useState<ComposerDraft>({ text: 'Olá, vou conferir as datas.', mode: 'reply', file: null, intent: null });
    return useComposer({ conversationId: 'conversation-1', controlVersion: 3, canReply, canNote: true, stateLabel: 'Com você', draft, onDraft: (_id, next) => setDraft(next), onSent });
  }, { wrapper });
  const submit = () => act(() => hook.result.current.submit({ preventDefault() {} } as FormEvent<HTMLFormElement>));
  return { ...hook, submit, services, onSent };
}

describe('envio, notas e idempotência', () => {
  it('repete a mesma intenção após falha de rede sem gerar nova chave', async () => {
    const bodies: Record<string, unknown>[] = [];
    const fetcher = vi.fn<typeof fetch>().mockImplementation(async (url, init) => {
      if (String(url).endsWith('/auth/me')) return Response.json({ id: 'user-1' });
      bodies.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
      if (bodies.length === 1) throw new TypeError('Network failed');
      return Response.json({ id: 'message-1', status: 'queued' }, { status: 202 });
    });
    const hook = harness(fetcher);
    hook.submit();
    await waitFor(() => expect(hook.result.current.mutation.isError).toBe(true));
    expect(hook.onSent).not.toHaveBeenCalled();
    hook.submit();
    await waitFor(() => expect(hook.onSent).toHaveBeenCalledOnce());
    expect(bodies).toHaveLength(2);
    expect(bodies[0]).toEqual(bodies[1]);
    expect(bodies[0]?.expected_control_version).toBe(3);
    expect(bodies[0]?.client_message_key).toEqual(expect.any(String));
  });

  it('registra nota interna na rota própria sem exigir controle humano', async () => {
    const posts: { url: string; body: Record<string, unknown> }[] = [];
    const hook = harness(vi.fn<typeof fetch>().mockImplementation(async (url, init) => {
      if (String(url).endsWith('/auth/me')) return Response.json({ id: 'user-1' });
      posts.push({ url: String(url), body: JSON.parse(String(init?.body)) as Record<string, unknown> });
      return Response.json({ id: 'note-1', status: 'recorded' }, { status: 201 });
    }), false);
    act(() => hook.result.current.changeMode('note'));
    hook.submit();
    await waitFor(() => expect(hook.onSent).toHaveBeenCalledOnce());
    expect(posts[0]?.url).toContain('/conversations/conversation-1/notes');
    expect(posts[0]?.body).not.toHaveProperty('expected_control_version');
    expect(posts[0]?.body.body).toBe('Olá, vou conferir as datas.');
  });

  it('não envia resposta quando o controle pertence a outro atendente', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ id: 'user-1' }));
    const hook = harness(fetcher, false);
    hook.submit();
    expect(fetcher.mock.calls.every(([, init]) => init?.method !== 'POST')).toBe(true);
    expect(hook.onSent).not.toHaveBeenCalled();
  });

  it('retém rascunho e recarrega controle em conflito sem anunciar sucesso', async () => {
    const hook = harness(vi.fn<typeof fetch>().mockImplementation(async (url) => String(url).endsWith('/auth/me') ? Response.json({ id: 'user-1' }) : Response.json({ code: 'conflict', message: 'A conversa foi alterada.' }, { status: 409 })));
    hook.submit();
    await waitFor(() => expect(hook.result.current.mutation.isError).toBe(true));
    expect(hook.result.current.draft.text).toBe('Olá, vou conferir as datas.');
    expect(hook.result.current.draft.intent).toBeNull();
    expect(hook.result.current.error).toContain('alterados');
    expect(hook.onSent).not.toHaveBeenCalled();
  });

  it('ignora conclusão após logout e desmontagem da conversa', async () => {
    let complete!: (response: Response) => void;
    const pending = new Promise<Response>((resolve) => { complete = resolve; });
    const hook = harness(vi.fn<typeof fetch>().mockImplementation(async (url) => String(url).endsWith('/auth/me') ? Response.json({ id: 'user-1' }) : pending));
    hook.submit();
    await waitFor(() => expect(hook.result.current.mutation.isPending).toBe(true));
    hook.unmount();
    hook.services.session.end();
    complete(Response.json({ id: 'late-message', status: 'queued' }, { status: 202 }));
    await pending;
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(hook.onSent).not.toHaveBeenCalled();
    expect(hook.services.queryClient.getQueryCache().getAll()).toHaveLength(0);
  });
});
