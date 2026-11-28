# Tasks — IMP-009: Histórico e controle humano

Input: spec/plan/research/data-model/contracts; raiz executável acima de SDD/. Testes são explicitamente requeridos. Um dono por arquivo e PostgreSQL exclusivo. Nomes/assinaturas são congelados em checkpoint A antes de implementar consumidores.

## Phase 1: Setup

- [x] T001 Conferir008 integrado e gerar/revisar artefatos em SDD/specs/009-conversation-control/ usando templates/scripts Spec Kit.
- [x] T002 Registrar decisões críticas BASE-061 em diante em docs/DECISIONS.md e iniciar estado009 no docs/roadmap.md/IMPLEMENTATION_LOOP.md.

## Phase 2: Foundational

- [x] T003 Definir entidades/enums/validações puras, erros e ports de persistência/leitura em src/pousada/modules/conversations/domain/{conversation,message,contact,handoff,policy,errors}.py e domain/ports/repositories.py; limites e estados de data-model.md obrigatórios. Publicar checkpoint antes de B/C/D.
- [x] T004 [P] Definir ConversationControlLock/ConversationDispatchMutex e adapters com mesma chave em domain/ports/mutex.py e infrastructure/mutex.py; xact lock de controle não termina antes do commit e session lock dedicado nunca retorna preso ao pool.
- [x] T005 Criar modelos/mappers/repositories tipados em infrastructure/persistence/{models,mappers,repositories}.py e migrations/versions/0013_conversations.py, com FKs compostas de tenant/canal/autores, sequência/versões positivas e unicidade de identidade/conversa/entrada/notas/pendência ativa/notificação.
- [x] T006 Criar erros de aplicação e DTOs comuns em application/errors.py e presentation/dto/common.py sem dependência HTTP.

## Phase 3: US1 — Entrada e leitura

- [x] T007 [US1] Implementar validação v1/identificadores escopados e caso de entrada em application/use_cases/receive_message.py, por ports públicos, sem baixar URLs e sem executar agente; histórico+inboxprocessed na mesma sessão do processo.
- [x] T008 [US1] Evoluir InboxRepository/InboxEvent/model/repo com claim_next e settle guarded em src/pousada/shared/{domain/ports/inbox.py,domain/events.py,infrastructure/event_models.py,infrastructure/event_repositories.py}, e migrations/versions/0014_inbox_processing.py. available_at UTC,attempt_count>=0,last_error seguro,failed explícito.
- [x] T009 [US1] Implementar leitura autorizada de caixa/contatos/mensagens/eventos com filtros e limite<=100 em application/use_cases/queries.py,presentation/dto/queries.py,presentation/query_router.py; histórico por sequência e metadata de mídia sem URL.
- [x] T010 [P] [US1] Provar dedup/concurrent/rollback/routing inválido/semmerge e consultas isoladas em tests/unit/test_conversation_inbound.py,tests/integration/test_conversation_inbound.py,tests/api/test_conversation_queries.py.

## Phase 4: US2 — Controle

- [x] T011 [US2] Implementar assume/release/transfer/close/reopen com expected_control_version, mutex→tenantlock→rowlock e contexto atualizado em application/use_cases/control.py; grava evento+audit atômicos, sem roubar responsável alheio.
- [x] T012 [US2] Expor controles/DTOs nativos em presentation/control_router.py,presentation/dto/control.py; transferências exigem destinatário ativo/verificado do tenant com handle_conversations.
- [x] T013 [P] [US2] Provar um vencedor, papel revogado durante espera, transferência/retomada/fechamento e rollback em tests/unit/test_conversation_control.py,tests/api/test_conversation_control.py,tests/integration/test_conversation_control.py.
- [x] T014 [US2] Provar mutex real entre sessões, liberação em sucesso/erro/cancelamento, xact lock atécommit e ausência de transação de negócio no bloco de despacho em tests/integration/test_conversation_mutex.py. Sem dispatcher externo neste pacote.

