# Verificação — raiz acima deSDD/
1. Criar agregados válidos/invalidar regra de negócio sem FastAPI.
2. Reconstituir estado fechado/inativo/excluído com IDs/datas/opcionais conhecidos.
3. Conferir mappers chamando reconstitute e casos de uso chamando create.
4. uv run ruff check src tests; uv run ruff format --check src tests; uv run mypy src tests.
5. POUSADA_TEST_DATABASE_URL apontando banco dedicado _test em55432 + uv run pytest -q.
Nenhuma chamada externa. Sem migrations novas; contratos públicos/regressões devem permanecer.
