import { useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useServices } from '../../../app/services';
import { useSession } from '../../../app/session/session.model';
import { ApiError, errorMessage } from '../../../api/api-error';
import { useLogout } from '../../../hooks/session/identity.model';

export function useContextPage() {
  const { tenancy, session } = useServices();
  const snapshot = useSession();
  const logout = useLogout();
  const navigate = useNavigate();
  const [tenantChoice, setTenantChoice] = useState('');
  const [propertyChoice, setPropertyChoice] = useState('');
  const tenants = useQuery({ queryKey: ['session', snapshot.revision, 'tenants'], queryFn: ({ signal }) => tenancy.tenants(signal), enabled: !!snapshot.user });
  const tenantId = tenantChoice || (tenants.data?.length === 1 ? tenants.data[0]!.id : '');
  const properties = useQuery({ queryKey: ['session', snapshot.revision, 'tenant', tenantId, 'properties'], queryFn: ({ signal }) => tenancy.properties(tenantId, signal), enabled: !!snapshot.user && !!tenantId });
  const propertyId = propertyChoice || (properties.data?.length === 1 ? properties.data[0]!.id : '');
  const selection = useMutation({
    mutationFn: async () => {
      const tenant = tenants.data?.find((item) => item.id === tenantId);
      const property = properties.data?.find((item) => item.id === propertyId);
      if (!tenant || !property) throw new ApiError(422, 'invalid_context', 'Selecione a empresa e a pousada.');
      const authorization = await tenancy.context(tenant.id, property.id);
      if (session.selectContext({ tenant, property, authorization }, snapshot.revision)) navigate('/conversas', { replace: true });
    },
  });
  return {
    snapshot, firstName: snapshot.user?.name.split(' ')[0] ?? '', tenants, properties, tenantId, propertyId, selection,
    error: selection.error ? errorMessage(selection.error) : '',
    selectTenant: (value: string) => { setTenantChoice(value); setPropertyChoice(''); selection.reset(); },
    selectProperty: (value: string) => { setPropertyChoice(value); selection.reset(); },
    submit: (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); selection.mutate(); },
    exit: () => logout.mutate(),
  };
}
