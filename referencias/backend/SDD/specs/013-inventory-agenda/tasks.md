# Tasks: Agenda e proteção do inventário — IMP-013

**Estado final (2026-11-14)**: 40/40 tarefas concluídas; implementação validada e convergida com 1.257 testes reais, sem skips. Código publicado em main por etapas; evidências em verification.md.

**Input**: spec.md, plan.md, research.md, data-model.md, contracts/ e quickstart.md desta feature.
**Raiz de implementação**: raiz do repositório, pai de SDD/ (neste ambiente /workspace/agente_pousada).
**Execução**: um único agente, comandos e testes sequenciais, sem delegação ou marcadores de paralelismo.
**Testes**: exigidos pela spec/constitution; PostgreSQL real para integridade, isolamento e disputa.
**Status inicial**: tarefas geradas; implementação ainda não iniciada. Publicar cada alteração coerente verificada em main e confirmar SHA remoto.

## Phase 1 — Setup

- [x] T001 Conferir fontes, contexto, checklist 16/16, dependências e ignores; preparar ambiente reproduzível e registrar comandos/limitações em SDD/specs/013-inventory-agenda/verification.md.

## Phase 2 — Fundação comum (bloqueia as histórias)

- [x] T002 Escrever testes de factories/restauração, ranges, transições e pico segmentado em tests/unit/test_reservations_domain.py, incluindo quantity/version estritamente inteiros positivos, exclusive=1, reason strip entre 1 e 1000, datas sem datetime, UTC e prazo posterior à criação.
- [x] T003 Implementar StayPeriod/TimePeriod, enums e ResourceAllocation com create/reconstitute explícitos, invariantes compartilhadas e transições em src/pousada/modules/reservations/domain/allocations.py e errors.py; registrar agregado em tests/architecture/test_lifecycle.py.
- [x] T004 Implementar cálculo puro de segmentos completos [a,b), agrupamento de deltas, junção de adjacentes, expiração lógica e pico sem teto de leitura em src/pousada/modules/reservations/domain/availability.py.
- [x] T005 Definir AllocationRepository/AllocationHistoryReader, chaves e histórico puros em src/pousada/modules/reservations/domain/ports/allocations.py; revisar contratos antes dos consumidores.
- [x] T006 Escrever provas de migration, FK, range, SQL direto, exclusão e roundtrip em tests/integration/test_reservations_persistence.py e atualizar cadeia em tests/integration/test_migrations.py.
- [x] T007 Implementar migration 0020 após 0019, btree_gist, uma tabela resource_allocations, UQ/FKs compostas incluindo mode/basis, CHECKs de range finito não vazio [), estados/prazo e EXCLUDE exclusive em migrations/versions/0020_inventory_agenda.py e src/pousada/modules/reservations/infrastructure/persistence/models.py; downgrade conserva extensão.
- [x] T008 Implementar mappers via reconstitute, consultas scoped/paginadas, locks estáveis, tradução apenas de constraints conhecidas e histórico audit em src/pousada/modules/reservations/infrastructure/persistence/mappers.py, allocations.py e history.py; registrar models em migrations/env.py e tests/conftest.py e tests/integration/conftest.py.
- [x] T009 Estender CatalogInventory com list_resources_after e implementar paginação/populate_existing em src/pousada/modules/catalog/domain/ports/catalog.py e infrastructure/persistence/catalog.py; adaptar fakes afetados em tests/.

## Phase 3 — US1 Consultar agenda (P1; MVP)

**Objetivo**: observação autorizada e completa de uma página da agenda, sem ocupar inventário.
**Prova independente**: recursos exclusivos/compartilhados/horários, segmentos livres, contiguidade, unidade inativa e isolamento real entre tenants/pousadas.

- [x] T010 [US1] Escrever testes de períodos/fusos/DST, acesso, paginação, teto de densidade e projeção de vencimento em tests/unit/test_reservations.py e tests/api/test_reservations.py.
- [x] T011 [US1] Criar erros de operação e autorização de tenant/identidade/pousada separada, read_agenda para quatro perfis e manage_agenda owner/manager em src/pousada/modules/reservations/application/errors.py, application/use_cases/access.py e src/pousada/modules/tenancy/domain/permissions.py.
- [x] T012 [US1] Implementar DTOs imutáveis extra=forbid, união discriminada stay_date/time_slot e normalização validada pelo fuso em src/pousada/modules/reservations/presentation/dto/agenda.py; consultas limitam 31 dias locais, página 10/max20 e densidade 1000 por recurso, falhando sem truncamento.
- [x] T013 [US1] Implementar ReadAgenda/CheckAvailability com locks de recursos UUID ordenados, revalidação após waits, evaluated_at único e leitura sem escrita em src/pousada/modules/reservations/application/use_cases/agenda.py.
- [x] T014 [US1] Montar providers e GET agenda/availability com JWT, DTO construído, JSONResponse e private,no-store em src/pousada/composition/reservations.py, src/pousada/modules/reservations/presentation/router.py e src/pousada/main.py.
- [x] T015 [US1] Provar consulta real, cursores, densidade, erro de fuso, perfis e escopo em tests/integration/test_reservations_http_flow.py; registrar aceite US1 em SDD/specs/013-inventory-agenda/verification.md.

