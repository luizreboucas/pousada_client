> **Nota de vigência (2026-10-28):** esta feature documenta a implementação e evidências históricas sob cookies/sessões. O contrato atual é JWT Bearer stateless, definido pelas decisões BASE-032–036 em [DECISIONS.md](../../../docs/DECISIONS.md) e resumido em [README.md](../../../README.md). Migration 0004 remove sessões e adiciona `auth_version`; não interprete os testes/evidências históricos desta feature como validação do contrato atual.

# Contratos HTTP — IMP-004

Prefixo /api/v1. Rotas propostas:

- POST /auth/activation/request {email}: 202 genérico, só identidades já provisionadas; não cadastra empresa.
- POST /auth/activation/confirm {token,password}: confirma contato e credencial uma vez; não retorna token.
- POST /auth/login {email,password}: usuário público, cookies de sessão/CSRF; falha genérica 401.
- GET /auth/me: perfil da sessão válida, sem hashes/tokens.
- POST /auth/logout: exige sessão/CSRF/Origin; revoga e remove cookies.
- POST /auth/recovery/request {email}: 202 genérico.
- POST /auth/recovery/confirm {token,password}: consome token e revoga sessões.
- GET /tenants: somente vínculos ativos do usuário da sessão.
- GET /tenants/{tenant_id}/context com property_id opcional: contexto/permissões autorizados.
- GET /tenants/{tenant_id}/properties: pousadas do tenant autorizado.
- GET /tenants/{tenant_id}/members: owner/manager; sem dados de outro tenant.
- POST /tenants/{tenant_id}/invitations {email,role}: owner, role não-owner.
- GET /tenants/{tenant_id}/invitations: owner, estado dos convites sem token/hash.
- DELETE /tenants/{tenant_id}/invitations/{invitation_id}: owner, revoga convite pendente e audita na mesma transação.
- POST /invitations/accept {token,name?,password?}: novo usuário prova contato pelo link e define credencial; usuário existente precisa de sessão do destinatário verificado, sem mudar sua senha.
- PATCH /tenants/{tenant_id}/members/{membership_id} {role?,status?}: owner; não desativar/demover owner por esta rota.
- POST /tenants/{tenant_id}/owner-transfer {membership_id}: somente owner atual, destino elegível.

Corpos são DTOs compartilhados com os casos de uso. Não aceitar user_id/tenant_id do body como autorização. Todas as mutações verificam Origin; as que usam sessão também X-CSRF-Token. Token em body somente nos endpoints de confirmação/aceite; nunca ecoado em resposta. Erros usam envelope seguro IMP-001 e mensagens pt-BR.

Retornos de sucesso usam JSONResponse nativo, com DTOs públicos para os dados/OpenAPI; operações 204 retornam Response sem corpo. Nenhum envelope genérico de sucesso é acrescentado. Handlers técnicos e health/readiness pertencem a shared/presentation. Erros de domínio e de aplicação são definidos nas camadas correspondentes dos módulos e traduzidos somente na borda HTTP.

Origin deve estar na lista explícita configurada, incluindo a própria origem quando usada; Host e headers de proxy não concedem confiança. Cookie de sessão é HttpOnly; cookie CSRF é acessível ao frontend. Secure obrigatório em production, ambos SameSite=Lax, Path=/, sem Domain. Cookies/TTL e endpoints definitivos devem estar documentados no README/verification do incremento.
