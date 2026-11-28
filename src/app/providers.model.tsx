import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useServices } from './services';
import { useSession } from './session/session.model';

export function useSessionLifecycle() {
  const { session, identity } = useServices();
  const snapshot = useSession();
  useQuery({
    queryKey: ['session', snapshot.revision, 'identity'],
    queryFn: ({ signal }) => identity.me(signal),
    enabled: !!snapshot.user,
    staleTime: 30_000,
    refetchInterval: 60_000,
  });
  useEffect(() => {
    if (snapshot.expiresAt === null) return;
    const timer = window.setTimeout(() => session.expire(snapshot.revision), Math.max(0, snapshot.expiresAt - Date.now()));
    return () => window.clearTimeout(timer);
  }, [snapshot.expiresAt, snapshot.revision, session]);
}
