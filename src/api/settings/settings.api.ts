import type { components } from '../contracts/generated';
import type { HttpClient } from '../http-client';

type S = components['schemas'];

export function createSettingsApi(http: HttpClient) {
  const root = (tenant: string) => `/api/v1/tenants/${tenant}`;
  const exportPath = (tenant: string, id: string) => `${root(tenant)}/exports/${id}`;
  const closurePath = (tenant: string, id: string) => `${root(tenant)}/closures/${id}`;
  return {
    members: (tenant: string, offset: number, signal?: AbortSignal) =>
      http.request<S['MembershipResponse'][]>(`${root(tenant)}/members`, { query: { limit: 50, offset }, signal }),
    invitations: (tenant: string, offset: number, signal?: AbortSignal) =>
      http.request<S['InvitationResponse'][]>(`${root(tenant)}/invitations`, { query: { limit: 50, offset }, signal }),
    invite: (tenant: string, body: S['InviteInput']) =>
      http.request<Record<string, string>>(`${root(tenant)}/invitations`, { method: 'POST', body }),
    revokeInvite: (tenant: string, id: string) =>
      http.request<void>(`${root(tenant)}/invitations/${id}`, { method: 'DELETE' }),
    updateMember: (tenant: string, id: string, body: S['UpdateMemberInput']) =>
      http.request<S['MembershipResponse']>(`${root(tenant)}/members/${id}`, { method: 'PATCH', body }),
    transferOwner: (tenant: string, body: S['OwnerTransferInput']) =>
      http.request<void>(`${root(tenant)}/owner-transfer`, { method: 'POST', body }),
    previewBrand: (tenant: string, body: S['BrandingInput']) =>
      http.request<S['BrandingResponse']>(`${root(tenant)}/branding/preview`, { method: 'POST', body }),
    saveBrand: (tenant: string, body: S['BrandingInput']) =>
      http.request<S['BrandingResponse']>(`${root(tenant)}/branding`, { method: 'PUT', body }),
    resetBrand: (tenant: string, body: S['ResetBrandingInput']) =>
      http.request<S['BrandingResponse']>(`${root(tenant)}/branding/reset`, { method: 'POST', body }),
    uploadLogo: (tenant: string, file: File) => {
      const body = new FormData();
      body.set('purpose', 'brand_logo' satisfies S['FilePurpose']);
      body.set('file', file);
      return http.request<S['FileMetadataResponse']>(`${root(tenant)}/files`, { method: 'POST', body });
    },
    logo: (tenant: string, id: string, signal?: AbortSignal) =>
      http.request<Blob>(`${root(tenant)}/files/${id}/content`, { responseType: 'blob', signal }),
    grants: (tenant: string, offset: number, signal?: AbortSignal) =>
      http.request<S['SupportGrantListResponse']>(`${root(tenant)}/support-grants`, { query: { limit: 50, offset }, signal }),
    grant: (tenant: string, body: S['GrantSupportInput']) =>
      http.request<S['SupportGrantResponse']>(`${root(tenant)}/support-grants`, { method: 'POST', body }),
    revoke: (tenant: string, id: string) =>
      http.request<S['SupportGrantResponse']>(`${root(tenant)}/support-grants/${id}/revoke`, { method: 'POST' }),
    confirmExport: (tenant: string, body: S['ConfirmExportInput']) =>
      http.request<S['ExportConfirmationResponse']>(`${root(tenant)}/exports/confirmations`, { method: 'POST', body }),
    requestExport: (tenant: string, body: S['RequestExportInput']) =>
      http.request<S['ExportJobResponse']>(`${root(tenant)}/exports`, { method: 'POST', body }),
    exportStatus: (tenant: string, id: string, signal?: AbortSignal) =>
      http.request<S['ExportJobResponse']>(exportPath(tenant, id), { signal }),
    exportTicket: (tenant: string, id: string, body: S['ExportDownloadAccessInput']) =>
      http.request<S['ExportDownloadAccessResponse']>(`${exportPath(tenant, id)}/download-access`, { method: 'POST', body }),
    downloadExport: (tenant: string, id: string, ticket: Pick<S['ExportDownloadAccessResponse'], 'ticket_id' | 'token'>) =>
      http.request<Blob>(`${exportPath(tenant, id)}/download`, {
        responseType: 'blob', headers: { 'X-Export-Ticket': ticket.ticket_id, 'X-Export-Token': ticket.token },
      }),
    readiness: (tenant: string, signal?: AbortSignal) =>
      http.request<S['ClosureReadinessResponse']>(`${root(tenant)}/closure-readiness`, { signal }),
    confirmClosure: (tenant: string, body: S['ConfirmClosureInput']) =>
      http.request<S['ClosureResponse']>(`${root(tenant)}/closures`, { method: 'POST', body }),
    closureStatus: (tenant: string, id: string, signal?: AbortSignal) =>
      http.request<S['ClosureResponse']>(closurePath(tenant, id), { signal }),
    withdraw: (tenant: string, id: string, body: S['WithdrawClosureInput']) =>
      http.request<S['ClosureResponse']>(`${closurePath(tenant, id)}/withdraw`, { method: 'POST', body }),
  };
}
