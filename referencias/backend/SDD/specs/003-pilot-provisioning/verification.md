# Verification — IMP-003

Verificações executadas em 2026-10-27 na worktree `implementation/imp-003`, usando o PostgreSQL dedicado `pousada_test`.

- `uv run ruff format src tests migrations scripts` — concluído.
- `uv run ruff check src tests migrations scripts` — passou.
- `uv run mypy src tests` — passou, 51 arquivos verificados.
- `uv lock --check` — lockfile consistente com as dependências.
- `POUSADA_TEST_DATABASE_URL=<URL dedicada> uv run pytest` — 37 testes passaram. Fixtures aplicam Alembic em `head` para o banco real; a suíte inclui as regressões HTTP/health de IMP-001, transações de IMP-002, concorrência, rollback após flush, persistência de alterações, recusa de reparenting, constraints, escopo, suspensão/revogação e contexts.
- `test_baseline_upgrade_and_downgrade` aplicou a cadeia desde `base` até `head`, reverteu para `base` e reaplicou `head`; as quatro tabelas de negócio e `alembic_version` foram verificadas. A revogação mantém data e autoria da concessão histórica.
- O CLI `scripts/seed_pilot.py` foi executado duas vezes contra o PostgreSQL dedicado com `docs/examples/pilot.json`. As duas respostas JSON tiveram os mesmos IDs de tenant, usuário, vínculo e propriedades; os dados sintéticos foram removidos após o smoke.

A suíte reporta um aviso preexistente de depreciação do Starlette sobre `httpx` no `TestClient`; não houve falhas. O resolvedor de contexto valida vínculos e estados para um chamador interno confiável, mas não autentica IDs recebidos de HTTP; autenticação permanece no IMP-004.

## Revisão independente e convergência

O orquestrador executou Ruff check/format, mypy e toda a suíte em PostgreSQL: 37 passaram sem skips. Corrigiu uma política de proprietário indevidamente no repository para permitir a transferência atômica pelo futuro caso de uso e comprovou esse caminho de persistência. Verificou erro seguro de entrada não UTF-8 no CLI. T018/T019 foram fechadas após os checks; nenhum achado remanescente de spec/plan/tasks.
