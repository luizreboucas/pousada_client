# Quickstart — IMP-017 parcial, recortes e verificação

Executar na raiz do backend, pai de SDD. Python3.12, uv/dependências frozen,
PostgreSQL real com base descartável `pousada_test` e Chroma dedicada na porta58000.
Preparação dos serviços em [README](../../../README.md#backend-local). A Chroma de
desenvolvimento8001 não atende às guardas dos testes. Dados sintéticos, sem contas reais,
provedores, mensagens ou LLM. As fixtures aplicam o histórico até a revisão head (atualmente 0067_handoff_manual_history).

```bash
uv sync --frozen
unset POUSADA_DATABASE_URL
export POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test
export POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000
uv run --no-sync pytest -q tests/unit/test_data_requests.py tests/integration/test_data_requests.py tests/unit/test_support_access.py tests/integration/test_support_access.py
uv run --no-sync pytest -q tests/integration/test_export*.py tests/unit/test_export*.py tests/architecture tests/integration/test_metadata.py
uv run --no-sync ruff check .
uv run --no-sync ruff format --check .
uv run --no-sync mypy src tests
uv run --no-sync pytest -q --tb=short -x
uv pip check
```

Gate histórico US11: **2368 aprovados, zero skips**, PostgreSQL17/Chroma1.5.9 reais,
784,68s/25warnings; Ruff/formato843, mypy792 e131 dependências compatíveis. Alembic na
base de desenvolvimento: upgrade até0033, current=head e check sem operações novas.
Gates anteriores:US10/2309/720,81s,US9/2213/689,72s,US8/2163/662,54s,US7/2111/667,95s,US6/2107/594,75s,US5/2066/587,54s eUS4/2024/571,92s;CLI do worker `--status`/`--once` iniciou fria no marcoUS4,
sem trabalho pendente. Detalhes, tentativas corrigidas e limites em
[verification.md](verification.md).

## Pedidos e suporte

Os comprovantes de exportação/encerramento em `/data-requests` continuam
`awaiting_policy`, sem disparar jobs;201 cria/200 replay e GET até2 itens. O fluxo de
exportação executável abaixo é independente. [Contrato legado](contracts/http.md).

Suporte usa roster administrativo explícito e concessões do proprietário/gestor até2h.
O operador usa JWT próprio sem membership fictícia; perfil,catálogo,solicitações/reservas,versões de conhecimento e canais individuais
exigem categorias distintas. Revoke/expiry/disable impedem novas leituras;
disable→enable não revive
grants. Auditoria antecede bytes. [Contrato de suporte](contracts/support.md).

## Exportação privada

Prefixo `/api/v1/tenants/{tenant_id}/exports`, com JWT do proprietário atual:

1. `POST /confirmations`: senha e `purpose=request_confirmation`; resposta201 com prova
   opaca de até5min. Senha/token devem ser tratados como segredo, sem logs.
2. `POST`: `client_request_key` UUID, `confirmation_id`, `confirmation_token`.
   201 cria/200 repete o mesmo pedido com a mesma prova; não renova prazo.
3. Worker padrão processa o evento; `GET /{job_id}` consulta metadata sem conteúdo.
   Preparação até7dias, READY somente com cobertura/integridade dentro dos limites.
4. Nova confirmação com `purpose=download_confirmation` e `job_id`; depois
   `POST /{job_id}/download-access` com a prova emite ticket≤24h, limitado à cópia7dias.
5. `GET /{job_id}/download` com JWT e headers `X-Export-Ticket`/`X-Export-Token` entrega
   ZIP privado depois do commit da auditoria. Não colocar segredo em URL.

As provas integradas exercitam os oito módulos, duas empresas/pousadas, arquivo original
e mídia indisponível, manifesto/CSV/JSON, isolamento, transferência pública de propriedade,
roles negados, hold e suspensão comercial explícita. Testes controlam perda de claim/ACK,
retry, expiração sem worker, watchdog após esgotamento e escrita tardia após selagem.
Uma constraint deferred real falha no COMMIT após preparar o arquivo: HTTP500 sem ZIP,
auditoria/token revertidos; a mesma credencial funciona após remover a falha de teste.

Configurar na API/worker (defaults em [.env.example](../../../.env.example)):

```dotenv
POUSADA_EXPORT_ROOT=.private-exports
POUSADA_EXPORT_MAX_ROWS=10000
POUSADA_EXPORT_MAX_BYTES=67108864
POUSADA_EXPORT_CLEANUP_RETRY_SECONDS=3600
```

Root deve ser separado de `POUSADA_FILE_ROOT`; permissões0700/0600. Limites máximos
100000 linhas/256MiB; exceder falha o pacote, sem publicação parcial. Os eventos de
limpeza apagam somente cópias, preservando tombstones/locks mínimos e todos os originais.
O intervalo de recuperação de60..86400s não altera o prazo da cópia.

Com configuração protegida do banco/identidade, iniciar/verificar o worker:

```bash
uv run --no-sync python -m pousada.worker --status
uv run --no-sync python -m pousada.worker --once
```

Administração confiável pode executar `uv run python -m pousada.exports set-policy
--tenant-id UUID --mode MODE --reason CODE --actor LABEL`; os valores são parâmetros,
sem tokens. Modos normal/commercial_suspension/security_hold/legal_hold. Exceção comercial
explícita libera somente exportação, mantendo acesso geral suspenso; holds negam.

[Contrato HTTP](contracts/export.md), [projeções](contracts/export-data.md),
[modelo](data-model.md), [inventário](data-inventory.md).

## Limites do recorte

A política operacional BASE147 está aprovada. Outros leitores de suporte,
encerramento/descarte de negócio ainda pendem de implementação; retenções específicas
fiscais/financeiras/documentos de reserva aguardam validação antes do respectivo descarte.
Estes recortes não concluem017 nem liberam018/G1, frontend ou operação real de fornecedores.

## US5 — catálogo individual implementado e verificado

Executar `uv run --no-sync pytest -q tests/integration/test_support_catalog.py
tests/unit/test_support_access.py tests/architecture tests/integration/test_metadata.py`.
O arquivoUS5 tem41provas;gate focal combinado com pedidos/perfil/exportação e arquitetura
teve139PASS/65,03s. Comprovados nova concessão property_catalog por proprietário/gestor,
os três tipos individuais, future/archived, duas empresas/pousadas, categoria cruzada
negada, mesma key/revoke, JWT/epoch/auth_version/expiry e espera real por revoke/disable/
auth_version. Falha deferred real no COMMIT retornou500 sem cadastro/audit parcial;
depois de remover o trigger de teste a mesma requisição funciona. Somente IDs no audit,
nenhum writer/list/export e tabelas de negócio intactas nas provas.
Migration0029:upgrade preserva grantperfil, rejeita categoria livre;downgrade recusa
catálogo mesmo revogado, aceita somente perfis e retorna head. Lint/tipos/fullPG/Chroma/
devcheck aprovados no gate2066. Conceder `scope:property_catalog` pelos endpoints existentes;
operador usa GET`/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/catalog/{kind}/{item_id}`
com `kind` resource_type/resource/service e JWT próprio. Referências não são expandidas.
[Contrato](contracts/support-catalog.md).

## US6 — solicitações/reservas individuais implementadas e verificadas

Executar `uv run --no-sync pytest -q tests/integration/test_support_reservations.py
tests/unit/test_support_access.py tests/integration/test_support_catalog.py tests/architecture
tests/integration/test_metadata.py`. ArquivoUS6com40provas,regressão conjunta180PASS88,84s.
Comprovados PostgreSQLreal/JWT,dois tipos/estados terminais,duas
pousadas/empresas,categorias independentes,termos com sentinelas técnicas excluídas,
reauthorize após espera/expiração,auditCOMMITreal semconteúdo e zero alterações de negócio.
Guarda0030recusa grants ativos/revogados/expirados;restauração0029preserva perfil/catálogo.
Dois COMMITsdeferred reais negaram conteúdo/audit parcial,snapshot de negócio intacto.
FullPG/Chroma/lint/tipos/dev0030check aprovados no gate2107. Usar scopeproperty_reservations
e GET`/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/reservations/{kind}/{item_id}`,
kindrequest|booking,JWToperador. Sem list/writer/confirm/cancel/export ou fontebrutatermos.
[Contrato](contracts/support-reservations.md). Gate2066 permanece histórico anterior.

## US7 — identidade após espera implementada e verificada

Executado `uv run --no-sync pytest -q tests/integration/test_support_identity.py
tests/integration/test_support_access.py tests/integration/test_support_catalog.py
tests/integration/test_support_reservations.py tests/architecture`:130PASS/72,29s.
Três categorias aguardam UPDATEusersauth_version,blockerPGobservado antescommit;JWTantigo
nega sem conteúdo/audit e novo login lêmesmo grant. Expiry durante getperfil também nega.
Quatro provas novas repetidas:4PASS/6,07s. Lint/tipos/fullPGChroma/dev0030check aprovados
no gate2111;convergência limpa (127obrigações,36decisões,6princípios,76tarefas). Gate2107é histórico anterior.
[Contrato implementado](contracts/support-identity.md).

## US8 — versão individual de conhecimento implementada e verificada

Executado tests/integration/test_support_knowledge.py com suporte existente,
arquitetura/metadata/migrations:195PASS/107,62s,50provas de knowledge. Texto manual e
upload sem bytes,versão scoped de
mesmo documento,globais/DELETED/foraescopo negados,arquivado/versão antiga diagnosticáveis,
replay/revoke/epoch/TTL/JWTatual/esperaPG,expiry durante leitura eCOMMITdeferred real sem
conteúdo. Campos internos/sentinelas ausentes;nenhum dado de negócio ou fila alterado.
Lint/tipos/fullPGChroma/Alembicdev0031check aprovados no gate2163;convergência limpa (147obrigações/45decisões/6princípios/86tarefas).
T086 corrigiu assinatura de SystemClock em processo frio:regressão HTTP/OpenAPI em
subprocesso sem overrides,semqueryargs/kwargs. Gate2111 é histórico anterior àUS8.
[Contrato implementado](contracts/support-knowledge.md).

## US9 — canal individual implementado e verificado

Executado `uv run --no-sync pytest -q --tb=short -x tests/integration/test_support_channels.py`: **49PASS/32,94s**.
Regressão anterior de suporte/arquitetura/metadata:214PASS116,13s;fundação/migrations81PASS42,61s.
Comprovados conexão atual/ausente/falha/desconectada,última
versão do ambiente correto,querycliente semautoridade,2empresas/pousadas/global,categorias
 egrants preservados,TTL/epoch/versão/esperaHTTPobservada/auditantesbytes. COMMITdeferred
 real falha semconteúdo/audit parcial;projeção não tem campos privados e negócios intactos.
Lint/tipos/fullPGChroma/Alembicdev0032check aprovados no gate2213;convergência limpa (167obrigações/53decisões/6princípios/95tarefas).
Quatro waitsHTTP reais:revogar/desabilitar/trocar sessão negam;desconectar mostra estado
atual semreativar. Dois COMMITsdeferred(com/sem conexão) falham sem conteúdo/audit parcial.
Gate2163 permanece histórico anterior. [Contrato implementado](contracts/support-channels.md).

## US10 — implementada e verificada

`tests/integration/test_support_conversations.py`:95PASS/70,50s,PostgreSQL/JWT/HTTP reais.
Boolbridge sem conexão/segredo,conversa e mensagem inbound/internal/outbound/media/closed/
human,global/foraescopo/origem incompatível,6categorias/TTL/epoch/JWT/revoke cobertos.
SeiswaitsHTTP observados noPG eexpiry depois do port nosdoisGETs. DuasfalhasCOMMITdeferred
reais impedem conteúdo/audit parcial;controle/filas/mensagens intactos e comandosnormais
válidos negados. Lint/tipos/fullPGChroma/Alembicdev0033checkPASS no gate2309.
Convergência limpa:189obrigações/62decisões/6princípios/105tarefas. [Contrato implementado](contracts/support-conversations.md).


## US11 — implementada e verificada

`tests/integration/test_closure_readiness.py`:59provas próprias,integradas no gate2368.
Nove indicadores/terminais/duasempresas/váriaspousadas,confirmed antigo e deadlinevencido;
ownerJWT/roles/contas/tenant,3waitsHTTP observados(transferência/auth_version/pilot),query
sem autoridade,4mudanças depoisport,erro cada port semparcial e snapshotalltables/audit/
pedidos intactos. Relatório vazio/legacyreceipt não executa ação. False não substitui
versão inteira0 válida. Ruff/formato/mypy/arquitetura/metadata/fullPGChroma eAlembicdev0033
checkPASS. Convergência limpa:209obrigações/70decisões/6princípios/116tarefas. [Contrato implementado](contracts/closure-readiness.md).


## US12 — implementada e verificada

```bash
uv run --no-sync pytest -q --tb=short -x tests/unit/test_tenant_closures.py tests/integration/test_tenant_closures.py tests/integration/test_tenant_closure_flow.py tests/architecture
```

125provasPG/JWT/HTTP de domínioSQL/gates/recibo/autoridade/grace/replay/withdraw/export,
24unit e17pipeline (4com PG/Chroma reais e transportes sintéticos). Cinco esperas observadas
por pg_blocking_pids e dois COMMITsdeferred reais para confirm/withdraw sem sucesso parcial.
Closing nega contexto/fila/inbox;apóswithdraw,oldhistory/lostACK não chamam modelo/gateway,
entrada posterior gera1modelo/1envio;I/O emvoo bloqueia confirmação. Providerproof e resultados
incertos preservados. Gate2534 sem skips/855,05s com25avisos preexistentes,exit0 confirmado;
Ruff/formato857/mypy841/131deps,Alembicdev0034head/check eentrypointsfrios aprovados.
[Contrato implementado](contracts/closures.md). Awaiting_disposal não executa descarte;
017 permanece parcial,sem retenção jurídica presumida ou fornecedor real/deploy.


## US13 — implementada e verificada

```bash
uv run --no-sync pytest -q --tb=short -x tests/integration/test_ai_retention_readiness.py tests/architecture tests/integration/test_metadata.py
```

62provas própriasPG/JWT:fronteiras30dias±1µs,marcos independentes/NULL/todosestados,
2empresas/pousada inativa,vazio/seisbools/OpenAPI/16negações/seletores nãoautorizamtempo,
3waitsHTTP por pg_blocking_pids,4mudanças pósport,readerfalha e versãoexata(0válida).
Snapshotsalltables intactos/sem provider;74focais incluindoarquitetura/metadataPASS36,70s.
Gate2596sem skips/906,15s,25avisospreexistentes/exit0,Ruff/formato865/mypy849/131deps,
Alembicdev0034head/check eAPIfriaPASS. [Contrato implementado](contracts/ai-retention-readiness.md).
Observação não executa30dias/descarte ou certifica cópias existentes/conformidade.


## US14 — implementada e verificada

Unitfactories/marcadores/holds,PG0035/parcial-total/SQLNULL/fonteseliminadas/imutabilidade/
downgrade eCLI/workerbounded/restart/disputa/hold/commitdeferred antescounts. APIJWTexpirada/
held/removed/latefinish/oldkey/freshkey/sempayload e snapshotsdeoutrosnegócios. Regressões
simulação/pilot/US13/exportações,fullPGChroma/dev0035check/entrypointsfrios. Nenhum fornecedor
ou deploy/eliminação debackup. [Contrato](contracts/simulation-retention.md).

```bash
uv run --no-sync pytest -q tests/architecture tests/unit/test_simulation_retention.py tests/integration/test_simulation_retention.py -x --tb=short
python -m pousada.simulation_retention run --status
```

T156:146focais comlogsanitizado,5waitsPG observados eCOMMITdeferred nas3operações.
T157:401regressões export/agentes/pilot/US13/retentionPASS. Gatecompleto **2732PASS/zero
skips/944,41s/26avisos/exit0**,PG17/Chroma1.5.9 dedicado58000 reais,Ruff/formato877/
mypy824/131deps/0035check eAPI-CLIfriaPASS. ProcessoCLIloop/stop e falhas/retomadas são
provas com dados sintéticos locais,não deploy/modelo/fornecedor/backup saneado.


## US15 — implementação e validação concluídas;convergência separada

1. Dois tenants/pousadas,turnos replied/handoff/cancelled e prepared/generating/uncertain;
   marcos30dias±1µs separados e mensagens/Requests/links/uso originais conservados.
2. Efeitos do dono:delivered/read/failed/cancelled confirmados vsqueued/sending/sent/
   accepted/uncertain/missing/mismatch;Request aberto com criação confirmada separado.
3. 0036backfill/SQLNULL/guards/fontes/downgrade,holds/review/release/multiple eCLIfria.
4. GET/list JWT comheld/lag/partial/total semSources/body;lostACK/model/PreparedTurn/
   dispatch/callback não restaura nem repete;2workers/locksPG/COMMITdeferred/counts/restart.
5. Ruff/mypy/arquitetura/metadata/focais/fullPGChroma/dev0036check/131deps e docs/converge.
   Somente depois registrar aceites;nenhuma simulação prova fornecedor/backups reais.

[Contrato implementado](contracts/turn-retention.md). Gate2889/zero skips/26warnings/
1916,68s,PG17/Chroma58000 reais,Ruff898/mypy844/131deps/head0036check/API-CLIfriaPASS.
Modelo/gateway simulados;semdeploy ou operação de fornecedor. Ver verification.md.

```bash
python -m pousada.turn_retention --help
python -m pousada.turn_retention run --status
python -m pousada.turn_retention run --once --limit 100
```

run pode remover capturas elegíveis no banco configurado;usar ambiente de desenvolvimento
ou operação administrativa autorizada. Loop sem--once/--status exige supervisão do operador.
Não repetir o gate completo para alterações documentais;cadência24/11 concentra validação
ampla no fechamento do recorte.


## US16 — validação consolidada concluída

Após o bloco de implementação,foram provados fronteiras/prova temporal/ACK/resíduos/isolamento/
HTTPJWT/esperaPG/revalidação e snapshots semescrita. Conferir consultaSQL sem conteúdo e
nenhuma construção de gateway/storage. Gateproporcional ao recorte readonly,sem repetir
2889 para cada tarefa;converge antesfechamento. [Contrato](contracts/knowledge-retention-readiness.md).


US16validada:28provas próprias e81regressões aprovadas em execuções complementares,
sem repetir cenários já aprovados após correções de fixtures. Logs/limites/comandos em
verification.md. US16concluída/convergida. Ruff906/mypy852/131deps/head0036check/APIfriaPASS. Endpoint readonly
GETknowledge-retention-readiness,sem seletor de tempo/efeito. Convergência separada.


## US17 — plano de verificação proporcional

AntespublicarDDL/remoção,provarPGreal:30dias/holds/tombstones/replay/crossTenant/FKs/
falhaCOMMIT/capturas. No fechamento,consolidarCLI/2workers/restart/esperas/handlers antigos
semI/O,US16/export/pipeline e snapshotsdos originais/usage. Auxiliar não executa testes
ouGit;principalserializa verificações. Semfullrepo por tarefa ouexecução emprodução.
[Contrato](contracts/knowledge-retention.md).


## US17 — retenção operacional manual com administração confiável

Configurar o banco e os segredos do ambiente por canal privado. Migration0037 precisa
estar aplicada. Os comandos abaixo são administrativos;`run --once` pode remover dados
no banco configurado e exige contexto operacional autorizado. Esta implementação não
iniciou processo emprodução. Para observação semescrita:

```bash
uv run python -m pousada.knowledge_retention --help
uv run python -m pousada.knowledge_retention run --status
```

Um lote tem de1a100documentos;sem--once/--status,loop rotaciona candidatos e respeita
SIGINT/SIGTERM,com recuperação pelo estado persistido apósreinício:

```bash
uv run python -m pousada.knowledge_retention run --once --limit 10
```

Somente inteiro manual archived/deleted,até100versões semarquivo,30dias inclusivos da
retirada comprovada e semhold/captura/refcompartilhada/incerteza pode ser removido.
`due_candidates` é descoberta temporal,não certificação deeligibilidade de cadaitem.
R62confere ledgerSOURCEcompleto/indexed/canônico,contagem deetapas e todosACKs/eventos
emprimeira tentativa,cursor/batchesporgrupo e término. Manifesto incompleto ou pendente
continuaeffects_pending;uploads não são apagados. Uso/outbox/audit/índices/perfis/arquivos
físicos/ZIPs são preservados. Countsremoved/versions/chunks sóapósCOMMIT;falha não some com
restart nem expõe aexceção privada,exitnãozero. RelatórioUS16inclui osrecibos mínimos.

Preencher as variáveis com UUIDs do contexto autorizado,atorASCII e revisãoUTCfutura:

```bash
uv run python -m pousada.knowledge_retention hold --tenant-id "$TENANT_ID" --document-id "$DOCUMENT_ID" --hold-id "$HOLD_ID" --responsible-user-id "$RESPONSIBLE_USER_ID" --reason legal_review --actor "$OPERATOR" --review-at "$REVIEW_AT_UTC"
uv run python -m pousada.knowledge_retention holds --tenant-id "$TENANT_ID" --document-id "$DOCUMENT_ID"
uv run python -m pousada.knowledge_retention receipt --tenant-id "$TENANT_ID" --document-id "$DOCUMENT_ID"
uv run python -m pousada.knowledge_retention release-hold --tenant-id "$TENANT_ID" --hold-id "$HOLD_ID" --actor "$OPERATOR"
```

Revisão vencida não expira hold;responsável desabilitado não libera. Release/replay
preservamfatos e não restauram conteúdo. GETsantigos retornam404 eoldkey409;callbacks
obsoletos não refazemIO/uso. ExportaçãoRR antiga esperandoTenant recebe40001antesdeZIP;
nenhuma cópia jácapturada oubackup é declarada apagada. [Contrato](contracts/knowledge-retention.md)
e [evidências](verification.md) registram gate/pipeline/limites reais,semrepetirfullrepo.


## US18 — consulta somenteleitura implementada

Oownerautenticado pode consultar GET
`/api/v1/tenants/{tenant_id}/conversation-retention-readiness`. Espera-se200privateno-store
comtenant/assessed_at/retention_days180 e9bools,semcorpo/tempo deavaliação informado pelo
cliente. Gestor/suporte/empresa nãooperacional não recebemrelatório. Reserva cancelada
oucomestadiajápassada não removeunknowndeconclusão. Notainterna recenteparticipa daidade;
cache/updated_at não. O endpoint nãoexecuta retenção nem lêarquivo ouchamafornecedor.
Roteiro devalidação:fronteira180dias±1µs,recebimento anterior à criação,prova faltante/
futura,2tenants,associaçõesdireta/indireta,esperaPG/revogação/falhas semparcial e snapshot
semwrites. Implementado/validado;ver [contrato](contracts/conversation-retention-readiness.md).


Exemplo de consulta emambiente autorizado,comBASE_URL/TENANT_ID/ACCESS_TOKENpreenchidos:

```bash
curl --fail-with-body -H "Authorization: Bearer $ACCESS_TOKEN" "$BASE_URL/api/v1/tenants/$TENANT_ID/conversation-retention-readiness"
```

O JSONtem12campos,nãouma lista deconversas. `activity_due` nãoéautorização deexpurgo e
`reservation_completion_unknown` continuatruecomcontexto,mesmocancelled/períodopassado.
Autenticação inválida401/contextosemautoridade404,semparcial. Gate58próprias+28regressões
readonly(86distintas)/zero skips e3esperasPG registrados emverification.md;semrepetirfullrepo.


## US19 — executor local implementado, validação consolidada separada

Migration0038 precisa estar aplicada no ambiente autorizado e configuração de banco/segredos
fornecida por canal privado. CLI exige início e supervisão do operador; nenhum processo
emprodução foi implantado. Para observar metadados sem remoção:

```bash
uv run python -m pousada.support_audit_retention --help
uv run python -m pousada.support_audit_retention run --status
```

`due/held/unknown` podem se sobrepor; due não comprova elegibilidade. `review_due` conta
holds ativos com revisão vencida, sem liberá-los; removed conta recibos marcados.
Em ambiente autorizado, um lote de1..100 pode remover somente AuditEvents canônicos de
suporte com12meses-calendárioUTC inclusivos, grant terminado e semhold:

```bash
uv run python -m pousada.support_audit_retention run --once --limit 10
```

Sem--once/--status,run mantém loop com cursorUUIDrotativo e encerra entreitens por
SIGINT/SIGTERM;reinício usa estado persistido. Uma txRC poritem,contagens pósCOMMIT e
falha sanitizada/exitnãozero,comcontinuação dosdemais itens. Grants/negócio/operadores/
auditoria global-reservas/outbox/originais/ZIPs são preservados.

Preencher UUIDs do contexto autorizado,atorASCII,motivo controlado e revisãoUTCfutura:

```bash
uv run python -m pousada.support_audit_retention hold --tenant-id "$TENANT_ID" --event-id "$EVENT_ID" --hold-id "$HOLD_ID" --responsible-user-id "$RESPONSIBLE_USER_ID" --reason legal_review --actor "$OPERATOR" --review-at "$REVIEW_AT_UTC"
uv run python -m pousada.support_audit_retention holds --tenant-id "$TENANT_ID" --event-id "$EVENT_ID" --limit 10 --offset 0
uv run python -m pousada.support_audit_retention receipt --tenant-id "$TENANT_ID" --event-id "$EVENT_ID"
uv run python -m pousada.support_audit_retention release-hold --tenant-id "$TENANT_ID" --hold-id "$HOLD_ID" --actor "$OPERATOR"
```

Responsável deve estarACTIVE/verificado na criação;replay/liberação preservam fatos e
não dependem de seu estado atual. Revisão vencida não expira hold,release éirreversível.
Receipt temsóid/tenant_id/occurred_at/recorded_at/removed_at,semconteúdo/ator/hash.
Provas de12meses±1µs/bissexto,8ações/shapes,2tenants,holds/COMMIT/concorrência/RC-RR e
regressões são registradas pelo gate principal em[verification.md](verification.md).
US19 concluída/convergida comgate123sem skips. CLI não conclui017/018G1 nemcomprova
backups/fornecedor/fiscal;processo não implantado emprodução.
[Contrato](contracts/support-audit-retention.md),BASE182.


## US20 — validação planejada da extensão administrativa

Após0039somenteDB*_test dedicada:criarholdviaCLIUS19,registrarcreatedaudit,liberarparent,
Clockmais12mesesparaoproprioaudit. Validarparentativo/reviewoverdue,fontejáremovida,
recibopré-release eholdpróprio;remover sóauditadministrativo elegível,semalterarparent
 ouReceipt. Mesmosrun/status/receipt do[contratoUS19](contracts/support-audit-retention.md).
Provarcalendário/shape/PGwait/COMMIT e8paresanteriores antesmain. Sempurgeemdev/produção.

## US20 — mesmo executor para auditoria administrativa

Aplicar previamente migration de revision `0039_support_hold_audit_ret` (arquivo
`0039_support_hold_audit_retention.py`) em ambiente autorizado. Nenhuma configuração,
flag ou comando adicional. O operador inicia/supervisiona o mesmo processo; não há
implantação emprodução por disponibilizar a CLI:

```bash
uv run python -m pousada.support_audit_retention run --status
uv run python -m pousada.support_audit_retention run --once --limit 10
```

Status éreadonly;once podeapagar os10pares permitidos,sempre após12meses do próprio
Auditoccurred_at eprovas atuais. Para dois administrativos,o parenthold deveestar
explicitamenteliberado. Release tardio não reinicia prazo;fonteoriginal jáapagada não
bloqueia nemérestaurada,parenthold/receipt permanecem. Não há exclusão de metadados
operacionais. due/held/unknown podem se sobrepor;contagens deêxito sóapósCOMMIT.

Para hold/holds/receipt sobre auditadministrativo,usar EVENT_ID do próprioAuditEvent,
que é distinto do parentHoldID presente ementity_id. Comandos/UUIDs/ator/revisãoUTC seguem
US19. Pode criar hold próprio antesde liberar parent;recibo anterior preserva prova.
Revisão vencida nãoexpira;cada release explícito sólibera ohold informado. Novos audits
administrativos gerados pela administração seguem prazo/parent próprios,semrecursão.

Gateprincipal deve registrar produtores reais comClockavançando,fronteira/bissexto,
parentativo/reviewvencida/releasetardio/usuáriodisabled,recibopré-release/holdpróprio,
fonteausente/malformas/2tenants/selfref/GrantID=HoldID,esperasPG/COMMIT/contagens e
regressõesUS19 em[verification.md](verification.md). US20 concluída/convergida comgate82
sem skips. Semdescarteprodução/fiscal/backup/fornecedor/017/018G1.
[Contrato](contracts/support-hold-audit-retention.md),BASE184.


## US21 — executor ampliado implementado, gate separado

Em DB*_test e diretório temporário: produzir ZIP com fluxo real, executar limpeza local
comprovada e envelhecer o Clock do audit12meses. Confirmar remoção só dos2audits e
preservação deArtifact/Job/token/outbox/.sealed. Simular falha deI/O eCOMMIT: PURGING não
libera; registrarhold/Receipt durante essa fase,depoisconfirmarPURGED evalidar proteção.
Reusar run/status/hold/release/receipt;nenhuma execução mutante emdev/produção nesta sessão.
Ver[contrato](contracts/export-cleanup-audit-retention.md).

Para US21 aplicar previamente revision `0040_export_cleanup_audit_ret` (arquivo
`0040_export_cleanup_audit_retention.py`) emambienteautorizado. Entrada/args/status/erros
permanecem;apenasdescriçãoCLIpassa aexplicitar suporte e limpeza deexportações:

```bash
uv run python -m pousada.support_audit_retention --help
uv run python -m pousada.support_audit_retention run --status
uv run python -m pousada.support_audit_retention run --once --limit 10
```

Statusreadonly inclui12pares,due/held/unknownsobrepostos. Once pode remover sóaudits
vencidos/provados,comcontagens pósCOMMIT. Semflags mantémloop;sóoperadorinicia/supervisiona.
Parahold/holds/receiptusarEVENT_IDdoAuditEvent,distintodoArtifactIDem entity_id. Pode
proteger started ainda emPURGING;recibo anterior permanece válidoapósPURGED. Reviewvencida
nãoexpira. Prazo12meses pertence aoaudit;7dias da cópia não muda. Retentor não lêarquivo,
não repete limpeza/publicação,não alteraArtifact/Job/token/outbox/.sealed.

Validação principal deve incluirREADY/RESERVEDcomClockavançando,fronteira/bissexto,
PURGINGporfalhaI/O/claimperdido/rollbackpósdelete,recuperação/recibopré-confirmação/hold,
Jobtentativaposterior/watchdogs,malformas/UUIDs/2tenants/esperas/COMMIT/RC-RR e snapshots.
US21 concluída/convergida,gate121sem skips em[verification.md](verification.md).
Semexecuçãomutante dev/produção oucertificação fiscal/backup/provider.
[Contrato](contracts/export-cleanup-audit-retention.md),BASE186;017/018G1continuamparciais.


## US22 — validação planejada da proteção de leitura

Usar filesystem temporário e DB*_test dedicada para integração. Observar sinais reais
(thread/process/PG),sem inferir bloqueio por sleep fixo:sealantes→zerooriginais;buildantes
→cleanup pendente;cancelar/repetircancel duranteget_bounded eZIPworker mantémfence atéfim.
Executor com um worker e fila de sealers deve progredir. Shutdown real cancela childTask
mas não antecipa fim deI/O. Após término/selagem,não háZIP tardio. Formatos/downloads e
limpeza existentes devem continuar aprovados. NenhumFile oulease novo neste recorte.
Ver[contrato](contracts/export-original-fence.md).


### US22 — execução implementada

Focais: tests/unit/test_io_completion.py,tests/unit/test_export_original_fence.py e
 tests/integration/test_export_original_fence.py na raiz do backend. A suíte usa filesystem,
flock entre processos,shutdown real e PostgreSQL;nenhum fornecedor real é necessário.
Cancelamento/timeout aguarda fim efetivo de I/O;um timeout pode exceder seu prazo enquanto
a thread encerra. API/worker mantêm contratos atuais e schema0040,sem flags novas.
Proteção por chave não substitui leases entre Artifacts ou protocolos de outros leitores.


## US23 — cenário implementado de proteção durável

Após0041 efluxo atualizado,disparar exportação sintética comFileREADY emDB_test;antesdeI/O,
observerenconta export_file_leases apósCOMMIT e nenhumaTxSQL aberta noI/O. Falha/reinício
mantémreferências. Cleanup sem confirmação conserva;PURGEDconfirmado remove sócópia.
Provar esperaFile×writer/claim erollbackPG em tests/integration/test_export_original_uses.py.
Não executar Filepurge/retentores mutantes emdev oupresumir proteção de versões antigas.


O fluxo padrão já injeta SqlAlchemyExportOriginalUses na mesma sessão das fases curtas.
Verificação focal: tests/integration/test_export_original_uses.py,além de asserts delease
nos testes deworker/cleanup/fence. Expiração/perda declaim/cancelamento não liberamleases;
limpeza semfinish conserva atéwatchdog/recovery. Aplicar0041 aoambienteautorizado antes do
código consumidor. Nenhuma rota/CLI ouretentorFile novo. Migração não cria leases retroativas.


## US24 — cenário implementado de get comum

EmDB_test/filesystem sintético,pausar leituraget eFiles.get_content real,cancelar/repetir
outimeout,verificar pendenteaté workerconcluir epropagação semconteúdo. Testesunitários
existentes dehelper/security são reutilizados. NenhumaAPI/configuração/schema novo.


Focais em tests/unit/test_io_completion.py e tests/integration/test_private_files.py:
getcomum/bounded/timeout e consumidor Files.get_content real. Gate30/checks emverification.md.
Sem comando/ambiente/schema novo ouretentor mutante.


## US25 — cenário implementado do fence local

SomenteFSsintético:pausarget/put/collector e disputarEX/SH,revoke fecha novosget/put antes
quiescência e preservapayload. Delete/reput semrevoke continuafuncionando. Provasentre
processos/shutdown eunitários em test_file_access_fence.py/file_fence_process.py.
Semrota/CLI/worker derevoke ouFilepurge;somenteportinterno futuro.


Testes reais:tests/unit/test_file_access_fence.py e tests/file_fence_process.py,comgate126
emverification.md. Controleprivado .guards nãoépayload epermanece apósdeletecompensatório;
scanners deobjetos ignoram-no. Nenhumcomando de revogação montado emCLI/API/worker.


## US26 — cenário implementado de coordenação de órfãos

EmPG_test/filesystemsintético,criar retryUUID5combytesantigos/Meta rollback;capturarR antes
falsequery,terminar backendR,registrar retryWmesmoinode e sóentão continuarR. Bytes/MetaW
permanecem. Repetir writerconnlost/freshcutoff/RC-RR ecountsomenteunlinkreal. Testesem
 test_file_mutation_coordination.py/test_orphan_file_store.py. Não executarcleanupemdev.


Comandos focais na raiz dobackend,contraPG_test explícita:

```bash
uv run --no-sync pytest -q tests/unit/test_orphan_file_store.py tests/integration/test_file_mutation_coordination.py
```

25novoscasosFS/PG semskips no gatecrítico55. Provasmatam somentebackends próprios da
base*_test e usamfilesintéticos;sem credenciais/provedor/retentordev. Todasascomposições
HTTP/worker usamcoordnamesmasessão,sem flagbypass ouDDL novo.


## US27 — cenário implementado de admissão

EmPG_test,disputarnovolink eestadoFile nasduasordenscomwaitPGobservado;Fileindisponível
primeiro recusalink;linkprimeiro seguraFileatéCOMMIT/rollback. Quatrocategorias/purposes,
NULL/histórico/RR/falhas preservados. Aplicarmigration0042somenteapósanálise/implementação
autorizada;nenhumFilepurger/revoker novo ouexecuçãoemprodução.


US27 implementada:executar `uv run --no-sync pytest -q
tests/integration/test_file_reference_admission.py` naraizcomPG_test explícita. Novos25
casosprovam4categorias(6origens),disputasPG/RC/RR/histórico/NULL/origin/roundtrip/NOWAIT;
regressões17aprovadasemverification.md. Sempurger/revoker ouexecução emprodução.


## US28 — cenário implementado de referências existentes

EmPG_test,criar File e vínculo,disputarUPDATEFile e admissão0042 em duas sessões,observar
pg_blocking_pids. Link confirmado primeiro impede mudança;rollback permite avaliação;
File indisponível primeiro impede novo vínculo. Provar também histórico anterior0043,
no-op/finalidade/outrotenant e roundtrip/NOWAIT. Sem executarFilepurger ou alterarprodução.


Focais: `uv run --no-sync pytest -q tests/integration/test_file_business_references.py
tests/integration/test_file_reference_admission.py` comPG_testexplicitada.46casos focais,
21novos;gate113/zero skips emverification.md. Somente*_test permitefixturelegada com
roundtrip0043 naTx;nenhum bypass/configuração de produto ouFilepurger novo.


## US29 — cenário implementado do download revalidado

NaAPIdePG_test/filesystemsintético,pausarworkerreal apósget econfirmar revogação de
contexto oumudançaFile,retomar eobservar404/403/503sembytes. Casoestávelconserva headers.
EngineRRsomenteparaappdetesteprovaRCantesJWT,semalterarroleglobal;backendpróprio perdido
nega sucesso. Tests/integration/test_private_file_revalidation.py seráfocal. Semprodução.


Focal `uv run --no-sync pytest -q tests/integration/test_private_file_revalidation.py`
comPG_test.20casosreaisPASS;gate66sem skips emverification.md. TesteRR substituisomente
factorydoengineapp,nãoALTER ROLE global;terminação sóPIDpróprio de*_test. Semprodução.


## US30 — cenário implementado de auditoria de catálogo

EmPG_test,produzir12paresreais,editarcadastrosdepois,trocarFiledemídia,atingiraniversário
inclusive eexecutarcicloexistente. SóAuditselecionados removidos;impedimentos/unknown/
sentinelasnegóciopreservados. ProvarrollbackCOMMIT/concorrência/OIDs/downgraderecusado.
Não executarretentoremdev/produção oucomfornecedorreais.


```bash
uv run --no-sync pytest -q tests/integration/test_catalog_audit_retention.py
```

Executar somente contra PG_test explícita. São19 casos novos; gate proporcional US30:146 testes distintos aprovados/zero skips, Ruff/formato982, mypy920,131 dependências
compatíveis e dev0044/head/check/API fria200. O comando focal produz eventos sintéticos,
exercita descarte/rollback/concorrência e roundtrips conservadores no banco dedicado.
Não executar o retentor mutante na base de desenvolvimento como verificação de setup.


## US31 — cenário implementado

EmPG_test explícita, produzir seis pares reais de preço/política, alterar alvo e outros
metadados antes de arquivar, atingir aniversário e conferir que só AuditEvents saem.
Fatos desconhecidos/JSON não representávelJSONB ficam unknown, sem esconder falha real.
Conferir holds, rollback, ciclo repetido, OIDs e reversão sem perda de evidências.
Sem retentor mutante em desenvolvimento ou produção.


```bash
uv run --no-sync pytest -q tests/integration/test_pricing_audit_retention.py
```

Somente PG_test explícita, dados sintéticos.25 novos casos; gate proporcional atualUS31:
171 distintos aprovados/zero skips, Ruff/formato984/mypy921/131 dependências, dev0045
head/check e API fria200. Inclui rollback/conversões e DDL controlado na base dedicada.
Nenhum retentor mutante em desenvolvimento ou produção como parte deste gate.


## US32 — descarte efetivo implementado e verificado

EmPG_test explícita, receber texto viaintake/worker reais, adicionar nota, fechar e
avançarClock180dias. Sem vínculos excluídos, removerMessage e limparpayload/hashInbox
numaTx. Repetirwebhookassinado/chavenota/eventoRAMantigo sem restaurarconteúdo; novo
providerMessageID reabreRoot comseq crescente. Provarholds/revisãovencida/falhaCOMMIT/
cycles/locks/unknown e fontes externas ao subconjunto intactas. Nunca executarretentor
mutante emdev/produção como smoke de setup. Semfake de fornecedor como certificado real.


Validação proporcionalUS32:195 testes distintos/zero skips, incluindo41 integrações
novas nos três arquivos abaixo e regressões relevantes; Ruff1004/mypy940/131 dependências,
dev0046head/check/APIfria200. Gate reutilizado para documentação, sem retentor mutante dev.

```bash
uv run --no-sync pytest -q tests/integration/test_conversation_content_retention.py tests/integration/test_conversation_content_retention_replay.py tests/integration/test_conversation_content_retention_migration.py
uv run --no-sync python -m pousada.conversation_content_retention --help
uv run --no-sync python -m pousada.conversation_content_retention run --status
```

Os testes exigem base dedicada*_test explícita e usam produtores reais/dados sintéticos;
oClock controlado não certifica fornecedor real. Status é somente leitura. `run --once`
é operação mutante de operador confiável, explicitamente iniciada após revisão de escopo;
`--limit`1–100/`--after-id` delimitam lote. `hold`,`release-hold`,`holds`,`receipts` recebem
IDs scoped; reasoncode e rótulo de operador (ASCIIletras/números/underscore/hífen,1–120)
não devem conter dados pessoais. Revisão vencida não libera hold. Sem novo endpoint ou
agendamento, File/contacts/reservas permanecem. Ver contrato para limites de exportações.


## US33 — anexos recebidos e originais: validação implementada

As fixtures reais de intake, worker, inspeção e FileStorage recebem1 ou10 mídias usando
somente um gateway sintético. Após fechar e avançar180dias, retiram mensagem, associação
e cópiaInbox com intenção durável. File fica inativo e desaparece dos leitores e das duas
projeções de novas exportações. Só depois da limpeza física termina a remoção de seus
metadados, incluindo nome/hash. Falhas/cancelamento e concorrência mantêm retomada.

```bash
uv run --no-sync pytest -q tests/integration/test_attachment_original_retention.py tests/integration/test_attachment_original_retention_migration.py tests/integration/test_attachment_original_retention_readers.py
uv run --no-sync python -m pousada.attachment_original_retention --help
uv run --no-sync python -m pousada.attachment_original_retention run --status
```

Os testes exigem PG dedicado *_test e filesystem temporário. Gate235 distintos/zero
skips aprovado, incluindo49 novos casos; Ruff1019/mypy954/131 dependências, dev0047
head/check e API fria200. Detalhes em verification.md. Não repetir o gate por docs.

O operador inicia explicitamente a retirada lógica pela CLI de conversas e a limpeza
pela CLI de originais. `run --status` é somente leitura; `run --once --limit 20` é mutante
e confirma os originais pendentes, com cursor `--after-id` e contagens apósCOMMIT.
`receipts --tenant-id UUID --conversation-id UUID` limita a leitura técnica ao escopo.
Holds continuam na CLI de conversas; revisão vencida não libera e hold posterior não
restaura conteúdo nem cancela intenção confirmada. Sem agendamento ou nova API pública.

Temporários atribuíveis à key e hardlinks identificados são limpos antes de perder suas
âncoras. Legado sem origem atribuível, ZIPsREADY7dias, bytes já entregues, fornecedores e
backups conservam seus limites próprios. Arquivo sem origem elegível comprovada não é
apagado por idade/status isolados. Nenhum retentor mutante foi usado no banco dev como
smoke de setup; o gateway simulado não comprova operação Twilio real.


## US34 — auditoria administrativa de canais implementada

Pré-requisitos: PostgreSQL real dedicado*_test e migrations0048. Na raiz do backend:

```bash
uv run --no-sync pytest -q tests/integration/test_channel_audit_retention.py
uv run --no-sync python -m pousada.support_audit_retention --help
uv run --no-sync python -m pousada.support_audit_retention run --status
```

POUSADA_TEST_DATABASE_URL aponta banco*_test; CLIusaPOUSADA_DATABASE_URL e secrets viaenv
protegido. O gatewaySyntheticChannelGateway é simulado, sem chamadasTwilio.11novosPGPASS
produzem criação/configuração/desconexão nastrêsambientes e reconfiguraçõesv1–4. Provar
12meses/hold,22origensJSON/incertas/ambiguidade, deferredrollback/retry/duasciclos/RR,
roundtriptrêsOIDs/corpos+cincofunçõesintactas/NOWAIT/recusaDOWN e erroPGpropagado.
Apósrun--once explícito e dentrodoescopoteste, auditorias vencidas desaparecem, receipt
mínimo e retiredKey permanecem, Channels/Connections não mudam. Fontes desconhecidas são
preservadas. No gate173 distintos/zero skips:11novos+145regressõesPG+17unit/arquitetura;
Ruff1021/mypy955/deps131/dev0048head/check/APIfria200/CLIhelp. Não repetirgate para docs.
Dev recebeu somenteDDL; nenhum retentor mutante oudeploy. US34 convergida emd00dbc1/017parcial.


## US35 — textos humanos entregues/lidos implementados

Pré-requisitos: PostgreSQL real dedicado*_test, Chroma de teste e revisão0049. Na raiz:

```bash
uv run --no-sync pytest -q tests/integration/test_human_dispatch_retention.py tests/integration/test_human_dispatch_retention_replay.py tests/integration/test_human_dispatch_retention_migration.py
uv run --no-sync python -m pousada.conversation_content_retention --help
uv run --no-sync python -m pousada.conversation_content_retention run --status
```

Informar POUSADA_TEST_DATABASE_URL e POUSADA_TEST_CHROMA_URL para testes; CLI usa URL/secrets
no ambiente protegido. Produzir inbound assinado, login JWT real, assumir diretamente,
enviar texto via transporte SyntheticTextSession simulado, receber callback delivered/read,
fechar e atingir180dias da última atividade individual. Esperado: corpo/fingerprint e
recebimento inbound retirados, epoch/ledger/recibo técnico completos sem cópia de conteúdo;
callbacks técnicos preservados. Nos casos mistos, SyntheticReceivedMedia fornece bytes
sintéticos, mas inspeção/armazenamento/limpeza do original são reais. PostgreSQL/HTTP/FS e
Chroma locais reais; nenhum Twilio/LLM externo certificado.

As25 novas provas PG cobrem fontes incertas/holds, receipt falso/pendente, busy/rollback/
dois ciclos/epochs, chaves texto/upload/commercial/automação/nota sob fábricaRR sem novoI/O,
worker em memória, SDK/callback exato e vínculos errados, IDs/SID antiRR/crossTenant e
manutenção/backfill/seisOIDs/corpos/downrefusal/NOWAIT com epochsUS32 preservados.
Gate195 distintos/zero skips:25PGnovos+12domínio+158regressões/arquitetura; aviso preexistente
BasicAuth do SDK. Ruff1030/mypy963/deps131/dev0049head/check/APIfria200, CLIhelp/statusread-only
aprovados. Nenhum retentor mutante emdev. Para docs, reutilizar o gate sem repetir195.
Execução mutante exige run--once explícito do operador; testes executam somente*_test.
US35 convergida em df4cbe2. IMP017 parcial; contatos preservados pelo recorte US35,
com retirada cadastral estritamente elegível agora disponível na US36.


## US36 — retirada cadastral implementada e verificada

Pré-requisitos: PostgreSQL real dedicado `*_test`, Chroma local e head0050. Informar
`POUSADA_TEST_DATABASE_URL` e `POUSADA_TEST_CHROMA_URL` ao testar. Na raiz do backend:

```bash
uv run --no-sync pytest -q tests/integration/test_contact_erasure.py tests/integration/test_contact_erasure_replay.py tests/integration/test_contact_erasure_migration.py
uv run --no-sync python -m pousada.contact_retention --help
uv run --no-sync python -m pousada.contact_retention run --status
```

A CLI usa `POUSADA_DATABASE_URL` e os segredos do ambiente protegido. `run --status` apenas
observa. O operador inicia a retirada explicitamente com `run --once --limit 20`, com
`--after-id UUID` opcional; não há loop padrão nem nova API pública. A saída contém
contagens após COMMIT, sem cursor cadastral antigo. `receipts --tenant-id UUID --limit 20`
consulta somente recibos completos da empresa, com os três IDs antigos nulos.

As 33 novas provas PG/HTTP produzem inbound assinado, controle/retirada de conteúdo e
retirada cadastral pelos participantes reais. O conjunto 1contato/1identidade/1conversa
fechada perde cadastros, telefone, nome e referências previsíveis, sem outros 180dias
causados pelo expurgo técnico. Auditoria mantém fatos e referências opacas. Holds ativos,
cardinalidade, fontes recentes/futuras, reservas/snapshots, exportações em andamento,
recibos de File/Dispatch e JSON ambíguo preservam o contato.

Replay assinado e evento antigo em memória não recriam dados ou efeitos; um SID novo
inicia contexto com três UUID4 e sem nome/história retirados. Fonte legada viva continua
reutilizável. Disputas reais cobrem leitor/fence, revogação de autenticação durante espera,
locks ocupados, dois ciclos, falha COMMIT e restauração sob RR/outra empresa. Migração prova
backfill sem descarte, seis OIDs/corpos exatos, roundtrip, NOWAIT e recusa DOWN com história.

Core6b2400f/gate388b498 confirmados: 293 testes distintos/zero skips, Ruff1043/mypy975,
131deps, dev0050/check/APIfria200 e CLIstatusreadonly aprovados. Reutilizar esse gate para
documentação. O dev recebeu somente DDL/backfill/status. Transportes externos sintéticos
são identificados nos testes; nenhum Twilio/LLM real ou deploy foi certificado. ZIPs prontos
seguem7dias; dados já entregues, provedores e backups conservam ciclos próprios. Não é
anonimização global ou conclusão de IMP017/018G1. US36 convergida em1940ce0.


## US37 — validação realizada de nove origens de auditoria

Pré-requisitos: PostgreSQL real dedicado*_test, serviços locais e head0051.
Comandos executados a partir da raiz do backend; pytest usa POUSADA_TEST_DATABASE_URL
e POUSADA_TEST_CHROMA_URL dos serviços de teste. CLIstatus usa configuração dev protegida:

```bash
uv run --no-sync pytest -q tests/integration/test_conversation_audit_retention.py
uv run --no-sync python -m pousada.support_audit_retention --help
uv run --no-sync python -m pousada.support_audit_retention run --status
```

Os testes produziram controle humano/sistêmico, conteúdo retirado, holds e Policy atual.
O cenário aplica12meses
calendário desde cadaAuditEvent; comprova retirada só dos fatos elegíveis, com recibo/
chave global mínimos e negócio intacto. Foram cobertos fronteiras, fontes alteradas/ausentes,
JSON ambíguo, referência opaca semtestemunha, impedimentos/paireleased semreset; PG real
para concorrência/rollback/deferred/RR/duasciclos, erroinfra e trêsOIDs/corpos/NOWAIT/DOWN.
StatusCLI e APIfria emdev são readonly; nenhum retentor mutante emdev como setup.
Transportes/modelos sintéticos não certificam fornecedorreal. Fiscal/reservas/cópias
externas e conclusão017/018G1 permanecem fora do aceite desse recorte.

Core1d1ec52/gate4c41b05 confirmados:16novosPG +176complementares=192distintosPASS,
zero skips. Ruff/formato1045,mypy976,131deps,dev0051/check/APIfria200 eCLIhelp/status
readonly aprovados. Reutilizar gate para documentação. ConvergênciaUS37 pendente.


## US38 — validação realizada de cadastro apósoriginal purgado

Pré-requisitos PG real*_test, serviçoChroma e head0052. Os testes produziram
inboundassinado comanexo, download eFile reais, fechamento/retirada180dias e limpeza física
US33 emdiretóriotemporário. Sódepois executarcontactretention e verificar3cadastros ausentes,
reciboRootNULL/FKepochopaco/auditfactsiguais/replay/newSIDsemhistória. Caso1pendente entre
vários, prova futura/JSONduplicado/refdivergente/holds/reserva/Dispatch mantém conjunto.

Comando executado a partir da raizbackend, comvariáveis dosserviços locais de teste:
```bash
uv run --no-sync pytest -q tests/integration/test_purged_original_contact_erasure.py tests/integration/test_purged_original_contact_erasure_migration.py
```
UsarPOUSADA_TEST_DATABASE_URL/POUSADA_TEST_CHROMA_URL locais conforme gate. Testar stale
Complete/ciclo semnovaIOdepoisreleitura, fonteinválida/falhaCOMMIT/2ciclos/RR/outrotenant e
manutençãoOID/corpo/FK/NOWAIT/DOWNantesDDL. Gatecomplementar US33/36/37 e arquitetura uma
vez nofechamento; semfullrepo por tarefa, semretentor mutante emdev/fornecedor real.

Core3918af2/gatee58af0c confirmados:20novosPG+145complementares=165distintosPASS/zero skips.
Seisnovosunitários incluídosnos145, semduplacontagem. Ruff1048/mypy978/131deps/dev0052/
check/APIfria200 eCLIoriginal/contact help/statusreadonlyzeroPASS. Reutilizar gate para
docs; semretentor mutante emdev. ConvergênciaUS38 pendente, IMP017 parcial.


## US39 — validação realizada deauditoria de purgaoriginal

Pré-requisitos usados:PGreal*_test/Chroma/localFS/head0053. Os testes produziram inbound
assinado comoriginais→retiradaUS33→purgaFS→12meses→retiradaaudit. Repetircomcadastro
US38retirado ecomSupportAuditReceipthistóricodeholdcriado anteserasure/liberado depois.
Esperar sóauditoriaretirada, negócio/recibos/keysintactos; AuditHoldativo/reviewvencida/
JSONdup/duplicata/fontefutura/incertapreservam. Testar3OIDs/backups/10públicos0052intactos/
NOWAIT/recusaDOWN/concurrency/rollback/RR. Os16novosPG+2compatPASS e95complementares
PASS somam113distintos/zero skips. Core64b9153/gate05e2eea confirmados. Ruff1050/mypy979/
131deps/dev0053/check/APIfria200/CLIaudithelp/statusreadonlyzeroPASS; reutilizar para docs.
```bash
uv run --no-sync pytest -q tests/integration/test_original_purge_audit_retention.py
```
ComPOUSADA_TEST_DATABASE_URL ePOUSADA_TEST_CHROMA_URL locais; devsomenteDDL/check/APIfria/
CLIauditstatusreadonly. Semretentormutantedev/fornecedorreal ouconclusãoIMP017.


## US40 — validação de conhecimento carregado e original implementados

Pré-requisitos usados: PG real *_test/Chroma/localFS, parser de subprocesso real e
head0054. Embeddings/modelos externos sintéticos explicitados; nenhumproviderreal.
Cenarionuclear:uploadtxt/pdfsuportado→extração/indexaçãoREADY→archivewhole→limpezavetorial
confirmada→30dias→knowledge_retentionlógico→knowledge_original_retentionfísico.
EsperarD/title/V/text/chunks/manifests/jobsfora,Filedeleted/IOpendinghonestoantesFS,
Filemetadados/payload/stagingatribuívelausentesapósconfirmado;recibosmínimossemnome/hash.

Comandos na raiz do backend (testes somente no banco dedicado):
```bash
uv run --no-sync pytest -q tests/integration/test_knowledge_original_retention.py tests/integration/test_knowledge_original_retention_readers.py tests/integration/test_knowledge_original_retention_migration.py
python -m pousada.knowledge_retention run --status
python -m pousada.knowledge_original_retention run --status
```
UsarPOUSADA_TEST_DATABASE_URL ePOUSADA_TEST_CHROMA_URL conhecidos, foraSDDna raizbackend.
Críticosdehold/captura/lease/unknown/pipeline/single/shared;30diasfronteira/release;
NOWAITantesfence/COMMIT/cancel/2cycles/RR/oldwriter/norestore/metadatagetRC/postIO/export;
manualUS17/anexoUS33/43Auditregressionspertinentes,5OIDs/backups/DOWN/TRUNCATE/metadata
cold. Gatecomplementar sófecho,devsomenteDDL/check/APIfria/CLIstatusreadonly.


Core publicado em `3aa7008ac0738807a5e9a169ee4cf270862e8f49`: 71 críticos distintos PASS
(31 integração/40 domínio e arquitetura). A fixture usa TXT real e embeddings sintéticos;
não equivale à homologação de todos os formatos/provedores. O comando lógico informa
`removed`; isso não significa `purged`. A limpeza física é explícita:
```bash
python -m pousada.knowledge_original_retention run --once --limit 100
```
Executar mutação somente em ambiente autorizado, com POUSADA_FILE_ROOT apontando o mesmo
armazenamento privado e POUSADA_DATABASE_URL configurada. Em desenvolvimento usado para
o gate, apenas DDL/check/health/readiness/OpenAPI/help/status readonly foram autorizados;
não executar os dois comandos mutantes como parte do smoke. Gate complementar/convergência
são registrados em verification.md sem repetir as suítes para mudanças documentais.


T384/gate59107c8 aprovado:222 distintos/zero skips, Ruff/formato1063/mypy991/deps131,
dev0054check sem operações/APIfria200 e trêsCLIcoldhelp/statusreadonlyzero. A reconstrução
0040→head com Filevivo também passou após validar fila da FK antesALTER0054, sem quebrar
transação. Reutilizar estas evidências para documentação e convergência sem novos efeitos.


## US41 — validação de revisões de metadados implementadas

Pré-requisitos utilizados:PGdedicado*_test/Chroma58000/parserlocal/FSprivado/head0055. Uploadreal,
criarv2/v3 porPOSTversions/metadata, workersSOURCE/verify reais, publicar/substituir
inclusiveordem1,3,2, archivewhole ecleanupdetodasorigens. Antes30diaspreserva; nolimite
retira todasversões/keysetexato e umúnico original, semnomes/hashesnosrecibos.
```bash
uv run --no-sync pytest -q tests/integration/test_knowledge_metadata_original_retention.py
python -m pousada.knowledge_retention run --status
python -m pousada.knowledge_original_retention run --status
```
Arquivo de teste e migration0055 publicados em64c2633;49críticosdistintosPASS. SameenvdedicadojáusadoUS40;
dev sómigrations/check/APIfria/help/statusreadonly. Testar shapesincertos/Keysetparcial/
publicaçãoincerta/holds/leases/capturas/concurrency/failedCOMMIT/retry/OIDs/DOWN; nãofazer
provider/deploy/retentormutantedev nem reexecutarfullrepo pertarefa. Nenhuma prova de fornecedor real alegada.


US41/gate2924b6d:89distintosPASS/zero skips,49críticos+40complementares. Dev0055head/
checksemops/APIfria200 e trêsCLIcoldhelp/statusreadonlyexit0contagenszero. Ruff/formato1066/
mypy993/deps131PASS. Reutilizar este gate para docs; cenários reais têm embeddings sintéticos,
semprova de fornecedor ou backup. BASE226; convergência emverification.md.


## US42 — validação de vários originais implementada

Ambiente utilizado: PGdedicado*_test/Chroma58000/parserreal/FSprivado/head0056. Fixtureopt-in
new_upload_versions=(1,3), metadata2e4, quatro versões prontas/doisoriginais, publicações
incluindosubstituição/wholecleanupzero→30dias. Anteslimite ouproteçãosóFile2 conserva
TODOS; lógicoatômico desativaambos, FSforaSQL confirma porFile comirmãspending/purged.
```bash
uv run --no-sync pytest -q tests/integration/test_knowledge_multi_original_retention.py tests/integration/test_knowledge_multi_original_retention_cycle.py
python -m pousada.knowledge_original_retention run --status
```
Core ebe483f e migration0056 publicados; gate4fe3374 aprovado com110testesdistintos/zero skips. Para retomar lote autorizado,
--after-document-idDoc pulaDocinteiro; --after-document-idDoc --after-file-idFile segue
dentroDoc. Cursor é seek devarredura, não prova de purga; EOFreinicia para pendentes.
Testar lote1File1falha/File2sucede/EOF/novasweepFile1retry, failedCOMMIT/cancel/2cycles/
oldwriters/RR/3OIDs/FKs/DOWN/reset/coldFK. DevsóDDL/check/API/help/statusreadonly,
semretentormutante/providerreal ou alegarZIP/backup/fiscal/IMP017concluído.


GateUS42 inclui três módulos novos de testes (lógica, ciclo e migration). Na CLI física,
`--after-file-id` exige `--after-document-id`; só Doc pula todo o documento. O par retoma
dentro dele e `(null,null)` reinicia a varredura. Confirmar `purged` por File, sem inferir
conclusão por EOF; `--once` sem cursor retenta pendentes. Dev0056/head/check/API200/
três CLIs help/statusreadonly PASS. Não executar retentores mutantes no smoke de dev.
Ruff1070/mypy996/deps131 PASS; reutilizar gate para docs/convergência. BASE228.


## US43 — validação de encaminhamento manual terminal implementada

Ambiente utilizado: PG dedicado*_test, Clock controlado e produtores locais reais. Webhooktexto→
inboxworker→nota→handoff manual dirigido→destinatário lê→close (opcionalassume antesclose)→
ACKpiloto cancelado semTurn/LLM→180dias. Conferir conjunto antigo preservado antesprazo e
comhold/capture/export/reserva, e todosmotivos/resumo/notificação ausentes após confirmação,
comEventtécnico presente e mínimosReceipt5/Key4. Nenhumcorpo/hash copiado nos comprovantes.
```bash
uv run --no-sync pytest -q tests/integration/test_manual_handoff_content_retention.py tests/integration/test_manual_handoff_content_retention_migration.py
python -m pousada.conversation_content_retention run --status
```
Core298a952/0057 publicados, gate70f8050 aprovado com85testesdistintos sem skips. Provardisputas/COMMIT/RR/identidade/
omissãoReceipt/partial/redaction/3OIDs/NOWAIT/UPDOWN/cold/reset, depois complemento porimpacto
umavez. DevsomenteDDL/check/APIfria/CLIhelp+statusreadonly, semretentor mutante ou fornecedor.
D04/fiscal/backups/FE/018G1/IMP017parcial permanecem. PlanoR90 aplicado; US43 fechada em1fba59a.


Comprovados os doisfluxos reais e o limite inclusivo180dias4320h. Notificação não lida/
tardia, captura/reserva/export/hold e qualquerfonte incerta preservam o conjunto.
RetireCLI mantém operação supervisionada/contagens apóscommit; statusnão certifica
cadastro ou cópiasexternas.85distintos=66PG/9unit/10arch; Ruff1079/mypy1004/deps131/
dev0057/check/API200/3CLIreadonly/cold47FKPASS. Reutilizar gate emdocs/converge sem nova
execução mutante emdev. BASE230.


## US44 — validação do cadastro após manualterminal

Verificado após corefe669da/gatec5541b7, PGdedicado*_test/Clock/produtores locais: content_scopeManualHandoffScenario
(direto/assumed)→US43cleanup→prepare+erasecadastral. No mesmo180dias foram comprovadas as três raízes
apagadas, R5/EpochComplete preservados e witnesses2/3opacos com fatos mínimos.
```bash
uv run --no-sync pytest -q tests/integration/test_manual_handoff_contact_erasure.py tests/integration/test_manual_handoff_contact_erasure_migration.py
python -m pousada.contact_retention run --status
```
Arquivos0058 e testes implementados. Gate93distintos aprovado, zero skips; privacy/
exports/mapperrejeitaopaque, holds/reserva/capture/export/unknown, commit/disputa/cancel/
replayauthold/newSID/oldRR/6OIDs/FKs/UPDOWN/NOWAIT/recusaantesDDL/cold. DevsóDDL/check/API/
help+statusreadonly, semretentor mutante ouprovider. Gate85US43 reutilizado apenas para
seusdocs, não provaUS44. R91/BASE232; convergênciaef5899d/fechoT422 concluídos.


US44:35críticos+58complementares sem duplicação,83PG/HTTP+10arquitetura. Ruff/formato
1065/mypy1006/deps131PASS; dev0058/check eAPI200, quatroCLIs help/statussomenteleitura
(cadastro, conteúdo, anexo, originalconhecimento) e grafo frio291FK semHTTP aprovados.
Comandos acima documentam reprodução; não repetir suíte para documentação. Status
é observação operacional, não execução de descarte ou validação de cópias externas.


## US45 — validação de auditoria manual/opaca

Verificado em PGdedicado*_test, fixture manualdireto/assumed eprodutores reais→US43→
US44→12mesesdesdeownfato→retentoraudit existente. Comandos para reprodução do gate:
```bash
uv run --no-sync pytest -q tests/integration/test_manual_handoff_audit_retention.py tests/integration/test_manual_handoff_audit_retention_migration.py
python -m pousada.support_audit_retention run --status
```
Confirmar somenteauditoriasalvoretiradas,Receipt5/keyretired eprovasR5/Epoch/CERválidas;
manualRootlivepreservado, holdimediatopréUS43/reconstituiçãooldrecorded/overdue/release,
rawJSON/unknown/43legacy/COMMIT/cancel/concorrência/oldRR/migrationsfullcatalog/DOWNantesDDL.
DevapenasUP/check/API/CLIhelp+statusreadonly; semretentor mutante/provider/backup. Gate93
US44 não foi usado comoaceiteUS45; core2d8a889/gate4ae18b5/BASE234, T429–430 concluídos.


US45/gate71:24críticos e47complementares semduplicação,54PG/HTTP/7unit/10arquitetura.
Ruff/formato1068/mypy1008/deps131PASS, dev0059/check/API3x200; CLIaudit/cadastro help
e statusreadonly,297FKcold semHTTP. Não repetir suítes poralteração apenasdocumental.
Nenhumretentormutanteemdev/provider/deploy/backup/fiscal ou conclusão017 presumida.

US45fechada após150b939; corretivaFR3865fa9189 somou17provasfocaisàbase71. Gatefinal
88distintos=62PG/HTTP+7unit+9APIcomfakes+10arquitetura, zero skips. SQL0059/minimos
preservados; GETPOSTnotificaçõesrevalidamJWT apósTenantwait. IMP017parcial.


## US46 — validação de leitura apósclose

PGdedicado*_test; ManualHandoffScenario(read_timing='after') nosdoisfluxos, beforedue/
dueexacto→mesmoR5→US44→US45. Unreadafter180protege, loginJWTfresh/readHTTPreal e
retireimediato (readnãoresetabusinessClock). Reprodução do gate41 aprovado:
```bash
uv run --no-sync pytest -q tests/integration/test_manual_handoff_late_read_retention.py tests/integration/test_manual_handoff_late_read_retention_migration.py
python -m pousada.conversation_content_retention run --status
```
Conferirfuture/unknown/extraN/holds/reservas/capture/export, rollback/COMMIT/counts,
SourcebeforeOld0059vsNew/umOID/backupschemaUPDOWN/NOWAIT/historyrefusal, corrente
autorizaçãoT431semregressão. DevsóUP/check/API/CLIstatusreadonly, semretentormutante/
provider/deploy/backup/fiscal. Gate88US45 não foi usado comoaceiteUS46; core5d6264a/gate64d6689/BASE236, T438–439
pendentes. Contexto017/main e histórico preservados.


GateUS46:41PG/HTTP reais(18crit+23compl), zero skips; semnovaunitdepredicate.
10arquiteturaUS45reutilizados (mesmocódigoapp), semsomaràunião. Ruff/formato1071/
mypy1010/deps131/dev0060/check/API3x200/CLIconteúdo-cadastro-auditreadonly/297FKcoldPASS.
Não repetirsuítes para docs/convergência. Nenhumretentor mutanteemdev oufornecedor/
backup/fiscal/018G1/IMP017completo comprovado.


## US47 — verificação local

Seguir contracts/manual-handoff-release-retention.md: controle realassume→release→close,
readearly/late, conteúdo180dias→cadastro→audit12mesesownfact, quatrotestemunhos/count5.
Migration0061 aplicada normalmente em dev/test. Negativos/concorrência/manutenção
passaram antes do corepush e gate complementar único publicado. Root serializa.
Não executar retentor mutante em dev nem stamp.


US47 executada: core060d8a0/gatebf563e0,58distintosPASS/zero skips, dev/test0061.
Testes reais em `tests/integration/test_manual_handoff_release_retention{,_migration}.py`
mais compatibilidade e arquitetura; logs/XMLs descritos em verification.md/T444.
Ruff/formato1074/mypy1012/deps131/APIfria200/3CLIstatusreadonly/cold297FK aprovados.
Gate reutilizável para documentação. T446convergência5267dd6/T447fecho concluídos.


## US48 — verificação local

Contrato manual-handoff-other-assumer-retention.md: produtorreal comdestinatárioA e
assumerautorizadoB, v4/v5 e leituraearlylate; BnãoobtémnotificaçãoA. Retirada180dias→
cadastro3/4witnesses→auditoria12meses. Migration0062 aplicada normalmente em dev/test; críticos antespush e
gatecomplementarúnico aprovados/rootserializa. Nãoexecutarretentormutanteemdev/stamp/fornecedor.


US48: core6607c89/gate328d1bf,43PG/HTTPdistintosPASS/zero skips. Testes reais em
`tests/integration/test_manual_handoff_other_assumer_retention{,_migration}.py`,
compatibilidade e readers JWT; logs/XMLs em verification.md/T452. Arquitetura10US47
reutilizada sem recontar. Ruff/formato1077/mypy1014/deps131/dev0062/check/API200/
3CLIreadonly/cold297FK aprovados. T454convergência1720f9e/T455fecho concluídos; gate para docs.


## US49 — verificação local

Contrato manual-handoff-broadcast-retention.md; ManualScenario(directed=False) efluxo
manualreal3/4/5/readearlylate/180dias→content→CER→audit12mo. OldAuditHoldRootopen antes
R5→inbound/equipeampliada criaNextra, mantémReceipt/hold eprotegeconteúdo/cadastro;
casoseparadolegítimoretirado mantémoldrecorded. Migration0063 aplicada normalmente em dev/test,
críticos antespush/gatecomplementarúnico aprovados/rootserializa, semretentormutanteemdev/stamp.


US49: core5e7c1ca/gate889c7c0,58PG/HTTP distintosFINALPASS/zero skips, dev/test0063.
Testes reais em `tests/integration/test_manual_handoff_broadcast_retention{,_migration}.py`,
compatibilidade e readers JWT. XML inicial mantém um teste de rótulo corrigido; os
resultados finais por caso estão registrados em verification.md/T457–460. Ruff/formato
1080/mypy1016/deps131/check/API200/3CLIreadonly/cold297FK passaram. Arquitetura10anterior
reutilizada sem recontar. T462convergência8ac49de/T463fecho concluídos, gate para documentação.


## US50 — verificação local

Contrato manual-handoff-unread-retention.md;6variantes3flows/dirigido-broadcastUNREAD,
180diasbusiness→content→CER→ownAuditsemread/flag/inventedclock. JWTPOSTawaitTenant→
retireconfirmed→404, oldHoldpréreadrecordedpreservado. Sourcepurepréreadnos3testes
adaptados, old0063Unreadprotectedownmigration.0064 aplicada normalmente em dev/test, críticosantespush/
gatecomplementarúnico aprovados/rootserializa; semretentormutanteemdev/stamp/provedor.


US50: core6f1b539/gateedf154b,62PG/HTTP distintosPASS/zero skips/zero SQLfix,
dev/test0064. Testes reais em `tests/integration/test_manual_handoff_unread_retention{,_migration}.py`,
adaptações, READ e readers JWT; logs/XMLs em verification.md/T465–468. Arquitetura10anterior
reutilizada sem recontar. Ruff/formato1083/mypy1018/deps131/check/API200/3CLIreadonly/
cold297FK passaram. T470convergência29e0811/T471fecho concluídos; gate para documentação.


## US51 — gate planejado R98

Contrato [grupooriginal](contracts/manual-handoff-notification-sets.md). ApósSpecKit/
análise, implementar0065/3adapters+fixtureoptin e testar críticos grupo/SQLpartialkeys/
deferred/180→CER→audit/fatosúnicos/outboxNth/unknown/atomic/oldRR/JWT. Migownrevision,
8OIDs/2helpers/PK/indexes/zeroDML/RCNOWAIT/DOWNpluralrefuse/singularcompatible/finallyhead.
Complementoúnico focal+arquitetura/static/deps/dev0065check/API/3CLIreadonly/coldFK.
UV_CACHE_DIR=/workspace/.cache/uv,PGreal; semprintcredenciais ouretentormutanteemdev.
NenhumcomandoUS51executado ainda/gate62US50nãoéaceiteUS51.


## US51 — resultado local BASE246

Core5a515f8/gateda76bd1 publicados e confirmados:59distintosfinalPASS(49PG/HTTP+10arquitetura),
32críticos+27complementares/zero skips/zeroSQLfuncionalfix.2testissuesiniciais recuperadas
(JWTantespulo180dias expira/colunaAuditid); sócasosafetados rerun, XMLs originais mantidos.
3flowsmistos→content/CERuniqueFacts/count3-4-5→ownAudit12mo, homogêneosREADUNREAD,
100retira/101protegewhole/4SQLpartialzerokeyretired/bulkINSERTarmaN+1/saveidempotente,
extraRootOnly/clock/outboxNthantesedepoisR5/hold/failedCOMMITcancelcyclescontentCER/
JWTwaitTenant404/recipientSiblingdenied-ownallowed/oldRRrestore/oldAuditrecordedpreserved.
7migownrevision8OIDs/backups+2helpers/fullcatalog/schemaexpectedzeroDML/RCNOWAIT2ways/
UPDOWNlive, pluralR5live-opaqDOWNrefuse e3legadossingulares0064READ-UNREAD-otherassumer
DOWNcompatíveis. 3runtimefiles/fixtureoptin/defaultsintactos/DomainR5Source3portscaseiguais.
Ruff/formato1086/mypy1020/deps131/devtest0065normalUP/checkzeroop/API3x200/3CLIreadonly/
cold297FKPASS. Nenhumretentormutanteemdev/deploy/pago/provider/provaexterna. Docsreutilizam
gate, T478convergênciad3a146d/T479fecho concluídos;IMP017parcial/decisõesexternasmantidas.


## US52 — gate planejado R99

Contrato [origemposterior](contracts/manual-handoff-late-notification-sets.md). SpecKit/
análise antes0066. Critical3flowsrealWebhook/workerreceived!=processed/queuedpréH→180allcopies
→CERuniqueFacts→audit/unknownwitness/pósresolve/atomic/oldRR/JWT;1OID/fullcatalog/schema/
zeroDMLtableDDL/RCNOWAIT/roundtrip/DOWNpluralrefuse-singlecompat. Complementofocalúnico,
static/deps/dev0066normalUPcheck/API/3CLIreadonly/coldFK; arquitetura10US51reuso,norecount.
Sem0066 oucomandodeaceiteUS52 executadoainda; gate59US51nãoéaceiteUS52.


## US52 — resultado local BASE248

Coreb17660b/gatee0b7f9fpublicados/confirmados.42PG/HTTPdistintosPASS/zeroskips,25críticos+
17complementares;0SQLfuncionalfix. CollectionerrorinicialimportDomain(0.43s)semcasosPG,
corrigidoantes4first/arquivadoem/tmp/us52-collection-error.{xml,log}/nãocontado. XMLs4first/
14rest/7migration/17comp todosPASSsemoverlap. Arquitetura10US51reutilizada,nãorecontada,
nenhumappruntimealterado. Ruff/formato1089/mypy1022/deps131/devtest0066normalUP/checkzeroop/
API3x200/3CLIreadonly/cold297FKPASS. Source1OID/backup0065/functions-only/0novosdadoshelpers.

3flowsreaisWAITING/HUMAN/READUNREADmistos/received!=processed→180allcopies→R5porN/keysN+1
→CER2-3-4facts/count3-4-5→ownAudit12mo; queuedpréH/processduranteHprovadocomoptinsemforjar.
Unknownsemwitness/pósresolve/badI/hold/atomicfailedCOMMITcancelcyclescontentCER/oldRRlateN/
JWTwaitTenant404/oldAuditHoldcanonicalLate→CER→auditpreservaoldrecordedPASS. NegativoUS49
adaptadoSÓNlate.updatedincerta, todasasserçõesintactas; old0065latecanônicaprotectedownmig.
Mig1OIDbackup/fullcatalog/schemazeroDMLtableDDL/RCNOWAIT2ways/UPDOWNlive; pluraloriginal
0065 e0066late live-opaqDOWNrefusepreDDL/singularesREADUNREADotherassumeropaqcompat.
RevisionID0066_handoff_late_notice_sets(29chars),basename0066_handoff_late_notification_sets.py.
SemretentorDev/deploy/provider/pago/provaexterna. T486convergência4347fb7/T487fecho concluídos,
IMP017parcial/D04/fiscal/reservas/backup/FE/018G1preservados.


## US53 — gate planejado R100

Contrato [coordenação](contracts/coordinated-data-retention.md). ApósSpecKit/análise,
novo python -m pousada.data_retention run [--once|--status] [--limit1..100], runcontínuo
explicitamentelançado/espera1s/stop1candidato-seguro. TestessóPGdedicado paramutatingonce/
roundtrip/cancel/concurrent/failcommit, nenhuma execução emdev/produção. Gateposterior:
--help/run--status readonlynovo+3antigos/coldFK/API/head0066check/static/deps/arquitetura.
NenhumcódigoUS53ainda/gate42US52nãoéaceiteUS53.


## US53 — resultado local BASE250

Coree2e7f30/gate8d65ad4publicados/confirmados.40distintosPASS/zeroskips:9PGreal+21unit
controledublês+10arquitetura.30critical(23first15.76s/7restPG33.23s)+10arch4.69s; todosXMLs
PASSsemoverlap/failure/error/skip, zeroSQL/funcionalfix. Ajustesestáticospréteste sóimport
público.origemdiretanoPG e1formataçãounit. SQLUS52inalteradoreutilizado semrerun/recount.
Ruff/formato1094/mypy1027/deps131/headdevtest0066_handoff_late_notice_sets/checkzeroop/
API3x200/4CLIhelpstatusreadonly/cold297FKinclnovacompositionsemHTTPPASS.

Comando python -m pousada.data_retention run[--once|--status][--limit1..100], runcontínuo
sóapósinícioexplícito/espera1sinterruptível;3stagespúblicos/cursoresRAMindependentesEOF/
failedStagequery1keepcursor+nextindependent/stoppreStage/CancelledErrorpropaga/JSONcounts
only/sinaisfinallyDBclose/codes0-1-2. PGpipeline→contentCERaudit/restart/limit1/duascoorden.
countcommitunique/realCadCommitFailurepreservacontentRootR5ManualAuditatéCER/retry1/
cancelrollback/stopbetweenStages/hold/CLIstatusrowsiguais eonceDBdedicada. Unitcontrole
loop/sinais nãoédaemonprodvalidado. CursorsfrozenreprFalse/resultcountsprivateCursors não
serializados;novodadoemRAMapenas IDsjáexistentes, nenhumcampo/tabela/leasepersistida.
SemDDL/DomainPortModelHTTP/autorun/crontab/TTLnovo/FS/deploy/provider;comandosoriginaisiguais.
T494convergênciaf8c8322/T495fecho concluídos/IMP017parcial/D04-fiscal-reservas-backup-FE-018G1mantidos.


## US54 — gate planejado R101

Contrato [históriamanual](contracts/manual-handoff-history-retention.md). ApósSpecKit/
análise0067/3infra/mainPGfixturecontrolsreais eOwnMigrationTests, criticalwholeEpoch/
firstcutv5-v9+/transferNclocksrecipient/Horiginal/Hlastcut/CERunique/Audit45oldHeldprefix/
partialkeySQL/bulk-all/failedCOMMITcancelcycles/oldRRTReopen/JWT. PureReducer/rawPGarrays
sãoprovasdefunção, não alegarprodutorreal. Own0067catalog12OIDs2helper/schemaCHECKonly/
RCNOWAIT/DOWNlegacy0066pluralcompatible-newshapev5refuse-TReceiptbeforeR5/finallyhead.
ComplementofocalR99/R100/JWT/arch/static/deps/dev0067normalUPcheck/API4CLIreadonly/coldFK,
semretentorDev/pago/provider/FS/deploy/docsrerun. Nenhum0067/gateUS54executadoainda.


## US54 — verificar o primeiro corte do histórico manual

Migration atual: `0067_handoff_manual_history` em dev e teste. A implementação foi
publicada em `031b782` e o gate em `1dbb47d`; 88 testes distintos PASS, zero skips.
Para reproduzir somente os críticos novos, no PostgreSQL sintético dedicado:

```bash
uv run --no-sync pytest -q tests/integration/test_manual_handoff_history_retention.py tests/integration/test_manual_handoff_history_retention_migration.py --tb=short
```

O principal já executou esses 65 críticos e o complemento focal de 23 testes; não
repetir para mera edição documental. Quatorze críticos são entradas virtuais tipadas
de funções PostgreSQL; os demais cenários principais usam produtores reais, sem LLM ou
mensagem externa. Os testes de migration fazem UP/DOWN normal com guardas e terminam
em head, sem apagar evidência para permitir reversão. Uma falha inicial de alias SQL
foi corrigida e teve recuperação focal comprovada, conforme [verification](verification.md).

A operação continua pelas CLIs existentes: `pousada.conversation_content_retention`,
`pousada.contact_retention`, `pousada.support_audit_retention` e `pousada.data_retention`.
`--help`/`run --status` foram verificados sem mutação; nenhum retentor mutante foi
executado em dev. Dev subiu por Alembic normal, `check` não gerou operações, três
endpoints frios responderam 200 e a importação sem HTTP resolveu 297 FKs.

A forma nova exige primeiro corte H integral e CER no mesmo corte. Histórias além
dessa fronteira ficam protegidas, sem invalidar o Epoch já concluído. Mesmos 180 dias
e 12 meses UTC; D04, retenções específicas, backups, frontend e IMP-018/G1 mantidos.
BASE252 documentada; T504/convergência `2c015fa` e T505/fecho concluídos.


## US55 — gate planejado R102

Contrato [coordenação de conhecimento](contracts/coordinated-knowledge-retention.md).
Após tasks/análise/implementação: `python -m pousada.knowledge_data_retention run
[--once|--status] [--limit1..100]`, início explícito local. Mutatingonce/continous somente
nos testes PG/Chroma58000/tempFS; nunca dev/produção. Fixture retired_upload real com
MetadataScenario4versões/doisoriginais/cleanupChroma confirma elegibilidade30dias.
Gate crítico de confirmação lógica/física, falhas/cancel/stop/restart/concurrent e
saídaminimizada antespush. Complemento único+5CLIhelpstatus/coldFK/dev0067check/API.
Nenhumcódigo US55 ainda; gate88US54nãoéaceite desta operação.


## US55 — operação explícita de conhecimento e originais

Core `2b488f2` e gate `5da645a` publicados e confirmados. Nova operação administrativa
local confiável; importar a aplicação não a inicia. Exemplos de consulta sem mutação:

```bash
uv run --no-sync python -m pousada.knowledge_data_retention --help
uv run --no-sync python -m pousada.knowledge_data_retention run --status
```

O ramo mutante é `run --once --limit 100` para uma rodada ou `run --limit 100` para
loop explícito com espera interrompível de um segundo. Esses modos foram executados
somente em testes sintéticos. O operador deve usar o ambiente destinado à operação;
este registro não autoriza executar retenção em produção. As CLIs individuais e
`pousada.data_retention` permanecem. Não passar IDs/caminhos de arquivos à nova CLI.

`knowledge` e `originals` têm contagens separadas, confirmadas por etapa. Cursores
independentes permanecem em RAM; reinício redescobre pendências usando recibos atuais.
Parada impede iniciar a etapa seguinte; cancelamento não confirma trabalho interrompido.
Código0 significa encerramento sem falha observada,1 reflete falha inclusive de lote ou
rodada anterior,2 erro de uso/configuração. Status não instancia armazenamento.

Gate47 distintos PASS/zero skips:24 unitários de controle com dublês,13 integrações
PG/Chroma/FS/HTTP e10 arquitetura. As11 integrações novas usam upload/publicação/archive,
worker e Chroma locais reais; embeddings são determinísticos e falhas são injetadas.
Um teste corrigiu expectativa de seleção com hold sem mudar o comportamento. Detalhes
em [verification](verification.md). Para reprodução apenas no ambiente de teste:

```bash
uv run --no-sync pytest -q tests/unit/test_knowledge_data_retention.py tests/integration/test_knowledge_data_retention.py --tb=short
```

Gates aprovados são reutilizados para docs. Ruff/formato1102/mypy1034/deps131,
head0067/check sem operações/API200 e cinco CLIs readonly PASS. ColdFK472combinadas/
398isoladas são metadata existente carregada, sem DDL. BASE254/convergência `23fd76b` e fecho US55 concluídos; D04, conservação específica, backups, frontend e018G1 mantidos.


## US56 — cortes manuais sucessivos verificados (R103)

Core `3ee2d40` e gate `593fb28` confirmados, BASE256. Sem nova CLI/endpoint ou autorun.
Contrato [cortes manuais](contracts/manual-handoff-history-cuts.md) e detalhes em
[verification](verification.md). Dois/três cortes reais incluem nova Message ou nota,
retirada de cada lote após180dias, CER com owner único e auditoria por data própria.
Sem nova Message, H/N-only ainda é preservado; não criar nota artificial para limpar.

Gate39 testes distintos executados PASS/zero skips, dez de arquitetura US55 reutilizados.
Para reprodução futura somente em banco de teste destinado ao cenário, os arquivos são:

```bash
uv run --no-sync pytest -q tests/integration/test_manual_handoff_history_cuts.py tests/integration/test_manual_handoff_history_cuts_migration.py --tb=short
```

A execução original foi dividida em blocos sem repetir os casos aprovados e incluiu
dois negativos legados e uma proteção de captura. Migração exige RC e full NOWAIT antes
DDL; DOWN recusa vários cortes vivos/opacos e preserva singles0067 compatíveis.
Dev subiu normalmente para0068, check sem operações/API3x200, cinco CLIs help/status
readonly e coldFK472/398 PASS. Nenhuma retirada mutante em dev, deploy ou provedor real.
Convergência `b50150d` e fecho US56 concluídos; D04/fiscal-reserva/backups/FE/018G1 mantidos.


## US57 — lotes manuais sem nova Message verificados (R104)

Core `89d5c2d` e gate `d2a91af` confirmados, BASE258. Nenhum novo comando/autorun.
[Contrato](contracts/manual-handoff-zero-message-cuts.md) e [evidências](verification.md).
Após primeiro corte com conteúdo comprovado, novo ReopenAI/Hmanual/Close sem Message
ou nota é retirado em seu próprio prazo. Dois zeros podem repetir seq com ctrl↑;
nota epositivo posteriores continuam válidos. Não criar nota para limpar nem aceitar
recibo vazio: Source inteira, ownR5 e todos os impedimentos são obrigatórios.

Gate57distintos executadosPASS0skip=19unit+28PGHTTP/mig+10arquitetura. Para reprodução
futura apenas em ambiente de teste próprio, sem repetir para documentação:

```bash
uv run --no-sync pytest -q tests/unit/test_handoff_zero_msg_cuts.py tests/integration/test_manual_handoff_zero_msg_cuts.py tests/integration/test_manual_handoff_zero_msg_cuts_migration.py --tb=short
```

Gateoriginal incluiuunitbase15, focaisUS56/capture/arquitetura e execuçãoporblocos.
Ruff/formato1109/mypy1039/deps131/dev0069UPnormal/currenthead/checkzero/API3x200/
5CLIshelp-statusreadonly/coldFK472-398 PASS. DOWNrecusazero/seqduplicada antesDDL,
permite múltiplos positivos68/legacy67compat; semstamp/apagarprovas. Nenhuma retirada
mutante emdev/prod/provider. convergência `3329844` e fecho US57 concluídos; IMP017parcial e
D04/fiscal-financeiro-reservasespecíficas/backups/cópiasexternas/FE/018G1 preservados.


## US58 — gate executado R105

[Contrato](contracts/cancelled-turn-conversation-content.md), 0070 implementada/corebbed6eb.
FluxofrescoPilotFlow/intakeenvelopecanônicoRepository/worker (semHTTPsigned)/worker/RuntimeFake
Assume→cancelcontext_changed+Ocancelled→Close→dois30marcos→180dias/contentonly, Scope/
Root/CERprotegidos. Testesfuture/late200→201/coortemista/holds/partial/atomic/replay/RR
K1 e novoM2-history snapshot foram executados; gate43 constitui aceite deste recorte.
Ownmigration3OIDs+2FN2triggers/UQFKdelta/0DML/RCNOWAIT/DOWNmissingMrecusa/legacyalivecompat.
Complemento focalRRfinish-turnRetention/69/arch/static/dev70check/API5CLIreadonly/cold,
semfullrepo/docsrerun/retentorDev/providerreal. Gate57éhistóricoUS57; fasesexternaspreservadas.


GateUS58:43testes distintos executados e aprovados, semskips:26pipelinePG-Chroma/
HTTP,2migração,5legados/turnRetention-RR e10arquitetura. Integrações novas em
[fluxo](../../../tests/integration/test_cancelled_turn_content.py) e
[manutenção](../../../tests/integration/test_cancelled_turn_content_migration.py).
Runtime/embeddings/gateway são sintéticos; entrada canônica Repository+InboxWorker
não éwebhookHTTP assinado. JWTlogin/GET/revogação sãoHTTPreais locais. Minimização
30dias e180dias, late200→201, rollback/countapósCOMMIT/oldRRnovoM2/RCnormalizado e
DOWN protegido comprovados. Ruff/formato/mypy/deps/devUP0070check0/API3x200/cincoCLI
helpstatusreadonly/coldmetadata focal18FKs inclusivepilot-worker-turn passaram; registros globais
isolados têm limitação explícita emverification.md. Não executar
retentor emdev/prod como smoke. BASE260, convergência `258d98f` e fechoUS58 concluídos.

FechoUS58 confirmado após convergência `258d98f`; próximo próprioSpecKit, IMP017parcial.


## US59 — gate executado R106

[Contrato](contracts/cancelled-turn-contact-erasure.md). FreshpipelineUS58Assume+pause,
coorte2+cancelada, dois30marcos/content180→CER elegível. MesmoT/id/oitoScopefields,
0RootContactCI/oldScope eI-K-E-OopaquesownCER; replayantigo0/novoSIDnovoRootsemhistória,
Holdreleasedcreate/releaseidempotentes/novoHoldDenied/GET404/listsemopaq/revocation,
mapperfailclosed/coldgraphfullsemHTTP. Negativosfuture/lateclocks/unknownmixed/holds/
reservaexport/partialdeferredCOMMITcancel/twocycles/oldRR/T-Hlocks/DeleteTruncateReplay
preservamprovas econtagenssócommit. Ownmig6OIDsABIs/backups/2helpers2trig/FK2CKnullable/
0DML-RCNOWAITboth/70protect→71admit/Downopaqrefuse-liveMpresentORretired70compat.
Complementoúnico focal70/69/holdreplay/arch10/static/deps/dev71UPcheck/API3x200/CLIs
readonly/3coldfullgraphsregistrypure. Semfullrepo/repeatdocs/retentorDev/providerreal.


GateUS59:42testes distintosPASSsem skips (21pipelinePG-Chroma-worker/HTTP+4mig+7legados+
10arquitetura). [Fluxo](../../../tests/integration/test_cancelled_turn_contact_erasure.py)
e [manutenção](../../../tests/integration/test_cancelled_turn_contact_erasure_migration.py).
Runtime/embeddings/gatewayFAKES, inboxporRepositoryInboxWorker nãoHTTPsigned; login/
JWTGET/revogação sãoHTTP reais locais. SameT/Scope8/RootNULL/CERcomplete/oldSIDinert/
newSIDRootfresh/releasedHoldreplay/unknownclocks/COMMITcanceloldRRconfirmados. Downnega
opaqantesDDL;Scope10MliveOUretirada70compat elegado69R5zeroCutsinalterados.
Ruff/formato1133/mypy1044/deps131/dev71UPcheck0/API3x200/cincoCLIreadonly/cold474-400/
3x570FKs/87tabelassemHTTP e registrysemSettingsconstruction-network PASS. Nunca usar
retentorDevmutante como smoke. BASE262, convergência `f62ebb2` e fechoUS59 concluídos.

FechoUS59 apósconvergência `f62ebb2` confirmada; IMP017parcial/próximo próprioSpecKit.


## US60/R107 — plano histórico de validação

RequerPG17 *_test/Chroma local/Python3.12/dependênciasuv. PrincipalúnicoDB/tests/Git;
contrato [R107](contracts/agent-reply-conversation-content.md) orienta cenários.
Produzir replymodelo/policy/availability-readonly, gatewayfakeaceita e callbackreal
normalizedouSDK comprova delivered/read; fechar/30duasmin/180lasttransport. Espera
remover2M/D+selarI e preservarT/R/K/E/output_status, cadastro/callbackTo. Unknownreason,
accepted/future/holds/mixed/partial ecallbackscontraditórios protegem. ProvaroldRR/new
assignment/locks/deferredcommit/recovery/DownrecusasemDDL e legadoscompatíveis.
Comandosfocais quandoimplementados: uv run --no-sync pytest -q tests/integration/test_agent_reply_content_retention.py tests/integration/test_agent_reply_content_retention_migration.py.
Não apresentar cenário planejado comotesteexecutado, nem fakescomofornecedor real.


## US60 — gate executado R107

Fluxo [PG/Chroma/worker/callbacknormalizado/JWT](../../../tests/integration/test_agent_reply_content_retention.py)
e [manutenção](../../../tests/integration/test_agent_reply_content_retention_migration.py).
Gate41distintosPASSzero skips=25críticos(22fluxo+3mig)+16complemento(6finishPG+10arch).
ModelJSON viaFakeClient/embed/gatewayfakes; HTTPJWT real, callbacksautomáticos noport
NormalizedUpdate (nãoSDK/HMACnessecenário). Ownmiglegacyhuman49exercitaSDKHTTPfake/HMAC.
Executado:3famíliasxdelivered-read/30-180/TTLfromlateCB/cadastroprotegido/readeroutput
statusreal/currentrevocation/unknownmixed/holdsactivefuture-reviewoverdue/late200→201/
CBmissing-corruptfuture/locks/oldRR/rollbackcancel-deferredcommit/2operadores/DownfullABI.
Ruff1136/mypy1046/deps131/devtest72normalUPcheck0/API3x200/5CLIhelp-statusreadonly/cold
4744003x570semHTTPPASS, semretentorDev/provedorreal/deploy. Corefb97501/gate87be706/
BASE264; não repetirgatepara docs. Convergência/fecho ainda pendentes neste registro.


## US61 — plano histórico de validação R108

PG17*_test/ChromaHTTP/Python3.12/uv; rootúnicoDB/check/testGit. ProduzircancelantesPOST,
WhatsAppSendRejectedtipada ecallbacksfailed/cancelled próprios,3famíliasconhecidas.
Depois30input/result/180lastbusiness-transport esperar2M/Dretiradas/Isealed/R-SIDNULL
legítimoouSIDreal/T-RootCIprotegidos/readerstatusreal ecallbackNoSIDdeny, semreenvio.
Unknown/errorcodecontraditório/OO-Mincoerentes/future/holds/mixedprotect; DKretiredNULL→SID
NN/oldRRfailclosed. Próprios testesfuture test_agent_reply_terminal_retention.py e
migration correspondente terão catálogo/downcompat+preflight. SemrodarretentorDev.
[ContratoR108](contracts/agent-reply-terminal-content.md), gateatualaindaé41daUS60,nãoUS61.


## US61 — gate R108 executado

[FluxoPG/Chroma/worker/CBnormalizado/JWT](../../../tests/integration/test_agent_reply_terminal_retention.py)
e[manutenção](../../../tests/integration/test_agent_reply_terminal_retention_migration.py).
36DISTINTOSPASS0skip=20críticos(15fluxo+5mig)+16complemento(6finishPG+10arch).6positivos
representativos/4formas, uncertainty/CBcontraditório/code999semwitness/future/OOfailed/
OOcancel-Mqueued protegem; DKNULLlateSIDRC23514/RR40001, rollbackRuntimeError-CancelledError/
retryidem, JWTcancelled/content_removedsemtext/revocation401. DownrefusednegativeR antesDDL,
72autoRead-humanDelivered e71opaqueCERcompat, catálogo8OIDs1helper3CK2null eNULLtruth-table.
Ruff1139/mypy1048/deps131/devtest73UPcheck0/API3x200/5CLIreadonly/cold474400570x3PASS.
Fakesmodelo/embed/gateway explícitos; callbacksautoNormalizedUpdateport, nãoHMAC/SDKnos
positivos; legacyhumanmigSDKHTTPfake+HMACreal. SemretentorDev/providerreal/paid/deploy.
Core98b2e0e/gate51e4268/BASE266; não repetirgatepara docs. Convergência/fecho pendentes.


## US62 — plano histórico de validação R109

PG17*_test/ChromaHTTP/uv;rootúnicoDB/check/test/Git. ProduzirTcancelContextChanged,
Auditmininput/result30 eAdminHcreate-release, conteúdo180 eCERUS59. AntesCERCanonical
HoldAudittrue/ParentEndedfalse permiteholdAuditoria semretirada;depoisOpaqueTproven
naCERclock eTTL12calmoCadaAudit±1us removem3famíliassemalterarT/H/CER/K/I/E/O. Confirmar
siblingindependência/2T/oldAuditReceiptclock/FR140replay/dupdecodedJSON/future/holds/
oldRR-rollback-cancel-contagens/DownbeforeDDL e45legados. Model/embed/gatewayfakes,
PGChomra-controles-workerreais, callbacksHMACsóseexecutados. SemretentorDevmutante.
[ContratoR109](contracts/opaque-turn-audit-retention.md); gate36US61nãoéaceiteUS62.


## US62 — gate R109 executado

[Fluxo](../../../tests/integration/test_opaque_turn_audit_retention.py) e
[manutenção](../../../tests/integration/test_opaque_turn_audit_retention_migration.py).
18DISTINTOSexecutadosPASS0skip=16críticos(10PG-Chroma-worker-minH-CER+6mig)+2PGlegados
HandoffAudit.10arquiteturaUS61reutilizados(0src/testarchdelta), semexecutá-losnovamente.
Trêsfamilias/staged-input-result/both/refISOfracs/12calmo±1us/coorte2T-siblings/oldR
RecordedAtbeforeCER-Hold-overdue-disabledUser/RawJSONpersistido-escapeddups/virtualscope/
futureCER1us/oldRRrestore/rollbackRuntime-Cancel/replay/Downconservador-protected45→48
confirmados. Ruff1142/mypy1050/deps131/devtest74normalUPcheck0/API3x200/5CLIreadonly/
cold474400570x3PASS. Model/embed/gatewayfakes eInboxRepository vsPGChroma-worker-cases
reaislocais; nenhumHTTPsigned/paid/providerreal/retentorDev. Coref5a708c/gate3da426f/
BASE268; T580convergência/T581fecho pendentes, não repetirgatespara docs.


## US63 — como verificar a retirada do cadastro após resposta sem SID

Os testes de comportamento estão em `tests/integration/test_no_sid_reply_contact_erasure.py` e os de upgrade e downgrade em `tests/integration/test_no_sid_reply_contact_erasure_migration.py`, ambos na raiz do backend. Execute-os em série na base de testes com PostgreSQL e Chroma. Os exemplos exercitam três famílias de resposta, cada uma com cancelamento antes do envio ou rejeição definitiva. A prova inclui a preservação de respostas com SID, a possibilidade de retry sem envio e o rollback de uma retirada parcial. Consulte os resultados e os componentes simulados em [verification.md](verification.md).

## Simulações após a carência

No backend, `python -m pousada.data_retention closures --status` mostra contagens de simulações com conteúdo pendente em encerramentos vigentes após a carência. `eligible`, `held` e `blocked` separam as executáveis, as protegidas e as que precisam de avaliação. `at_deadline` conta quantas dessas execuções atingiram sete dias desde o fim da carência, inclusive as protegidas.

Use `closures --once --limit 100` para uma rodada ou `closures` para execução contínua sob supervisão. As contagens de retirada refletem commits. Uma falha retorna código de saída 1 no modo de rodada única. O modo contínuo avança aos demais candidatos e revisita falhas. O escopo desta operação é o conteúdo local das simulações. A confirmação de descarte integral e a supervisão no piloto continuam pendentes.


## FAQ publicada da pousada após a carência

Depois de publicar a FAQ, configure o executor com os identificadores da pousada, do documento e da versão. Mantenha o worker de conhecimento ativo para processar a fila de limpeza vetorial.

```bash
python -m pousada.knowledge_data_retention run \
  --pilot-faq "$TENANT_ID" "$DOCUMENT_ID" "$VERSION_ID"
```

A cada rodada o executor consulta o encerramento vigente da pousada. Antes do fim da carência registra `not_due`. Quando a carência vence, confere a versão e o original, respeita os impedimentos e registra `queued` ao confirmar o arquivamento. Após a limpeza vetorial, os estágios `knowledge` e `originals` confirmam a retirada do texto e a purga física. O contador `failed` indica uma falha que permite nova tentativa com a mesma configuração. Após uma interrupção, reinicie o executor com os mesmos argumentos. Repita `--pilot-faq` para cada seleção adicional. Use `--once` para executar uma rodada e `--status` para consultar as contagens em modo de leitura.

### Acionamento individual

Identifique a pousada, o encerramento confirmado pelo proprietário, o documento e a versão publicada da [FAQ v1](faq-regras-da-casa-v1.txt). O comando abaixo opera sobre esses quatro identificadores. A verificação exige os bytes da FAQ publicada e recusa documento divergente, outra versão no mesmo documento e impedimentos ativos.

```bash
python -m pousada.knowledge_data_retention closure-faq \
  --tenant-id "$TENANT_ID" --closure-id "$CLOSURE_ID" \
  --document-id "$DOCUMENT_ID" --version-id "$VERSION_ID"
```

O resultado `queued` indica que o documento foi arquivado e a limpeza vetorial foi enfileirada. O worker normal processa essa fila. Depois, uma rodada de `python -m pousada.knowledge_data_retention run --once` retira o texto e purga o original local. Verifique o resultado das duas etapas. Uma repetição do primeiro comando reconhece a operação já enfileirada ou o descarte concluído. Em caso de impedimento, o resultado é `blocked` e o original permanece protegido. [Prova com PostgreSQL, Chroma e arquivo local](../../../tests/integration/test_pilot_faq_closure.py).
