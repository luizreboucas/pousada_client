import { useSyncExternalStore } from 'react';
import { useServices } from '../services';

export function useSession() {
  const { session } = useServices();
  return useSyncExternalStore(session.subscribe, session.getSnapshot, session.getSnapshot);
}
