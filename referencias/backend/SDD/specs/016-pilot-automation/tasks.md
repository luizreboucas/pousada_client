# Tasks: Atendimento integrado do piloto — IMP-016

**Input**: spec604acdc,plano223b85f,researchR1–R8,modelo/contratos/quickstart.
**Raiz**: /workspace/agente_pousada,pai de SDD/. Caminhos relativos ao backend.
**Fluxo**: um agente,comandos/testes sequenciais;commit/push main e confirmação SHA por marco.

## Phase 1: Setup

- [x] T001 Conferir contexto016/checklist16/16/fontes/dep014–015/serviços/ignorados e baseline1412 sem skips em SDD/specs/016-pilot-automation/verification.md;preservar D04/D06/DP006/013/014/015.

## Phase 2: Fundação de domínio e persistência

- [x] T002 Escrever provas puras de política/decisão/turno/contexto/link em tests/unit/test_pilot_agents.py:factories explícitas,UTC,imutabilidade,limites,estados/replay e texto protegido.
- [x] T003 Implementar AgentPilotPolicy/PilotRule/PilotDecision em src/pousada/modules/agents/domain/pilot.py e ports/pilot_runtime.py:revision>=1,enabled_service_ids até32 UUID únicos,availability_enabled bool,target scoped,rules até32 com code1..80,trigger_terms1..16×80 normalizados,resposta1..1000,handoff bool,JSON<=16000;decision reply/collect/availability/handoff,answer<=1600,tokens opcionais0..999999999999,sem efeito comercial.
- [x] T004 Implementar AgentTurn em src/pousada/modules/agents/domain/turn.py com create/reconstitute tipados,identidade trigger imutável,prepared/generating/replied/handoff/cancelled/uncertain,deadline desde prepare,uma geração,terminais imutáveis e input/policy snapshots ocultos de repr;limites de pergunta/history/contexto015.
- [x] T005 Definir AutomationContext/AutomationHistory em src/pousada/modules/conversations/domain/automation.py e AgentRequestLink em src/pousada/modules/reservations/domain/agent_requests.py com factories explícitas,escopo/revisão/last_turn UTC;contexto sem notas ou JWT humano fictício.
- [x] T006 Congelar ports puros em agents/domain/ports/pilot.py e pilot_runtime.py,conversations/domain/ports/automation.py,knowledge/domain/ports/conversation_search.py e reservations/domain/ports/agent_requests.py conforme contracts/integration.md;revisar domínio/ports antes de consumidores.
- [x] T007 Verificar domínio e fronteiras com tests/unit/test_pilot_agents.py e tests/architecture,lint/tipos;registrar revisão de contratos em SDD/specs/016-pilot-automation/verification.md antes da persistência.
- [x] T008 Escrever provas PG de constraints/escopo/mapper/factories/downgrade seguro em tests/integration/test_pilot_persistence.py e tests/integration/test_migrations.py.
- [x] T009 Implementar migration0025_pilot_automation e agents/infrastructure/persistence/pilot_models.py,pilot_mappers.py,pilot.py,mais link em reservations/infrastructure/persistence/:quatro tabelas,UQs/FKs compostas/CHECKs de data-model.md e SourceKind.HANDOFF;downgrade recusa dados antes de DDL.
- [x] T010 Registrar models/migration/cleanup em migrations/env.py,tests/conftest.py,tests/integration/conftest.py,test_migrations.py,test_metadata.py,test_manual_reservation_persistence.py e lifecycle.py;verificar fundação sem habilitar runtime live.

## Phase 3: US1 Resposta durável (P1)

**Objetivo**: mensagem materializada chega ao dispatcher com fontes/receipt,sem navegador.
**Prova independente**: inbox/outbox/PG/Chroma reais,modelo/gateway fake,um envio lógico e replay.

