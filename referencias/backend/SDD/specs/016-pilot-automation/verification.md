# Evidências — IMP-016

## Baseline/T001 — 2026-11-15

Spec604acdc,plano223b85f,tasks/analyze a1b81d8 publicados e SHA remoto confirmado.
Contexto016/checklist16/16/constitution3.0.0,dep014/015 e ignorados conferidos;backend
no pai de SDD. PG17/Chroma1.5.9 locais dedicados já prontos,baseline015 final1412 PASS
sem skips (267,10s). Sem novas dependências,provider ou regra comercial inventada.
D04,D06/DP015,DP006/013/014 continuam identificadas. Sem hooks de extensão.

## T002–T007 — domínio e contratos — 2026-11-15

Primeira prova falhou por módulo pilot ausente (RED). Implementados AgentPilotPolicy/
PilotConfiguration/PilotRule,decisões limitadas e AgentTurn com factories explícitas,
marker imutável de geração,prazo persistido e resultado protegido. Não há ação de confirmar,
bloquear,cobrar,reembolsar ou dar desconto no conjunto de decisões. Política vazia não
herda PMV;regras normalizadas por tenant com limites/revisão/autoria.

AutomationContext contém somente histórico público bounded e identidade observada do
servidor;contexto incompleto/sem pousada/anexo sem interpretação não inicia geração.
AgentCollectedIntent e AgentRequestLink preservam escopo,campos/pendências e última revisão;
validação de coleta extraída da entidade existente para função pura compartilhada,sem
contact/membership/JWT artificiais. Terminais e resultado tardio não viram nova geração.

Ports puros congelados em agents/conversations/knowledge/reservations para runtime,
política/turnos,busca,elegibilidade,contexto,trigger,handoff,despacho,coleta e agenda.
Registrados os três agregados no lifecycle de arquitetura. Nenhum consumidor SQL/HTTP/
worker foi implementado ou habilitado por esse marco.

Comandos executados sequencialmente,UV_CACHE_DIR=/workspace/.cache/uv:
- uv run --no-sync pytest -q tests/unit/test_pilot_agents.py tests/unit/test_agents.py
  tests/unit/test_reservation_requests.py tests/unit/test_reservation_operations.py
  tests/unit/test_manual_bookings.py tests/architecture:81 PASS,zero skips (2,80s).
  São41 casos novos de domínio e40 regressores/camadas.
- uv run --no-sync ruff check .:PASS;ruff format --check .:669 arquivos;
  uv run --no-sync mypy src tests:628 arquivos,PASS.

Próximo:T008–T010,provas PG e migration0025/models/mappers/repos de quatro tabelas,
sem habilitar atendimento live antes da integração/fences das histórias.

## T008–T010 — PostgreSQL e migration0025 — 2026-11-15

Domínio/ports publicados e remoto confirmado emab2c816. Prova inicial reproduziu repository
pilot ausente. Quatro tabelas próprias implementadas,com UQs/FKs scoped,CHECKs,mapper que
chama factories reconstitute e trigger que preserva identidade/contexto,prazo,marker de
geração e terminais. Sources têm vínculos scoped às versões/chunks e textos protegidos.
Policy target/autor têm FK de tenant;JSON e coluna do destinatário são consistentes.

Request snapshot opcional protege revisão observada antes do modelo,distinta da última
revisão escrita pelo agente. Tipo público puro contém IDs/versões/proposta,sem agregado
estrangeiro ou JWT artificial;restauração de valores JSON estrita fica na infraestrutura.
RequestLink pertence a reservations e vincula request e turn por escopo/conversa. Tipo
SourceKind.HANDOFF/shape SQL registrados;nenhuma fila/runtime live foi habilitada ainda.

Primeiras execuções corrigiram DDL de função/trigger separados para asyncpg e limpeza da
função no teste que reconstrói todo o banco. Migration0025 foi reaplicada somente no banco
sintético dedicado antes do gate final. Upgrade/downgrade recusa dados antes de DDL;
0024/simulações e cadeia histórica continuam preservados. Models/fixtures/head esperados
atualizados e limpeza ordenada não exige cascata no runtime.

Focal PG/domínio/migration/metadata/arquitetura:97 PASS,zero skips (17,47s). Inclui
replay,restauração,recusa de novo marker,terminal SQL imutável,foreign property/message
realmente existentes,link scoped/destinatário estrangeiro e downgrade com dados.
Ruff/formato676 e mypy634 PASS. Regressão completa com PG/Chroma locais:
uv run --no-sync pytest -q -x --tb=short:1468 PASS,zero skips,25 avisos existentes (236,08s).
Modelo/embeddings/gateway permanecem fakes identificados;nenhuma chamada paga/envio externo.

Este marco publica persistência e evidências em main;confirmar remoto antes de T011.
Próximo:T011–T012,contexto público limitado da conversa e trigger durável atômico à inbox.
US1–US3,CLI/gate final/convergência016 continuam pendentes;10/38 tarefas concluídas.

## T011 — contexto público da conversa — 2026-11-15

Persistência publicada/remoto confirmado em9911255. RED reproduziu ReadAutomationContext
ausente. Caso público agora valida tenant/concessão,conversa AI/open,último inbound,canal/
conexão/prova/pousada/identidade atuais e oferece comparação de snapshot sem usuário fictício.
Leitura de contexto e port AutomaticHandoff foram separados antes de consumidores,evitando
mutação ainda não implementada no leitor. Nenhuma rota/dispatcher/LLM live é liberado.

HistoryReader pertence a conversations:queries scoped/ordenadas/limitadas,sem notas
internas. Falas humanas têm human_authored explícito. Envio sending/uncertain é observado
como incompletude,sem copiar seu texto como acordo;known failed/cancelled/queued não vira
fala confirmada. Excesso de histórico/texto/anexo não concede geração nem omite limite
silenciosamente. Canal de fixture tem prova sintética de inbound coerente,sem alegar Twilio real.

pytest tests/integration/test_pilot_conversations.py tests/integration/test_pilot_persistence.py
 tests/unit/test_pilot_agents.py tests/architecture:75 PASS,zero skips (7,24s).
Inclui controle humano/encerramento,piloto/propriedade/canal/conexão revogados,dois tenants
existentes/pousada estrangeira,histórico com acordo humano/nota/resultado incerto e limite.
Ruff/formato678,mypy636 PASS. Última regressão completa permanece1468 no9911255.
Próximo:T012,trigger durável atômico à materialização da inbox;11/38 tarefas016.

## T012 — trigger durável atômico — 2026-11-15

Contexto publicado/remoto confirmado em6e29658. Prova RED reproduziu QueuePilotTrigger
ausente. Caso de uso implementa AutomationTriggerQueue por port,outbox IDs-only estável
UUID5/message e retry_safe para conciliação futura,sem payload de texto/credencial.
ReceiveMessage chama a fila na mesma SQL da mensagem/anexos e settlement da inbox,somente
AI/open. Waiting_human/human continuam atualizando a pendência/histórico existente.

Composição aceita factory explícita da fila;ligação padrão fica paraT019 junto do registro
do consumidor. Refinamento registrado em research/tasks antes de implementar:evita produzir
unknown_handler durante publicação incremental em main,sem novo flag comercial/Settings.
Ainda não há execução LLM ou automação pública habilitada por esse marco.

