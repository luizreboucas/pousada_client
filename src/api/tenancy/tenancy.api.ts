import type { components } from '../contracts/generated';
import type { HttpClient } from '../http-client';

type Schema = components['schemas'];

export function createTenancyApi(http: HttpClient) {
  return {
    tenants: (signal?: AbortSignal) => http.request<Schema['TenantResponse'][]>('/api/v1/tenants', { signal }),
    properties: (tenantId: string, signal?: AbortSignal) => http.request<Schema['PropertyResponse'][]>(`/api/v1/tenants/${tenantId}/properties`, { signal }),
    context: (tenantId: string, propertyId?: string, signal?: AbortSignal) => http.request<Schema['TenantContextResponse']>(`/api/v1/tenants/${tenantId}/context`, { query: { property_id: propertyId }, signal }),
    members: (tenantId: string, signal?: AbortSignal) => http.request<Schema['MembershipResponse'][]>(`/api/v1/tenants/${tenantId}/members`, { signal }),
    branding: (tenantId: string, signal?: AbortSignal) => http.request<Schema['BrandingResponse']>(`/api/v1/tenants/${tenantId}/branding`, { signal }),
  };
}