- [x] T011 [US1] Escrever provas de contexto/histórico/latest trigger/escopo/limites sem notas em tests/integration/test_pilot_conversations.py e implementar caso público em conversations/application/use_cases/automation.py,queries limitadas no próprio persistence/repositories.py.
- [x] T012 [US1] Implementar AutomationTriggerQueue ID-only idempotente e integrá-la a conversations/application/use_cases/receive_message.py e composição injetável de composition/conversations_worker.py;montagem padrão só em T019 junto ao consumidor,sem gerar unknown_handler;provar atomicidade mensagem/inbox/outbox e replay em tests/integration/test_pilot_conversations.py.
- [x] T013 [US1] Escrever provas de busca de serviço sem JWT,retirada/escopo/índice/authz em tests/integration/test_pilot_knowledge.py;incluir regressão humana012/015 para impedir relaxamento de permissão.
- [x] T014 [US1] Implementar ConversationSearchScope em knowledge/domain/conversation_search.py e AuthorizedConversationSearchContext distinto/união em knowledge/domain/retrieval.py e ports/search.py,Prepare/ResolveConversationSearch em knowledge/application/use_cases/conversation_search.py,extração do kernel autorizado em search.py e composição em composition/pilot_knowledge.py;reusar provas SQL/Chroma012/015.
- [x] T015 [US1] Escrever contrato de modelo/JSON/citações/extra/tool_calls/perfil ausente/timeout/usage em tests/unit/test_pilot_runtime.py com SDK/HTTP fake,sem fornecedor real.
- [x] T016 [US1] Implementar PilotRuntime ChatOpenAI em agents/infrastructure/runtime_pilot.py conforme contracts/runtime.md:uma chamada,max_retries0,sem tools,output<=1600,contexto/prazo restantes,perfil explícito e erros estáticos.
- [x] T017 [US1] Implementar prepare/generate/finish e consultas em agents/application/use_cases/pilot_turns.py,pilot_queries.py com claim fence após locks,control_version do evento/horário original cercando release/ativação,marker único,versão/regra/trigger atuais,fontes/uso/efeitos atômicos e runtime sem SQL/mutex.
- [x] T018 [US1] Implementar GET turns/listas scoped privadas e DTOs em agents/presentation/dto/pilot.py e router.py:limit20/max50,resumos sem texto,usage null,custo desconhecido,fonte retirada oculta answer/excerpt,sem retry pelo GET.
- [x] T019 [US1] Compor handler EventHandler e factories em agents/infrastructure/pilot_handler.py,composition/pilot_agents.py e composition/worker.py com orçamento menor que timeout/lease,registro agents.pilot.message.v1 e ligação padrão do produtor na conversations_worker.py;status/once/SIGTERM sem browser.
- [x] T020 [US1] Integrar AutomaticDispatchAuthority em conversations/application/use_cases/dispatch.py e composition/worker.py,outgoing.py para revalidar run ativo/regra/trigger/fontes antes do despacho;guard obrigatório na composição de produção.
- [x] T021 [US1] Provar fluxo real inbox→run→dispatch,uso,fonte retirada pós-queue,canal revogado,replay/ACK perdido/rollback e isolamento2tenants×2pousadas em tests/integration/test_pilot_flow.py;registrar aceiteUS1 em verification.md da feature.

## Phase 4: US2 Handoff/controle humano (P1)

**Objetivo**: pendência/notificação/aviso seguro e bloqueio de ações antigas,retomada explícita.
**Prova independente**: assumir durante modelo bloqueia;release+nova mensagem vê acordo humano.