Provas usam worker real de inbox,PG e fila SQL:replay preserva uma mensagem/job;falha injetada
após INSERT da outbox faz rollback de ambos e retry conclui uma vez;texto da exceção não
vai ao log;mensagem waiting_human não gera outro job. Comando:
pytest tests/integration/test_pilot_trigger.py tests/integration/test_pilot_conversations.py
 tests/integration/test_conversation_inbound.py tests/unit/test_conversation_inbound.py
 tests/unit/test_conversations_worker.py tests/architecture:38 PASS,zero skips (6,13s).
Ruff/formato680,mypy638 PASS. Último gate completo1468 permanece no9911255.
Próximo:T013–T014,provas/contrato público de busca de serviço sem JWT humano fictício,
reusando validação/filtros/provas012/015 e revalidação atual da conversa.12/38 tarefas.

## T013–T014 — busca de serviço com autoridade própria — 2026-11-15

Trigger publicado/remoto confirmado em99cc427. Prova RED reproduziu factory de contexto
ausente. AuthorizedConversationSearchContext identifica conversa/trigger/controle/pousada/
prazo e índice/perfil sem ator,membership,auth_version ou JWT inventados. SearchPreparation
aceita união de contextos tipados;buscar como funcionário continua exigindo claims atuais,
manage_files e vínculo. Uma preparação de conversa é explicitamente recusada pelo resolver
humano,mesmo com claims de owner válidos.

Prepare/ResolveConversationSearch revalidam contexto antes/depois de embedding/Chroma,
índice/perfil/filtros e provas de publicação/manifesto/ACK012. Resolução compartilhada foi
extraída dentro do próprio knowledge,sem relaxar autorização humana. Composição fecha
SQL antes de embedding e limita orçamento ao deadline;contexto revogado/vencido não libera
fontes. Fonte selecionada é revalidada via SQL015,sem outro embedding. Factory de fontes
pode ser ligada à snapshot SQL do finalizador/dispatcher;conveniência standalone não deve
substituir essa ligação em efeitos de negócio. Nenhuma chamada LLM foi habilitada.

PG/Chroma reais,READY inicial sintético e embeddings determinísticos:9 provas novas de
serviço cobrem retorno elegível/retirada,tomada de controle/piloto/pousada/trigger/índice,
revogação/prazo durante embedding e separação de autoridade humana. Prova de I/O verifica
SQL fechado;contador confirma uma chamada de embedding mesmo após elegibilidade/retirada.
Focal recuperador humano/simulação/serviço/arquitetura:62 PASS,zero skips (59,63s).
Ruff/formato683 e mypy641 PASS. Gate completo:
uv run --no-sync pytest -q -x --tb=short:1490 PASS,zero skips,26 avisos existentes (252,08s).
Sem provider real,efeito pago ou envio externo. Não equivale a fluxo live016 completo.

Este marco publicaT013–T014;confirmar remoto antes deT015–T016,runtime de decisão do piloto
com JSON/citações/coleta/consulta limitados e sem tools comerciais.14/38 tarefas016;
US1–US3,composição padrão,gate final/convergência continuam pendentes.

## Correção de importação fria de T014 — 2026-11-15

T013–T014 publicados/remoto confirmado emd35911d. O novo consumidorT015 revelou ciclo
não visto no gate1490 pela ordem de imports:retrieval importava o valor ConversationSearchScope
através de domain/ports;__init__ desse pacote reexporta SearchQueryRepository,que depende de
retrieval. Processo novo importando PilotRuntime/SearchPreparation falhava antes do adapter.

Valor puro movido para knowledge/domain/conversation_search.py;ports importa o valor,
sem dependência inversa do domínio para pacote de ports. Autoridades e busca preservadas.
Prova arquitetural agora importa retrieval em subprocesso independente e impede regressão.
Smoke frio de PilotRuntime e main/create_app passou. Focal domínio/arquitetura:27 PASS
(3,03s);PG/Chroma/busca de serviço/simulação/arquitetura:44 PASS,zero skips (44,23s).
Ruff/formato684,mypy642 PASS. Última regressão completa permanece1490 antes desta correção;
nenhum novo gate completo foi presumido. Não houve alteração de dados/migração/fornecedor.

Próximo:retomarT015–T016. Contrato JSON de runtime em preparação local;testeT015 preservado
em /tmp/imp016-test_pilot_runtime.pending.py durante o gate desta correção,para não publicar
um import de adapter ainda inexistente em main.14/38 tarefas;runtime live ainda não habilitado.

## T015–T016 — runtime de decisão do piloto — 2026-11-15

Correção fria publicada/remoto confirmado em4fb96fa. Após corrigir imports,RED do teste
T015 reproduziu adapter inexistente. PilotChatRuntime implementa port puro com uma chamada
ChatOpenAI,JSON textual estrito,sem tools/retries,prompt obrigatório de IA/hierarquia e
histórico público com autoria humana. Tenant/conversa/contato/destinatário e chave não
entram no prompt;somente projeções autorizadas de catálogo/fontes/política.

reply exige texto<=1600/citações fornecidas;collect/availability não aceitam answer factual
e somente traduzem intenção/query habilitada/catalogada,sem gravar negócio. Datas canônicas,
instantes com fuso normalizados UTC,quantidade inteira e base do recurso são verificados.
Campos extras,ação comercial,citação inventada,tool_calls,perfil ausente,contexto incompleto,
sem pousada/base,limites e erros resultam em código estático sem exposição de payload.

Conexão SDK/perfil/uso extraídos para runtime_chat,compartilhados com simulação;prompts e
schemas continuam distintos. Prova RED adicional mostrou JSON válido com finish_reason=length
aceito como resposta;ambos adapters agora recusam truncamento ou motivo final incompatível,
preservando uso conhecido. Uso ausente continua null,custo não é inventado.

Focal domínio/runtimes/arquitetura:93 PASS,zero skips (9,57s). São29 provas de runtime piloto,
12 do adapter de simulação e52 de domínio/camadas. Incluem SDK verdadeiro com MockTransport,
uma chamada real à interface sem rede,e cancelamento assíncrono efetivo em5s sem segunda
chamada. Nenhum provedor real ou efeito pago. Ruff/formato687,mypy645 PASS.
Gate completo:uv run --no-sync pytest -q -x --tb=short:1521 PASS,zero skips,
25 avisos existentes (257,06s). Inclui regressões012/014/015 e importação fria em subprocesso.

Este marco publicaT015–T016 e contrato final do runtime;confirmar remoto antes deT017,
coordenação durável por mensagem/claim/versão/fontes e efeitos SQL atômicos. Rascunho do
teste anteriormente em /tmp foi restaurado e está incluído neste marco.16/38 tarefas;
nenhum handler/dispatcher automático novo foi habilitado ainda.

## Pré-requisito de T017 — gatilho vinculado ao recebimento — 2026-11-15

Runtime publicado/remoto confirmado em4dca1a8. Preparação do executor identificou que o
payload precisava preservar control_version do recebimento:ler somente o controle atual
permitiria reinterpretar mensagem antiga após assume/release. Contrato/plano/tarefas foram
refinados antes do consumidor. Prova RED reproduziu campo ausente;queue agora exige inteiro
positivo e ReceiveMessage fornece a versão da conversa sob o mutex/SQL da materialização.
Evento continua somente com IDs/schema/versão,sem texto. Teste PG conserva versão1 após
controle avançar para3,sem novo job. Não há consumidor padrão habilitado ainda.

