> **Nota de vigência (2026-10-28):** este artefato registra o desenho e a evidência históricos de IMP-002. O contrato Unit of Work foi substituído pelas decisões BASE-029–031 em [DECISIONS.md](../../../docs/DECISIONS.md): transação na dependência HTTP ou `sessions.begin()` por operação CLI/worker, sem Unit of Work/Container. Consulte também [DESIGN.md](../../../docs/DESIGN.md) para a arquitetura atual.

# Quickstart — IMP-002

Na raiz do backend, depois de instalar dependências:

```sh
uv sync --frozen
docker compose up -d postgres
POUSADA_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada uv run alembic upgrade head
POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test uv run pytest
uv run ruff check .
uv run ruff format --check .
uv run mypy src tests
```

Compose cria base local e uma base de teste separada. No ambiente de revisão, o container administrado pelo orquestrador usa a porta 55432. Verificar upgrade/downgrade em banco de teste; jamais apontar testes destrutivos para produção. Sem URL de operação, /health funciona e /ready informa unavailable. Com banco acessível, readiness deve retornar ok. Testes de integração só podem ser considerados verificados quando rodarem no PostgreSQL real sem skip.
