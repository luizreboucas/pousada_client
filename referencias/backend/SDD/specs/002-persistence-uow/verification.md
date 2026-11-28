> **Nota de vigência (2026-10-28):** este artefato registra o desenho e a evidência históricos de IMP-002. O contrato Unit of Work foi substituído pelas decisões BASE-029–031 em [DECISIONS.md](../../../docs/DECISIONS.md): transação na dependência HTTP ou `sessions.begin()` por operação CLI/worker, sem Unit of Work/Container. Consulte também [DESIGN.md](../../../docs/DESIGN.md) para a arquitetura atual.

# Verificação — IMP-002

Execução em 2026-10-27 na worktree `implementation/imp-002`. Os testes de integração usaram exclusivamente a base PostgreSQL real `pousada_test` em `127.0.0.1:55432` (`POUSADA_TEST_DATABASE_URL` termina em `_test`). Nenhuma migration cria tabelas de negócio.

| Verificação | Resultado |
| --- | --- |
| `uv sync --frozen` | passou |
| `uv run ruff check .` | passou |
| `uv run ruff format --check .` | passou: 43 arquivos formatados |
| `uv run mypy src tests` | passou: 27 arquivos sem erros |
| `POUSADA_TEST_DATABASE_URL=... uv run pytest -q` | passou: 22 testes, sem skips |
| Alembic `upgrade head` | passou no PostgreSQL real |
| Alembic `downgrade base` | passou no PostgreSQL real |
| Alembic `upgrade head` após downgrade | passou no PostgreSQL real |

Os testes cobrem commit visível em outra sessão, INSERT com `flush` seguido de rollback por exceção e por saída sem commit, invisibilidade de escrita pendente em uma segunda sessão, falha real de commit por violação de chave primária com rollback/recuperação, indisponibilidade da sessão após commit, uso inválido da unidade, baseline sem tabelas de negócio, carregamento de configuração validada nas migrations e falha segura sem URL, prontidão disponível/indisponível com resposta exata, timeout de readiness medido em check lento e inferior a cinco segundos, liveness sem banco, configuração segura e limites de importação do domínio.

O pytest informa um `StarletteDeprecationWarning` do `TestClient` sobre a integração atual com httpx; os testes passam e o aviso não altera o resultado funcional. A CI usa PostgreSQL 17 como serviço e aplica migration com a URL de teste.

## Revisão independente do orquestrador

Executado novamente na raiz integrada: uv sync --frozen, Ruff check/format, mypy src tests e pytest com POUSADA_TEST_DATABASE_URL real. Resultado: 22 testes passaram sem skips. Assinaturas de contexto foram refinadas para Self e tipos explícitos de exceção/traceback; mypy continuou passando. Converge avaliou 7 FR, 4 SC, 3 histórias e 6 princípios: nenhuma tarefa remanescente.