AutomationContext captura trigger_received_at UTC do registro original. Timestamp legado
opcional permite leitura,mas não concede geração;domínio impede preparar antes da mensagem
e runtime/busca recusam contexto sem horário. Payload/JSON são de componente ainda sem
montagem padrão,sem migração/reescrita de eventos antigos. ExecutorT017 deverá comparar
versão observada e horário/configuração ativa,sem backfill de ativação/retomada.

Focal trigger/contexto/persistência/busca/domínio/runtime/arquitetura:120 PASS,zero skips
(24,71s),Ruff/formato687,mypy645 PASS. Último gate completo continua1521 no4dca1a8.
T017 permanece em implementação;16/38 tarefas. Dependências de montagem explicitadas:
handoff/avisoT023–T024 e guardT020 antecedem ligação padrãoT019/aceiteT021,sem renumerar IDs.
Próximo:caso de uso PilotTurns e provas de claim/versão/prazo/fontes/uso,sem habilitar fluxo
público parcial. Provider/política de dados continuam indefinidos conforme responsável.

## Núcleo T017 — fases duráveis — 2026-11-15

Pré-requisito publicado/remoto confirmado emb45e1be. PilotTurns valida envelope ID-only
estrito e faz mutex conversa→locktenant→claim fence após espera,sem encurtar lease.
Prepare captura versão ativa/política/contexto e grava marker único antes do I/O.
Generate usa orçamento restante e roda busca/modelo sem conexão SQL nem mutex herdados;
regra determinística pode responder sem modelo e sem fabricar citação documental.
Finish revalida contexto/versão/política/trigger e fontes no snapshot SQL do chamador,
grava turno/fontes/uso/fila em uma transação e confere claim antes de concluir.
Mudanças de controle,inclusive assume/release,pausa,regra ou novo trigger cancelam saída;
uso conhecido continua contabilizado sem custo inventado. Evento pré-ativação é recusado.
Replay terminal não gera nem repete efeitos;marker generating vivo adia,marker vencido
projeta recuperação uncertain sem chamar modelo. Fechamento humano efetivo será provadoT023–026.

Port explícito AutomaticHandoffNoticeQueue precede seu consumidor e restringe aviso ao texto
do servidor. O núcleo depende dele/AutomaticHandoff,não monta stub de sucesso em produção.
Coleta/agenda ficam action_unavailable atéT029–031. Handler/producer padrão seguem desligados.
ConsultasT017/pilot_queries e HTTP T018 ainda pendentes;T017 parcial,16/38 tarefas concluídas.

Provas reais PG/Chroma em test_pilot_turns:replay,modelo sem SQL,contexto alterado,uso,
pré-ativação,claim perdida,claim vencendo durante lock,regra sem modelo,rollback após gravar
fila/fontes/uso e finalização subsequente sem nova chamada. Erros iniciais de fixture foram
corrigidos:modo human exige assignee e Message usa external_message_id/inbox_event_id.
Focal:uv run --no-sync pytest -q tests/integration/test_pilot_turns.py
tests/integration/test_pilot_conversations.py tests/integration/test_pilot_persistence.py
tests/integration/test_pilot_knowledge.py tests/unit/test_pilot_agents.py
tests/unit/test_pilot_runtime.py tests/architecture --maxfail=1 --tb=short:
132 PASS,zero skips (39,04s). Ruff/formato689,mypy src tests647 PASS.
Último gate completo permanece1521 no4dca1a8;nenhum provedor real acionado.

## T017–T018 — consultas privadas — 2026-11-15

Núcleo publicado/remoto confirmado em36bba1c. PilotTurnQueries completa consultasT017;
GET /agent/turns e /agent/turns/{id} usam DTOs explícitos e JSONResponse private/no-store.
Coordenador abre snapshot REPEATABLE READ READ ONLY,autentica token atual e verifica
manage_agents/tenant/piloto/pousada. Lista limita20/max50 e não traz textos. Detalhe separa
status do turno e output_status de entrega,preserva null/custo desconhecido e não oferece
retry. Marker vencido só projeta uncertain;GET não altera SQL nem constrói runtime.
Fonte é revalidada pelo caso público humano CheckPublishedSources no próprio snapshot:
retirada esconde answer/excerpt e mantém recorded_status/usage. Histórico após tomada/pausa
continua legível sob autorização humana;nenhuma identidade de funcionário é inventada.
Pousada inativa é omitida da lista sem bloquear cursor;filtros/IDs estrangeiros não vazam.

Testes HTTP/PG/Chroma verificam recibo/fila/uso,privacidade,paginação/filtros,fonte retirada,
tomada/pausa,role/token/pousada atuais,projeção de marker e nenhuma reexecução. Correção de
fixture:email de login usa domínio example.com aceito pelo validador,sem endereço real.
Focal novo/arquitetura:23 PASS,zero skips (24,37s). Focal ampliadoT017–018/015/arquitetura:
uv run --no-sync pytest -q tests/integration/test_pilot_turns.py
tests/integration/test_pilot_queries.py tests/integration/test_agent_simulation.py
tests/integration/test_agents.py tests/architecture --maxfail=1 --tb=short:
79 PASS,zero skips (73,98s). Ruff/formato693,mypy src tests651 PASS.
Último full1521 no4dca1a8. T017–T018 concluídas,18/38. Próximo:basesT022–024/guardT020,
antes da montagem padrãoT019. Provas completas de handoff/recuperação eUS1–US3 continuam abertas.

## T022–T023 — handoff público/controle — 2026-11-15

Consultas publicadas/remoto confirmado em85b43ba. HandoffAutomation implementa o port
AutomaticHandoff com mutex→tenant→conversa,snapshot original atual e pendência/evento/audit
determinísticos por turno. Não inventa ator humano. Reutiliza notify_handoff_members,agora
com contagem de inserções reais;chamadores009 continuam ignorando retorno sem mudar comportamento.
Target explícito revogado/inexistente não redireciona notificações;pendência fica sem assignee
e zero destinatários. Replay da mesma pendência não muda controle/audit/notificações.
Falha na auditoria após notificações reverte todos os efeitos. Aviso/dispatch continuamT024/T020.

Testes PG novos verificam notificação broadcast/selecionada,elegibilidade,sem destinatário,
escopo/controle/canal e rollback. Fixture de desconexão usa status=disconnected e timestamp
obrigatório;nomes reais das tabelas conversation_handoffs/conversation_notifications.
Callback do modelo fake executa assume/release/pausa pela API e nova mensagem no PG antes
de retornar;o controle completa sem mutex herdado e saída antiga é cancelada com uso conhecido.
Histórico humano sem notas permanece coberto no leitor público. Nenhum modelo/gateway real.

Focal:uv run --no-sync pytest -q tests/integration/test_pilot_handoff.py
tests/integration/test_pilot_queries.py tests/integration/test_pilot_turns.py
tests/integration/test_pilot_conversations.py tests/integration/test_conversation_control.py
tests/unit/test_conversation_control.py tests/integration/test_conversation_inbound.py
tests/architecture -x --tb=short:85 PASS,zero skips (53,71s).
Ruff/formato694,mypy src tests652 PASS. T022–T023 concluídas,20/38.

