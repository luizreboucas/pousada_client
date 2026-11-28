# Data Model — IMP-003

Todas as tabelas têm id UUID, created_at e updated_at UTC. Domínio é separado dos ORM; os objetos de domínio usam dataclasses/tipos puros, sem classes base genéricas.

- tenants: name não vazio, slug global único, status onboarding/active/suspended/closed, pilot_access_enabled padrão false, pilot_access_granted_at e pilot_access_granted_by opcionais e coerentes com concessão. Seed cria active com concessão explícita. Permitir leitura da condição; somente CLI administrativa concede neste incremento.
- users (global): name não vazio, e-mail normalizado único, status active/disabled, email_verified_at nullable, auth_subject nullable e único quando informado. Nenhuma senha/credencial agora.
- memberships: tenant_id FK, user_id FK global, role owner/manager/attendant/finance, status active/disabled. UQ (tenant_id,id), UQ (tenant_id,user_id), índice parcial garantindo no máximo um owner ativo. O seed garante ao menos um na criação e não altera owner existente.
- properties: tenant_id FK, name não vazio, slug único no tenant, timezone IANA válido e status active/inactive. UQ (tenant_id,id) e (tenant_id,slug). Não limitar a uma unidade por tenant.

Chaves scoped são publicadas como pares tenant/id para as relações futuras. Onde houver vínculo entre dois objetos scoped, usar FK composta ou validação transacional explícita; nenhum vínculo cruzado é aceito na resolução de contexto. Tabelas de plano/trial/assinatura não são antecipadas.

Command Pydantic: nome/slug da empresa, nome/e-mail do proprietário e tuple não vazia de property inputs (slug, nome, timezone). Normalização/formatos na borda; invariantes no domínio. Autoria vem do argumento administrativo da CLI, não de afirmação do LLM.
