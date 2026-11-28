# Tasks: Ciclo de dados — IMP-017 parcial

**Input**: [spec.md](spec.md),[plan.md](plan.md),research,data-model,contracts e quickstart.
**Status**: US1–62concluídas/convergidas;581/581tarefas/556FR468AC334SC=1358obrigações. US62coref5a708c/gate18executados+10archreuse/BASE268/convergênciaa23f38f. IMP017parcial; próximo escopo próprio.
**Raiz**: backend no pai deSDD;paths abaixo relativos à raiz da aplicação.
**Execução**: doisagentes no total porpadrão,fronteiras explícitas;principal serializa testes/DB/migrations/Git,conformeAGENTS e skillprojeto.
Cada marco verificado é publicado em main e o SHA remoto é confirmado antes de avançar.
**Escopo**: 552tarefas concluídas; US1–59fechadas. Não concluem o IMP017 completo.

## Phase 1 — Setup

- [x] T001 Conferir fontes,dependências/HEAD e inventário de cópias em SDD/specs/017-data-lifecycle/data-inventory.md;registrar análise read-only e baseline em verification.md (FR-010).

## Phase 2 — Foundation

- [x] T002 Revisar e implementar agregado puro/factories tipadas `TenantDataRequest` em src/pousada/modules/tenancy/domain/data_requests.py,erro em domain/errors.py e Protocol em domain/ports/data_requests.py;kind `export`/`closure`,status somente `awaiting_policy`,UUIDs e created_at UTC;create geraid/reconstitute preserva;verificar tests/unit/test_data_requests.py e mapa tests/architecture/test_lifecycle.py (FR-002/010).
- [x] T003 Implementar migration migrations/versions/0026_data_requests.py,src/pousada/modules/tenancy/infrastructure/persistence/data_request_models.py e data_requests.py com mapper reconstitute;NOT NULL,PKid,UQtenant/id,UQtenant/kind,CHECKkind/status,FKtenant eFKtenant/solicitante RESTRICT;downgrade recusa dados antes deDDL;registrar metadata em migrations/env.py e fixtures tests/conftest.py/tests/integration/conftest.py;provar FKs,CHECKs,unicidade,reconstituição e guarda em tests/integration/test_data_requests.py (FR-002/003/004).

## Phase 3 — US1 Registrar intenção (P1,MVP)

**Goal**: dois tipos de comprovante,sem execução,com autoria/auditoria e deduplicação.
**Independent Test**: solicitar,reabrir sessão e repetir cada tipo preserva o original;
falha de audit não deixa registro;nenhum efeito operacional/externo.

- [x] T004 [US1] Implementar caso DataRequests.request em src/pousada/modules/tenancy/application/use_cases/data_requests.py e DTO estrito em presentation/dto/data_requests.py;require_owner obtém lock/revalida antes de get_by_kind;add+audit(action requested,details kind/status) só na criação,sem commit;resposta created distingue replay;sem worker/outbox/credencial/conteúdo livre (FR-001/002/003/004/007/008/009).
- [x] T005 [US1] Compor dependências em src/pousada/composition/data_requests.py e POST em src/pousada/modules/tenancy/presentation/data_requests_router.py;registrar main.py;JWT atual,JSONResponse nativo201/200,no-store,TeamDenied404 e validação422 conforme contracts/http.md (FR-001/002/008/009).
- [x] T006 [US1] Provar POST com login/JWT real,dois tipos,replay após outra sessão,corpo estrito/401/404/422,auditoria atômica/falha e ausência de mudanças em acesso/reservas/conteúdo/outbox/inbox/uso/notificações em tests/integration/test_data_requests.py (FR-001/002/004/008/009;SC-001/004/005).
- [x] T007 [US1] Provar duas criações simultâneas em transações PostgreSQL distintas,deixando mesmo id/autoria/data e uma auditoria em tests/integration/test_data_requests.py;aguardar lock real,sem sessão compartilhada entre tarefas concorrentes do produto (FR-003/007;SC-002).

## Phase 4 — US2 Consultar como proprietário atual (P1)

**Goal**: consulta isolada e revogação imediata de autoridade,sem efeito em GET.
**Independent Test**: proprietário atual lista somente até2 comprovantes do tenant;
transferência troca quem consulta/cria,preservando autoria original.

- [x] T008 [US2] Implementar DataRequests.list_requests e GET em src/pousada/modules/tenancy/application/use_cases/data_requests.py e presentation/data_requests_router.py;require_owner atual,DTO items no máximo2,ordem created_at/id,no-store e nenhuma escrita (FR-005/007/009).
- [x] T009 [US2] Provar duas empresas,gestor/atendente/financeiro/admin sem propriedade,vínculo/usuário/tenant revogado e transferência pela operação pública em tests/integration/test_data_requests.py;novo proprietário lê/replay preserva autor,antigo nega escrita/leitura e GET não produz efeitos (FR-001/005/006/007;SC-003).
- [x] T010 [US2] Provar corrida real com transferência confirmada enquanto request aguarda lock de tenant em tests/integration/test_data_requests.py;tentativa do antigo proprietário nega após lock,sem novo pedido/audit (FR-006/007;SC-003).

## Phase 5 — Verificação e preservação do bloqueio

- [x] T011 Executar lint/formato,mypy src tests,arquitetura,testes focais e suíte completa PostgreSQL/Chroma,Alembic current/check e quickstart;registrar comandos/resultados/limites em SDD/specs/017-data-lifecycle/verification.md (FR-001–010;SC-001–005).
- [x] T012 Sincronizar README.md,docs/DESIGN.md,docs/schemas.md,docs/DECISIONS.md,docs/roadmap.md e docs/IMPLEMENTATION_LOOP.md com o recorte real;017 segue parcial,políticaBASE147aprovada e retenções específicas pendentes,sem liberar018/G1 (FR-010;SC-005).
- [x] T013 Executar speckit-converge read/append-only contra SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;corrigir lacunas fora da invocação e repetir até clean,no escopo independente (FR-001–010;SC-001–005).
- [x] T014 Registrar fechamento somente do recorte independente em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md;publicar commit/push main,confirmar remoto e preservar próximo passo:aplicar políticaBASE147no próximo recorte017 antes de018 (FR-010).

## Dependencies & Execution Order

T001→T002→T003→US1(T004→T005→T006→T007)→US2(T008→T009→T010)→T011→T012→T013→T014.
US2 usa a fundação e os comprovantes deUS1;uma prova de leitura pode usar fixtures persistidas
independentes. Cada tarefa é executada em sequência,inclusive verificações.
Nenhuma oportunidade de execução com múltiplos agentes é autorizada.

## Implementation Strategy

Primeiro domínio/ports revisados,então persistência,custos/efeitos ausentes e testes de risco
reais;depois US1/US2. Escrever provas de integridade e autorização antes dos consumidores
quando necessário;registrar evidência honesta,sem exigir teste para mero texto.
MVP é o comprovante deUS1;continuar autonomamente US2 e gate do recorte.
Não implementar permissões/duração de suporte,exportação/descarte ou novos estados de
execução com política sintética. Política operacional definida porBASE147;retenções específicas permanecem pendentes.
Este primeiro recorte não executa a política aprovada.

## Phase 6 — Corretiva do gate completo (antes deT011)

- [x] T015 Atualizar lista explícita de reset/tabelas esperadas em tests/integration/test_migrations.py para incluir tenant_data_requests;gate completo revelou DuplicateTableError após limpeza omitir tabela0026,533PASS antes da falha. Preservar prova upgrade/downgrade real e verificar focal migrations+metadata antes de novo full;sem alterar DDL do produto (FR-002/004;SC-001/004).

Dependência corretiva:T010→T015→T011→T012→T013→T014. IDs existentes preservados;
15tarefas totais. Executar em sequência. Falha não fechaT011 nem constitui gate aprovado.

## Phase 7 — Foundation do suporte

- [x] T016 Conferir BASE147/DATA_POLICY,contratos de identidade/perfil e locks existentes;registrar revisão R8–R10e análise em SDD/specs/017-data-lifecycle/verification.md (FR-012/016/018/019).
- [x] T017 Implementar/revisar SupportOperator eSupportGrant puros/factories em src/pousada/modules/tenancy/domain/support.py,erro domain/errors.py e Protocol domain/ports/support.py;operatorrevision>=1,grantUUIDs/scope property_profile,UTC,0<TTL<=2h,revogação única>=createdAt;disable/enable não reativaepochantigo;testar primeiro tests/unit/test_support_access.py e incluir ambos no mapa tests/architecture/test_lifecycle.py (FR-012/013/014/015/018).
- [x] T018 Implementar migrations/versions/0027_support_access.py,models/mapper/repo em src/pousada/modules/tenancy/infrastructure/persistence/support_models.py e support.py;PKs/UQtenant,key/UQtenant,id/FKsRESTRICTtenant/property/autor/operador,CHECKsTTL/escopo/parrevogação,triggerfactsimutáveis/revogaçãoirreversível;downgrade recusa dados antesDDL;registrar metadata/fixtures/resetbaselinefunção e atualizar testelegado head dinâmico em tests/integration/test_data_requests.py;provar integridade/roundtrip em tests/integration/test_support_access.py (FR-013/014/015/017/018).

## Phase 8 — US3 Concessão e leitura real do perfil (P1)

**Goal**: proprietário/gestor autoriza operador identificado até2h e pode revogar;leitura
real de perfil comercial selecionado é auditada,sem emprestar identidade de funcionário.
**Independent Test**: login como gestor cria grant;operadorJWTsem vínculo lê perfil;
revogação/expiry/disable bloqueia nova leitura;outros operadores/pousadas/empresas negados.

- [x] T019 [US3] Implementar cadastro administrativo de operador em src/pousada/modules/tenancy/application/use_cases/support.py,composition/support.py e src/pousada/support.py;UserRepository.get(lock=True) coordena roster inclusiverownova;CLIset-operator --enabled/--disabled --actorid sem PII/secrets;habilitar exige usuário ativo/verificado,alteração incrementarevision,audit atômico;testePG/CLIsem criar contas/enviar mensagens em tests/integration/test_support_access.py (FR-012/017/018).
- [x] T020 [US3] Implementar gestão de grant em application/use_cases/support.py,presentation/dto/support.py,presentation/support_router.py ecomposition/support.py;POSTestritoUUIDkey/property/operator/scope/duration_minutes1..120intnão bool,201novo/200replay,409keydiverge;GETPage1..100/offset;POSTrevokeidempotente;owner/manager atuais com tenantlock antesauth/dedup,audit atômico,nativeDTO/no-store e404negação;registrarmain.py (FR-011/013/014/015/017).
- [x] T021 [US3] Implementar leitura do perfil por operador em application/use_cases/support.py e presentation/support_router.py;tenantlock→userrowlock→operator/grant/revision→property/profile do próprio módulo;verificar atualactive/verified/pilot/property/scope,created<=now<expiry e semrevogação;PropertyProfileResponseexplícito/audit antes de liberar resultado,sem importar routercliente/sem membershipfictícia,sem ampliar outras rotas (FR-012/013/016/017/018/019).
- [x] T022 [US3] Provar API/JWT proprietário/gestor e papéis negados,replays/keydiverge semrenovar,2tenants/2properties/2operators,expiryfronteira/revoke/auditrollback e disable→enable;disputaPG real com leitura aguardando revogação e cadastroCLI concorrente,sessões separadas/lockobservado em tests/integration/test_support_access.py;zero alterações do perfil por suporte/zero conteúdo no audit (FR-011–019;SC-006–009).

## Phase 9 — Gate e convergência do suporte

- [x] T023 Executar Ruff/formato,mypy src tests,arquitetura,focais PG/JWT/CLI/metadata/migrations e fullPG/Chroma;Alembic dev current/check;documentar comandos/limites em SDD/specs/017-data-lifecycle/verification.md (FR-011–019;SC-006–009).
- [x] T024 Sincronizar README.md,docs/DESIGN.md,docs/schemas.md,docs/roadmap.md,docs/DECISIONS.md e docs/IMPLEMENTATION_LOOP.md para suporte realmente montado,somente profile,sem alegar017/018/produção completos (FR-019).
- [x] T025 Executar speckit-converge read/append-only contra SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;corrigir lacunas fora da invocação/repetir atéclean,sem reescrever marcadoresdurante comando (FR-001–019;SC-001–009).
- [x] T026 Fechar somente recorteUS3em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md,publicar main/confirmarremoto e selecionar próximo recorte017conformeBASE147;retenções específicas e demaisgates preservados (FR-010/019).

## Ordem da ampliaçãoUS3

Primeiro recorteT001–015já fechado em1baecc8. AgoraT016→T017→T018→T019→T020→T021→T022→
T023→T024→T025→T026. Domínio/ports verificados antes de consumidores;comandossequenciais.
26IDsúnicos;sem paralelismo. Recortes seguintes de exportação/encerramento/descarte exigem
seu próprio refinamento antes do código;decisão operacional aprovada não será perguntadanovamente.

## Phase 10: Convergence

- [x] T027 Alinhar título,input,resumo/contexto/escopo corrente de SDD/specs/017-data-lifecycle/plan.md aos dois recortes0026/0027 e preservar o histórico do primeiro;clarificar README.md que reabilitar operador não restaura grant antigo e nova autorização cria nova concessão (plan:Summary/Technical Context;FR-018/SC-008;partial;LOW).
- [x] T028 Especificar em SDD/specs/017-data-lifecycle/spec.md FR-017/SC-009 que auditoria de consulta se refere ao perfil pelo operador de suporte;lista de comprovantes pelo autorizador continua leitura de metadados conforme contracts/support.md,sem introduzir evento/retorno de conteúdo novo. Preservar IDs/aceites e evidência funcional existente (FR-017/SC-009;partial;LOW).

Dependência corretiva:T024→T025avaliação→T027→T028→T025nova convergência→T026.

## Phase 11 — Fundação US4

Plano publicado/remoto confirmado em6d56c3e. Testes são exigidos pela spec/constitution
para estas regras sensíveis; implementar valores e ports antes de consumidores.

- [x] T029 Conferir domínio/ports e ordem de locks existentes, fontes BASE147/150 e desenho US4; executar speckit-analyze read-only e registrar fora da invocação em SDD/specs/017-data-lifecycle/verification.md (FR-020–034;SC-010–016).
- [x] T030 Implementar/revisar quatro agregados puros com create/reconstitute em src/pousada/modules/tenancy/domain/exports.py e erro em domain/errors.py: ExportPolicy modos normal/commercial_suspension/security_hold/legal_hold,revision≥1,reason_code1..80; ExportToken digest64hex,auth_version/policy_revision≥0,confirmação0<TTL≤5min,ticket0<TTL≤24h,consumo irreversível; TenantExport prazo7dias,queued/building/ready/failed/cancelled/expired,ready+7dias,tentativas; ExportArtifact reserved/ready/purging/purged,size>0/hash64hex para ready,sem ressurreição. TodosUUID/UTC-aware; testes em tests/unit/test_exports.py e mapa tests/architecture/test_lifecycle.py (FR-021/026/028/029/030).
- [x] T031 Definir/revisar Protocols puros em src/pousada/modules/tenancy/domain/ports/exports.py,src/pousada/shared/domain/export.py e shared/domain/ports/exports.py: repository scoped,ExportScope/ExportPart/ExportTable/originais,ExportAuthority,ExportContributor e ExportArchiveStore; inputs tipados sem SQL/ORM/DTO cliente,sem token bruto em repr/eventos (FR-023/024/025/029).
- [x] T032 Implementar caso público identity de confirmação da senha atual em src/pousada/modules/identity/application/use_cases/reauthentication.py e port domain/ports/reauthentication.py; user→credential lock,usuário ativo/verificado,auth_version vigente,senha jamais persistida/logada; composição explícita e testes reais/falhas em tests/integration/test_export_identity.py (FR-020/021/025).
- [x] T033 Implementar migrations/versions/0028_tenant_exports.py e models em src/pousada/modules/tenancy/infrastructure/persistence/export_models.py para política/token/job/artefato,PK/UQtenant/id/UQtenant,key/FKscompostas RESTRICT(exceto cicloartefatoNOACTIONdeferred),CHECKs enum/tempo/digest/tentativa,sem CASCADE;downgrade recusa dados antesDDL. Registrar migrations/env.py,tests/conftest.py,tests/integration/conftest.py e reset/expected em tests/integration/test_migrations.py;trocar cabeça literal0027 por dinâmica em tests/integration/test_support_access.py (FR-021/022/025/028/030).
- [x] T034 Implementar mapper/repository explícito em src/pousada/modules/tenancy/infrastructure/persistence/exports.py,sempre scoped/reconstitute/sem commit;provar roundtrip,CHECKs/FKs/replay/rollback e downgrade real em tests/integration/test_exports.py (FR-021/022/025/028/030).

## Phase 12 — US4 Cópia privada dos dados de negócio (P1)

**Goal**: proprietário reautentica, solicita, acompanha e baixa ZIP privado consistente;
expiração e falhas são recuperáveis, sem descarte de originais ou efeito em fornecedor.
**Independent Test**: duas empresas/pousadas com dados/originais sintéticos, worker real,
ZIP inspecionado, token de download separado, manager/support/foreign negados e cleanup
apaga somente cópia após7dias; roubo de claim/transferência/hold não liberam arquivo antigo.

- [x] T035 [US4] Implementar autoridade/política administrativa em src/pousada/modules/tenancy/application/use_cases/exports.py,composition/exports.py e src/pousada/exports.py;tenant→user locks,owner atual/verified/auth_version/policy_revision;normal exige active/pilot,comercial explícito permite somente exportação,holds/unclassified/CLOSED negam. CLIset-policy com motivo/ator sanitizados,revision/audit atômicos,sem rota de override tenant (FR-020/025/030/031).
- [x] T036 [US4] Implementar confirmação e pedido em application/use_cases/exports.py usando identity público:prova≤5min/hash-only/uso único vinculada a tenant/user/member/auth_version/revision/purpose/job;consumo+job+outboxID-only+audit atômicos,clientUUID replay só após auth atual,keydivergente409,nenhuma execução de intenção legada awaiting_policy (FR-020/021/022/026/031).
- [x] T037 [US4] Implementar contribuições públicas tenancy/identity em respectivos application/use_cases/export_data.py,domain/ports/export_data.py e infrastructure/persistence/export_data.py;allowlists de cadastro/equipe/perfis/branding/concessões/comprovantes e usuários vinculados via autoridade pública;sem hashes/tokens/auth_subject,sem importar adapter/model alheio (FR-023/025).
- [x] T038 [US4] Implementar contribuições públicas catalog/channels em respectivos application/use_cases/export_data.py,domain/ports/export_data.py e infrastructure/persistence/export_data.py;dados comerciais/canais normalizados com allowlists,sem secret_ref/config privada/payload fornecedor (FR-023/025).
- [x] T039 [US4] Implementar contribuição conversations nos respectivos application/use_cases/export_data.py,domain/ports/export_data.py e infrastructure/persistence/export_data.py;contatos/conversas/mensagens/notas/handoffs/anexos/estados normalizados,sem inbox/filas/payload brutos,sempre tenant autorizado (FR-023/025).
- [x] T040 [US4] Implementar contribuição knowledge em application/use_cases/export_data.py,domain/ports/export_data.py e infrastructure/persistence/export_data.py;arquivos/documentos/versões e descritores internos de todos originais locais,sem storage_key público/chunks/vetores;ready ausente/hash/size divergente falha,deleted/não baixado explícito,sem fetch externo (FR-023/024/025/032).
- [x] T041 [US4] Implementar contribuições reservations/agents em respectivos application/use_cases/export_data.py,domain/ports/export_data.py e infrastructure/persistence/export_data.py;solicitações/reservas/agenda/comunicações e configuração versionada/regras autorizadas com schema conhecido;sem comandos/payloads/runs/turns/snapshots técnicos brutos (FR-023/025).
- [x] T042 [US4] Implementar ZIP/manifesto e filesystem próprio em src/pousada/modules/tenancy/infrastructure/export_archive.py,configuração em shared/settings.py e git/dockerignore;0700/0600,UUID paths/O_NOFOLLOW,gravação atômica/checksum,CSV antiformula/JSON lossless,limites técnicos,lock por artefato/tombstone permanente impedindo writer atrasado;testes reais filesystem/falhas em tests/unit/test_export_archive.py (FR-024/025/028/029/032/033).
- [x] T043 [US4] Implementar captura/publicação e handler build em application/use_cases/exports.py,infrastructure/export_handler.py e composition/exports.py;outbox claim fencing+tentativa,SQL REPEATABLE READ separado do I/O,reauthorize antes capture/ready,limite/prazo/falha honestos,nenhum job lógico duplicado/ready parcial/rebuild terminal (FR-022/023/026/029/031/032).
- [x] T044 [US4] Implementar handler cleanup no mesmo infrastructure/export_handler.py e composição;reservar agenda órfão created+7dias,publicar agenda ready+7dias atomicamente;purging antesI/O,sealing+delete+ack/audit recuperáveis,expiração nega imediatamente mesmo worker parado,sem ressuscitar tentativa tardia/sem apagar fonte (FR-028/029/031/033).
- [x] T045 [US4] Implementar emissão de ticket e entrega em application/use_cases/exports.py;prova específica fresh,owner/auth_version/revision/job/artifact atuais,ticket≤24h e≤expiry7dias,headers secretos/sem URLbearer,verificação checksum e audit confirmado antes de bytes,rollback não libera conteúdo (FR-020/021/025/027/031).
- [x] T046 [US4] Montar DTOs/rotas nativas no-store em src/pousada/modules/tenancy/presentation/dto/exports.py,presentation/exports_router.py,composition/exports.py,composition/worker.py e main.py;registrar build/cleanup no worker padrão antes de habilitar produtores;GETstatus scoped/failure/overdue,401/404/409/422,sem path físico ou segredos em logs (FR-020/022/026/027/029/034).
- [x] T047 [US4] Provar ponta a ponta e disputasPG/filesystem em tests/integration/test_exports.py:JWT/password/confirm/tickets/ZIPCSVJSONoriginais,duastenants/pousadas,segredos/sentinelas ausentes,owner transfer/hold/versionrevoked,comercialvsunclassified/manager/support,expiry≤5min/24h/7dias,replay/rollbackaudit/claimlost/ACKlost/falhaI/O/limite/sourcecorrupt/cleanup tardio;originais intactos (FR-020–034;SC-010–016).

## Phase 13 — Gate, documentação e convergência US4

- [x] T048 Executar Ruff/formato,mypy src tests,arquitetura/focais/suítePGChroma completa,Alembicdev current/check e registrar comandos/contagens/limites em SDD/specs/017-data-lifecycle/verification.md;nenhum fake apresentado como integração externa (FR-020–034;SC-010–016).
- [x] T049 Atualizar README.md,docs/DESIGN.md,docs/schemas.md,docs/roadmap.md,docs/DECISIONS.md,docs/IMPLEMENTATION_LOOP.md e SDD/specs/017-data-lifecycle/quickstart.md com comportamento realmente montado/limites e cobertura;017/outrosleitores/encerramento/retentores/018/G1 permanecem pendentes (FR-033/034).
- [x] T050 Executar speckit-converge contra SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md,registrar em verification.md,append correções fora da invocação e repetir atéclean;sem alterar tarefa histórica para ocultar lacuna (FR-020–034;SC-010–016).
- [x] T051 Fechar somente US4 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após evidência integrada/publicação main/remoto;selecionar próximo recorte017 e executar spec→plan→tasks→implement,sem antecipar descarte fiscal/documentos ou gate018 (FR-033/034).

## Ordem US4 e estratégia

T001–T028 preservadas/concluídas. Agora T029→T030→…→T051, **um agente e comandos em
sequência**, sem novos marcadores de paralelismo. Cada marco coerente verificado publica
commit/push main e confirma SHA remoto antes do próximo. T030/T031 bloqueiam consumidores;
T043/T044 precedem produtorHTTP T046. Projeções isoladas sozinhas não concluem US4.
MVP do incremento = caminho real request→build→download→expire/cleanup com autorização,
manifesto e originais; não é plano, endpoint sem worker ou ZIP parcial. US1–3 continuam
testáveis por seus testes existentes e gate global. Não há deploy nem envio real autorizado.

## Phase 14: Convergence

- [x] T052 Corrigir o docstring de src/pousada/composition/exports.py para descrever fábricas HTTP/worker já montadas, removendo a afirmação obsoleta de produtores não montados; preservar comportamento e contratos (plan:Montagem HTTP;T046/T049;partial;LOW).

## Phase 15 — Fundação US5

- [x] T053 Revisar domínio/ports/grants/locks e executar speckit-analyze read-only contra SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar resultado fora da invocação em verification.md,preservando US1–4/52tarefas (FR-035–042;SC-017–021).
- [x] T054 Acrescentar SupportScope.PROPERTY_CATALOG em src/pousada/modules/tenancy/domain/support.py e CHECKscope IN ('property_profile','property_catalog') em infrastructure/persistence/support_models.py;migration migrations/versions/0029_support_catalog.py somente troca CHECK,downgrade recusa qualquer grantcatálogo inclusive revogado antesDDL,preservando perfis/triggers/FKs. Definir enum puro resource_type/resource/service em catalog/domain/support_catalog.py e Protocol CatalogSupportReader em catalog/domain/ports/support_catalog.py;sem writer/list/ORM. Provar factories/category/upgrade/guard/roundtrip reais em tests/unit/test_support_access.py e tests/integration/test_support_catalog.py (FR-035/037/041/042;SC-018).

## Phase 16 — US5 Leitura individual do catálogo (P1)

**Goal**: concessão de catálogo permite operador consultar um dos três cadastros da pousada
com auditoria antes da entrega;grants de perfil e rotas normais permanecem independentes.
**Independent Test**: gestor concede property_catalog;operadorJWT semmembership lê item
conhecido;outroitem/pousada/tenant/categoria nega;revoke impede nova leitura.

- [x] T055 [US5] Implementar ReadSupportCatalog(CatalogSupportReader) em src/pousada/modules/catalog/application/use_cases/support_catalog.py usando CatalogRepository scoped tenant/property/item;retornar ResourceType|Resource|Service puro,conferir IDs,negar ausente/foraescopo via CatalogNotFound,sem expandir relações/preços/mídia/listar. Provar três tipos/estados/isolamento PostgreSQL em tests/integration/test_support_catalog.py (FR-036/037/040/042;SC-017/021).
- [x] T056 [US5] Implementar SupportAccess.catalog_grant em src/pousada/modules/tenancy/application/use_cases/support.py,SupportCatalogAccess em use_cases/support_catalog.py,provider em src/pousada/composition/support.py e GETcatalog/{kind}/{item_id} em tenancy/presentation/support_router.py;tenant→user locks,JWTauth_version atual,operatorrevision/grantTTL/category/property atuais,reauth após leitura;port próprio do catálogo,DTOs existentes/nativo/no-store/404opaco/422enumUUID,audit mínimo support_catalog_read antesbytes/get_session:function,sem commit na aplicação nem mudança do leitorperfil (FR-035–040/042;SC-017–021).
- [x] T057 [US5] Completar aceites em tests/integration/test_support_catalog.py:JWT real/owner-manager-replay-revoke,três tipos/futurearchived,2tenants/2properties,categoria cruzada,grant histórico,roles/rotas normais negados,expiry/revision/auth_version/disable→enable;esperaPGreal porrevogação e desabilitação,rollbackaudit e constraintdeferred real noCOMMIT sem conteúdo,zero mudança em catálogo/reservas/arquivos/outbox e audit semtexto (FR-035–042;SC-017–021).

## Phase 17 — Gate e convergência US5

- [x] T058 Executar Ruff/formato,mypy src tests,focais/arquitetura/metadata/migrations e suítePGChroma completa,Alembicdevhead/check;registrar comandos/contagens/limites em SDD/specs/017-data-lifecycle/verification.md,preservando evidências históricas2024 (FR-035–042;SC-017–021).
- [x] T059 Atualizar README.md,docs/DESIGN.md,docs/schemas.md,docs/roadmap.md,docs/DECISIONS.md,docs/DATA_POLICY.md,docs/IMPLEMENTATION_LOOP.md e SDD/specs/017-data-lifecycle/{spec,plan,quickstart,contracts/support-catalog}.md com comportamento realmente montado;017/encerramento/descarte/outrosleitores/018 seguem pendentes (FR-041/042).
- [x] T060 Executar speckit-converge read/append-only no contexto SDD/specs/017-data-lifecycle,registrar em verification.md,corrigir fora da invocação/repetir atéclean e publicar checkpoints main/remoto (FR-035–042;SC-017–021).
- [x] T061 Fechar somente US5 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após gate/converge/publicação,registrando próximo recorte elegível017 sem antecipar retenção específica,018/G1 ou promessa de execução em background (FR-042).

## Ordem e estratégia US5

T001–052 preservadas/concluídas. T053→T054→T055→T056→T057→T058→T059→T060→T061.
Testes de riscos exigidos pelo aceite/constitution;domínio/port revistos antes dos
consumidores. MVP é concessão real→item individual→audit confirmado→revoke/negação;
não basta rota/plano/reader sem consentimento. Um agente,uma tarefa por vez,comandos
sequenciais e commit/push main/remoto por marco. Sem novos marcadores de paralelismo.

## Phase 18: Convergence

- [x] T062 Alinhar Input/Summary de SDD/specs/017-data-lifecycle/plan.md ao incremento US5 já implementado, com referências42FR/34AC/21SC e categoria/reader/auditoria atuais; identificar os parágrafosUS1–4 como histórico, preservando decisões e contratos (plan:Input/Summary;T059;partial;LOW).

## Phase 19 — Fundação US6

- [x] T063 Revisar domínio/ports/repos/projeções de reservas e executar speckit-analyze read-only contra SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar fora da invocação em verification.md,preservando US1–5/62tarefas (FR-043–050;SC-022–026).
- [x] T064 Acrescentar SupportScope.PROPERTY_RESERVATIONS em src/pousada/modules/tenancy/domain/support.py,CHECKtrêscategorias em infrastructure/persistence/support_models.py e migrations/versions/0030_support_reservations.py;downgrade recusa qualquer grantreservas inclusive revogado/expirado antesDDL,sem converter finalidade/preservando perfil-catalogo. Definir ReservationSupportKind request|booking em reservations/domain/support.py e Protocol puro ReservationSupportReader em domain/ports/support.py. Provar grant/factories/upgrade/CHECK/guard/roundtripPG em tests/unit/test_support_access.py e tests/integration/test_support_reservations.py (FR-043/045/049;SC-023).

## Phase 20 — US6 Leitura individual de solicitação/reserva (P1)

**Goal**: consentimento específico permite operador consultar registro atual da pousada,
sem snapshot técnico ou expansão,com auditoria confirmada antes de conteúdo.
**Independent Test**: gestor concede categoria;JWToperador lê request/booking conhecido;
dados foraescopo eoutras categorias negados;revoke/expiry/epoch impedem nova entrega.

- [x] T065 [US6] Implementar ReadSupportReservation(ReservationSupportReader) em src/pousada/modules/reservations/application/use_cases/support.py com reposscoped existentes e validaçãoID;DTOs explícitos SupportRequestResponse/SupportBookingResponse/SupportTermsResponse em presentation/dto/support.py,sem communications_url/source/source_json,com itens atuais/condições tipadas e IDs sem expansão. Provar dois tipos/terminal/duas pousadas-empresas/sentinelasJSON e escopoPG em tests/integration/test_support_reservations.py (FR-044/045/048/049;SC-022/026).
- [x] T066 [US6] Implementar reservation_grant ehelper privado _category_grant em src/pousada/modules/tenancy/application/use_cases/support.py,preservando catalog_grant/perfil;SupportReservationAccess em use_cases/support_reservations.py com port do dono,revalidação antes/depois e auditIDs support_reservation_read. Compor get_support_reservation_access em src/pousada/composition/support.py eGETreservations/{kind}/{item_id} em tenancy/presentation/support_router.py;JWTauth_version/epoch/TTL/tenant→user/pousada atuais,nativo/DTO/no-store/404opaco/422 e get_session:function antesbytes,sem commit/writer/list/job novo (FR-043–049;SC-022–026).
- [x] T067 [US6] Completar aceitesPG/JWT em tests/integration/test_support_reservations.py:owner/manager/replay/revoke,duasempresas/pousadas,perfil-catálogo-reservas independentes,negados roles/conta/epoch/auth_version/TTL,expiração durante leitura,esperaPGreal porrevoke/disable/versão;constraint deferred real falha noCOMMIT sem conteúdo/audit parcial,registros/agenda/filas imutados,sentinelas brutas excluídas e zero write/confirm/cancel/list/export/rotas como membro (FR-043–050;SC-022–026).

## Phase 21 — Gate e fechamento US6

- [x] T068 Executar Ruff/formato,mypy src tests,arquitetura/metadata/migrations/focais e suítePGChroma completa,Alembicdev0030head/check;registrar comandos/resultados/limites em SDD/specs/017-data-lifecycle/verification.md,preservando gatehistórico2066 e sem chamar fornecedor real (FR-043–050;SC-022–026).
- [x] T069 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,quickstart,data-inventory,data-model,contracts/support-reservations,contracts/support}.md com o fluxo montado,Input/Summary atuais,campos/exclusões/gate reais;017/outrosleitores/encerramento/descarte/018 permanecem pendentes (FR-048–050).
- [x] T070 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar em verification.md,implementar corretivas fora da invocação e repetir atéclean,publicando cada marco main/remoto (FR-043–050;SC-022–026).
- [x] T071 Fechar apenas US6 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após gate/converge/publicação;selecionar próximo recorte017 elegível e continuar conforme autorização,sem antecipar decisões específicas/gates externos ou prometer execução após fim da sessão (FR-050).

## Ordem US6

T001–062 preservadas/concluídas. T063→T064→T065→T066→T067→T068→T069→T070→T071.
Domínio/ports antes de consumidores;provas sensíveis exigidas por spec/constitution.
MVP:grant próprio→registro atual seguro→audit commit→revoke/expiry nega;reader isolado
ou endpoint sem autoridade não conclui recorte. Um agente/comandos sequenciais/main.

## Phase 22 — Revisão US7

- [x] T072 Revisar UserRepository/AuthenticateAccessToken/locks/read_profile e executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar fora da invocação em verification.md,sem novo domínio/port/schema (FR-051–054;SC-027/028).

## Phase 23 — US7 Identidade atual após espera (P1)

**Goal**: perfil revalida auth_version do servidor após espera como catálogo/reservas,
sem mudar consentimento/formato ou exigir outra senha.
**Independent Test**:HTTPautentica comJWTantigo enquantoUPDATEusersaguarda commit;reader
é observado bloqueado,depoisdo commitnega;eJWTnovo lêmesmo grant sem alterarconsentimento.

- [x] T073 [US7] Escrever primeiro testesHTTP/PG em tests/integration/test_support_identity.py para perfil/catálogo/reservas aguardando userrowlock comauth_version incrementada,observar pg_blocking_pids antescommit,negar conteúdo/audit e aceitar novo login no mesmo grant;expiry durante getperfil. Implementar auth_version obrigatório keyword-only em src/pousada/modules/tenancy/application/use_cases/support.py:read_profile usa _category_grant(PROPERTY_PROFILE) antes/depois e preserva DTO/defaultperfil/audit. Passar claims.auth_version em presentation/support_router.py e adaptar caller tests/integration/test_support_access.py;revisar e verificar focais/arquitetura/lint/tipos antespublicar (FR-051–054;SC-027/028).

## Phase 24 — Gate e fechamento US7

- [x] T074 Executar Ruff/formato,mypy,arquitetura/metadata/migrations/focais e fullPGChroma,Alembicdev0030/check;registrar evidência em SDD/specs/017-data-lifecycle/verification.md e sincronizar README.md,docs/{DESIGN,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e feature{spec,plan,quickstart,contracts/support,contracts/support-identity}.md com garantia atual/gate real e limites017;sem presumir retenções ou novo dado (FR-053/054;SC-027/028).
- [x] T075 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md,corrigir fora da invocação/repetir atéclean e registrar em verification.md,publicando cada marco main/remoto (FR-051–054;SC-027/028).
- [x] T076 Fechar apenas US7 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após gate/converge/publicação;registrar e continuar próximo recorte elegível017 conforme autorização,sem antecipar decisões/gates externos nem execução em background após fim (FR-054).

## Ordem US7

T001–071 preservadas/concluídas. T072→T073→T074→T075→T076,um agente/comandos sequenciais.
TesteHTTPreal antes da alteração;sem nova migration/agregado/port,preservar formato e
efeitos anteriores. Publicar cada etapa verificada emmain econfirmar remoto antes da próxima.

## Phase 25 — Revisão e fundação US8

- [x] T077 Revisar DocumentRepository/DocumentVersion/DocumentScope/locks e executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar fora da invocação em verification.md,preservando US1–7/76tarefas e contratos existentes (FR-055–062;SC-029–033).
- [x] T078 Acrescentar SupportScope.PROPERTY_KNOWLEDGE em src/pousada/modules/tenancy/domain/support.py,CHECKquatrocategorias em infrastructure/persistence/support_models.py e migrations/versions/0031_support_knowledge.py com guarda antesDDL para qualquer grantknowledge;preservar perfil/catálogo/reservas. Definir KnowledgeSupportReader puro em src/pousada/modules/knowledge/domain/ports/support.py retornando tuple[Document,DocumentVersion]. Escrever provas de factory/categoria/downgradePG primeiro em tests/unit/test_support_access.py e tests/integration/test_support_knowledge.py;revisar domínio/port antesconsumidores (FR-055/057/061;SC-030).

## Phase 26 — US8 Versão individual de conhecimento (P1)

**Goal**:grant explícito permite diagnóstico de uma versão da pousada com conteúdo manual
 e dados de negócio,sem campos internos ou download,com audit confirmado antes de conteúdo.
**Independent Test**:gestor concede property_knowledge;JWToperador lê par documento/versão
 da pousada;global/foraescopo/DELETED/categoria errada negam;revoke impede nova consulta.

- [x] T079 [US8] Implementar ReadSupportDocumentVersion(KnowledgeSupportReader) em src/pousada/modules/knowledge/application/use_cases/support.py,DocumentRepository scoped/doclock/populate_existing/DELETEDnegado/par exato eproperty_id explícito;SupportDocumentVersionResponse.from_domain explícito em presentation/dto/support.py,sem metadata/error_detail/jobs/profiles/chunks/vetores/bytes ou referências expandidas. Provar manual/upload,arquivado/versão anterior/globais/deleted/2pousadas-empresas e campos sentinela em tests/integration/test_support_knowledge.py (FR-056/057/060/061;SC-029/033).
- [x] T080 [US8] Implementar knowledge_grant com scopefixo em src/pousada/modules/tenancy/application/use_cases/support.py e SupportKnowledgeAccess em use_cases/support_knowledge.py:autorizar antes/depois,port do dono,DocNotFound→SupportDenied,auditIDs support_knowledge_read. Compor get_support_knowledge_access em src/pousada/composition/support.py eGETknowledge/documents/{document_id}/versions/{version_id} em tenancy/presentation/support_router.py;JWTatual/tenant→user→doc/sessionfunction antesbytes/nativo/no-store/404opaco/422,sem novos writers/list/jobs (FR-055–061;SC-029–033).
- [x] T081 [US8] Completar aceitesPG/JWT em tests/integration/test_support_knowledge.py:owner/manager/replay/revoke/quatrocategorias independentes,roles/rotas normais negados,expiração/epoch/auth_version/disable→enable,esperaSQLobservada após revoke/disable/versão e expiry durante leitura;COMMITdeferred real falha sem conteúdo/audit parcial;sentinelas internas excluídas,documentos/versões/arquivos/filas imutados,zero lista/busca/download/publicação/reprocessamento/export ou acesso de funcionário (FR-055–062;SC-029–033).

## Phase 27 — Gate e fechamento US8

- [x] T082 Executar Ruff/formato,mypy,arquitetura/metadata/migrations/focais e fullPGChroma,Alembicdev0031head/check;registrar comandos/resultados/limites em SDD/specs/017-data-lifecycle/verification.md,sem fornecedor real ou gate sintético (FR-055–062;SC-029–033).
- [x] T083 Sincronizar README.md,docs/{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,quickstart,data-model,data-inventory,contracts/support-knowledge,contracts/support}.md com fluxo montado,campos/exclusões/gate reais e limites017;preservar histórico e retenções pendentes (FR-060–062).
- [x] T084 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar em verification.md,corrigir fora da invocação/repetir atéclean e publicar main/remoto por marco (FR-055–062;SC-029–033).
- [x] T085 Fechar somente US8 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após gate/converge/publicação;registrar próximo recorte elegível017 e continuar conforme autorização,sem antecipar decisões/gates externos ou prometer execução após fim da sessão (FR-062).

## Ordem US8

T001–076 preservadas/concluídas. T077→T078→T079→T080→T081→T082→T083→T084→T085.
Domínio/port antesconsumidores,um agente/uma tarefa/comandos sequenciais. MVP égrant próprio→
versão scoped segura→auditcommit→revogação/expiry nega;endpoint isolado não conclui recorte.
Publicar cada marco verificado emmain econfirmar remoto antes do próximo. Sem novo[P].

## Phase 28 — Corretiva de dependência fria antes de T081

- [x] T086 Corrigir a dependência HTTP fria SystemClock em src/pousada/shared/infrastructure/security.py com construtor explícito sem argumentos;Protocol herdado expõe args/kwargs ao FastAPI antes da primeira instância,causando422 em POSTknowledge válido e mascarando autorização. Escrever primeiro regressão em processo Python frio com FastAPI/TestClient eOpenAPI em tests/api/test_clock_dependency.py,sem overrides de relógio/autoridade;remover diagnóstico temporário do testeUS8 e repetir aceitesHTTP/arquitetura/lint/tipos (FR-060/061;SC-033;plan:montagemHTTP;partial).

Dependência corretiva:T080→T081provas→T086→T081aceites→T082→T083→T084→T085.
Não altera política/tempo/permissões;restabelece a construção HTTP sem parâmetros técnicos.

## Phase 29 — Revisão e fundação US9

- [x] T087 Revisar ChannelRepository/ChannelConnection/ambiente/locks e executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar fora da invocação em verification.md,preservando US1–8/86tarefas e contratos existentes (FR-063–070;SC-034–038).
- [x] T088 Acrescentar SupportScope.PROPERTY_CHANNELS em src/pousada/modules/tenancy/domain/support.py,CHECKcinco categorias em infrastructure/persistence/support_models.py e migrations/versions/0032_support_channels.py com guarda antesDDL para qualquer recibo channels,preservando quatrocategorias. Definir projeção pura ChannelSupportConnection em src/pousada/modules/channels/domain/support.py e Protocol ChannelSupportReader em domain/ports/support.py,sem campos privados/novo agregado. Escrever provas primeiro em tests/unit/test_support_access.py e tests/integration/test_support_channels.py para factory/categorias/SQLimutável/upgrade/guard/roundtrip (FR-063/065/069;SC-035).

## Phase 30 — US9 Canal individual e diagnóstico registrado (P1)

**Goal**:grant próprio permite operador consultar canal e diagnóstico da última conexão
no ambiente do servidor,com projeção do dono sem campos privados e auditoria antesbytes.
**Independent Test**:gestor concede property_channels;JWToperador consulta canal conhecido;
canal global/foraescopo/categoria errada negam;revoke impede nova consulta.

- [x] T089 [US9] Implementar ReadSupportChannel(ChannelSupportReader) em src/pousada/modules/channels/application/use_cases/support.py com repo scoped/lock/refresh,property explícita,ambiente válido do servidor,última conexão com associação conferida e projeção privada excluída antes da fronteira. Implementar SupportChannelResponse/SupportChannelConnectionResponse.from_domain em presentation/dto/support.py,sem webhook/capabilities/config. Provar connected/failed/disconnected/sem conexão,versão atual vsantiga/outroambiente,2pousadas/empresas/global e port/DTOsem sentinelas em tests/integration/test_support_channels.py (FR-064/065/068/069;SC-034/038).
- [x] T090 [US9] Implementar channel_grant com scopefixo em src/pousada/modules/tenancy/application/use_cases/support.py e SupportChannelAccess em use_cases/support_channels.py:autorizar antes/depois,port do dono,ChannelNotFound→SupportDenied,auditIDs support_channel_read sem endereço/estado. Compor get_support_channel_access em src/pousada/composition/support.py com settings.environment sem gateway eGETchannels/{channel_id} em tenancy/presentation/support_router.py;JWTatual/tenant→user→channel/sessionfunction/nativo/no-store/404opaco/422,sem writers/list/history/jobs (FR-063–069;SC-034–038).
- [x] T091 [US9] Completar aceitesPG/JWT em tests/integration/test_support_channels.py:owner/manager/replay/revoke/cinco categorias independentes e antigas preservadas,roles/rotas normais negadas,expiração/epoch/auth_version/disable→enable,waitsHTTPobservados porrevoke/disable/versão/estado de conexão eexpiry durante leitura;COMMITdeferred real sem conteúdo/audit parcial;campos privados ausentes noport/DTO/logs,zero alterações de canais/conexões/mensagens/filas,sem lista/histórico/config/disconnect/testsend/export ou acesso de funcionário (FR-063–070;SC-034–038).

## Phase 31 — Gate e fechamento US9

- [x] T092 Executar Ruff/formato,mypy,arquitetura/metadata/migrations/focais e fullPGChroma,Alembicdev0032head/check;registrar comandos/resultados/limites em SDD/specs/017-data-lifecycle/verification.md,sem fornecedor real ou gate sintético (FR-063–070;SC-034–038).
- [x] T093 Sincronizar README.md,docs/{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,quickstart,data-model,data-inventory,contracts/support-channels,contracts/support}.md com fluxo/projeção privada/ambiente/gate reais e limites017,preservando histórico/retenções pendentes (FR-068–070).
- [x] T094 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar em verification.md,corrigir fora da invocação/repetir atéclean e publicar marcos main/remoto (FR-063–070;SC-034–038).
- [x] T095 Fechar somente US9 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após gate/converge/publicação;registrar próximo recorte elegível017 conforme autorização,sem antecipar decisões/gates externos ou prometer execução após fim da sessão (FR-070).

## Ordem US9

T001–086 preservadas/concluídas. T087→T088→T089→T090→T091→T092→T093→T094→T095.
Domínio/port antes de consumidores,um agente/uma tarefa/comandos sequenciais. MVP égrant
próprio→canal scoped/projeção permitida→auditcommit→revoke/expiry nega. Publicar cada
marco verificado emmain econfirmar remoto antes do próximo;sem novos marcadores paralelos.

## Phase 32 — Revisão e fundação US10

- [x] T096 Revisar ConversationReader/modelos/vínculos imutáveis/controle/ports de channels e executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar fora da invocação em verification.md,preservando US1–9/95tarefas (FR-071–079;SC-039–044).
- [x] T097 Acrescentar SupportScope.PROPERTY_CONVERSATIONS em src/pousada/modules/tenancy/domain/support.py,CHECKseis categorias em infrastructure/persistence/support_models.py e migrations/versions/0033_support_conversations.py com guarda antesDDL,preservando cinco anteriores. Definir PropertyChannelScope em src/pousada/modules/channels/domain/ports/property_scope.py eprojeções puras ConversationSupportMedia/Message em conversations/domain/support.py e ConversationSupportReader em domain/ports/support.py,sem privados/novo agregado. Escrever provas primeiro em tests/unit/test_support_access.py e tests/integration/test_support_conversations.py para categoria/SQL/replay/guard/roundtripPG (FR-071/074/078;SC-040).
- [x] T098 Implementar ReadPropertyChannelScope(PropertyChannelScope) em src/pousada/modules/channels/application/use_cases/property_scope.py com repo.getscoped/refresh/IDs/property explícita,nolockextra efalseglobal/ausente/foraescopo,sem ler conexão/gateway. Provar binding com2empresas/pousadas/global/missing e proibir current_connection em tests/integration/test_support_conversations.py antes do consumidor (FR-074/078;SC-039/044).

## Phase 33 — US10 Conversa/mensagem individuais (P1)

**Goal**:grant próprio permite diagnóstico individual com origem comprovada porchannels,
projeção de mensagem sem privados e auditoria confirmada antes de conteúdo.
**Independent Test**:gestor concede property_conversations;operadorJWT lê conversa euma
mensagem indicada;canalglobal/foraescopo/outraconversa/categoria errada negam;revoke impede.

- [x] T099 [US10] Implementar ReadSupportConversation(ConversationSupportReader) em src/pousada/modules/conversations/application/use_cases/support.py,bridge antes deget_message,tenant/conversa/mensagem/origem exatos,projeção explícita sem campos privados. Implementar SupportConversationResponse/SupportMessageResponse/SupportMessageMediaResponse.from_domain em presentation/dto/support.py,bodyreprFalse/sem expansão. Provar inbound/internal/outbound/media/human/closed,2empresas/pousadas/global/outraconversa/origem e privacidade antes da fronteira em tests/integration/test_support_conversations.py (FR-072–074/077/078;SC-039/043/044).
- [x] T100 [US10] Implementar conversation_grantfixo em src/pousada/modules/tenancy/application/use_cases/support.py e SupportConversationAccess.read_conversation/read_message em use_cases/support_conversations.py:reauthorize antes/depois,ConversationNotFound→SupportDenied,DTOdo dono/auditIDs support_conversation_read semtexto. Compor get_support_conversation_access em src/pousada/composition/support.py e doisGETconversations/{conversation_id} e/{conversation_id}/messages/{message_id} em tenancy/presentation/support_router.py;JWT/UUID/nativo/no-store/404opaco/422/sessionfunction antesbytes,sem gateway/settings de fornecedor/controle/jobs (FR-071–078;SC-039–044).
- [x] T101 [US10] Completar aceitesPG/JWT em tests/integration/test_support_conversations.py:owner/manager/replay/revoke/seiscategorias independentes e antigas preservadas,roles/rotas normais negadas,TTL/epoch/auth_version/disable→enable,waitsHTTP observados emambosGETs porrevoke/disable/versão eexpiry durante leitura;COMMITdeferred real nosdoisGETs semconteúdo/audit parcial;port/DTO/logs semprivados,business/controle/notificações/filas intactos e zero lista/history/search/export/download/intervenção/nota/envio oumembership (FR-071–079;SC-039–044).

## Phase 34 — Gate e fechamento US10

- [x] T102 Executar Ruff/formato,mypy,arquitetura/metadata/migrations/focais e fullPGChroma,Alembicdev0033head/check;registrar comandos/resultados/limites em SDD/specs/017-data-lifecycle/verification.md,sem fornecedor real ou gate sintético (FR-071–079;SC-039–044).
- [x] T103 Sincronizar README.md,docs/{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,quickstart,data-model,data-inventory,contracts/support-conversations,contracts/support}.md com vínculo/projeção/rotas/gate reais e limites017,preservando histórico/retenções pendentes (FR-077–079).
- [x] T104 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar em verification.md,corrigir fora da invocação/repetir atéclean e publicar main/remoto por marco (FR-071–079;SC-039–044).
- [x] T105 Fechar somente US10 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após gate/converge/publicação;registrar próximo recorte elegível017 conforme autorização,sem antecipar decisões/gates externos nem execução após fim da sessão (FR-079).

## Ordem US10

T001–095 preservadas/concluídas. T096→T097→T098→T099→T100→T101→T102→T103→T104→T105.
Domínio/ports antes de consumidores ebridge publicado antes do reader. Um agente/uma tarefa/
comandos sequenciais. MVP égrant próprio→origem comprovada→item seguro→auditcommit→revoke
nega;sem novos marcadores paralelos. Cada marco verificado publica main/remoto antes do próximo.


## Phase 35 — Revisão e fundação US11

- [x] T106 Revisar estados/queries/locks atuais e executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar depois em verification.md,conservar 105tarefas/US1–10 e revisar ports antes dos consumidores (FR-080–087;SC-045–049).
- [x] T107 Definir dataclasses puras frozen/kw_only ReservationClosureFacts(open_requests,pending_bookings,confirmed_bookings),ConversationClosureFacts(pending_messages,uncertain_messages,accepted_messages),AgentClosureFacts(running_simulations,active_turns,uncertain_turns),todos bool obrigatórios,em src/pousada/modules/{reservations,conversations,agents}/domain/closure.py e ports {Reservation,Conversation,Agent}ClosureReader.read(tenant_id)->projeção em domain/ports/closure.py. Sem agregado/factory/mapalifecycle novo;verificar arquitetura/tipos (FR-081/085;SC-045).

## Phase 36 — US11 Consulta preparatória do proprietário (P1)

**Goal**:nove sinais explícitos de pendências,somenteowner/tenantatual,sem efeito ou certificado de quitação.
**Independent Test**:ownerJWTconsulta,muda pendência pela operação do dono,nova consulta reflete fato;outrotenant/papel não lê,nenhum relatório executa encerramento.

- [x] T108 [US11] Escrever provasPG primeiro em tests/integration/test_closure_readiness.py e implementar SqlAlchemyReservationClosureReader(ReservationClosureReader) em src/pousada/modules/reservations/infrastructure/persistence/closure.py;trêsEXISTS portenant em ReservationRequestModel(open),BookingModel(pending/confirmed),sem data/projeção de conteúdo. Provar 2empresas/múltiplaspousadas/terminais/confirmed antigo/pedidos fechados/convertidos e somenteleitura (FR-081/082/085/086;SC-045/046/048).
- [x] T109 [US11] Escrever provasPG primeiro em tests/integration/test_closure_readiness.py e implementar SqlAlchemyConversationClosureReader(ConversationClosureReader) em src/pousada/modules/conversations/infrastructure/persistence/closure.py;EXISTS MessageModel tenant/directionoutbound/status queued|sending,uncertain,accepted. Inbound/internal/delivered/read/failed/cancelled não acionam;nenhuma leitura body/media/dispatch/fornecedor nem efeitos. Provar estados/isolamento (FR-081/083/085/086;SC-045/046/048).
- [x] T110 [US11] Escrever provasPG primeiro em tests/integration/test_closure_readiness.py e implementar SqlAlchemyAgentClosureReader(AgentClosureReader) em src/pousada/modules/agents/infrastructure/persistence/closure.py;EXISTS tenant/runrunning/turnprepared|generating/turnuncertain. Provar estados/terminais/deadlinevencido/2empresas sem reconstruir snapshots ou chamar modelo (FR-081/084/085/086;SC-045/046/048).
- [x] T111 [US11] Implementar ClosureReadiness em src/pousada/modules/tenancy/application/use_cases/closure_readiness.py,require_owner/tenantlock→actoruserlock/refresh/auth_versionint obrigatório antes/depois dos três ports;TeamDenied em versão inválida. DTOs explícitos em presentation/dto/closure.py,GET /api/v1/tenants/{tenant_id}/closure-readiness em presentation/closure_router.py,nativo/JWT/no-store/404opaco/422;composition/closure.py na mesma sessãofunction e main.py. Provar HTTP/JWTpositivo/novaconsulta após resolver fato em tests/integration/test_closure_readiness.py (FR-080/081/085–087;SC-045/048/049).
- [x] T112 [US11] Completar aceites em tests/integration/test_closure_readiness.py:owneratual/roles/contas/tenant/2empresas,waitsHTTPpg_blocking_pids por transferência eauth_version,reauth antes/depois,falha cada port semparcial,querysem autoridade,relatório/DTOs sem conteúdo e snapshotalltables/audit/pedidos íntegros,inclusive relatório vazio elegacyclosure receipt. Zero ações/automação/modelo/fornecedor e grants de suporte não ampliados (FR-080–087;SC-045–049).

## Phase 37 — Gate e fechamento US11

- [x] T113 Executar Ruff/formato,mypy,arquitetura/metadata/focais/fullPGChroma eAlembicdev0033check;registrar comandos/resultados/limites em SDD/specs/017-data-lifecycle/verification.md,sem nova migration/fornecedor real (FR-080–087;SC-045–049).
- [x] T114 Sincronizar README.md,docs/{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,contracts/closure-readiness}.md com GET/sinais/autoridade/gate/limites reais,sem concluir017 (FR-085–087).
- [x] T115 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md,registrar depois em verification.md,corrigir lacunas fora da invocação/repetir atéclean;publicar cada marco main/remoto (FR-080–087;SC-045–049).
- [x] T116 Fechar somenteUS11 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após gate/converge;registrar próximo recorte elegível de confirmação/automação/carência porSpecKit,sem presumir execução/descarte/política jurídica nem concluir017/018/G1 (FR-087).

## Ordem US11

T001–105 preservadas/concluídas. T106→T107→T108→T109→T110→T111→T112→T113→T114→T115→T116.
Domínio/ports antes leitores;cada dono lido/testado em sequência antes do coordenadorHTTP.
Nenhum novo marcador de paralelismo,agente ou comando concorrente. Main/remoto por marco.


## Phase 38 — Revisão e fundação US12

- [x] T117 Revisar estados/locks/fasesI/O/reauth/exportação e executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md;registrar depois em verification.md,manter 116tarefas/US1–11 e revisar domínio/ports antesconsumidores (FR-088–104;SC-050–057).
- [x] T118 Implementar TenantStatus.CLOSING,Tenant.automation_not_before UTCnullable/closingexige timestamp/begin_closure/withdraw_closure/cutoffmonótono/allows_operation estritamente posterior em src/pousada/modules/tenancy/domain/tenant.py;TenantClosure/create/reconstitute/withdraw/status em domain/closures.py e erros em domain/errors.py. IDs obrigatórios,auth_versionint>=0,human_reviewedexatamenteTrue,UTC/grace30dias/parwithdraw completo irreversível/antesfim;incluir tests/architecture/test_lifecycle.py. Escrever provas primeiro em tests/unit/test_tenant_closures.py (FR-089/090/093/096/097/103).
- [x] T119 Definir TenantClosureRepository get/by_key/active/add/save em src/pousada/modules/tenancy/domain/ports/closures.py;ReservationClosureGate.has_pending(tenant_id,now) em reservations/domain/ports/closure.py e TenantWorkReader.has_processing(tenant_id) em shared/domain/ports/closure.py com tipos puros/semDTO. Conferir arquitetura e contratos antes adapters (FR-091/092/100).
- [x] T120 Implementar migrations/versions/0034_tenant_closures.py e src/pousada/modules/tenancy/infrastructure/persistence/closure_models.py,TenantModel/mappers/repositorycutoff em {models,mappers,repositories}.py;PK/UQs/FKsRESTRICTtenant/user/member/revoker,umreceipt não desistido por tenant,CHECKs30dias/True/version/par e triggerimutável;downgrade recusa qualquerreceipt/cutoff/closing antesDDL. Registrar migrations/env.py,tests/conftest.py,integration/conftest.py/resettest_migrations.py;provar DDL real em tests/integration/test_tenant_closures.py (FR-089/090/093/096/103).
- [x] T121 Implementar SqlAlchemyTenantClosureRepository(TenantClosureRepository) e mapperreconstitute em src/pousada/modules/tenancy/infrastructure/persistence/closures.py;queries scoped/refresh,add semcommit e save somentewithdraw/sem insert/factschange. Provar roundtrip/2tenants/FKs/imutabilidade/replay/read rollback em tests/integration/test_tenant_closures.py (FR-089/090/096/099/103).

## Phase 39 — US12 Confirmação reversível e barreira operacional (P1)

**Goal**:ownerreautenticado confirma carência30dias após gates atuais;Closing bloqueia operação ewithdraw não ressuscita trabalho antigo.
**Independent Test**:tenantsem pendências confirma/consulta/exporta pela via específica/desiste;backlogvelho não inicia modelo/envio/coleta,novaentrada passa.

- [x] T122 [US12] Escrever provasPG em tests/integration/test_tenant_closures.py e implementar SqlAlchemyReservationClosureGate em src/pousada/modules/reservations/infrastructure/persistence/closure.py com PropertyRepository público parafuso/streamIDsbounded/cursorfinally,sem importar modelstenancy:openrequests/pendingbookings/futureouundatedconfirmed,itensACTIVE/revisãoatual/scoped tenantproperty;TimeRangeupper>now,StayRangeupper>=datalocalproperty,semitemativo bloqueia. Provar datas/fusos/fronteiras/revisão/passado/2empresas/pousadas sem alterar reservas (FR-091/100;SC-051).
- [x] T123 [US12] Implementar SqlAlchemyTenantWorkReader(TenantWorkReader) em src/pousada/shared/infrastructure/closure.py com EXISTSoutboxprocessing scopedtenant inclusiveleasevencida,sem payload/lockextra. Provar estado/escopo/leaseexpired em tests/integration/test_tenant_closures.py (FR-092/100;SC-051).
- [x] T124 [US12] Implementar OwnerClosures confirm/get/withdraw em src/pousada/modules/tenancy/application/use_cases/closures.py,errors e DTOs em presentation/dto/closures.py:owner/pilot/ACTIVE|CLOSING e tenant→actoruser/credential locks,reauth antesreplay,gatesdos donos atuais,metadata/literalTrue/senhaSecretStr oculta,key/idempotência/grace/withdraw/auditIDs atômicos. Provar casosPG antesHTTP em tests/integration/test_tenant_closures.py e tests/unit/test_tenant_closures.py (FR-088–094/096/099–102;SC-050/051/053/055/056).
- [x] T125 [US12] Aplicar cutoff em src/pousada/modules/conversations/application/use_cases/{automation,outgoing,dispatch,receive_message}.py:nenhuma nova automação comtimestamps<=Tenantcutoff;historyinboundantigo preservado sem received_attachments/triggerqueue;normalClosing já bloqueado. Preservar providerproof/SENDINGuncertain antesbarreira. Provar serviço/PGenqueue/context/handoff/despacho/inbound e novaentradaapóswithdraw em tests/integration/test_tenant_closure_flow.py (FR-093/094/097/098;SC-052/054).
- [x] T126 [US12] Estender ExportAccess com TenantClosureRepository/Clock em src/pousada/modules/tenancy/application/use_cases/exports.py e composição build_export_access em src/pousada/composition/exports.py:exceçãoClosing sóreceiptativo/cutoffigual/now<fim/pilot/owneratuais e modosNORMAL|COMMERCIAL;holds negam. Provar senha/provas/build/download/revogação/limite30dias/TTL/cópias preservados em tests/integration/test_tenant_closures.py e regressãotest_export*.py (FR-095/100;SC-052/053/055).
- [x] T127 [US12] Montar composition/closures.py e tenancy/presentation/closures_router.py,registrarmain.py:POST/closures201|200,GET/{id},POST/{id}/withdraw200,JWT/nativo/private-no-store/404/409/422,functionsession antesbytes,sem gateway/worker/list. Provar APIreal/senhas/DTO/OpenAPI/strictTrue/unknownfields em tests/integration/test_tenant_closures.py (FR-088–101;SC-050–056).
- [x] T128 [US12] Completar aceitesPG/JWT/HTTP em tests/integration/test_tenant_closures.py:replayconcorrente/key/roles/tenant/credenciais/versão/ownertransfer/pendingwaitpg_blocking_pids,latewithdraw/oldreceipt semressurreição,COMMITdeferred real confirm+withdraw sem sucesso/audit parcial. Snapshotsreservas/identidade/arquivos/filas semcancel/descarte e sem segredo emlogs (FR-088–104;SC-050–057).
- [x] T129 [US12] Completar aceitespipeline em tests/integration/test_tenant_closure_flow.py:Closing nega operação/automação normal sem provider/LLM;inflightbloqueiaconfirm,oldinbound/outputjob/context depoiswithdraw não inicia atendimento/envio/modelo/coleta;newintent>cutoff funciona,accepted/uncertain não se repetem. Usar PGreal e limites honestos para gateways/modelos sintéticos (FR-092–098/102–104;SC-051/052/054/057).

## Phase 40 — Gate e fechamento US12

- [x] T130 Executar Ruff/formato/mypy/arquitetura/metadata/migrations/focais e fullPGChroma,Alembicdev0034head/check e entrypoints frios relevantes;registrar comandos/resultados/limites em SDD/specs/017-data-lifecycle/verification.md sem fornecedor real/deploy (FR-088–104;SC-050–057).
- [x] T131 Sincronizar README.md,docs/{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,contracts/closures}.md com confirmação/barreira/carência/exportação/withdraw/gate reais e exclusões017 (FR-093–104).
- [x] T132 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md,registrar depois em verification.md,corrigir fora invocação/repetir atéclean;publicar marcos main/remoto (FR-088–104;SC-050–057).
- [x] T133 Fechar sóUS12 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após gate/converge/publicação;registrar próximo recorte elegível017 sem presumir descarte/validação fiscal/fornecedor/018G1 ou execução apósfim da sessão (FR-104).

## Ordem US12

T001–116 preservadas/concluídas. T117→T118→T119→T120→T121→T122→T123→T124→T125→T126→T127→T128→T129→T130→T131→T132→T133.
Domínio/ports antesadapters e consumidores;um agente/uma tarefa/comandossequenciais.
Publicar e confirmar main/remoto por marco. Confirm/withdraw antes de expurgo;sem novos
marcadores de paralelismo ou autorização para efeitos externos/produção.

## Phase 41 — US13 Domínio e indicadores próprios de IA

**Goal**:observações mínimas dos marcos de30dias por dono,sem conteúdo/persistência nova.
**Independent Test**:leitorPG retorna6bools scopedtenant,marcos separados/inflight preservados.

- [x] T134 Executar speckit-analyze read-only e revisar spec/plan/contrato/constituição antescódigo;registrar apósinvocação em SDD/specs/017-data-lifecycle/verification.md,preservando hashes/US1–12 e sem efeitos externos (FR-105–113;SC-058–063).
- [x] T135 Definir AI_TEXT_RETENTION_DAYS/AI_TEXT_RETENTION,ExecutionRetentionFacts e AgentRetentionFacts em src/pousada/modules/agents/domain/retention.py e AgentRetentionReader em domain/ports/retention.py;projeçõesfrozen/kw_only/camposobrigatórios,sem agregados/factories/DTO/ORM. Revisar arquitetura antesconsumidor (FR-106–110).
- [x] T136 Escrever primeiro provasPG em tests/integration/test_ai_retention_readiness.py e implementar SqlAlchemyAgentRetentionReader(AgentRetentionReader) em src/pousada/modules/agents/infrastructure/persistence/retention.py:6EXISTS por tenant/Runstarted-finished/Turncreated-finished/cutoff30diasinclusivo/running/prepared-generating-uncertain;NULLnão éresultado,não usa deadline/não lê snapshots/textos/sources/locks (FR-106–110;SC-058–060).

## Phase 42 — US13 Consulta owner e autoridade atual

**Goal**:owner consulta metadados com JWTatual,sem efeitos ou certificação de descarte.
**Independent Test**:GETprivado sóownerativo,fronteiras/isolamento/esperas/falhas/alltables provados.

- [x] T137 Implementar AgentRetentionReadiness em src/pousada/modules/tenancy/application/use_cases/ai_retention.py e DTOs em presentation/dto/ai_retention.py:require_owner/Tenant→actorUserlock-refresh/auth_versionint exata antes/depois do reader,Clockservidor/retention_days30/metadados explícitos. Provar casoPG antesHTTP em tests/integration/test_ai_retention_readiness.py (FR-105–113;SC-058/061–063).
- [x] T138 Montar composition/ai_retention.py,tenancy/presentation/ai_retention_router.py e main.py:GET/ai-retention-readiness JWT/functionsession/JSONResponse/private-no-store/401/404/422,sem body/seletores/list/worker/providers. Provar positivoJWTreal/6bool/OpenAPI/empresa vazia em tests/integration/test_ai_retention_readiness.py (FR-105/106/109–113;SC-058/061–063).
- [x] T139 Completar aceites de idade/estados/pousadas/duasempresas/NULL e negaçõesroles/tenant/Closing/JWT em tests/integration/test_ai_retention_readiness.py;provar ausência deconteúdo/IDs/payload e snapshotsalltables/audit/filas/arquivos intactos,sem construir gateway/modelo,seletores do cliente não controlam prazo (FR-105–113;SC-058–063).
- [x] T140 Completar provas de identidade/autoridade atual em tests/integration/test_ai_retention_readiness.py:3esperasHTTPpg_blocking_pids(transfer/version/pilot),4mudanças pósport e falha do reader semparcial;auth_versionFalse/True/-1/stale negados e0legítimo. Nenhuma concessão/efeito de descarte (FR-105/111–113;SC-061–063).

## Phase 43 — Gate e fechamento US13

- [x] T141 Executar Ruff/formato/mypy/arquitetura/metadata/focais/fullPGChroma,131deps,Alembicdev0034current/check/entrypointfrioAPI;registrar resultados/limites em SDD/specs/017-data-lifecycle/verification.md,sem provider/deploy (FR-105–113;SC-058–063).
- [x] T142 Sincronizar README.md,docs/{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,contracts/ai-retention-readiness}.md com indicadores/marcos/autoridade reais/gate e exclusões017/018G1 (FR-106–113).
- [x] T143 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md,registrar depois em verification.md;corrigir fora invocação/repetir atéclean/publicar main-remoto (FR-105–113;SC-058–063).
- [x] T144 Fechar somenteUS13 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após gate/converge/publicação;próximo017exige desenho de descarte/recibos mínimos/impedimentos,sem inventar retençãofiscal ou declarar políticas executadas (FR-113).

## Ordem US13

T001–133 preservadas/concluídas. T134→T135→T136→T137→T138→T139→T140→T141→T142→T143→T144.
Um agente,comandos/testes e marcos sequenciais. Provas antesimplementação,ports antesadapters.
Concluir/revisar/publicar/confirmar main-remoto emcada etapa antes da seguinte.

## Phase 44 — US14 Domínio e contratos da retenção

**Goal**:estados minimizados válidos/irreversíveis e impedimentos individuais,antespersistência.
**Independent Test**:factories/reconstitute removem conteúdo sóemterminal/devido,sem perder recibo.

- [x] T145 Executar speckit-analyze read-only sobre spec/plan/tasks/constitution e revisão de domínio/ports antescódigo;registrar apósinvocação em SDD/specs/017-data-lifecycle/verification.md com hashes preservados (FR-114–132;SC-064–073).
- [x] T146 Escrever provas primeiro em tests/unit/test_simulation_retention.py e ampliar src/pousada/modules/agents/domain/runs.py:input/hash/result opcionais sócom marcadoresUTC,devidos/terminal,resultimplicainput,remove_expired_content idempotente/factories;guards tipados mínimos em application/use_cases/simulation.py,infrastructure/persistence/mappers.py e fixtures frescas mantêm baseline compilável antes adaptadores de remoção. Não expor fluxo parcial de descarte (FR-115–118/124/130;SC-064/065/068).
- [x] T147 Implementar SimulationRetentionHold/create/reconstitute/release/active e projeções em src/pousada/modules/agents/domain/simulation_retention.py,erros de domínio próprios e lifecyclemap;port SimulationRetentionRepository em domain/ports/simulation_retention.py com candidates/counts/removal/holds tipadospuros. Provar invariantes/reviewsemexpiry/par/autoria em tests/unit/test_simulation_retention.py e arquitetura antesconsumidores (FR-117/119–122;SC-066/072).

## Phase 45 — US14 Persistência e barreira de restauração

**Goal**:SQLNULL/remoçãofontes/holds/recibos protegidos e reconstruíveis noPGreal.
**Independent Test**:0035aceitaestados válidos e nega parcial/retrocesso/downgrade comhistória.

- [x] T148 Implementar migrations/versions/0035_simulation_retention.py,AgentRunModel em src/pousada/modules/agents/infrastructure/persistence/models.py e simulation_retention_models.py:nullable/JSONBnone_as_null/marcadores/CHECKs/triggersRoot-fontes-hold/índices/FKs/downgradeguard. Registrar migrations/env.py,tests/conftest.py,integration/conftest.py e baseline/resettest_migrations.py. Provas primeiro PGDDL/SQLNULL/rejeições/downgrade em tests/integration/test_simulation_retention.py (FR-116/119/120/124/130;SC-065/068/073).
- [x] T149 Atualizar mappers.run_to_domain/run_to_model e SqlAlchemyAgentRepository em src/pousada/modules/agents/infrastructure/persistence/{mappers,agents}.py:roundtrip marcadores/None,save_runordinary refreshlock/scoped/nega erasure e terminalrewrite,save_sourcesnega parent removido. Provar PGfresh/partial/total/stalewrites/fontes/semrestauração em tests/integration/test_simulation_retention.py (FR-117/124/126;SC-065/068/070).
- [x] T150 Implementar SqlAlchemySimulationRetentionRepository em src/pousada/modules/agents/infrastructure/persistence/simulation_retention.py:IDsbounded/duecounts/activeholds inclusiveoverdue/get-list scoped/saveholdsomente release/save_removal valida domínio e deleteSourcesantesRootflush/semcommit. Provas PGescopo,SQLNULL/removaletapas/sources/rollback eholdmúltiplo em tests/integration/test_simulation_retention.py (FR-114–124/129;SC-064–068/072).

## Phase 46 — US14 Casos, processamento e contratos públicos existentes

**Goal**:executar etapas automaticamente,protegerexceções e cessarconteúdo vencido semreplay.
**Independent Test**:cycle real remove devido semparciais/duplicatas,API não divulga vencido/não reexecuta.

- [x] T151 Implementar RetainSimulations/HoldSimulationRetention em src/pousada/modules/agents/application/use_cases/simulation_retention.py,UseCaseErrors e DTOsstrict em presentation/dto/simulation_retention.py:Tenant→Run→responsávelUserlock,activeverified na criação,recheckholds/estado/Clock,auditmetadata/semcommit,replays/irreversibilidade. Provar casosPG antesCLI em tests/integration/test_simulation_retention.py (FR-114–124/129;SC-064–068/072).
- [x] T152 Montar composition/simulation_retention.py e cycle porIDs/txporRun/countsomenteapóscommit/catchcode-semexceptionbody;bounded1..100/restart/idempotência/2workers e metadatacounts em tests/integration/test_simulation_retention.py. Nenhum novo outbox ouI/Oexterno paraefeitoSQLatômico (FR-114/118/121–124/129;SC-066–068/072).
- [x] T153 Implementar src/pousada/simulation_retention.py e agents/presentation/simulation_retention_cli.py:run/once/status/limit/loopstop ehold/release-hold/holds;composition/providers/CLI DTOs,parsererro sanitizado,recursosfinally eexitnãozero sefailed. Provar CLIhelp/subprocesso/PG/semargvprivado em tests/integration/test_simulation_retention.py (FR-119–122/129;SC-066/067/072).
- [x] T154 Atualizar composition/agents.py:get/list para READ COMMITTED e AgentSimulations/RunResponse/RunSummary em src/pousada/modules/agents/{application/use_cases/simulation.py,presentation/dto/agents.py}:Tenantlockget/list,oldkeyinputexpired409,generateNoneguard,finishterminalatual semwrites/usage,_responseexpirado semSources/knowledge;statuscontent_expired/content_removed/recorded_statusoriginal e marcadoresopcionais. Provar JWTreal/prazos/held/partial/total/latefinish/freshkey/modelspy em tests/integration/test_simulation_retention.py e regressõessimulação (FR-115/124–127;SC-068–070).
- [x] T155 Completar aceitesPG/JWT/CLI de fronteiras30dias±1µs/estados/todasempresas/tenantdisabledClosing/holds/responsáveldisabled/reviewoverdue/duasholds/replay/release e snapshotsoutrosnegócios/usage/fontes/config/arquivos intactos em tests/integration/test_simulation_retention.py (FR-114–132;SC-064–073).
- [x] T156 Completar concorrência/recuperação em tests/integration/test_simulation_retention.py:2workers,3waitsPG observados(hold-vs-erase/erase-vs-read/finalização),falhaCOMMITdeferred real emremoção ehold/liberação semparciais/countfalso,audit/logsemPRIVATE/lateSQLfontsnega. Corrigir lacunas concretas sem diminuirguards (FR-118–126/129/130;SC-066–070/072/073).
- [x] T157 Preservar exclusões e acrescentar holdtable em src/pousada/modules/agents/infrastructure/persistence/export_data.py;provar regressãotest_export*.py e agentes/pilot/US13readiness,sem exportar conteúdo minimizado ou impedimentos. Registrar em SDD/specs/017-data-lifecycle/data-inventory.md limites de SQLoperacional vsbackup/fornecedor (FR-127/128/131/132;SC-071/073).

## Phase 47 — Gate e fechamento US14

- [x] T158 Executar Ruff/formato/mypy/arquitetura/metadata/migrations/focais/fullPGChroma,Alembicdev0035upgrade/head/check,131deps/entrypointsfrios;registrar comandos/resultados/limites em SDD/specs/017-data-lifecycle/verification.md semprodução/fornecedor (FR-114–132;SC-064–073).
- [x] T159 Sincronizar README.md,docs/{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,contracts/simulation-retention}.md com execução/limites reais/BASE171,sem certificar backup ou todo017 (FR-114–132;SC-073).
- [x] T160 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md,registrar apósinvocação em verification.md;corrigir fora dela/repetir atéclean e publicar main/remoto (FR-114–132;SC-064–073).
- [x] T161 Fechar sóUS14 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md apósgate/converge/publicação,registrar próximo017 comdemaiscategorias pendentes e sem inventarfiscal/fornecedores/018G1 (FR-131/132).

## Ordem US14

T001–144 preservadas/concluídas. T145→T146→T147→T148→T149→T150→T151→T152→T153→T154→T155→T156→T157→T158→T159→T160→T161.
Um agente,execução sequencial,provas antescódigo,domínio/ports antesadapters/consumidores.
Concluir/revisar/verificar/publicar/confirmar remoto emcadamarco antes deavançar.


## Phase 48 — US15 Domínio e contratos antes de consumidores

**Goal**:recibo mínimo explícito/holds e provas técnicas dos donos,sem contexto fictício.
**Independent Test**:valores puros reconstituem remoção válida;replay protege identidade.

- [x] T162 Executar speckit-analyze read-only contra SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md/constitution e revisar contratos/ordem real de locks piloto-dispatch/conversas/reservas;registrar hashes/achados apósinvocação em verification.md (FR-133–150;SC-074–081).
- [x] T163 Escrever provas primeiro em tests/unit/test_turn_retention.py e implementar TurnReceiptScope puro comUUIDs/control_version e trigger_sequence≥1/UTC,TurnRetentionHold create/reconstitute/release/reviewnãoexpiry/multihold(reasonASCII1..80/actorASCII1..120/review>created/releasepareada) em src/pousada/modules/agents/domain/turn_retention.py;ports/projeções em domain/ports/turn_retention.py,erros próprios e lifecyclemap. Nenhum contexto vazio ou I/O no domínio (FR-137/140/147;SC-076/080).
- [x] T164 Ampliar AgentTurn/create/reconstitute em src/pousada/modules/agents/domain/turn.py:scope canônico,context/policy/requestsnapshot opcionais sócom inputmarkerUTC,resultmarker para decision/answer/fontes,marcos próprios30dias,resultimplicainput,estados replied/handoff/cancelled apenas,preservando binding/effects/generation/status/datas. Guards mínimos tipados em consumidores/mappers/DTOs preservam legado compilável antespersistência;provas puras em tests/unit/test_turn_retention.py e regressões piloto (FR-134–139/144;SC-074/075/077).

## Phase 49 — US15 Persistência e fatos dos donos

**Goal**:schema/ports validam minimização e efeitos atuais antes de habilitar remoção.
**Independent Test**:PG0036/backfill/guards/holds preservamoriginais;provaausente não éready.

- [x] T165 Implementar migrations/versions/0036_turn_retention.py,agents/infrastructure/persistence/pilot_models.py e turn_retention_models.py:receipt_scopeJSONB≤3000/backfillallowlist,snapshotsnullableSQLNULL/markersUTC/CHECKs/índices/holds/FKsRESTRICT/guardsroot-fontes/downgradeantesDDL. Publicar juntos DDL e leitura/escrita mínima dos campos novos em pilot_mappers.py para manter inserts/reconstituição válidos;guards completosT166. Registrar Alembic/fixtures/reset/expected/migrationtests e lifecycle;provas PGprimeiro em tests/integration/test_turn_retention.py (FR-134–140/144;SC-074–076/080).
- [x] T166 Atualizar agents/infrastructure/persistence/{pilot_mappers,pilot}.py para scope/None/marcadores e get/by_trigger/list fresh;saveordinário nega minimização/restauração,save_sourcesnega parentremovido. Provar roundtrip/partial-total/cachedwrite/SQLsourceINSERT/downgrade em tests/integration/test_turn_retention.py sem montar contexto em branco (FR-137/144/145;SC-074/077/080).
- [x] T167 Implementar contratos/caso público conversations em domain/ports/turn_retention.py,application/use_cases/turn_retention.py e infrastructure/persistence/turn_retention.py:metadata output/handoff/Dispatch/Outbox,origemturn/trigger/tenant/conversa e estados inequívocos delivered/read/failed/cancelled vs queued/sending/sent/accepted/uncertain/missing/mismatch;projeção de output_status sem body para consultas vencidas. Provar PGantesbridge em tests/integration/test_turn_retention_effects.py (FR-138/143/146;SC-075/078/079).
- [x] T168 Implementar contratos/caso público reservations em domain/ports/turn_retention.py,application/use_cases/turn_retention.py e infrastructure/persistence/turn_retention.py:AgentRequestLink/Request/version/tenant/property/conversation/turn confirmados vsausência/divergência/operação técnica emvoo;Request comercial aberto comprovado não épendingtécnico. ProvasPG/sem payload/sem alteraroriginais em tests/integration/test_turn_retention_effects.py (FR-138/148;SC-075/081).
- [x] T169 Implementar agents/infrastructure/persistence/turn_retention.py específico:IDsbounded1..100 semlock,locationmetadata/contagens/holds scoped e save_removal exato do domínio comEffectsProof scoped/semcommit,deletefontesantesroot. ProvasPG/rollback/holds e isolamento em tests/integration/test_turn_retention.py (FR-133/140–144;SC-074–076/079/080).

## Phase 50 — US15 Processamento, administração e consumo existentes

**Goal**:remover cópias internas com recuperação e cessar divulgação/replay antigos.
**Independent Test**:cycleSQLreal +APIJWT +redelivery conservam comprovantes/originais.

- [x] T170 [US15] Implementar RetainTurns/HoldTurnRetention em agents/application/use_cases/turn_retention.py,DTOsstrict em presentation/dto/turn_retention.py e bridge composição para casos públicos dos donos:locationmetadata semlock→advisorytry→Tenant→conversation/Turn/rechecks,advisorybusy skip semremoved,status/holds/efeitos/Clock,audit+rootfontes atômicos,semcommit/contexto privado na ponte;provas PGprimeiro em tests/integration/test_turn_retention.py (FR-133/138–143/147;SC-075/076/079/080).
- [x] T171 [US15] Montar composition/turn_retention.py:cyclebounded/txporitem/countapósCOMMIT/failedfixo/skipheld-pending/restart/stop;provar2workers/auditúnica/falhaumitemcontinua em tests/integration/test_turn_retention.py. Statusglobal due_candidates/held/running/review_due;effects_pending apenas no ciclo bounded,sem totalglobal inferido. Descoberta não promete efeitos resolvidos;estender port/adapter candidates com after_id opcional,retornar contagens+cursor separado e rotacionar loop sem varredura extra ou mais de100itens/ciclo;READCOMMITTED explícito por sessão. Provar progresso além do lote cheio pendente e reset seguro de passagem/reinício (FR-141/142/147;SC-079/080).
- [x] T172 [US15] Implementar src/pousada/turn_retention.py e agents/presentation/turn_retention_cli.py:run/once/status/limit1..100/loopstop ehold/release-hold/holds,parser/DTOantesDB,errosemargv/payload,exitnãozeroiffailed eclosefinally. ProvasCLI/subprocessosPG/sem deploy em tests/integration/test_turn_retention.py (FR-140/141/147;SC-076/080).
- [x] T173 [US15] Atualizar AgentTurn.result_expired/effective_status (divulgação porfinished_at,inclusiveincerto,sem mudar guard de limpeza) e PilotQueries/coordenador e DTOs em agents/application/use_cases/pilot_queries.py,composition/pilot_agents.py e presentation/dto/pilot.py:Tenantlock/READCOMMITTED,scope/metadados/recorded_status/markers,cessar resultadoexpirado mesmoheld antesSources/eligibility/Messagebody,outputstatus sóprojeçãometadata. ProvasJWTpartial-total/expiry/readwait em tests/integration/test_turn_retention.py (FR-143/146;SC-074/078/079).
- [x] T174 [US15] Atualizar agents/application/use_cases/{pilot_turns,pilot_dispatch,pilot_reservation_access}.py e consumidores:prepareterminal antescaptura,generateguardNone/expired,finishrelêatual/semrestauração/uso,dispatch/reserva negam minimizado antesI/O,writers efrontesprivadas. Provar lostACK/event/PreparedTurn/sourceLate/callback/novoInbound semduplicar em tests/integration/test_turn_retention.py e regressões piloto (FR-137/144/145;SC-077/079).
- [x] T175 [US15] Completar fronteiras30dias±1µs/estados/efeitos/múltiplasholds/reviewoverdue/responsáveldisabled/2tenants-pousadas/tenantdisabled-closing e snapshotsoriginais/usage em tests/integration/test_turn_retention.py e test_turn_retention_effects.py;nenhum payload bruto emsaída (FR-133–150;SC-074–081).
- [x] T176 [US15] Completar disputasPGobservadas hold-vs-removal/read/finish/transiçãoefeito,2workers,restart,COMMITdeferred real nas3operações/logsemPRIVATE/countapóscommit/lateSQLnega em tests/integration/test_turn_retention.py;corrigir lacunas sem reduzir guards (FR-140–147;SC-076–080).
- [x] T177 [US15] Preservar exclusões e acrescentar agent_turn_retention_holds em agents/infrastructure/persistence/export_data.py;provar regressõesexport/pilot/US13/US14 e invariância dos originais/usage em tests/integration/test_turn_retention.py,test_export*.py e inventário SDD/specs/017-data-lifecycle/data-inventory.md (FR-148–150;SC-081).

## Phase 51 — Gate e fechamento US15

- [x] T178 Executar Ruff/formato/mypy/arquitetura/metadata/migrations/focais/fullPGChroma,Alembicdev0036head/check,131deps/API-CLIfria e registrar comandos/resultados/limites em SDD/specs/017-data-lifecycle/verification.md,sem produção/fornecedor (FR-133–150;SC-074–081).
- [x] T179 Sincronizar README.md,docs/{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,contracts/turn-retention}.md com comportamento real/limites/BASE174,sem alegar017completo (FR-148–150;SC-081).
- [x] T180 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md,registrar apósinvocação em verification.md;corrigirfora/repetiratéclean/publicar main/remoto (FR-133–150;SC-074–081).
- [x] T181 Fechar sóUS15 em SDD/specs/017-data-lifecycle/verification.md e docs/IMPLEMENTATION_LOOP.md após evidências/gate/converge/main/remoto;selecionar próximo recorte017 e seguir SpecKit,sem fiscal/backup/fornecedor/018G1 (FR-149/150).

## Ordem US15

T001–161 preservadas/concluídas. T162→T163→…→T181:um agente/comandos/testes sequenciais,
provasantescódigo/domínio eports antesadapters/consumidores. Publicar cada marco verificado
emmain/confirmarSHAremoto antespróximo. Nenhum novo marcador de paralelismo.
MVP = ciclo realretention+efeitosconfirmados+APIcessação+redelivery seguro,semoriginais
apagados;scope puro ou plano isolado não concluemUS15. Gate2732ébaselineUS1–14.


## Cadência aprovada em24/11/2026

Para próximos incrementos,implementar blocos funcionais antes da cobertura complementar;
verificações rápidas durante desenvolvimento e suíte ampla no fechamento do recorte.
Reutilizar gate aprovado quando não houver mudança comportamental;checkpoints distinguem
implementação de validação pendente. Mantêm-se SpecKit,agente único e publicação por marco.


## Phase 52 — US16 preparação dos prazos de conhecimento retirado

- [x] T182 [US16] Executar speckit-analyze read-only de spec/plan/tasks e constitution antescódigo;registrar resultado depois em SDD/specs/017-data-lifecycle/verification.md e corrigir divergências fora da invocação (FR-151–158;SC-082–086).
- [x] T183 [US16] Implementar em bloco:knowledge/domain/retention_readiness.py e domain/ports/retention_readiness.py puros;knowledge/infrastructure/persistence/retention_readiness.py com projeçãoSQL/EXISTS/provaR58/bindingsACK;tenancy/application/use_cases/knowledge_retention.py e presentation/dto/knowledge_retention.py;composition/knowledge_retention.py e tenancy/presentation/knowledge_retention_router.py/registro main.py,RC antesJWT/owner antes-depois/no-store. Aprovar lint/tipos rápidos e publicar código com validaçãoPG/HTTPpendente,sem migration/provider (FR-151–158;SC-082–086).

## Phase 53 — validação consolidada US16

- [x] T184 [US16] Acrescentar cobertura complementar em tests/integration/test_knowledge_retention_readiness.py:prova±1µs/ausente/ambígua/updated_at,6sinais,2tenants/ativo/vazio/ACKestados/vetoresresiduais/origemsemSELECTconteúdo,HTTPJWT/negações/esperaPG/reautorização/falhas/snapshotsalltables,sem fornecedor real (FR-151–158;SC-082–086).
- [x] T185 Executar gate proporcional consolidado US16:tests/integration/test_knowledge_retention_readiness.py,regressõesUS13/retirada/exportknowledge/arquitetura/metadata,Ruff/formato/mypy/dev0036check eAPIfria;registrar evidência em SDD/specs/017-data-lifecycle/verification.md. Reutilizar gate2889 dos módulos anteriores,sem repetirfullrepo por tarefa (FR-151–158;SC-082–086).

## Phase 54 — documentação e fechamento US16

- [x] T186 Sincronizar README.md,docs/{DESIGN,roadmap,DECISIONS,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,quickstart,contracts/knowledge-retention-readiness}.md com comportamento verificado/BASE176 e limites,sem presumir descarte físico (FR-158;SC-086).
- [x] T187 Executar speckit-converge read/append-only de spec/plan/tasks,registrar depois em verification.md,corrigirfora/repetiratéclean e publicar main/remoto (FR-151–158;SC-082–086).
- [x] T188 Fechar sóUS16 em verification.md e docs/IMPLEMENTATION_LOOP.md após gate/converge/publicação;selecionar próximo recorte017 e seguir SpecKit,sem descartar documentos/fiscal/backup/fornecedor ou liberar018G1 (FR-158;SC-086).

Ordem:T182→T183(bloco funcional)→T184(cobertura complementar)→T185(gate único)→T186–188.
Sem subagentes/paralelismo/novo[P];cadência aprovada24/11. Cobertura:FR151/156/SC085→
T183–185;FR152–155/SC082–084→T183–185;FR157–158/SC084/086→T183–188.


## Phase 55 — desenho confirmado e contratos US17

- [x] T189 [US17] Executar speckit-analyze read-only de spec/plan/tasks e constitution,registrar apósavaliação em SDD/specs/017-data-lifecycle/verification.md;resolverlacunas antes código (FR-159–174;SC-087–094).
- [x] T190 [US17] Principal:implementar knowledge/domain/retention.py e domain/ports/retention.py com Receipt/Hold/PurgedVersionKey/snapshots/resultados/limites puros,create/reconstitute explícitos;estender tests/architecture/test_lifecycle.py eprovas críticas de factories em tests/unit/test_knowledge_retention.py (FR-159/160/165–170;SC-087/089/091).
- [x] T191 [US17] Auxiliar emfronteira independente:criar agents/domain/knowledge_retention.py,domain/ports/knowledge_retention.py e infrastructure/persistence/knowledge_retention.py com fatosscoped/EXISTS deRunSource/TurnSource e capturas não resolvidas dotenant;principal executa provasPG em tests/integration/test_knowledge_retention_sources.py antespublicar;sem conteúdo/I/O/limpeza deagents (FR-162/171/172;SC-088/092/093).

## Phase 56 — armazenamento e bloco de execução US17

- [x] T192 [US17] Principal:0037_knowledge_retention em migrations/versions/,knowledge/infrastructure/persistence/retention_models.py e retention_mappers.py;3tabelas/guards antiinsert/reuse/restore/downgrade/escopo/imutabilidade/FKs. Atualizarregistro metadata/head esperados;aprovar testescríticosPG em tests/integration/test_knowledge_retention.py antespush (FR-160/165–168/174;SC-087/089–091/094).
HistóricoT193:consumidores antirreplay/US16/export eTenantfence publicados36018cd(111provas);repositório fechado b45c96d(12provas adicionais). T193concluída.

- [x] T193 [US17] Implementar knowledge/infrastructure/persistence/retention.py:projeções/descoberta/holds/recibos/provaR58/histórico completo primeira tentativa/refscompartilhadas e remoção exclusivaatômica. Junto,guardclientkey em domain/ports/documents.py,application/use_cases/documents.py,infrastructure/persistence/document_repositories.py e fakeunit;US16retention_readiness.py inclui recibos eexport_data.py exclui3tabelas. Também DocumentQueries/composição/queriesrouter usamTenantlock+RC;tenancy/domain/ports/retention.py e infrastructure/persistence/retention_fence.py fornecem barreiraMVCC sem alteração de valores para leiturasRR antigas/exportação. Provarwait40001 antesZIP. ProvasPGcríticas/registroreplay/SQLrestore antespush;nenhuma CLI de remoção sem esses guards (FR-159–164/167–174;SC-087–094).
- [x] T194 [US17] Montar embloco application/use_cases/retention.py,presentation/dto/retention.py,composition/knowledge_retention_execution.py,knowledge/presentation/retention_cli.py e src/pousada/knowledge_retention.py. Retain/Hold/Tenantlock/provas por dono/READCOMMITTED/audit/ciclorotativo/CLIstrict/txporitem/countpósCOMMIT/stop/errofixo;testescríticosPG deproteção/commit/CLI antespush (FR-159–174;SC-087–094).

## Phase 57 — validação consolidada US17

- [x] T195 [US17] Completar aceites em tests/integration/test_knowledge_retention.py:testemunhos reais depipeline,fronteiras±1µs,compartilhados/arquivos/retries bloqueados,2empresas/holds/replay/latehandlers/2processos/waits/COMMITdeferred/restart/CLIfria e snapshotsoriginais/uso,outbox preservados (FR-159–174;SC-087–094).
- [x] T196 Executar gate proporcionalUS17 de domínio/arquitetura/PG/pipeline/US14–16/export/migrations/metadata eRuff/formato/mypy/131deps/dev0037check/API-CLIfria,registrar comandos/resultados/limites em verification.md;reutilizar evidência sem mudança,não repetir fullrepo por tarefa (FR-159–174;SC-087–094).

## Phase 58 — documentação e fechamento US17

- [x] T197 Sincronizar README.md,docs/{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}.md e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,contracts/knowledge-retention}.md com comportamento real/BASE178,semalegar originais/fornecedores/017completo (FR-173/174;SC-093/094).
- [x] T198 Executar speckit-converge read/append-only em spec/plan/tasks,registrar apósinvocação em verification.md;corrigirfora/repetiratéclean/publicar main/remoto (FR-159–174;SC-087–094).
- [x] T199 Fechar somenteUS17 em verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/converge/publicação;selecionar próximo recorte017 com contratospróprios,sem fiscal/backup/fornecedor/018G1 (FR-173/174;SC-094).

Ordem:análiseT189→contratosT190(principal) eT191(auxiliar) independentes→T192→T193→T194
→T195/196→T197–199. Somente2agentes ativos;principal mantémSDD/composição/CLI/integração. Auxiliar recebe
arquivos próprios decontratos/schema/repositório/casos/testes explicitamente atribuídos
em cada marco,sem sobreposição. Principal integra,serializa testes/migrations/
Git,aprova testescríticos antesmain e confirma remoto emcada marco dependente. Semnovo[P].
CoberturaFR159–161/SC087→190/192–196;FR162–164/SC088/092→191/193–196;FR165–168/SC089–091
→190/192–196;FR169–172/SC090–093→193–198;FR173/174/SC094→193–199.


## Phase 59 — correção do protocolo real descoberta no aceite T195

- [x] T200 [US17] Corrigir knowledge/infrastructure/persistence/retention.py conformeR62:permitir somente manifestosVectorRecordSQL completos/indexados/canônicos cobertos pelo wholecleanup atual e histórico integral semretry;validar identidade/escopo/chunk/evento/datas/hashbooleana/cursor/batches,sem carregarconteúdo. Bloquearlast_vector_record_id compartilhado;excluirR exclusivona ordemFK. Estender testescríticos de manifesto pendente/parcial/divergente/cobertura e pipeline real;publicar antesfecharT195 (FR159–164/167/172;SC087/088/090/092).

Dependência corretiva:T194→T200→conclusãoT195→T196→T197–199. A falha doaceite não é
aceite concluído. Preservar todos IDs/checks e199tarefas anteriores;total200tarefas.


## Phase 60 — análise e fronteiras US18

Meta:observar180dias daatividade e contexto dereserva pelo proprietário,semconteúdo ouefeito.
Aceiteindependente:9bools+tenant/Clock/dias180,atividade inclusiva/unknown,associaçõesunknown,
autoridadeatual apósespera e estadooriginalintacto. US1–17/200tarefas permanecemfechadas.

- [x] T201 [US18] Executar speckit-analyze read-only em spec/plan/tasks econtratos/R63–64,registrar cobertura8FR/8AC/5SC/constitution4.0.0 e resolver lacunas antes de código,sem modificar checklists duranteanálise (FR175–182;SC095–099).

## Phase 61 — readers e API US18 em blocos

- [x] T202 [US18] Principal:conversations/domain/retention_readiness.py,domain/ports/retention_readiness.py,infrastructure/persistence/retention_readiness.py (4bools/SQLúnica,R63/Eventatual/maxatividade/unknown/180dias/semconteúdo). AuxiliarAlto:reservations/domain/conversation_retention.py,domain/ports/conversation_retention.py,infrastructure/persistence/conversation_retention.py (2bools/R64/EXISTScontextodireto-indireto/semconclusãoinventada). Escrever provasSQLfocais em tests/integration/test_conversation_retention_facts.py e test_reservation_conversation_retention.py;principal executa/integraverificação/publica antesconsumidores (FR176–180/182;SC095–097/099).
- [x] T203 [US18] Implementar tenancy/application/use_cases/conversation_retention.py,presentation/dto/conversation_retention.py,presentation/conversation_retention_router.py,composition/conversation_retention.py einclusão emmain.py. ReusarConversationClosureReader,owner/User/Tenant/auth_version antes/depois,Clock/RCantesJWT/JSONResponseprivada,semcommit/audit/IOexterno. ProvascríticasHTTP/owner/isolation/esperareal/falha semparcial em tests/integration/test_conversation_retention_readiness.py antespush (FR175–182;SC097–099).

## Phase 62 — validação consolidada US18

- [x] T204 [US18] Completar aceitesSQL/HTTP emtestesT202/T203:180dias±1µs,notainterna/controleposterior,cachesignorados,Inboxanterioràcriação,Eventcorrenteausente/divergente/futuro,2tenants,Request/Booking/AgentLinkdireto-indireto/cancelled/períodopassado,sourceflags/pending/uncertain/accepted,projeçõessemconteúdo e snapshots semwrites/falha/autoridade revogada (FR175–182;SC095–099).
- [x] T205 Executar gateproporcionalUS18/Ruff/formato/mypy/131deps/dev0037check/APIfria e regressõesreadonly relevantes,salvar comandos/resultados/limites emverification.md,reutilizarUS17semrepetirfullrepo (FR175–182;SC095–099).

## Phase 63 — documentação e fechamento US18

- [x] T206 AtualizarREADME/docs{DESIGN,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP} eSDDspec/plan/data-model/inventário/quickstart/contrato com comportamentoefetivo/BASE180,distinguindoatividadeobservada deconclusão dereserva,sem afirmar retenção executável (FR176–182;SC096–099).
- [x] T207 Executar speckit-converge read/append-only,registrar sóapósassessment;corrigirlacunas/repetir atéclean epublicar main/remoto (FR175–182;SC095–099).
- [x] T208 Fechar somenteUS18 apósgate/converge/publicação e selecionar próximo017;preservar pendências deconclusãooperacional/retentores/fiscal/fornecedor/018G1 (FR182;SC099).

OrdemUS18:T201→T202→T203→T204/T205→T206→T207→T208. Dois agentes no total,fronteirasT202
explicitamente independentes;sem [P] novo e semtestes/DB/Git nosauxiliares. Principalúnico
publicador emmain e responsáveloperaçãoDB/checks serializados. T203depende deT202publicada.
Cobertura:175/181→203–205/207;176/179/180→202–206;177→202/204/205;178→202/204–206;
182→201–208. SC095→202/204/205;096→202/204–206;097→202–206;098→203–205;099→201–208.


## Phase 64 — análise e domínio US19

Meta:remover apenas audit canônica de suporte vencida,12meses-calendário,comrecibo/holds.
Aceiteindependente:sourceapagada+receipt/keyretired atomic;oldIDnão volta;outrascategorias
permanecem. US1–18/208tarefas preservadas;9novas,total217tarefas.

- [x] T209 [US19] Executar speckit-analyze read-only de spec/plan/tasks/R65–66/contrato,registrar cobertura10FR/8AC/6SC e6princípios,sem código antes lacunas resolvidas (FR183–192;SC100–105).
- [x] T210 [US19] Criar tenancy/domain/support_audit_retention.py e domain/ports/support_audit_retention.py com Receipt/Hold factories/validadores/calendário/projeções/ports;mapear lifecycle em tests/architecture/test_lifecycle.py e provas unitárias significativas tests/unit/test_support_audit_retention.py. Publicar contratos antes consumidores (FR184–188;SC100/102/103).

## Phase 65 — persistência e execução US19

- [x] T211 [US19] Implementar migration0038_support_audit_retention,shared audit identity models e tenancy persistence support_audit_retention_models.py/support_audit_retention.py:UUIDregistry/UPSERT/backfill/RR,recibos/holds/guards/deferred/downgrade,classificadorR65/locksR66/mappers/purge. Registrar migrations/env.py e fixtures dedicadas,provar schema/metadata/crossTenant/COMMIT/RR em tests/integration/test_support_audit_retention.py antespush (FR183–189;SC100–103).
- [x] T212 [US19] Implementar tenancy/application/use_cases/support_audit_retention.py,composition/support_audit_retention.py,tenancy/presentation/support_audit_retention_cli.py e pousada/support_audit_retention.py;casos/holds/release/status/receipt,ciclo bounded txporitem/countpóscommit/stop/restart/errofixo. Verificar casos/CLI críticos antesmain (FR185–191;SC101–104).
- [x] T213 [US19] Completar aceites em tests/integration/test_support_audit_retention.py e test_support_audit_retention_execution.py:8produtores,shape/atores/malformed/futuro/limitebissexto/2tenants/holds/PGwaits/COMMITfailure/2cycles/antirrestauroRC-RR/CLI/stop;regressão produtorauditRR egrant/revokeidempotentes preservados (FR183–192;SC100–105).

## Phase 66 — gate e fechamento US19

- [x] T214 Executar gateproporcionalUS19/Ruff/formato/mypy/deps/dev0038check/APIfria,regressõesaudit/suporte/piloto pertinentes;registrar comandos/resultados/limites em verification.md,semfullrepo repetido (FR183–192;SC100–105).
- [x] T215 Sincronizar README/docs{schemas,DESIGN,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}/BASE182 eSDDspec/plan/modelo/inventário/quickstart/contrato com comportamento efetivo/gate/limites,sem afirmar todo017concluído (FR189–192;SC101/104/105).
- [x] T216 Executar speckit-converge read/append-only,registrar somente apósassessment,corrigirfora/repetir atéclean epublicar main/remoto (FR183–192;SC100–105).
- [x] T217 Fechar somenteUS19 após gate/converge/publicação e selecionar próximo017elegível,sem inferir fiscal/conclusão dereserva/backup/fornecedor/018G1 (FR192;SC105).

Ordem:T209→T210→T211→T212→T213→T214–217. ApósdomínioT210publicado,auxiliarExtraalto
pode implementar schema/adapterT211 em arquivos próprios eprincipalpreparar casos/CLI
T212 localmente,sempublicarconsumidoresantesT211. Somente2agentes ativos;principalúnico
executorchecks/DB/Git. Cobertura183→211/213;184→210/211/213;185/188→210–214;186→210–214;
187/190→212–214;189/191→211–215;192→209–217. SC100–103→210–214;104→212–215;105→213–217.


## Phase 67: Convergence

- [x] T218 Alinhar o inventário de ports em plan.md§US19.1 ao contrato tipado jáimplementado:localização tenant-scoped é feita por snapshot/receipt,sem método locate separado;justificar o reuso explícito semcriar API auxiliar desnecessária (plan: US19.1 contrato de localização;partial LOW).


## Phase 68 — análise US20

Meta:incluir só2ações administrativas comparentliberado/12meses,sem apagarHold/Receipt.
Aceiteindependente:auditcreated/releasedcanônico eantigo éremovido apósparentrelease,
holdpróprio e recibopré-release permanecemválidos. US1–19/218tarefas preservadas.

- [x] T219 [US20] Executar speckit-analyze read-only de spec/plan/tasks/R67/contrato,registrar8FR/7AC/5SC/7frentes/6princípios e resolverlacunas antescódigo (FR193–200;SC106–110).

## Phase 69 — extensão funcional US20

- [x] T220 [US20] AuxiliarExtraalto:implementar migrations/versions/0039_support_hold_audit_retention.py e tenancy/infrastructure/persistence/support_audit_retention.py comhelperscontrolados de0038/CREATEORREPLACEpreservandoOID/canonicalidadeR67/readinessparentreleased/scope10pares/downgradeNOWAITconservador. Principal:documentar Snapshot.grant_endedcompatível,atualizar testehead em test_support_audit_retention.py e escrever testescríticos em tests/integration/test_support_hold_audit_retention.py. Publicar somente comprovasPGdeclassificação/holdpré-release/parentativo/removal/rollback/antirrestauro (FR193–199;SC106–109).
- [x] T221 [US20] Completar aceites na mesma suíte:produtoresreaisClockavançando/2ações/12meses±1µs/bissexto,parentrelease tardio/usuáriodisabled/fonteoriginalausente/holdpróprio/JSON-ator-tempo-Tenant-selfref/falhaCOMMIT/PGwaitrelease×remove ehold×remove/recibo5campos/operacionaispreservados;reusarCLI/ciclo semnovo consumidor (FR193–200;SC106–110).

## Phase 70 — gate e fechamento US20

- [x] T222 Executar gateproporcionalUS20+regressõesUS19/storage/CLI/oitoações/Ruff/formato/mypy/deps/dev0039check/APIfria/status e registrar verification.md,semrepetirfullrepo (FR193–200;SC106–110).
- [x] T223 Sincronizar README/docs{schemas,DESIGN,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}/BASE184 eSDDspec/plan/modelo/inventário/quickstart/contratos comescopo10pares/prazo-prontidão/compatibilidade,semconcluir017 (FR197–200;SC107–110).
- [x] T224 Executar speckit-converge read/append-only,registrar apósassessment,corrigirfora/repetir atéclean epublicar main/remoto (FR193–200;SC106–110).
- [x] T225 Fechar sóUS20 apósgate/converge/publicação e selecionar próximo017 elegível,semfiscal/fornecedor/backup ou018G1 (FR200;SC110).

Ordem:T219→T220(schema/adapterdoauxiliar e testesdoprincipal emarquivos distintos)→T221→
T222–225. Total225tarefas/7novas;2agentes ativos porpadrão,principalserializaDB/testes/Git.
Cobertura193/198→220–222;194/195/196→220–222;197→220–223;199→220–222;200→219–225.
SC106–109→220–222;110→220–225. Semnovoport/comando/tabela oupermissaõ deHTTP.


## Phase 71 — análise US21

Meta: reter dois audits de limpeza confirmada de cópias ZIP, sem alterar recibos de negócio.
Aceite independente: PURGING bloqueia; PURGED permite prazo próprio12meses e respeita holds.
US1–20/225tarefas preservadas; sete novas tarefas,total232.

- [x] T226 [US21] Executar speckit-analyze read-only de spec/plan/tasks/R68/contrato;registrar8FR/7AC/5SC/7frentes/6princípios e resolver lacunas antes código (FR201–208;SC111–115).

## Phase 72 — implementação e aceites US21

- [x] T227 [US21] AuxiliarExtraalto:implementar migrations/versions/0040_export_cleanup_audit_retention.py comhelpersde0039/wrapperscanonical-readiness-scope/OIDs/12pares/provaArtifactJob/R68/downgradeNOWAITconservador;ajustar somente descrição em tenancy/presentation/support_audit_retention_cli.py. Principal:comentário de compatibilidade Snapshot e testescríticos em tests/integration/test_export_cleanup_audit_retention.py,sempublicar descarte antes provasPG/ZIP local (FR201–207;SC111–114).
- [x] T228 [US21] Completar aceites na mesma suíte:doisprodutoresreaisREADY/RESERVED/Clockposterior,limites/bissexto,PURGINGporfalhaI/O/pósdelete-rollback/claimperdido,recibopré-PURGED/hold/review/recuperação/Jobtentativaposterior/watchdog,JSON-ator-Tenant-JobID-tempo/UUIDcolidente,esperasfinish/hold×retenção,COMMITfail/contagens/replaysemI/O/snapshotsoperacionais eantirrestauro;preservar10paresanteriores (FR201–208;SC111–115).

## Phase 73 — gate e fechamento US21

- [x] T229 Executar gate proporcional US21 + regressões de audit/exportcleanup pertinentes,Ruff/formato/mypy/deps/dev0040check/APIfria/CLIstatus e registrar evidências em verification.md;reusar suítes inalteradas semfullrepo repetido (FR201–208;SC111–115).
- [x] T230 Sincronizar README/docs{schemas,DESIGN,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}/BASE186 e SDDspec/plan/modelo/inventário/quickstart/contratos com12pares/confirmadoPURGED/7dias-cópia-vs12meses-audit/reusoCLI,sem certificar017/018G1 (FR204–208;SC112–115).
- [x] T231 Executar speckit-converge read/append-only;registrar só após assessment,corrigir fora/repetir até clean e publicar main/remoto (FR201–208;SC111–115).
- [x] T232 Fechar só US21 após gate/converge/publicação e selecionar próximo017 elegível,sem inventar fiscal/fornecedor/backup ou concluir018G1 (FR208;SC115).

Ordem:T226→T227(schema/CLIauxiliar e testesprincipal emarquivosdistintos)→T228→T229–232.
Doisagentes ativos porpadrão;principal serializa testes/DB/migrations/Git e confirma remoto
emcada marco. Cobertura201/205→227–229;202/203→227–229;204→227–230;206/207→227–229;
208→226–232. SC111–114→227–229;115→227–232. Nenhuma tabela/port/permissão nova.


## Phase 74 — análise US22

Meta: proteger leitura real de originais eZIP pela mesma exclusão antes de leases/Filepurge.
Aceite independente:sealantes→zero reads;buildantes→cleanup só conclui após fim real deI/O,
mesmo cancelamento/shutdown. US1–21/232tarefas preservadas;sete novas,total239.

- [x] T233 [US22] Executar speckit-analyze read-only de spec/plan/tasks/R69/contrato;registrar8FR/7AC/5SC/7frentes/6princípios e resolver lacunas antes código (FR209–216;SC116–120).

## Phase 75 — implementação e provas US22

- [x] T234 [US22] Principal:criar shared/infrastructure/io_completion.py com run_io/complete_io,atualizar LocalFileStorage.get_bounded e docstrings dos ports shared/domain/ports/exports.py e knowledge/domain/ports/export_data.py;provas críticas em tests/unit/test_io_completion.py para rawFuture/repeatedcancel/workererror/CancelledError/contextvars/get_bounded real. Publicar interface/reader antes consumer,semalegar fence completo (FR211/212/215;SC117/118/120).
- [x] T235 [US22] AuxiliarExtraalto:somente tenancy/infrastructure/export_archive.py,guardasync/ExitStack/flockNB/todospaths/antesoriginais/drainChildTask eworkersFDsemnestedlock. Principal:tests/unit/test_export_original_fence.py,ajuste de teste privado antigo emtest_export_archive.py e tests/integration/test_export_original_fence.py. Provar seal/buildordem,zero reads,cancel/repeatedcancel/timeout/shutdownreal,FDownership,executor1worker+waiters/processosreais/erros/PURGING→PURGED antespublish (FR209–216;SC116–120).

## Phase 76 — gate e continuidade US22

- [x] T236 Executar gateproporcionalUS22 + regressõesarchive/FileStorage/exportWorker/cleanup/download pertinentes,Ruff/formato/mypy/deps/APIfria/0040check inalterado;registrar evidências emverification.md semfullrepo repetido (FR209–216;SC116–120).
- [x] T237 Sincronizar README/docs{DESIGN,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}/BASE188 eSDDspec/plan/modelo/inventário/quickstart/contratos comfenceporArtifact/cancelamentocooperativo/limites e próximospré-requisitos,sem alegar leases/Filepurge/017G1 concluídos (FR215/216;SC120).
- [x] T238 Executar speckit-converge read/append-only;registrar só apósassessment,corrigir fora/repetir atéclean epublicar main/remoto (FR209–216;SC116–120).
- [x] T239 Fechar sóUS22 apósgate/converge/publicação e iniciar SpecKit do próximo017 elegível jáautorizado,semparadadeturnoporfechamento;preservar limites File/backup/fornecedor/fiscal/018G1 (FR216;SC120).

Ordem:T233→T234→T235→T236–239. Doisagentes no total;auxiliar sóarquivoArchive,principal
mantémhelper/ports/FileStorage/testes eúnicoexecutorDB/Git. T235 depende deT234publicada.
Cobertura209/210/213/214→235–236;211/212→234–236;215→234–237;216→233–239.
SC116/119→235–236;117/118→234–236;120→234–239. Nenhuma migration/entidade persistida nova.


## Phase 77 — análise e interfaces US23

Meta: proteger uso deFile por novas exportações com referências duráveis atéPURGED.
Aceite independente:COMMIT deproteção antesI/O,revalidação póswait e liberação atômica só
comlimpeza confirmada. US1–22/239tarefas preservadas;nove novas,total248.

- [x] T240 [US23] Executar speckit-analyze read-only de spec/plan/tasks/R70/contrato;registrar8FR/7AC/5SC/8frentes/6princípios e resolver lacunas antescódigo (FR217–224;SC121–125).
- [x] T241 [US23] Principal:acrescentar port público ExportOriginalUses em src/pousada/shared/domain/ports/exports.py e lock_job/lock_artifact em tenancy/domain/ports/exports.py e infrastructure/persistence/exports.py,RCobrigatório/populate_existing/FORUPDATE;provas focais deRC/locks em tests/integration/test_export_original_uses.py. Publicar interfaces antes consumer (FR217/218/219/224;SC121/122/125).

## Phase 78 — implementação e aceites US23

- [x] T242 [US23] AuxiliarExtraalto:somente migrations/versions/0041_export_file_leases.py e knowledge/infrastructure/persistence/export_use_models.py conformeR70/8frentes. Principal:knowledge/infrastructure/persistence/export_uses.py,registro em migrations/env.py,tests/conftest.py,tests/integration/conftest.py,test_migrations.py e testescríticos em tests/integration/test_export_original_uses.py. Provar schema/FKs/imutabilidade/descritores/RC/batches/união/DELETE-PURGED/âncora/TRUNCATECASCADE/downgradeNOWAIT antespublish (FR217–224;SC121–125).
- [x] T243 [US23] Principal:ExportBuilds.admit eExportCleanup.finish em tenancy/application/use_cases/exports.py,TxRCnova apósRR antesI/O em infrastructure/export_handler.py e injeção em composition/exports.py. Provar pipeline real/zeroI/OemfalhaCOMMIT/reauthorize apóswait/inserção/release atômico sóPURGED/semfinally-release/recuperação histórica em tests/integration/test_export_original_uses.py (FR217–224;SC121–125).
- [x] T244 [US23] Completar aceites relevantes na mesma suíte:Filewriter×admissão comwaitPGobservado/estadoatual/claimexpiradurantewait,duastenants/duascópias/união/vazio,failed/restart/cancel/timeout/claimlost/COMMITrollback/watchdog eantirrestauro;reutilizar fenceUS22 inalterado (FR217–224;SC121–125).

## Phase 79 — gate e continuidade US23

- [x] T245 Executar gateproporcionalUS23/migrações/metadata/arquitetura/regressõesworker-cleanup-download pertinentes,Ruff/mypy/deps/devupgrade0041check/APIfria e registrarverification.md;semfullrepo repetido ouretentor mutante emdev (FR217–224;SC121–125).
- [x] T246 Sincronizar README/docs{DESIGN,schemas,roadmap,DECISIONS,DATA_POLICY,IMPLEMENTATION_LOOP}/BASE190 eSDDspec/plan/modelo/inventário/quickstart/contrato comleases ativas/escopo atual/releasePURGED/limites,semFilepurge oucobertura retroativa/017G1 concluídos (FR224;SC125).
- [x] T247 Executar speckit-converge read/append-only,registrar apósassessment,corrigirfora/repetir atéclean epublicar main/remoto (FR217–224;SC121–125).
- [x] T248 Fechar sóUS23 apósgate/converge/publicação e iniciar próximo017elegível semparada por marco;preservar pendências de outrosleitores/fiscal/backup/provedor/018G1 (FR224;SC125).

Ordem:T240→T241→T242→T243→T244→T245–248. Principal coordena/interfaces/casos/testes/DB/Git;
auxiliar schema/model emdoisarquivos distintos só apósplan/tasks/análise/interfaces publicados.
Sem[P]independente:frente242 depende de241,principalpode implementaradapter/testes distintos.
Cobertura217/218→241–245;219→242–245;220/221→242–245;222/223→242–245;224→240–248.
SC121/122→241–245;123/124→242–245;125→240–248. MVP=admissão→build→cleanupreleases real.


## Phase 80 — análise e implementação US24

Meta:reconhecer conclusão física antes de cancelar getcomum,semnovo protocolo dedescarte.
Aceite:threadrealpausada→cancel/timeoutpendente→fimreal→semconteúdo.US1–23/248tarefas
preservadas,seisnovas,total254. Principal implementa/verifica/publica;auxiliar sópesquisa
futurofence emleitura,nãoedita arquivosdeste recorte.

- [x] T249 [US24] Executar speckit-analyze read-only de spec/plan/tasks/R71/contrato,registrar4FR/3AC/3SC/4frentes/6princípios e resolver lacunas antescódigo (FR225–228;SC126–128).
- [x] T250 [US24] Trocar somente get em src/pousada/modules/knowledge/infrastructure/file_storage.py para run_io e documentar método em domain/ports/files.py. Ampliar teste real tests/unit/test_io_completion.py para bounded/comum/comumtimeout e acrescentar consumidor Files.get_content PG/filesystem cancelado em tests/integration/test_private_files.py;provar fimreal/semconteúdo/fonteintacta antespush,semalterarhandlers/put/delete (FR225–228;SC126–128).

## Phase 81 — gate e continuidade US24

- [x] T251 Executar gateproporcionalunitio/FileStorage/arquitetura/privateFiles/catalogmedia,Ruff/mypy/deps/dev0041check/APIfria e registrarverification.md;reusar US22/23 inalteradas,semfullrepo (FR225–228;SC126–128).
- [x] T252 Sincronizar README/docs{DESIGN,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE192 eSDDspec/plan/modelo/inventário/quickstart/contrato comgetimplementado/timeoutcooperativo/limites,semFilefence/Filepurge ou017completo (FR227/228;SC128).
- [x] T253 Executar speckit-converge read/append-only,registrar apósassessment,corrigirfora/repetir atéclean epublicar main/remoto (FR225–228;SC126–128).
- [x] T254 Fechar sóUS24 apósgate/converge/publicação e iniciar próximo017elegível semparada por marco,conservando limites deFilepurge/versõesantigas/fornecedor/fiscal/018G1 (FR228;SC128).

Ordem:T249→250→251–254;sem[P]/migração/dependência nova. Cobertura225/226→250–251;
227→250–252;228→249–254;SC126/127→250–251;128→249–254. MVP=get+consumidorcancelado real.


## Phase 82 — análise e interfaces US25

Meta:coordenaçãofísica pororigem/revogação explícita semapagar payload oumontarcomando.
Aceite:SHcoexistente/EXespera,revogaçãofecha novosget/putantesdrain,deletecomum permite
retry e stagingnovo écoordenado.US1–24/254tarefas preservadas;oitonovas,total262.

- [x] T255 [US25] Executar speckit-analyze read-only de spec/plan/tasks/R72/contrato,registrar8FR/7AC/5SC/8frentes/6princípios e resolver lacunas antescódigo (FR229–236;SC129–133).
- [x] T256 [US25] Principal:port separado FileAccessRevoker.revoke(UUID)->None em src/pousada/modules/knowledge/domain/ports/files.py,semalterarFileStoragefakes/rotas/composition;documentar revogaçãoantesdrain/semdelete e publicarinterface apóstipagem/arquitetura proporcional (FR230/235/236;SC130/133).

## Phase 83 — implementação e aceites US25

- [x] T257 [US25] AuxiliarExtraalto:somente src/pousada/modules/knowledge/infrastructure/file_storage.py,guardSH/EXNB/ExitStack/rootFD/owner-nlink-symlink/markerantesEX/revoke-semdelete e stagingassociado conformeR72/plano8frentes. Principal:tests/unit/test_file_access_fence.py,ajusteslayout/private_get_locked nos testesio/privateFiles/exportfence/processfixture. Provar exclusão/quiescência/cancel/FDownership/erros antespush (FR229–236;SC129–133).
- [x] T258 [US25] Principal:completar testescríticos em tests/unit/test_file_access_fence.py e tests/file_fence_process.py,processosreais/shutdown/markerpendente/retry/capacidade1/SHfluocontínuo/put-delete/coletoresnovosEX ecompatibilidadelegada;somente principal executa testes/DB,semFilepurge/efeitos reais (FR229–236;SC129–133).

## Phase 84 — gate e continuidade US25

- [x] T259 Executar gateproporcionalnovosfocais+regressõesFS/io/privateFiles/catalog/attachments/reconciliação/exportfence pertinentes,Ruff/mypy/deps/dev0041check/APIfria e registrarverification.md;semfullrepo repetido/US23SQLinalterado (FR229–236;SC129–133).
- [x] T260 Sincronizar README/docs{DESIGN,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE194 eSDDspec/plan/modelo/inventário/quickstart/contrato comfenceimplementado/revoke-semdelete/staging/limites,semFilepurge/SQLantirrestauro/017concluído (FR235/236;SC133).
- [x] T261 Executar speckit-converge read/append-only,registrar apósassessment,corrigirfora/repetir atéclean epublicar main/remoto (FR229–236;SC129–133).
- [x] T262 Fechar sóUS25 apósgate/converge/publicação e iniciar próximo017elegível semparada por marco,conservando limitesSQL/cópias/legados/fiscal/fornecedor/018G1 (FR236;SC133).

Ordem:T255→256→257/258bloco crítico→259–262. Doisagentes;auxiliar sóadapterapósinterface
publicada,principal ports/testes/integração/DB/Git. Sem[P]independente,T257dependeT256.
Cobertura229/231/233/234→257–259;230→256–259;232→257–259;235→256–260;236→255–262.
SC129–132→257–259;133→255–262. MVP=coordenação/revogação confirmada semremover payload.


## Phase 85 — análise e interfaces US26

Meta:registroconcorrente não perde bytes paracoletaantiga deórfãos,mesmoinode/connlost.
Aceite:PGcoord+snapshotantesmetadata+FSversãocondicional/graceatual,semFilepurge.
US1–25/262tarefas preservadas;oitonovas,total270.

- [x] T263 [US26] Executar speckit-analyze read-only de spec/plan/tasks/R73/contrato,registrar8FR/7AC/5SC/8frentes/6princípios e resolver lacunas antescódigo (FR237–244;SC134–138).
- [x] T264 [US26] Principal:valorOrphanFileCandidate em src/pousada/modules/knowledge/domain/file_orphans.py eportsFileMutationCoordinator/OrphanFileStore em domain/ports/files.py conformeplano;publicarinterfaces apóschecksproporcionais,semcallbacks opcionais/novaentidadeSQL (FR237/239/240/241/244;SC135/136/138).

## Phase 86 — implementação e aceites US26

- [x] T265 [US26] AuxiliarExtraalto:somente knowledge/infrastructure/file_storage.py comtoken.mutationemTODAtentativaput inclFileExists/inspectSH/discardEXcondicional conformeR73. Principal:infrastructure/persistence/file_mutations.py PGcoordRCxactlocknamespaced eprovascríticas em tests/unit/test_orphan_file_store.py e tests/integration/test_file_mutation_coordination.py. Provarversão/mesmoinode/mtime/identidade/connlost/RCantespublish (FR237–244;SC134–138).
- [x] T266 [US26] Principal:coordenaçãoobrigatória noscasos files.py/attachment_files.py/reconcile_files.py em knowledge/application/use_cases eproviders composition/knowledge.py/media.py;reauth/Clock/regetpóswait/snapshotANTESmetadataQuery/UUIDsort/countTrue. Atualizarconstructorsunitfakes explícitos sóteste ereaisSQL na mesma sessão;provarwriterwins/collectorwins/retryUUID5/pg_terminate_backendCOLETORapósfalsequery/WRITERcomputativo/rollback/grace/contexto/semSQLsobguard antespush (FR237–244;SC134–138).

## Phase 87 — gate e continuidade US26

- [x] T267 Executar gateproporcionalnovoscríticos+regressõesupload/attachment/reconciliation/privateFiles/ingestion/exportfence pertinentes,Ruff/mypy/deps/dev0041check/APIfria e registrarverification.md;semfullrepo/providerreal/retentordev (FR237–244;SC134–138).
- [x] T268 Sincronizar README/docs{DESIGN,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE196 eSDDspec/plan/modelo/inventário/quickstart/contrato comPGcoord+FSversão/descartecondicional/limites,semSQLarbitrário/restore/Filepurge/017concluído (FR243/244;SC138).
- [x] T269 Executar speckit-converge read/append-only,registrar apósassessment,corrigirfora/repetir atéclean epublicar main/remoto (FR237–244;SC134–138).
- [x] T270 Fechar sóUS26 apósgate/converge/publicação e iniciar próximo017elegível semparada por marco,conservando limitesdeconteúdocopiado/legados/fiscal/fornecedor/018G1 (FR244;SC138).

Ordem:T263→264→265/266blocofuncionalcrítico→267–270. Doisagentes;auxiliar sóadapterFS
apósinterfacespublicadas,principal resto/testes/DB/Git. Sem[P]independente,265depende264.
Cobertura237/242→265–267;238→266–267;239/240/241→264–267;243→265–268;244→263–270.
SC134/137→265–267;135/136→264–267;138→263–270. MVP=registro/coleta real semdataperda.


## Phase 88 — análise e implementação US27

Meta:admitir sónovosvínculosdeFileREADYatual/compatível,nãodescartarFile. Aceite:4categorias
comdisputaPG/dadoshistóricospreservados.US1–26/270tarefas preservadas;setenovas,total277.

- [x] T271 [US27] Executar speckit-analyze read-only de spec/plan/tasks/R74/contrato,6FR/6AC/4SC/6frentes/6princípios;resolver lacunasantescódigo (FR245–250;SC139–142).
- [x] T272 [US27] AuxiliarExtraalto:somente migrations/versions/0042_file_reference_admission.py,funçãoVOLATILE+4triggerszz_file_reference_admission/RC/FileFORUPDATE/ready-purposes atuais,semDDLdados/ports novos;NOWAITupgrade/downgrade preservando0037/0041 eordemTenant→File. Principal:provascríticas em tests/integration/test_file_reference_admission.py,0042roundtrip/4categorias/finalidades/anexocommercial/tenant/status/ausência/RC-RR/waits2ordens/commitrollback/cancel/históricoNULL eguardslegados. SerializarDB/testes;publicarsóapóscríticosPASS (FR245–250;SC139–142).

## Phase 89 — gate e continuidade US27

- [x] T273 Executar gateproporcional migrations/metadata/arquitetura/branding/catalog/documentregister/attachment/download/pilot/RRpertinentes,Ruff/mypy/deps/devupgrade0042check/APIfria;registrarverification.md,semfullrepo repetido/retentordev (FR245–250;SC139–142).
- [x] T274 Sincronizar README/docs{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE198 eSDDspec/plan/modelo/inventário/quickstart/contrato comadmissão/histórico/limites,semFilepurge/políticanova/017concluído (FR248–250;SC141/142).
- [x] T275 Executar speckit-converge read/append-only,registrarapósassessment,corrigirforadainvocação/repetiratéclean epublicar main/remoto (FR245–250;SC139–142).
- [x] T276 Fechar somenteUS27 apósgate/converge/publicação e alinharstatus/checkpoints,semautorizarpurger/revogarFile (FR250;SC142).
- [x] T277 Selecionar próximo017elegível eprosseguirSpecKit semparadapormarco;preservarfiscal/backups/provedor/restore/oldversions/copiedRAM e018G1 pendentes (FR250;SC142).

Ordem271→272→273→274→275→276→277;auxiliar sómigrationapósanálisepublicada,principal
testes/DB/docs/Git. Sem[P]independente;principaltestesemarquivodistintoenquantoauxiliar
implementamigration. Cobertura245/246/247→272/273;248/249→272–274;250→271–277.
SC139/140→272/273;141→272–274;142→271–277. MVP=admissãocorrente4links,semFilepurge.


## Phase 90 — análise e implementação US28

Meta: preservar File enquanto houver referência, complementando admissão0042. Aceite:
disputasPG nas duas ordens,descritor/status/purpose protegidos e histórico preservado.

- [x] T278 [US28] Executar speckit-analyze read-only de spec/plan/tasks/R75/contrato;6FR/6AC/4SC/6frentes/6princípios,corrigir lacunas antes código (FR251–256;SC143–146).
- [x] T279 [US28] AuxiliarExtraalto somente migrations/versions/0043_file_business_references.py:novo guardRC/VOLATILE/tupla10campos/4EXISTS/semTenantinverso,2índices/NOWAITDDL,semalterarguards0041/0042. Principal:índices em catalog/infrastructure/persistence/media_models.py e knowledge/infrastructure/persistence/document_models.py;adaptação histórica/commit/head em tests/integration/test_file_reference_admission.py e novasprovas em tests/integration/test_file_business_references.py. Serializar testes/DB;provar4refs/todosestados/10campos/duasordens/rollback/RC-RR/no-op/escopos/legado/OIDs/NOWAIT antespush (FR251–256;SC143–146).

## Phase 91 — gate e continuidade US28

- [x] T280 Executar gateproporcional novoscríticos+US27/migrations/metadata/exportleases/branding/catalog/attachments/arquitetura/mídia/ingestão relevantes,Ruff/mypy/deps/devupgrade0043check/APIfria;registrarverification.md,reusandoevidência semfullrepo repetido (FR251–256;SC143–146).
- [x] T281 Sincronizar README/docs{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE200 eSDDartefatos/contrato comguardimplementado/legado/limites,semFilepurge/017concluído/políticanova (FR253–256;SC145/146).
- [x] T282 Executar speckit-converge read/append-only,registrar após assessment,corrigir fora/repetiratéclean epublicarmain/remoto (FR251–256;SC143–146).
- [x] T283 Fechar somenteUS28 após gate/converge/publicação eprosseguirpróximo017elegível peloSpecKit semparadapormarco;preservarfiscal/backup/provedor/restore/oldversions/copiedRAM/018G1 pendentes (FR256;SC146).

Ordem278→279→280→281→282→283. Doisagentes emarquivos distintos;auxiliar sómigrationapós
análisepublicada,principalmodelos/testes/DB/Git. Sem[P]independente;modelos e migration
formamumbloco,sempublicarmodel/indexdivergente do schema. Cobertura251/252→279/280;
253/254/255→279–281;256→278–283;SC143/144→279/280,145→279–281,146→278–283.
MVP=guardFileUPDATEatual+4referências,reusandoadmissão0042 eproteçãoexport0041.


## Phase 92 — análise e implementação US29

Meta:downloadprivado não devolvebytes comcontexto/descritor obsoleto apósI/O. Aceite:
HTTP/PG/filesystem real comrevogação/mudançasdurantewait/read;semFilepurge.

- [x] T284 [US29] Executar speckit-analyze read-only spec/plan/tasks/R76/contrato,6FR/6AC/4SC/6frentes/6princípios;resolverlacunasantescódigo (FR257–262;SC147–150).
- [x] T285 [US29] AuxiliarAlto/Extraalto somente knowledge/application/use_cases/files.py e knowledge/presentation/router.py:segunda_readapósget/hash,descritor8fatosestável,dependencyRCexistenteantesJWT sóGETcontent,semnovaport/API/DDL. Principaltests/integration/test_private_file_revalidation.py comPG/HTTP/readrealpausado/EXwait/revogação5contextos/Fileindisponível/descritor/rolepermitido/logo/engineRRisolado/backendpróprioperdido/errosembytes;provarcríticosantespush,reusarcancel/FSdrain (FR257–262;SC147–150).

## Phase 93 — gate e continuidade US29

- [x] T286 Executar gateproporcionalnovosHTTPPG+privateFiles/io/fence/arquitetura/rotasupload-metadados,Ruff/mypy/deps/dev0043check/APIfria;registrarverification.md,semrepetirgatesSQLUS28/fullrepo (FR257–262;SC147–150).
- [x] T287 Sincronizar README/docs{DESIGN,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE202 eSDDartefatos/contrato comdownloadpósI/O/RC/limitesJWT-transmissão,semFilepurge/políticanova/017completo (FR260–262;SC149/150).
- [x] T288 Executar speckit-converge read/append-only,registrarapósassessment,corrigirfora/repetiratéclean epublicarmain/remoto (FR257–262;SC147–150).
- [x] T289 Fechar sóUS29 apósgate/converge/publicação eprosseguirpróximo017elegível peloSpecKit semparadapormarco;preservar fiscal/backup/provedor/restore/oldversions/copiedRAM/018G1 pendentes (FR262;SC150).

Ordem284→285→286→287→288→289. Doisagentes,auxiliar2arquivosapósanálisepublicada;
principaltestes/DB/Git. Sem[P]independente. Cobertura257/258/259→285/286;
260/261→285–287;262→284–289;SC147/148→285/286,149→285–287,150→284–289.
MVP=downloadprivadoreal revalidadoantesreturn,semnovarota/claims/estadoFile.


## Phase 94 — análise e implementação US30

Meta:retirar auditoria canônica de12parescatálogo após12meses,reusandoexecutor/ledger.
Aceite:produtoresreais/formatoshistóricos/limites/holds/rollback/negóciopreservado.

- [x] T290 [US30] Executar speckit-analyze read-only spec/plan/tasks/R77/contrato,6FR/6AC/4SC/6frentes/6princípios;resolverlacunasantescódigo (FR263–268;SC151–154).
- [x] T291 [US30] AuxiliarExtraalto somente migrations/versions/0044_catalog_audit_retention.py,tenancy/presentation/support_audit_retention_cli.py e comentáriogrant_ended emtenancy/domain/support_audit_retention.py:scope24/12novos,helpersbackup0043/OIDs,formatos/castsseguros/readinessfenced/RC-NOWAIT/downconservador conformeR77. Principaltests/integration/test_catalog_audit_retention.py efixoverlays0040emtest_export_cleanup_audit_retention.py;provar12produtores/2formasresourceupdated/pósedição/filetroca/aniversário/unknown/hold/receiptantesedição/crossTenant-UUID/commitrollback/duascycles/antirestore/sentinelas/roundtripOID/downrefusaantespush (FR263–268;SC151–154).

## Phase 95 — gate e continuidade US30

- [x] T292 Executar gateproporcional novosPG+regressões0038–40/retentor/migrations/metadata/CLI/arquitetura/catálogo,Ruff/mypy/deps/devupgrade0044check/APIfria;registrarverification.md,reusandoevidência semfullrepo repetido/retentordev (FR263–268;SC151–154).
- [x] T293 Sincronizar README/docs{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE204 eSDDartefatos/contrato com24pares/retentorcomum/12meses/limites,semFilepurge/política nova/017completo (FR265–268;SC152–154).
- [x] T294 Executar speckit-converge read/append-only,registrarapósassessment,corrigirfora/repetiratéclean epublicarmain/remoto (FR263–268;SC151–154).
- [x] T295 Fechar sóUS30 apósgate/converge/publicação eprosseguirpróximo017elegível peloSpecKit semparadapormarco;preservarfiscal/backup/provedor/restore/oldversions/copiedRAM/018G1 pendentes (FR268;SC154).

Ordem290→291→292→293→294→295.Doisagentes:auxiliar3arquivosapósanálisepublicada,
principaltestes/DB/Git.Sem[P]independente;provasacompanhamSQLemarquivosdistintos.
Cobertura263/264/265→291/292;266→291–294;267→291–293;268→290–295.
SC151/152→291/292,153→291–294,154→290–295.MVP=retirarsóauditscatálogocanônicosvencidos.


## Phase 96 — análise e implementação US31

Meta: retirar apenas os seis pares de auditoria de preços/políticas após12 meses, usando
as proteções existentes; JSON legado desconhecido permanece classificável sem falha.
Aceite independente: produtores reais, negócio intacto, rollback e reversão conservadora.

- [x] T296 [US31] Executar speckit-analyze read-only de spec/plan/tasks/R78/contrato, resolver lacunas antes do código; seis FR/seis AC/quatro SC, seis frentes e seis princípios (FR269–274;SC155–158).
- [x] T297 [US31] AuxiliarExtraalto implementar somente migrations/versions/0045_pricing_audit_retention.py: helpers0044, seis pares/30 totais, formatos/escopo/autoria/cronologia/casts, wrapper específico22P02/22P05/22003 sem captura genérica, cinco OIDs/RC/NOWAIT/down conservador conformeR78. Principal implementar tests/integration/test_pricing_audit_retention.py e head dinâmica em tests/integration/test_catalog_audit_retention.py; provar seis produtores/dois alvos/edições/ativos/aniversário/hold/receipt/crossTenant-UUID/JSON/rollback/cycle/replay/sentinelas/OIDs/down/NOWAIT. Serializar DB/testes/Git, críticos+0038–40/0044/migrations/metadata antespush (FR269–274;SC155–158).

## Phase 97 — gate e continuidade US31

- [x] T298 Executar gate proporcional complementar de executor/CLI/catálogo/arquitetura, Ruff/mypy/deps/devupgrade0045/head/check/API fria e registrar verification.md; reutilizar críticos, sem fullrepo repetido ou retentor mutante emdev (FR269–274;SC155–158).
- [x] T299 Sincronizar README/docs{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE206 e SDD{spec,plan,modelo,inventário,contrato,quickstart} com30 pares/classificaçãoJSON/limites, sem novo prazo ou descarte de negócio (FR271–274;SC156–158).
- [x] T300 Executar speckit-converge read/append-only, registrar somente após avaliação e corrigir lacunas fora da invocação; publicar resultado confirmado no remoto (FR269–274;SC155–158).
- [x] T301 Fechar somenteUS31 após gate/convergência/publicação e iniciar próximo escopo funcional elegível017 pelo Spec Kit, sem parar por marco; preservar fiscal/backup/provedor/conclusãoreserva/018G1 pendentes (FR274;SC158).

Ordem296→297→298→299→300→301. Dois agentes em arquivos distintos; principal serializa
testes/banco/Git. Sem[P] independente dentro da migration; cobertura acompanha o bloco.
Cobertura269/270→297/298;271/272→297–299;273→297/298;274→296–301.
SC155/156/157→297/298,158→297–301. MVP=descarte de seis pares, sem modificar preços/textos.


## Phase 98 — análise e contratos US32

Meta: completar desenho de descarte180dias e congelar interfaces antes das três frentes.
Aceite independente: contratos puros e invariantes reais, sem migração/remoção ainda.

- [x] T302 [US32] Executar speckit-analyze read-only de spec/plan/tasks/R79/contrato, conferindo24 novas obrigações/dez frentes/seis princípios e fontes atuais; corrigir lacunas antes de código (FR275–284;SC159–164).
- [x] T303 [US32] Principal criar conversations/domain/content_retention.py, domain/ports/content_retention.py, shared/domain/inbox_retirement.py e ports puros conversation_content_retention.py emreservations/agents/tenancy; factories/reconstitute de Epoch/Hold, snapshot/candidatos/status,180dias e invariantes/holds semexpiração. Registrar agregados emtests/architecture/test_lifecycle.py e testesunitários proporcionais emtests/unit/test_conversation_content_retention.py. Congelar assinaturas/nomes emcontrato e publicar fundação verificada antesfrentes, sem models/DDL/descarte (FR276;FR278–283;SC160/163/164).

## Phase 99 — bloco funcional US32

Meta: retirada atômica e recuperável com todos os participantes de replay atualizados.
As tarefas304–308 formam um único marco de exclusão: publicar core somente após críticos.

- [x] T304 [US32] AuxiliarExtraalto criar somente migrations/versions/0046_conversation_content_retention.py comrevision=0046_conversation_content_ret≤32 conformeR79/contratos congelados. Principal models emconversations/infrastructure/persistence/content_retention_models.py e registroMetadata/fixtures necessários: três tabelas, backfilltécnico/UQs/FKs sem retroFKInbox, epochescrow/provas atuais/deferred, ledgerUPSERT/guards/markersInbox/rootseq/RC/NOWAIT/downconservador. Nenhumdescarte emdev (FR275–281;FR284;SC159–164).
- [x] T305 [US32] TerceiroAlto/Extraalto implementar somente participantes existentes e suasfakes: shared/domain/ports/inbox.py,shared/infrastructure/event_models.py,event_repositories.py;channels/application/use_cases/receive_whatsapp.py,composition/channels.py e channels/presentation/webhook_router.py;conversations/application/use_cases/receive_message.py,control.py,infrastructure/inbox_worker.py,domain/ports/repositories.py,infrastructure/persistence/repositories.py. Retirementtyped/scoped antesmapper/hash, freshget/None, ACKautenticadosemuso novo, recheckapóslocks, clientkeyretiradaConflict, traduzirguards e RCantesprimeiroSQL; nãoalterarassinatura/role/dedupeativo (FR278/279/281–283;SC161–164).
- [x] T306 [US32] Principal criar adapters conversation_content_retention.py dosdonos emreservations/agents/tenancy infraestrutura e conversations/infrastructure/persistence/content_retention.py; casosRetain/Hold emconversations/application/use_cases/content_retention.py. Provasindividuais/foreignports, fontesNOWAITsavepointbusy, Clockdepoislocks, epochpending→keys/DELETE/Inbox→finalizar semCOMMITnocaso, holds/replay/contagens e escopos conformeR79; fontes desconhecidas preservadas (FR275–284;SC159–164).
- [x] T307 [US32] Principal criar composition/conversation_content_retention.py,conversations/presentation/content_retention_cli.py e entrypointsrc/pousada/conversation_content_retention.py: cycleRC/umTxporroot/cursor/limit/stop/status/holds/receipts, contagemsomenteapósCOMMIT, errosemconteúdo. Nãoagendar/exporHTTP/deploy/autoridade nova; integrarsemcicloimports (FR280/281/283/284;SC161/163/164).
- [x] T308 [US32] Principal criar testesPG/HTTPreais emtests/integration/test_conversation_content_retention.py, test_conversation_content_retention_replay.py e test_conversation_content_retention_migration.py; provar produtores/duascópias/180dias/notas/cache/unknown/exclusões/holds, fakeepoch/parcial/reuso/deferred, busy/wait/duascycles/retry, webhookassinado/RRAMantigo/keys/scopes/reabertura/seq/leitores/exportativoREADYvsRESERVED, ledgerRR/roundtrip/backfillórfão/down/NOWAIT/metadata. Adaptar reset só*_test sem bypassproduto. Rodar críticos novos+intake/inbound/control/worker/reservas/piloto/exports relevantes/migrations/metadata antespush conjunto304–308, sem fullrepo por tarefa (FR275–284;SC159–164).

## Phase 100 — gate e continuidade US32

- [x] T309 Executar gate proporcional complementar no fechamento, Ruff/mypy/deps/devupgrade0046/head/check/APIfria; registrar verification.md comunião distinta e limitações, reutilizando críticos semretentormutantedev (FR275–284;SC159–164).
- [x] T310 Sincronizar README/docs{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE208 e SDD{spec,plan,modelo,inventário,contrato,quickstart}, distinguindo descarte real do subconjunto e pendências decontatos/anexos/reservas/fornecedores/backups; semcertificar017 (FR278/279/283/284;SC159/162–164).
- [x] T311 Executar speckit-converge read/append-only, registrar depoisavaliação, corrigir lacunas fora e repetir atélimpo/publicarmain/remoto (FR275–284;SC159–164).
- [x] T312 Fechar sóUS32 apósgate/convergência/publicação e iniciar próximoescopofuncional017elegível peloSpecKit, semparadapormarco; fiscal/conclusãoreserva/provedor/backup/018G1pendentes preservados (FR284;SC164).

Ordem302→303→[304+305+306]→307→308→309→310→311→312. Três frentes distintas justificadas
pelo bloco de schema/participantes/core; não são três mutaçõesDB concorrentes. Principal
serializa DB/testes/Git. Modelsroot/Inboxmodelsterceiro não se sobrepõem; migrationauxiliar
somente0046. Fakeajustes pelo terceiro exclusivamente nos ports que modifica; principal
não os edita simultaneamente. Nenhum[P]supõe independência das interfaces de303.

Cobertura275→304/306/308/309;276→303/304/306/308;277→304/306/308;
278/279→303–308/310;280→303/304/306–309;281→304–309;282→305–309;
283→303/306–310;284→302–312. SC159→304–310;160→303/304/306/308;
161→304–309;162→304/305/308;163→303–309;164→302–312.
MVP=retiradaSQLdeMessage+payload/hashInbox de conversas estritamente elegíveis, com
identidades mínimas/reabertura/replay protegidos, semFileStorage ouserviço externo.


## Phase 101 — análise e fundação US33

Meta: consolidar vertical de anexos recebidos180dias antes de código de exclusão.
Aceite independente da fundação: invariantes/contratos puros e tipos, sem DDL/descarte.
Dependência: US1–32 fechadas; spec59fa5e5/plano94d1a84 confirmados antes desta geração.

- [x] T313 [US33] Executar speckit-analyze read-only de spec.md/plan.md/tasks.md/R80/R80a/contracts/attachment-original-retention.md; conferir24 novas obrigações/nove frentes/seis princípios e riscos do protocolo lógico/físico/identidade/escopos, corrigindo lacunas antescódigo (FR285–294;SC165–170).
- [x] T314 [US33] Principal criar knowledge/domain/attachment_original_retention.py, domain/ports/attachment_original_retention.py e conversation_attachment_originals.py; adicionar RetiredOriginalStorage emdomain/ports/files.py e erro emdomain/errors.py. Agregado create/reconstitute/deactivate/complete com IDsUUID/key/datasUTC, download_version≥0, estado pending→deactivated→purged, sem filename/hash/body/URL, irreversibilidade e datas não decrescentes; candidato/scoped ports puros. Registrar emtests/architecture/test_lifecycle.py e invariantes focais emtests/unit/test_attachment_original_retention.py. Congelar fields/modelnames/SQL/UQs/guards/ordem exatos no contrato, publicar fundação verificada antes auxiliares (FR288–293;SC168–170).

## Phase 102 — core vertical US33

Meta: retirada lógica com intenções duráveis e limpeza recuperável de originais, leitores
eexportações participantes. T315–319 são um marco coerente único, sópublicar apóscríticos.

- [x] T315 [P] [US33] AuxiliarExtraalto criar somente migrations/versions/0047_attachment_original_retention.py (revision0047_attachment_original_ret≤32/down0046_conversation_content_ret) conformeR80a e contrato congelado. Principal models emknowledge/infrastructure/persistence/attachment_original_retention_models.py, FileFK emmodels.py, registro em migrations/env.py/testconftests/test_migrations.py. Duastabelas/backfillKeys/UQs/FKs scoped/UPSERTantiRR/guardsdeferred/AttachmentDELETE/Filemarker/OIDs/corposbackups/RC/NOWAIT/downrefusal; preservar Filesativos foraexecutor. Reset só*_test, sem expurgo dev (FR285–290;FR292;SC165–169).
- [x] T316 [P] [US33] TerceiroAlto/Extraalto implementar somente participantes: knowledge/infrastructure/file_storage.py (RetiredOriginalStorage.purge_retired,seal/drain/EX/stagingatribuívelantespayload/fsync,sem alterar delete comum), knowledge/application/use_cases/attachment_files.py (Filefresh/descritor pósIO), conversations/application/use_cases/media.py e presentation/media_router.py (autoridade/Message/Attachment/File pósIO, RCantesJWT noGETprivado), knowledge/infrastructure/persistence/export_data.py (filtrar aposentados emFiles eoriginais), persistence/files.py (traduzirguardidentidade/retirement), conversations/application/use_cases/media_download.py se ajuste concreto necessário pararetirada/retry. Ajustar sófakes diretamente afetadas, nunca bypassproduto; não editar migrations/models/reposcore/Git nem executarcheck/DB (FR289–292;SC167/169/170).
- [x] T317 [US33] Principal criar knowledge/infrastructure/persistence/attachment_original_retention.py e application/use_cases/attachment_original_retention.py comports explícitos/factories/mappers: prepare do epoch comsourcecanônico, inativaçãoapósdetach, receiptpending/purged e conclusão apósIO, metadataremovida sóapóslimpeza. Alterar conversations/application/use_cases/content_retention.py e infrastructure/persistence/content_retention.py para prepare→detachAttachmentsantesMessages/Inbox→deactivateFiles→finalizarepoch, na mesmaTxRC/semCOMMIT. Sem mutkeylock sobTenant/Root; lowerlocksNOWAITsavepoint/busy/errospropagados conformeR80a (FR285–294;SC165–170).
- [x] T318 [US33] Principal integrar composition/conversation_content_retention.py comportknowledge real e criar composition/attachment_original_retention.py, knowledge/presentation/attachment_original_retention_cli.py e pousada/attachment_original_retention.py. Ciclo SQLcurto→FSsemSQL→SQLcurto, cursor/limit1–100/stop/status/recibos, confirmação escopada/current e contagem pósCOMMIT; errossemconteúdo/retomada/duasciclos. Holds existentes protegem fase lógica, tardios nãocancelam intenção confirmada. SemHTTPnova/autorun/deploy (FR288–294;SC167–170).
- [x] T319 [US33] Principal criar tests/integration/test_attachment_original_retention.py,test_attachment_original_retention_migration.py,test_attachment_original_retention_readers.py e tests/unit/test_attachment_original_retention_storage.py. Provar produtoresPG/HTTP/FSreais+gateway sintético identificado,1e10mídias/Inboxhash/duascópias/180dias/notas/holds/exclusões/Filecompartilhado/leases/downloadpending e divergente; fase lógica/deferred/preparebusy/rollback, fonteantiga/RR/globalIDkey/worker/readHTTP/export pósretirada; purgeStaginghardlinked/cancel/drain/missingpayload/puttardio/falhaCOMMIT/duasciclos/retomada/contagens; roundtrip/backfill/OIDs/down/NOWAIT/metadata. Rodar críticos e regressões focais US32/intake/media/download/Fileguards/export/migrations antespush conjunto315–319; semsuíteampla por tarefa (FR285–294;SC165–170).

## Phase 103 — gate, documentação e continuidade US33

- [x] T320 Executar gate proporcional complementar e registrar verification.md; reutilizar críticos distintos seminflarcontagem, Ruff/mypy/deps/dev0047head/check/APIfria/CLIfria, semretentor mutante dev ou fornecedorreal presumido (FR285–294;SC165–170).
- [x] T321 Atualizar README/docs{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE210 e SDD{spec,plan,modelo,inventário,contrato,quickstart}; distinguir lógico/físico/pendente/purged, metadados removidos e limites do legado nãoatribuível/copiasexternas, semconcluir017 (FR290–294;SC168–170).
- [x] T322 Executar speckit-converge read/append-only; registrar depois avaliação, corrigir lacunas fora e repetir atélimpo/publicarmain/remoto (FR285–294;SC165–170).
- [x] T323 Fechar sóUS33 depoisgate/convergência/publicação e iniciar próximoescopo funcional017elegível seguindoSpecKit, sem parada pormarco; preservar decisões indispensáveis de reserva/fiscal/provedor/backup/018G1 (FR294;SC170).

DependênciasUS33: T313→T314(publicação/freeze)→{T315,T316,T317};T318 dependeinterfaces
T317;T319 integra315–318 comtestes/DB/Git sóprincipal→T320→T321→T322→T323. Exemplo de
paralelismo:SQL0047 peloauxiliar,FS/leitores/exportporterceiro,rootnosmodels/repos/casos;
trêsagentesjustificados porfrentesindependentes eporumúnicomarco crítico. Não abrirfrentes
antesfundação nem publicarcoreparcial. Gateaprovado reutilizado emdocs, próximosrecortes
continuam sob política/tipos/escopos existentes, sem aumentodeautoridade.


## Phase 104 — análise e bloco funcional US34

Meta: retirar os três fatos administrativos de canais após12meses, sem tocar negócio.
Aceite independente: trêsprodutores reais e fontes históricas, receiptatômico e unknown
conservador; sem gatewayreal ou política nova. US1–33 fechadas; R81/plano67b06d8 confirmado.

- [x] T324 [US34] Executar speckit-analyze read-only de spec.md/plan.md/tasks.md/R81/contracts/channel-audit-retention.md, conferindo16 novas obrigações/seis frentes/seis princípios; corrigir lacunas antes código (FR295–300;SC171–174).
- [x] T325 [US34] AuxiliarExtraalto criar somente migrations/versions/0048_channel_audit_retention.py: doishelpers de canal,3wrappers públicos combackups support_audit_0047_*/OIDpreservados, trêspares e prova históricaR81/JSONoriginal semduplicatas, datas/autoria/escopos, só22P02/22P05/22003→unknown, RC/NOWAIT e downconservador. Principal criar tests/integration/test_channel_audit_retention.py comChannels real/gatewayfake explícito e adaptar headesperada0045 apenas se necessário. Provar trêsações/históriagen2+/canalativo/configposterior,aniversário/holds/unknown/JSON/empresa/categoria/futuro, rollback/deferred/cycles/contagem/RR/identidade, OIDs/corpos/roundtrip/NOWAITnosdoissentidos/downrefusal e falhaPGpropagada; dadosChannels/Connections intactos. Rodar críticosPG+auditoria0038/39/40/44/45/migrations antespush conjunto, sem mutação concorrente ou retentor dev (FR295–300;SC171–174).

## Phase 105 — gate e continuidade US34

- [x] T326 Executar gate proporcional complementar de auditoria/executor/CLI/arquitetura, Ruff/formato/mypy/deps/dev0048head/check/APIfria e registrar verification.md. Reusar críticos sem fullrepo ou retentor mutante emdev; não repetir US33sem mudança (FR295–300;SC171–174).
- [x] T327 Alinhar README/docs{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE212 e SDD{spec,plan,modelo,inventário,contrato,quickstart},33pares/3novos/prova histórica/unknown e limites; manter017parcial (FR296–300;SC172/174).
- [x] T328 Executar speckit-converge read/append-only, registrar apósavaliação e corrigir lacunas fora, repetir atélimpo/publicar/confirmarmain; gate reutilizado emdocs (FR295–300;SC171–174).
- [x] T329 Fechar somenteUS34 apósgate/convergência/publicação e iniciar próximoescopofuncional017elegível peloSpecKit semparadapormarco; decisões indispensáveisfiscal/reserva/provedor/backup/018G1 preservadas (FR300;SC174).

Ordem324→325→326→327→328→329. Doisagentes: auxiliarSQL, principaltestes/integração/
verificações/DB/Git. Nenhum [P] sem interfaces congeladas; T325 contém duasfrentes em
arquivosdistintos, publicadas apenas emconjunto apóscríticos deexclusão. Sem tabela/domain
novo; componentes existentes doexecutor satisfazem fundação. MVP=trêsações deauditoria,
sem descarteChannels/Connections. Cobertura295→325/326;296→325–327;297→325/326;
298→325/326;299→325–327;300→324–329. SC171/172/173→325/326;174→325–329.


## Phase 106 — análise e fundação US35

Meta: congelar tipos/SQL/guards e prova de saída humana antes de abrir frentes críticas.
Aceite independente: agregado e ports puros com invariantes e nomes exatos, semDDL/descarte.
Dependência: US1–34 fechadas; spec5726a3b/plano51ef203 confirmados.

- [x] T330 [US35] Executar speckit-analyze read-only de spec.md/plan.md/tasks.md/R82/contracts/human-dispatch-retention.md; conferir24 novas obrigações/novefrentes/seisprincípios e corrigir lacunas antescódigo (FR301–310;SC175–180).
- [x] T331 [US35] Principal criar conversations/domain/dispatch_retention.py e domain/ports/dispatch_retention.py com HumanDispatchRetirement/create/reconstitute,10campos imutáveis, Source7 e repo.sources/save; congelar assinaturas client_key_retired/retired_dispatch no contrato sem alterar ainda o port ativo. Registrar lifecyclemap/tests/unit/test_human_dispatch_retention.py e congelar nomes/models/constraints/SQLprojection/resetguards/rollback no contrato antesfrentes. Nenhum model/DDL/retirada nesta etapa (FR304–307;SC177–180).

## Phase 107 — core vertical US35

Meta: retirada humana180dias completa com replay/callbacks/worker atualizados. T332–336
formam único marco crítico, só publicar juntos depois das provas de exclusão/concorrência.

- [x] T332 [P] [US35] AuxiliarExtraalto criar somente migrations/versions/0049_human_dispatch_retention.py, revision0049_human_dispatch_retention/down0048_channel_audit_retention. Implementar ledger5/recibo10/backfill/FKDispatch/UQsSID/UPSERTantiRR/guards/deferred, seisfunçõespúblicas/OIDs/backups0048, fontes humanas/callback/hash/Outbox/atividade conformeR82, exclusões anteriores, lowerlocksNOWAIT/savepoint e downgrade conservador exclusivoUS35 antesDDL. Sem DMLnegócio/dev oualterarmodels (FR301–310;SC175–180).
- [x] T333 [P] [US35] TerceiroAlto/Extraalto implementar somente participantes e fakes diretamenteafetadas: conversations/infrastructure/persistence/outgoing.py (retired_dispatch/client_key_retired/traduçãoconstraints), application/use_cases/outgoing.py,dispatch.py,delivery.py e domain/ports/outgoing.py (client_key_retired/retired_dispatch e retorno Message|None emDeliveryStatusRecorder, integrados aos adapters). Admissão detodasvariantes antesFileStorage, workerreconhecerecibo antescorpo, callback/SDKvalidaIDs/SID/conta/connection/CIsemnovoefeito ouMessagefake. RCantesJWT/primeiroSQL em presentation/outgoing_router.py,media_router.py,control_router.py(notes) e channels/presentation/status_router.py. Não editar modelos/reposnovo/core/composição/migration/Git nemexecutarchecks/DB. Preservar caminho ativo e autorização (FR305–308;SC177–180).
- [x] T334 [US35] Principal criar conversations/infrastructure/persistence/dispatch_retention_models.py e dispatch_retention.py com10/5campos/UQs/FKs congelados e mapperreconstitute; FKDispatch emoutgoing_models.py, registros migrations/env.py e fixtures*_test/test_migrations.py. Adapter.sources projeta7fatos, save sócriareceipt válido. RetainConversationContent recebe repo, criareceipts factory apósepochpending; content_retention.py.remove marcaMessageKeys comfontesvivas e removeDispatch antesMessage juntoAttachments/Inbox/File existentes, semCOMMIT/fallbackproduto. Resetstest somente*_test sembypassruntime (FR301–304;FR307–310;SC175/176/179/180).
- [x] T335 [US35] Principal compor repo real em composition/conversation_content_retention.py e ajustar composition/outgoing.py apenas sepreciso; imports standalone/CLI/metadata íntegros. Preservar CLIepoch/holds/receipts e exportações (ledger/receipt nãoexportados), semHTTPnova/autorun ouleitura deinfra estrangeira (FR304–310;SC177–180).
- [x] T336 [US35] Principal criar tests/integration/test_human_dispatch_retention.py,_replay.py,_migration.py: produtores HTTP/JWT/assinaturas reais+gateway simulado explícito/PG, delivered/read/Unicode/180dias desdeprovas/mixedmedia/epochs, exclusões/holds/unknown/claims/hash; atomia/deferred/falhaCOMMIT/retry/duasciclos/busy, replaydechave emtexto/upload/commercial/auto/nota semnovoIO/efeito, HTTPsobfactoryRR, callbacks/SDK/workerantigo comvínculoscorretos/errados/assinatura e semnovosregistros; leitores/export/identidadesID-SID antiRR/crossTenant, backfill/roundtrip/seisOIDs/downrefusal/NOWAIT/metadata. Rodar críticos novos e regressões relevantesserializados antespush conjunto332–336; nada mutante emdev ouTwilioreal presumido (FR301–310;SC175–180).

## Phase 108 — gate, docs e continuidade US35

- [x] T337 Executar gate proporcional complementar no fechamento, Ruff/formato/mypy/deps/dev0049head/check/APIfria/CLI, registrar verification.md e união distinta. Reutilizar críticos e não repetir fullrepo por tarefa/docs; semretentor mutante emdev (FR301–310;SC175–180).
- [x] T338 Alinhar README/docs{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}/BASE214 e SDD{spec,plan,modelo,inventário,contrato,quickstart}; distinguir corpo/fingerprint retirados de mínimos técnicos/callbackscanônicos e limites dosfluxos preservados/externos, semconcluir017 (FR304–310;SC177–180).
- [x] T339 Executar speckit-converge read/append-only, registrar apósavaliação, corrigir lacunas fora e repetir atélimpo/publicar/confirmarmain; não usarcheckboxcomoúnicaprova (FR301–310;SC175–180).
- [x] T340 Fechar sóUS35 apósgate/convergência/publicação e iniciar próximofuncional017elegível peloSpecKit, semparadapormarco; preservar decisõesessenciais fiscal/reserva/provedor/backup/018G1 (FR310;SC180).

Ordem330→331(publicação/freeze)→{332,333,334}→335→336→337→338→339→340. Trêsfrentes
independentes e justificadas no core: SQLauxiliar, participantes/RC/replayterceiro,
models/repo/retainer/composição/testesprincipal; interfaces congeladas antes, sem arquivos
sobrepostos. Principal serializa todo DB/check/teste/Git e publica sócorecoeso aprovado.
Doisagentes novamente emdocs. MVP=fluxo humano direto entregue/lido180dias, semhandoff/
notificação/reserva/saídaincerta, não umguard preparatório semretirada funcional.
Cobertura301/302/303→332/334–337;304→331/332/334–338;305/306→331/333/335–338;
307→331–338;308→332–338;309→332/334–338;310→330–340. SC175/176→332/334–338;
177/178→331–338;179→331–337;180→331–340. Contratos/métodos são requisitos deT331,
não autorização para consumidor antesfundação. Callback técnico preservado nãoentra em
inbox_count inbound; recibo do SDK não prova delivered/read sozinho.


## Phase 109 — análise e fundação US36

Meta: retirada cadastral1CI/1Root semIDderivável; preservar fatosAudit/dedupe e permitir
newSIDcontextoUUID4. DependênciaUS1–35fechadas/spec1c5752c/plano1d1839d publicados.
Aceite dafundação: domínio/ports puros validados, contratoSQL congelado, sem mudança ativa.

- [x] T341 [US36] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md e contracts/contact-erasure.md; conferir24novasobrigações/6princípios/13tarefas e corrigir lacunas fora da análise antescódigo; registrar hashes/resultado em verification.md apósavaliação (FR311–320;SC181–186).
- [x] T342 [US36] Criar src/pousada/modules/conversations/domain/contact_retention.py com ContactErasure/create/reconstitute/complete14campos, IDs antigos somentepending e todosNULL completo; idUUID4, datasUTC/180dias, erased_at≥recorded_at, contadoresint0..2147483647/epoch,message_key,event positivos, restauração sem gerarID/data e complete idempotente. Candidate e Snapshot puros semPII; ports novos ContactErasureRepository e ContactReferenceAdmission em domain/ports/contact_retention.py; erro próprio domain/errors.py e lifecyclemap tests/architecture/test_lifecycle.py. Congelar SQL/models/constraints/projeção/locks/backs/resetguard exatos em SDD/specs/017-data-lifecycle/contracts/contact-erasure.md; testar invariantes focais em tests/unit/test_contact_erasure.py. Não mudarportativo/DDL/runtime (FR313/315/318/319;SC181/183/184/185).

## Phase 110 — core vertical US36

T343–349 formam um marco crítico coeso; sópublicar apóscríticos, sem regredirportativo.

- [x] T343 [P] [US36] AuxiliarExtraalto criar somente migrations/versions/0050_contact_erasure.py, revision0050_contact_erasure/down0049_human_dispatch_retention: contact_erasures14/ledger4 (idUUID4global,tenant,kind,retired semmapa), backfillUUID4/UPSERTantiRR e INSERTv4/UPDATEidtenantimmutáveis em3raízes; camposXORvivo/erased+FKs/UQs scoped emEpoch/MessageKey/Hold; canonicalidade/180dias/6contadores/provas externas explícitas/pending→completeIDsNULL/deferred/antiTRUNCATE; seisOIDs/backupexato delegação0049/ramosapagados e auditremap estreito; Outboxpilotterminal/referênciasincertas; lowerlocksNOWAIT/savepoint; DDLRC/NOWAIT/downrefusal antesDDL. Guard novo ReservationOperation.command_payload contraIDsretirados mantendo updates normais. Semmodels/tests/DB/Git (FR311–320;SC181–186).
- [x] T344 [P] [US36] TerceiroExtraalto alterar somente src/pousada/modules/conversations/application/use_cases/receive_message.py e errors.py, domain/contact.py sepreciso, infrastructure/persistence/repositories.py, application/use_cases/queries.py, presentation/query_router.py, composition/conversations.py e fakes/testes diretamenteafetados: lookupCI/Root real antesadvisory, fresh3UUID4seausente, Tenant/relookup/errotransitório semadvisorysobTenant, reusolegadovivo semensureINSERTv5, earlyACKInboxantesparse, validar vínculoatual antesefeitos; queriescontact/conversation/events RCantesJWT eTenantlock/revalidaçãoidentidade apó espera. Preservar autorização e caminhoUS35. Nãoeditar novosretentor/models/migration/contrato nem executarchecks/DB/Git (FR315–319;SC184/185/186).
- [x] T345 [US36] Principal criar src/pousada/modules/conversations/infrastructure/persistence/contact_retention_models.py e contact_retention.py com14/4campos congelados/FKs/constraints/mapperreconstitute; ajustar content_retention_models.py paraXOR/FKs/UQs e content_retention.py leitores sóramovivo/get_hold; registrar migrations/env.py e fixtures tests/{conftest,integration/conftest}.py/test_migrations.py com resetguards somente*_test. Adaptercandidates/locks/snapshot/save/erase/receipts/counts e ContactReferenceAdmission consultaSQL scoped; semcompartilharSessionconcorrente (FR311–314/318/319;SC181/182/183/185).
- [x] T346 [US36] Principal implementar src/pousada/modules/conversations/application/use_cases/contact_retention.py com portas próprio/tenants/locks/reserva/captura/export/TenantRetentionFence/Clock, maximizar atividade cadastral/CI/Root/Events/Epoch.last_activity semdatas técnicas. Revalidar1CI/1Rootclosed/conteúdozero/epochcompleto/semcontextosexcluídos; locks antespending, prepare→fence→reanchor→DELETEevents/root/CI/contact→completeIDsNULL, semCOMMIT naaplicação; resultados sanitizados e rollbacktotal (FR311–314/319/320;SC181/182/183/185/186).
- [x] T347 [US36] Principal criar src/pousada/composition/contact_retention.py, src/pousada/modules/conversations/presentation/contact_retention_cli.py e shim src/pousada/contact_retention.py: TxRC porconversa, contagemapósCOMMIT, limit1..100/after_id, run--status readonly/run--once explícito/receipts porTenant+anchor; importsFKfriostipados e fechamento/falhas sanitizadas. SemnovoHTTP/scheduler/holdautoliberado/fornecedor. Nenhumretentor mutante emdev (FR319/320;SC185/186).
- [x] T348 [US36] Principal integrar portpúblico ContactReferenceAdmission em src/pousada/modules/reservations/application/use_cases/operation_intake.py e composition/manual_reservations.py apósreplayválido e antesenqueue/savedeCreate/UpdateRequest/Create/AmendBooking; negarUUID4retirado/escopoincompatível e legadosemfonteviva, preservarUUID4nuncaregistrado/asyncnormal/updatesimutáveis. Ajustarfakes explícitos e tests/unit/test_reservation_operations.py; nãoimportarinfraestrangeira emreservas (FR312/318/319;SC182/184/185).
- [x] T349 [US36] Principal criar tests/integration/test_contact_erasure.py,_replay.py,_migration.py e provasfocaisCLI/leitores: PG/HTTP/JWT/assinatura reais; 180diassemreinício/ausência3IDsphoneName/auditfactsiguais/refsopacas; incertezacontadores/jsonduplo/reservasporcontact/communication/operations/terms/auditstring/AgentTurn/holds/cardinalidade/futuro/exports/receiptsFileDispatch; oldInboxemmemóriaACK/newSID3UUID4/reusolegadovivo; antiRR/crossTenant/newrefsReservas; disputaInbox/hold/leitor/export/duasciclos/busy/deferred/falhaCOMMIT/contagempóscommit; backfillsemDML/6OIDs/corpos/roundtrip/downrefusal/NOWAIT/metadata. Atualizartestespreexistentes que pressupõem novoUUID5 para buscarfontepersistida semenfraquecer reusolegadovivo. Executarcríticos serializados antespushconjuntoT343–349; fakesexternos explicitados (FR311–320;SC181–186).

## Phase 111 — gate, docs e continuidade US36

- [x] T350 Executar gate complementar proporcional no fechamento, reutilizando críticos: regressões inbound/queries/control/replayUS32–35/support/export/reservas/migrations/arquitetura pertinentes, Ruff/formato/mypy/deps/dev0050head/check/APIfria/CLIstatusreadonly; registrar união distinta semskips em SDD/specs/017-data-lifecycle/verification.md. Semfullrepo repetitivo/testesmutantesdev (FR311–320;SC181–186).
- [x] T351 Atualizar README.md, docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE216 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/contact-erasure.md; distinguirfonteapagada/evidênciaopaca/ciclosZIP/provider/backup e IMP017parcial, semalegar anonimizaçãoglobal (FR313/314/320;SC181/183/186).
- [x] T352 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md e fontes, corrigir lacunas fora e repetir atélimpo; registrar sóapósavaliação e publicar/confirmarmain; checkboxnãobasta (FR311–320;SC181–186).
- [x] T353 Fechar sóUS36 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação; selecionar próximofuncional017elegível e continuar spec→plan→tasks→implement semparadapormarco; preservar fiscal/reserva/provedor/backup/018G1 pendentes (FR320;SC186).

Ordem341→342(freeze/publicação)→{343,344,345}→346→347→348→349→350→351→352→353.
No core, terceira frente independente éinbound/leitores; não expandir além3agentes. Root
éúnico dono doschecks/DB/Git. Apóscore, voltar2agentes. MVP éretirada real dos3cadastros
comrefsopacas e novoatendimento semhistória, não sóguardpreparatório ou apagartelefone.
Cobertura:311→343/345–347/349–351;312→343/345/346/348–351;313/314→342/343/345–347/349–351;
315/316/317→342–345/349–351;318→342–345/348–351;319→342–350;320→341–353.
SC181/182/183→343/345–351;SC184→342–345/348–351;SC185→343–350;SC186→341–353.


## Phase 112 — análise e core US37

Meta: nove novas origens de auditoria,42pares totais, com12meses calendário e fontes de
negócio preservadas. US1–36 fechadas; spec15bc88d/planoabfc171 confirmados. Não há nova
entidade, port ou schema a preparar. Contrato congela assinaturas antes das duas frentes.

- [x] T354 [US37] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md e contracts/conversation-audit-retention.md; mapear24novasobrigações/6princípios/7tarefas, conferir fonte independente de ledger jáaposentado e ausência de recursão, registrar sóapósavaliação em verification.md; corrigir lacunas fora da análise antescódigo (FR321–330;SC187–192).
- [x] T355 [P] [US37] AuxiliarExtraalto criar somente migrations/versions/0051_conversation_audit_ret.py, revision0051_conversation_audit_ret/down0050_contact_erasure. Implementar conversation_audit_is_target(TEXT,TEXT), conversation_audit_is_canonical(audit_events,TIMESTAMPTZ) e parent_ended específico se necessário para9pares R84; fontesEvent/Inboxretirado/Epoch/Hold/Policyatual, JSONoriginal semduplicatas e exceções22P02/22P05/22003, pai liberado semreset. Preservar trêsOIDs support_audit_is_target/is_canonical/grant_ended com backups support_audit_0050_*, dispatchsófamílianova/demais33delegados, semcondiçãolivekey na prova nemrecursão. Seisfunções0050/remap/negócio intactos; DDLRC/ACCESS EXCLUSIVENOWAIT antesDDL/DOWNrecusareceipt/hold/retiredkey antesDDL ecorposexatos. NenhumDDLtable/model/DMLnegócio/checks/DB/Git peloauxiliar (FR321–330;SC187–192).
- [x] T356 [P] [US37] Principal criar tests/integration/test_conversation_audit_retention.py sobrePG e produtoresreais de inbound assinado/control/holds/Policy, JWT seHTTP usado, transporteexternosintético identificado:9origens/12meses/fronteiras/estadoatualalterado/testemunhas/JSONoriginal/valoresincertos/opaqueUS36/pai eAuditHold/overdue/release semreset; falseproof/deferred/failedCOMMIT/duasciclos/retry/RR/crossTenant ePGerroinfra;3OIDs/backups/6funções0050intactas/backfillsembusinessDML/NOWAIT/DOWNrecusal. Atualizarsóexpectativas dehead em testes de migração anteriores quando necessário, semreduzir prova deOID/corpo/snapshot. Executarcríticos serializados antespush conjuntoT355–356, semretentor mutante emdev (FR321–330;SC187–192).

## Phase 113 — gate, docs e continuidade US37

- [x] T357 Executar gate proporcional complementar no fechamento, reutilizando críticos: famílias33anteriores deauditoria e US36/replay pertinentes/arquitetura; Ruff/formato/mypy/deps/dev0051head/check/APIfria/CLIstatusreadonly, união distinta em SDD/specs/017-data-lifecycle/verification.md. Semfullrepo repetido por tarefa/docs nemfornecedorreal (FR321–330;SC187–192).
- [x] T358 Atualizar README.md e docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE218 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/conversation-audit-retention.md; registrar42pares reconhecidos, fonte de negócio preservada, unknown eimpedimentos, prazo original/limites eIMP017parcial (FR321–330;SC187–192).
- [x] T359 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md, corrigir lacunas fora e repetir atélimpo, registrar depois epublicar/confirmarmain; checkboxnãoprovaaceite e nãoanexarfasevazia (FR321–330;SC187–192).
- [x] T360 Fechar sóUS37 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósaceite/convergência/publicação e continuar próximo funcional017elegível porSpecKit; preservar fiscal/reservas/provedor/backup/018G1 e não parar apenas pormarco (FR330;SC192).

Ordem354→{355SQL,356testes}(interfacescongeladas; publicaçãoúnica apóscríticos)→357→358→359→360.
Doisagentes, principalserializa todososchecks/DB/Git. MVP éretirada real das9origens, não
sóclassificação ouguard preparatório. Sem alterara0050 jápublicada para reaproveitar helper.
Cobertura321/323/324→355/356–358;322/325/326/328/329→355–358;327→355–358;
330→354–360. SC187/188/189/190/191→355–358;SC192→354–360. Todo requisito possui prova
funcional/operacional, sem elevar manutenção/devDDL ou transporte simulado a certificação.


## Phase 114 — análise e fundação US38

Meta: retirar cadastros elegíveis apósoriginais recebidos comprovadamente purgados;
semnovo prazo ouIO. Spec1f9c8f1/planoR85publicados. US1–37concluídas. Fundação purasem
alterarportativo; SQL eparticipantes congelados antescore coeso.

- [x] T361 [US38] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/purged-original-contact-erasure.md; conferir24novasobrigações/6princípios/9tarefas e10assinaturas/OIDs, protocoloEpochantesIntentNULL eproofsemrecursão; registrar sódepois em verification.md e corrigir lacunas foraantescódigo (FR331–340;SC193–198).
- [x] T362 [US38] Criar somente PurgedAttachmentOriginalReceipt em src/pousada/modules/knowledge/domain/attachment_original_retention.py frozen/kw_only/idUUID/tenantUUID/epochUUID/purged_atUTCfinito e reconstitute explícito semgerarID/data; nãoéagregadoprincipal/semcreate/lifecyclemap. Testar validação/restauração focal em tests/unit/test_attachment_original_retention.py. Congelar contrato SQL/unionport/mapper/locks em SDD/specs/017-data-lifecycle/contracts/purged-original-contact-erasure.md, semmudarportativo/DDL/runtime; publicarbase (FR334/337/340;SC195/196/198).

## Phase 115 — core vertical US38

T363–365 formam marco único crítico; não publicarSQL sozinho nemconsumidorsemport.

- [x] T363 [P] [US38] AuxiliarExtraalto criar só migrations/versions/0052_purged_original_erasure.py down0051_conversation_audit_ret. NullableRoot nos13campos com ck_attachment_original_retirements_erased; preservarFKviva3comDEFERRABLEINITIALLYDEFERRED/ONUPDATENOACTION/ONDELETERESTRICT e adicionar fk_attachment_original_retirements_epoch_scope(tenant,epoch)RESTRICT. DezpúblicosOIDs/backups poce_0051_* e helpers contact_original_* conformecontrato: terminalindependente deepoch/JSONoriginal/download/keys/ausências, auditassociated técnico/subjectfieldestrito, snapshotdatas≤assessment semalteraratividade, locksIntent/FileKeyNOWAIT, audit→Epoch→Keys/Holds→IntentNULL→raízes/complete, guardsirreversíveis/deferred/fatosimutáveis/contagens/epochopaco semrecursão. RC/todoslockstransitivosACCESS EXCLUSIVENOWAIT antesDDL/DOWNrecusaRootNULL antesDDL/restauraexatamenteFK/corpos. PreservarprotectEpoch ewrappersUS37, semeditar0050ou0051; semchecks/DB/Git (FR331–340;SC193–198).
- [x] T364 [P] [US38] Principal alterar src/pousada/modules/knowledge/domain/ports/attachment_original_retention.py.get para união viva|PurgedAttachmentOriginalReceipt|None; ajustar infrastructure/persistence/attachment_original_retention_models.py FKviva diferida+FKestável/check/Rootnullable e attachment_original_retention.py.get projection/to_domain sóvivo/save,deactivate,remove_metadata revalidamlinhaopaca semressurreição. application/use_cases/attachment_original_retention.py.Complete e composition/attachment_original_retention.py.ciclo fazem narrowing explícito e already_purged antesClock/IO/audit; candidates sópendentevivo, for_epoch/receipts scoped, counts totalincluiopacos. Atualizarfakes/consumidores afetados e unitáriosfocais semfakeUUID/novoIO. Nenhumimportinfraestrangeira naaplicação (FR334/337–340;SC195–198).
- [x] T365 [US38] Principal criar tests/integration/test_purged_original_contact_erasure.py (e arquivo _migration.py se necessário) comPG/HTTP/HMAC/FS reais eprodutoresUS33/36:1e váriosoriginais purged→3raízesapagadas sem180diasextras/13fatosimutáveisRootNULL/âncora/auditfacts12meses/dedupe; umpending/JSONduplicadoescapado/actor/epoch/filedivergente/purgefutura/holdincloverdue/release/reserva/Dispatchnegativos. Complete/ciclorereadopaco semIO/audit/Clock/save, stale save rejeitado, oldInboundACK/newSIDsemhistória, RR/crossTenant/reinserção/rootrestore/partialNULL/deferred/COMMIT/2ciclos/busy;10OIDs/corposexatos/FKtiming/maintenanceNOWAIT/recusaDOWNantesDDL. Atualizar sóheadexpectations antigos paraheadreal semreduzirprovas; executarcríticos serializados antespushcore conjuntoT363–365 (FR331–340;SC193–198).

## Phase 116 — gate, docs e continuidade US38

- [x] T366 Executar gate complementar proporcional uma vez em SDD/specs/017-data-lifecycle/verification.md: regressões pertinentes US33/36/37/replay/migrations/arquitetura, Ruff/formato/mypy src tests/deps/dev0052head/check/APIfria/CLIstatusreadonly; união distinta reutilizacríticos, semfullrepo repetitivo/docs rerun/retentor mutante emdev/fornecedorreal (FR331–340;SC193–198).
- [x] T367 Atualizar README.md, docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE220 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/purged-original-contact-erasure.md; registraroriginaisjálimpos/provasopacas/prazos/limites semanonimizaçãoglobal ouIMP017completo (FR331–340;SC193–198).
- [x] T368 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md e fontes atuais, corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois epublicar/confirmarmain (FR331–340;SC193–198).
- [x] T369 Fechar sóUS38 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação eprosseguirpróximofuncional017elegível SpecKit; preservar fiscal/reservas/Dispatch/provedor/backup/018G1, semparadaapenaspormarco (FR340;SC198).

Ordem361→362freeze→{363SQL,364participantes}→365críticos/publicação→366→367→368→369.
Doisagentes, principalúnicoDB/testes/checks/Git. MVP: trioapagadoreal apósoriginalpurged,
não sónullableRoot ouguard. Cobertura331/332/333→363/365–367;334→362–367;335/336→363/365–367;
337/338→362–367;339→363–367;340→361–369. SC193/194/195→363–367;196→362–367;
197→363–367;198→361–369. Semtarefas parafiscal/fornecedor/FE foraescopo.


## Phase 117: Convergence

- [x] T370 [US38] Alinhar FR337/SC196/US38AC5 e fronteiras de retomada em SDD/specs/017-data-lifecycle/spec.md, plan.md e contracts/purged-original-contact-erasure.md: distinguir releitura que observa confirmação (already_purged semIO) de operação física jáadmitida antes dela (conclusão idempotenteUS33), preservando ausência de restauração/novosefeitos e prova real anterior; registrar evidência em verification.md e repetirconverge semnova promessaforaescopo (FR337;SC196;planR85passo5 — partial,MEDIUM).


## Phase 118 — análise e core US39

Meta: auditoria deoriginalpurged com12meses UTC,43pares, antes/apósopacidadeUS38.
DependênciasUS1–38fechadas/specb5022b4/planoR86confirmados; nenhumport/agregado novo.

- [x] T371 [US39] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md e contracts/original-purge-audit-retention.md; conferir22novasobrigações/6princípios/7tarefas/3assinaturas eprovaindependentedeledger comassessmenthistóricoseparadodereadiness; registrar sóapósavaliação em verification.md, corrigirforaantescódigo (FR341–348;SC199–204).
- [x] T372 [P] [US39] AuxiliarExtraalto criar só migrations/versions/0053_original_purge_audit.py down0052_purged_original_erasure. Helpers original_purge_audit_is_canonical(audit_events,TIMESTAMPTZ)/parent_ended comterminal/MatchesEpoch/EpochComplete0052, provaRootviva ouContactErasurecompleta/oldIDsNULL/purged≤recorded≤erased; canonicalaceitaerasedposterioraoassessmenthistóricodoreceipt, readinessatualexigeerased≤assessment. JSONoriginal3stringsúnicas/dupdecoded/extras/actorNULL/UUID/tenant/occur==purged/duplicataorigem→unknown eexceçõesconversão22P02/22P05/22003 apenas;semAuditKeylivecondition/remaphelper/recursão. TrêsOIDswrappers/backups support_audit_0052_* exatos,42demaisdelegados;10públicos0052intactos. RC/todoslockstransitivosACCESS EXCLUSIVENOWAIT antesDDL/DOWNrecusaReceipt/Hold/retiredKey antesDDL/restauraexatoscorpos/OIDs. Semtabela/coluna/DMLnegócio/DB/checks/Git (FR341–348;SC199–204).
- [x] T373 [P] [US39] Principal criar tests/integration/test_original_purge_audit_retention.py comPG/HTTP/HMAC/localFS reais eprodutoresUS33/38, transporteexternosintético explícito:auditoriaretirada comRootviva/apóserasure/anteserasurequecontinuaelegível;12meses/fronteirasUTC/bissexto,oldSupportAuditReceipt deholdcriadovivo→liberado→erasure→removido semreinício;AuditHoldativo/reviewvencida/JSONoriginalduplicado/extras/duplicataorigem/actor/futuro/unknown e erroinfra; negócio/13camposoriginaissnapshotigual,proofapósretiredKey,2ciclos/falhaCOMMIT/rollback/contagem/RR/foreign;3OIDs/backups/10funções0052intactas/NOWAIT/DOWNrecusadoantesDDL. Isolartestemigration0051/0052emsuaprópriarevisão seheadnovoalteraobjetocomparado, mantendoheadrestore ecorpos/OIDs completos. Executarcríticosserializadosantespushconjunto372–373 (FR341–348;SC199–204).

## Phase 119 — gate, docs e continuidade US39

- [x] T374 Executar gatecomplementarproporcional uma vez em SDD/specs/017-data-lifecycle/verification.md, reutilizacríticos:42famíliasAudit/US38/replay/arquitetura pertinentes,Ruff/formato/mypy src tests/deps/dev0053head/check/APIfria/CLIaudithelp/statusreadonly;uniãodistinta,semfullrepo repetido/docsrerun/retentormutantedev/providerreal (FR341–348;SC199–204).
- [x] T375 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE222 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/original-purge-audit-retention.md; distinguir43pares/12meses/provahistóricavivaopaca/fontesnegóciopreservadas/unknown/limites/IMP017parcial (FR341–348;SC199–204).
- [x] T376 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais, corrigirfora/repetiratélimpo, semGit/história/escritasalémappendduranteassessment oufasevazia; registrar depois/publicar/confirmarmain (FR341–348;SC199–204).
- [x] T377 Fechar sóUS39 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação eprosseguirpróximo017funcionalelegível porSpecKit; preservar fiscal/reservas/Dispatchcadastro/provider/backup/018G1,semparadaapenaspormarco (FR348;SC204).

Ordem371→{372SQL,373testes}(freezeinterfaces/publicaçãocoesacriticos)→374→375→376→377.
Doisagentes,principalserializachecks/DB/Git. MVP=purgaAuditrealcomsujeitovivo/opaco/história
dereceipt,não sóclassificaçãopreparatória. Cobertura341/342/343/344→372/373–375;345/346/347
→372–375;348→371–377. SC199/200/201/202/203→372–375;204→371–377. Nãoalterarfontes0052.


## Phase 120 — análise e fundação US40

Meta:retirada30dias deDocuploadinteiro/1Readyv1/1KnowledgeFileexclusive,comSQLlógico e
purgaoriginal recuperável. DependênciasUS1–39fechadas/spec5784487/planoR87publicados.

- [x] T378 [US40] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/knowledge-original-retention.md; conferir30novasobrigações/6princípios/10tarefas,5OIDs,4persistidos/6projetados/Key5/Source4,portantesfence/receiptmarkvivo/deferred/CompleteTenantfirst; registrar depois em verification.md,corrigirforaatélimpoantescódigo (FR349–360;SC205–212).
- [x] T379 [US40] Criar src/pousada/modules/knowledge/domain/knowledge_original_retention.py com KnowledgeOriginalRetirement6campos(document_id/tenant_id/file_id/storage_key UUID,removed_atUTC,purged_atUTCnullable),create/reconstitute/completeidempotentesemgerarID/data,purged≥removed;Source4/Candidate2puros eerrors.py próprios. NovoportUNCONSUMED domain/ports/knowledge_original_retention.pyget/candidates/finish/counts; map tests/architecture/test_lifecycle.py e invariantesfocais em tests/unit/test_knowledge_original_retention.py. Congelar contracts/knowledge-original-retention.md,semalterarportativo/Snapshot/Receiptinvariant/DDL/runtime; publicarfundaçãoantesfrentes (FR354–356/359/360;SC208/211/212).

## Phase 121 — core vertical US40

T380–383 sãomarcoúnicocrítico; sópublicarjuntosapósprovas,basedomínio/portcongelada.

- [x] T380 [P] [US40] AuxiliarExtraalto criar somente migrations/versions/0054_knowledge_original_ret.py down0053_original_purge_audit:Original4/Keyknowledge_retirement_id/XOR≤1/FKsscopebidirecionais/CHECKreceiptupload/5OIDs+backups knowledge_original_0053_* exatos. Helpers source(uuid,uuid,timestamptz)retorno6/is_complete(uuid,uuid),triggersorigem/markKey/deferred/uploadReceipt/5TRUNCATEnomeados conformecontrato. StructuralintentproofassessmentNULL/Version.created≤File.created≤retired/hashigualsóSQL;uploadReceiptmarkprovaD/V/Jvivos→deletefontes→Filedeleted/deferredfinal;manual/anexoramosintactos/globalUPSERTantiRR/oldwriterdeny. ManutençãoRC/transitiveNOWAITantesDDL/DOWNpreflightqualquerOrigin/marker/removedUploadantesDDL/restaura5corpos/CHECKexatos. Semoutroarquivo/DB/checks/Git (FR349–360;SC205–212).
- [x] T381 [P] [US40] Principal integrar src/pousada/modules/knowledge/domain/retention.pyReceiptuploadremovedapenas1v1/Snapshot.original_source/statusbusy,domain/ports/retention.pylock_sourcesantesfence+remove(...,original=...),application/use_cases/retention.pyfactoryoriginal6/oldmanualpreservado. Models em infrastructure/persistence/retention_models.pyOrigin4 e attachment_original_retention_models.pyKey5/XOR/FKs/importcoldregistrado; adapters retention.pyR62snapshot/candidates/counts/source/preflightNOWAIT/recheck/pendingkeys/origin/receiptmarkvivo/deleteJ/P/R/I/chunks/V/D/Filedeleted. Criar infrastructure/persistence/knowledge_original_retention.py projeçãoget/candidates/counts/finishmetadata+purged,application/use_cases/knowledge_original_retention.pyClean/CompleteTenantfirst,composition/knowledge_original_retention.pycurtasTxRC/FSforaSQL/contagemCOMMIT,CLIemmodules/knowledge/presentation/knowledge_original_retention_cli.py e shimsrc/pousada/knowledge_original_retention.py. Atualizarcomposition/knowledge_retention_execution.py eCLIlogicaltextobusy/operaçãohonesta,migrations/env.py e tests/{conftest,integration/conftest}.pyresetnumúnicoTRUNCATEcomFiles/Key/Receipt/Hold/VersionKey/Origin,só*_test e5guardsnomeados. Ajustarfakes/consumidorespublicadosdocomportamentoafetado;nenhumfakeUUID/hash/título/clockimplícito/DBduranteFS (FR349–360;SC205–212).
- [x] T382 [P] [US40] TerceiroExtraalto independente alterar somente src/pousada/modules/knowledge/presentation/router.py metadataGETRCantesJWT e infrastructure/persistence/export_data.pyfiltroambosmarkers; manterFiles.get_contentpostIO/descritor/getpopulate/leaseadmissionjáexistentes,semredesenharclaims. Criar tests/integration/test_knowledge_original_retention_readers.py comJWT/PG/localFS reais paraGETmetadata/contentantes/depoislogicalretire/RR/postIO/exports/leases/crossTenant,semdeclaraçãofalsepurged. Nãoeditararquivosroot/SQL/nemrodarchecks/DB/Git (FR352/353/357–360;SC207/209/210/212).
- [x] T383 [US40] Principal criar tests/integration/test_knowledge_original_retention.py,_migration.py comprodutoresreaisupload/parser/extract/index/Chroma/retire/vectorcleanup→30dias→SQL→FS→metadata/purged;embedding/modelosexternossintéticosidentificados. Cobrirtitle/text/chunks/manifests/jobs/FileName/checksum/payload/stagingatribuívelausentesdosdestinos,recibosmínimos4/6;fronteira30dias/holdincloverdue/release/captura/lease/multi/shared/active/future/unsettled/unknown;FileClockposteriorVersion eHoldreceiptanteriorretirada. BusyNOWAITANTESfence/partialrollback/failedCOMMIT/2cycles/cancel/unlinkantesfinal/retry/contagem/oldwriters/RR/foreign/identityrestore;5OIDs/corpos/backups/FKscope/XOR/provasanexo/manualintactas/NOWAITmaintenance/DOWNrecusal/TRUNCATEguards/reset/coldFKsemHTTP. Atualizarcomparaçõesdemigrationsanterioresparaescoparprópriarevisãoerestaurarheadsemreduzirprovas; executarcríticosserializadosantespushcoeso380–383 (FR349–360;SC205–212).

## Phase 122 — gate, docs e continuidade US40

- [x] T384 Executar gateproporcional complementar uma vez em SDD/specs/017-data-lifecycle/verification.md,reutilizacríticos:US17/R62/knowledgewriters/readers/exports,US33/FileKey/43Auditpertinentes/arquitetura;Ruff/formato/mypy src tests/deps/dev0054head/check/APIfria/3CLIhelp/statusreadonly/coldmetadata,uniãodistinta. Semfullrepo pertarefa/docs/repetiçãosemrisco/retentormutantedev/providerreal (FR349–360;SC205–212).
- [x] T385 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE224 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/knowledge-original-retention.md; distinguirlogicalremoved/physicalpending/purged/30dias/fontes e mínimos/limites,semcertificarfornecedor/backup/fiscal/IMP017completo (FR349–360;SC205–212).
- [x] T386 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais,corrigirfora/repetiratélimpo,semGit/história/escritasalémappendnoassessment/fasevazia;registrardepois/publicar/confirmarmain (FR349–360;SC205–212).
- [x] T387 Fechar sóUS40 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação eprosseguirpróximofuncional017elegívelporSpecKit;preservarfiscal/reservas/Dispatch/provider/backup/FE/018G1,semparadaapenaspormarco (FR360;SC212).

Ordem378→379fundação/freeze→{380SQL,381root,382readersexports}→383críticos/pushúnico→384
→385→386→387. Terceirojustificadoporparticipantes/privacidadeemarquivosindependentes,
rootúnicoDB/testes/checks/Git. MVP=conteúdo+bytesreaisretirados, nãosóKeymarkeroucerca.
Cobertura349/350/351→380/381/383–385;352/353→380–385;354/355/356→379–385;
357/358→380–385;359→379–386;360→378–387. SC205/206→380/381/383–385;
207→380–385;208/211→379–385;209/210→380–385;212→378–387. Nenhumescopofiscalnovo.


## Phase 123 — análise e freeze US41

Meta: revisões READY consecutivas do mesmo original exclusivo,30dias doWholeCleanupJob.
Specd910b6d/planoa5d78ea confirmados;US1–40fechadas. Sem novoagregado/port/fundaçãoartificial.

- [x] T388 [US41] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md e contracts/knowledge-metadata-original-retention.md; conferir24obrigaçõesnovas/6princípios/8tarefas/3assinaturas/OIDs, SourceV1âncora/coortecompleta/Psucessorsemordinal/bijeçãoKeysantesmark/singulardelegado/maintenanceDOWNmultiantesDDL e isolamento0054; registrar sóapósassessment emverification.md e corrigir lacunas foraantescódigo (FR361–370;SC213–218).

## Phase 124 — core vertical US41

T389–391 formam um marco coeso; sópublicar após críticosSQL+consumidor, portasinalteradas.
MVP: fluxo real de revisão de metadados retira todas as versões e um único original.

- [x] T389 [P] [US41] AuxiliarExtraalto criar somente migrations/versions/0055_knowledge_metadata_ret.py down0054_knowledge_original_ret. Preservar3OIDs/assinaturas Source6/CompleteBool/ReceiptTrigger e backups knowledge_0054_* exatos conformecontrato; N1 delega0054 exato, N2..100 coorteconsecutiva1..N/mesmoFile/hash/sourceNULL/READY/parser/chunker/datasordered/V1≤File≤V2+. Provar draftsemP/supersededPpróprio+sucessorPexpected_current_version_id/revisão+finishedAt+targetedcleanup/archivedfinal+whole, semordinalsucessor. Receiptmarkvivo exige bijeçãoexataV↔Key6; CompleteausênciasdetodasKeys eFileStage0054, semrecursão/novosdados. MaintenanceRC/fulltransitiveNOWAIT antesDDL/DOWNrecusa removeduploadmulti antesDDL/restaura3corpos/OIDs;singularcompatívelpodevoltar0054. Nãoeditarrevisõesanteriores/model/port/consumidores/DB/checks/Git (FR361–370;SC213–218).
- [x] T390 [P] [US41] Principal ajustar somente src/pousada/modules/knowledge/domain/retention.pyReceipt/Snapshot upload1..N consecutivas1..N e infrastructure/persistence/retention.py.snapshot helperSourcecomv1âncora/todas versõesprovadas; preservar _writers_settled/genéricoR62/compartilhamento/locks/preFence/ordemSQL/factoryOriginal/physical. Atualizar tests/unit/test_knowledge_retention.py para novo conjunto válido/negativasgap/lateronly/multiincerto semafrouxarmanual. Estender tests/integration/knowledge_original_support.py com opt-in de revisões metadata/publicationOrder pelosprodutoresHTTP/worker/parser/Chroma reais, default1 inalteradoUS40 eClockV1<File≤V2; nenhum código novoemrouter/export/port/CLI/model/FS (FR361–369;SC213–217).
- [x] T391 [US41] Principal criar tests/integration/test_knowledge_metadata_original_retention.py e _migration.py seútil com reais upload→metadataREADYv2/v3→publish/substituteinclusiveordem1,3,2→wholecleanup→30dias→SQLtodos/1FSpurged, embeddings sintéticos explícitos. Provar coorte/recibosmínimos/datas/conjuntoexato e negativosmissingKey/extraKey/gap/differentFile/foreignshare/forgedsuperseded/missingPsuccessor/targetedcleanup/wholeAck/holdoverdue/lease/captura; Sourcehelperisolado para fatos nãofabricáveis porwritersnormais. Atomicidade/falhaCOMMIT/2ciclos/cancel/retry/contagem/oldwriters/RR/reader-export conformeimpacto. Testar3OIDs/backups/fontes/bytespreservados/NOWAIT/UP/DOWNsingular/DOWNmultipending+purgedantesDDL. Isolar tests/integration/test_knowledge_original_retention_migration.py caso de recusa0054 na própria revisão e restaurarhead comcorpos/OIDs, semreduzirprovas. ExecutarcríticosserializadosantespushcoesoT389–391 (FR361–370;SC213–218).

## Phase 125 — gate, docs e continuidade US41

- [x] T392 Executar gatecomplementarproporcional uma vez em SDD/specs/017-data-lifecycle/verification.md, reutilizacríticossemrecontagem:US40single/US17manual/R62/readers/exports/guards e arquitetura pertinentes, semrepetirfullrepooufamíliasinalteradas;Ruff/formato/mypy src tests/deps/dev0055head/check/APIfria/3CLIhelp/statusreadonly. Nãoexecutarretentormutanteemdev/providerreal/deploy; corrigirfalhas e reexecutarapenasimpactados (FR361–370;SC213–218).
- [x] T393 Atualizar README.md, docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE226 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/knowledge-metadata-original-retention.md comcoorteconsecutiva/mesmoFile/provas/30dias/1expurgo/minimos/limites; nãoalegarqualquermultifile/anonimizaçãoglobal/provedor/backup/fiscal/IMP017completo (FR361–370;SC213–218).
- [x] T394 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasduranteassessment oufasevazia; registrar depois/publicar/confirmarmain (FR361–370;SC213–218).
- [x] T395 Fechar sóUS41 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md após gate/convergência/publicação eprosseguirpróximofuncional017elegível porSpecKit; preservar fiscal/reservas/Dispatch/provider/backup/FE/018G1,semparadaapenaspormarco (FR370;SC218).

Ordem388análise/freeze→{389SQL,390domínio/fixture}→391críticos/pushcoeso→392→393→394→395.
Doisagentes; rootúnico testes/DB/checks/Git. SQL dependecontrato eanálisepublicados; root não
ativa consumidor sozinho emmain. FonteSource/Complete3OIDs mantémcoortesingleinalterada.
Cobertura361/362/363→389–393;364→389–393;365/366→389–393;367/368→390–393;
369→389–394;370→388–395. SC213/214/215→389–393;216/217→389–394;218→388–395.


## Phase 126 — análise e freeze US42

Meta: todos os originais exclusivos do Doc, mesmos30dias; lógica integral/física individual.
Spec85b818a/planoR89c9e7a1d confirmados; US1–41concluídas. Port/domain/model/consumidores
mudam juntos, semfundaçãoartificial que deixe interfaces quebradas emmain.

- [x] T396 [US42] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md e contracts/knowledge-multi-original-retention.md; conferir24novasobrigações/6princípios/9tarefas/3OIDs, Sourceall-or-none/markersduranteinserts/Intentbijeçãoantesmark/Completeuniversalirmãspending-purged/PKfile/DOWNpréDDL/cursorvarreduraDocFile/portsFileexato; registrar sódepois emverification.md e corrigirlacunas foraantescódigo (FR371–380;SC219–224).

## Phase 127 — core vertical US42

T397–400 constituem marco coeso; root único testes/migrations/DB/Git. Terceira frente
física justificada por arquivos e responsabilidade independentes de SQL e lógica.

- [x] T397 [P] [US42] AuxiliarExtraalto criar somente migrations/versions/0056_knowledge_multi_original.py down0055_knowledge_metadata_ret conformecontratoR89: Original4PKfile/removerUQfile redundante/índicesDocFile/FKsintactas/semDML. TrêsOIDs/backups knowledge_0055_* exatos; Source6porFile/primeiraVâncora sóseALLgroupsprovados/contíguos/clock/hashpredicado/Pchain0055/R62/markersativosouprópriopending. ReceiptwhileD/V/Jlive exigeTODOSIntents/Keymarkers eVersionKeysbijeção; Completeuniversal semirmãinválida eausênciasdetodasKeys, pendenteFiledeleted oupurgedFileausente. Singledelegação0055, demaisguards/43Auditexatos. MaintenanceRC/fulltransitiveNOWAIT antesDDL/DOWNrecusa>1OriginalDocinclusivepurged antesDDL/restauraPK/UQ/indexes/corpos/OIDs semDML. Nenhumoutroarquivo/checks/DB/Git/agente (FR371–380;SC219–224).
- [x] T398 [P] [US42] Principal alterar src/pousada/modules/knowledge/domain/retention.pySnapshot.original_sources tuple4ordenada/única/escopada e domain/knowledge_original_retention.pyCandidate3; ports/retention.py.remove(...,originals=()) e ports/knowledge_original_retention.py.get(t,doc,file,...)/candidates cursorDocFile. Model infrastructure/persistence/retention_models.pyPKfile/índices, lógico retention.pySnapshotcollectallSourceRows+FileSet/âncoras/todasprovasR62, validaçãoexataOriginalTuple/factoryapplication/use_cases/retention.py/preFenceNOWAIT/allIntents→mark→delete→allFilesdeletedatômico. Preservarmanual/semaliasesduplicados. Estender tests/integration/knowledge_original_support.py opt-innew_upload_versions/default(1,),files tupleFileRecord/file_contentsMapping, defaultsUS40/41inalterados; atualizartestes/fakesafetados pelosports/ORMPK. Semalterararquivosfrentefísica/SQL (FR371–379;SC219–223).
- [x] T399 [P] [US42] TerceiroExtraalto alterar SOMENTE src/pousada/modules/knowledge/infrastructure/persistence/knowledge_original_retention.py,get/finish exatos t/doc/file/RETURNINGfile; application/use_cases/knowledge_original_retention.pyCompleteFileobrigatório/Tenantfirst; composition/knowledge_original_retention.pyCandidate3/cursorpair/FSforaTx/contagemcommit/logIDsopacos eUser+Channelparentcoldregistration; presentation/knowledge_original_retention_cli.py--after-file-idexigeDocantesSettings/JSONamboscursors. Cursorúltimotentado/EOFresetsweep mantémfalhaspendentes e nãopula irmãsnãotentadas/semstarvation, contagensporFile. Criar tests/integration/test_knowledge_multi_original_retention_cycle.py usandofiles/file_contentsfactualfixture congelada ehelpersremove_uploaded/purge_uploaded: lote1/cortemidDoc/falhaFile1→File2→EOF→novasweepFile1, cancel/finalcommit/2cycles/exactFile/alreadypurgedsemIO/Clockconformeimpacto. Nenhumcheck/teste/DB/Git/outroarquivo/agente (FR376–380;SC222–224).
- [x] T400 [US42] Principal criar tests/integration/test_knowledge_multi_original_retention.py e _migration.py (auxiliarSQL podeescreversomente_migrationapósSQLcongelado) comHTTPmultiupload+metadata/READY/Pchain/ChromaWholecleanup→30dias→SQLtodo+FSporFile reais/embeddingssintéticos. Provarall-or-noneSource/Intents/Keys, clockspergrupo, hold/lease/captura/File2shared/unknown/futuro/arquivoausentesemprova, falhaCOMMITlógico/físico/rollback/2cycles/cancel/replay/oldwriters/RR/metadados/export/PK/FKs/3OIDs/backups/NOWAIT/DOWNsinglecompatUS40/41/DOWNmultirecusaantesDDL/reset/coldFK. AdaptartestesantigosdeModel.getparaPKfile e noDDL0054/0055 para própria revisão comheadrestore eprovasmantidas; nãoenfraquecerasserts. Integrar trêsfrentes,executarcríticosserializadosantespushúnicoT397–400 (FR371–380;SC219–224).

## Phase 128 — gate, docs e continuidade US42

- [x] T401 Executar gatecomplementarproporcional uma vez em SDD/specs/017-data-lifecycle/verification.md, reutilizacríticossemrecontagem: US40/41single/metadata/R62/manual/File/readers/exports/anexo/arquitetura pertinentes, Ruff/formato/mypy src tests/deps/dev0056head/check/APIfria/3CLIhelp/statusreadonly/coldFKgraph. Semfullrepo/docsrerun/providerreal/deploy/retentormutanteemdev; corrigirfalhas e reexecutarsóimpactados (FR371–380;SC219–224).
- [x] T402 Atualizar README.md, docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE228 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/knowledge-multi-original-retention.md; explicarPKfile/SourceSet/IntentSet/30dias/SQLintegral/FSindividual/cursorseekvsconfirmação/novassweeps/limites/provasmínimas semPII/provider/backup/fiscal/IMP017completo (FR371–380;SC219–224).
- [x] T403 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicar/confirmarmain (FR371–380;SC219–224).
- [x] T404 Fechar sóUS42 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md após gate/convergência/publicação eprosseguirpróximofuncional017elegível porSpecKit; preservarfiscal/reservas/Dispatch/provider/backup/FE/018G1,semparadaapenaspormarco (FR380;SC224).

Ordem396análise/freeze→{397SQL,398rootlógico,399físico}→400integração/críticos/pushcoeso
→401→402→403→404. Nenhumauxiliar testa/DB/Git; compartilhar sócontrato efixture mínima.
MVP=Docnovosuploads+metadata realmente retirado/todosoriginais recuperáveis, não sóPK.
Cobertura371/372/373→397/398/400–402;374→397/398/400–402;375→397/398/400–402;
376/377→399–402;378/379→397–403;380→396–404. SC219/220/221→397/398/400–402;
222→399–402;223→397–403;224→396–404. Gateanterior nãoéaceiteUS42.


## Phase 129 — análise e fundação US43

Meta: retirar conteúdo real de um encaminhamento manual resolvido e sua notificação
interna lida até o fechamento, no prazo180dias daConversation. Spec0b8ab8f/planoR90
7d72467 confirmados; US1–42 fechadas. MVP é limpeza real conjunta com irreversibilidade.

- [x] T405 [US43] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md e contracts/manual-handoff-content-retention.md; conferir24novasobrigações/10tarefas/seisprincípios/3OIDs/5guards/Receipt5+Key4/Source3, branchesdireto/assumed, Sourcepure/fullscope, pending/deferred/∀Eventsemomissão/oldRR/futuro/DOWNantesDDL; registrar sóapósassessment emverification.md e corrigirlacunas foraantescódigo (FR381–390;SC225–230).
- [x] T406 [US43] Criar src/pousada/modules/conversations/domain/handoff_retention.py com HandoffContentRetirement5UUID(tenant_id,epoch_id,handoff_id,notification_id,event_id), create/reconstitute explícitos/mesmasinvariantes/semnovosID/datas, HandoffContentSource3UUID puro h/n/e validado; novoport não consumido domain/ports/handoff_retention.py.sources(t,c,epoch)->tuple[Source,...]/save(Receipt)->None, reusar ConversationContentInvalid. Mapear aggregate em tests/architecture/test_lifecycle.py e verificar invariantes/restauração em tests/unit/test_handoff_retention.py. Congelar contrato sem model/DDL/consumidor; publicar fundação verificada antes core (FR384/388/389/390;SC227–230).

## Phase 130 — core vertical US43

T407–410 são marco coeso, só publicar juntos após críticos. Dois agentes root+SQL;
root serializa checks/DB/Git. Não publicar consumidor sem migration e provas críticas.

- [x] T407 [P] [US43] AuxiliarExtraalto criar SOMENTE migrations/versions/0057_handoff_content_ret.py down0056_knowledge_multi_original conformecontratoR90: Receipt5 PKhandoff/UQnotif/event/epoch/FKEpoch(t,id)+Event(t,id)RESTRICT; Key4 PK(kind,id), FKtenant, kindhandoff/notification, retiredfalse→trueirreversível/backfillsóIDs existentes/UPSERTRETURNINGantiRR. TrêsOIDs/backupsconversation_content_0056_* exatos; Source3fullscope/manualAuditrawJSON/clocks/diretoouassumed/semAgentTurnFKououtboxincerto, helpernãorecursivo; Protected sótrêstermos eCompletelegacyAND∀Event<=EpochrevcomReceiptterminalsemvacuidadedoomitido. PendingReceipt/keys→M/I→N/H/reason→Epoch/deferred; congelarEvent eâncorasassumed/closeindependentedeReceiptvisível. Guardssource/keys/receipt5TRUNCATE/RCfullNOWAITantesDDL/DOWNReceiptouretiredKeyantesDDL, demais0050/0052/43Auditintactos. Semarquivoextra/check/DB/Git/subagentes (FR381–390;SC225–230).
- [x] T408 [P] [US43] Principal criar src/pousada/modules/conversations/infrastructure/persistence/handoff_retention{,_models}.py com Receipt5 eKey4/constraints exatos/mapperviareconstitute/Source3 dePendingEpoch/saveidempotente; integrar portobrigatório e factorycase em application/use_cases/content_retention.py apósEpochpending. Alterar infrastructure/persistence/content_retention.py para DELETE N→H→UPDATE sóEvent.reasonNULL porReceipt daqueleEpoch comRETURNINGexato apósremoçãolegadaM/I, rollbackemdiferença. Composition/conversation_content_retention.py injetaadapter/registraModelcold; migrations/env.py e tests/{conftest,integration/conftest}.py registram modelos/5guards eTRUNCATEconjunto somente*_test. Atualizar fakes/consumidores construtor, semSnapshot/CLI/estado duplicado. Estender opt-in content_scope em tests/integration/test_conversation_content_retention.py com produtores reais Handoff/read/optionalassume antesclose/ACKpiloto cancelado edefaultsinalterados (FR381–385/387–390;SC225–230).
- [x] T409 [US43] Principal alterar SOMENTE src/pousada/modules/conversations/presentation/query_router.py dependenciesREADCOMMITTED antesJWT emGETnotifications ePOSTread, preservando DTO/no-store/status/recipient/Tenantlock eoutrasrotas. Criar tests/integration/test_handoff_retention_readers.py com JWT/PG/HTTP reais para leitura e readapósespera/retirada/RR/crossTenant/crossRecipient, snapshotantigonãorestaura fonte econtratosvivos mantidos; semHTTP/autoridadenovos (FR386/388/390;SC228–230).
- [x] T410 [US43] Principal criar tests/integration/test_manual_handoff_content_retention.py e _migration.py (SQLauxiliar podeescrever somente_migration depoisSQLcongelado): fluxo real inbound/note/manualdirigido/read/[assume]/close/pilotcancelled→180dias→Epoch+N/H/Eventreason retirados, técnicos/Audit/cadastro preservados. Cobrirboundary/holdoverdue/release/capture/export/reserva/AgentTurnFKforaRoot/outbox/auto/multi/extraFonte/missing/readlate/unknown, COMMITreal/cancel/twoCycles/oldRR/falsificaçãoIDclock/omissãoReceipt/fontesparciais/âncorasfuture/5guards/reset/coldFK/3OIDs/backups/backfill/NOWAIT/UPDOWN/recusaantesDDL. Isolar testes antigos na própria revisão e restaurarhead semenfraquecerprovas quando necessário; integrar todosconsumidores eexecutar críticos serializados antespushcoeso407–410 (FR381–390;SC225–230).

## Phase 131 — gate, documentos e continuidade US43

- [x] T411 Executar gatecomplementarproporcional único em SDD/specs/017-data-lifecycle/verification.md reutilizacríticos: conteúdo32/33/35/cadastro36/38/notification/reserva/0050/0052/arquitetura pertinentes; Ruff/formato/mypy src tests/deps/dev0057head/check/APIfria/CLIhelp+statusreadonly/coldFK. Semfullrepo/docsrerun/providerreal/deploy/retentormutanteemdev; corrigirfalhas e repetir sóimpactados (FR381–390;SC225–230).
- [x] T412 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE230 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-content-retention.md comlimites Receipt5+Key4/180dias/SQLtodoouum/Eventtécnico/reader/antiRR/provasreais; preservar017parcial/D04/fiscal/reservas específicas/backup/FE/018G1, nãoanonimizaçãocadastral ouaceiteexternopresumido (FR381–390;SC225–230).
- [x] T413 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicar/confirmarmain (FR381–390;SC225–230).
- [x] T414 Fechar sóUS43 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md após gate/convergência/publicação eprosseguir próximo funcional017elegível porSpecKit; preservar D04/fiscal/reserva/backup/FE/018G1, semparadaapenaspormarco (FR390;SC230).

Ordem405análise→406fundação/freeze/push→{407SQL,408root;409rootapós408}→410críticos/pushcoeso
→411→412→413→414. SQL e runtime têm arquivos independentes, nenhuma sobreposição; auxiliar
nãoexecuta checks/DB/Git. Branch realmain/contexto017. MVP=retirar cópias realmente, não só
registrarReceipt ouKey. Sem terceiro agente; nenhum efeito externo/produção autorizado.
Cobertura381/382/383→407–412;384→406–412;385→407–412;386→409–412;
387/388/389→406–413;390→405–414. SC225/226→407–412;227→406–412;
228/229→406–413;230→405–414. Gate110US42 nãoéaceiteUS43.


## Phase 132 — análise e freeze US44

Meta: retirada das três raízes após R5manualterminal sem nova espera180dias, preservando
provas mínimas opacas. Specb47ba12/planoR918596fee confirmados, US1–43fechadas. Não criar
fundaçãoartificial: Domain/port/cases/CLI continuam e uma referência privada muda noModel.

- [x] T415 [US44] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md e contracts/manual-handoff-contact-erasure.md; conferir24novasobrigações/oito tarefas/seisprincípios/6OIDs/2helpers/umfield/contadoresintactos, liveaudit/rawJSON/opaqueindependenteRoot/ordemremap/mixedwitness→final/semciclo/legacy0050/52/57, registrar sódepois emverification.md e corrigirlacunas fora antescódigo (FR391–400;SC231–236).

## Phase 133 — core vertical US44

T416–418 são marco coeso, sópublicar após críticos. Doisagentes root+SQL; rootúnico
checks/testes/DB/migrations/Git. MVP: trêsraízes realmente retiradas/R5 válido, não sómarker.

- [x] T416 [P] [US44] AuxiliarExtraalto criar SOMENTE migrations/versions/0058_handoff_contact_erasure.py down0057_handoff_content_ret conformeR91: Event.conversation_idnullable/handoff_retirement_epoch_idUUIDnullable, fk_conversation_events_handoff_retirement_epoch(t,marker)->Epoch(t,id)RESTRICT, uq_conversation_events_handoff_epoch_control_version(t,marker,rev), ck_conversation_events_subject XORlive/opaco eopaco sóhandoff/assumed/closed reasonNULL, semDML. Preservar6OIDs/assinaturas ebackupsexatoscontact_handoff_0057_*; snapshotmuda sóallowlistHandoffterminal/R5/Epochcomplete e AuditField sómanualRaw2stringschavesúnicas/ator/time/rev/target. Helpersopaque_witnesses(R5,Epoch,oldConv?)->TABLEevent_id eevent_can_reanchor(Event,Event)->bool puros, mixed sóparentpending efinalNULL+markers2/3/keysretired/HNabsentes, semRoot/audit/papel atual/recursão. DoisEventguards permitem sóRCmoveexato e bloqueiamINSERTopaque/drift/DELETE/reassign; Terminallive delegaexato0057. Remove preserva0050/52ordemaudit/outbox/epoch/keys/holds/originais→witnesses→deleteoutrosE/3raízes→complete3IDsNULL; contadores/ledgers/43Audits/CompleteEpoch/CompletedSourcesintactos. MúltiplosEpochs completos aceitos; maintenanceRC/fullNOWAITantesDDL/DOWNqualquerMarkerouconvNULLantesDDL/restauratudoexato. Nenhumoutroarquivo/check/DB/Git/agente (FR391–400;SC231–236).
- [x] T417 [P] [US44] Principal alterar src/pousada/modules/conversations/infrastructure/persistence/models.py SOMENTEConversationEventModel.convUUIDoptional+markerprivateUUIDoptional/constraintsR91, semfields extras. mappers.py.conversation_event_from_model rejeitaRootNULL oumarkerNN viaConversationInvalid semfakeUUID/Clock; to_modellive mantémmarkerNULL. export_data.py.Event.where adicionaconvISNOTNULL antesProjection e nãoserializamarker. PreservarDomain/DTO/port/cases/CLI/autorização/BCs, fonte/metadata/runtimereset0057 semnovosguards; garantirFKcold semHTTP/registrarparent existente sóse faltar. Preparar testes focais em tests/integration/test_manual_handoff_contact_erasure.py para mapper/export/comprovantesVivosOpacos, semativarconsumidorisolado emmain (FR393/394/398–400;SC233/235/236).
- [x] T418 [US44] Principal criar tests/integration/test_manual_handoff_contact_erasure.py e _migration.py (SQLauxiliar podeescrever só_migration apósSQLcongelado) com fixtureopt-inManualHandoffScenario direto/assumed→prepareUS43→erasecadastral real eclock180semnovaespera. Provar3raízes/payloads/oldIDs ausentes,Receipt5/Key4/Erasure14/6counts/EpochComplete eexactmarkers2/3/Eventfacts/auditrawbytes semPIInova; liveauditunknown/duplicata/auto/holdincloverdue/release/reserva/capture/export/dispatch/partial/omissão/foreign/markerextra/oldRR/cancel/failedCOMMIT/twoCycles/NOWAIT/late/newActivity/replayauthold/newSIDnewUUIDs. Cobrir6OIDs/backups/FK/XOR/UPDOWNlive/recusahistóriaantesDDL/opaqueTerminalsemauditcurrent/cold/export/mapper. Adaptar test_manual_handoff_content_retention.py caso queexigiaproteção apósredaction para provarqueUS43sozinho nãoretiracadastro/erasureéoperaçãoexplícita eunknownaindaprotege; exceçãoUS44documentada, semenfraquecerhistória0057/guardsprevious. Comparaçõesdemigrationsanteriores isolamownrevision/restauramhead quando necessário. Integrar e executar críticosserializados antespushcoeso416–418 (FR391–400;SC231–236).

## Phase 134 — gate, documentos e continuidade US44

- [x] T419 Executar gatecomplementarproporcional único em SDD/specs/017-data-lifecycle/verification.md,reusarcríticos:US36/38/43/contactcallback/readers/export/conversationcontrol/reservas/arquitetura afetados; Ruff/formato/mypy src tests/deps/dev0058head/check/APIfria/CLIhelp+statusreadonly/coldFK. Semfullrepo/docsrerun/providerreal/deploy/retentormutanteemdev; corrigir e repetir sóimpactados (FR391–400;SC231–236).
- [x] T420 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE232 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-contact-erasure.md com3raízesretiradas/testemunhosopacosmínimos/mesmo180dias/múltiplosEpochs/replay/exports/limites/provasreais; conservarfiscal/reservas específicas/D04/backup/FE/018G1/IMP017parcial e identidadesglobais equipe (FR391–400;SC231–236).
- [x] T421 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicar/confirmarmain (FR391–400;SC231–236).
- [x] T422 Fechar sóUS44 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md após gate/convergência/publicação e prosseguir próximofuncional017elegível porSpecKit; preservarD04/fiscal/reserva/backup/FE/018G1, semparadaapenaspormarco (FR400;SC236).

Ordem415análise/freeze→{416SQL,417rootmodel/mapper/export}→418críticos/pushcoeso→419→420→421→422.
Duasfrentes independentes emarquivos distintos, SQLauxiliar nãocheca/testa/DB/Git. Dados e
mudançasativas não vão sozinhos a main; corecompleto apósprovas. Gate85US43 nãoéaceiteUS44.
Cobertura391/392/394/395/396/397/398→416/418–420;393/399→416–420;400→415–422.
SC231/232/234→416/418–420;233/235→416–420;236→415–422. Nenhumnovo prazo/efeitoexterno.


## Phase 135 — análise e freeze US45

Meta: retirar auditorias comprovadas sem quebrar a prova cadastral/holds históricos.
Spec8f6f318/planoR9261f0884 confirmados, US1–44fechadas. MVP éremoção real pelo executor
existente após12meses, não sóadicionarparnaallowlist. Doisagentes/rootúnicoDB/checks/Git.

- [x] T423 [US45] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md e contracts/manual-handoff-audit-retention.md:24novasobrigações/oito tarefas/seisprincípios/3OIDs/1helper/nenhumfield, delegação43, livecanonicalparaheldimediato/parentfalseatéCERcomplete, opaqueoldassessmentcanonical/parenttimeatual/semkeylive/otherAudits, JSONoriginal/ambiguous/DOWNconservador; registrar sódepois emverification.md e corrigirfora antescódigo (FR401–410;SC237–242).

## Phase 136 — core vertical US45

T424–426 são um marco; nenhum novo model/domain/port/case/CLI. SQL e testes têm arquivos
independentes. Auxiliar implementa só0059; pode escrever sómigrationtestapóscongelarSQL.

- [x] T424 [P] [US45] AuxiliarExtraalto criar SOMENTE migrations/versions/0059_handoff_audit_retention.py down0058_handoff_contact_erasure conformeR92: preservar3OIDs conversation_audit_is_target(text,text)IMMUTABLE/is_canonical(audit_events,timestamptz)STABLE/parent_ended(audit_events,timestamptz)STABLE, backupsconversation_audit_0058_is_target/_is_canonical/_parent_ended exatos. Novohelper conversation_handoff_audit_proof(audit_events,timestamptz)->TABLE(canonicalBOOLEAN,parent_endedBOOLEAN)STABLEpuro;0rowsalheio/assumedclosedlegacy,1falsefalsemanualouCERunknown; delegate43literal semfallbackmanual. LiveEventrev2/actorTargetNN/modes/time/Rootcreated/MemberUser/raw2strings(uniqueDecodedKeys), holdimediatosemReceiptHNclose,parentfalse. OpaqueCERcomplete/3sourceIDsNULL/R5/Epoch/R91witnessownAuditEventraw2manualou1assumedclosed, ownoccurred<=assessment; canonicalnãocortaCERclockporoldassessment eParentEndedexigeerased<=assessment; semkeylive/otherAudits/currentrole/recursão. AmbiguousRootCER/duplicatefactrejeitados, exceçõessó22P02/22P05/22003. UP/DOWNRCfull0058supersetNOWAITantesDDL, semtableDDL/DML; DOWNanyReceipt/Hold/retiredAuditKeyantesDDL, restaura3corpos/OIDs/remove4objetospróprios. Semoutrosarquivos/checks/testes/DB/Git/subagentes (FR401–409;SC237–241).
- [x] T425 [P] [US45] Principal criar tests/integration/test_manual_handoff_audit_retention.py com ManualHandoffScenario/content_scope/prepare+eraseUS44 ecase/cycleaudit reais. Estender somente opt-in ManualHandoffScenario.close(defaultTrue) nafixture tests/integration/test_conversation_content_retention.py para provarholdapósprodutorantesclose/read; defaultslegadosinalterados. Doisfluxos/hand+assumed+closed→12meses/limite/leap/mesmoprazo, snapshotsbusiness/R5/Epoch/CER/Event/holds/Receipt5/Key2 intactos; manualliveholdimediato e≥deadlinepreservadoatéCERcomplete, release/oldrecordedreconstituiapósopaque/overdueprotects, outrasAuditjáretiradassemvacuidadedaprova/currentactorsdisabled. RawJSONduplicateescaped/nãostring/extra/factmismatch/auto/ambiguoussubject/foreign/oldRR/retiredUUIDrestorenowtenant, COMMITfailure/cancel/twocycles/NOWAIT/rollbacktodos. Reusarhelpers/produtores existentes semfakepipeline/novaspolíticas ou alteraçõesruntimegratuitas (FR401–408;SC237–241).
- [x] T426 [US45] Principal criar/integrar tests/integration/test_manual_handoff_audit_retention_migration.py (auxiliar podeescrever sóeste apósSQLfreeze):3OIDs/backups/fullpubliccatalogherdado/zeroaltertable/UPDOWNfontevivaeopacasemhistóriadeauditoria/RCfullNOWAIT2sentidosantesDDL/DOWNReceiptouHoldouretiredKeyantesDDL/guardsintactos. Isolar testes antigosafetados em tests/integration/test_conversation_audit_retention.py e test_original_purge_audit_retention.py naownrevision efinallyhead sósenecessário, semweakening; raizintegraSQL/testeseexecutacríticosserializados antespushcoeso424–426 (FR401–410;SC237–242).

## Phase 137 — gate, documentos e continuidade US45

- [x] T427 Executar gatecomplementarproporcional único em SDD/specs/017-data-lifecycle/verification.md reutilizandocríticos: origensUS37/39/outros43delegados/cadastroUS44/conteúdo/readers/holds/arquitetura relevantes, Ruff/formato/mypy src tests/deps/dev0059head/check/APIfria/CLIaudithelp+statusreadonly/coldregistration; semfullrepo/docsrerun/providerreal/deploy/retentormutanteemdev. Corrigirfalhas e repetir sóimpactados (FR401–410;SC237–242).
- [x] T428 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE234 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-audit-retention.md com44pares/12meses/manualvivoaindaprotegido/oldrecorded/minimos/otherAuditabsence/DOWNconservador/provasreais. PreservarD04/fiscal/reservasespecíficas/backup/FE/018G1/IMP017parcial e nãoalegarconvergidoantesT429 (FR401–410;SC237–242).
- [x] T429 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicar/confirmarmain (FR401–410;SC237–242).
- [x] T430 Fechar sóUS45 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e prosseguir próximofuncional017elegívelporSpecKit; preservardecisõesessenciais/dependências/IMP018G1, semparadaapenaspormarco (FR410;SC242).

Ordem423análise→{424SQL,425roottests}→426críticos/pushcoeso→427→428→429→430.
MVP: Auditmanual eassumed/closedopacos realmente retirados, fatosoperacionais intactos.
Doisagentes semoverlap, principalúnicochecks/DB/Git. Gate93US44 nãoéaceiteUS45.
Cobertura401/402/403/404/405→424–428;406/407/408→424–428;409→424/426–429;410→423–430.
SC237/238/239/240/241→424–428;242→423–430. Nenhum terceiro necessário.


## Phase 138: Convergence

F1 CRITICAL partial deFR386/ConstitutionIV. T430fecho depende desta correção e de nova
convergênciaT429; executarT431 antesfecho, semrenumerar tarefas/históricos anteriores.

- [x] T431 CRITICAL Corrigir revalidação de autoridade atual em src/pousada/modules/conversations/application/use_cases/queries.py: list_notifications e mark_notification_read usam _locked_reader_member existente para Tenant/currentJWTclaims auth_version/status/window/Member/recipient, semAPI/DTO/Domain/autoridadenovos. Em tests/integration/test_handoff_retention_readers.py provarJWT real auth_versionrevogada/expiraçãoapósesperaTenant emGET/POST, estadoNreadAtimutávelnanegação eREADCOMMITTEDantesJWT; adaptarlistconcurrency para escritorTenantprimeiro semdeadlock, preservandoregressõesrecipient/crossTenant/read-after-retire. Principal serializa testes/DB/Git, auxiliaresóqueries.py; publicar sóapóscríticosdepermissão e registrarimpacto/gatereutilizado em SDD/specs/017-data-lifecycle/verification.md, depois repetirT429antesT430 per FR-386/Constitution IV (partial).


## Phase 139 — análise e freeze US46

Meta: cópias elegíveis daúnicaNdirigida lidaapósclose, semreiniciar180dias. Spec4f42ea2/
planoR9395e0474 confirmados; US1–45fechadas eFR386/T431resolvida. NenhumDomain/model/
port/case/CLI/runtimePython novo; coreSQL/testes emduasfrentes epublicaçãoapóscríticos.

- [x] T432 [US46] Executar speckit-analyze read-only de SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md e contracts/manual-handoff-late-read-retention.md:24novasobrigações/oito tarefas/seisprincípios/umOID/needleexato/zero fields, assessmentfinito/pendingrecordedfixo/lastbusinessclockinalterado/R5terminalsemNread/US44-45/guards/DOWNconservador; registrar sódepois emverification.md e corrigirfora antescódigo (FR411–420;SC243–248).

## Phase 140 — core vertical US46

T433–435 constituemmarcocoheso, nenhumconsumidorisolado. Doisagentesroot+SQL, rootúnico
checks/testes/migrations/DB/Git. Mínimos/Clock/Source3existentes bastam; nenhumterceiro.

- [x] T433 [P] [US46] AuxiliarExtraalto criar SOMENTE migrations/versions/0060_handoff_late_notification.py down0059_handoff_audit_retention conformeR93: preservarOID/assinatura handoff_content_live_source(uuid,uuid,timestamptz)STABLE/TABLE3(handoff_id,notification_id,event_id), copiaexatapg_get_functiondefpara backuphandoff_content_0059_live_source. Alterarsóroot.closed_at→assessment no único needle `AND isfinite(n.read_at) AND n.read_at BETWEEN n.created_at AND root.closed_at`, todooutrocorpopúblicointacto. NenhumtableDDL/DML/outroOID/helper/counter; SourcependingassessmentrecordedAt herdado/guardsliteral/R5terminalsemNclock. MaintenanceRC/full0059supersetAEXNOWAITantesDDL, DOWNanyR5ouretiredHNkeyantesDDL/restaurarcorpoOID/dropúnicobackup/semhistóriaperdida. Nãoeditaroutrosarquivos/checks/testes/DB/Git/subagente (FR411–416/418–419;SC243–245/247–248).
- [x] T434 [P] [US46] Principal criar tests/integration/test_manual_handoff_late_read_retention.py com ManualHandoffScenario(read_timing='after') direto/assumed/Clock/produtores reais: before180not_due→boundaryallM/I/H/N/reasonremoved+R5/Key4/Epoch→US44erase→US45ownAudit12mo/terminal/witness/clocksintactos. Unreaddepois180protege; loginJWTfresh/recipientPOSTreal marcaapósclose/180 e próximaavaliação removeimediatamente, semperíodoextra. Provarreadfuturo/updateddivergente/holdoverdue-release/reserva/capture/export/extraN/unknown/COMMIT-cancel/twocycles/oldRRconformeimpacto ereuseguardslegados; mesmosR5semcopyreadAt/mapa/novosdados. RevalidaçãoJWT/tenant/recipientT431preservada semqueries.py novo (FR411–418;SC243–247).
- [x] T435 [US46] Principal criar/integrar tests/integration/test_manual_handoff_late_read_retention_migration.py (auxiliar podeescrever sóeste apósSQLfreeze): old0059lateSourceempty/protected vsnewTABLE3/clocksiguais,1OID/backup/fullpubliccatalog/relations/triggers/zeroALTERTABLE/UPDOWNlive/fullbodyrestore/RCfullNOWAIT2sentidos eDOWNR5ouretiredKeyantesDDL. Remover sóparamread-after-close e seuIDdonegativohead em tests/integration/test_manual_handoff_content_retention.py, manterunread/broadcast/allasserções; negativoantigoficacomprovadonaown0059domigrationtest. Isolar testes anterioresafetadosnaownrevision/finallyhead sósenecessário, nãoenfraquecerprovas. Integrar e rodarcríticosserializados antespushcoeso433–435 (FR411–420;SC243–248).

## Phase 141 — gate, documentos e continuidade US46

- [x] T436 Executar gatecomplementarproporcional único em SDD/specs/017-data-lifecycle/verification.md, reusarcríticos: US43/44/45/readerJWT/arquitetura afetados, Ruff/formato/mypy src tests/deps/dev0060head/check/APIfria/CLIconteúdo-cadastro-audithelp/statusreadonly/coldFK. Semfullrepo/docsrerun/providerreal/deploy/retentormutanteemdev; corrigirfalhas e repetir sóimpactados (FR411–420;SC243–248).
- [x] T437 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE236 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-late-read-retention.md: readqualificaprova nãoatividade/TTL, primeirosreadapós180semreset,1OID/mínimos/US44-45/clock/DOWNconservador/provasreais. PreservarD04/fiscal/reservas/backup/FE/018G1/IMP017parcial, nãoalegarconvergeantesT438 (FR411–420;SC243–248).
- [x] T438 Executar speckit-converge read/append-only sobre SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicar/confirmarmain (FR411–420;SC243–248).
- [x] T439 Fechar sóUS46 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e prosseguirpróximofuncional017elegível porSpecKit; preservardecisõesessenciais/dependências/IMP018G1, semparadaapenaspormarco (FR420;SC248).

Ordem432análise→{433SQL,434roottests}→435integração/críticos/pushcoeso→436→437→438→439.
MVP: H/N/reason/conteúdo elegíveis realmente retirados apesarreadapósclose, com180dias
de negócio original, não sónewSource. Duasfrentes semoverlap, rootúnicoDB/checks/Git.
Gate88US45 nãoéaceiteUS46. Cobertura411/412/413/414/415/416→433–437;417→434–436;
418/419→433–438;420→432–439. SC243/244/245/247→433–437;246→434–436;248→432–439.


## Phase 142 — análise e freeze US47

Spec625ebe7/BASE237 eplanob2d78e3/R94 confirmados; 1040obrigações,24novas. Nenhum
0061 antesanálise; releaseexigeassume eHresolveRelease, autoriaClosedindependente.

- [x] T440 [US47] Executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md e contracts/manual-handoff-release-retention.md:24novasobrigações/oito tarefas/seisprincípios/5OIDs/helpertyped/CHECKonly/4witness-count5/R93clock/legacy3-4delegados/Sourceguards/terminalsemRoot-irmãs/DOWNpreciso/guardRRantesClose. Corrigirfora antescódigo e registrar depoisemverification.md (FR421–430;SC249–254).

## Phase 143 — core vertical US47

- [x] T441 [P] [US47] AuxiliarExtraalto criar SOMENTE migrations/versions/0061_handoff_release_retention.py down0060 conformeR94/contrato:cincoOIDs preservados/backups handoff_release_0060_*/helper handoff_release_chain_is_canonical(4conversation_events,timestamptz)IMMUTABLE/Source5,terminalvivoeopaco,witness4typedsource_row,guardHreasonpendingdelta3eReleased4porH2A3antesClose/Closed5porH2A3R4independenteR5visibility,audithelperreleased. Branches3/4exatos/clockR93/Sourceguardsliteral, semnovosdados/DML; únicoCHECKsubjectaddreleasedopaco. MaintenanceRC/full0060AEXNOWAITantesDDL eDOWNR5epochNOTIN3/4ouausente/opaqueReleased/retiredkeysemprova, preservandolegados3/4. Nenhumoutroarquivo/check/test/DB/Git/subagente (FR421–429;SC249–253).
- [x] T442 [P] [US47] Principal ajustar somenteCHECKsubjectreleasedopaco em src/pousada/modules/conversations/infrastructure/persistence/models.py e criar tests/integration/test_manual_handoff_release_retention.py comprodutoresreais assume/release/close/readearlylate/atoresdistintos, before180→remove→US44fourwitnesses/count5→US45ownAudit12mo/irmãlegitimamenteretirada. Usarfixtureabertaoptin em tests/integration/test_conversation_content_retention.py sóseprecisar, semmudar defaults; negativoscronologia/atores/modes/extraEvent/unread/extraN/automatic/hold/reserva/capture/export, failedCOMMIT/cancel/cycles/oldRRanchor/HNrestore/crosstenant (FR421–428;SC249–253).
- [x] T443 [US47] Principal integrar tests/integration/test_manual_handoff_release_retention_migration.py (auxiliar podeescrever sóeste apósSQLfreeze):5publicOIDs/backupsexatos/fullcatalog/onlyCHECKdelta/zeroDML/old0060v5protectedvsnewSource3/normalUPDOWNliveelegacy3-4opacos/RCNOWAIT2sentidos/preDDL/DOWNhistory5preservada. Isolaroldtestsnaownrevision/finallyheadsóseafetados, manterasserts. Rodarcríticosserializados antespushcoeso441–443, sempublicarexclusãonãovalidada (FR421–430;SC249–254).

## Phase 144 — gate, documentos e continuidade US47

- [x] T444 Executar gatecomplementarproporcional único e registrar em SDD/specs/017-data-lifecycle/verification.md; reusarcríticos/guardssemimpacto. CompatibilidadeUS43–46/readers/JWT/cadastro/audit/arquiteturaafetados,Ruff/formato/mypy src tests/deps/dev0061head/check/API3x200/3CLIhelpstatusreadonly/coldFK. Semfullrepo/docsrerun/retentormutanteemdev/deploy/providerreal; corrigirsóimpactados (FR421–430;SC249–254).
- [x] T445 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE238 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-release-retention.md:fluxoreal5/HresolvedRelease/4witnesscount5/mesmosprazos/mínimos/guards/DOWNpreciso/provasreais/limitesD04fiscalreservaBackupFE018G1/017parcial. NãoanteciparconvergeT446 (FR421–430;SC249–254).
- [x] T446 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais, corrigirfora/repetiratélimpo; semGit/história/escritasnoassessment/fasevazia. Registrar depois/publicar/confirmarmain (FR421–430;SC249–254).
- [x] T447 Fechar sóUS47 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md após gate/convergência/publicação e prosseguirpróximofuncional017elegívelporSpecKit, preservandodecisõesessenciais/dependências/IMP018G1, semparadapormarco (FR430;SC254).

Ordem440→{441SQL,442modeltests}→443integração/críticos/pushcoeso→444gate→445docs→446converge→447fecho/continuidade.
MVPfluxoreal5retiraallconteúdo epermitecadastro/audit, nãosópredicateSQL. Root+umauxiliar
arquivosindependentes, principalúnicoDB/test/check/Git. Gate41US46nãoéaceiteUS47.
Cobertura421–426→441–445;427→441–444;428→441–444/446;429→440–446;430→440–447.
SC249–253→441–445;SC254→440–447. Nenhumfoundationalnovo artificial; domínios/ports puros.


## Phase 145 — análise e freeze US48

- [x] T448 [US48] Executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/manual-handoff-other-assumer-retention.md:18novasobrigações/oito tarefas/seisprincípios/4OIDs/zeroDDLtable-dados/helpernovo/folhasexatas/delegaçãosemciclo/targetoriginal/read/currentauth/minimos/DOWNscopeNN/guardsRR. Corrigirfora antescódigo e registrar depois emverification.md (FR431–438;SC255–258).

## Phase 146 — core vertical US48

- [x] T449 [P] [US48] AuxiliarExtraalto criar SOMENTE migrations/versions/0062_handoff_other_assumer.py down0061 conformecontratoR95: preservar4OIDs/backups handoff_assumer_0061_*, Source4folha0060Root.assignee=A3.actor/A3.actorNN, helper5sóigualdade→actorNN, terminallive4folha0057actorNN, opaque4folha0058actorNN/scope4; othersdelegambackup0061/semciclo. H.target=H.assigned=N.recipient/readR93 eoutrasprovasliterais, guard/CHECK/audit/wrappersinalterados, zeroTableDDL-DML/campos/helpersnovos. RCfull0061NOWAITantesDDL/DOWNR5ownEpoch H2targetNN=A3actorNN scopedliveouownmarker/exatamenteumfactcada(v3semA3), unknown/ambiguous/keyorphanrecusa; preservaroldv3/4/5sameassumeropaque. Nenhumoutroarquivo/check/test/DB/Git/subagente (FR431–438;SC255–258).
- [x] T450 [P] [US48] Principal criar tests/integration/test_manual_handoff_other_assumer_retention.py comfixtureabertaH2/readunread/assumeFalse/closeFalse, segundomembroATTENDANTB real; assumeB→C4 ouReleaseA→C5/readAearlylate. Before180→removeall→CER3/4witnesscount4/5→ownAudit12mo; JWTBnegaNoriginal/Areadapós180semreset, currentactor/tenant/rolehistórico. Guards/extraN/hold/reserva/capture/export/unknown/partial/failedCOMMIT/cancel/cycles/oldRRconformeimpacto, reusarlegadosinalterados. Semappruntime/model/domain/port/case/CLI oufixturedefaultsnovos (FR431–437;SC255–257).
- [x] T451 [US48] Principal integrar tests/integration/test_manual_handoff_other_assumer_retention_migration.py (auxiliar podeescrever sóeste apósSQLfreeze):4publicOIDs/backups exact/fullcatalog/zeroTableDDL-DML/old0061v4-v5protectedvsnewSource3/normalUPDOWNlive+oldv3/4/5sameassumeropaque, DOWNnewv4-v5pósR5liveeopaqueantesDDL/RCfullNOWAIT2sentidos/finallyhead. Isolaroldtestownrevision sóseafetado semenfraquecerasserts; críticosserializados antespushcoeso449–451 (FR431–438;SC255–258).

## Phase 147 — gate, documentos e continuidade US48

- [x] T452 Executar gatecomplementarproporcional único e registrar em SDD/specs/017-data-lifecycle/verification.md; compatibilidadeUS43–47/readers/arquiteturaafetados/Ruff/formato/mypy src tests/deps/dev0062check/API3x200/3CLIhelpstatusreadonly/coldFK. Reusarcríticos/guardssemimpacto, semfullreporotina/docsrerun/retentormutanteemdev/deploy/provider (FR431–438;SC255–258).
- [x] T453 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE240 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-other-assumer-retention.md comresultado/provas/limites/4OIDs/zeroDDLdados/3-4witnesscount4-5/notificaçãooriginal/mesmosprazos/DOWNdetectável. SemanteciparconvergeT454ouconcluirIMP017/018G1/fornecedor/backup/fiscal/reservaespecífica (FR431–438;SC255–258).
- [x] T454 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicar/confirmarmain (FR431–438;SC255–258).
- [x] T455 Fechar sóUS48 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e prosseguirpróximo017funcionalelegívelporSpecKit, respeitandodecisõesessenciais/dependências/IMP018G1 e continuidadeautorizada (FR438;SC258).

Ordem448→{449SQL,450roottests}→451integração/críticos/pushcoeso→452gate→453docs→454converge→455fecho/continuidade.
MVPdoisfluxosreaiscomassumerB/NoriginalA→retiradacontent/cadastro/audit. Duasfrentes
independentes/default2agentes, rootúnicoDB/test/check/Git. Gate58nãoéaceiteUS48.
FR431–436→449–453;437→449–452/454;438→448–455;SC255–257→449–453;258→448–455.
Semfundaçãoartificial/novainterface. Speca3ba3c6/plan3aa5f23confirmados antes destaetapa.


## Phase 148 — análise e freeze US49

- [x] T456 [US49] Executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/manual-handoff-broadcast-retention.md:18novasobrigações/oito tarefas/seisprincípios/6OIDs/0dados-helpernovo/3flows/Nsingleoriginal/targetNULL/dirigidosdelegados/typedrows/semciclo/auditfactindependenteNmutable/oldReceiptHeld/ParentEndedfalse/DOWNduasorigens. Corrigirfora antescódigo e registrar depois emverification.md (FR439–446;SC259–262).

## Phase 149 — core vertical US49

- [x] T457 [P] [US49] AuxiliarExtraalto criar SOMENTE migrations/versions/0063_handoff_broadcast_retention.py down0062 conformecontratoR96:6OIDs/backups handoff_bcast_0062_*/Source3flowsfolhas0057/58/60-R94/95/NsingleprópriadesdeHcreated/readR93/targetNULL/terminal-witness2-3-4/count3-4-5/typedrow/helperexistingremovesótargetNN. AuditCER/live-opaqraw1ifHtargetNULL/raw2dirigido/decodedunique/ownMemberUser/time/duplicatechecks, livefactsemH/N/read/closed/R5paraoldHold/Receipt, ParentEndedfalseatéCER. Dirigidosbackup0062/semciclo/guardsliteral e0TableDDL-DML/campos/helpersnovos. RCfull0062NOWAITantesDDL/DOWNR5ownEpochH2targetNULLouunknown+keyorphan eReceiptAudit(t,id)→Auditvivomanual→H2broadcastRootnormalizedsemCAST/currentcanonicalN, holdFKcobrehistória; preservarR5dirigidosv3-4-5otherassumer. Nenhumoutroarquivo/check/test/DB/Git/subagente (FR439–446;SC259–262).
- [x] T458 [P] [US49] Principal criar tests/integration/test_manual_handoff_broadcast_retention.py comManualScenario(directed=False)/produtoresreais3flows/readearlylate/180before-boundary→allcontent→CER2-3-4witnesscount3-4-5→ownAudit12mo, assumerBsemrenotificar/readoriginalJWT/extraN-future-createdlate/holds/reserva/capture/export/unknown/atomic/failedCOMMIT/cancel/cycles/oldRR/foreignscopeconformeimpacto. RealoldAuditHoldRootopen/unread/semR5→addmembro+inboundrenotificaNextra→canonical/Receipt/holdcontinua válido/retirecontent-CERprotege/Auditparentfalse; casoseparadoreleasedoldhold→read/close/content/CER/auditmantémrecorded. RawJSON1dupe/escaped/null/number/extra rejeitados. Remover somenteparambroadcastúnico/ID do negativohead em tests/integration/test_manual_handoff_content_retention.py, manterunread/asserções; oldnegativeficaown0062. Nenhumfixturedefault/runtime/model/domain/port/case/CLIchange (FR439–445;SC259–262).
- [x] T459 [US49] Principal integrar tests/integration/test_manual_handoff_broadcast_retention_migration.py (auxiliar podeescrever sóeste apósSQLfreeze):6OIDs/backups exact/fullcatalog/fullschema/zeroTableDDL-DML/old0062broadcastprotectedvsnewSource3/RCfullNOWAIT2sentidos/UPDOWNlive eoldR5dirigidosv3-4-5(otherassumer)opacos; DOWNbroadcastR5live-opaq eReceiptAuditopenantesR5/apósNextraantesDDL/finallyhead. Isolaroldtestownrevision sóseafetado semenfraquecerasserts; críticosserializados antespushcoeso457–459 (FR439–446;SC259–262).

## Phase 150 — gate, documentos e continuidade US49

- [x] T460 Executar gatecomplementarproporcional único e registrar em SDD/specs/017-data-lifecycle/verification.md; compatibilidadeUS43–48/readers/auditolds/arquiteturareuso/Ruff/formato/mypy src tests/deps/dev0063check/API3x200/3CLIreadonly/coldFK. Reusarcríticos/guardssemimpacto, semfullrepo/docsrerun/retentormutanteemdev/deploy/provider (FR439–446;SC259–262).
- [x] T461 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE242 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-broadcast-retention.md comresultados/provas/limites/6OIDs/0dados-helpernovo/uniqueNreal/3flows/mínimos/prazos/AuditvivoindependenteN/ParentEnded/DOWNdualhistory. NãoanteciparconvergeT462ouconcluirIMP017/018G1/fornecedor/backup/fiscal/reservaespecífica (FR439–446;SC259–262).
- [x] T462 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicar/confirmarmain (FR439–446;SC259–262).
- [x] T463 Fechar sóUS49 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e prosseguirpróximo017funcionalelegívelporSpecKit, preservandodecisõesessenciais/dependências/IMP018G1/continuidadeautorizada (FR446;SC262).

Ordem456→{457SQL,458roottests}→459integração/críticos/pushcoeso→460gate→461docs→462converge→463fecho/continuidade.
MVP3flowsreaissemalvo/únicaN/read→content/CER/audit+oldAuditHoldantesR5quecontinua válido
apósNextra semliberarpurge. Root+umauxiliarporfrente/rootúnicoDB/test/check/Git.
FR439–443→457–461;444→457–460;445→457–460/462;446→456–463;SC259–261→457–461;
262→456–463. Gate43US48nãoéaceiteUS49. Semfundaçãoartificial ouinterface/fieldnovo.
Spec09a8e30/plan85e874fconfirmados, refinamentonegativobroadcastantesanálise/código.


## Phase 151 — análise e freeze US50

- [x] T464 [US50] Executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/manual-handoff-unread-retention.md:18novasobrigações/oito tarefas/seisprincípios/Source1OID/READdelegate/UNREADrealstrict/targetmatchraw1-2/180business/0dados-helper-runtimechanges/DOWNanyR5/evidenceindistinguível/3adaptaçõesprecisas. Corrigirfora antescódigo e registrar depois emverification.md (FR447–454;SC263–266).

## Phase 152 — core vertical US50

- [x] T465 [P] [US50] AuxiliarExtraalto criar SOMENTE migrations/versions/0064_handoff_unread_notification.py down0063 conformecontratoR97:1OID handoff_content_live_source(uuid,uuid,timestamptz)STABLE/TABLE3/backupexato handoff_content_0063_live_source. READRETURNQUERYbackup/IF FOUND RETURN; UNREADbodycomum0063statusunread/readNULL/updatedCreated/createdfinite<=assessment/3flows/targetassignednullsafe/NrecipientmatchifTargetNN/raw1-2decodedunique/otherguardsexatos/R5pendingrecordedfixo. ZeroTableDDL-DML/campos/helpersnovos/outrosOIDs/runtime/markread. RCfull0063NOWAITbeforeDDL/DOWNanyR5ouretiredHNkeyantesDDL porsemreadhistory/restaurarcorpoOID/dropúnicobackup. Nenhumoutroarquivo/check/test/DB/Git/subagente (FR447–454;SC263–266).
- [x] T466 [P] [US50] Principal criar tests/integration/test_manual_handoff_unread_retention.py com6variantes3flowsdirigidos/broadcastUNREADoriginais/180boundary→allcontentsemreadwrite→CER→ownAudit12mo/minimosclockintactos; updatedincerto/extraN/holds/reserva/capture/export/unknown/failedCOMMIT/cancel/cycles/oldRR/foreignconformeimpacto. RealJWTUnreadPOSTTenantwait→retirecommit→404; oldAuditHoldopen→release→closeSEMread→contentCERauditmantémrecorded. AdaptarSOMENTE3regressões conformecontrato: tests/integration/test_manual_handoff_content_retention.py unreadnegativoupdatedDivergent comasserçõesintactas; test_manual_handoff_late_read_retention.py helperFirstReadLate usaSource3purepréreademvezretireProtected, mantémPOST/replay/clock/retire/404; test_manual_handoff_other_assumer_retention.py GET[]/POST404/NreadNULL/rowsintactas+SourcepureanteshelperAread, semsuporUnreadprotegidaapós180. Semfixturedefaults/runtime/model/domain/port/case/CLIchange (FR447–453;SC263–266).
- [x] T467 [US50] Principal integrar tests/integration/test_manual_handoff_unread_retention_migration.py (auxiliar podeescrever sóeste apósSQLfreeze):1publicOID/backup exact/fullcatalog/fullschema/zeroTableDDL-DML/old0063UnreadprotectedvsnewSource3/clocksiguais/READlegacypreservado/RCfullNOWAIT2sentidos/preDDL/UPDOWNlive eDOWNanyR5Unreadlive-opaq eREADlegadopréUP+retiredKeyrefusadossemperderhistória/finallyhead. Isolarhistóricosownrevision sóseafetados semenfraquecerasserts; críticosserializados antespushcoeso465–467 (FR447–454;SC263–266).

## Phase 153 — gate, documentos e continuidade US50

- [x] T468 Executar gatecomplementarproporcional único e registrar em SDD/specs/017-data-lifecycle/verification.md; READcompatibilidadeUS43–49/3adaptações/JWT/arquiteturareuso/Ruff/formato/mypy src tests/deps/dev0064check/API3x200/3CLIreadonly/coldFK. Reusarcríticos/guardssemimpacto, semfullrepo/docsrerun/retentormutanteemdev/deploy/provider (FR447–454;SC263–266).
- [x] T469 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE244 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-unread-retention.md comresultado/provas/limites/Source1OID/READdelegate/unreadsemfalseread/mesmos180dias/minimos/CERaudit/DOWNconservador/históriatestsadaptada. NãoanteciparconvergeT470ouconcluirIMP017/018G1/provider/backup/fiscal/reservaespecífica (FR447–454;SC263–266).
- [x] T470 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicar/confirmarmain (FR447–454;SC263–266).
- [x] T471 Fechar sóUS50 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e prosseguirpróximo017funcionalelegívelporSpecKit, preservandodecisõesessenciais/dependências/IMP018G1/continuidadeautorizada (FR454;SC266).

Ordem464→{465SQL,466roottests}→467integração/críticos/pushcoeso→468gate→469docs→470converge→471fecho/continuidade.
MVP6variantesoriginaisUNREADterm180semmarkread→content/CER/audit, atualAuth/oldproofs/
minimosinalterados. Root+umauxiliarporfrente/rootúnicoDB/test/check/Git. Gate58US49nãoé
aceiteUS50. FR447–450/452→465–469;451→466–468;453→465–468/470;454→464–471;
SC263–265→465–469;266→464–471. Spec447e49a/plan5b810b6confirmados, nenhum0064 nestaetapa.


## Phase 154 — análise e freeze US51

- [x] T472 [US51] Executar speckit-analyze readonly em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/manual-handoff-notification-sets.md:24novasobrigações/oito tarefas/seisprincípios/8OIDs/2helpers/PKnotification/Source2..100RootOUH/READUNREADmistos/completudeantesanykeysSQL/semciclo/uniqueFacts/outboxNth/DOWNoldUQs/singularcompatível. Corrigirfora antescódigo e registrar depois emverification.md (FR455–464;SC267–272).

## Phase 155 — core vertical US51

- [x] T473 [P] [US51] AuxiliarExtraalto criar SOMENTE migrations/versions/0065_handoff_notification_sets.py down0064 conformecontratoR98.8OIDs/backups handoff_set_0064_*/2helperstipadoscoverage-absence/SourcegrupotodoRootOUH2..100originais3flowsREADUNREADmistos/legacydelegate. R5BEFOREprovaNEW+grupo/AFTERkeysapósexactcoverage; Identityguardfalse→trueexigecoverageinclusiveSQLdireto, singleUPDATE N+1/semkeypartial; terminal-witnessgrupoausente/semciclo. Protectedoutboxanysibling, CERUPDATEdedup(event,epoch), AuditdedupEventIDantescountOVERmantémambiguidadefatosdistintos/oldrecorded. PKnotification/drop3UQ/add3indexes/5fieldsFKs-guardsintactos/RCfullNOWAIT/DOWNpreDDLanyoldglobalUQdup-unknown elegacy0064singlesREADUNREADlive-opaqpermitidos. ZeroDML/backfill/stamp/dadosnovos/guardbypass. Nenhumoutroarquivo/check/test/DB/Git/children (FR455–464;SC267–272).
- [x] T474 [P] [US51] Principal atualizar src/pousada/modules/conversations/infrastructure/persistence/{handoff_retention_models,handoff_retention,content_retention}.py:PKnotification/3indexes/sourceordered0..100uniqueNsameH-E/saveglobalNidentity/removeallNRETURNINGexactset→H1→redactEvent1. AdicionarfixtureManualHandoffScenariooptin explícito em tests/integration/test_conversation_content_retention.py para segundoATTENDANT anteshandoff/produtorreal, defaultsinalterados. Criar tests/integration/test_manual_handoff_notification_sets.py:3flows/mistos→180allcopies→R5perN/keysN+1→CERwitnessúnicos/count3-4-5→ownAudit12mo, READ/UNREADhomogêneos e100/101boundaryfocal; partialR5/prematurekeyUPDATE/delete/failedCOMMIT/cancel/cycles/contentCER/extraRoot-onlyN/outboxNth/unknownupdated/hold/oldRRrestore/JWTwaitTenant404/recipientauthority semfalseread. SemDomain/port/case/DTO/CLI/Querychange (FR455–463;SC267–272).
- [x] T475 [US51] Principal integrar tests/integration/test_manual_handoff_notification_sets_migration.py (auxiliar podeescrever sóeste pósSQLfreeze):8OIDs/backups/2helpers/fullcatalog/schemaexpected/zeroDML/old0064pluralprotected→newSource/singlespreservados/RCNOWAIT2sentidos/preDDL/UPDOWNlive/DOWNpluralR5live-opaqrefuse/oldREADUNREADsinglehistóricoDOWNcompatível/finallyhead. Críticosserializados antespushcoeso473–475; nãoenfraquecerhistóricos oudefaults (FR455–464;SC267–272).

## Phase 156 — gate, documentos e continuidade US51

- [x] T476 Executar gatecomplementarproporcionalúnico e registrar em SDD/specs/017-data-lifecycle/verification.md: singularesUS43–50/oldAuditReceipt/8JWTreaders/arquitetura por3runtimechanges/Ruff/formato/mypy src tests/deps/dev0065normalUPcheck/API3x200/3CLIreadonly/coldFK. Reusarcríticos/guardssemimpacto, semfullrepo/docsrerun/retentormutanteemdev/deploy/provider (FR455–464;SC267–272).
- [x] T477 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE246 eSDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-notification-sets.md comresultado/provas/limites/8OIDs/2helpers/5fieldsPKnotification/grupointegral/uniqueFacts/DOWNpreDDLsinglescompatíveis. NãoanteciparconvergeT478ouconcluirIMP017/018G1/provider/backup/fiscal/reservaespecífica (FR455–464;SC267–272).
- [x] T478 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicarconfirmarmain (FR455–464;SC267–272).
- [x] T479 Fechar sóUS51 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e prosseguirpróximo017funcionalelegívelporSpecKit preservandodecisõesessenciais/dependências/IMP018G1/continuidadeautorizada (FR464;SC272).

Ordem472→{473SQL,474rootruntime-tests}→475integração/críticos/pushcoeso→476gate→477docs→478converge→479fecho/continuidade.
MVP3flowsreais/grupooriginalmisto→contentCERauditcomfatosúnicos/mesmosprazos; partialkeys
nãoencolheuniverso. Root+umauxiliar/rootúnicoDB/test/check/Git. FR455–459→473–477;
460–461→473–477;462→474–476;463→473–476;464→472–479;SC267–270→473–477/271→474–476/
272→472–479. Gate62US50nãoéaceiteUS51. Spec43480fd/plan51e6e8aconfirmados/sem0065.


## Phase 157 — análise e freeze US52

- [x] T480 [US52] Executar speckit-analyze readonly em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/manual-handoff-late-notification-sets.md:18novasobrigações/oito tarefas/seisprincípios/Source1OID/0novosdadoshelperRuntime/M-I-Kprovenance/processed=Ncreated/janelaHresolved/queuedpréH/2..100wholegroup/atleast1original/semciclo/DOWNplural-singlecompat e1adaptaçãonegativohead explícita. Corrigirfora antescódigo e registrar depois emverification.md (FR465–472;SC273–276).

## Phase 158 — core vertical US52

- [x] T481 [P] [US52] AuxiliarExtraalto criar SOMENTE migrations/versions/0066_handoff_late_notification_sets.py revisionID0066_handoff_late_notice_sets down0065 conformecontratoR99:Source1OID/STABLE/TABLE3/backup exato handoff_content_0065_live_source/RETURNQUERYdelegateIF FOUNDRETURN/derivedbody0065newpredicateNoriginalOUlate(H.created,H.resolved]+EXISTSM-I-Kpróprios/canonicalInbox/processed=Ncreated/received<=Hlatest/Keysactive; at least1original/cohort2..100RootOUH/READUNREADmistos/3flows/allotherpredicatesliteral. RCfull0065NOWAIT/zeroDMLtableDDL/helperdadosRuntime/DOWNanypluralH-E-Epoch-unknown-orphanretiredantesDDL/singles0065READUNREADotherassumerliveopaqcompat/corpoOIDrestauraDROP1backup. Nenhumoutroarquivo/check/test/DB/Git/children (FR465–472;SC273–276).
- [x] T482 [P] [US52] Principal criar tests/integration/test_manual_handoff_late_notification_sets.py comHmanualbroadcast realOwnerAoriginal→novoBmember→actualsignedWebhook eInboxworker apósclockavançar(received!=processed)→closeC3/assumeC4/releaseR4closeC5→READUNREADmistos/180before-boundary→allcopies→R5N/keysN+1→CERuniqueFacts/count3-4-5→ownAudit12mo. Adicionar SOMENTEqueued_before_handoff=Falseoptin em tests/integration/test_conversation_content_retention.py para segundaentrada pendentepréH/processadaduranteH, defaults/ContentScopeinalterados. Unknownsemwitness/clockdivergente/pósresolve/badI/hold/extras/atomicfailedCOMMITcancelcyclescontentCER/oldRR/JWTwaitTenant404/oldAuditHoldlatecanônicaCERmantémrecorded conformeimpacto. AdaptarsóNlateupdatedincerta apósrenotify em test_manual_handoff_broadcast_retention.py::test_old_audit_hold_survives_real_inbound_renotification_and_still_protects, mantendoTODASasserçõesoldReceipt/hold/canonical/Sourceempty/retireprotected/rows/ParentEndedfalse/unknown/R5zero/removedNULL; old0065canônicaprotectedownmigration (FR465–471;SC273–276).
- [x] T483 [US52] Principal integrar tests/integration/test_manual_handoff_late_notification_sets_migration.py (auxiliar podeescrever sóeste pósSQLfreeze):Source1OID/1backup/fullcatalog/fullschema/zeroDMLtableDDL/3flowsold0065lateprotected→newSource3/clocksiguais/RCNOWAIT2sentidos/preDDL/UPDOWNlive eDOWNanyplurallegacy0065original e0066late live-opaqrefuseantesDDL/singularcompat/finallyhead. Críticosserializados antespushcoeso481–483; semguardsbypass/stamp/historydiscard (FR465–472;SC273–276).

## Phase 159 — gate, documentos e continuidade US52

- [x] T484 Executar gatecomplementarproporcionalúnico e registrar em SDD/specs/017-data-lifecycle/verification.md: originaisUS51/singularesUS50/negativoAuditHoldNlateincerta/8JWTreaders/arquitetura10US51reusada-semrecount/Ruff/formato/mypy src tests/deps/dev0066normalUPcheck/API3x200/3CLIreadonly/coldFK. Reusarcríticos/semfullrepo/docsrerun/retentorDev/deploy/provider (FR465–472;SC273–276).
- [x] T485 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE248 eSDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-late-notification-sets.md comresultado/provas/limites/Source1OID/0novodado/janelaH/provenanceprocessamento-recebimentodistintos/wholegroup/DOWNplural-singlecompat/adaptaçãonegativoheadhonesta. NãoanteciparconvergeT486ouconcluirIMP017/018G1/provider/backup/fiscal/reservaespecífica (FR465–472;SC273–276).
- [x] T486 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicarconfirmarmain (FR465–472;SC273–276).
- [x] T487 Fechar sóUS52 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e prosseguirpróximo017funcionalelegívelporSpecKit preservandodecisõesessenciais/dependências/IMP018G1/continuidadeautorizada (FR472;SC276).

Ordem480→{481SQL,482roottests}→483integração/críticos/pushcoeso→484gate→485docs→486converge→487fecho/continuidade.
MVP3flowsreais/origemInboxcanônicaantespurge→contentCERaudit/mesmosprazos. Root+umauxiliar/
rootúnicoDB/test/check/Git. FR465–469→481–485;470–471→481–484;472→480–487;
SC273–275→481–485/276→480–487. Gate59US51nãoéaceiteUS52. Spec736621d/plan1978ae7
confirmados; negativoheadrefinadoantesanálise/código, nenhum0066nestaetapa.


## Phase 160 — análise e freeze US53

- [x] T488 [US53] Executar speckit-analyze readonly em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/coordinated-data-retention.md:18novasobrigações/oito tarefas/seisprincípios/3publiccycles/compositionfronteira/cursorsRAMindependentes/ordemsemouterTx/failedStageindependentprogress/stopcancel/commitcounts/readonlystatus/noleak/noautorun/0SQLnovo. Corrigirfora antescódigo e registrar depois emverification.md (FR473–480;SC277–280).

## Phase 161 — core vertical US53

- [x] T489 [P] [US53] AuxiliarAlto criar SOMENTE src/pousada/composition/data_retention.py,src/pousada/modules/tenancy/presentation/data_retention_cli.py,src/pousada/data_retention.py e tests/unit/test_data_retention.py conformeR100:3publiccycles/content→contacts→audit/3UUIDNonecursorsfrozenreprFalseRAM/typedresultcounts|None+privatecursors/limit1..100/eachstageafterId/EOFreset; perStageExceptionfailed1+keepcursor+continueindependentes/CancelledErrorpropaga/stoppreStage/semouterTx. CLIrun[--once|--status][--limit], contínuo1sinterruptível/signalhandlersfinallyDatabaseclose/stickyfailures/codes0-1-2/inputconfigredacted/statusreadonly/JSONcountsonly/reuseJsonLogFormatter/entryimportsemefeito. Unitfocalordem/cursors/listfailure/stopcancel/parserconfig/continuous-stop/readonlystatus/saídasemIDs-semprivatedetail, fakescontroleclaros. Nãoeditaroutroarquivo/3cyclesoriginais/Domain/SQL/HTTP nemrodarcheck/test/DB/Git/children (FR473–480;SC277–280).
- [x] T490 [P] [US53] Principal criar tests/integration/test_data_retention.py emPGdedicado/produtoresmanuaisgrupooriginalouR99/Clock12mesespróprio:1roundcontent→CER→Audit/recibosmínimos/countpósCOMMIT/restartcursorsNone/replaysemduplocount;limit1progressoindependente/EOF;2coordenadoresrealLocks/separatesessions/idempotente;falhaCOMMITcadastro apóscontentcommitted preservacontent/R5 eAuditHmanualatéCER/retryumaúnica;cancelbeforecontentCOMMITrollbackall/stopaftercontentnãocomeçaCadAudit;hold/unknownprotegem eCLIrealstatusreadonly/onceDBdedicadooutputcountsonlysemIDs. NãoexecutarCLI mutanteemdev/produção; helpers sóseasserçõescompatíveis (FR473–479;SC277–280).
- [x] T491 [US53] Principal integrar4filesaux+PGtest/coordenadorentry/CLIsemimportHTTP/0DDL/mesmoselegibility-guards-contracts/independentcursors/redactedlogging e executarcriticalunit+PG serializados antespushcoeso489–491. Corrigirfailuresconcretas/semreplicargatesSQLUS52, registrar resultados e pendências em SDD/specs/017-data-lifecycle/verification.md (FR473–480;SC277–280).

## Phase 162 — gate, documentos e continuidade US53

- [x] T492 Executar gatecomplementarproporcionalúnico e registrar em SDD/specs/017-data-lifecycle/verification.md: arquitetura10porcomposiçãocrossmodular/unitCLIfocaisnãoexecutados/Ruff/formato/mypy src tests/deps/devhead0066currentcheck/API3x200/4CLIhelpstatusreadonly/coldFK297inclnewcompositionsemHTTP. Reusarcríticos/SQLUS52inalterados/semfullrepo/docsrerun/retentorDev/deploy/provider (FR473–480;SC277–280).
- [x] T493 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE250 eSDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/coordinated-data-retention.md comresultado/provas/limites/comandoexplícito/3stages-cursorsRAM/commitcounts/stopcancel/failed-stage-progress/statusreadonly/noPII/0SQL-leaseglobal-autorun-FS-deploy-provider. NãoanteciparconvergeT494ouconcluirIMP017/018G1/fiscal/reservaespecífica/backup (FR473–480;SC277–280).
- [x] T494 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicarconfirmarmain (FR473–480;SC277–280).
- [x] T495 Fechar sóUS53 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e prosseguirpróximo017funcionalelegívelporSpecKit preservandodecisõesessenciais/dependências/IMP018G1/continuidadeautorizada (FR480;SC280).

Ordem488→{489auxruntime-unit,490rootPG}→491integração/críticos/pushcoeso→492gate→493docs→494converge→495fecho/continuidade.
MVP3stagepipelineexistente/explicitstart/cursoresindependentes/stop-restart-failures/counts
semIDs ouduploeffeitos. Root+umauxiliarAlto/forkcontextmínimo/rootúnicoDB/test/check/Git.
FR473–478→489–493;479→489–493;480→488–495;SC277–279→489–493/280→488–495.
Gate42US52nãoéaceiteUS53. Specf86e147/plana3c7bb3confirmados, nenhumcódigoUS53nestaetapa.


## Phase 163 — análise e freeze US54

- [x] T496 [US54] Executar speckit-analyze readonly em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/manual-handoff-history-retention.md:28novasobrigações/deztarefas/seisprincípios/12OIDs2helpersABI/1CHECK/3infra/wholeEpochcoverage/zero partialReducerRows/S1H2…Cfinal/firstHcut/budgets100/45ºT/raw-prefixsemN-oldRecorded/shapeDOWNcomWitnessbackupexato eReceiptH>2/TantesR5. Corrigirfora antescódigo e registrar depois emverification.md (FR481–492;SC281–286).

## Phase 164 — core vertical US54

- [x] T497 [P] [US54] AuxiliarExtraalto criar SOMENTE migrations/versions/0067_handoff_manual_history.py down0066 conformeR101:12OIDs/backups handoff_history_0066_*/2helpersIMMUTABLE typedreduceEventArray-zeroRowsinvalid eRawAuditexpectedUserUUID/SourceTABLE3firstdelegate66+wholehistoryloop/subsetclosedmode-actor-assignee-origH-resolver-firstR-C/Hlatestcanonicalprocessingcut-ambiguity/wholeNRootOUHorig-late-T-rootonly/manyH-Eunique/firstHcut100ctrl100N. R5BEFOREwholeSourcecompatiblemultiH eAFTERcoverageEPOCHantesanykeysN+distinctH/updateone/allretiredidempotent/directkeyguardviaexistinghelper; noSourcecycles. Terminal/WitnessallEvents2..Nunique/ownEpoch/live-opaqmixed/CER13-14counters/rawAuditSubjectandSnapshotmultiH-T/45target+liveprefixAuditH/ToldRecordedParentendedapósCER/outboxANYEventT-Reopen. GuardEventfreeze>=2semR5visibility-oldRR/redactHreason/reanchorexatos/CKsubject6tipos. FullRCNOWAITantesDDL/0DMLnovoscampos/onlyCHECKschema; DOWNlegacyshapeexactliveTerminalbackup/opaqWITNESSBACKUP66explicit(uniqueH/E) eReceiptAuditH/Tvivo oldProofcanonicalemrecordedISNOTTRUE-beforeR5refuse/restorebodiesOID-CHECK/drophelpers. Nenhumoutroarquivo/check/test/DB/Git/children;comunicardeltainevitávelanteseditar (FR481–492;SC281–286).
- [x] T498 [P] [US54] Principal atualizar SOMENTE src/pousada/modules/conversations/infrastructure/persistence/{handoff_retention,content_retention,models}.py:Source0..100Norderedunique/H→E eE→Hbijective-manypairs/savePKNintacto;removeR5allEpoch validateScope/unique/budget→DELETEALLN(t/Root/IDs, semexigirHcampoT)returningexact→ALLHuniqueexact→handoffEreasonsNULLexact1x/nenhumdeleteEventT; ModelCKopaqueincltransferred,reopenedreasonNULL. SemDomain/port/case/producer/CLI/query/exportDTOchange (FR481–489/491–492;SC281–286).
- [x] T499 [P] [US54] Principal criar tests/integration/test_manual_handoff_history_retention.py comhelpersprodutoresreais:multH v9S/H/A/T/R/C/Reopen/H/C,novasformasv5S/H/C/Reopen/CeS/H/A/T/C/reassume-multiT/Nlate-repeterecipientpororigem/rootclosedHumanWaiting→NOVOAI. AsserttransferNcreated=updated=Tclock/RootNN/HNULL/dedup/recipientJWT/Horiginalintacto, Source66protege→67allcontent180→R5N/keysH+N→CERwitness2..Nunique/countN→ownAudit45clocks/rolelater. Hantiga.latest≠Rootlastproveprocess-cut/ambigTime-Hbinding/unknown-gaps-budget/TsemH/reopenWAITING/priorHcut/extras/outboxT-Reopen/holds-reserva-capture-exportprotegem. PartialfirstHcompletonãoretirekey/directkeySQL-delete-partialcommitrefused/bulkwholearms/failedCOMMITcancelcyclescontentCER/oldRRT-Reopenidentityrestore/realJWTwaitTenant404/oldAuditHoldH>2-TprefixantesR5Nmutable/CERauditpreservaoldrecorded. PureReducerPGtypedvirtualinputs/rawJSONdupe-numeric-extra comoaprova dafunção,separadaprodutoresreais;evitartestespelho (FR481–491;SC281–286).
- [x] T500 [US54] Integrar tests/integration/test_manual_handoff_history_retention_migration.py (auxiliarpodeescreverSÓesteapósSQLfreeze):12OIDsbackupexato/2helperABI/fullcatalog/schemaCHECKonly/zeroDML/fullRCNOWAIT2ways/UPDOWNlive/allnewformsold66protected-new67Sources; legados66shapev3-4-5singleplural/readunread/original-late/otherassumerlive-opaqDOWNcompat; newR5shapev5+v9live-opaqrefuse eReceiptAuditH>2/TopenbeforeR5-nomutableNdependentrefuse/oldH2Receiptcompat/finallyhead. Nenhumstamp/disabling/erasehistoryparaDOWN; PGfocalEpochterminalprefixopróprioapósreopen-close/novoCERforacorteprotegeantesefeitos, legadodeleteTailnãowitnessCERPENDINGRCmantido (FR481–492;SC281–286).
- [x] T501 [US54] Principal integrarSQL+3infra+PGs, conferirDomainPortCaseProducerCLIintactos/dagsemcycles e executarcriticalPG serializadosANTESpushcoeso497–501. Inspecionarcatalog/schema/time/auth/datareceipts/counters reais, corrigirfalhasconcretas semreplicarsuítesUS52–53 inteiras; registrar evidências/limites em SDD/specs/017-data-lifecycle/verification.md (FR481–492;SC281–286).

## Phase 165 — gate, documentos e continuidade US54

- [x] T502 Executar gatecomplementarproporcionalúnico e registrar em SDD/specs/017-data-lifecycle/verification.md: oldR99/coordinatorR100/JWTreaders/architecture porinfrachanges/Ruff/formato/mypy src tests/deps/dev0067normalUPcheck/API3x200/4CLIhelpstatusreadonly/coldFK. Reusarcríticos/semfullrepo/docsrerun/retentorDev/deploy/provider (FR481–492;SC281–286).
- [x] T503 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE252 eSDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-history-retention.md comresultado/provas/limites/algoritmocadeiainteira/12OIDs2helpers1CHECK3infra/5UUIDs-Source3/wholeEpochcoverage/CERunique/Audit45prefixoldobs/DOWNforma+ReceiptH>2-T.Witnessbackupexato/0novoPII-policy. NãoanteciparT504convergeouconcluirIMP017/018G1/provider/backup/fiscal/reservaespecífica (FR481–492;SC281–286).
- [x] T504 Executar speckit-converge read/append-only em SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritasnoassessment/fasevazia; registrar depois/publicarconfirmarmain (FR481–492;SC281–286).
- [x] T505 Fechar sóUS54 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e prosseguirpróximo017funcionalelegívelporSpecKit preservandodecisõesessenciais/dependências/IMP018G1/continuidadeautorizada (FR492;SC286).

Ordem496→{497SQLaux,498rootinfra,499rootPG}→500migrationown→501integração-críticos-pushcoeso→502gate→503docs→504converge→505fecho/continuidade.
Default2root+auxExtraalto/arquivosindependentes/rootúnicoDBchecksGit. FR481–488→497–503;
489→498–502;490–491→497–502;492→496–505;SC281–284→497–503/285→497–502/286→496–505.
Specea092d9/plan94ca7c5confirmados,10tarefas novas/28obrigaçõesmapeadas; gate40US53nãoé
aceiteUS54. Nenhum0067nestaetapa, refinamentosdeDownreconhecidosantesanálise/código.


## Phase 166 — análise e freeze US55

- [x] T506 [US55] Executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/coordinated-knowledge-retention.md: 22 novas obrigações/oito tarefas/seis princípios, somente três runtimefiles/1unit/1PG, dois ciclos públicos/cursor1D+2D/counts somente confirmação/stop-cancel/isolamento de falha/SQL foraI/O/status semstorage/saída minimizada/sem novoTTL-model-autoridade. Corrigir fora antes código e registrar depois em verification.md (FR493–500; SC287–292).

## Phase 167 — core vertical US55

- [x] T507 [P] [US55] AuxiliarAlto criar SOMENTE src/pousada/composition/knowledge_data_retention.py, src/pousada/modules/knowledge/presentation/knowledge_data_retention_cli.py, src/pousada/knowledge_data_retention.py e tests/unit/test_knowledge_data_retention.py conforme R102. FrozenCursors knowledge/originals_document/originals_file UUID|None/reprFalse/par físico validado/limite int estrito1..100, dois ciclos públicos sequenciais semouterTx, falha por etapa conserva cursor e permite independentes, None para unrun/CancelledErrorpropaga/stop antesetapa/EOFpróprio. Statuscounts públicos semstorage/converte sóKnowledgeRetentionCounts; CLIrun explícito once-status-contínuo1s, settings e storage somente ramo correto, stdoutcounts/errosgenéricos/exit0-1stickyfailed-2/sinaisfinallyDatabaseclose/loggingallowlist atual/entry semautorun. Unitcontrole proporcional porrisco/dublês não são PG; sem alterar ciclos/Domain/ports/DDL/CLIs individuais. Nenhumcheck/test/DB/Git/children (FR493–500; SC287–292).
- [x] T508 [P] [US55] Principal criar tests/integration/test_knowledge_data_retention.py com retired_upload/MetadataScenario doisoriginais/quatroversões/HTTPupload-publicação-archive+workerChroma real/clock30dias: um ciclo lógico→físico/metadata-bytes-receipts/counts/restart; limit1progresso1D-2D/EOFsindependentes; doiscoordenadores countpósCOMMITúnico; hold/pendência preserva; COMMIT lógico real falha semnovasautorizações/purga dessesoriginais, pendências antigas independentes ondeviável; falha COMMIT físico e cancelapósunlink mantêmreceiptpending/count0/retrysemregenerar/SQLforaI/O; stopentre etapas conserva lógico e pausa físico/retomada; CLIrealstatusnostorage-readonly e once localtestcountsonly. Reusarhelpers somentequandoassertionsválidas, nenhumprodutorfakealegado real/mutaçãoDev (FR493–500; SC287–292).
- [x] T509 [US55] Integrar T507–508 e executar críticos serializados antes pushcoeso do executor de exclusão. Confirmar três runtimefiles/DomainPortCaseProducer-ciclosindividuais/schema0067intactos, recuperação física e confirmação por etapa reais, diferençasPGChromaFSversusunitcontrole. Corrigirfalhasconcretas e registrar evidência/limites em SDD/specs/017-data-lifecycle/verification.md, sem repetir suítes por tarefa (FR493–500; SC287–292).

## Phase 168 — gate, documentos e continuidade US55

- [x] T510 Executar complemento proporcional único e registrar em SDD/specs/017-data-lifecycle/verification.md: focoUS42purga/ciclo/US53coordenadorseimpacto/arquitetura/Ruff/formato/mypy src tests/deps/dev0067currentcheck/API3x200/5CLIhelpstatusreadonly/coldFKsemHTTP. Reusar críticos e SQLUS54inalterado, semfullrepo/docsrerun/retentorDev/deploy/provider (FR493–500; SC287–292).
- [x] T511 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE254 eSDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/coordinated-knowledge-retention.md comprovas/limites/CLIexplícita/duasetapas-counts/progressoindependente/FSforaSQL/recuperação/falhasticky/nenhumnovoPII-ouTTL. Nãoantecipar T512–513/conclusãoIMP017/D04/fiscal-reservaespecífica/backup/FE/018G1 (FR493–500; SC287–292).
- [x] T512 Executar speckit-converge read/append-only contra SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md e fontesatuais; corrigirfora/repetiratélimpo, semGit/história/escrita noassessment/fasevazia; registrar depois/publicar e confirmar main (FR493–500; SC287–292).
- [x] T513 Fechar somente US55 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md após gate/convergência/publicação e prosseguir próximo IMP017 funcional elegível com SpecKit, preservando decisões essenciais/dependências/gates de fase/continuidade autorizada (FR500; SC292).

Ordem506→{507auxruntime-unit,508rootPG}→509integração/críticos/pushcoeso→510gate→511docs→512converge→513fecho/continuidade.
MVPduasetapas reais/doisoriginais/semsegundocomando, contagensconfirmadas e recuperação.
Doisagentes/rootúnicoDBtestcheckGit. FR493/495/497/499→507–511;494/496/498→507–511;
500→506–513;SC287–289→507–511;290–291→507–511;292→506–513. TodosAC1–8→507–511.
Spec45f5f69/planfe76cd4confirmados;8novas tarefas/22obrigações mapeadas. Gate88US54não
éaceite US55,nenhumcódigo nesta etapa. Modelo do original corrigido antesanálise:
quatro UUIDs/removed_at/purged_at; não são cinco UUIDs e nenhum campo é alterado.


## Phase 169 — análise e freeze US56

- [x] T514 [US56] Executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/manual-handoff-history-cuts.md:22novasobrigações/nove tarefas/seisprincípios/3OIDs+1helper/semcamposnovos, prefixo control+throughSeq/ownerúnico/notesepochs/novaMessageporcorte/OldI-K-Eclocks próprios/DAGsemSource-EpochCompletecycle/NEWremovedAtantesStore/mixedCER/Auditoldrecorded/DOWNmulti-vs-single/umaadaptaçãonegativa head. Corrigirfora antescódigo/registrardepois emverification.md (FR501–508; SC293–298).

## Phase 170 — core vertical US56

- [x] T515 [P] [US56] AuxSQLExtraalto criar SOMENTE migrations/versions/0068_handoff_history_cuts.py revision0068_handoff_history_cuts down0067 conformeR103. Preservar3OIDsSource-Termin-Witness/backupshandoff_cuts_0067_ e1helperSQLSTABLE handoff_history_cut_membership(Epoch,uuid)TABLE(event_id,control_version,owner_epoch_id). Legacydelegate exato, prefixpróprio control-seq-ignorefutureNoteEpoch, allowners valid/zeroRowsinválido/≥1HporH-bearingfaixa/notesnonowner/current≥1Message/oldI-Key-Epoch-proof-clocks/strict-inclusive, allcurrentR5beforeanykey/oldprefiximutável/SourceALLoldHNEventOutboxrefs. NEWremovedAtPendingcompatible, mixedCERownsubjectScope/ownerunique/unqueriedOutsideCutmarkerreject/semSourceEpochCompletehelpercycles. RCfull0067NOWAITantesDDL/0DMLtabelaDDL/helperPII; DOWN>1H-bearingEpochRoot-ouCERrefuse/unknown-orphan-keys, exactbackup67OPAQUEWitnessdireto/LIVEterminal/single67todoscompat/restorebodiesOID/drop1helper. SemoutrosOIDs/arquivos/check/test/DB/Git/children; comunicar/refinarantesdeltaextra (FR501–508; SC293–298).
- [x] T516 [P] [US56] Principal criar tests/integration/test_manual_handoff_history_cuts.py comhelpers deprodutoresreais:2–3cortes completos/novasnotas semnovoInbound ecominbound-lateN-T/reassume, notes-onlyentre/apóscomCtrligualseqmaior/oldterminalmesmofuturoNoteEpochPending, 180before-boundaryporcorte, oldI/proofclocks/R5-keysimutáveis, currentwholecoverage→CERowner2..Núnico/countN→Audit45ownanniversary+oldHeldrecorded/max(ERat,deadline)semreset. PartialSQLcurrentR5/directkey/delete/COMMITcancelcontentCER/twocycles/oldRR/currentJWT/unknownScope-clock-marker-budget/holdreservaexportcapture/outboxOLDH-N-Event antesSourceeapósR5protegemtudo. AdicionarSÓOutboxdesconhecido no negativo test_manual_handoff_history_retention.py::test_new_handoff_after_prior_cut_does_not_reuse_old_epoch_as_full_proof, aggregate_id=novoHEvent.id/payload.event_id=mesmoUUID/semRoot, mantendoTODASassertionssourceEmpty-retireprotected-rowsintact-oldterminal+Outboxintacto. Semalterarfixtures-defaults/DomainPortCaseRuntime e sem apresentar funçãoPGvirtualcomo produtor (FR501–508; SC293–298).
- [x] T517 [US56] Integrar tests/integration/test_manual_handoff_history_cuts_migration.py (auxsóesteapósSQLfreeze):3OIDs/backups exatos/1helperABI/fullcatálogo/schemaigual/0DML-RCNOWAIT2ways; produtororiginalSEMOutboxprotegido67→68eligible; dois/trêscortesR5live-opaqDOWNrefusabeforeDDL; singles67v3/4/5/9/12-direto-broadcast-readunread-plural-late-otherassumer-noteepochs-oldAuditcompat; singleprefix comsuffixvivoprotegidopermiteDOWN; unknown-orphan/owner-escopoinválido rejeitado efinallyhead. Nenhumstamp/exclusãohistóriaparamanutenção (FR501–508; SC293–298).
- [x] T518 [US56] Principal integrar T515–517, conferir3publicOIDs+1helper/DomainPortCaseModelProducerCLIintactos eúnicaadaptaçãooldnegative, executarcríticosserializadosANTESpushcoeso. Inspecionarcatalog/schema/clocks/ownerCEREpoch/receipts/counters/rollback reais; corrigirfalhasconcretas semrepetirUS54–55 inteiras; registrar comandos/evidências/limites em SDD/specs/017-data-lifecycle/verification.md (FR501–508; SC293–298).

## Phase 171 — gate, documentos e continuidade US56

- [x] T519 Executar complemento proporcional único e registrar em SDD/specs/017-data-lifecycle/verification.md: focaislegado67/readonly5CLIs/coldFK/estáticos/deps/dev0068UPnormalcheck/API3x200. Reusarcríticos/arquiteturaUS55seSQL-only, semfullrepo/docsrerun/retentorDev/deploy/provider (FR501–508; SC293–298).
- [x] T520 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE256 eSDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-history-cuts.md comresultado/provas/limites/3OIDs1helper/noDDL/two-pluscuts/oldclock-owner/notaepochs/Message>=1/canonicaloldAudit/DOWNmultirefuse-singlecompat. NãoanteciparT521–522 nemallIMP017/D04/fiscal-reservaespecífica/backup/FE/018G1 (FR501–508; SC293–298).
- [x] T521 Executar speckit-converge read/append-only contra SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md efontesatuais; corrigirfora/repetiratélimpo, semGit/história/escrita noassessment/fasevazia; registrar depois/publicarconfirmarmain (FR501–508; SC293–298).
- [x] T522 Fechar somente US56 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md após gate/convergência/publicação eprosseguirpróximoIMP017funcionalelegível comSpecKit, preservandodecisõesessenciais/dependências/gates econtinuidadeautorizada (FR508; SC298).

Ordem514→{515SQLaux,516rootPG}→517ownmigration→518integração-críticos-pushcoeso→519gate→520docs→521converge→522fecho/continuidade.
MVPdois/trêscortesatuaiscomnovanota, oldIclockpróprio ecomprovaçãointegralantesCER/Audit.
Doisagentes/rootúnicoDBtestcheckGit. FR501–506→515–520;507→515–519;508→514–522;
SC293–295→515–520;296–297→515–519;298→514–522; AC1–8→515–520. Spec1a8c690+
plan40eab46confirmados;9novas tarefas/22obrigações mapeadas. Gate47US55nãoéaceiteUS56.
Nenhuma0068nestaetapa; restriçãoMessage>=1/notas eadaptaçãonegativa explícitasantesanálise.


## Phase 172 — análise e freeze US57

- [x] T523 [US57] Executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/manual-handoff-zero-message-cuts.md:22novasobrigações/deztarefas/seisprincípios/4OIDs4runtime2UQ1CK/Snapshotflagpura/ReadySourceinteira/CompleteownR5não-vacuidade/paremTODOSprefixos-current-future/oldInboxproof/mixedCER/DOWNexact68MemberOUlegacy67/positivos68compat. Corrigirfora antescódigo/registrardepois emverification.md (FR509–516;SC299–304).

## Phase 173 — core vertical US57

- [x] T524 [P] [US57] AuxSQLExtraalto criar SOMENTE migrations/versions/0069_handoff_zero_msg_cuts.py revision0069_handoff_zero_msg_cuts down0068. ContratoR104:4OIDsReadyCompleteSourceMember/backups handoff_zero_0068_/mesmosABIsOIDvolatilidade; só2UQboundary+1CKcounts,zeroDML/newhelper/field/table. ZeroSourceigualprevSeqcomctrl↑/Mausente/currentHNwhole/oldIclocks; Memberparlexseqctrl/windowprefix/newzeroowner/zeroInventorysóownR5/notesnonowner/NEWremovedAt-beforestore/mixedmarkersrange/DAGsemciclos; CompletezeroownterminalR5/ReadyzeroSource. RCfullNOWAITantesDDL;DOWNzerosouduplicSeq-unknownrefuse/exact68directMemberOUlegacy67LIVEterminalOPAQWitness/positivos68múltiploscompat/restore4bodies3constraints/drop4backups. Semoutrosarquivos/OIDs/check/test/DB/Git/children, refinarantesdeltaextra (FR509–516;SC299–304).
- [x] T525 [P] [US57] Principal alterar SOMENTE src/pousada/modules/conversations/domain/content_retention.py, application/use_cases/content_retention.py, infrastructure/persistence/content_retention.py e content_retention_models.py (trêsúltimos relativos ao mesmomódulo): intestrito message_count0/inbox0/throughctrl≥1/factoriesiguais; Snapshothas_handoff_contentbooldefaultFalse nãoPII; early0M sósemwork/retryseqctrl/latestdescambos; mesmosguards/transaction/countpostCOMMIT; adapterflagHN/EventHunreceiptedmesmosujeito e candidates/countsMouprevHcut+work/readySQLauthority/fivecountkeys; model2UQcomCtrl eCK>=0,PKFKscopeiguais. Novo tests/unit/test_handoff_zero_msg_cuts.py; únicaadaptação tests/unit/test_conversation_content_retention.py tupleinválido(3,7,0,0)→(3,7,-1,0), preserveoutrasasserts/addzerocreate-reconstitute/negativebool-invalid e nãoconfundircontagemcomeligibilidade. Semportmethod/producer/CLI/HTTP/campoDBnovo (FR509–516;SC299–304).
- [x] T526 [US57] Principal criar tests/integration/test_manual_handoff_zero_msg_cuts.py: produtorreal ReopenAI→Hmanual→CloseSEMadd_note/MessageapósstartUS56. Zero1–2xseqigualctrl↑/180beforeboundary/oldR5keysclocksimutáveis; notesafterzero epositiveafter/CERowners-eventcount-epochcount-nãoinventarkeys/AuditH-ToldrecordedownTTL; não-vacuidade/firstzero-nosource-gap-scope-pendingpartial/fullR5-onlynewkeys/COMMITcancelcontentCER/twocycles-countconfirmed/candidatesstatusretry/oldRR/currentJWT/Outboxoldcurrent/holdreservaexport. Reusarhelpersstart-retire_cut-note_cut-prove_erasure sóválidos; nenhumdefault/helperantigoalterado e funçãovirtualPGdistintadeprodutor. PrincipalúnicoDBtest (FR509–516;SC299–304).
- [x] T527 [US57] Aux apósSQLfreeze criar SOMENTE tests/integration/test_manual_handoff_zero_msg_cuts_migration.py:4OIDs/backupexato/ABIs/fulldeltacatálogoapenas2UQ1CK/0DML/RCfullNOWAITboth; produtor68protege→69admite; zero1–2liveopaqDOWNrefuseantesDDL; váriospositivos68 elegacy67singles-notas-oldAuditcompatDOWNUP/linhasiguais/finallyhead. Rootintegra eexecuta; semstamp/exclusãodeevidênciapara manutenção (FR509–516;SC299–304).
- [x] T528 [US57] Principal integrarT524–527/inspecionar4OIDs4runtime2UQ1CK/únicaadaptaçãonegativaunit/semDomainportproducerextra, executar críticosserializadosANTESpushcoeso deexclusão/schema. Corrigirfalhasconcretas/registrarcomandos-evidências/limites em SDD/specs/017-data-lifecycle/verification.md; distinguir SQLreal-unitcontrole-funçãocompositevirtual e confirmançãopóscommit, semrepetirUS54–56inteiras (FR509–516;SC299–304).

## Phase 174 — gate, documentos e continuidade US57

- [x] T529 Executar complemento proporcional único em SDD/specs/017-data-lifecycle/verification.md: focaispositivosUS56/legado67/capturesepertinente/10arquiteturaAGORAexecutadas porDomainCaseModelalterados/Ruff-formato/mypy/deps/dev0069UPnormalcurrentcheck/API3x200/5CLIhelpstatusreadonly/coldFK. Reusarcríticos,nãofullrepo/testdocs/retentorDev/provider/pago/deploy (FR509–516;SC299–304).
- [x] T530 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE258 eSDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/manual-handoff-zero-message-cuts.md comprovas/limites/0Mnãoéautorizaçãovazia/ownR5/processo-counts/owner-CER/4OIDs2UQ1CK/DOWNzerosrefusepositive68compat ependênciaspreservadas. AuxdocsMédio/RootSDDseparados; nãoanteciparT531–532/fechoIMP017/D04/fiscal-reserva/backup/FE/018G1 (FR509–516;SC299–304).
- [x] T531 Executar speckit-converge read/append-only contra SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md efontesatuais; corrigirfora/repetiratélimpo, semGit/história/escritanessment/fasevazia; registrardepois/publicarconfirmarmain (FR509–516;SC299–304).
- [x] T532 Fechar somenteUS57 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e seguirpróximoIMP017funcionalelegível comSpecKit, preservandodecisõesessenciais/dependências/fase/continuidadeautorizada (FR516;SC304).

Ordem523→{524auxSQL,525rootruntime-unit→526rootPG}→527auxmigtestapósSQLfreeze→528integraçãocríticos-pushcoeso→529gate→530docs→531converge→532fecho/continuidade.
MVPzeroMessage real pósprimeirocorte, nenhuma nota forçada, Sourceinteira/ownR5 antesefeitos.
Doisagentes/rootúnicoDBtestcheckGit. FR509–512→524–528;513→525–528;514→524–528;
515→524–529;516→523–532; SC299–302→524–530;303→525–529;304→524–532;AC1–8→524–530.
Speca386b75/plan6638f2aconfirmados;10novastarefas/22obrigaçõesmapeadas/raiz../src/tests/migrations,
semhooks/contexto017/main. Gate39US56nãoaceitaUS57; nenhum0069/código nestaetapa.


## Phase 175 — análise e freeze US58

- [x] T533 [US58] Executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/cancelled-turn-conversation-content.md:22novasobrigações/deztarefas/seisprincípios/3OIDs+helper+triggerfn2triggers/UQFK/model2+prepareRC/resetline/coortecontext_changeduniversal/semAssumeWitnessobrigatório/clockexplícito/phaseA-D-Esemciclo/INSERTKlockRC-stalehistory/DOWNmissingM. Corrigirforaantescódigo/registrardepoisverification.md (FR517–524;SC305–310).

## Phase 176 — core vertical US58

- [x] T534 [P] [US58] AuxSQLExtraalto criar SOMENTE migrations/versions/0070_cancelled_turn_content.py revision0070_cancelled_turn_content down0069. ContratoR105:3OIDsCapture-Protected-LockSources(backups turn_capture_0069_)/ABIsvolatilidadeiguais; helper agent_turn_has_terminal_cancellation(agent_turns)STABLEbool+fn protect_agent_turn_trigger_identity()/2triggers INSERTDELETE eTRUNCATE; novaUQKey(t,Root,id)/FKfk_agent_turn_triggerM→KRESTRICT. Full69+agent_turn_retention_holds NOWAITRCantesDDL/0DML/tabela-colunaparsernovos. ActualstoredT/cancelcontext_changed/2markers30/Scope10typed/MKI-Ocanonicalown/0snapshots-tokens-sources/efeitosNone-holds/clocksemNOW. CaptureoldassociationISNOTTRUEcohort; Protectedfuturemarker/Oprocessassessment/latepurga200→201;LockSourcesTurnFORUPDATENOWAIT; helperA-D-EsemReadyCompleteSourcecycle/B-Cinconclusivo. INSERTKlockprimeiro+Mlivekeyactive+RC23514/oldKRR40001; DELETEkeyretired-orphan deny/TRUNCATERC-CASCADEprotect. DOWNmissingM-keyretired-unknownrefuseantesDDL/restore3bodiesFKdropUQ2triggers2fn3backups. SemextraOID/Eventguard/outroarquivo/testcheckDBGitchildren; refinarantesdeltaextra (FR517–524;SC305–310).
- [x] T535 [P] [US58] Principal alterar SOMENTE src/pousada/modules/agents/infrastructure/persistence/pilot_models.py(FKtrigger→MessageIdentityKey), src/pousada/modules/conversations/infrastructure/persistence/content_retention_models.py(UQtenantRootid) e src/pousada/modules/agents/infrastructure/pilot_handler.py(ConnectionREADCOMMITTEDantesfactory/queryemhandle.prepare). FinishRR/readers/cases/ports/Domain/DTO/campoDBintactos. Única linha em tests/integration/conftest.py adicionaagent_turn_trigger_truncate àlistaexistente deguardas apenasreset*_test, semdisable/stamp emcaso de negócio oudefaultalterado (FR517–524;SC305–310).
- [x] T536 [US58] Principal criar tests/integration/test_cancelled_turn_content.py comPipelinePilotFlowfresco/Inboundcanônico-SQL-Chroma-worker/RuntimeFake comAssume real→cancelcontext_changed→workerOcancelled→Close→retainTurnnosdois30marcos→content180. DistinguirHTTPassinado sóseexecutado/incomingfixtureRepositorynãoéwebhookHTTP. Outra mudançacontext_changedpositiva semAssume, marcosbefore-boundary/inputonly/result/future/late200→201/OprocessClock, MKIsealedownE/TurnreceiptScopeimutável/RootContactmantidos/CERprotegido/intakereplay-currentJWTsemtext/nenhumefeito. Otherstate-reason/coortemista/unknownshape-scope/turnhold-overdue-rootHold/reservaexport/partialCOMMITcancel/twocyclescounts/lockTurnholdbusy/oldRRK1 eNOVOM2-historyM1cloneINSERTnega/RCretryfresh/DELETE-TRUNCATE-RC-RR-CASCADEprotege. Reusarprodutores/flagsválidos, argumentoPGvirtualnãoéprodutorfake; nãoespelharSQLcomunitsemnecessidade (FR517–524;SC305–310).
- [x] T537 [US58] AuxapósSQLfreeze criar SOMENTE tests/integration/test_cancelled_turn_content_migration.py:3OIDABIs/backups/newhelperfntrigger2triggers/UQFKfullcatálogodelta/0DML/RCfullNOWAITboth; caso69protege→70admite, DOWNapósMretiradarecusaantesDDL/linhasintactas; casoslegados69semcaptura eTurncomMvivoinputresult30removidos permitemDOWNUPsemreescreverreceipts/Scope/copies/finallyhead. Rootintegra/DBexec, nenhumstamp/desativarguardas/excluirhistoriasparamanutenção (FR517–524;SC305–310).
- [x] T538 [US58] Principal integrarT534–537/inspecionar3OIDs2fn2triggers/UQFK/3runtime+resetline(semcódigoextra)/executarcríticosserializadosANTESpushcoeso deFK/exclusão/permissãocaptura. Corrigirfalhasconcretas/registrarcomandos-evidências/limites em SDD/specs/017-data-lifecycle/verification.md, classificação realPG-Chroma-worker-controles versus modelofake/funcPGvirtual clara, nenhumproducerfakealegadoreal. Não repetir suíteinteiraUS1–57 (FR517–524;SC305–310).

## Phase 177 — gate, documentos e continuidade US58

- [x] T539 Executar complemento único proporcional e registrar em SDD/specs/017-data-lifecycle/verification.md: focaisturnretention/pilotfinishRR/legado69/10arquitetura/Ruff-formato/mypy/deps/dev0070UPnormalcurrentcheck/API3x200/5CLIhelpstatusreadonly/coldFKtambémpilot-worker-turn. Reusarcríticos, semfullrepo/testdocs/retentorDev/provedorreal/pago/deploy (FR517–524;SC305–310).
- [x] T540 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE260 eSDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/cancelled-turn-conversation-content.md comresultado/limites/contentonly-CERprotegido/Scope-replaypreservados/3OIDscoorte-clock-DAG/UQFK-guardRCstalehistory/late200→201/DOWNmissingMrefusecompat ependências. AuxdocsMédio/RootSDDseparadosapósgate, nãoanteciparT541–542/IMP017todo/D04/conservaçãoespecífica/backups/FE/018G1 (FR517–524;SC305–310).
- [x] T541 Executar speckit-converge read/append-only contra SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md efontesatuais; corrigirfora/repetiratélimpo/semGit-história-escritanessment-fasevazia; registrardepois/publicarconfirmarmain (FR517–524;SC305–310).
- [x] T542 Fechar somenteUS58 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergência/publicação e seguirpróximoIMP017funcionalelegível comSpecKit preservandodecisõesessenciais/dependências/fase/continuidadeautorizada (FR524;SC310).

Ordem533→{534auxSQL,535rootmodel-handler-reset→536rootPG}→537auxmigapósSQLfreeze→538integraçãocríticos-push→539gate→540docs→541converge→542fecho/continuidade.
MVPcontent180apósdois30marcos/cancelcontext_changedsem efeitos/receiptScope-replay-CERpreservados.
Doisagentes/rootúnicoDBtestcheckGit. FR517–520→534–538;521–522→534–539;523→534–540;
524→533–542; SC305–308→534–540;309→534–542;310→534–540; AC1–8→534–540.
Spec59cf5b2/planbcaffe7confirmados;10novastarefas/22obrigaçõesmapeadas, raiz../src/tests/migrations,
semhooks/contexto017/main. Gate57US57nãoaceitaUS58, nenhum0070/código nestaetapa.


US58/T540 documentada em BASE260 após corebbed6eb e gate43 executadosPASS/zero skips.
Conteúdo180dias após cancelcontext_changed/2marcos30; coorte universal e proofsclock
explícito/canonicalMKIO/zeroefeitos. FKtriggerK/guardRCnovacaptura/finishRRpreservado;
receiptScope/cadastro/replay mantidos e CERprotegido. Dev/test0070/check0/API3x200/
5CLIreadonly/coldpilotworkerturn aprovados; D04/conservaçãoespecífica/backups/cópias
externas/FE/018G1/dispatchTo mantidos. T541convergência/T542fecho pendentes.


US58 fechada após convergência `258d98f` publicada/confirmada.542/542tarefas,
1270obrigações/gate43executadosPASSzero skips/BASE260/headdevteste0070. Sem repetir
suítespara texto. Próximo recorte: cadastro após coorte de turnos cancelcontext_changed
jáminimizada e conteúdo retirado, preservando mesmoT/id/prova/replay semScopecadastro.
Registros frios globais das composiçõesisoladas também exigem desenho e verificação
próprios. Própria spec→plan→tasks→analyze antes código; nãoédecisãoessencial de produto.
D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/dispatchTo permanecem.


## Phase 178 — análise e freeze US59

- [x] T543 [US59] Executar speckit-analyze read-only em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/cancelled-turn-contact-erasure.md:22novas/1292inventário/6OIDs2helpers2triggers/RootNULLScope8+FKestável2CK/clockreleaseHfuture/OPAQUEpending-complete-DAG/FR140replayPortonlyDenied/registryexplicitopuro. Corrigirforaantescódigo/registrardepoisverification, semnovaPII/Domainfake/payloadOoextra/fase (FR525–532;SC311–316).

## Phase 179 — core vertical US59

- [x] T544 [P] [US59] AuxSQLExtraalto criar SOMENTE migrations/versions/0071_cancelled_turn_erasure.py revision0071_cancelled_turn_erasure/down0070. R106/backups turn_erasure_0070_:6OIDspreservados(ExternalContext/Snapshot/Remove/CompletedSources/TurnReceiptGuard/HoldGuard),2helpersSTABLE agent_turn_cancellation_has_completed_trigger(agent_turns) e agent_turn_cancellation_is_opaque(uuid,uuid,timestamptz,uuid),2novostriggerHoldIdentityINSERTDELETE/HoldTruncateSTATEMENTmesmafn. T.Rootnullable/2CHECKsramoslive10keysopaque8(-Root-Contact)/FKfk_agent_turn_trigger_identity(t,trigger)→K(t,id)RESTRICT/UQexistente; tripla70ePKdemaisintactos. Livehelper070proven+Mausente/KIownEcompleted+releasedHfinite/ordered/Scope8remanescente0oldSubjectIDs, Snapshot6ºprotegeclocksHfuture≤assessment(reviewfuturapermitida). Wholecohort/NEWTopaqsomenteexatos2campossobOLDproven+pendingCER RCantesO/E/Kreanchor;0050OutboxRoot→CERliteral/zeroAuditpaircountercampoPII. OpaquehelperK→E→CERownI/Oremapped/actualrow/clockstodos≤CER.recorded/expectedERuuidpendingRCoucomplete/nullcompleteonly/semCurrentConfig/SourceReadyCompletecycles. HoldINSERTlockTFORUPDATENOWAITantesRootfilter/UPDATEparentNOWAIT+legado0036literal/DELETEsemprevedado/TRUNCATERCantesleitura negaqualquerhistórico,70Tguardsliteral/finishRRlivepreservado. Full70NOWAIT/RCantesDDL/0businessDML, DOWNanyRootNULLrefusebeforeDDL/liveTcomMpresentOUretired70compat e restore6bodiesOID/2CK/NOTNULL/dropnewFK2triggers2helpers6backups. Semoutrosarquivos/testcheckDBGit/children; refinarantesdeltaextra (FR525–532;SC311–316).
- [x] T545 [P] [US59] Principal alterar src/pousada/modules/agents/infrastructure/persistence/{pilot_models,turn_retention_models,pilot_mappers,pilot,turn_retention}.py, src/pousada/modules/agents/domain/ports/turn_retention.py, src/pousada/modules/agents/application/use_cases/turn_retention.py, src/pousada/composition/{persistence_models,pilot_agents,turn_retention}.py e migrations/env.py conformeR106. ModelRootnullable/FKestável/2CKstrings, mapperAgentInvalidopaqueantesScopeAdapter, PilotRepolarconvNN e saveopaquedetectAgentVersionConflictseminsere, Retentionlocation/candidatesconvNN/narrowtypes, Portget_released_erased_hold(t,hold,*,as_of)->Hold|NoneownSQLhelpercompleteonly; HoldcasefluxolivefallbackSÓDenied/matchingoriginal/conflict/Actorprimário/releaseidempotentesemnovofato/Scopefake/DTOHTTP. Fatorar EXATAMENTE modelimports/MODEL_MODULESenv emcompositionpure(persistence_models.py), reusenv+pilot+turn semSettings/providers/HTTP/I-O/scanner/framework; metadataequivalente/fullcoldtodasFKs. Uma linha tests/integration/conftest.py adiciona novoHoldTRUNCATEguard sóreset*_test, semdisable/stamp emnegócio. NenhumDomainagregado/DTO/CLI/exportefeito novo (FR525–532;SC311–316).
- [x] T546 [US59] Principal criar tests/integration/test_cancelled_turn_contact_erasure.py: pipelinePG-Chroma-workerfresh/Assume+pause/2+turnosOwncancelados/30markers-content180→CER remove3cadastros eScopeRootContactsomente/Tid-8fields-usage-audit-O-Hreleasedpreservados/KI-E-CERpróprios. ReplayoldInboxSID/claim0efeito/novoSIDnovoRootsemhistória/HTTPcurrentJWT404-listomiteopaq/revocation/mapperfailclosed/saveconflict/newHoldDenied/releasedHoldcreate-releaseFR140matchingmismatchActor/reviewresponsabledisabled-idsforeigntenant. Futureinputresult-O-E-Hclocks/infinity/reviewnãoexpira/late200→201/unknowncohortstate-cause-scope/effects/reservaexportprotegem. Partial/deferredCOMMIT/cancel/twocyclescountsconfirmed/locksT-H/oldRRTrestore-Hinsert-Truncateunseen/deletes/rawguard/truncateCASCADE eprovasimutáveis. DistinguirPGvirtualdeprodutorembeddings-runtime-gatewayfakeversusPG/Chroma/HTTPJWT/controlsreais, sembodyrecriado/Domainfake oudefaultfixturealterado (FR525–532;SC311–316).
- [x] T547 [US59] AuxapósSQLfreeze criar SOMENTE tests/integration/test_cancelled_turn_contact_erasure_migration.py:6OIDsABIs/backups/2helpers2newtrig/2CK+nullable+1stableFK/fullcatálogodelta/zeroDML-RCfullNOWAITboth;70protege→71admite/liveTcomMpresente econteúdoretirado70compatDOWNUP; opaq1–2coorte/live-erasedmixDOWNrefusebeforeDDL/rowsidem; legados69/70manualR5opaq-zerocutsinalterados efinallyhead. Rootintegra/DBtestserial, semstamp/excluirhistória/desabilitarguardasdenegócio (FR525–532;SC311–316).
- [x] T548 [US59] Principal integrarT544–547/conferir6OIDs2helpers2trig/FKRoot-CK/CERP14/OOreanchorliteral/replayportDomainpure/registryequivalente eexecutarcríticosserializadosANTEScorepushdeexclusão. Corrigirfalhasconcretas/registrarcomandos-evidências-limites em SDD/specs/017-data-lifecycle/verification.md, Scope8nãoDomain/ParentlocksNOWAIT/oldRR/contagensCOMMIT. SemsuíteinteiraUS1–58 (FR525–532;SC311–316).

## Phase 180 — gate, documentos e continuidade US59

- [x] T549 Executar complementoúnicoproporcional e registrar em SDD/specs/017-data-lifecycle/verification.md: focaislegado70-69/turnretention-Holdreplay/arch10/Ruff-formato/mypy/deps/dev71UPnormalcurrentcheck/API3x200/CLIhelpstatusreadonly/coldfullgraphpilot-worker-turnsemHTTP/registrysemSettings-I-O. Reusarcríticos, semfullrepo/testdocs/retentorDev/providerreal/pago/deploy (FR525–532;SC311–316).
- [x] T550 Atualizar README.md,docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE262 eSDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/cancelled-turn-contact-erasure.md comresultados/Scope8sameT-proof/Clockown/DAG/releasedHoldreplaysemnovafato/FK-CK-nullDown/registryfullcold/limitesclaros. AuxdocsMédio/RootSDDseparadosapósgate, nãoanteciparT551–552/IMP017todo/D04/conservaçãoespecífica/backups/FE/018G1/dispatchTo (FR525–532;SC311–316).
- [x] T551 Executar speckit-converge read/append-only contraSDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontes/códigoatuais; corrigirfora/repetiratélimpo/semGit-história-escritanessment-fasevazia; registrardepois/publicarconfirmarmain (FR525–532;SC311–316).
- [x] T552 Fechar somenteUS59 emSDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósgate-convergência-publicação econtinuarpróximoIMP017funcionalelegível comSpecKit, respeitando decisõesessenciais/dependências/fase/continuidadeautorizada (FR532;SC316).

Ordem543→{544auxSQL,545rootruntime-registry→546rootPG}→547auxmigapósfreeze→548integração-críticos-push→549gate→550docs→551converge→552fecho/continuidade.
MVPcadastroapóscoortecancelminimizada/conteúdoretirado/mesmoT-proof-replaysemRootContact;
releasedHreplaypreservaFR140, fullregistrycomposiçãopura. Doisagentes/rootúnicoDBtestcheckGit.
FR525–527→544–548;528–530→544–549;531→544–550;532→543–552;SC311–314→544–550;
315→544–550;316→543–552;AC1–8→544–550.22novasobrigações/deznovastarefas/seisprincípios.
Specad61709/plan76485a4confirmados/raiz../src/tests/migrations/feature017/main/semhooks.
Gate43US58nãoéaceiteUS59; nenhuma0071/código nestaetapa.


US59/T550 documentada BASE262 após corec273ce2/gatec111846 confirmados.42testes
DISTINTOSexecutadosPASSzero skips;dev-test0071/check0/API3x200/cincoCLIreadonly/cold
474-400-3x570FKs/87tabelas e registrysemSettingsconstruction-network-main PASS.
MesmoT/id/Scope8semRootContact/3cadastrosretirados comcoorteinteira jáminimizada e
conteúdoretirado; releasedHoldreplayFR140semnovofato/fallbackDeniedreadonly, Source
DAGclocks/OOreanchor0050/CERP14preservados. T551convergência/T552fecho pendentes;
D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/dispatchTo mantidos.


US59fechada apósconvergência `f62ebb2` publicada/confirmada.552/552tarefas/1292obrigações,
gate42executadosPASSzero skips/BASE262/head0071 e registryfull570/87tablespreservados,
semrepetirgatepor texto. Próximo técnico: conteúdo de respostas automáticas entregues/lidas, sem pedido ou encaminhamento,
minimização30/conteúdo180 eprova de transporte própria, Root/CI/callbackTo preservados.
Própria spec→plan→tasks→analyze antescódigo; nenhuma ABI nova congelada. D04/conservação
específica/backups/cópiasexternas/FE/018G1/dispatchTo mantidos, IMP017parcial.


## Phase 181 — análise e freeze US60

- [x] T553 [US60] Executar speckit-analyze estritamente read-only/hash em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/agent-reply-conversation-content.md:22novas/1314obrigações/R1074OIDs3helpers1guardoutputFK→K/3reasons/DAGmicrofases/readerClock/holdsnovo-vsproofhistórico/Down. Corrigirforaantescódigo, registrar depois em verification.md (FR533–540;SC317–322).

## Phase 182 — core vertical US60

- [x] T554 [P] [US60] AuxSQLExtraalto criar SOMENTE migrations/versions/0072_agent_reply_content.py revision0072_agent_reply_content/down0071_cancelled_turn_erasure conformeR107:4OIDs/backups reply_content_0071_(human_dispatch_live_source/messages-timestamptz TABLE7;captureuuiduuidbool;protecteduuiduuidtimebool;epochCompleteEpochbool),3helpersSTABLEagent_reply_turn_is_minimized(agent_turns)bool/agent_reply_dispatch_live_source(messages,timestamptz)TABLE7/agent_reply_retirement_is_terminal(agent_turns,conversation_retention_epochs)bool; protect_agent_turn_output_identity()VOLATILEtrigger+agent_turn_output_identity BEFOREINSERTORUPDATEOFoutput_message_idROW. FKoutputtriplaM→KRESTRICT/UQexistente; KlockFORUPDATENOWAITfirst/Mliveonlynewassignment/finishRRpreservado. 3reasonsmin30/ownT-scope-input-output-Dautomatic-OO-pilot-send-CBcanonical/semMemberfake/request/H/efeitoextra, humanbranchliteral. DAG R→DK→Ksindependentorder/bulk→D→Ms→I→E, terminalownEpochpendingRC/completedsemciclo-currentconfig-hold; Protectedholdsactive/malformed/future. Full71RCNOWAIT/0DMLbeforeDDL/DownnewRoroutputMmissingrefuse/legadoscompat e restore4exactOIDs. Semoutrosarquivos/DB/test/Git/filhos (FR533–539;SC317–321).
- [x] T555 [P] [US60] Principal alterar src/pousada/modules/agents/infrastructure/persistence/pilot_models.py(FKoutput→K), src/pousada/modules/conversations/domain/dispatch_retention.py(aliasesDispatchRetirement/DispatchSource puroscompatHuman), src/pousada/modules/conversations/application/use_cases/content_retention.py(usaraliasneutro), src/pousada/modules/conversations/domain/ports/turn_retention.py(outputas_ofdatetime), src/pousada/modules/conversations/application/use_cases/turn_retention.py(passClock.now), src/pousada/modules/conversations/infrastructure/persistence/turn_retention.py(fallbackMausentehandoffFalse ownterminalR+Ecompleted<=as_of/refsescopoexatas/TurnOutputState mínimo statusreal). SemMessagefake/portHTTPnovo/PII/writeralterado/defaultfixtureforçado/novoefeito (FR533–537;SC317–320).
- [x] T556 [US60] Principal criar tests/integration/test_agent_reply_content_retention.py com PG/Chroma/worker reais e model/embedding/gatewayfakeexplícitos: trêsfamíliasmodel_reply/policy_reply/model_availability-readonly por delivered/read canonicalcallbacks, fechar/30min2marcos/180desdebusiness+transport, apagarinput-output+D e selarI/mesmoT-R-K-E-RootCI/outputstatus/replaysemnovogeneration-send-callbackTo. Accepted/unknownreason/coortemixed/CBmissing-contradiction/futuremarker/late200→201/holdsactive-future-reviewoverdue/reservaexport protegem. WholecoverageantesprimeiraK, partialdeferredcommit/rollback/cancel/recovery/twocycles, rawnewoutputonretiredK/oldRR40001/livefinishRR/locksNOWAIT; readerJWTrevoke/tenant-currentaccess eprooftime. Nãofabricarautoria/produtor/qualificarfakescomoreal (FR533–538;SC317–321).
- [x] T557 [US60] AuxapósSQLfreeze criar SOMENTE tests/integration/test_agent_reply_content_retention_migration.py: catálogo4OIDs/ABIs/backups/3helpers+1triggerfn/1trigger/FKalvodelta/0DML-full71RCNOWAITboth;71protege→72admite semDML, DownnewautomaticR-outputMmissingrecusaantesDDL, liveoutputMcompat/legadoshuman49-cancel70/opaqueCER71compat/rowsidem/finallyhead. RootúnicoexecutortestsDB; semstamp/disableguard/excluirhistória (FR538–540;SC321–322).
- [x] T558 [US60] Principal integrarT554–557/conferirABI-DAG-coorte-ownEpoch/guardoutput-oldRR/readerprojection e executar críticosserializadosANTEScorepush. Registrarcomandos/saídas/fixes/limites em SDD/specs/017-data-lifecycle/verification.md; nãoafirmaraceiteantesPASS, complementarpendente honesto (FR533–540;SC317–322).

## Phase 183 — gate, documentos e continuidade US60

- [x] T559 [US60] Principal executar complementoúnicoproporcional, reutilizando críticos: focais legadoshuman/cancel70-71/finishRR/10arquitetura/Ruffformat/mypy/deps/dev72UPnormalcurrent-check/API3x200/5CLIreadonly/coldfull. Registrar em SDD/specs/017-data-lifecycle/verification.md; semfullreporepetido/retentorDev/modelreal/paid/deploy (FR539–540;SC321–322).
- [x] T560 [US60] Atualizar README.md/docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE264 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/agent-reply-conversation-content.md comcore/gate/cadastro-RootCI-Tpreservados/3families/lasttransport180/2markers30/readerrealstate/protocoloDAG/FKguardDown/limites. AuxdocsMédio7oficiais eRootSDDfronteiras apósSQL/gate (FR540;SC322).
- [x] T561 [US60] Executar speckit-converge read-only/append-only contra SDD/specs/017-data-lifecycle/spec.md/plan.md/tasks.md/fontes/código, semGit/escritanessment; corrigirfora/repetiratélimpo, registrarapós/publicarconfirmarmain (FR533–540;SC317–322).
- [x] T562 [US60] Fechar somenteUS60 em SDD/specs/017-data-lifecycle/spec.md/verification.md/docs/IMPLEMENTATION_LOOP.md apósconvergênciagatepublicados e continuar próximoIMP017elegível comSpecKit, preservandoD04/fiscalfinanceiro-reservasespecíficas/backups-cópiasexternas/FE/018G1 ecallbackToapósCER (FR540;SC322).

Dependências553→{554auxSQL,555rootruntime→556rootPG}→557auxmigapósfreeze→558critical/corepush→559gate→560docs→561converge→562fecho/continuidade.
MVP:conteúdo180 de input+replyautêntica entregue/lida/2markers30, RootCI/T/recibos
preservados. Doisagentes/rootúnicoDBchecktestGit, semterceirafrenterotina.
Cobertura:FR533–534→554–558;535→554–559;536–537→554–559;538→554–559;
539→554–560;540→553–562;SC317–320→554–560;321→554–561;322→553–562;AC1–8→554–560.
Spec111c620/plan a5e4478 remotosconfirmados;10novas/562total(552históricasx),22novas/
1314obrigações. Contexto017/main/semhooks/raizbackend../src-tests-migrations. Gates
anterioresnãoaceitamUS60; nenhuma0072/código/DB/teste destaetapa.


US60/T560: corefb97501/gate87be706 publicados/confirmados,41distintosPASS0skip,
BASE264. Trêsfamíliasmodel_reply/policy_reply/model_availabilityread-only comdelivered/
read, 2marcos30 e180lastbusiness/transporte; input+output/Dretirados/Isealed. MesmoT/
Scope/Root/Contact/CI/R/K/E/outputstatus preservados. FKoutput→K/guardNOWAIT efinishRR/
4OIDs3helpers/DAGownpending-completed/readerClock confirmados; CER/To mantidos.
Ruff1136/mypy1046/deps131/devtest72UPcheck0/API3x200/5CLIreadonly/cold474400570x3PASS.
Model/embeddings/gatewayFAKES; callbacksautomáticosNormalizedUpdateport, JWTHTTP/PG/
Chroma/worker reaislocais, nãoHTTPsigned/provedorreal nessespositivos.560/562tarefas/
1314obrigações; convergênciaT561/fechoT562 ainda pendentes, IMP017parcial e decisões
D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/ToapósCER preservadas.


US60 fechada apósconvergência `e935d46` publicada/remotoconfirmada.562/562tarefas/
1314obrigações/gate41executadosPASS0skip/BASE264/headdevtest0072; semrepetirtestepara
texto. Próximoelegível: agrupar respostasautomáticascanceladas antesPOST/rejeitadas
sincronamente/falha-cancel porcallbackcanônico, mesmas3famílias sempedido/H, incerteza
protegida. Produtoresreaisidentificados; própria spec→plan→tasks→analyze antescódigo,
semABI0073congelada. D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/ToapósCER
preservados. Auditorias12meses deTcancelopaq são outra frenteelegívelposterior, não
uma autorizaçãoimplícita deexpurgarprovas. IMP017permaneceparcial; continuarautorizado.


## Phase 184 — análise e freeze US61

- [x] T563 [US61] Executar speckit-analyze read-only/hash em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/agent-reply-terminal-content.md:22novas/1336inventário/8OIDs1helper/3CK2nullables/5runtimefiles/4formas-DAG/NULLtruth/oldRR-immutableDK/Down. Corrigirforaantescódigo e registrarapósverification (FR541–548;SC323–328).

## Phase 185 — core vertical US61

- [x] T564 [P] [US61] AuxExtraalto criar SOMENTE migrations/versions/0073_agent_reply_terminal.py revision0073_agent_reply_terminal/down0072 conformeR108.8OIDs/backups reply_terminal_0072_ exceto contact_erasure_0049_conversation_content_epoch_complete→reply_terminal_0072_epoch_complete_0049; outros7:agent_reply_turn_is_minimized/agent_reply_dispatch_live_source/agent_reply_retirement_is_terminal/human_dispatch_callback_is_canonical/conversation_content_outbox_is_settled/protect_dispatch_identity_key/retire_human_dispatch_identity. Assinaturas/RETURNS/volatilityliteral/OIDpreservados. Umhelperagent_reply_transport_activity(OO,Connection,uuidRoot,uuidM,uuidD,textSID,textStatus,timestamptzcreated,timestamptzassessment)SQLSTABLEtime. DropDKretired_sidCK/replaceRSIDCK-nullable/RstatusCKcombinaçãoouterISTRUE/2RcolunasSID-statusnullable. Fonte3famílias, cancelNoPOSTMcancel-DNULL-Ocancel/typedRejectMfailed-provider_rejected-DfailedsemSID-Oprocessed/CBfailedcancelSIDrealOwnOOprocessed-TODOSCBjson7hashcanonical/MAXclocks/codeINT4não-negativoDtestemunhado-semdivergência. Positivohuman/automatic72literal, sourcephaseRbeforeDK/Ksmixed/D-beforeM/I-last/terminalownEpochsemciclo-currentconfig/holds; SourceNoSIDcanceligualdadeNULLexplicit. DKguardretiredSIDNULL→NNvedadoantesearlyreturnsameEpoch, activeSIDassignmentlegítimo; RAFTER/DKguard/postD/nullsafeequalities. Leaf0049epochactual(backuprename0050)reusaTransport; public72Capture/Protected/Complete/SourceShim/RetirementSources/guardsR-Dispatch-deferred/outputFKguardinalterados. Full72RCNOWAIT0DMLantesDDL/DOWNnewnegativeRorNoSIDR/DKretiredNoSIDrefusebeforeDDL/legados72human-auto+71opaquecompat e restore8bodies/CK/NOTNULL/drophelperbacks. Semoutrosarquivos/testcheckDBGit/filhos (FR541–547;SC323–328).
- [x] T565 [P] [US61] Root alterar SOMENTE src/pousada/modules/conversations/domain/dispatch_retention.py e infrastructure/persistence/{dispatch_retention_models,dispatch_retention,outgoing,turn_retention}.py: R/Source/factoriesexplicitNullableSID/status/DispatchTerminalStatusLiteral4/keepHumanDeliveryStatusLiteral2compat; DomaincaseNoSID(statusNULL|failed), SIDreal(statusdelivered|read|failed|cancelled), invalidNNstatusNULLnega. Models2nullable/3CKexatosR108; reposSourceMappercastwidestatus, outgoing.retired_dispatchDKSID.is_not_distinct_from paraNoSIDreplay. ReaderCOALESCEstatusNULL→cancelled/providerConfirmedSIDNN/providerStatusNULLreal/O.statusreal/Clockas_ofownEcompleted, semMessage/errodiagnósticofake. Semnovoport/DDDaggregate/DTOHTTPCLI/composition/provider/producer alterado (FR541–542;545–547;SC323–326).
- [x] T566 [US61] Root criar tests/integration/test_agent_reply_terminal_retention.py, reusando fontesreaisUS60/collecting_flow/helpers semdefaultfakeforçado:6positivosrepresentativos(cancelantesPOST2famílias/rejecttipado2famílias/CBfailed-cancel2),30inputresult/180lastbusiness-transport/SIDNullnãoviraentrega/2M+Dretiradas/Isealed/R-T-RootCI-statuspreservados/replayPrepare-callbackNoSIDdeny/ownSIDTo-real-status/JWTcurrentrevocation. Unknown-timeout-5xx/OOfailed/CBoposto-future-pending/errorcodeDsemwitness-divergente/OOcancel-Mqueued/extraOO/holds/coortemixedprotegem. Partial/deferredcommit/cancel/2operators/oldRRDKeyNoSIDrestore/newSIDretiredNoSIDnega, somentecontagemconfirmada. CallbacknormalizedportvsSDK/HMACrealexplicitondeexecutado; model/embed/gatewayfake/PGChomra-controles-workerreais. Semcrossproduct12/testmirror/fornecedorpago (FR541–547;SC323–327).
- [x] T567 [US61] AuxapósSQLfreeze criar SOMENTE tests/integration/test_agent_reply_terminal_retention_migration.py: catálogo8OIDs/ABIs/exactbacks/1helper/3CK2nullables/fnsrestoinalteradas/0businessDML/full72RCNOWAITboth;72protected→73ready/DOWNNoSIDR+SIDfailed/cancelR/DKretiredSIDNULLrecusaantesDDL e linhasidem;72automatic-human deliveredread e71opaqueCancelled compatíveis/DOWNUP/finallyhead. Root únicoDB/test executor, semstamp/disableguard/excluirhistória (FR542;545–548;SC324–328).
- [x] T568 [US61] Root integrarT564–567 e conferir8OID1helper/NULLCK-truth/DKretiredimmutability/CodeCBwitness/ownEpochDAG/Down e executarcríticosserializadosANTEScorepush. Registrarcomandos/resultados/correções/limites em SDD/specs/017-data-lifecycle/verification.md; nãoalegaraceiteantesPASS, complemento ainda pendente honesto (FR541–548;SC323–328).

## Phase 186 — gate, docs e continuidade US61

- [x] T569 [US61] Root executar complementoúnicoproporcional e registrar SDD/specs/017-data-lifecycle/verification.md: focaispositive72read-delivered/finishRR/arquitetura/staticRuffformat-mypy-deps/dev73UPnormalcheck/API3x200/5CLIreadonly/coldfull. Reusarcríticos/legadosmig, semfullreporepetido/retentorDev/providerreal/paid/deploy (FR547–548;SC326–328).
- [x] T570 [US61] Atualizar README.md/docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE266 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/agent-reply-terminal-content.md comgatecore/3desfechos/SIDNULLlegítimo/4formas/30-180/RootCI-T-scopeproofstatus-preservados/8OID1helper/DKimmutability/CKDown/limites. AuxdocsMédio7oficiais eRootSDD emarquivosseparadosapósgate (FR548;SC328).
- [x] T571 [US61] Executar speckit-converge read/append-only contra SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md/fontes/código, semGit/história/escritaassessment; corrigirfora/repetiratélimpo/registrarapós/publicarconfirmarmain (FR541–548;SC323–328).
- [x] T572 [US61] Fechar somenteUS61 em SDD/specs/017-data-lifecycle/{spec,verification}.md/docs/IMPLEMENTATION_LOOP.md apósconvergênciagatepublicados, continuar017elegível preservandoD04/fiscalfinanceiroreservasespecíficas/backups-cópiasexternas/FE/018G1/ToapósCER (FR548;SC328).

Dependências563→{564auxSQL,565rootruntime→566rootPG}→567auxmigapósfreeze→568critical-corepush→569gate→570docs→571converge→572fecho/continuidade.
MVP6positivosrepresentativos/4formasdo3desfechos/3famílias, SIDausentelegítimosem
fabricarconfirmação/mesmos30-180/RootCI-Tmantidos. Doisagentes/principalúnicoDBchecktestGit.
CoberturaFR541–542→564–568;543–544→564–569;545–547→564–569;548→563–572;
SC323–326→564–570;327→564–571;328→563–572;AC1–8→564–570.22/22novasobrigações.
Speced68d1c/plan57d3cb6 remotosconfirmados;572tarefas/562históricasx/contexto017/main/
semhooks/raizbackend../src-tests-migrations. Nenhuma0073/código/DB/testenestaetapa.


US61/T570: core98b2e0e/gate51e4268confirmados/BASE266/36distintosPASS0skip, devtest73.
3desfechosterminais nasfamíliasmodel-policy-availabilityreadonly semH/request,2marcos30/
180lastbusiness-transporte; retiram2M/D e selamI, preservamT-RootCI-Scope-RK-E/status.
SIDausentelegítimo/NãoEntrega/nullableR10semnovoPII, DKretiredSIDimmutable/8OIDs1helper/
3CK2nullables/provaNULLsafe-DAG/readerClockreal/callbackTo/CERprotegidos. Ruff1139/
mypy1048/deps131/devUPcheck0/API3x200/5CLIreadonly/cold474400570x3PASS. Model/embed/
gatewayFAKES;NormalizedUpdateportnãoHMACpositivosauto; PG-Chroma-worker-controle-JWT
reaislocais.570/572tarefas/1336obrigações; T571converge/T572fecho pendentes, IMP017
parcial/D04-fiscalfinanceiroreservas-backups-cópiasexternas-FE-018G1-ToapósCER mantidos.


US61fechada apósconvergência `6570248` publicada/remotoconfirmada.572/572tarefas/
1336obrigações/gate36PASS0skip/BASE266/devtest0073. Semrepetirtestesparadocs. Próximo
bloco próprio: auditoriasde minimização/criação-liberaçãoHoldTcancelopaqUS59/CERcomplete,
12mesesUTCdeCadaFato;3formascomprováveisjuntas, semalterarT/CER/H/I/O/K/E nemcronômetro.
CanonicalfatoédistintodeParentEnded/semCurrentRole/auditirmã oucontagensCERrecalculadas.
Próprias spec→plan→tasks→analyze antes0074/código. SemABI nova congelada; D04/fiscal/
financeiro/reservasespecíficas/backups/cópiasexternas/FE/018G1/ToapósCER mantidos. IMP017
parcial; continuidadeautorizada semnovaaprovação ouparadapormarco.


## Phase 187 — análise e freeze US62

- [x] T573 [US62] Executar speckit-analyze readonly/hash em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/opaque-turn-audit-retention.md:22novas/1358inventário/R1093OID1helper45→48/OwnAuditraw-match/2-5-2strings/Canonical≠ParentEnded/CERfixedclock/12UTCcalmo/Downqualquercategoria. Corrigirforaantescódigo e registrarapósverification (FR549–556;SC329–334).

## Phase 188 — core vertical US62

- [x] T574 [P] [US62] AuxExtraalto criar SOMENTE migrations/versions/0074_turn_audit_retention.py revision0074_turn_audit_retention/down0073.3OIDs support_audit_is_target(audit_events)SQLIMMUTABLEbool/is_canonical(audit_events,timestamptz)PLPGSQLSTABLEbool/grant_ended(audit_events,timestamptz)SQLSTABLEbool, backups turn_audit_0073_{is_target,is_canonical,grant_ended} exactbody/header/OIDpreservados. 1helperagent_turn_audit_proof(audit_events,timestamptz)PLPGSQLSTABLETABLEcanonical-parent_endedboolbool,3paresexclusivos45→48/noinvalidfallback/45legacydelegateverbatim. OwnAuditid-rowfields/details::textexactstoredantesDELETE/ignorarKey.retired/rawJSONobjectuniqueDecoded2-5-2keysallstringsantesjsonb/NULLactors/UUIDcanônico-semcastarbitrário/clockfinite. MinTinput-result-bothflagsmarkerEquality>=1true/etapairmãopcional;Hcreate-reviewUTCisoactual/futureReviewpermitida/releaseexato/operatorlabelnãoUser/currentRolestatusirrelevante. LiveTcancelcontext_changednoeffects permitecanonicalHantesminCER/Parentfalse; opaqderiveK-E-CERcomplete e71opaqueHelperclockCER.erasedAtfixoparacanonical/ParentEndedCER.erasedAt<=assessment, semSourceReadyComplete/auditirmã/recontagemCERP/novoPII. Full73RCNOWAIT0businessDMLbeforeDDL/DownANYAuditReceipt-Hold-KeyretiredrefusebeforeDDL/legacy73data-cancel71compat. 0runtime-port-schema-trigger-FK-UQ-model-producerdelta. Semoutrosfiles/testcheckDBGit/filhos (FR549–555;SC329–334).
- [x] T575 [P] [US62] Root criar tests/integration/test_opaque_turn_audit_retention.py reusandoPG/Chroma/workersUS58-59/RetainTurns30/Hadmincreate-release/content180/CERopaque/SupportAuditexecutor38.3famíliasmininput-only/result-only/bothmarkers/Hcreate+release, own12UTCcalmo±1us/latepurge/holdsourcebeforeCERcanonicaltrueparentfalse/RrecordedantesER eownAuditHoldreviewoverdue/ReleasedHreplayFR140/Userdisabled/coorte2T/siblingapagadaseminvalidarT-H-CER-I-O-K-E. NegativeRawJSONdecodedduplicateescape-extra-types/foreignUUIDactors/forgedcomposite/future/proofincomplete/othercauseeffects/holds protegem. OwnAuditlock-busy/oldRRrestore/rollbackpartial-deferred-COMMIT-cancel/twocyclesconfirmed/replay0 audit-cad-effect. SemfakeMember/producerforçado/SID-PIIhashnovo/port-runtimealterado; modelo/embed/gatewayfakesversusPGChroma-controles reais eHMACsóseexecutado (FR549–555;SC329–333).
- [x] T576 [US62] AuxapósSQLfreeze criar SOMENTE tests/integration/test_opaque_turn_audit_retention_migration.py:catálogo3OIDs/headerABIvolatility/exactbacks1helper/45→48/semoutrosOIDs-schema-trigger-FK-DML/full73RCNOWAITboth/73protected→74ready semdatarewrite. DOWNANYauditReceipt/hold/KeyretiredqualquercategorianegaantesDDL/rowsidem, legacy73autoNoSID-negative e71cancelopaque semessas3testemunhascompat/DOWNUP/finallyhead. RootúnicoDB/test executor; semstamp/disableguard emnegócio/excluirhistória (FR550;552–556;SC330–334).
- [x] T577 [US62] Root integrarT574–576/inspecionar3OID1helper eproofDAGclock/JSONraw/ScopeOwnAudit-TH-CER/siblingindependence/Down e executar críticos serializadosANTEScorepush. Registrarcomandos/resultados/correções/limites em SDD/specs/017-data-lifecycle/verification.md; complementarpendente honesto/semalegaraceiteantesPASS (FR549–556;SC329–334).

## Phase 189 — gate, documentos e continuidade US62

- [x] T578 [US62] Root executar complementoúnicoproporcional e registrar SDD/specs/017-data-lifecycle/verification.md: focaislegados45audit/arquitetura/Ruffformat-mypy-deps/dev74normalUPcheck/API3x200/5CLIreadonly/coldfull; reusarcríticos, semfullrepo/retentorDev/providerreal/paid/deploy (FR555–556;SC333–334).
- [x] T579 [US62] Atualizar README.md/docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE268 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/opaque-turn-audit-retention.md comcoregate/3auditorias45→48/12mesesCadaFato/CanonicalvsParentEnded/CERclockfixo/3OID1helper/0runtime-schema-port/independênciaT-H-CER-provas eDownconservador. AuxdocsMédio7oficiais/RootSDDseparadosapósgate/semrepetirmatriznos7lugares (FR556;SC334).
- [x] T580 [US62] Executar speckit-converge read/append-only contra SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md/fontes/código, semGit/história/escritaassessment; corrigirfora/repetiratélimpo e registrarapós/publicarconfirmarmain (FR549–556;SC329–334).
- [x] T581 [US62] Fechar somenteUS62 em SDD/specs/017-data-lifecycle/{spec,verification}.md/docs/IMPLEMENTATION_LOOP.md apósconvergênciagatepublicados, continuar017elegível semnovaaprovação preservandoD04/fiscalfinanceiroreservasespecíficas/backups-cópiasexternas/FE/018G1/ToapósCER (FR556;SC334).

Dependências573→{574auxSQL,575rootPG}→576auxmigapósfreeze→577critical-corepush→578gate→579docs→580converge→581fecho/continuidade.
MVP3famíliasAuditjuntasdeTcancelopaq/12mesesCadaFato, provasParentEnded-CERP-T-H-I-O-K-E
intactas.9novas/nãoprecisaTaskRuntime:0runtime-schema-portdelta. Doisagentes/rootúnico
DBchecktestGit. CoberturaFR549–550→574–577;551–553→574–578;554–555→574–578;
556→573–581;SC329–332→574–579;333→574–580;334→573–581;AC1–8→574–579.22/22novas.
Specac3e69b/plan15155d9remotosconfirmados;581tasks/572históricasx/contexto017-main/
raiz../migrations-tests/semhooks. Nenhuma0074/código/DB/teste donovobloconestaetapa.


US62/T579: coref5a708c/gate3da426fconfirmados/BASE268,18DISTINTOSexecutadosPASS0skip+
10arquiteturaUS61reutilizados(0src/testarchdelta).3familiasAuditOwnminT/Hcreate-release
45→48/12UTCcalmoCadaFato/Canonical≠ParentEnded-CERclockfixo/siblingsindependência,
T-H-CER-I-O-K-Eidem/releasedHoldFR140semnovofato/Downconservador.3OIDs1helper0runtime-
port-schema-novaPII, RootHistoryFactsomente. Ruff1142/mypy1050/deps131/devtest74check0/
API3x200/5CLIreadonly/cold474400570x3PASS.579/581tasks/1358obrigações;T580conveT581fecho
pendentes. Model/embed/gatewayfakes/PGChroma-worker-controlesreaislocais/InboxRepository
nãoHTTPsigned, D04-fiscalfinanceiroreservas-backups-cópiasexternas-FE-018G1-ToapósCER
mantidos; IMP017parcial/semproduçãovalidada.


US62fechadaapósconvergência `a23f38f` publicada/remotoconfirmada.581/581tarefas/1358
obrigações/18executadosPASS0skip+10archUS61reusados/BASE268/devtest74. Nenhumtesterepetido
paradocs. Próximorecortepróprio: cadastroapósrespostasNoSIDcomcancelpréPOST/rejecttipado,
3famíliassemH-request/2marcos30/conteúdojáretirado180; CERPexistente/Scope8/recibosmesmos
semPIIextra, SIDNNcontinuaprotegidoparaTo. PesquisaidentificoubarreirastécnicasnoSENDOO,
ordemEpoch→OO→K→R/guardsGettersReplay; própria spec→plan→tasks→analyze antes0075/código,
semABI congelada. D04/fiscalfinanceiroreservasespecíficas/backups-cópiasexternas/FE/
018G1/ToapósCERcomSID mantidos, IMP017parcial/continuarautorizado.


## Phase 190 — análise e freeze US63

- [x] T582 [US63] Executar speckit-analyze readonly/hash em SDD/specs/017-data-lifecycle/{spec,plan,tasks,research,data-model}.md/contracts/no-sid-reply-erasure.md:22novas/1380inventário/9OIDs3helpers/nullableR-2CK-2FK/7runtimefiles/DAGmicrofases/Down. Corrigirfora antescódigo/registrarapósverification (FR557–564;SC335–340).

## Phase 191 — core vertical US63

- [x] T583 [P] [US63] AuxExtraalto criar SOMENTE migrations/versions/0075_no_sid_reply_erasure.py/down0074 conforme R110:9OIDs exactbackups reply_erasure_0074_ ealiasleafepoch_complete_0056/3helpersagent_reply_queue_audit_is_canonical(audit_events)PLPGSQLSTABLEbool eagent_reply_no_sid_has_completed_trigger(agent_turns)SQLSTABLEbool eagent_reply_no_sid_is_opaque(uuid,uuid,timestamptz,uuid)PLPGSQLSTABLEbool. NullableRRoot/subjectCK/live3FKdeferred/stable2FK/TbindingCK sóopaqreply3famíliasNoSIDpreCancel-rejecttipado/wholecohort/2min30-180/Scope8. GuardaTcedo→Audits→EpochantesOO→pilotSENDOOcomKlive→K-Hlegados→Rporúltimo→cadastrocomplete. Liveprova73terminal e R-DK-NoSID/holdsrelease, opaqueK-I-E-CER-R-DK-OOssemciclo/SENDleaftransport73pendingownRC/oucomplete semTurnhelper→ciclo. LockSourcesR/DKmesmoM-Dausentes/BEFORERprova transiçãodireta+afterdeferredexisting/full74RCNOWAITboth0businessDML/DownANYRRootNULLouTRootNULLoutputNNnegaantesDDL/legacy74liveNoSID+71cancelopaqcompat. AuditAssociation9ºwrapperexcluisóOwnQueueCanonicalraw1sourceautomaticsemPII/collisionRoots ecompleted_sourcesexceptsqueueonlyexplicitMessageKeyclause/nenhumoutroOID/runtime/test/DB/check/Git/filhos (FR557–563;SC335–340).
- [x] T584 [P] [US63] Root alterar7runtimefiles: src/pousada/modules/agents/infrastructure/persistence/{turn_retention_models,turn_retention}.py (CKbinding e releasedHoldWHERE cancel71 ORreply75), conversations/domain/ports/outgoing.py, application/use_cases/dispatch.py, infrastructure/persistence/{dispatch_retention_models,dispatch_retention,outgoing}.py (metadataRnullable2CK2FK/mapperrecusaRootNULL/retired_dispatchRootNN/typedboolis_reanchored_dispatchexactIDs-ownCERmodeNULL/PrepareearlyNoneantesRootlock). NenhumDomainRootfake/HTTPDTOCLI/produtoralterado/ToSIDNNrelaxado,2unitfakescompat em tests/unit/{test_outgoing,test_delivery}.py (FR558–561;SC336–339).
- [x] T585 [US63] Root criar tests/integration/test_no_sid_reply_contact_erasure.py reusandoUS61terminal_reply/US59erase-Hhelpers e produtores reais;6representativos3famílias×2desfechos/30-180/CERP14-TsameScope8-R9facts-K-I-E-DK-OOs/Preparecanonicalno-send-oldRootdeny/callbackNoSIDdeny/JWTcurrent/Hactiveprotege-releasedFR140replay. MixedSIDunknowncohort/future/proofincomplete/extraOO/ownbijeção/oldRR-T-Rrestore/partial-COMMIT-cancel/confirmedcounts/repeatedcycle/siblingAuditindependence. Model-embed-gatewayfakesvsPG-Chroma-worker-controls reais/HMACsóseexecutado; semcrossproductexcessivo (FR557–563;SC335–339).
- [x] T586 [US63] AuxapósSQLfreeze criar SOMENTE tests/integration/test_no_sid_reply_contact_erasure_migration.py:9OIDsexactheaders-backups3helpers/DDLonly1nullable2CK2FK/outrosOIDstriggersidem/0businessDML/fullRCNOWAITboth/74protected→75eligible/DownRRootNULLouTopaqoutputNNrefusebeforeDDL/legacy74liveNoSID+71cancelopaqcompat/finallyhead. RootúnicoexecutorDB/check/test/Git; semstamp/disable/excluirhistória (FR558;563–564;SC336;340).
- [x] T587 [US63] Root integrarT583–586, inspecionarABI9+3/metadata-guardmicrofases/ownDAG/NULLtruth/Down e executarcríticosserializadosANTEScorepush. Registrarcomandos-resultados-correções-limites em SDD/specs/017-data-lifecycle/verification.md; complementarpendente honesto (FR557–564;SC335–340).

## Phase 192 — gate, documentos e continuidade US63

- [x] T588 [US63] Root complementoúnicoproporcional legados73SIDnegative/71cancelCER/74audit/currentfinishRR/arquitetura/unitoutgoingdelivery/Ruffformat-mypy-deps/dev75UPnormalcheck/API3x200/5CLIreadonly/coldfull; reusarcríticos, semfullreporepetido/retentorDev/providerreal/paid/deploy. Registrar SDD/specs/017-data-lifecycle/verification.md (FR559–564;SC336–340).
- [x] T589 [US63] Atualizar README.md/docs/{DESIGN,schemas,roadmap,DATA_POLICY,DECISIONS,IMPLEMENTATION_LOOP}.md BASE270 e SDD/specs/017-data-lifecycle/{spec,plan,data-model,data-inventory,quickstart,verification}.md/contracts/no-sid-reply-erasure.md comcoregate/NoSID2desfechos3famílias/Scope8-RRootNULL/CERP14-DAG/9OID3helper7runtime/Down/limites. AuxdocsMédio7oficiais eRootSDDseparadosapósgate (FR564;SC340).
- [x] T590 [US63] Executar speckit-converge read/append-only contra SDD/specs/017-data-lifecycle/{spec,plan,tasks}.md/fontes/código semGit/história/escritaassessment; corrigirfora/repetiratélimpo/registrarapós/publicarconfirmarmain (FR557–564;SC335–340).
- [x] T591 [US63] Fechar somenteUS63 em SDD/specs/017-data-lifecycle/{spec,verification}.md/docs/IMPLEMENTATION_LOOP.md apósgate/convergênciapublicados, continuar017elegívelsemparadapormarco preservandoD04-fiscalfinanceiroreservas-backups-cópiasexternas-FE-018G1-ToSIDNN (FR564;SC340).

Dependências582→{583auxSQL,584rootruntime→585rootPG}→586auxmigapósfreeze→587critical-corepush→588gate→589docs→590converge→591fecho/continuidade.
MVPcoorteNoSID2desfechos3famílias/CERexistente/Scope8/R9facts/ReplayssemRootfake.2agentes
rootúnicoDB-check-test-Git.10novas/591total/581históricasx/1380obrigações. Cobertura
FR557→583,585–588;558–561→583–588;562–563→583,585–588;564→582,587–591;
SC335–339→583–589;340→582–591;AC1–8→583–589.22/22novas100%. Specf38684e/plan3016aba
remotosconfirmados/017-main/backendnopai/semhooks. Nenhuma0075/código/DB/teste ainda.

## Aceite do roadmap — preservação na suspensão

- [x] T592 Comprovar que suspender o tenant conserva a mesma reserva confirmada, seus itens e as alocações reservadas. Atualizar a linha correspondente no [mapa de aceite](aceite-roadmap.md).

## Aceite do roadmap — descarte pós-carência das simulações

- [x] T593 Expor as projeções de elegibilidade nos repositórios de encerramento e simulações. Coordenar consulta, seleção limitada, rechecagem e retirada em `composition/closure_disposal.py`.
- [x] T594 Ligar o executor ao subcomando `closures` em `data_retention_cli.py`. Verificar limite temporal, isolamento, hold, rollback, replay e ausência de conteúdo nos resultados. Registrar a cobertura desta classe no mapa de aceite.

- [x] T595 Garantir no worker de exportação que o instante efetivo de reservar e publicar a cópia respeita a carência. Cobrir a travessia do limite e a remoção do último ZIP autorizado pelo worker de limpeza. Atualizar a evidência de cópia local no mapa da IMP-017.

- [x] T596 Restabelecer a prova de preservação de registros em `tests/integration/test_turn_retention.py` e conferir as fronteiras de resposta, encaminhamento, impedimento durante encerramento e rollback do retentor existente. Vincular o resultado à cobertura de snapshots no mapa do piloto.

- [x] T597 Aplicar o prazo de encerramento à elegibilidade existente e preservar o vínculo ao consentimento no domínio, modelo, persistência e migration 0076.
- [x] T598 Verificar o caminho do piloto com resposta entregue, a recusa de consentimento prematuro, os impedimentos e a reversão compatível da migration. Registrar o limite do aceite no mapa da IMP-017.

- [x] T599 Reproduzir o encaminhamento sem fonte com aviso entregue e encerramento autorizado. Aplicar o prazo do encerramento às cópias conversacionais desse atendimento resolvido e preservar a prova de efeitos do turno.
- [x] T600 Verificar a retirada real das mensagens e do conteúdo da inbox, a indisponibilidade do texto do hóspede, o replay do aviso e os impedimentos. Registrar quais fatos técnicos permaneceram, a reversibilidade do schema compatível e o limite alcançado no aceite.

- [x] T601 Comprovar com dados de reserva e valores existentes que o encerramento e os retentores operacionais preservam os registros integrais. Delimitar o resultado às categorias materializadas no backend.
- [x] T602 Implementar a retirada cadastral elegível e a resposta idempotente ao aviso tardio assinado com SID correspondente, exercitando a entrada HTTP e a persistência real.
- [x] T603 Vincular a FAQ v1 aprovada à sua versão publicada, executar o descarte pós-carência das cópias permitidas e comprovar retirada, isolamento e retomada pelos mecanismos do piloto.
- [x] T604 Retirar o cadastro do encaminhamento sem fonte já fechado pela equipe, com aviso entregue e encerramento vigente. Verificar ausência do telefone, precedência de impedimentos, prova técnica e repetição do webhook pelo mesmo caminho de T602. A exposição demonstrada no caso de T599–600 impede o aceite de descarte do roteiro G1.
- [x] T605 Acionar automaticamente a FAQ previamente identificada no executor habitual. Comprovar que o mesmo processo respeita a carência e reconhece o progresso após reinício. Reutilizar a prova da 0079 para retirada efetiva e preservação do documento vizinho. O acionamento manual posterior ao prazo impede o aceite do descarte automático da D-06.
