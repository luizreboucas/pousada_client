> **Nota de vigência (2026-10-28):** esta feature documenta a implementação e evidências históricas sob cookies/sessões. O contrato atual é JWT Bearer stateless, definido pelas decisões BASE-032–036 em [DECISIONS.md](../../../docs/DECISIONS.md) e resumido em [README.md](../../../README.md). Migration 0004 remove sessões e adiciona `auth_version`; não interprete os testes/evidências históricos desta feature como validação do contrato atual.

# Tasks: IMP-004 — Acesso autenticado, equipe e autorização

**Input**: artefatos desta feature, RF-002..006 e IMP-003 integrado.
**Root**: todos os caminhos de código são relativos à raiz do backend, pai de SDD/.
**Tests**: explicitamente requeridos, incluindo fluxos adversariais em PostgreSQL real.

## Phase 1: Setup

- [X] T001 Acrescentar argon2-cffi e configuração necessária a pyproject.toml/uv.lock; atualizar .env.example e .gitignore para captura privada de e-mails DEV, sem segredos versionados.
- [X] T002 Adicionar Settings de sessão/tokens/entrega/origens em shared/infrastructure/settings.py: TTL sessão 12h, ativação 24h, recuperação 1h, convite 48h, defaults positivos, produção recusa sender DEV/inseguro e cookies Secure.

## Phase 2: Foundational

- [X] T003 Criar tipos puros e Protocols explícitos de credencial/sessão/token, relógio, hasher, entrega e auditoria em identity/domain/ e shared/domain/ports/, sem Pydantic/ORM/HTTP.
- [X] T004 Implementar tokens seguros/hash, Clock, Argon2id em thread e adapters FileEmailSender privado/SMTP TLS em shared/infrastructure/ e identity/infrastructure/, sem token em stdout/log.
- [X] T005 Criar models/mappers/repositories/UoWs tipados e migration 0003_access_team.py para credentials, sessions, action_tokens, invitations e audit_events; registrar metadata e respeitar FKs scoped/nullable global.
- [X] T006 Conectar implementações pelo bootstrap/container.py, preservando factories explícitas e a mesma sessão para operações atômicas entre módulos; impedir imports de infraestrutura cruzada.

## Phase 3: User Story 1 — Ativar e entrar (P1)

- [X] T007 [US1] Escrever testes de ativação, confirmação de contato, Argon2 real, login válido/inválido e conta disabled/unverified em tests/integration/test_access.py e tests/unit/test_access.py.
- [X] T008 [US1] Implementar casos de ativação e login em identity/application/use_cases/, com DTOs compartilhados, tokens hashed one-use, binding local e resposta genérica sem enumeração; não criar signup público.
- [X] T009 [US1] Implementar autenticação de sessão e rotas /api/v1/auth em identity/presentation/router.py e bootstrap/dependencies.py; sessão opaca e resposta pública sem token/hash.
- [X] T010 [US1] Implementar Origin permitido, CORS explícito e CSRF vinculado à sessão, cookies HttpOnly/SameSite/Secure adequados; provar resposta/cookies e recusas em tests/api/test_auth.py.

## Phase 4: User Story 2 — Recuperar e revogar (P2)

- [X] T011 [US2] Testar expiração, finalidade, reuso/revogação de tokens, logout e reset invalidando sessões em tests/integration/test_access.py e tests/api/test_auth.py; usar relógio fake tipado sem esperar horas.
- [X] T012 [US2] Implementar recovery request/confirm, logout e consulta da sessão; proteger consumo sob lock, revalidar após hash e impedir login concorrente com credencial antiga após reset.
- [X] T013 [US2] Testar entrega DEV privada, produção recusando configuração insegura e contrato SMTP com doubles em tests/unit/test_mail.py; falhas não podem anunciar entrega real nem vazar token.

## Phase 5: User Story 3 — Equipe e convites (P2)

- [X] T014 [US3] Criar papéis/permissões e convite no domínio tenancy, DTOs de equipe, ports/repos e TeamUnitOfWork com factories de identity/audit injetadas pelo bootstrap.
- [X] T015 [US3] Escrever testes de convite válido/expirado/repetido, destinatário errado, conta existente sem takeover e aceite por usuário novo em tests/integration/test_team.py.
- [X] T016 [US3] Implementar criar/listar/aceitar convites, revogar anterior no reenvio e criar/reativar vínculo somente no aceite; conta existente exige sessão do mesmo destinatário verificado e não troca senha via convite.
- [X] T017 [US3] Implementar listar/alterar papéis/desativar membros com revalidação dentro do lock do tenant; impedir ações de owner pela rota comum e auditar na mesma transação.
- [X] T018 [US3] Expor rotas de equipe em tenancy/presentation/router.py e comprovar ausência de acesso com role insuficiente, outro tenant ou vínculo revogado em tests/api/test_team_authorization.py.

