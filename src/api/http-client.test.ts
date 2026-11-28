import { describe, expect, it, vi } from 'vitest';
import { ApiError, StaleContextError, shouldRetryRead } from './api-error';
import { createHttpClient } from './http-client';

function setup(fetcher: typeof fetch) {
  let auth = { token: 'test-token' as string | null, revision: 1 };
  const onUnauthorized = vi.fn();
  const http = createHttpClient({ baseUrl: 'http://api.test', getAuth: () => auth, onUnauthorized, fetcher });
  return { http, onUnauthorized, switchContext: () => { auth = { token: 'new-token', revision: 2 }; } };
}

describe('cliente HTTP e isolamento de contexto', () => {
  it('envia Bearer e parâmetros, respeitando o AbortSignal sem cookies', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ ok: true }));
    const { http } = setup(fetcher);
    const signal = new AbortController().signal;
    await http.request('/api/v1/tenants', { query: { limit: 10, empty: null }, signal });
    const [url, options] = fetcher.mock.calls[0]!;
    expect(String(url)).toBe('http://api.test/api/v1/tenants?limit=10');
    expect(new Headers(options?.headers).get('Authorization')).toBe('Bearer test-token');
    expect(options?.signal).toBe(signal);
    expect(options?.credentials).toBe('omit');
  });

  it('consome 204 sem tentar ler JSON', async () => {
    const { http } = setup(vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 204 })));
    expect(await http.request('/api/v1/auth/logout', { method: 'POST' })).toBeUndefined();
  });

  it('trata o erro público real de validação e preserva request_id', async () => {
    const { http } = setup(vi.fn<typeof fetch>().mockResolvedValue(Response.json({ code: 'validation_error', message: 'A solicitação é inválida.', request_id: 'trace-1' }, { status: 422 })));
    await expect(http.request('/api/v1/tenants')).rejects.toMatchObject({ status: 422, code: 'validation_error', requestId: 'trace-1' });
  });

  it('expira apenas sessão autenticada em 401, sem confundir 403', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({}, { status: 401 }));
    const { http, onUnauthorized } = setup(fetcher);
    await expect(http.request('/api/v1/auth/login', { authenticated: false })).rejects.toBeInstanceOf(ApiError);
    expect(onUnauthorized).not.toHaveBeenCalled();
    await expect(http.request('/api/v1/auth/me')).rejects.toBeInstanceOf(ApiError);
    expect(onUnauthorized).toHaveBeenCalledWith(1);
    onUnauthorized.mockClear();
    fetcher.mockResolvedValue(Response.json({}, { status: 403 }));
    await expect(http.request('/api/v1/tenants')).rejects.toMatchObject({ status: 403 });
    expect(onUnauthorized).not.toHaveBeenCalled();
  });

  it.each([200, 401])('ignora resposta tardia %s de contexto encerrado sem afetar sessão nova', async (status) => {
    let complete!: (response: Response) => void;
    const pending = new Promise<Response>((resolve) => { complete = resolve; });
    const { http, onUnauthorized, switchContext } = setup(vi.fn<typeof fetch>().mockReturnValue(pending));
    const request = http.request('/api/v1/tenants', { method: 'POST', body: {} });
    switchContext();
    complete(Response.json({ old: true }, { status }));
    await expect(request).rejects.toBeInstanceOf(StaleContextError);
    expect(onUnauthorized).not.toHaveBeenCalled();
  });

  it('preserva download privado e não serializa FormData como JSON', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response('file', { headers: { 'Content-Type': 'application/octet-stream' } }));
    const { http } = setup(fetcher);
    const form = new FormData();
    form.set('file', new Blob(['text']), 'example.txt');
    const blob = await http.request<Blob>('/api/v1/files', { method: 'POST', body: form, responseType: 'blob' });
    expect(blob.size).toBe(4);
    expect(fetcher.mock.calls[0]?.[1]?.body).toBe(form);
    expect(new Headers(fetcher.mock.calls[0]?.[1]?.headers).has('Content-Type')).toBe(false);
  });

  it('não repete falhas de domínio, permissão, sessão ou cancelamento', () => {
    for (const status of [400, 401, 403, 404, 409, 422]) expect(shouldRetryRead(0, new ApiError(status, 'error', 'error'))).toBe(false);
    expect(shouldRetryRead(0, new StaleContextError())).toBe(false);
    expect(shouldRetryRead(0, new ApiError(503, 'unavailable', 'error'))).toBe(true);
    expect(shouldRetryRead(2, new ApiError(503, 'unavailable', 'error'))).toBe(false);
  });
});
