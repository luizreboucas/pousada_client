# Tasks: Solicitações e reservas manuais — IMP-014

**Input**: spec/plan/research/data-model/contracts/quickstart desta feature.
**Raiz de implementação**: `/workspace/agente_pousada`, pai de SDD/; arquivos abaixo são
relativos à raiz da aplicação. Um agente; comandos/testes sequenciais; sem delegação.
**Verificação**: testes funcionais reais de PG/HTTP/worker, tipagem/estilo e convergência.
**Publicação**: revisar e executar checks proporcionais; commit/push normal em main e
confirmar remoto antes do próximo marco.202 não significa confirmação comercial.

## Phase 1 — Setup

- [x] T001 Conferir contexto/checklist16/16/ignores, serviços dedicados e fontes; registrar preparação e limites reais em SDD/specs/014-manual-reservations/verification.md.

## Phase 2 — Fundação de domínio, persistência e operação

- [x] T002 Escrever testes de criação/restauração, transições, identidade, versões e valores em tests/unit/test_reservation_requests.py e tests/unit/test_manual_bookings.py; quantidades inteiras positivas, moeda ASCII3, money0..2^63-1, períodos tipados e snapshots imutáveis.
- [x] T003 Implementar ReservationRequest e Booking/BookingItem com create/reconstitute explícitos, status/revisões e invariantes em src/pousada/modules/reservations/domain/requests.py e bookings.py; registrar raízes em tests/architecture/test_lifecycle.py.
- [x] T004 Escrever testes e implementar ReservationOperation/Communication, comandos puros discriminados, hash canônico/chave e estados aceitos/resultado em src/pousada/modules/reservations/domain/operations.py e communications.py e tests/unit/test_reservation_operations.py; domínio sem DTO/ORM.
- [x] T005 Definir e revisar ports de requests/bookings/operations/communications/histórico em src/pousada/modules/reservations/domain/ports/reservations.py e communications.py antes de implementar consumidores.
- [x] T006 Escrever provas de upgrade0020/vazio, FK/constraints, recibo e preservação013 em tests/integration/test_manual_reservation_persistence.py e tests/integration/test_migrations.py.
- [x] T007 Criar migration0021 e models das cinco tabelas, índices/UQs/FKs e CHECKs do data-model em migrations/versions/0021_manual_reservations.py e src/pousada/modules/reservations/infrastructure/persistence/reservation_models.py; downgrade recusa dados14 antes de DDL, sem remover btree_gist.
- [x] T008 Implementar mappers explícitos e repositórios scoped/lock/cursor/histórico em src/pousada/modules/reservations/infrastructure/persistence/reservation_mappers.py, requests.py, bookings.py, operations.py e communications.py; registrar models em migrations/env.py e fixtures existentes.
- [x] T009 Evoluir ResourceAllocation com booking/reserved/item, consumes/list_consuming/EXCLUDE/guarda e agenda, preservando013 em src/pousada/modules/reservations/domain/allocations.py, availability.py e infrastructure/persistence/allocations.py; blindar DTO/ManageBlocks para não criar/editar/liberar booking em presentation/dto/blocks.py e application/use_cases/blocks.py.
- [x] T010 Implementar ReservationAccess e permissões propostas, DTOs frozen/extra=forbid, intake202/status/retry e fencing de operação em src/pousada/modules/reservations/application/use_cases/operation_intake.py, operation_queries.py, presentation/dto/operations.py e src/pousada/modules/tenancy/domain/permissions.py; chave replay antes de versão atual, comando imutável, snapshot256KiB.

## Phase 3 — US1 Solicitações (P1)

**Objetivo**: intenção incompleta consultável, responsável/notificação e zero ocupação.
**Prova independente**: HTTP real→operação→Worker→consulta; replay, escopo e pendências.