## Phase 4 — US2 Bloquear/editar/liberar (P1)

**Objetivo**: operação autorizada com versão, capacidade e auditoria atômicas.
**Prova independente**: criar, editar e liberar; conflito conserva estado e terminal replay conserva versão/audit.

- [x] T016 [US2] Escrever testes de exclusividade, shared segmentado, expected_version, terminal, recursos inelegíveis e falha de auditoria em tests/unit/test_reservations.py e tests/integration/test_reservations_http_flow.py.
- [x] T017 [US2] Implementar DTOs de criação/edição/liberação/respostas/histórico, quantidade/versão sem bool/fração/coerção, reason 1..1000 e cursor de histórico pareado em src/pousada/modules/reservations/presentation/dto/blocks.py.
- [x] T018 [US2] Implementar ManageBlocks com tenant→resource→allocation, recarga scoped, relógio/contexto após espera, capacidade sobre todas páginas, edição sem alterar kind/recurso/prazo e liberação terminal no-op em src/pousada/modules/reservations/application/use_cases/blocks.py.
- [x] T019 [US2] Persistir auditoria antes/depois com autoria human/system e versões, na mesma transação, em src/pousada/modules/reservations/application/use_cases/blocks.py e expiration.py; histórico protegido pelo scope da alocação.
- [x] T020 [US2] Expor POST/GET/PUT blocks, POST release e GET history com erros 404/403/409/422, sem dados sensíveis, em src/pousada/modules/reservations/presentation/router.py e src/pousada/composition/reservations.py.
- [x] T021 [US2] Provar HTTP real, commit/rollback, histórico paginado, release repetido, escopo e ausência de reservas/cobranças em tests/integration/test_reservations_http_flow.py e tests/api/test_reservations.py.

## Phase 5 — US3 Concorrência e vencimentos (P1)

**Objetivo**: última vaga nunca duplicada; vencimento libera capacidade mesmo com rotina parada.
**Prova independente**: sessões distintas com lock observado; prazo exato e CLI real recuperável.

- [x] T022 [US3] Escrever disputas reais com sessões/barreiras observáveis e timeouts limitados, sem sleep como evidência de lock, em tests/integration/test_inventory_concurrency.py; cobrir lock real de recurso além do tenant, última vaga exclusive/shared, edição/liberação/rollback e contiguidade.
- [x] T023 [US3] Implementar ExpireAllocations sob locks externos, páginas 128, estados/audit atômicos e esgotamento de vencidos antes de escrita em src/pousada/modules/reservations/application/use_cases/expiration.py e blocks.py; prazo/capacidade aferidos após esperas.
- [x] T024 [US3] Implementar rotina específica com até 32 recursos/ciclo, transação por recurso, --once/--status/contínuo, poll1s, SIGTERM/SIGINT e erros sanitizados exit2/1 em src/pousada/inventory_worker.py, src/pousada/modules/reservations/presentation/expiration_cli.py e src/pousada/composition/reservations.py, sem alterar worker de outbox.
- [x] T025 [US3] Provar CLI em processo real, status sem escrita, parada/retomada, falha e ausência de audit duplicado em tests/integration/test_inventory_expiration.py; expiração interna continua permitida para tenant suspenso sem conceder uso.
- [x] T026 [US3] Provar consultas sem escrita no instante expires_at, nova ocupação antes da rotina e invariantes consolidadas das disputas em tests/integration/test_inventory_concurrency.py e tests/integration/test_inventory_expiration.py; registrar aceite US3 em SDD/specs/013-inventory-agenda/verification.md.

## Phase 6 — US4 Ajustar inventário (P2)

**Objetivo**: catálogo continua dono do recurso e impede bypass da capacidade/histórico.
**Prova independente**: ajuste válido e redução inválida, disputa com criação, modo/base com histórico e serviço incompatível.

- [x] T027 [US4] Escrever regressões de capacidade, modo/base, código imutável, vínculos de serviço e guard obrigatória em tests/unit/test_catalog.py e tests/integration/test_inventory_concurrency.py.
- [x] T028 [US4] Definir InventoryChangeGuard/InventoryChangeConflict e implementar CheckInventoryChange com expiração, todas páginas de ocupação e rejeição de modo/base com qualquer histórico em src/pousada/modules/catalog/domain/ports/catalog.py, domain/errors.py e src/pousada/modules/reservations/application/use_cases/inventory.py.
- [x] T029 [US4] Integrar dependência obrigatória na mesma sessão em src/pousada/modules/catalog/application/use_cases/catalog.py e src/pousada/composition/catalog.py; validar serviços incompatíveis inclusive arquivados, expected_version e inventory_change_reason obrigatório em mudança de dimensões, ampliando DTO/audit em src/pousada/modules/catalog/presentation/dto/catalog.py.
- [x] T030 [US4] Adaptar construções diretas e fakes tipados em tests/ e provar rota existente sem bypass, rollback e disputa ajuste versus ocupação em tests/integration/test_catalog_http_flow.py e tests/integration/test_inventory_concurrency.py; registrar aceite US4 em SDD/specs/013-inventory-agenda/verification.md.

