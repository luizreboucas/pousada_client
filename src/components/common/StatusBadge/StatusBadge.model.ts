export interface StatusBadgeProps { status: string; label?: string }
const labels: Record<string, string> = {
  queued: 'Na fila', extracting: 'Extraindo', chunking: 'Preparando trechos', embedding: 'Processando', indexing: 'Indexando', ready: 'Pronto para revisão', failed: 'Falha',
  draft: 'Rascunho', published: 'Publicado', superseded: 'Substituído', archived: 'Retirado', active: 'Ativo', paused: 'Pausado',
  pending: 'Pendente', confirmed: 'Confirmada', cancelled: 'Cancelada', closed: 'Encerrada', open: 'Aberta',
  connected: 'Conectado', disconnected: 'Desconectado', not_configured: 'Não configurado', awaiting_authorization: 'Aguardando autorização',
};
export function useStatusBadge({ status, label }: StatusBadgeProps) {
  return { label: label ?? labels[status] ?? status, className: ['queued', 'extracting', 'chunking', 'embedding', 'indexing'].includes(status) ? 'processing' : status === 'superseded' ? 'replaced' : status };
}
