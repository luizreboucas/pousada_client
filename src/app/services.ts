import { createSettingsApi } from '../api/settings/settings.api';
import { createReservationsApi } from '../api/reservations/reservations.api';
import { createContext, useContext } from 'react';
import { createHttpClient } from '../api/http-client';
import { createIdentityApi } from '../api/identity/identity.api';
import { createTenancyApi } from '../api/tenancy/tenancy.api';
import { createConversationsApi } from '../api/conversations/conversations.api';
import { createKnowledgeApi } from '../api/knowledge/knowledge.api';
import { createCatalogApi } from '../api/catalog/catalog.api';
import { createAgentsApi } from '../api/agents/agents.api';
import { config } from './config';
import { createQueryClient } from './query-client';
import { SessionStore } from './session/session-store';

export function createServices() {
  const queryClient = createQueryClient();
  const session = new SessionStore(queryClient);
  const http = createHttpClient({ baseUrl: config.apiBaseUrl, getAuth: session.getAuth, onUnauthorized: session.expire });
  return { queryClient, session, http, identity: createIdentityApi(http), tenancy: createTenancyApi(http), conversations: createConversationsApi(http), knowledge: createKnowledgeApi(http), agents: createAgentsApi(http), catalog: createCatalogApi(http), reservations: createReservationsApi(http), settings: createSettingsApi(http) };
}

export type Services = ReturnType<typeof createServices>;
export const ServicesContext = createContext<Services | null>(null);

export function useServices() {
  const services = useContext(ServicesContext);
  if (!services) throw new Error('ServicesProvider não encontrado.');
  return services;
}