Gate completo tentado duas vezes,interrompido sem conclusão:consulta SQL preexistente
SELECT vector_records.external_vector_id no teste test_real_candidate_cap_survives_sql_metadata_filter
fica ativa por minutos;diagnóstico60s confirma espera no PG. Processos/consultas próprios
da base descartável foram cancelados. VACUUM ANALYZE somente em pousada_test permitiu
isolado PASS em5,20s,mas não resolveu repetição no full. Portanto a causa segue em análise;
não atribuir sucesso ao full nem enfraquecer prova de fontes. Último full aprovado1521
no4dca1a8. Próximo:registrar corretiva de consulta/plano/provas no Spec Kit e resolvê-la,
depoisT024/T020/T019. Consumer/produtor padrão permanecem desligados.

Handoff publicado/remoto confirmado em93d54f5. CorretivaT039 especificada/planejada antes
de código,com R9 e edge case de coexistência SQL. Plugin temporário /tmp/pousada_query_diagnostics.py
capturou EXPLAIN (54,94 de custo estimado no isolado6,66s) e confirmou relações internas
duplicadas;nenhum código da consulta alterado neste marco.39 tarefas,20 concluídas.
Próximo:prova PG RED de coexistência antes de corrigir correlação e repetir gates afetados.

## T039 — manifesto SQL isolado/materializado — 2026-11-15

Refinamento publicado/remoto confirmado eme7febf9. RED PG reproduziu interferência real:
duas fontes válidas reindex same-index retornavam zero após publicação de revisão diferente
de outro tenant. _has_invalid_manifest_batch_event agora correlaciona a publicação externa;
_published_reindex_batch_exists preserva somente o alias do seu evento como relação local,
incluindo corretamente referência externa ao alias manifest_chunk. Positivos same/copied-index
e negativos de tenant continuam cobertos. Três provas novas invalidam ACK de vetor fora da
seleção e exigem recusa do manifesto completo,inclusive na releitura do texto autorizado.

Correlação isolada aprovou14 provas em62,84s,mas repetia provas globais nos loops por chunk.
Plano refinado antes do próximo consumidor:CTE MATERIALIZED de par job/publicação,com jobs
restritos aos IDs de candidatos limitados ao tenant/índice atual. Contagens,ordinal mínimo/
máximo e prova de todos os batches são preservados;filtros/ACK individual continuam no SELECT
final. Sem migration,provider novo ou ajuste global de PostgreSQL. Plugin diagnóstico e
planos ficaram somente em /tmp,sem código de observabilidade ou credenciais no produto.

Focal PG/Chroma:uv run --no-sync pytest -q tests/integration/test_knowledge_search_repositories.py
tests/integration/test_knowledge_retrieval.py -x --tb=short:17 PASS,zero skips (15,60s).
Gate completo sem plugin e sem manutenção entre fases:
uv run --no-sync pytest -q -x --tb=short -o faulthandler_timeout=60:
1576 PASS,zero skips,25 avisos existentes (303,49s). Ruff/formato694,mypy src tests652 PASS.
Consulta diagnóstica após término confirmou zero queries ativas restantes na base teste.
T039 concluída,21/39 tarefas. Próximo:T024 aviso restrito,T020 guard e T019 composição padrão;
depois provas US1–US3/convergência. IMP016 continua aberto,sem claim de fornecedor real.

## T024 — aviso fixo com estado corrente — 2026-11-15

Corretiva publicada/remoto confirmado em91b5809. QueueOutgoingText implementa o port
AutomaticHandoffNoticeQueue,com corpo HANDOFF_NOTICE_TEXT exatamente igual ao aprovadoR4:
"Vou verificar com a equipe. A confirmação será feita pelo atendimento humano."
Não recebe texto/clientkey do chamador;UUID5(turn,handoff-notice) e SourceKind.HANDOFF
mantêm uma identidade. Exige mutex/tenant,pêndencia derivada do turno,waiting_human,controle
original+1,pousada/canal/conexão/contato e latest inbound por ID,mesmo com timestamps iguais.
Janela010 vencida preserva pendência/notificação e cria Message cancelada na mesma SQL;
dispatcher não chama provider para mensagem cancelada. Replay não repete fila.

PrepareDispatch revalida corpo/autor/texto,pendência/trigger/modo e exige guard de origem
explícito para HANDOFF. Guard ausente recusa. Composição da fila liga repos do próprio módulo;
nenhum stub ou handler novo instalado em produção. O ramo AUTOMATIC anterior só será
integrado ao guard de origem real emT020;produtor padrão continua desligado atéT019.

test_pilot_notices usa PG real para fila/controles/janela/pendência;somente attestation da
origem AgentTurn é fake identificada. Não alegar fluxo live nem fornecedor real. Provas:
idempotência,corpo fixo,origem explícita,human/version/pendência/trigger/canal alterados,
corpo arbitrário com fingerprint coerente,escopo/turnID/handoffID incorretos e janela vencida.
Focal novo/arquitetura:24 PASS,zero skips (6,39s). Focal ampliado010/014/016/arquitetura:
uv run --no-sync pytest -q tests/integration/test_pilot_notices.py
tests/integration/test_pilot_handoff.py tests/integration/test_pilot_turns.py
tests/integration/test_outgoing_dispatch.py tests/integration/test_outgoing_http_flow.py
tests/unit/test_outgoing_media.py tests/unit/test_outgoing.py tests/unit/test_outgoing_domain.py
tests/architecture -x --tb=short:104 PASS,zero skips,1 aviso existente (27,00s).
Ruff/formato695,mypy src tests653 PASS. Último full1576 no91b5809,antes deste marco.
T024 concluída,22/39. Próximo:T020 autorização de origem durável/fontes/versão e composição
obrigatória do dispatcher,seguidaT019 e provas integradas. US1–US3/convergência seguem abertas.

## Contrato T020 antes dos consumidores — 2026-11-15

Aviso publicado/remoto confirmado em2c4bb00. PilotSourceEligibility expõe somente eligible;
PilotKnowledge o estende com search. Dispatcher receberá capacidade de revalidar fontes
no mesmo snapshot SQL,sem construir embedding/modelo. Contrato/plano refinados para RR no
MessageHandler e guard obrigatório também para AUTOMATIC,com fixtures sintéticas explícitas
nos testes010. Domínio/ports verificados antes de consumidores:mypy653 e10 provas de
arquitetura PASS (2,68s). T020 ainda pendente,22/39 tarefas;próximo:provas PG e guard/composição.

## T020 — origem durável antes do envio — 2026-11-15

Port publicado/remoto confirmado em1b2f6f0. AuthorizePilotDispatch verifica turno terminal,
output/message/clientkey/corpo/trigger/tenant/pousada/conexão,binding de agente ativo/revisão
e política capturada atual. Resposta factual exige fontes persistidas correspondentes e
ScopedPilotSourceEligibility ligado à mesma SQL;regra exige correspondência literal ao
snapshot atual. HANDOFF exige receipt/status/body fixo e mantém os gates de pendência/
latest trigger/controleT024. Collect/availability permanecem recusados até templatesT031.
AUTOMATIC sem guard é recusado. Factory de produção sempre instala o guard real;fixture010
atesta somente origens sintéticas de seus testes,sem fallback permissivo no produto.

