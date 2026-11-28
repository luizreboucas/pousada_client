import type { components } from '../contracts/generated';
import type { HttpClient } from '../http-client';
type Schema = components['schemas'];

export function createKnowledgeApi(http: HttpClient) {
  const base = (tenant: string) => `/api/v1/tenants/${tenant}/knowledge`;
  const document = (tenant: string, id: string) => `${base(tenant)}/documents/${id}`;
  return {
    documents: (tenant: string, offset = 0, signal?: AbortSignal) => http.request<Schema['DocumentSummaryPageResponse']>(`${base(tenant)}/documents`, { query: { limit: 50, offset }, signal }),
    detail: (tenant: string, id: string, version?: number, signal?: AbortSignal) => http.request<Schema['DocumentVersionResponse']>(`${document(tenant, id)}${version ? `/versions/${version}` : ''}`, { signal }),
    versions: (tenant: string, id: string, offset = 0, signal?: AbortSignal) => http.request<Schema['DocumentVersionPageResponse']>(`${document(tenant, id)}/versions`, { query: { limit: 50, offset }, signal }),
    chunks: (tenant: string, id: string, version: number, offset = 0, signal?: AbortSignal) => http.request<Schema['DocumentChunkPageResponse']>(`${document(tenant, id)}/versions/${version}/chunks`, { query: { limit: 50, offset }, signal }),
    createText: (tenant: string, body: Schema['CreateDocumentTextCommand']) => http.request<Schema['DocumentVersionResponse']>(`${base(tenant)}/documents/text`, { method: 'POST', body }),
    createUpload: (tenant: string, body: FormData) => http.request<Schema['DocumentVersionResponse']>(`${base(tenant)}/documents/upload`, { method: 'POST', body }),
    newTextVersion: (tenant: string, id: string, body: Schema['CreateDocumentVersionTextCommand']) => http.request<Schema['DocumentVersionResponse']>(`${document(tenant, id)}/versions/text`, { method: 'POST', body }),
    newUploadVersion: (tenant: string, id: string, body: FormData) => http.request<Schema['DocumentVersionResponse']>(`${document(tenant, id)}/versions/upload`, { method: 'POST', body }),
    publication: (tenant: string, id: string, signal?: AbortSignal) => http.request<Schema['PublicationStatusResponse']>(`${document(tenant, id)}/publication`, { signal }),
    publish: (tenant: string, id: string, versionId: string, body: Schema['PublishDocumentCommand']) => http.request<Schema['PublicationOperationResponse']>(`${document(tenant, id)}/versions/${versionId}/publish`, { method: 'POST', body }),
    retryPublication: (tenant: string, id: string, versionId: string, body: Schema['RetryPublicationCommand']) => http.request<Schema['PublicationOperationResponse']>(`${document(tenant, id)}/versions/${versionId}/publish/retry`, { method: 'POST', body }),
    retire: (tenant: string, id: string, body: Schema['RetireDocumentCommand']) => http.request<Schema['DocumentCleanupResponse']>(`${document(tenant, id)}/archive`, { method: 'POST', body }),
    retry: (tenant: string, id: string, version: number, body: Schema['RetryDocumentCommand']) => http.request<Schema['DocumentVersionResponse']>(`${document(tenant, id)}/versions/${version}/retry`, { method: 'POST', body }),
    search: (tenant: string, body: Schema['KnowledgeSearchRequest']) => http.request<Schema['KnowledgeSearchResponse']>(`${base(tenant)}/search`, { method: 'POST', body }),
    downloadFile: (tenant: string, id: string) => http.request<Blob>(`/api/v1/tenants/${tenant}/files/${id}/content`, { responseType: 'blob' }),
  };
}
