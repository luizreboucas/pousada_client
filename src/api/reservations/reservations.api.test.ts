import { expect, it, vi } from 'vitest';
import { createReservationsApi } from './reservations.api';
import { createHttpClient } from '../http-client';

it('preserva escopo, cursor, sinal e offset nas leituras de agenda e capacidade', async () => {
  const fetcher = vi.fn<typeof fetch>().mockImplementation(async () => Response.json({}));
  const api = createReservationsApi(createHttpClient({
    baseUrl: 'http://api.test', fetcher, onUnauthorized: vi.fn(),
    getAuth: () => ({ revision: 1, token: 'fixture' }),
  }));
  const scope = { tenantId: 'tenant', propertyId: 'property' };
  const signal = new AbortController().signal;
  await api.agenda(scope, '2027-01-01', 'previous', signal);
  await api.availability(scope, 'resource', {
    basis: 'time_slot', start_local: '2027-01-01T14:00-03:00', end_local: '2027-01-01T16:00-03:00',
  }, 2, signal);
  const [agenda, availability] = fetcher.mock.calls;
  expect(String(agenda![0])).toBe('http://api.test/api/v1/tenants/tenant/properties/property/bookings/agenda?start_date=2027-01-01&after_resource_id=previous');
  const url = new URL(String(availability![0]));
  expect(url.pathname).toBe('/api/v1/tenants/tenant/properties/property/bookings/resources/resource/availability');
  expect(url.searchParams.get('start_local')).toBe('2027-01-01T14:00-03:00');
  expect(url.searchParams.get('quantity')).toBe('2');
  expect(availability![1]?.signal).toBe(signal);
});
