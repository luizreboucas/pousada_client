const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
const parsed = new URL(baseUrl);
if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password || parsed.search || parsed.hash || parsed.pathname !== '/') {
  throw new Error('VITE_API_BASE_URL deve conter somente a origem HTTP(S) da API, sem /api/v1 ou credenciais.');
}
export const config = { apiBaseUrl: parsed.origin };
