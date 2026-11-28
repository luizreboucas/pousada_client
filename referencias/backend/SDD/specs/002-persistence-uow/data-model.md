> **Nota de vigência (2026-10-28):** este artefato registra o desenho e a evidência históricos de IMP-002. O contrato Unit of Work foi substituído pelas decisões BASE-029–031 em [DECISIONS.md](../../../docs/DECISIONS.md): transação na dependência HTTP ou `sessions.begin()` por operação CLI/worker, sem Unit of Work/Container. Consulte também [DESIGN.md](../../../docs/DESIGN.md) para a arquitetura atual.

# Data Model — IMP-002

Sem tabelas de negócio. Alembic mantém sua tabela de versionamento.

- Database: AsyncEngine e async_sessionmaker, concretos e internos à infraestrutura.
- UnitOfWork: contrato puro de início/saída/commit; estado ativo/confirmado/encerrado é interno ao adapter.
- Settings.database_url: segredo opcional, somente PostgreSQL+asyncpg configurado é aceito; entrada inválida não é ecoada.
- Readiness: status ok ou unavailable, sem detalhes de conexão.

Tabelas de prova dos testes são criadas/limpas somente na base de teste. O histórico de produção não depende delas.
