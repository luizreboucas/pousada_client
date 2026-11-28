export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly requestId?: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export class StaleContextError extends Error {
  constructor() {
    super('O contexto desta operação foi encerrado.');
    this.name = 'AbortError';
  }
}

export function errorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 401) return 'Sua sessão expirou. Entre novamente.';
    if (error.status === 403) return 'Você não tem permissão para esta operação.';
    if (error.status === 409) return 'Os dados foram alterados. Atualize e tente novamente.';
    if (error.code === 'network_error') return 'Não foi possível acessar o servidor. Verifique sua conexão e tente novamente.';
    return error.message;
  }
  return 'Não foi possível concluir. Tente novamente.';
}

export function shouldRetryRead(failureCount: number, error: Error): boolean {
  if (error.name === 'AbortError') return false;
  if (error instanceof ApiError) {
    return failureCount < 2 && (error.status === 0 || error.status === 429 || error.status >= 500);
  }
  return false;
}
