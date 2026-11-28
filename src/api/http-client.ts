import { ApiError, StaleContextError } from './api-error';

export interface AuthSnapshot {
  token: string | null;
  revision: number;
}

interface ClientOptions {
  baseUrl: string;
  getAuth: () => AuthSnapshot;
  onUnauthorized: (revision: number) => void;
  fetcher?: typeof fetch;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  query?: Record<string, string | number | boolean | null | undefined>;
  signal?: AbortSignal;
  authenticated?: boolean;
  responseType?: 'json' | 'blob';
  headers?: Record<string, string>;
}

function isPublicError(value: unknown): value is { code: string; message: string; request_id?: string } {
  return typeof value === 'object' && value !== null
    && 'code' in value && typeof value.code === 'string'
    && 'message' in value && typeof value.message === 'string';
}

export function createHttpClient(options: ClientOptions) {
  return {
    async request<T>(path: string, init: RequestOptions = {}): Promise<T> {
      const auth = options.getAuth();
      const authenticated = init.authenticated !== false;
      if (authenticated && !auth.token) throw new ApiError(401, 'unauthorized', 'Autenticação necessária.');
      const url = new URL(`${options.baseUrl.replace(/\/$/, '')}${path}`);
      for (const [key, value] of Object.entries(init.query ?? {})) {
        if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value));
      }
      const headers = new Headers(init.headers);
      headers.set('Accept', init.responseType === 'blob' ? '*/*' : 'application/json');
      if (authenticated && auth.token) headers.set('Authorization', `Bearer ${auth.token}`);
      const isForm = init.body instanceof FormData;
      if (init.body !== undefined && !isForm) headers.set('Content-Type', 'application/json');
      const fetcher = options.fetcher ?? globalThis.fetch;
      const assertCurrent = () => {
        if (options.getAuth().revision !== auth.revision) throw new StaleContextError();
      };
      try {
        const response = await fetcher(url, {
          method: init.method ?? 'GET',
          headers,
          body: init.body === undefined ? undefined : isForm ? init.body as FormData : JSON.stringify(init.body),
          signal: init.signal,
          credentials: 'omit',
          cache: 'no-store',
        });
        assertCurrent();
        if (!response.ok) {
          const payload: unknown = await response.json().catch(() => null);
          assertCurrent();
          if (response.status === 401 && authenticated) options.onUnauthorized(auth.revision);
          throw new ApiError(
            response.status,
            isPublicError(payload) ? payload.code : 'http_error',
            isPublicError(payload) ? payload.message : 'O servidor não conseguiu concluir a solicitação.',
            isPublicError(payload) ? payload.request_id : response.headers.get('X-Request-ID') ?? undefined,
          );
        }
        if (response.status === 204 || response.status === 205) return undefined as T;
        const data: unknown = init.responseType === 'blob' ? await response.blob() : await response.json();
        assertCurrent();
        return data as T;
      } catch (error) {
        if (error instanceof ApiError || (error instanceof Error && error.name === 'AbortError')) throw error;
        assertCurrent();
        if (init.signal?.aborted) throw new DOMException('Operação cancelada.', 'AbortError');
        throw new ApiError(0, 'network_error', 'Não foi possível acessar o servidor.');
      }
    },
  };
}

export type HttpClient = ReturnType<typeof createHttpClient>;
