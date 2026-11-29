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


describe('mídia comercial', () => {
  it('envia arquivo privado com a finalidade de mídia comercial', async () => {
    const { catalog, fetcher } = setup();
    fetcher.mockResolvedValue(Response.json({ id: 'file-id' }, { status: 201 }));
    await expect(catalog.uploadPhoto(property.tenantId, new File(['fixture'], 'chale.png', { type: 'image/png' })))
      .resolves.toMatchObject({ id: 'file-id' });
    const [url, request] = fetcher.mock.calls[0]!;
    expect(String(url)).toBe('http://api.test/api/v1/tenants/tenant-1/files');
    expect(request?.method).toBe('POST');
    const payload = request?.body as FormData;
    expect(payload.get('purpose')).toBe('commercial_media');
    expect(payload.get('file')).toMatchObject({ name: 'chale.png', type: 'image/png' });
    expect(new Headers(request?.headers).has('Content-Type')).toBe(false);
  });

  it('preserva a próxima página mesmo quando o servidor devolve zero fotos', async () => {
    const { catalog, fetcher } = setup();
    fetcher.mockResolvedValue(Response.json({ items: [], next_offset: 100 }));
    await expect(catalog.media.list(property, 50)).resolves.toEqual({ items: [], next_offset: 100 });
    expect(String(fetcher.mock.calls[0]![0])).toBe(`${base}/media?limit=50&offset=50`);
  });

  it('consulta o conteúdo privado com Bearer e cancelamento', async () => {
    const { catalog, fetcher } = setup();
    fetcher.mockResolvedValue(new Response('fixture', { headers: { 'content-type': 'image/png' } }));
    const signal = new AbortController().signal;
    const result = await catalog.media.content(property, 'photo-id', signal);
    expect(result.type).toBe('image/png');
    const [url, request] = fetcher.mock.calls[0]!;
    expect(String(url)).toBe(`${base}/media/photo-id/content`);
    expect(new Headers(request?.headers).get('Authorization')).toBe('Bearer test-token');
    expect(request?.signal).toBe(signal);
  });
});
