# Tasks — IMP-010-A: Texto e despacho seguro

Input: spec/plan/research/data-model/contracts. Raiz executável acima de SDD/. Testes exigidos. PostgreSQL exclusivo, um dono por arquivo e checkpoint A antes de consumidores.

## Phase 1: Setup

- [x] T001 Verificar006/009 publicados e gerar artefatos em SDD/specs/010-safe-message-dispatch/ com scripts/templates Spec Kit.
- [x] T002 Registrar decisões críticas BASE-070 em diante e divisão010-A/B em docs/DECISIONS.md,roadmap.md,IMPLEMENTATION_LOOP.md; pai010 continua aberto.

## Phase 2: Foundational

- [x] T003 Criar enums/validações outbound e Dispatch/observação/transições puros em modules/conversations/domain/{message,outgoing}.py e domain/ports/outgoing.py; congelar reader efetivo/recorder/origem automática e assinaturas de persistência em contracts/dispatch.md.
- [x] T004 [P] Criar tipos/gateway de envio/status e port de prova outbound em modules/channels/domain/outbound.py,domain/ports/whatsapp_outbound.py; A publica checkpoint antes de D/C/E. Nenhum SDK no domínio.
- [x] T005 Criar persistência outgoing e ampliar checks/colunas de Message em modules/conversations/infrastructure/persistence/{models,outgoing_models,outgoing}.py e migrations/versions/0015_outgoing_text.py, com FKs compostas/versões positivas/unicidade e sem tabelas010-B.
- [x] T006 Provar round-trip, escopo, chaves, prova e atomicidade relacional em tests/integration/test_outgoing_persistence.py; mapper tipado por entidade, sem Any helpers genéricos.

## Phase 3: US1 — Fila humana

- [x] T007 [US1] Implementar fila humana/automática interna em modules/conversations/application/use_cases/outgoing.py com locks/contexto/versão, lookup idempotente antes de validar novo efeito e escrita Message+Outbox+Dispatch/audit; payload só IDs/schema/retry_safe=False.
- [x] T008 [US1] Criar SendTextInput/body1..1600/clientkeyUUID/expectedversion e rota nativa POST messages em modules/conversations/presentation/{dto/outgoing,outgoing_router}.py; sem campo público de automação/author/template.
- [x] T009 [P] [US1] Provar repetição/divergência/foreign/finance/assignee/closed/version e nota inelegível em tests/unit/test_outgoing.py,tests/api/test_outgoing.py.
- [x] T010 [US1] Implementar prova outbound no módulo dono em modules/channels/application/use_cases/outbound_proof.py e testes; manter primeiro envio awaiting_authorization e prova histórica após reconexão sem religar conexão obsoleta.

## Phase 4: US2 — Despacho concorrente

- [x] T011 [US2] Implementar PrepareDispatch por ports em modules/conversations/application/use_cases/dispatch.py; validar lease/token/mode/version/actor/channel e MAX timestamp inbound sob mutex do caller, cancelar sem I/O quando obsoleto.
- [x] T012 [US2] Implementar handler EventHandler em modules/conversations/infrastructure/message_handler.py, com session curta antes/depois, ConversationDispatchMutex durante início/resolução e nenhuma AsyncSession durante chamada externa.
- [x] T013 [US2] Registrar handler/conexão dedicada no worker existente em composition/worker.py e shared/presentation/worker_cli.py; fechar recurso no processo, preservar email e unknown-handler behavior.
- [x] T014 [P] [US2] Provar assume/dispatch entre sessões, versão antiga cancelada, revogação entre queue/send e nenhuma chamada comercial em tests/integration/test_outgoing_dispatch.py.

## Phase 5: US3 — Provedor e estado efetivo