## Phase 5: US3 — Pendências e notas

- [x] T015 [US3] Implementar notas internas idempotentes por UUIDclientkey em application/use_cases/control.py e DTO/rotas de controle; direção internal, corpo1..10000, sem conexão/outbound/efeito externo e sem atualizar last_message_at do canal.
- [x] T016 [US3] Implementar handoff/uma pendência ativa, atualizações por entrada e notificações in_app deduplicadas a membros autorizados em application/use_cases/control.py,receive_message.py; liberar/fechar resolve e assumir reconhece a pendência.
- [x] T017 [US3] Implementar consulta/leitura de notificação só do destinatário ativo em application/use_cases/queries.py,presentation/query_router.py; não tratar in_app como aviso externo enviado.
- [x] T018 [P] [US3] Provar nota não externa, idempotência divergente, pending/update/resolve e notificações isoladas em tests/unit/test_conversation_control.py,tests/api/test_conversation_queries.py e tests/integration/test_conversation_control.py.

## Phase 6: US4 — Política e operação

- [x] T019 [US4] Implementar ConversationPolicy versionada em application/use_cases/control.py,presentation/dto/control.py,presentation/control_router.py; default waiting_human versão0, gestor pode escolher ai explicitamente e inbound reabre mesmo histórico com nova versão.
- [x] T020 [US4] Implementar worker/CLI dedicado em infrastructure/inbox_worker.py,composition/conversations_worker.py e conversations.py, com --once/--status/loop, transações DB curtas e encerramento SIGTERM.
- [x] T021 [US4] Adiar tenant inelegível60s sem gastar tentativas, retry falha transitória5–300s/máximo5 e falha permanente segura em inbox_worker.py; settle não sobrepõe evento processado por outro worker.
- [x] T022 [P] [US4] Provar política/reabertura, backlog sem starvation, rollback/crash e saída administrativa sem conteúdo em tests/unit/test_conversations_worker.py,tests/integration/test_conversation_inbound.py e tests/api/test_conversation_control.py.

## Phase 7: Integration and polish

- [x] T023 Compor factories e recursos mutex limitados2conexões em src/pousada/composition/conversations.py,main.py; permissões/DTO owner/manager/attendant em tenancy e get_sessioncompartilhado.
- [x] T024 Registrar models/migrations/fixtures/cadeia0013→0014 em migrations/env.py,tests/conftest.py,tests/integration/conftest.py,test_migrations.py.
- [x] T025 Provar fluxoHTTP real login→webhook→consumidor→histórico→assume/nota/release/reopen com factories reais em tests/integration/test_conversation_http_flow.py.
- [x] T026 Executar Ruff/formato/mypy e suítePostgreSQL completa; registrar comandos/resultados/limites em SDD/specs/009-conversation-control/verification.md.
- [x] T027 Executar converge, corrigir lacunas, atualizar docs/DESIGN.md,schemas.md,DECISIONS.md,roadmap.md,IMPLEMENTATION_LOOP.md e README.md sem alegar execução010/016.
- [x] T028 Commitar/publicar incremento verificado na main; só então liberar010/016 conforme dependências.

## Dependencies and parallel execution

A:T003 primeiro; E:T004 paralelo, contrato mutex jácongelado. B:T005 após checkpointA. C:T006/T009/T011–013/T015–019, após A/E; se leitura ficar independente pode subfrente separada. D:T007–008/T010/T020–022, após A/E. Parent:T002/T023–028. A cria ConversationLockBusy em errors; E é único dono ports/mutex.py. C/D coordenam somente updates de pending por métodos do repository congelado, sem editar arquivos alheios. B0013 e D0014 têm revision/down_revision reservados. Ninguém altera arquivos de fixtures/composition/main/permissões do parent sem autorização.

MVP: US1 histórico; conclusão do pacote exige US1–4 e mutex real testado. Nenhuma chamada Twilio REST, email externo, runtime de IA, reserva ou cobrança.
