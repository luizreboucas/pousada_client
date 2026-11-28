import { useLocation } from 'react-router-dom';

export function useUnavailablePage() {
  const location = useLocation();
  const labels: Record<string, string> = { '/reservas': 'Reservas', '/documentos': 'Documentos', '/assistente': 'Assistente', '/configuracoes': 'Configurações' };
  return { title: labels[location.pathname] ?? 'Página não encontrada', description: labels[location.pathname] ? 'Esta área ainda não está disponível.' : 'Use o menu para continuar o atendimento.' };
}