## Phase 6: User Story 4 — Contexto e titularidade (P3)

- [X] T019 [US4] Implementar listagem das empresas/pousadas e contexto/permissões a partir da sessão autenticada, reutilizando ResolveContext e revalidando o escopo; não confiar em user_id do body.
- [X] T020 [US4] Escrever testes de último owner, alvo disabled/não verificado, transferência concorrente e revogação imediata em tests/integration/test_team.py.
- [X] T021 [US4] Implementar transferência no caso de uso com lock do tenant, revalidação de owner atual/alvo, demover/promover em uma transação e audit atômico; exatamente um owner ativo após commit.

## Phase 7: Polish & verification

- [X] T022 Garantir handlers seguros pt-BR e audit de mutações relevantes; testar ausência de segredo nos erros/logs/payloads e preservar os limites de dependência em tests/architecture/.
- [X] T023 Atualizar README.md com fluxo de ativação/login/recuperação/equipe, Origin/CSRF/cookies, sender local/SMTP e limitações reais; atualizar quickstart se detalhes de execução exigirem.
- [X] T024 Rodar regressão completa com PostgreSQL real, migrations upgrade/downgrade/upgrade, Ruff/format/mypy e smoke local sem envio externo; registrar SDD/specs/004-access-team/verification.md e completar somente tarefas verificadas.

## Dependencies & Execution Order

Setup → contratos/adapters/dados/composição → ativação/login → recuperação → equipe → contexto/titularidade → revisão. Dentro da mesma feature, testes independentes podem ser escritos em paralelo, mas models, migrations, settings e container têm autoria única. Nenhuma rota pública antes das guardas de autenticação/Origin/CSRF correspondentes.

## Implementation Strategy

Luna implementa em uma worktree isolada para evitar colisões; orquestrador faz revisão adversarial e correções. Tokens/cookies nunca são copiados para logs de ferramentas. Doubles de SMTP não comprovam entrega em serviço externo. IMP-005 e outros pacotes continuam fora deste incremento.

## Phase 8: Convergence

- [X] T025 CRITICAL Compartilhar Commands/Queries Pydantic de presentation/dto com os casos de uso, explicitar os fluxos de acesso/equipe e tipar respostas de contexto/pousada, removendo parâmetros paralelos e política duplicada no router, conforme Constitution II e plan: DTOs compartilhados (contradicts).
- [X] T026 Separar TeamUnitOfWork de TenancyUnitOfWork e exigir suas factories de acesso/auditoria por construtor, preservando o contrato mínimo do provisionamento, conforme plan: Atomic composition (partial).
- [X] T027 Configurar public_app_url explícita e validada, independente da ordem CORS; atualizar composição, .env.example, README e testes de configuração, conforme plan: Activation, recovery and delivery / BASE-023 (partial).
- [X] T028 Aplicar elegibilidade de tenant/vínculo/pousada no SQL antes de limit/offset e comprovar páginas completas com registros inelegíveis anteriores, conforme FR-007 e DESIGN §13 (partial).
- [X] T029 Comprovar login concorrente com reset, consumo simultâneo de token/convite e revalidação temporal após espera de lock em PostgreSQL, com regressão de credencial/auditoria e metadata/migrations coerentes, conforme FR-003/005/009/012 e SC-002/004 (partial).
- [X] T030 Completar evidências HTTP de cookies Secure/CSRF vinculado, CORS/correlação, envelopes seguros e ausência de segredos em respostas/logs; atualizar verificação independente, conforme FR-004/010/012 e SC-005/006 (partial).

## Phase 9: Convergence

- [X] T031 Centralizar a resolução/validação de contexto na implementação existente de ResolveContext, reutilizando-a nas consultas autenticadas sem duplicar regras; manter explícita a confirmação de contato exigida no HTTP, conforme T019 e Constitution I/II (partial, HIGH).

## Phase 10: Revisão do responsável — apresentação e erros

- [X] T032 Mover HTTP técnico para shared/presentation e remover o pacote presentation da raiz e os DTOs técnicos HealthResponse/ErrorResponse, conforme revisão do responsável em 27/10.
- [X] T033 Usar JSONResponse/Response nativos nos retornos de sucesso, preservando DTOs de negócio, OpenAPI, cookies e contrato HTTP, conforme clarificação do responsável.
- [X] T034 Separar DomainError/UseCaseError e erros concretos nos módulos/camadas adequados; manter tradução HTTP na apresentação e mensagens públicas seguras.
- [X] T035 Atualizar fontes oficiais/AGENTS e executar Ruff/format/mypy e regressão PostgreSQL; 80 testes passaram, incluindo as verificações das novas categorias e da localização da apresentação.
