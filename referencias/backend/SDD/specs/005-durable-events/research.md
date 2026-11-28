# Pesquisa e decisões — IMP-005

- **Decisão**: SKIP LOCKED e leases com UUID novo por claim; updates condicionados ao token e prazo. **Motivo**: recovery sem aceitar dono anterior. **Alternativas**: fila em memória perde trabalho; broker adicional desnecessário neste estágio.
- **Decisão**: índice único com NULLS NOT DISTINCT para dedup global. **Motivo**: tenant NULL não deve permitir duplicatas. **Alternativa**: índices parciais duplicam definição; PostgreSQL 17 já disponível.
- **Decisão**: emails persistidos como envelope Fernet com chave dedicada e keyring de leitura para rotação. **Motivo**: preservar links após reinício sem guardá-los em texto aberto. Conteúdo autenticado inclui ID/tenant/agregado e é conferido após decrypt. **Alternativas**: plaintext ou derivar segredo da chave JWT acoplam riscos; regenerar link no worker muda a semântica de revogação.
- **Decisão**: email local usa chave determinística de entrega e escrita atômica; SMTP usa Message-ID estável, mas não promete idempotência. Eventos sem retry seguro abandonados/timeout ficam uncertain para revisão. **Motivo**: lease não desfaz um envio.
- **Decisão**: preflight consulta conta/action token ou convite/tenant vigentes. **Motivo**: pedidos repetidos revogam links antigos antes da entrega.
- **Decisão**: manter audit_events de IMP-004; uso/finalização da tentativa são atômicos e medidas têm dedup própria. **Motivo**: não criar auditoria paralela ou inflar indicadores por tentativas.
- **Decisão**: defaults lease 60s, handler timeout 20s, polling 1s, máximo 5 tentativas, atraso 5s exponencial com teto 300s; configuráveis e validados. **Motivo**: operação local simples com timeout menor que lease; sem SLA comercial.