- [x] T022 [US2] Escrever provas de tomada/pausa/nova mensagem durante geração,ausência de destinatário e histórico humano sem notas em tests/integration/test_pilot_conversations.py,test_pilot_queries.py e test_pilot_handoff.py;consolidar fluxo completo em T027/test_pilot_flow.py.
- [x] T023 [US2] Implementar AutomaticHandoff em conversations/application/use_cases/automation.py reutilizando pendência única/notify_handoff_members,controle/versionamento,audit e destinatário elegível;sem ator humano inventado.
- [x] T024 [US2] Implementar fila e autorização de aviso SourceKind.HANDOFF em conversations/application/use_cases/outgoing.py,dispatch.py e domain/outgoing.py:template fixo,waiting_human atual,pendência ativa,uma identidade;nenhuma negociação genérica nesse modo.
- [x] T025 [US2] Integrar contingência/falhas/notification_status/aviso em agents/application/use_cases/pilot_turns.py e handler:sem provider/fonte/conflito/incomplete/invalid/timeout vira motivo seguro;pausa/tomada bloqueiam efeitos,sem resposta factual antiga.
- [x] T026 [US2] Implementar conciliação do marker generating vencido/claim perdida em agents/application/use_cases/pilot_turns.py e infrastructure/pilot_handler.py,sem nova chamada;provar crash/timeout/rollback/ACK em tests/integration/test_pilot_flow.py.
- [x] T027 [US2] Provar retomada explícita/acordos/sem reexecução,pendência/notificação única e falha visível em tests/integration/test_pilot_conversations.py,test_pilot_flow.py e registrar aceiteUS2 em verification.md.

## Phase 5: US3 Coleta/agenda/regras (P1)

**Objetivo**: registrar intenção progressiva com política do tenant,sem compromisso comercial.
**Prova independente**: duas mensagens complementam request;revisão humana bloqueia overwrite.

- [x] T028 [US3] Escrever provas PG de coleta/replay/revisão humana/serviço inválido/agenda consultiva em tests/integration/test_pilot_requests.py.
- [x] T029 [US3] Implementar RecordAgentRequest e repository link em reservations/application/use_cases/agent_requests.py e infrastructure/persistence/ com RequestProposal/ReservationRequest atuais:OPEN,expected_version,last_turn,snapshot,escopo/catalog/política,audit/notify juntos,sem booking/allocations.
- [x] T030 [US3] Implementar ReadAgentAvailability em reservations/application/use_cases/agent_availability.py reusando locks/cálculo/agenda013,contexto autorizado e resultado consultivo sem alterar capacidade;compor em composition/pilot_agents.py.
- [x] T031 [US3] Integrar decisões collect/availability em agents/application/use_cases/pilot_turns.py com allowlists atuais e templates de intenção/consulta,sem texto factual livre do modelo nem ação comercial;provar zero reservas/ocupações/cobranças em tests/integration/test_pilot_flow.py.
- [x] T032 [US3] Implementar ManagePilotPolicy/DTOs/GET/PUT /pilot-policy em agents/application/use_cases/pilot_policy.py,presentation/dto/pilot.py,router.py e composition/pilot_agents.py com manage_agents,tenant lock,expected_revision,target/serviços scoped e audit;invalidar revisão de controle de Agent na mesma SQL sem alterar latest_version/active_version e provar mudança durante espera RR;sem URL/credencial ou regras globais.
- [x] T033 [US3] Provar regras PMV001–010/013 por tenant,PMV011/012 por configuração/publicação existentes e PMV014 por serviço/request vinculados em tests/integration/test_pilot_flow.py e test_pilot_pmv.py;testar stale/papéis/escopo/injeção e registrar aceiteUS3 em verification.md.

## Phase 6: Gate/convergência/fechamento

- [x] T034 Executar focais010/012/014/015/016,migração/metadata/arquitetura e Ruff/formato/mypy globais;corrigir e registrar resultados reais em SDD/specs/016-pilot-automation/verification.md.
- [x] T035 Executar quickstart/regressão completa PG/Chroma e CLI once/status/SIGTERM;registrar contagens/limitações reais em SDD/specs/016-pilot-automation/quickstart.md e verification.md,sem skips nem alegar provider real.
- [x] T036 Sincronizar comportamento final/docs/fontes em docs/DESIGN.md,schemas.md,DECISIONS.md,roadmap.md,IMPLEMENTATION_LOOP.md e README.md preservando decisões externas e módulos futuros.
- [x] T037 Executar speckit-converge,acrescentar lacunas a SDD/specs/016-pilot-automation/tasks.md e implementar corretivas até zero findings;sem concluir pacote com tarefas abertas.
- [x] T038 Publicar fechamento/evidências em main,confirmar SHA remoto e selecionar próximo pacote elegível em docs/IMPLEMENTATION_LOOP.md;017 não fecha sem D06/DP015 definidas pelo responsável.