MessageHandler inicia RR antes de qualquer consulta da preparação,fecha SQL antes do
gateway e conserva mutex010. DBAPIError antes de invocar gateway é retry seguro de SQL;
depois da invocação conserva semântica de efeito possível,sem novo POST. RED PG mostrou
serialização40001 antes de I/O virando uncertain;correção deixa pending e a preparação
seguinte envia uma única vez. Outra prova segura tenant lock no PG,confirma worker bloqueado
via pg_blocking_pids,pausa pelo caso público real e libera lock:RR detecta revisão antiga,
repete preparação e cancela sem gateway. T032 deve alterar revisão de controle de Agent
junto à política,sem novo draft/active pointer;prova de concorrência dessa escrita segueT032.

test_pilot_dispatch cobre guard real para fonte/regra/aviso,fonte retirada,pause/draft/
ativação/política/trigger/body/origin alterados e ausência de guard. Três testes usam factory
de produção completa com gateway fake e comprovam zero sessão SQL durante I/O;sem override
do guard. Rodada desses16 casos iniciais PASS (21,92s). Serialização e disputa real2 PASS
(5,55s). Focal ampliado anterior à última disputa:71 PASS,zero skips (36,86s).

Gate final:uv run --no-sync pytest -q -x --tb=short -o faulthandler_timeout=60:
1608 PASS,zero skips,25 avisos existentes (330,78s). Inclui todos os18 casos de despacho,
T024,regressões010/012/014/015 e importação fria. Ruff/formato697,mypy src tests655 PASS.
Nenhum gateway/modelo real acionado. T020 concluída,23/39;próximo:T019 handler/factories/
registro e ligação padrão do produtor,todos os gates prévios estão disponíveis. Provas de
inbox→turn→envio eUS1–US3/convergência ainda pendentes;IMP016 continua aberto.

## Contrato T019 antes dos consumidores — 2026-11-15

Guard publicado/remoto confirmado emf950b0f. Plano/contrato refinados para catálogo limitado
de serviço,pousada/ACTIVE/64 registros brutos,excesso com AgentCatalogUnavailable (sem cortar
lista silenciosamente),regra determinística sem catálogo e orçamento inválido sem modelo.
Handler conservará resultado gerado nas duas tentativas máximas de finish SQL e ligará
produtor padrão junto ao consumidor. Exceção e port de domínio revisados antes de consumidores:
Ruff,mypy655,arquitetura10 PASS (2,75s). T019 pendente,23/39;próximo:provas/reader/handler/factories.

## Refinamento pré-montagem R10/T040 — 2026-11-15

Spec/plan/tasks refinam FR002/009/012 para inbox recebida antes da última intervenção humana,
materializada após release/reabertura. Sem nova regra comercial/migration;consulta pública
do módulo de conversas. Checklist funcional16/16 e cobertura mantidos,40 tarefas,23 feitas.
Último full publicado1608 em f950b0f;último remoto1fc66bb. T019 está local em implementação:
9 provas do handler passaram,CLI status/once/SIGTERM exit0. Full local revelou expectativas
legadas de outbox vazia após ligar produtor;correções locais em andamento,não declarado PASS.
Próximo:RED T040,port/reader/fence,gate com composiçãoT019 antes de publicar consumidores.

## T040 — cerca temporal do controle humano — 2026-11-15

RED real PG/API:assume/release e inbox de horário anterior materializada depois ainda
produziam AutomationContext. Correção consulta último recibo humano scoped até versão atual,
recusa mensagem anterior e preserva mensagem posterior. Prova adicional com recibos reais
persistidos close humano/reopen automático preserva mensagem nova sem comparar horário
de processamento;tenant/conversa/versão estranhos não fornecem limite temporal.

Focal com composiçãoT019 local:45 PASS,zero skips (45,00s),inclui contexto/HTTP/handler/inbox.
Ruff/formato700 e mypy658 PASS. Não é full;último full aprovado1608. T040 concluída,24/40.
Próximo:full da montagemT019 e correção de expectativas legadas restantes,entãoT021.

## T019 — composição padrão do piloto — 2026-11-15

PilotTurnHandler fecha prepare SQL antes de search/modelo e finaliza em nova sessão RR.
Duas tentativas máximas de finish SQL reutilizam a geração em memória;40001 após fontes/
fila causa rollback completo e não repete modelo. Replay terminal após ACK perdido mantém
1 resposta/2 métricas. ReadPilotCatalog usa port público,tenant/pousada e contexto atual,
64 registros brutos (excesso explícito),somente AVAILABLE sem preços/descrições;regra
literal dispensa catálogo. Perfil ausente,budget<1 e excesso ficam em handoff seguro.
Budget=floor(min(55,handler_timeout−5,lease−5));ScopedPilotKnowledge faz busca fora de SQL
e elegibilidade no snapshot da finalização. Produtor padrão e registro de consumidor
agents.pilot.message.v1 ligados juntos,guard realT020 obrigatório permanece.

9 provas do handler com PG/Chroma reais e modelo/gateway fake PASS. Focal45 comT040 PASS.
Expectativas legadas atualizadas para identificar/cancelar gatilho sem agente,sem ocultar
nenhum envio:fluxos HTTP texto/mídia e concorrência inbox preservados. Oferta usa enum
canônico AVAILABLE (não ACTIVE genérico do refinamento inicial). Nenhum SDK pago acionado.

Gate completo:uv run --no-sync pytest -q -x --tb=short -o faulthandler_timeout=60,
1621 PASS,zero skips,25 avisos existentes (342,14s). Ruff/formato700,mypy src tests658 PASS.
Alembic dev/test0025 e dev alembic check sem diferenças,helper cloud executado. CLI real
python -m pousada.worker e pousada.conversations:status vazio/once claimed0/contínuo SIGTERM
exit0,base teste vazia,sem provider/gateway acionados;repetido após full com sucesso.
T019 concluída,25/40 tarefas. Próximo:T021 inbox→turn→dispatch real e demais jornadas;
016 não concluído,fornecedor real D04 e política D06/DP015 continuam pendentes.

## T021 — aceite US1 pelo fluxo real — 2026-11-15

InboxEvent autenticado sintético entra na inbox PG;ambos workers usam fábricas padrão,
materialização/trigger/prepare/busca Chroma/finish/despacho reais. Apenas embedding,modelo
e gateway são fakes;manifests READY sintéticos como fixture012,publicação/ACK/busca reais.
Resposta chega a accepted,sem sessão SQL no modelo/gateway;recibo liga horário original,
versão/uso/fontes. Retirada da fonte ou canal revogado depois da fila cancelam antes de I/O.
Replay da entrega de inbox e dos dois jobs mantém uma geração/saída lógica e duas métricas.
ACK perdido após commit deixa job processing;lease expirada é retomada pelo worker,que
consulta terminal sem novo modelo e envia só uma vez. Rollback de finish após fontes/fila
continua coberto por 40001 real no testeT019,sem efeitos parciais nem nova geração.

Prova2tenants×2pousadas publica fontes diferentes nas quatro pousadas,processa quatro
mensagens e confirma document_id exato por turno,tenant/pousada/IDs e4 mensagens distintas.
Tenant estrangeiro não encontra turno nem fontes. Focal flow/turns/handler:30 PASS sem
skips (33,98s);Ruff/formato701,mypy659 PASS. Último full1621 emcbf74a0,sem mudança de produto
nesse marco. US1 aceita no ambiente local com modelo/gateway simulados;fornecedor real
segue D04/IMP018. T021 concluída,26/40. Próximo:T025–027 contingência/recuperação/retomada.

