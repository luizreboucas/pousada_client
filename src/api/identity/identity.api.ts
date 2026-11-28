import type { components } from '../contracts/generated';
import type { HttpClient } from '../http-client';

type Schema = components['schemas'];

export function createIdentityApi(http: HttpClient) {
  return {
    login: (body: Schema['LoginInput']) => http.request<Schema['LoginResponse']>('/api/v1/auth/login', { method: 'POST', body, authenticated: false }),
    me: (signal?: AbortSignal) => http.request<Schema['UserResponse']>('/api/v1/auth/me', { signal }),
    logout: () => http.request<void>('/api/v1/auth/logout', { method: 'POST' }),
    requestEmail: (purpose: 'activation' | 'recovery', body: Schema['EmailInput']) => http.request<Record<string, string>>(`/api/v1/auth/${purpose}/request`, { method: 'POST', body, authenticated: false }),
    confirmEmail: (purpose: 'activation' | 'recovery', body: Schema['ConfirmInput']) => http.request<void>(`/api/v1/auth/${purpose}/confirm`, { method: 'POST', body, authenticated: false }),
    acceptInvitation: (body: Schema['AcceptInvitationInput'], authenticated = false) => http.request<Schema['MembershipResponse']>('/api/v1/invitations/accept', { method: 'POST', body, authenticated }),
  };
}
