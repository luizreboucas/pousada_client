import { describe, expect, it, vi } from 'vitest';
import { createCatalogApi } from './catalog.api';
import { createHttpClient } from '../http-client';

const property = { tenantId: 'tenant-1', propertyId: 'property-2' };
const base = 'http://api.test/api/v1/tenants/tenant-1/properties/property-2/catalog';

function setup() {
  const fetcher = vi.fn<typeof fetch>();
  const http = createHttpClient({
    baseUrl: 'http://api.test', fetcher,
    getAuth: () => ({ token: 'test-token', revision: 1 }), onUnauthorized: vi.fn(),
  });
  return { catalog: createCatalogApi(http), fetcher };
}

describe('contrato HTTP do catálogo', () => {
  it('lista categorias da pousada paginando e propagando cancelamento', async () => {
    const { catalog, fetcher } = setup();
    fetcher.mockResolvedValue(Response.json([]));
    const signal = new AbortController().signal;
    await expect(catalog.categories.list(property, 50, signal)).resolves.toEqual([]);
    const [url, request] = fetcher.mock.calls[0]!;
    expect(String(url)).toBe(`${base}/resource-types?limit=50&offset=50`);
    expect(request).toMatchObject({ method: 'GET', signal });
  });

  it('edita com a versão apresentada e propaga o conflito do servidor', async () => {
    const { catalog, fetcher } = setup();
    const body = { name: 'Café', description: '', kind: 'coffee', pricing_mode: 'quote', status: 'available',
      requires_human: false, requires_schedule: false, requires_advance_payment: true, expected_version: 3 } as const;
    fetcher.mockResolvedValue(Response.json({ code: 'catalog_conflict', message: 'Versão divergente.' }, { status: 409 }));
    await expect(catalog.services.update(property, 'service-1', body)).rejects.toMatchObject({ status: 409 });
    const [url, request] = fetcher.mock.calls[0]!;
    expect(String(url)).toBe(`${base}/services/service-1`);
    expect(request).toMatchObject({ method: 'PUT', body: JSON.stringify(body) });
  });

  it('arquiva via DELETE com expected_version e aceita 204', async () => {
    const { catalog, fetcher } = setup();
    fetcher.mockResolvedValue(new Response(null, { status: 204 }));
    await expect(catalog.resources.archive(property, 'resource-1', { expected_version: 8 })).resolves.toBeUndefined();
    const [url, request] = fetcher.mock.calls[0]!;
    expect(String(url)).toBe(`${base}/resources/resource-1`);
    expect(request).toMatchObject({ method: 'DELETE', body: '{"expected_version":8}' });
  });
});
