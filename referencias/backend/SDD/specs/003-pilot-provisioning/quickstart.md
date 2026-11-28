# Quickstart — IMP-003

Na raiz, com banco PostgreSQL configurado em POUSADA_DATABASE_URL:

```sh
uv sync --frozen
uv run alembic upgrade head
uv run python scripts/seed_pilot.py --config /caminho/pilot.json --actor operador-local
```

JSON de exemplo (dados fictícios):

```json
{"tenant_name":"Pousada Exemplo","tenant_slug":"pousada-exemplo","owner_name":"Responsável Exemplo","owner_email":"owner@example.com","properties":[{"name":"Unidade Praia","slug":"praia","timezone":"America/Fortaleza"},{"name":"Unidade Serra","slug":"serra","timezone":"America/Fortaleza"}]}
```

Repetir deve preservar IDs e contagens. Alterar o proprietário no mesmo slug deve produzir conflito sem modificar a empresa. Testes usam POUSADA_TEST_DATABASE_URL dedicado, terminado em _test, e verificam concorrência/rollback/escopo. Rodar Ruff, mypy src tests e pytest completo com banco real. Não há login ou autorização web implantados neste pacote.
