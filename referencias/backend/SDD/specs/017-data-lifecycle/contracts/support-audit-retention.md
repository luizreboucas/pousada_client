# US19/US20/US21 — retenção local das auditorias de suporte e limpeza de exportações

US19 concluída/convergida em `0038_support_audit_retention` e no executor local.
Gate123provas distintas sem skips em [verification.md](../verification.md).
IMP-017 permaneceparcial;processo não implantado emprodução.

## Seleção e prova

O escopo original US19 seleciona `audit_events` tenant-scoped com `entity_type=support_grant` e ações
`support_granted`, `support_revoked`, `support_profile_read`, `support_catalog_read`,
`support_reservation_read`, `support_knowledge_read`, `support_channel_read` e
`support_conversation_read`. US20 acrescenta somente os dois pares administrativos
descritos abaixo. US21 acrescenta dois pares de limpeza confirmada de exportações,
totalizando doze pares exatos na descoberta; ver extensão0040 abaixo. Prazo inclusivo: `occurred_at` +
12 meses de calendário UTC, com dia ajustado ao fim do mês (29/02 → 28/02), não 365 dias.

A classificação SQL exige grant da mesma empresa por ID textual canônico, JSON objeto
com chaves exatas/valores string, property/scope/operator_revision correspondentes,
UUIDs extras canônicos e item_kind/scope compatíveis. Concessão/revogação comprovam o
membership original e seu usuário; leituras exigem actor_user_id do operador e
actor_membership_id nulo. Todo fato ocorre a partir de created_at e até a avaliação;
concessão/leitura antecedem expires_at, leitura ocorre até revoked_at inclusive e
revogação ocorre a partir de revoked_at. Não se exige igualdade entre o instante do
produtor e o do grant. Expiração ou revogação deve ter ocorrido até a avaliação.
Recurso lido não precisa continuar existindo; nenhum conteúdo de negócio é carregado.
Fonte incoerente, futura, não canônica ou grant ainda aberto permanece `unknown`.

Na extensão US20, a mesma CLI/recibo/holds passa a selecionar
`support_audit_retention/support_audit_hold_created` e
`support_audit_retention/support_audit_hold_released`. Atores são nulos e details
contém somente operator string correspondente a created_by/released_by do parent hold
da mesma empresa, identificado por h.id::text=entity_id. Created ocorre a partir de
created_at e até released_at se existente; released exige par de liberação e ocorre
a partir de released_at. Todos até assessment; h.event_id=a.id é autorreferência negada.
Canonicalcreated independe de liberação; prontidão exige parent explicitamente
liberado até assessment. Não consulta fonte original nem responsável atual, não recursa.
Recibo pré-release e hold próprio continuam válidos; revisão vencida bloqueia.
O prazo é do próprio audit e liberação tardia não o reinicia. Parent hold/receipt
permanecem mesmo com fonte original ausente. [Contrato US20](support-hold-audit-retention.md).

## Execução local

```text
python -m pousada.support_audit_retention run [--once|--status] [--limit 1..100]
```

Sem flags executa loop interruptível entre itens por SIGINT/SIGTERM, com cursor UUID
rotativo em memória e retomada pelo estado persistido. Default limit=100; `--once` e
`--status` são mutuamente exclusivos. Status somente leitura retorna `due`, `held`,
`unknown`, `review_due`, `removed`: due é descoberta temporal, held/unknown podem se
sobrepor e não representam uma partição de elegibilidade. Removed conta recibos marcados.

Cada lote retorna JSON `selected/removed/skipped/failed` e motivos
`already_removed/missing/not_due/unknown/held`. Uma transação READ COMMITTED por item;
removed/skipped só são confirmados depois do COMMIT. Falha de um item preserva rollback,
incrementa failed e permite continuar o lote; saída final não zero se houve falha.
Mensagens fixas não expõem exceções privadas. O operador precisa iniciar e supervisionar
o processo; disponibilizar a CLI não instala serviço nem agenda execução em produção.

## Administração confiável

```text
hold --tenant-id UUID --event-id UUID --hold-id UUID --responsible-user-id UUID --reason CODE --review-at UTC --actor ASCII
release-hold --tenant-id UUID --hold-id UUID --actor ASCII
holds --tenant-id UUID --event-id UUID [--limit 1..100] [--offset N]
receipt --tenant-id UUID --event-id UUID
```

