import { QueryClient } from '@tanstack/react-query';
import { shouldRetryRead } from '../api/api-error';

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: shouldRetryRead, staleTime: 15_000 },
      mutations: { retry: false },
    },
  });
}
