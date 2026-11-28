import { ApiError, errorMessage } from '../../../api/api-error';

export interface PageStateProps {
  title?: string;
  description?: string;
  error?: unknown;
  loading?: boolean;
  onRetry?: () => void;
}

export function usePageState(props: PageStateProps) {
  return {
    ...props,
    title: props.title ?? (props.loading ? 'Carregando…' : props.error ? 'Não foi possível carregar' : 'Tudo em dia'),
    description: props.error ? errorMessage(props.error) : props.description,
    requestId: props.error instanceof ApiError ? props.error.requestId : undefined,
    role: props.error ? 'alert' as const : 'status' as const,
  };
}