Os subcomandos usam o mesmo módulo Python e banco configurado. Motivo corresponde a
`^[a-z][a-z0-9_.-]{0,79}$`, ator a `^[A-Za-z0-9_-]{1,120}$`; revisão UTC deve ser futura.
Responsável ACTIVE/verificado é exigido na criação. Replay com a mesma intenção retorna
o hold original; conflito não altera fatos. Release/replay não dependem do estado atual
do responsável. Revisão vencida não expira hold, liberação explícita é irreversível.
`holds` default limit=100/offset=0; receipt retorna null quando não há recibo no contexto
válido, ou cinco campos: id, tenant_id, occurred_at, recorded_at, removed_at. Não contém
ator original, grant, ação, details, texto, hash ou cópia do evento. Negação/conflito/falha
retornam mensagem sanitizada e código não zero; uso/configuração inválidos usam código 2.

## Persistência e limites

Ordem de locks: Tenant → IdentityKey → Audit → Receipt/Hold → User. Executor/admin usam
READ COMMITTED; produtores antigos continuam compatíveis com RC e RR. O ledger global
`audit_identity_keys(id,retired)` contém somente UUID e booleano. Backfill atômico e
UPSERT `id=id RETURNING retired` sincronizam produtores; RR conserva sua semântica nativa
40001. Chave retired impede reintrodução por outra empresa ou categoria.

Recibo marcado, chave retired e DELETE da fonte pertencem à mesma transação, com guards
deferred no COMMIT; fatos/remoção/liberação são irreversíveis. Downgrade recusa qualquer
recibo, hold ou chave retired antes de DDL. Recibos e holds não têm expurgo neste recorte.
Não há audit copiando o evento removido: recibo é a evidência mínima. Somente hold/release
geram audit administrativo próprio, categoria `support_audit_retention`, fora dos oito pares originais. US20 inclui só
esses dois pares canônicos após parent release; não cria audit de remoção.

O pipeline apaga apenas AuditEvents elegíveis. Preserva grants, usuários/operadores,
auditoria global e de reservas, outbox, dados de negócio, originais físicos e ZIPs com
seus prazos próprios. Não cria HTTP/permissão/provedor/dependência nem certifica eliminação
de WAL, backups, restaurações ou fornecedor. Conservação fiscal e IMP-017/018/G1 permanecem
fora deste fechamento. Política BASE-147/181/182.

## Extensão0039 — preservação dos contratos

Revision `0039_support_hold_audit_ret`, arquivo `0039_support_hold_audit_retention.py`:
sem nova tabela/port/CLI/rota. Helpers preservam as definições originais controladas;
CREATE OR REPLACE mantém OIDs públicos. support_audit_is_target reúne os10pares para
adapter/status. R67a restringe ramoGrant pelo entity_type, inclusive GrantID=HoldID.
Snapshot.grant_ended significa fonteoperacionalencerrada, mantendo compatibilidade.
Upgrade não fazDML;downgrade recusa qualquerreceipt/hold/keyretired antesDDL,poisrecibo
semfonte não conservacategoria;semhistória restaura corpos/OIDs originais. Gate e
convergênciaUS20 separados emverification.md;semconclusãopresumida oudeploy. BASE184.

## Extensão0040 — limpeza confirmada de exportações

US21 inclui exatamente tenant_export_artifact/export_purge_started e export_purged,
com ArtifactID/Tenant/JobID canônicos,atoresNULL eJSONobjetoapenasjob_idstring. R68confere
mínimo COALESCE(expires_at,created_at+7diasUTC),purged_at presente≥mínimo ecronologia do
próprioaudit:started≥mínimo/≤purged_atquandoexiste;purged≥purged_at;todooccurred≤assessment.
Started canônico emPURGING permitehold/Receiptpré-confirmação;prontidão requerPURGED e
purged_at≤assessment. FalhaI/O/claim/rollbackpósdelete permanece protegida atéconfirmação;
semJobEXPIRED/currentArtifact/outboxACK obrigatórios. Holdpróprio/reviewvencida bloqueiam.
Prazo audit12meses desde própriofato;confirmação tardia não reinicia;ZIP7diaspreservado.

Revision0040_export_cleanup_audit_ret/arquivo0040_export_cleanup_audit_retention.py copia
3corpos0039 parahelpers eORREPLACEpreserva3OIDspúblicos. Scope12pares;prontidão legado
cercada porcategoria impedeUUIDborrowGrant/Hold/Artifact. grant_ended significa fonte
operacionalencerrada. Nenhuma nova tabela/port/CLIargs/rota;descriçãoCLIampliada,mesmo
módulo. Upgrade semDML;downgradeNOWAITrecusa qualquerReceipt/Hold/keyretired antesDDL,
semhistória restaura0039/OIDs. PreservaArtifact/Job/token/todosoutbox/.sealed/holds/receipts;
retentor não fazI/O nem repete limpeza/publicação. Gate/convergênciaUS21separados,
semconclusãopresumida/deploy/fiscal/backup/fornecedor/017/018G1. BASE186 e
[contratoUS21](export-cleanup-audit-retention.md).
