# Tasks: IMP-005 — Processamento durável

**Input**: spec.md, plan.md, research.md, data-model.md e contracts/processing.md.
**Raiz de implementação**: repositório, um nível acima de SDD/. Testes explicitamente requeridos pela spec.

## Phase 1: Setup

- [x] T001 Conferir base IMP-004, fontes oficiais e contratos em SDD/specs/005-durable-events/.
- [x] T002 Declarar cryptography e configuração/chaves/defaults validados em pyproject.toml, uv.lock, .env.example e src/pousada/shared/infrastructure/settings.py.

## Phase 2: Foundational

- [x] T003 Criar dataclasses keyword-only e enums puros conforme data-model.md em src/pousada/shared/domain/events.py; payload privado, UTC e NUMERIC(20,8) finitos.
- [x] T004 Criar Protocols explícitos e assinaturas congeladas em src/pousada/shared/domain/ports/{outbox,inbox,usage,event_handler,email_queue}.py.
- [x] T005 Criar modelos, índices/constraints e migration com dedup NULLS NOT DISTINCT e metadata registrada em src/pousada/shared/infrastructure/event_models.py e migrations/versions/0005_durable_events.py.

## Phase 3: US1 — Trabalho atômico e recuperável

- [x] T006 [US1] Escrever testes reais de enqueue/rollback e claim concorrente em tests/integration/test_event_repositories.py.
- [x] T007 [US1] Implementar enqueue idempotente, leitura e claim limitado SKIP LOCKED em src/pousada/shared/infrastructure/event_repositories.py.
- [x] T008 [P] [US1] Implementar loop e transações curtas de claim/settle, sem sessão durante handlers, em src/pousada/shared/infrastructure/worker.py.
- [x] T009 [US1] Compor worker e CLI --once/contínuo/--status com encerramento limpo em src/pousada/composition/worker.py e src/pousada/worker.py.

## Phase 4: US2 — Recovery, retries e incerteza

- [x] T010 [US2] Testar token antigo, lease no limite, renovação, última tentativa abandonada e estados terminais em tests/integration/test_event_repositories.py.
- [x] T011 [US2] Implementar complete/fail/renew condicionais e recovery conservador em src/pousada/shared/infrastructure/event_repositories.py.
- [x] T012 [P] [US2] Testar worker com relógio/fakes, backoff, timeout, tipo desconhecido e incerteza em tests/unit/test_worker.py.
- [x] T013 [US2] Persistir retries/failed/uncertain com códigos seguros e auditoria terminal idempotente em src/pousada/shared/infrastructure/worker.py.
- [x] T014 [US2] Criar inbox com identidade externa única, conflito por conteúdo e quarentena sem execução em src/pousada/shared/infrastructure/event_repositories.py e tests/integration/test_event_repositories.py.

## Phase 5: US3 — Email durável com estado atual

- [x] T015 [P] [US3] Implementar fila Fernet/keyring com binding autenticado de evento/tenant/agregado em src/pousada/shared/infrastructure/email_queue.py e tests/unit/test_email_queue.py.
- [x] T016 [US3] Tornar envio local idempotente/atômico privado e Message-ID SMTP estável em src/pousada/shared/infrastructure/mail.py e tests/unit/test_mail.py.
- [x] T017 [US3] Injetar EmailQueue nos cases e enfileirar na transação, retirando retorno PendingEmail e BackgroundTasks, em src/pousada/modules/identity/application/use_cases/access_links.py e src/pousada/modules/tenancy/application/use_cases/invitations.py.
- [x] T018 [US3] Implementar preflight de conta/action token e convite/tenant/vínculo por ports públicos e cancelar link obsoleto em src/pousada/shared/infrastructure/email_handler.py.
- [x] T019 [US3] Atualizar factories, DTO privado PendingEmail e routers sem envio implícito em src/pousada/composition/{providers,identity,tenancy}.py e src/pousada/modules/{identity,tenancy}/presentation/router.py.
- [x] T020 [US3] Provar reinício, generic202, supressão obsoleta e cifragem sem plaintext em tests/api/test_access_security.py e tests/integration/test_durable_email.py; adaptar helpers anteriores de acesso/equipe.

## Phase 6: US4 — Uso e histórico lógicos

- [x] T021 [US4] Testar quantidade/custo finitos, moeda e dedup de métrica em tests/unit/test_events.py e tests/integration/test_event_repositories.py.
- [x] T022 [US4] Implementar UsageRepository e dedup de conteúdo no PostgreSQL em src/pousada/shared/infrastructure/event_repositories.py.
- [x] T023 [US4] Registrar uso/audit junto da conclusão válida, sem duplicar ao perder lease, em src/pousada/shared/infrastructure/worker.py e tests/integration/test_worker.py.
- [x] T024 [P] [US4] Configurar logs JSON de campos seguros/correlação/tenant e inspeção sem payload em src/pousada/shared/infrastructure/logging.py e tests/unit/test_processing_logs.py.

## Phase 7: Polish e integração

- [x] T025 Atualizar registro de metadata, fixtures e roundtrip Alembic com novas tabelas em migrations/env.py e tests/integration/{conftest,test_migrations,test_metadata}.py.
- [x] T026 Executar Ruff, mypy estrito e suíte real completa; registrar resultados em SDD/specs/005-durable-events/verification.md.
- [x] T027 Executar speckit-converge, implementar lacunas e atualizar docs/{DESIGN,schemas,DECISIONS,roadmap,IMPLEMENTATION_LOOP}.md e README.md.
- [x] T028 Commitar/publicar pacote integrado na main e liberar G0 no docs/roadmap.md.

## Dependencies and parallel execution

T001 → T003/T004 (contratos) → T005/T007. Após contratos, frente A trabalha modelos/repositórios/migration/tests; frente B em paralelo worker/email/cases/unitários. Orquestrador cuida de composição/configuração/logs/API/migrations registry e integração. T017 depende de T015 e usa os ports estáveis; a integração final depende de A+B. PostgreSQL é serializado entre frentes.

US1/US2 formam a base comum; US3 aplica a email; US4 entra antes da conclusão final. Nenhuma tarefa de consumidor futuro é antecipada. MVP interno: US1 com worker explícito; o pacote só conclui com US1–US4 e seus critérios passando.

## Phase 8: Convergence

- [x] T029 Corrigir o hash canônico de inbox para preservar números JSON após normalização JSONB e testar roundtrip/dedup com notação científica em src/pousada/shared/domain/events.py e tests/integration/test_event_repositories.py per FR-006/US2-AC4 (partial).
- [x] T030 Corrigir o domínio reservado usado no dado do cenário de email para que o teste atravesse a validação real do DTO e exercite reinício/supressão em tests/integration/test_durable_email.py per US3/SC-005 (partial).

- [x] T031 Alinhar a constraint ORM de papéis de membership à migration que permite owner e comprovar criação pelo metadata num schema isolado em src/pousada/modules/tenancy/infrastructure/persistence/models.py e tests/integration/test_metadata.py per plan: metadata/Constitution II (contradicts).