- [x] T015 [US3] Implementar TwilioMessagingGateway async em modules/channels/infrastructure/twilio_messaging.py, SDK9.12, deadline externo10s, sem retry HTTP, validação SID/estado e rejeição/unknown seguros; cliente sempre fechado.
- [x] T016 [US3] Compartilhar credencial/form/signature com gateway008 em modules/channels/infrastructure/twilio_common.py quando necessário, preservando contratos existentes e nenhum segredo exposto.
- [x] T017 [US3] Implementar recorder de recibo/callback e transições compartilhadas em modules/conversations/application/use_cases/delivery.py; prova/uso/audit atômicos, callback antes do retorno e nenhum downgrade.
- [x] T018 [US3] Implementar ReadDeliveryStates explícito por ports em application/use_cases/delivery.py e integrar no histórico/API idempotente: uncertain por outbox/lease sem prova, prova posterior prevalece; erro seguro e nenhum retry cego.
- [x] T019 [P] [US3] Provar SDK real com fake de sessão e casos de aceitação/rejeição/timeout/close em tests/unit/test_twilio_messaging.py; sem rede externa, sem alegar conta validada.
- [x] T020 [P] [US3] Provar crash após sending, lease expirada sem handler, callback antecipado, estado efetivo e métrica dedup em tests/unit/test_delivery.py,tests/integration/test_outgoing_dispatch.py.

## Phase 6: US4 — Callbacks

- [x] T021 [US4] Implementar ingress no módulo channels em application/use_cases/receive_delivery_status.py,presentation/status_router.py; autenticar URL canônica/conta/conexão/correlação/body<=256KiB/100campos, delegar recorder por port público, ACK204 após commit.
- [x] T022 [US4] Deduplicar inbox de status e persistir Message/Dispatch/prova/uso/audit/conclusão juntos; ordem invertida não regride e conflito terminal fica uncertain para conciliação, em modules/conversations/application/use_cases/delivery.py.
- [x] T023 [P] [US4] Provar assinatura/account/binding/URLHost/repetição/order/contradição e falha de commit sem ACK em tests/api/test_delivery_status.py e tests/integration/test_delivery_status.py.

## Phase 7: Integration and polish

- [x] T024 Compor factories/providers, reader efetivo obrigatório em ConversationQueries, registrar rotas/modelos/settings e fixtures em composition/{outgoing,channels,conversations,worker}.py,main.py,migrations/env.py,tests/conftest.py,tests/integration/{conftest,test_migrations}.py; ajustar fakes afetados explicitamente.
- [x] T025 Provar login/queue/worker SDK controlado/callback/histórico reais em tests/integration/test_outgoing_http_flow.py, incluindo duas sessões e nenhuma chamada externa.
- [x] T026 Executar Ruff/formato/mypy e suíte PostgreSQL completa, regressão email/mutex/ingress008/009 e CLI real; registrar verification.md.
- [x] T027 Executar converge, corrigir lacunas e atualizar docs oficiais/README, mantendo010-B/parent aberto e gates018/IA preservados.
- [x] T028 Commitar/push incremento verificado; iniciar010-B após integração sem declarar todoIMP010 concluído.

## Dependencies and parallel execution

A:T003–004 (domínio/ports/testes invariantes) primeiro. B:T005–006 após A. C:T007–010/T021 e testes fila/status ingress, após A; D:T015–016/T019 após A, sem editar cases; E:T011–012/T017–018/T020/T022 e testes resultado/callback, após A. Parent:T002/T013/T024–028. C usa recorder público E, E usa prova pública channels C, assinaturas congeladas em A para evitar ciclo de implementação. D é dono helper/refactor008; parent é dono composition/settings/sharedworker/fixtures/Queryintegration. Não rodar PostgreSQL ao mesmo tempo. Cada frente publica commits exatos, nunca amend de hash já compartilhado.

MVP interno: texto humano; conclusão010-A exige US1–4. Pacote010 permanece Em andamento para mídia010-B. Nenhuma mensagem real ou serviço contratado é parte dos testes.
