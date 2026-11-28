import { Navigate, Route, Routes } from 'react-router-dom';
import { PageState } from '../components/common/PageState/PageState';
import { AuthPage } from '../pages/auth/AuthPage/AuthPage';
import { ContextPage } from '../pages/auth/ContextPage/ContextPage';
import { AppGate } from '../components/layout/AppGate/AppGate';
import { UnavailablePage } from '../pages/common/UnavailablePage/UnavailablePage';

export function AppRoutes() {
  return <Routes>
    <Route path="/entrar" element={<AuthPage key="login" />} />
    <Route path="/ativar" element={<AuthPage key="activation" />} />
    <Route path="/recuperar" element={<AuthPage key="recovery" />} />
    <Route path="/convite" element={<AuthPage key="invitation" />} />
    <Route path="/auth/activation/confirm" element={<AuthPage key="activation" />} />
    <Route path="/auth/recovery/confirm" element={<AuthPage key="recovery" />} />
    <Route path="/invitations/accept" element={<AuthPage key="invitation" />} />
    <Route path="/contexto" element={<ContextPage />} />
    <Route element={<AppGate />}>
      <Route index element={<Navigate to="/conversas" replace />} />
      <Route path="/conversas" element={<PageState title="Caixa de entrada" description="Nenhuma conversa carregada." />} />
      <Route path="/reservas" element={<UnavailablePage />} />
      <Route path="/documentos" element={<UnavailablePage />} />
      <Route path="/assistente" element={<UnavailablePage />} />
      <Route path="/configuracoes" element={<UnavailablePage />} />
      <Route path="*" element={<UnavailablePage />} />
    </Route>
  </Routes>;
}
