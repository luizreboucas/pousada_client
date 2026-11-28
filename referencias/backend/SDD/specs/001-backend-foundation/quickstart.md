# Quickstart — IMP-001

A partir da raiz da aplicação (pai de SDD/), com Python 3.12 e uv:

```sh
uv sync --frozen
uv run ruff check .
uv run ruff format --check .
uv run mypy src tests
uv run pytest
uv run uvicorn pousada.main:create_app --factory --host 127.0.0.1 --port 8000
```

Em outro terminal: curl -f http://127.0.0.1:8000/health deve retornar status ok. Encerrar o processo deve concluir o lifespan. Variáveis de ambiente e erro de configuração seguem .env.example e README da implementação. Não há banco ou segredo obrigatório neste incremento.