- [x] T011 [US1] Escrever testes de solicitação/atribuição/encerramento, contexto vigente e operação repetida em tests/unit/test_reservation_requests.py e tests/integration/test_manual_reservation_flow.py.
- [x] T012 [US1] Implementar casos de uso de solicitação e DTOs em src/pousada/modules/reservations/application/use_cases/requests.py e presentation/dto/requests.py; datas coletadas não viram período garantido e assignee precisa de permissão ativa.
- [x] T013 [US1] Estender Notification/factories/mapper/DTO/INSERT com referência scoped à solicitação e preservar origem anterior em src/pousada/modules/conversations/domain/handoff.py, infrastructure/persistence/models.py, mappers.py, repositories.py e presentation/dto/queries.py; dedupe por assignment_sequence/recipient e fila sem assignee.
- [x] T014 [US1] Implementar executor de comandos de solicitação e handler com savepoint/rollback na infraestrutura, claim válido antes/depois de waits e recibo/audit/notify atômicos em src/pousada/modules/reservations/application/use_cases/operation_execution.py e infrastructure/operation_handler.py.
- [x] T015 [US1] Montar factories e rotas requests/operations, registrar handler executável e impedir escrita de ações ainda incompletas em src/pousada/composition/reservations.py, composition/worker.py e src/pousada/modules/reservations/presentation/reservation_router.py; preservar rotas antigas em src/pousada/main.py.
- [x] T016 [US1] Provar HTTP/JWT/papéis/duas empresas/unidades,202 sem compromisso, request sem ocupação, assignee/notify acionável e GET sem efeitos em tests/integration/test_manual_reservation_flow.py e tests/api/test_manual_reservations.py.
- [x] T017 [US1] Provar worker real, payload id-only, operação pendente/blocked/failed, hash incompatível e recibo após ACK perdido em tests/integration/test_booking_operation_recovery.py; registrar aceiteUS1 em SDD/specs/014-manual-reservations/verification.md.

## Phase 4 — US2 Reserva e confirmação (P1)

**Objetivo**: contrato humano e capacidade/preço/condições revalidados juntos.
**Prova independente**: draft→preview→confirmar via operação, uma reserva por solicitação e última vaga.

- [x] T018 [US2] Escrever testes de partes monetárias/overflow/cobertura/quote/condições e aceite em tests/unit/test_manual_bookings.py e tests/integration/test_manual_reservation_flow.py.
- [x] T019 [US2] Implementar tipos puros CatalogBookingReader/BookingOfferQuery/OfferSet, tarifas sobrepostas por intervalo e policies com versões, preservando API pontual em src/pousada/modules/catalog/domain/ports/pricing.py, application/use_cases/booking_offers.py e infrastructure/persistence/pricing.py; adaptar fakes tipados.
- [x] T020 [US2] Implementar PricePart/TermsSnapshot e preview/revalidação em src/pousada/modules/reservations/domain/pricing.py e application/use_cases/pricing.py; quantidades faturáveis aprovadas, sem fórmula comercial inferida,128 partes e snapshot1MiB; discount=0, moeda/soma exatas e hash estável sem now.
- [x] T021 [US2] Implementar draft e confirmação em src/pousada/modules/reservations/application/use_cases/bookings.py e presentation/dto/bookings.py; request única, referência estável, itens/revisões e fonte de aceite humana/inbound; payment unknown/required sem prova bloqueia.
- [x] T022 [US2] Estender ConversationReader com get_message scoped e validar contato/conversa/aceite sem nota/outbound fictício em src/pousada/modules/conversations/domain/ports/repositories.py e infrastructure/persistence/queries.py, e integrar pelo port público em src/pousada/composition/reservations.py.
- [x] T023 [US2] Integrar confirm/draft/preview ao executor/HTTP e criar reserved vinculada a cada item consumidor sob tenant→recursos ordenados→booking→alocações em src/pousada/modules/reservations/application/use_cases/operation_execution.py, bookings.py e presentation/reservation_router.py; todos os itens simulados juntos, sem teto de leitura.
- [x] T024 [US2] Provar preço/flag/política/timezone alterados entre preview/execução, pagamento pendente, confirmação humana/contato manual, referência/request única e serviço sem/com inventário em tests/integration/test_manual_reservation_flow.py e tests/api/test_manual_reservations.py.
- [x] T025 [US2] Provar última vaga exclusive/shared, vários itens no mesmo recurso, escopo e mudança de capacidade com locks observados em tests/integration/test_booking_concurrency.py; registrar aceiteUS2 em SDD/specs/014-manual-reservations/verification.md.

