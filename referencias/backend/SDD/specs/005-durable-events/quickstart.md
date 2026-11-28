# Verificar IMP-005

Raiz executável: repositório, não SDD/. Configure .env com PostgreSQL e chaves JWT/email próprias; use .env.example como referência sem publicar chaves.

1. `uv sync --frozen`; `uv run alembic upgrade head`.
2. `uv run ruff check .`; `uv run ruff format --check .`; `uv run mypy src tests`.
3. Com POUSADA_TEST_DATABASE_URL em base dedicada terminada em _test, executar `uv run pytest`. A suíte prova rollback, disputa, leases vencidos, idempotência e metadados/migration reais.
4. Solicitar ativação/convite pelos endpoints existentes: resposta genérica202, nenhuma mensagem antes do worker. Executar `uv run python -m pousada.worker --once`; arquivo privado somente em development; validar dedup numa nova execução.
5. `uv run python -m pousada.worker --status` mostra backlog e falhas sem conteúdo privado. Simular lease antigo e queda via testes; o dono antigo não conclui a nova tentativa.
6. Produção exige SMTP real configurado; nenhum envio externo faz parte da validação local. Resultados incertos são visíveis para revisão e não recebem retry cego.
