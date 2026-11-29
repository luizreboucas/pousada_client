import type { components } from '../contracts/generated';
import type { HttpClient } from '../http-client';

type S = components['schemas'];
export type BookingScope = { tenantId: string; propertyId: string };
export type PeriodInput = S['StayInput'] | S['TimeSlotInput'];

export function createReservationsApi(http: HttpClient) {
  const root = ({ tenantId, propertyId }: BookingScope) =>
    `/api/v1/tenants/${tenantId}/properties/${propertyId}/bookings`;
  return {
    agenda: (scope: BookingScope, start_date: string, after_resource_id?: string, signal?: AbortSignal) =>
      http.request<S['AgendaResponse']>(`${root(scope)}/agenda`, { query: { start_date, after_resource_id }, signal }),
    availability: (scope: BookingScope, resource: string, period: PeriodInput, quantity: number, signal?: AbortSignal) =>
      http.request<S['AvailabilityResponse']>(`${root(scope)}/resources/${resource}/availability`, { query: { ...period, quantity }, signal }),
    createBlock: (scope: BookingScope, body: S['CreateBlockInput']) =>
      http.request<S['AllocationResponse']>(`${root(scope)}/blocks`, { method: 'POST', body }),
    block: (scope: BookingScope, id: string, signal?: AbortSignal) =>
      http.request<S['AllocationResponse']>(`${root(scope)}/blocks/${id}`, { signal }),
    editBlock: (scope: BookingScope, id: string, body: S['UpdateBlockInput']) =>
      http.request<S['AllocationResponse']>(`${root(scope)}/blocks/${id}`, { method: 'PUT', body }),
    releaseBlock: (scope: BookingScope, id: string, body: S['ReleaseBlockInput']) =>
      http.request<S['AllocationResponse']>(`${root(scope)}/blocks/${id}/release`, { method: 'POST', body }),
    requests: (scope: BookingScope, after_id?: string, signal?: AbortSignal) =>
      http.request<S['RequestPage']>(`${root(scope)}/requests`, { query: { after_id }, signal }),
    createRequest: (scope: BookingScope, body: S['CreateRequestInput']) =>
      http.request<S['OperationAccepted']>(`${root(scope)}/requests`, { method: 'POST', body }),
    closeRequest: (scope: BookingScope, id: string, body: S['CloseRequestInput']) =>
      http.request<S['OperationAccepted']>(`${root(scope)}/requests/${id}/close`, { method: 'POST', body }),
    bookings: (scope: BookingScope, after_id?: string, signal?: AbortSignal) =>
      http.request<S['BookingPage']>(root(scope), { query: { after_id }, signal }),
    booking: (scope: BookingScope, id: string, signal?: AbortSignal) =>
      http.request<S['BookingResponse']>(`${root(scope)}/${id}`, { signal }),
    communications: (scope: BookingScope, id: string, after_id?: string, signal?: AbortSignal) =>
      http.request<S['CommunicationPage']>(`${root(scope)}/${id}/communications`, { query: { after_id }, signal }),
    preview: (scope: BookingScope, body: S['BookingData']) =>
      http.request<S['TermsPreview']>(`${root(scope)}/preview`, { method: 'POST', body }),
    create: (scope: BookingScope, body: S['CreateBookingInput']) =>
      http.request<S['OperationAccepted']>(root(scope), { method: 'POST', body }),
    amend: (scope: BookingScope, id: string, body: S['AmendBookingInput']) =>
      http.request<S['OperationAccepted']>(`${root(scope)}/${id}`, { method: 'PUT', body }),
    confirm: (scope: BookingScope, id: string, body: S['ConfirmBookingInput']) =>
      http.request<S['OperationAccepted']>(`${root(scope)}/${id}/confirm`, { method: 'POST', body }),
    cancel: (scope: BookingScope, id: string, body: S['CancelBookingInput']) =>
      http.request<S['OperationAccepted']>(`${root(scope)}/${id}/cancel`, { method: 'POST', body }),
    operation: (scope: BookingScope, id: string, signal?: AbortSignal) =>
      http.request<S['OperationStatus']>(`${root(scope)}/operations/${id}`, { signal }),
    retry: (scope: BookingScope, id: string, body: S['RetryOperationInput']) =>
      http.request<S['OperationRetryAccepted']>(`${root(scope)}/operations/${id}/retry`, { method: 'POST', body }),
  };
}
