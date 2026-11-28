> **Nota de vigência (2026-10-28):** esta feature documenta a implementação e evidências históricas sob cookies/sessões. O contrato atual é JWT Bearer stateless, definido pelas decisões BASE-032–036 em [DECISIONS.md](../../../docs/DECISIONS.md) e resumido em [README.md](../../../README.md). Migration 0004 remove sessões e adiciona `auth_version`; não interprete os testes/evidências históricos desta feature como validação do contrato atual.

# Data Model — IMP-004

Reutilizar users, tenants, properties e memberships da 0002; não criar identidades duplicadas. Campos temporais são timezone-aware UTC.

- credentials: user_id PK/FK users, password_hash Argon2id, updated_at.
- sessions: id UUID, user_id FK, token_hash único, csrf_hash, created_at/expires_at, revoked_at nullable. Nenhum token raw no banco. Prazo absoluto padrão 12h.
- action_tokens: id, user_id FK, purpose activation/recovery, token_hash único, created_at/expires_at, consumed_at/revoked_at nullable. Finalidade e expiração verificadas no consumo protegido.
- invitations: tenant_id, email normalizado, role permitido não-owner, token_hash único, invited_by_membership_id scoped por FK composta, expires_at, accepted_at/revoked_at, accepted_by_user_id opcional. UQ (tenant_id,id); novos vínculos somente após aceite.
- audit_events: id, tenant_id nullable para identidade global, actor_user_id e actor_membership_id opcionais/coerentes, entity_type/entity_id, action, occurred_at e detalhes sanitizados. Não armazenar segredos. Port de append sem mutação histórica.

Permissões são catálogo fixo no domínio, calculadas pelo papel atual. Nenhuma tabela nova de ACL por unidade. Domain classes e ports não importam Pydantic/SQLAlchemy/HTTP. DTOs de entrada validam formato, extra-forbid e limites; DTO privado de login pode conter SecretStr para setar cookie, mas response_model público não expõe esses campos.

Repositórios podem fazer leitura com lock quando o caso de uso pedir, especialmente usuário/token/tenant. Expor essa intenção por métodos puros do port, não por Session ou enum de SQLAlchemy.
