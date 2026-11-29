import { useMutation } from '@tanstack/react-query';
import { useServices } from '../../app/services';

export function useLogout() {
  const { identity, session } = useServices();
  return useMutation({
    mutationFn: async () => {
      const revision = session.getSnapshot().revision;
      let notice = '';
      try { await identity.logout(); }
      catch { notice = 'Você saiu deste navegador. Não foi possível confirmar a revogação no servidor.'; }
      if (session.isCurrent(revision)) session.end(notice);
    },
  });
}
