import { useQuery } from '@tanstack/react-query';
import { useServices } from '../../../app/services';
import { useSession } from '../../../app/session/session.model';
import type { ActiveScope } from '../../../app/scope/scope';
import { ApiError } from '../../../api/api-error';

export function useAppGate() {
  const { session, tenancy } = useServices();
  const snapshot = useSession();
  const selected = snapshot.selected;
  const queryKey = ['session', snapshot.revision, 'tenant', selected?.tenant.id ?? '', 'property', selected?.property.id ?? ''] as const;
  const authorization = useQuery({
    queryKey: [...queryKey, 'authorization'],
    queryFn: async ({ signal }) => {
      const result = await tenancy.context(selected!.tenant.id, selected!.property.id, signal);
      if (result.tenant_id !== selected!.tenant.id || result.property_id !== selected!.property.id
        || result.membership.user_id !== snapshot.user?.id || result.membership.status !== 'active') {
        throw new ApiError(403, 'forbidden', 'Este contexto não está disponível para sua conta.');
      }
      return result;
    },
    enabled: !!snapshot.user && !!selected,
    staleTime: 15_000,
    refetchInterval: 30_000,
  });
  const scope: ActiveScope | null = selected && authorization.data && !authorization.isError
    ? { ...selected, authorization: authorization.data, revision: snapshot.revision, queryKey } : null;
  return { snapshot, scope, authorization, changeContext: session.clearContext, exit: () => session.end() };
}
