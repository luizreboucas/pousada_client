> **Nota de vigência (2026-10-28):** este artefato registra o desenho e a evidência históricos de IMP-002. O contrato Unit of Work foi substituído pelas decisões BASE-029–031 em [DECISIONS.md](../../../docs/DECISIONS.md): transação na dependência HTTP ou `sessions.begin()` por operação CLI/worker, sem Unit of Work/Container. Consulte também [DESIGN.md](../../../docs/DESIGN.md) para a arquitetura atual.

# Research — IMP-002

- Decision: SQLAlchemy async + asyncpg e PostgreSQL 17. Rationale: suporte nativo ao modelo assíncrono e banco real disponível; API de driver permanece na infraestrutura. Alternatives: psycopg async é válida, mas acrescentaria uma segunda convenção de driver.
- Decision: engine/session factory por processo, UnitOfWork/factory com Protocol puro e commit manual. Rationale: contrato explícito sem DI framework, sessão por operação e suporte futuro a CLI/worker.
- Decision: DB URL opcional para liveness; readiness 503 quando não configurado. Rationale: mantém contrato IMP-001 e distingue disponibilidade real.
- Decision: baseline Alembic sem tabelas de negócio, testes de prova em fixture isolado. Rationale: provar migrations sem antecipar tenancy.
- Decision: testes exigem banco nomeado _test e URL própria; CI usa serviço real. Rationale: proteger dados de desenvolvimento/produção e comprovar aceite.

Decisões delegadas pelo usuário; registrar no docs/DECISIONS.md. Sem clarificação bloqueante.
