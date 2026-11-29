import type { components } from '../contracts/generated';
import type { HttpClient } from '../http-client';

type Schema = components['schemas'];
type PropertyScope = { tenantId: string; propertyId: string };
export const catalogPageSize = 50;

function collection<Row, Create, Update>(http: HttpClient, resource: string) {
  const path = ({ tenantId, propertyId }: PropertyScope) =>
    `/api/v1/tenants/${tenantId}/properties/${propertyId}/catalog/${resource}`;
  return {
    list: (scope: PropertyScope, offset: number, signal?: AbortSignal) =>
      http.request<Row[]>(path(scope), { query: { limit: catalogPageSize, offset }, signal }),
    create: (scope: PropertyScope, body: Create) =>
      http.request<Row>(path(scope), { method: 'POST', body }),
    update: (scope: PropertyScope, id: string, body: Update) =>
      http.request<Row>(`${path(scope)}/${id}`, { method: 'PUT', body }),
    archive: (scope: PropertyScope, id: string, body: Schema['VersionInput']) =>
      http.request<void>(`${path(scope)}/${id}`, { method: 'DELETE', body }),
  };
}

export function createCatalogApi(http: HttpClient) {
  return {
    categories: collection<Schema['ResourceTypeResponse'], Schema['CreateResourceTypeInput'], Schema['UpdateResourceTypeInput']>(http, 'resource-types'),
    resources: collection<Schema['ResourceResponse'], Schema['CreateResourceInput'], Schema['UpdateResourceInput']>(http, 'resources'),
    services: collection<Schema['ServiceResponse'], Schema['CreateServiceInput'], Schema['UpdateServiceInput']>(http, 'services'),
  };
}