## Phase 5 — US3 Alteração/cancelamento (P1)

**Objetivo**: nova revisão aceita por inteiro, histórico preservado e liberação correta.
**Prova independente**: alterar válido/conflitante/obsoleto e cancelar duas vezes, sem reembolso.

- [x] T026 [US3] Escrever regressões de revisão/alteração/cancelamento/terminal e rollback real de audit/commit em tests/unit/test_manual_bookings.py e tests/integration/test_manual_reservation_flow.py.
- [x] T027 [US3] Implementar amendment com união de recursos antigos/novos, simulação sem contagem própria duplicada, novos itens e alocações e snapshots históricos em src/pousada/modules/reservations/application/use_cases/bookings.py e infrastructure/persistence/bookings.py.
- [x] T028 [US3] Implementar cancelamento atômico, motivo e terminal no-op, sem novo audit/notify/reembolso em src/pousada/modules/reservations/application/use_cases/bookings.py, operation_execution.py e presentation/reservation_router.py.
- [x] T029 [US3] Expor histórico/revisões e provar conflito/rollback, nova versão/referência estável e cancelamento scoped em tests/integration/test_manual_reservation_flow.py; DTOs em src/pousada/modules/reservations/presentation/dto/bookings.py.
- [x] T030 [US3] Provar disputas de editar/cancelar/expirar/ajustar capacidade e bloquear bypass comercial por /blocks em tests/integration/test_booking_concurrency.py e tests/integration/test_reservations_http_flow.py; registrar aceiteUS3 em SDD/specs/014-manual-reservations/verification.md.

## Phase 6 — US4 Comunicação/recuperação (P1)

**Objetivo**: intenção durável distinta da reserva e da entrega, recuperação sem repetição cega.
**Prova independente**: confirmar, falhar envio, repetir operação/ACK; uma reserva e uma mensagem lógica.

- [x] T031 [US4] Escrever testes de intenção, status derivado, controle/janela/ator e ausência de conversa em tests/unit/test_reservation_communications.py e tests/integration/test_booking_communication.py.
- [x] T032 [US4] Criar intenção e evento de comunicação no commit de request/confirm/amend/cancel, resumo correto até1600 e dedupe por versão/tipo em src/pousada/modules/reservations/application/use_cases/communications.py e operation_execution.py.
- [x] T033 [US4] Publicar HumanMessageQueue puro e wrapper queue_human na fila existente em src/pousada/modules/conversations/domain/ports/outgoing.py e application/use_cases/outgoing.py; não criar remetente ou simular AutomaticReplyQueue.
- [x] T034 [US4] Implementar preparation handler separado, mutex conversa→tenant, revalidação/fencing, fila e message_id no mesmo commit e retry seguro em src/pousada/modules/reservations/infrastructure/communication_handler.py e application/use_cases/communications.py; registrar factories/handler em composition/reservations.py e worker.py.
- [x] T035 [US4] Implementar status/listagem/preparação manual com DeliveryStates e rotas/DTOs em src/pousada/modules/reservations/presentation/dto/communications.py e reservation_router.py; message existente/UNCERTAIN não gera outro envio.
- [x] T036 [US4] Provar Worker/fila humana/SQL reais com gateway fake, rollback, troca de controle/ator, ACK perdido e entrega incerta/falha sem desfazer booking em tests/integration/test_booking_communication.py.
- [x] T037 [US4] Provar recuperação técnica de operação e comunicação, claim expirado/substituído, max_attempts, retries repetidos após progresso e códigos/logs seguros em tests/integration/test_booking_operation_recovery.py; registrar aceiteUS4 em SDD/specs/014-manual-reservations/verification.md.

## Phase 7 — Verificação transversal e fechamento

