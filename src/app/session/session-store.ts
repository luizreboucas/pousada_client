import type { QueryClient } from '@tanstack/react-query';
import type { components } from '../../api/contracts/generated';

type Schema = components['schemas'];
export interface SelectedContext {
  tenant: Schema['TenantResponse'];
  property: Schema['PropertyResponse'];
  authorization: Schema['TenantContextResponse'];
}
export interface SessionSnapshot {
  revision: number;
  user: Schema['UserResponse'] | null;
  expiresAt: number | null;
  selected: SelectedContext | null;
  notice: string;
}

export class SessionStore {
  private token: string | null = null;
  private state: SessionSnapshot = { revision: 0, user: null, expiresAt: null, selected: null, notice: '' };
  private listeners = new Set<() => void>();

  constructor(private queryClient: QueryClient) {}

  getSnapshot = () => this.state;
  getAuth = () => ({ token: this.token, revision: this.state.revision });
  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };
  isCurrent = (revision: number) => this.state.revision === revision;

  private replace(next: Omit<SessionSnapshot, 'revision'>, token: string | null) {
    this.token = token;
    this.state = { ...next, revision: this.state.revision + 1 };
    // clear cancela consultas imediatamente; respostas de mutations em voo são
    // rejeitadas pelo cliente HTTP pela revisão capturada no início da operação.
    this.queryClient.clear();
    this.listeners.forEach((listener) => listener());
  }

  establish = (login: Schema['LoginResponse']) => {
    this.replace({ user: login.user, expiresAt: Date.now() + login.expires_in * 1000, selected: null, notice: '' }, login.access_token);
  };

  selectContext = (selected: SelectedContext, expectedRevision: number) => {
    if (!this.isCurrent(expectedRevision) || !this.state.user) return false;
    if (selected.authorization.tenant_id !== selected.tenant.id || selected.authorization.property_id !== selected.property.id
      || selected.authorization.membership.user_id !== this.state.user.id || selected.authorization.membership.status !== 'active') return false;
    this.replace({ ...this.state, selected, notice: '' }, this.token);
    return true;
  };

  clearContext = () => {
    this.replace({ ...this.state, selected: null }, this.token);
  };

  end = (notice = '') => {
    this.replace({ user: null, expiresAt: null, selected: null, notice }, null);
  };

  expire = (revision: number) => {
    if (this.isCurrent(revision)) this.end('Sua sessão expirou. Entre novamente.');
  };
}
