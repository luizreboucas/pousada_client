import type { ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ServicesContext } from './services';
import type { Services } from './services';
import { useSessionLifecycle } from './providers.model';

function SessionLifecycle({ children }: { children: ReactNode }) {
  useSessionLifecycle();
  return children;
}

export function AppProviders({ services, children }: { services: Services; children: ReactNode }) {
  return <ServicesContext.Provider value={services}><QueryClientProvider client={services.queryClient}><SessionLifecycle>{children}</SessionLifecycle></QueryClientProvider></ServicesContext.Provider>;
}