- [x] T038 Executar migrations/metadata/SQL negativos e preservar013/009/010 nos novos vínculos/estados/rotas/DTOs em tests/integration/test_manual_reservation_persistence.py, test_migrations.py, test_metadata.py e suites de inventário/notificações/outgoing existentes.
- [x] T039 Executar todos os focaisPG/API/worker/arquitetura, Ruff/formato/mypy e corrigir sem skips/ignores amplos; registrar comandos/resultados/limites em SDD/specs/014-manual-reservations/verification.md.
- [x] T040 Executar quickstart e regressão completa em PostgreSQL/Chroma reais, com provedor de comunicação fake sem efeitos externos; registrar contagens reais em SDD/specs/014-manual-reservations/verification.md.
- [x] T041 Sincronizar contrato final, schema e progresso verificado em docs/DESIGN.md, docs/schemas.md, docs/DECISIONS.md, docs/roadmap.md e README.md, preservando pacotes futuros e DP009/010/011.
- [x] T042 Aplicar speckit-converge após primeira implementação, acrescentar/corrigir cada lacuna e repetir até convergir em SDD/specs/014-manual-reservations/tasks.md; repetir verificações justificadas pelas correções.
- [x] T043 Publicar código/evidências finais por push normal em main, confirmar SHA remoto e fechar44 tarefas somente com gate/convergência aprovados em SDD/specs/014-manual-reservations/verification.md e docs/roadmap.md.
- [x] T044 Após fechar14, conferir tempo/contexto restantes na janela autorizada (referência14:42UTC, cinco horas) e dependências para iniciar15, sem antecipar sua implementação; registrar a decisão factual em SDD/specs/014-manual-reservations/verification.md.

## Dependências e estratégia

Setup→fundação/domínio/ports revisados→persistência compatível→US1→US2→US3→US4→fechamento.
Todos os comandos, edições, revisões e testes são sequenciais; não há execução simultânea
autorizada. Testes de disputa criam concorrência interna de produto deliberadamente.
Handlers/rotas de ações ainda incompletas não são liberados em marcos intermediários.

44 tarefas iniciais e quatro corretivas (48 concluídas): setup1, fundação9, US1 sete, US2 oito, US3 cinco, US4 sete, fechamento sete.
MVP verificável: US1 sem ocupação, com operação/pendência recuperável. O pacote14 só fecha
com as quatro jornadas, regressão e convergência; marco parcial não é pacote concluído.

## Phase 8: Convergence

- [x] T045 HIGH — Impedir confirmar/alterar compromisso com party_size ausente quando o recurso tem guest_capacity conhecido; manter draft incompleto e pendência explícita, sem inferir participantes de quantity ou billing_units. Corrigir application/use_cases/pricing.py e provar HTTP/worker/PG em tests/integration/test_booking_pricing.py por FR-006/FR-007/SC-003 (partial; F1).
- [x] T046 HIGH — Preservar aceite anterior/novo por versão no audit/histórico autorizado e reforçar o vínculo scoped de customer_acceptance_message_id com messages na nova migration0023, models/mappers/repos; conservar JSON/coluna consistentes, prova manual sem Message e validação inbound pelo reader público. Provar FK/SQL negativo/histórico em tests/integration/test_manual_reservation_persistence.py e test_manual_reservation_flow.py por FR-005/FR-008/FR-019 e plan:data-model (partial; F2).
- [x] T047 HIGH — Completar as provas reais com duas empresas/duas pousadas existentes, referências incompatíveis de contato/conversa/responsável/oferta e independência de inventário; provar alteração com múltiplos recursos e rollback integral antes de substituir ocupações em tests/integration/test_manual_reservation_flow.py e test_booking_concurrency.py por SC-008/US1-AC5/US3-AC2 e Constitution VI (partial; F3).
- [x] T048 MEDIUM — Tornar quickstart e fontes oficiais coerentes/executáveis com o contrato implementado, migrations0021–0023, permissões/202/recuperação e limites reais; executar o roteiro e a regressãoPG/Chroma completa após correções, preservando DP009/010/011 e módulos futuros. Atualizar quickstart.md, verification.md, docs/DESIGN.md, schemas.md, DECISIONS.md, roadmap.md e README.md por T040/T041 e Constitution III/VI (partial; F4).
