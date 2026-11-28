# Research — IMP-001

- Decision: Python 3.12.x, uv + lock, Ruff e mypy strict. Rationale: runtime disponível e recomendação do DESIGN. Alternatives: Poetry/pip-tools e Python mais recente acrescentariam variação sem benefício imediato. Registrar no DECISIONS.
- Decision: app factory e lifespan, settings validados e container simples. Rationale: testabilidade e recursos por processo. Alternative: singletons globais dificultam testes e ciclo de vida.
- Decision: GET /health sem dependência externa; esquema seguro de erros/correlação. Rationale: distingue processo vivo de readiness de banco que virá no IMP-002.
- Decision: adiar SQLAlchemy, Alembic e bibliotecas de IA para os incrementos consumidores. Rationale: instalar somente dependências usadas.
- Decision: sem decisões comerciais ou de autenticação. Rationale: fora do escopo e não necessárias à fundação.

Pesquisa local por agente Luna e revisão do orquestrador com DESIGN, constitution e roadmap. Nenhuma clarificação bloqueante.