## T025 — contingências e falha visível — 2026-11-15

Integração de contingência já presenteT017/T019/T023/T024 foi verificada pelo fluxo padrão
para9 cenários:perfil ausente,sem fonte,conflito real de duas publicações,contexto>4000,
JSON inválido,timeout,provider indisponível,sem destinatário e aviso rejeitado. Parser e
PilotChatRuntime reais com FakeClient local,não endpoint/modelo reais. Handoff/notify/aviso
são SQL reais:1 pendência/1 transição e1 notificação elegível (ou0/no_recipient explícito),
sem resposta factual. Rejeição conhecida deixa mensagem FAILED e recibo handoff preservado,
output_status separado. JSON inválido com usage conserva12/5;demais sem prova mantêm null,
custo desconhecido sempre. Gates de tomada/pausa durante modelo continuam na API realT022.

Focal fluxo/handoff/queries/runtime:77 PASS,zero skips (61,64s). Ruff/formato701,mypy659 PASS.
Sem alteração de produto necessária nesse marco,último full1621 permanece. T025 concluída,
27/40;próximo:T026 crash/claim/marker vencido sem repetir geração,T027 retomada explícita.

## T026 — recuperação do marker pelo worker — 2026-11-15

Provas interrompem o fluxo padrão antes do modelo,depois do modelo antes de finish,e
alteram o claim real durante geração. Marker permanece generating,sem saída/uso;novo
claim antes do prazo recebe espera transitória,sem chamar modelo. No prazo,estado efetivo
uncertain vira recibo persistido generation_uncertain,com mesmo marker/token original,
pendência/aviso fixo e uso desconhecido;novo claim nunca concede geração. Nenhum I/O real.

Outra prova injeta40001 real após escrita de fontes/fila nas duas tentativas SQL de finish:
ambas revertem todos os efeitos,job fica pending/handler_failed,modelo chamado1 vez.
Após recuperação do SQL/prazo,worker conclui uncertain e envia só aviso1 vez,sem geração
ou métricas inventadas. Replay terminal/ACK perdido continuam cobertosT019/T021.

Focal flow/handler/turns:43 PASS sem skips (55,79s). Ruff/formato701,mypy659 PASS. Sem mudança
de produto nesse marco;último full1621. T026 concluída,28/40;próximo:T027 retomada/acordos.

## T027 — aceite US2:retomada explícita/acordo humano — 2026-11-15

Prova pelo fluxo padrão/casos públicos reais:perfil ausente gera pendência/notificação/
aviso;mensagem enquanto waiting_human atualiza essa mesma pendência,sem turno/gatilho
novo nem resposta. Assume seguido de acordo público enviado/accepted e nota interna;
release resolve pendência e não reexecuta nada. Replay da inbox antiga e backlog recebido
antes de release não geram modelo,mesmo materializado sob control_version novo. Somente
mensagem recebida após release gera turno novo com control_version4,histórico contendo
acordo human_authored e sem nota privada. Modelo/gateway fakes,PG/Chroma/filas/controle reais.
Receipt anterior permanece handoff;3 saídas são aviso,acordo humano e resposta nova,sem
duplicação. Falha/no_recipient/replay e concorrência durante modelo constamT022/T025/T026.

Focal fluxo/turns/contexto/queries/handoff:80 PASS sem skips (77,40s). Ruff/formato701 e
mypy659 PASS. Último full1621,nenhum produto alterado neste marco. T027 concluída,29/40;
US2 aceita localmente com limites de simulação acima. Próximo:T028–033 US3 coleta/agenda/
políticas por tenant,domínio/ports revisados antes de consumidores e gates finais pendentes.

## Contrato US3 antes dos consumidores — 2026-11-15

T027 publicada/remoto confirmado em8238efe. Revisados tipos/ports de intenção/link/snapshot/
recibo/agenda contra contratos016 e requests014. may_collect ganha turn_id opcional:leitura
de snapshot continua sem turno inventado,escrita exige vínculo/contexto/binding/política/
prazo/claim original válidos. Plano/contrato explicitam merge sem apagar dados,conflito
para interesse diferente ou revisão humana,ator nulo,notificação reutilizada e consulta
1000 sem mutar agenda. Ruff/mypy659 e53 provas domínio/arquitetura PASS (2,78s).29/40 tarefas,
T028–033 pendentes;próximo:provas PG antes de RecordAgentRequest/ReadAgentAvailability.

## T028–T030 — coleta progressiva/agenda consultiva — 2026-11-15

Contrato publicado/remoto confirmado em02c1049 antes dos consumidores. RED PG primeiro
registrou factory/caso inexistente;depois34 provas de requests/agenda reais.
AuthorizePilotReservations valida contexto/política atuais e,para escrita,turn generating
da conversa,binding/prazo/claim original/payload. RecordAgentRequest usa mutex→tenant→link
→request,compara snapshot protegido e versões;request continua OPEN/attention_required.
Merge preserva valores ausentes/vazios,impede interesse diferente e revisão/encerramento
humanos,recusa snapshot ausente/forjado/escopo/claim/política/serviço/tipo inválidos e prazo
vencido. Replay retorna receipt sem duplicar. Link/request/audit com ator nulo/notificação
formam uma transação. notify_request extraído sem mudar seleção/dedupe014,usado pelos dois
fluxos. RED adicional mostrou merge64+1 fora de limite como erro de domínio genérico;agora
request_collection_limit é conflito seguro antes de qualquer escrita.

ReadAgentAvailability usa contexto/política e lock de recurso,mesmo occupancy_segments013,
ambas bases de período e quantidade;ignora hold vencido sem alterar status físico/auditoria.
1000 overlaps completos são aceitos,1001 recusados explicitamente. Recursos existentes de
outra pousada e outro tenant são recusados;nenhum booking/ocupação/cobrança é criado por
consulta/coleta. Provas de request simulam decisão/turno interno,sem LLM real;manifests
READY das fixtures são sintéticos,publicação/busca PG/Chroma reais.

Focal requests/manual014/fluxo/arquitetura:85 PASS sem skips (82,20s),antes de acrescentar
segunda variante de recurso estrangeiro. Quatro provas finais de escopo PASS (5,74s).
Ruff/formato705,mypy src tests663 PASS. Gate completo:pytest -q -x --tb=short
-o faulthandler_timeout=60:1674 PASS,zero skips,26 avisos (415,79s);25 Twilio depreciações e
1 aviso Pydantic alias em teste preexistente. Sem migração/dependência/provedor novo.
T028–030 concluídas,32/40. Casos disponíveis nas factories,mas runtime live ainda recusa
collect/availability atéT031 integrar snapshots/templates/guard e provas do fluxo completo.
Próximo:T031;T032 política pública,T033 regras/gates/convergência restantes.

## Contratos T031 antes dos consumidores — 2026-11-15

