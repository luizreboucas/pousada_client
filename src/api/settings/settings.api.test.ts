import { expect, it, vi } from 'vitest';
import { createSettingsApi } from './settings.api';
import { createHttpClient } from '../http-client';

function setup() {
  const fetcher = vi.fn<typeof fetch>();
  const settings = createSettingsApi(createHttpClient({
    baseUrl: 'http://api.test', fetcher, onUnauthorized: vi.fn(),
    getAuth: () => ({ token: 'bearer-fixture', revision: 4 }),
  }));
  return { fetcher, settings };
}

it('envia os comprovantes de download apenas em headers na rota privada', async () => {
  const { fetcher, settings } = setup();
  fetcher.mockResolvedValue(new Response('ZIP', { headers: { 'Content-Type': 'application/zip' } }));
  const blob = await settings.downloadExport('tenant', 'job', { ticket_id: 'ticket', token: 'token' });
  const [url, request] = fetcher.mock.calls[0]!;
  const headers = new Headers(request?.headers);
  expect(String(url)).toBe('http://api.test/api/v1/tenants/tenant/exports/job/download');
  expect(headers.get('X-Export-Ticket')).toBe('ticket');
  expect(headers.get('X-Export-Token')).toBe('token');
  expect(headers.get('Authorization')).toBe('Bearer bearer-fixture');
  expect(blob.type).toBe('application/zip');
});

it('transfere titularidade com o ID do vínculo e aceita a resposta sem corpo', async () => {
  const { fetcher, settings } = setup();
  fetcher.mockResolvedValue(new Response(null, { status: 204 }));
  await expect(settings.transferOwner('tenant', { membership_id: 'member' })).resolves.toBeUndefined();
  const [url, request] = fetcher.mock.calls[0]!;
  expect(String(url)).toBe('http://api.test/api/v1/tenants/tenant/owner-transfer');
  expect(request).toMatchObject({ method: 'POST', body: '{"membership_id":"member"}' });
});
