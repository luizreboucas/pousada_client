> **Nota de vigência (2026-10-28):** este artefato registra o desenho e a evidência históricos de IMP-002. O contrato Unit of Work foi substituído pelas decisões BASE-029–031 em [DECISIONS.md](../../../docs/DECISIONS.md): transação na dependência HTTP ou `sessions.begin()` por operação CLI/worker, sem Unit of Work/Container. Consulte também [DESIGN.md](../../../docs/DESIGN.md) para a arquitetura atual.

# Tasks: IMP-002 — Persistência e Unit of Work

**Input**: artefatos desta feature e IMP-001 integrado.
**Root**: caminhos relativos à raiz real do backend, pai de SDD/.
**Tests**: requeridos pela spec; integração usa PostgreSQL real e base terminada em _test.

## Phase 1: Setup

- [x] T001 Acrescentar SQLAlchemy 2.x, asyncpg, Alembic e pytest-asyncio a pyproject.toml/uv.lock; configurar marker integration e fixtures assíncronas.
- [x] T002 Criar compose.yaml e docker/postgres/init-test-db.sql para PostgreSQL 17 local e base de teste separada, com credenciais sintéticas e bind local; atualizar .env.example.

## Phase 2: Foundational

- [x] T003 Definir Protocols puros UnitOfWork e UnitOfWorkFactory em src/pousada/shared/domain/ports/unit_of_work.py e teste de arquitetura em tests/architecture/test_imports.py.
- [x] T004 Implementar Database em src/pousada/shared/infrastructure/database.py com AsyncEngine, async_sessionmaker e Base declarativa de infraestrutura; adicionar URL opcional SecretStr e validação segura em settings.py.

## Phase 3: User Story 1 — Atomicidade (P1)

- [x] T005 [US1] Escrever tests/integration/conftest.py e test_unit_of_work.py com tabela de prova somente de teste: commit, exceção, saída sem commit, sessões independentes e uso inválido; exigir explicitamente banco _test.
- [x] T006 [US1] Implementar SqlAlchemyUnitOfWork(UnitOfWork) e factory em src/pousada/shared/infrastructure/unit_of_work.py: contexto explícito, confirmação única, rollback necessário e fechamento garantido; Session nunca cruza o Protocol.

## Phase 4: User Story 2 — Migração e prontidão (P2)

- [x] T007 [US2] Criar alembic.ini, migrations/env.py, script.py.mako e revisão 0001_persistence_baseline sem tabelas de negócio; provar upgrade/downgrade em tests/integration/test_migrations.py.
- [x] T008 [US2] Integrar criação/descarte de Database no lifespan/container; criar GET /ready em src/pousada/presentation/health.py com 200 ok / 503 unavailable e timeout limitado; preservar /health sem I/O externo.
- [x] T009 [US2] Escrever tests/api/test_readiness.py para ausência de URL, banco real disponível e banco indisponível sem vazamento; complementar tests/unit/test_settings.py para URL inválida segura.

## Phase 5: User Story 3 — Composição e checks (P3)

- [x] T010 [US3] Expor factory nos providers/container em src/pousada/bootstrap/ e demonstrar montagem direta fora de Request nos testes, preservando tipos estritos.
- [x] T011 [US3] Atualizar .github/workflows/ci.yml com PostgreSQL 17 e URL de teste; documentar execução, migrations e separação dev/test no README.md.

## Phase 6: Polish & verification

- [x] T012 Executar lint, formatação, mypy, pytest completo com POUSADA_TEST_DATABASE_URL real e migração roundtrip; registrar evidência em SDD/specs/002-persistence-uow/verification.md e marcar tarefas concluídas.

## Dependencies & Execution Order

Setup → foundational → atomicidade → migração/prontidão → composição/checks → verificação final. Nenhuma tabela de tenancy ou autenticação. Alterações do container/settings/main têm um único escritor. Tabelas de prova nunca entram no schema de produção.

## Implementation Strategy

Agente Luna implementa isoladamente; orquestrador revisa especialmente cleanup, sigilo de URL, timeout, isolamento entre sessões e contexto fora do HTTP. Corrigir e repetir converge antes de integrar e liberar IMP-003.