T028–030 publicadas/remoto confirmado em9e67989. Refinados plano/contratos para snapshot
imutável no prepare,templates de intenção/consulta atuais,rollback de finalização tardia e
revalidação de request/capacidade antes do gateway. AgentRequestReader separado do recorder
para o guard receber somente leitura. Catálogo operacional com ação habilitada pode permitir
collect/availability sem fonte factual,mas não reply sem citação;conflito/incompletude/índice
indisponível permanecem contingência. Ruff/mypy663 e53 domínio/arquitetura PASS (2,78s).
32/40 tarefas;T031 não implementada neste checkpoint,último full1674. Próximo:provas/consumidores.

## T031 — consumidor operacional e despacho atual — 2026-11-16

Contrato publicado/remoto confirmado emb4bd43a antes dos consumidores. RED do fluxo real
confirmou action_unavailable. Prepare agora fixa request_snapshot no create do turno quando
coleta habilitada;replay não recaptura. Finish registra request com snapshot original ou lê
agenda,usa mensagens do servidor e mantém decision.answer=null. Templates pedem dados ainda
não informados/pendências conhecidas,sem ecoar texto livre/campos desconhecidos do modelo e
sem garantir reserva. Effects ligam request_id/version ao turno. Catálogo operacional com
ação habilitada permite collect/availability sem fonte factual;reply sem citação permanece
inválido e conflito/incompletude/índice indisponível mantêm contingência.

Guard real do dispatcher lê request/link/current_version/expected_version/last_turn e refaz
template,ou relê capacidade e compara template consultivo. Revisão humana/capacidade mudada
pós-fila cancelam antes de gateway. RED do primeiro envio identificou tentativa de adquirir
mutex já mantido pelo dispatcher em outra conexão. Snapshot/agenda agora são leituras com
locks tenant/request/recurso;somente record adquire mutex. Prepare/finish possuem mutex da
sessão e dispatcher possui mutex externo;nenhuma autoridade falsa/flag permissiva introduzida.

9 provas novas:duas mensagens/um request com ou sem fonte factual,snapshot original imutável,
revisão persistida após modelo e após fila,capacidade atual/cancelamento,40001 após todos
os efeitos repetindo só SQL,deadline após record revertendo request/link/audit/notify/fila/
uso e conciliando uncertain sem outro modelo. Catálogo não autoriza resposta factual com
citação ausente/retirada. Gateway/modelo fora de SQL;somente cliente de modelo/gateway/
embedding fakes,PG/Chroma/publicação/filas/guard reais. Nenhum booking/allocation criado pela
ação e nenhuma ferramenta de cobrança existe nesse consumidor.

Focal operacional/requests/dispatch/fluxo/turns/queries/handler/runtime/arquitetura:164 PASS
sem skips (165,43s). Ruff/formato707,mypy src tests665 PASS. Último full1674 anterior a este
marco;full final fica nos gatesT034–035. T031 concluída,33/40. Próximo:T032 política pública
com revisão de controle do Agent preservando active/latest e disputa RR real,depoisT033.

## Fundação T032 antes da API — 2026-11-16

T031 publicada/remoto confirmado em25e76ba. Agent.invalidate_policy avança controle sem
novo draft/status/active pointer,com stale/clock protegidos;provas para ativo e pausado.
CatalogServiceLookup estreito retorna serviço do tenant e sua pousada,sem varrer catálogo
em aplicação nem importar ORM estrangeiro;adapter próprio/PG real recusa tenant estranho.
Plano refinado antes dos consumidores. Ruff,mypy666 e32 provas domínio/lookup/arquitetura
PASS (5,80s).33/40 tarefas;T032 pendente. Próximo:provas HTTP/DTO/caso/composição e disputa
RR com alteração pública da política. Último full1674;último focalT031164.

## T032 — política por tenant/HTTP e invalidação concorrente — 2026-11-16

Fundação publicada/remoto confirmado embd746ad. RED HTTP404 antes do consumidor.
ManagePilotPolicy/DTOs/GET/PUT pilot-policy usam manage_agents owner/manager,autoridade
atual/tenant lock/expected_revision estrito. GET sem política revision0,sem regra global
implícita;PUT valida limites/duplicatas/normalização,totalJSON16000,campos extra e não aceita
URL/key/provider. Serviço pertence ao tenant,pousada ativa e AVAILABLE;alvo scoped/ativo/
handle_conversations/usuário ativo verificado. Configuração pode existir antes do agente
sem criar draft/ativação. Ator/audit e mudança de política/revisão do Agent são atômicos.
Clock de política não retrocede,stale mantém AgentVersionConflict como contrato anterior.

Agent.invalidate_policy é usado em cada escrita da política:revision/updated_at mudam,
latest_version/status/active_version permanecem. Duas PUT HTTP concorrentes expected0 dão
200/409,uma política/uma auditoria/uma revisão de controle. Falha de auditoria reverte tudo.
Prova PG confirma dispatcher bloqueado em tenant lock via pg_blocking_pids,altera política
pelo caso público e libera:Agent row mudou sob RR,preparação sofre40001 antes de I/O,vira
pending e retry cancela intenção antiga sem gateway. Variante de pausa existente preservada.

29 provas de política/lookup incluindo API/atores/alvos/serviços/strict/stale/scope,19 de
dispatch e domínios/arquitetura no gate:122 PASS sem skips (67,15s). Ruff/formato709 e
mypy src tests667 PASS. Modelo/gateway simulados nas fixtures;API nunca constrói modelo.
Último full1674 anterior aT031/T032;full final nos gatesT034–035. T032 concluída,34/40.
Próximo:T033 PMV configuradas por tenant/aceiteUS3,então gates/documentos/convergência.

## T033 — aceite US3 e PMV por tenant — 2026-11-16

T032 publicada/remoto confirmado emafe7569.17 provas em test_pilot_pmv configuram regras
pela API humana real (login/JWT válido) e executam inbox/worker/guard reais. PMV001/002/009
e fechamento010 encaminham sem compromisso;003/004/005/006/007/013 usam texto autorizado
da regra do tenant,com rule_code/revision no recibo,sem SDK. Configuração006 alterada pela
equipe invalida resposta antiga em fila e só mensagem nova recebe conteúdo confirmado.
Prioridade de fechamento day use sobre regra informativa e mensagem de injeção não criam
ações comerciais. PMV008 seleciona membro sintético Manu elegível;notificação somente
para alvo,não broadcast. Outro tenant sem política não herda regra/alvo,nem é legível por
JWT da primeira empresa. Dados/nomes/e-mails desses testes são sintéticos,não cadastro real.

PMV011:destinatário/número não vinculado não materializa mensagem/turno nem aciona gateway.
Configuração/assinatura/route/provas de canal008 permanecem gates existentes. PMV012 usa
publicação manual/autorização011/012,sem integração implícita de grupo ou novo tipo de fonte;
regressão desses módulos integra o gate completoT034. PMV014 conserva duas solicitações
ligadas a serviços habilitados distintos (hospedagem OTHER/day_use) para indicadores024,
sem declarar relatório de negócios fechados ou criar booking/ocupação/cobrança.

17 PASS sem skips (22,61s);variante final de hospedagem e isolamento HTTP rodadas isoladas
PASS (4,92s/3,27s). Ruff/formato710,mypy668 PASS. AceitesUS3 complementados pelas34 provas
requests/agenda,9 operacionais e29 política;LLM/embedding/gateway fakes,PG/Chroma reais.
T033 concluída,35/40. Próximo:T034–035 regressão completa/CLI/migration/quickstart,docs e
convergência.016 ainda não fechado,nenhum provider real nem implantação efetuados.

