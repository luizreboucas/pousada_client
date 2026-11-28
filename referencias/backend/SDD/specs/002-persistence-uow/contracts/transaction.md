> **Nota de vigência (2026-10-28):** este artefato registra o desenho e a evidência históricos de IMP-002. O contrato Unit of Work foi substituído pelas decisões BASE-029–031 em [DECISIONS.md](../../../docs/DECISIONS.md): transação na dependência HTTP ou `sessions.begin()` por operação CLI/worker, sem Unit of Work/Container. Consulte também [DESIGN.md](../../../docs/DESIGN.md) para a arquitetura atual.

# Contracts — IMP-002

UnitOfWork (Protocol puro): __aenter__, __aexit__ e async commit. UnitOfWorkFactory cria unidade nova. Não expor Session, engine, Pydantic ou Request nessas assinaturas. Adapter declara a implementação explicitamente.

GET /ready: 200 {"status":"ok"} se o banco responde; 503 {"status":"unavailable"} quando ausente/indisponível, em até cinco segundos no teste. GET /health permanece independente.

POUSADA_DATABASE_URL: configuração de operação. POUSADA_TEST_DATABASE_URL: somente testes e base terminada em _test. Credenciais reais não são versionadas nem impressas.
