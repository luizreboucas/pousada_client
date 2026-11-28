import { describe, expect, it, vi } from 'vitest';
import { QueryClient } from '@tanstack/react-query';
import { SessionStore } from './session-store';
import type { SelectedContext } from './session-store';

const user = { id: 'user-1', name: 'Manu', email: 'manu@example.com' };
const login = { user, access_token: 'test-token', token_type: 'bearer' as const, expires_in: 900 };
const context = {
  tenant: { id: 'tenant-1' }, property: { id: 'property-1' },
  authorization: { tenant_id: 'tenant-1', property_id: 'property-1', membership: { user_id: 'user-1', status: 'active' } },
} as SelectedContext;

describe('sessão e contexto', () => {
  it('inicia vazia e não lê nem grava armazenamento persistente', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    const store = new SessionStore(new QueryClient());
    expect(store.getAuth().token).toBeNull();
    store.establish(login);
    expect(spy).not.toHaveBeenCalled();
    expect(new SessionStore(new QueryClient()).getSnapshot().user).toBeNull();
  });

  it('troca contexto com nova revisão e remove todos os dados do escopo anterior', () => {
    const cache = new QueryClient();
    const store = new SessionStore(cache);
    store.establish(login);
    const revision = store.getSnapshot().revision;
    cache.setQueryData(['session', revision, 'private'], { guest: 'old guest' });
    expect(store.selectContext(context, revision)).toBe(true);
    expect(cache.getQueryCache().getAll()).toHaveLength(0);
    expect(store.isCurrent(revision)).toBe(false);
    expect(store.getAuth().token).toBe('test-token');
    store.clearContext();
    expect(store.getSnapshot().selected).toBeNull();
  });

  it('recusa seleção tardia ou autorização de usuário/pousada diferente', () => {
    const store = new SessionStore(new QueryClient());
    store.establish(login);
    const revision = store.getSnapshot().revision;
    const mismatched = { ...context, authorization: { ...context.authorization, property_id: 'other-property' } };
    expect(store.selectContext(mismatched, revision)).toBe(false);
    store.end();
    expect(store.selectContext(context, revision)).toBe(false);
    expect(store.getSnapshot().user).toBeNull();
  });

  it('expiração de sessão antiga não encerra uma sessão nova', () => {
    const store = new SessionStore(new QueryClient());
    store.establish(login);
    const old = store.getSnapshot().revision;
    store.end();
    store.establish({ ...login, access_token: 'new-token' });
    store.expire(old);
    expect(store.getAuth().token).toBe('new-token');
    store.expire(store.getSnapshot().revision);
    expect(store.getAuth().token).toBeNull();
    expect(store.getSnapshot().notice).toContain('expirou');
  });
});
