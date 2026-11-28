import type { components } from '../contracts/generated';
import type { HttpClient } from '../http-client';
type Schema = components['schemas'];

export function createAgentsApi(http: HttpClient) {
  const base = (tenant: string) => `/api/v1/tenants/${tenant}/agent`;
  return {
    get: (tenant: string, signal?: AbortSignal) => http.request<Schema['AgentResponse']>(base(tenant), { signal }),
    save: (tenant: string, body: Schema['SaveAgentInput']) => http.request<Schema['AgentResponse']>(base(tenant), { method: 'PUT', body }),
    activate: (tenant: string, body: Schema['ActivateAgentInput']) => http.request<Schema['AgentResponse']>(`${base(tenant)}/activate`, { method: 'POST', body }),
    pause: (tenant: string, body: Schema['PauseAgentInput']) => http.request<Schema['AgentResponse']>(`${base(tenant)}/pause`, { method: 'POST', body }),
    simulate: (tenant: string, body: Schema['SimulateInput']) => http.request<Schema['RunResponse']>(`${base(tenant)}/simulations`, { method: 'POST', body }),
    simulation: (tenant: string, id: string, signal?: AbortSignal) => http.request<Schema['RunResponse']>(`${base(tenant)}/simulations/${id}`, { signal }),
  };
}