## T034–T035 — gate completo/CLI/schema — 2026-11-16

Último funcional publicado/remoto confirmado emf009305. Comandos sequenciais,um agente.
Ruff check . PASS;ruff format --check .710 PASS;mypy src tests668 PASS.
pytest -q -x --tb=short -o faulthandler_timeout=60:1732 PASS,zero skips,26 avisos (490,59s).
Inclui todos os focais010/012/014/015/016,assinatura/roteamento008,ingestão/publicação011/012,
metadata/migrations/downgrade seguro e arquitetura. Avisos:25 depreciações BasicAuth Twilio/
aiohttp e1 alias Pydantic em teste concorrente preexistente de documentos. Nenhum provider
real acionado;Chroma/PG reais,manifests READY e transportes de provider sintéticos conforme
fixtures. Quickstart atualizado com comandos/aceite local e limites.

Script externo /tmp/pousada-t019-cli-smoke.py executou processos reais em base pousada_test
vazia:ambas CLIs --status contadores0/--once claimed0/contínuo com readinessPG,SIGTERM exit0.
Depois,alembic current dev0025/head e command.check PASS sem novas operações. Primeira
tentativa sem URL explícita parou antes de conectar;corrigida URL dev sintética sem exibir
segredos e reexecutada com sucesso. Nenhum deploy/envio externo/dados reais alterados.
T034–035 concluídas,37/40 tarefas. Próximo:T036 docs/fontes finais,T037 convergência,T038
fechamento/publicação e seleção do próximo pacote elegível. D04/D06/DP015 permanecem abertos.

## T036 — fontes/documentos finais — 2026-11-16

Gate publicado/remoto confirmado emb2c43d4. README/design/schema/roadmap/decisões e checkpoint
atualizados para runtime integrado,quatro tabelas0025,API/controle/limites e providências
externas. Estado015/016 separado de ferramentas transacionais futuras;agents/versions/runs
descrevem armazenamento implementado. Histórico de marcos preservado sob seção histórica
e checkpoint de retomada curto no topo. Corrigida referência documental de indicadores
futuros de PMV014 para IMP024:IMP019 é onboarding SaaS no roadmap oficial,sem mudança de
escopo/código. BASE142–145 registram implementação,corretivas,gates e limites.

Links Markdown locais de todos os documentos oficiais alterados PASS;40 IDs de tarefas
únicos,38 marcados;git diff --check PASS. Sem alteração de código desde1732/Ruff710/mypy668/
CLI/schema aprovados. Roadmap ainda marca convergência/fechamento pendentes,017 sem política
definida,D04/D06/DP015/D10 e gates comerciais preservados. T036 concluída,38/40.
Próximo:T037 speckit-converge read-only sobre spec/plan/tasks/código atual;apenas findings
autorizam append em tasks. DepoisT038 fechamento/main/próximo pacote técnico.

## T037 — convergência1:corretiva documental — 2026-11-16

Docs/fontes publicados/remoto confirmado em660cd1d. Skill speckit-converge executada em
SDD com prerequisites --require-spec --require-tasks --include-tasks;contexto016 correto,
sem hooks/extensions. Inventário:22 FR,18 AC,9 SC,10 decisões,6 princípios e40 tarefas,
com evidência do código atual/ports/factories/testes/gates1732. Nenhum diff/branch/histórico
foi usado para inferir implementação. Único findingF1 partial/LOW:status da spec16/38,
plan23/39/montagem pendente e contagem de decisões desatualizados apesar do código/gates.
Sem finding funcional/missing/contradicts/unrequested no escopo avaliado.

Resultado tasks_appended:Phase7/T041. Durante o comando só tasks.md recebeu append;prefixo
original preservado e hashes de spec/plan idênticos antes/depois. Sem tocar código ou
reescrever tarefas. Após o comando registra-se esta evidência/checkpoint.38/41 feitas,
T037 continua aberta até segunda passagem limpa. Próximo:implementT041 documental e
converge novamente;último full1732 permanece,sem mudança de aplicação.

## T041 — metadados coerentes após convergência1 — 2026-11-16

Corretiva publicada/remoto confirmado em3f9d71f antes de implementar. Spec/plan passam a
indicar US1–US3/montagem/gates implementados e39/41 tarefas;researchR1–R10 e total de10
decisões/41 tarefas em coverage. Nenhum requisito/aceite/critério normativo foi alterado.
Validação:22FR/18AC/9SC preservados,41 IDs únicos,39 marcados,status coerente e diff check
PASS. Somente docs/metadados;nenhum teste da aplicação repetido,gate1732 permanece válido.
T041 concluída;próximo:segunda convergênciaT037 e fechamentoT038 se não houver findings.

## T037 — convergência2 limpa — 2026-11-16

T041 publicada/remoto confirmado em8903227. Nova execução de speckit-converge emSDD,
prerequisites corretos/hook ausente. Reavaliados22FR/18AC/9SC,10 decisões técnicas,6
princípios e41 tarefas contra código atual/contratos/gates;T038 é procedimento final de
publicação já descrito,não lacuna funcional a duplicar. F1 documental resolvida.
Resultado converged,zero missing/partial/contradicts/unrequested e zero de qualquer gravidade.
Nenhum arquivo escrito durante o comando,nem cabeçalho vazio em tasks. Hashes antes/depois:
- spec:15b0358b79ae48f33feb2c4fb51c5845c341af31dd4f7e2c22e0b0573f2e7a27
- plan:33d3c1bd83c658faa63d3100e279ec1f152478f40f95739083d8d4ad85f84a51
- tasks:df484e9dc876ba27c43ca674b42c7397acca61e46bc46b314d43017d8d500efb

Após o fim da skill,este marco registra resultado/marcaT037/atualiza status40/41. Sem mudança
de aplicação desdegate1732/Ruff710/mypy668/CLI/schema;nenhum teste repetido sem mudança.
Próximo:T038 fechamento/main/SHA remoto e seleção do próximo pacote autorizado.

## T038 — fechamento técnico de IMP016 — 2026-11-16

Convergência limpa publicada/remoto confirmado em2a1211d.41/41 tarefas concluídas,22FR/18AC/
9SC e três jornadas aceitas localmente;uma corretiva de metadados foi resolvida e segunda
convergência deu zero findings. Gate1732 sem skips,Ruff/formato710,mypy668,CLI outbox/inbox
status/once/SIGTERM exit0 e Alembic0025/check sem diferenças. Desde o gate só documentos
mudaram;nenhum teste da aplicação repetido por metadados. Artefatos/README/roadmap/decisões
e checkpoint finais consistentes;IDs únicos e links locais verificados.

Próximo pacote selecionado:IMP017 (dependências006/011/014 integradas),a seguir pelo mesmo
Spec Kit,um agente/main. D06/DP015 continuam não definidas pelo responsável e impedem
concluir017;examinar fontes/recortes sem inventar retenção,exportação,descarte ou acesso de
suporte. IMP018/G1 continua dependente de017/frontend/contas/infra/D04/D10 e validação real.
Este aceite não afirma provedor,Manu/número de cliente reais ou implantação. Publicar marco
normalmente em main e confirmar SHA remoto antes da especificação seguinte.
