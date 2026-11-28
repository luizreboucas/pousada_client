# US20 — extensão do executor local para auditoria de impedimentos

US20 concluída e convergida em migration0039, reutilizando contratos US19.
Gate de82 provas distintas sem skips em [verification.md](../verification.md).
IMP-017 permanece parcial; processo não implantado em produção.

## Pares e prova R67

Somente dois pares adicionais: `support_audit_retention/support_audit_hold_created` e
`support_audit_retention/support_audit_hold_released`, mantendo oito support_grant de
[US19](support-audit-retention.md). `support_audit_is_target` é o predicado SQL compartilhado
por descoberta/status: dez pares exatos tenant-scoped, nunca combinação genérica de
categorias e ações. A aplicação recebe somente provas booleanas/datas/IDs necessários.

JOIN textual canônico `h.id::text=a.entity_id` e mesmo tenant; atores user/membership
nulos; details objetoJSON contendo somente operator string. Created exige operator igual
a created_by, occurred_at≥created_at e≤released_at quando existente. Released exige par
released_at/by presente, operator igual a released_by e occurred_at≥released_at. Todo fato
ocorre até assessment. Igualdade entre clocks não é exigida: produtor persiste transição
antes de consultar Clock novamente para audit. Autorreferência h.event_id=a.id é negada.
Não se lê fonte original, estado atual do responsável nem outro audit recursivamente.

## Canonicalidade, prontidão e proteção

Canonicalcreated independe da liberação do parent. Prontidão exige released_at não nulo
e≤assessment, separadamente. Parent ativo/revisão vencida não autoriza remoção, mesmo
quando prazo próprio venceu. R67a restringe a prontidão legada a entity_type=support_grant:
GrantID pode ser igual a HoldID entre tabelas e um grant terminado não libera parent ativo.
Snapshot.grant_ended conserva nome/port e representa fonte operacional encerrada.

12 meses de calendário UTC inclusivos/clamped desde occurred_at do próprio AuditEvent;
release tardio não reinicia prazo. Hold próprio sobre o audit pode nascer antes do parent
release e cria recibo com recorded_at anterior; a prova continua válida para remoção
futura. Review vencida não expira hold; release explícito irreversível é necessário.
Parent hold e recibo operacional original permanecem mesmo se AuditEvent original já
foi apagado. Não há exclusão de parent, reconstrução de fonte nem resolução recursiva.

## Comandos e persistência existentes

Mesma CLI `python -m pousada.support_audit_retention run [--once|--status] [--limit 1..100]`,
hold/release-hold/holds/receipt, erros e shapes de US19. Para proteger audit administrativo,
EVENT_ID é UUID do próprio AuditEvent, não parentHoldID de entity_id. Sem flag, loop
rotativo interruptível; operador inicia/supervisiona. Status due/held/unknown sobrepõe,
removed usa evidência marcada; êxito do ciclo contado somente após COMMIT. TxRC poritem,
locks/ledger UUID/guardsdeferred/recibo5campos permanecem. Nenhuma nova tabela/entidade/
port/configuração/CLI/rota/dependência. Remoção usa recibo, sem gerar audit substituto.
Administração pode produzir novos fatos com prazo/parent próprios.

Revision `0039_support_hold_audit_ret`, arquivo `0039_support_hold_audit_retention.py`.
Upgrade copia definições originais controladas para support_audit_grant_is_canonical e
support_audit_grant_has_ended; CREATE OR REPLACE preserva OIDs das funções públicas.
Sem DML duranteupgrade. Downgrade adquire ACCESS EXCLUSIVE NOWAIT antespreflight e recusa
qualquer receipt/hold/keyretired antesDDL, inclusive história0038: recibo de fonteausente
não guarda categoria. Semhistória restaura corpos públicos/OIDs e remove helpers/predicado.

Preserva negócio/grants/operadores/auditglobal-reservas/outbox/originais/ZIPs. Não define
expurgo de metadados operacionais, prazo fiscal, destruiçãoWAL/backups/fornecedor ou
fechamento017/018G1. Política BASE147/183/184;sem deploy ouconclusãoUS20 presumidos.

## Compatibilidade com extensãoUS21

0040_export_cleanup_audit_ret mantém os10pares US19/20 eadiciona sóos2pares de limpeza
confirmada de exportações. OIDspúblicos/corpos0039 preservados,readiness legado cercadopor
categoria para impedir empréstimo deUUID entreGrant/Hold/Artifact. Snapshot.grant_ended
passa a representar também ArtifactPURGED. Protocolos de parenthold/recibopré-release/
holdpróprio permanecem,semnova tabela/port/CLIargs/rota. SódescriçãoCLIseamplia;mesmaentrada.

Audits de limpeza podem receber hold próprio ainda emPURGING,gerando os mesmos fatos
administrativos de hold deste contrato. Essa proteção não apagaArtifact/Job/token/outbox/
.sealed nem repeteI/O;removerum audit nunca cria audit substituto. Gate/convergênciaUS21
emverification.md,semconclusão presumida. BASE186 e
[contratoUS21](export-cleanup-audit-retention.md).
