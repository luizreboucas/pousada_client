import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { AuthPage } from '../pages/auth/AuthPage/AuthPage';
import { ContextPage } from '../pages/auth/ContextPage/ContextPage';
import { AppGate } from '../components/layout/AppGate/AppGate';
import { UnavailablePage } from '../pages/common/UnavailablePage/UnavailablePage';
import { ConversationsPage } from '../pages/conversations/ConversationsPage/ConversationsPage';
import { DocumentsPage } from '../pages/knowledge/DocumentsPage/DocumentsPage';
import { AgentPage } from '../pages/agents/AgentPage/AgentPage';
import { CatalogPage } from '../pages/catalog/CatalogPage/CatalogPage';
import { AgendaPage } from '../pages/reservations/AgendaPage/AgendaPage';

import { BookingsPage } from '../pages/reservations/BookingsPage/BookingsPage';

import { SettingsPage } from '../pages/settings/SettingsPage/SettingsPage';
import { PrivacyPage } from '../pages/settings/PrivacyPage/PrivacyPage';

function PrivacyRoute() {
  const { tenantId } = useParams();
  return <PrivacyPage key={tenantId} />;
}

export function AppRoutes() {
  return <Routes>
    <Route path="/entrar" element={<AuthPage key="login" />} />
    <Route path="/ativar" element={<AuthPage key="activation" />} />
    <Route path="/recuperar" element={<AuthPage key="recovery" />} />
    <Route path="/convite" element={<AuthPage key="invitation" />} />
    <Route path="/auth/activation/confirm" element={<AuthPage key="activation" />} />
    <Route path="/auth/recovery/confirm" element={<AuthPage key="recovery" />} />
    <Route path="/invitations/accept" element={<AuthPage key="invitation" />} />
    <Route path="/privacidade/:tenantId" element={<PrivacyRoute />} />
    <Route path="/contexto" element={<ContextPage />} />
    <Route element={<AppGate />}>
      <Route index element={<Navigate to="/conversas" replace />} />
      <Route path="/conversas" element={<ConversationsPage />} />
      <Route path="/reservas" element={<AgendaPage />} />
      <Route path="/reservas/operacoes" element={<BookingsPage />} />
      <Route path="/documentos" element={<DocumentsPage />} />
      <Route path="/assistente" element={<AgentPage />} />
      <Route path="/catalogo" element={<CatalogPage />} />
      <Route path="/configuracoes" element={<SettingsPage />} />
      <Route path="*" element={<UnavailablePage />} />
    </Route>
  </Routes>;
}
