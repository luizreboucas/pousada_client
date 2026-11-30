import { useQuery } from '@tanstack/react-query';
import { ApiError } from '../../api/api-error';
import { useScope } from '../../app/scope/scope';
import { useServices } from '../../app/services';

export function useAgentConfiguration() {
  const { agents } = useServices();
  const scope = useScope();
  const canManage = ['owner', 'manager'].includes(scope.authorization.membership.role);
  const key = [...scope.queryKey, 'agent'];
  const agent = useQuery({
    queryKey: key,
    queryFn: async ({ signal }) => {
      try {
        return await agents.get(scope.tenant.id, signal);
      } catch (error) {
        if (canManage && error instanceof ApiError && error.status === 404 && error.code === 'not_found') return null;
        throw error;
      }
    },
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });
  return { agent, canManage, key };
}
