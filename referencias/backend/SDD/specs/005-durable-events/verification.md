# Verificação — IMP-005

Revisão do orquestrador em 28/10/2026 UTC; raiz executável do repositório. PostgreSQL 17.11 real, base sintética dedicada pousada_test em loopback55432. A implementação Luna/max foi integrada, revisada e corrigida; nenhuma credencial ou mensagem externa real foi usada.

| Verificação | Resultado |
| --- | --- |
| uv run ruff check . | Passou. |
| uv run ruff format --check . | Passou, 143 arquivos. |
| uv run mypy src tests | Passou, 121 arquivos. |
| POUSADA_TEST_DATABASE_URL configurada + uv run pytest -q --tb=short | **115 passaram, zero skips**, 12,06s. |
| Alembic roundtrip e metadata em subprocesso | Passou na suíte; inclui migration0005 e as três novas tabelas. |
| python -m pousada.worker --once / --status | Processos reais encerraram0; JSON sanitizado, sem payload. |
| Worker contínuo + SIGTERM | Processo real encerrou0 e liberou engine. |

Cobertura relevante: atomicidade de outbox/dados/auditoria, dois consumidores SKIP LOCKED, lease/token de tentativa nova, conclusão e renovação recusadas após expiração enquanto aguardam lock, último crash/erro visível, retry/backoff e SMTP incerto sem replay, dedup por tenant incluindo NULL global, inbox em quarentena, hash/roundtrip numérico JSONB, uso idempotente no settle válido, envelope privado Fernet/keyring/binding, email sem BackgroundTasks, reinício e supressão de links revogados, logs sanitizados e contexto de tenant atual.

Convergência inicial anexou T029/T030 e revisão acrescentou T031: normalização numérica do hash, dado de teste com domínio de email aceito e constraint ORM de membership que indevidamente excluía owner (a migration já permitia). As três correções foram implementadas. A prova por metadata cria tabelas reais em schema isolado, porque Alembic check não compara todas as CHECK constraints.

Convergência final: 13 requisitos FR, 5 critérios SC e 14 cenários de aceite revisados; escolhas de plano e seis princípios da constitution conferidos. Nenhuma lacuna buildável restante para o recorte. Tasks ficam inalteradas nesta passagem final de converge; não há fase vazia nova.

Limites: SMTP verificado com doubles, não como envio externo. Eventos de provedores/canais ainda não têm adapter público; chegam nos pacotes próprios. SMTP não oferece exactly-once: uncertain exige revisão/uma nova solicitação consciente. O aviso de depreciação Starlette/httpx continua visível. Testes e smoke foram locais; não se declara resultado de CI remoto.
