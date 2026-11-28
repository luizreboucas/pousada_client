# IMP-001 implementation verification

Executado na raiz da worktree `implementation/imp-001`, com Python 3.12.14 e uv 0.12.23.

| Comando | Resultado |
| --- | --- |
| `uv lock` | Resolvidos 31 pacotes e atualizado `uv.lock`. |
| `uv sync --frozen` | Instalação concluída a partir do lockfile. |
| `uv run ruff check .` | Passou. |
| `uv run ruff format --check .` | Passou; 29 arquivos formatados. |
| `uv run mypy src tests` | Passou; 15 arquivos verificados. |
| `uv run pytest` | Passou; 8 testes de comportamento. |
| `uv run uvicorn pousada.main:create_app --factory --host 127.0.0.1 --port 8000` e `curl -fsS -D - http://127.0.0.1:8000/health` | Servidor iniciou e encerrou o lifespan; endpoint respondeu `200` com `{"status":"ok"}` e `X-Request-ID`. |

O pytest reporta um aviso de depreciação emitido pelo Starlette instalado: `starlette.testclient` recomenda `httpx2` no lugar de `httpx`. O `TestClient` segue sendo usado conforme o plano da feature; os testes passaram.

Na revisão corretiva, mensagens HTTP foram traduzidas para pt-BR e preservaram os códigos estáveis. Os testes também cobrem carregamento por `POUSADA_` e rejeição segura de nome de aplicação vazio ou composto por espaços. `ruff check`, `ruff format --check`, `mypy src tests` e `pytest` foram executados novamente; os quatro passaram.