## Phase 7 — Verificação transversal e fechamento

- [x] T031 Verificar downgrade/re-upgrade e metadata sem diferenças, range infinity/NULL, FK de escopo/dimensões e ausência de tabelas comerciais em tests/integration/test_reservations_persistence.py e tests/integration/test_migrations.py.
- [x] T032 Executar suites focais reais, Ruff/formato/mypy e arquitetura, corrigindo achados sem skips indevidos; registrar resultados em SDD/specs/013-inventory-agenda/verification.md.
- [x] T033 Executar roteiro completo quickstart e regressão PostgreSQL/Chroma real; registrar comandos, resultados e limitações em SDD/specs/013-inventory-agenda/verification.md.
- [x] T034 Sincronizar desenho/schema/progresso/documentação operacional e estado factual em docs/DESIGN.md, docs/schemas.md, docs/roadmap.md, README.md e SDD/specs/013-inventory-agenda/quickstart.md, sem encerrar CA-009 comercial nem IMP-014/023.
- [x] T035 Executar speckit-converge, acrescentar e resolver todas lacunas sequencialmente até convergir em SDD/specs/013-inventory-agenda/tasks.md; repetir verificações justificadas pelas correções.
- [x] T036 Publicar fechamento verificado com commit/push normal em main, confirmar SHA remoto e registrar evidências/checkpoint em SDD/specs/013-inventory-agenda/verification.md e docs/roadmap.md.

## Dependências e ordem de execução

Setup → domínio/ports revisados → migration/adapters → US1 → US2 → US3 → US4 → fechamento.
Todas tarefas dependem das anteriores aplicáveis; executar uma tarefa/comando por vez.
US1 usa fixtures SQL para provar leitura antes da escrita HTTP de US2. Expiração é fundamento
compartilhado: implementar a chamada segura necessária à US2 antes de habilitar POST;
US3 acrescenta rotina, disputa e aceite abrangente. US4 só libera edição de dimensões após
validação da guarda real. Não publicar um wiring com dependência permissiva provisória.

## Estratégia e checkpoints

MVP: leitura US1 com domínio/persistência verificados. Publicar cada alteração coerente após
review/lint/tipos/testes proporcionais e confirmar remoto antes de continuar. Resultados por
história: US1 6 tarefas; US2 6; US3 5; US4 4; comuns/setup 9; fechamento 6; total 36.
Não há oportunidades de execução simultânea autorizadas. O gate completo exige todos FR-001–017,
SC-001–008 e convergência, preservando os limites comerciais de IMP-014/023.

## Phase 8: Convergence

- [x] T037 Acrescentar provas reais de disputa de edição, liberação repetida e vencimento contra nova ocupação com sessões/barreiras observáveis em tests/integration/test_inventory_concurrency.py, conforme FR-008/009/012, SC-002/004 e T022 (partial, HIGH); os testes atuais provam criação/rollback/capacidade, mas não todos esses caminhos.
- [x] T038 Corrigir limite de 31 dias locais por horário (incluindo hora final), recusar bool/fração em quantity de consulta e publicar enums explícitos nos estados observados em src/pousada/modules/reservations/presentation/dto/agenda.py; cobrir fronteiras/DST/tipos em tests/unit/test_reservations.py e tests/api/test_reservations.py, conforme plan: limites/HTTP e contratos tipados (partial, MEDIUM).
- [x] T039 Selecionar vencimentos mais antigos por expires_at/id antes do limite128 e adquirir locks de alocações em UUID crescente em src/pousada/modules/reservations/infrastructure/persistence/allocations.py; provar ordenação/paginação em tests/integration/test_inventory_expiration.py, conforme plan: rotina/contrato list_due (contradicts, MEDIUM).

## Phase 9: Convergence

- [x] T040 Traduzir estouro dos limites representáveis na conversão UTC/fuso em AllocationInvalid (HTTP422), em src/pousada/modules/reservations/domain/allocations.py e presentation/dto/agenda.py; reproduzir ano1/9999 com offsets em tests/unit/test_reservations_domain.py e tests/unit/test_reservations.py, conforme FR-005/SC-007 e contrato de input inválido (partial, MEDIUM). A revisão reproduziu OverflowError em período de ano1 ao normalizar UTC.