## Dependencies & Execution Order

Setup→domínio/ports→persistência→US1→US2→US3→gate/convergência. US1 usa fundação e disponibiliza
turn/dispatch;US2 usa os fences e acrescenta aviso restrito;US3 usa contexto/controle e coleta
na mesma finalização. Montagem padrãoT019 também depende do handoff/avisoT023–T024 e guardT020;apósT017–T018,
executar as basesT022–T024/T020 antes de ligarT019 e provarT021,sem renumerar IDs.
MVP verificável=US1;016 só conclui com as três jornadas e corretivas.
Tarefas/testes de risco precedem consumidores. Alguns tipos de handoff/coleta podem existir
na fundação,sem habilitar comportamento antes da história correspondente. Nenhuma execução
simultânea de comandos/testes/subagentes;disputas do produto são concorrência interna deliberada.

## Coverage

| Requisito | Tarefas |
| --- | --- |
| FR001/003 | T004,T008–012,T017,T019,T021,T026 |
| FR002/004 | T005–006,T011,T017,T020–022,T027,T040 |
| FR005 | T013–014,T017,T020–021,T039 |
| FR006–008 | T003–004,T015–017,T021,T025–026 |
| FR009 | T006,T020–024,T040 |
| FR010–012 | T022–027,T040 |
| FR013–015 | T005–006,T028–031 |
| FR016 | T003,T015–016,T029–031,T033 |
| FR017–018 | T003,T032–033 |
| FR019–020 | T017–018,T021,T025,T029,T032–036 |
| FR021–022 | T001,T006,T011–014,T028–038 |

SC001/003/005/009:T021/T026/T034–035;SC002/004/008:T022–027;
SC006/007:T028–033.18 AC cobertos pelas fases de suas histórias,10 decisões e6 princípios
nos gates/contratos.41 tarefas,sem delegação autorizada.

## Corretiva pré-montagem derivada do gate T023

- [x] T039 [US1] Caracterizar isolamento entre publicações/revisões/tenants e reindex em tests/integration/test_knowledge_search_repositories.py;corrigir correlação de publicações/chunks no manifesto/EXISTS de knowledge/infrastructure/persistence/search_repositories.py e materializar prova por par job/publicação dos candidatos limitados,sem remover provas012;batch inválido de vetor não selecionado também bloqueia fonte selecionada;validar caso320→200→20,provas negativas/retirada e full. DependeT014;antecedeT024/T020/T019 após travamento observado no gateT023;R9 refina FR005 sem novo escopo comercial.

- [x] T040 [US2] Caracterizar inbox atrasada recebida antes de intervenção humana mas materializada após release/reabertura em tests/integration/test_pilot_conversations.py;adicionar latest_human_control_at no port/reader de histórico e cercar horário original em ReadAutomationContext. Provar mensagem nova elegível,reabertura automática preservada e isolamento. Refina FR002/FR009/FR012,R10;antecede ligação padrãoT019.

## Phase 7: Convergence

- [x] T041 Atualizar metadados de status/contagens em spec.md e plan.md e totais/decisões de tasks.md para refletir US1–US3/montagem/gates já implementados,sem alterar22FR/18AC/9SC nem decisões externas;registrar consistência/evidências/checkpoint por T036 e plan:status (partial,LOW). Verificar referências/contagens e repetir convergência,sem repetir suíte da aplicação por mudança somente documental.
