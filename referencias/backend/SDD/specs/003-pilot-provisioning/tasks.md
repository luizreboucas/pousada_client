# Tasks: IMP-003 — Provisionamento administrativo

**Input**: artefatos desta feature e IMP-002 integrado/revisado.
**Root**: caminhos de aplicação relativos à raiz do repositório, pai de SDD/.
**Tests**: requeridos; usar PostgreSQL real dedicado e dados sintéticos.

## Phase 1: Setup

- [X] T001 Preparar dependência de validação de email se necessária, registro explícito de metadata e fixtures de migrations reais em pyproject.toml, src/pousada/bootstrap/ e tests/integration/conftest.py.

## Phase 2: Foundational

- [X] T002 Criar dataclasses/tipos puros em identity/domain/user.py e tenancy/domain/tenant.py, property.py, membership.py, errors.py: nome/slug não vazios, fuso IANA válido, e-mail normalizado e estados definidos no data-model.
- [X] T003 Definir ports específicos puros de usuário, tenancy repositories, provisioning lock e UoW em src/pousada/modules/*/domain/ports/; definir TenantContext imutável em shared/application/tenant_context.py.
- [X] T004 Criar ORM/mappers separados em identity/infrastructure/persistence/ e tenancy/infrastructure/persistence/, preservando FKs/UQ (tenant_id,id), e-mail global único e no máximo um owner ativo.
- [X] T005 Criar migrations/versions/0002_pilot_tenancy.py com quatro tabelas e constraints do data-model; atualizar tests/integration/test_migrations.py para provar baseline e nova revisão sem exigir que head permaneça vazia.

## Phase 3: User Story 1 — Provisionar (P1)

- [X] T006 [US1] Criar testes de domínio e provisionamento atômico em tests/unit/test_tenancy_domain.py e tests/integration/test_pilot_provisioning.py, incluindo rollback após escrita efetiva e e-mail não verificado.
- [X] T007 [US1] Implementar repositories explícitos e UoW em tenancy/infrastructure/ e identity/infrastructure/; compartilhar sessão sem importar infraestrutura do outro módulo dentro de módulos (injetar a factory de UserRepository pelo bootstrap).
- [X] T008 [US1] Criar DTO Pydantic congelado/extra-forbid em tenancy/presentation/dto/provision_pilot.py e caso de uso tenancy/application/use_cases/provision_pilot.py com concessão/ator/data explícitos, criação de uma ou mais pousadas e commit único.
- [X] T009 [US1] Criar tenancy/presentation/cli.py e scripts/seed_pilot.py com --config e --actor; usar composição do container, URL de Settings e saída JSON sem credenciais; nenhum endpoint público.

## Phase 4: User Story 2 — Repetir sem duplicar (P2)

- [X] T010 [US2] Implementar lock transacional PostgreSQL por tenant slug e owner email com ordem global e SQL parametrizado em tenancy/infrastructure/persistence/provisioning_lock.py, implementando o Protocol.
- [X] T011 [US2] Implementar repetição/ampliação e conflitos no caso de uso e testar seed repetido/concorrente, reutilização de usuário global, outra pousada e owner/dados incompatíveis em tests/integration/test_pilot_provisioning.py.

## Phase 5: User Story 3 — Escopo e acesso (P3)

- [X] T012 [US3] Implementar resolve_context.py para usuário/vínculo ativos, tenant ativo/piloto e property opcional compatível, usando somente os contratos públicos; deixar explícito que isto não autentica IDs recebidos de HTTP.
- [X] T013 [US3] Testar consultas por escopo errado, membership/property de outro tenant, estados suspenso/closed/piloto revogado e garantia de owner nos testes de domínio e integração.
- [X] T014 [US3] Expandir tests/architecture/test_imports.py para todos os domínios e para impedir imports de infraestrutura cruzada entre módulos; permitir apenas application → presentation/dto conforme a constitution.

## Phase 6: Polish & verification

- [X] T015 Configurar session factory com autobegin=False e close_resets_only=False em shared/infrastructure/database.py; confirmar que repository/session não reabre transação após encerramento e que os testes IMP-002 continuam passando.
- [X] T016 Atualizar README.md e criar exemplo sintético de configuração do seed em docs/examples/pilot.json; documentar que login/e-mail verificado permanecem IMP-004.
- [X] T017 Executar Ruff/mypy/testes completos com PostgreSQL, migrations roundtrip e smoke do seed duas vezes; registrar evidência em SDD/specs/003-pilot-provisioning/verification.md e completar somente tarefas verificadas.

## Dependencies & Execution Order

Setup → tipos/ports/modelo/migration → provisionamento atômico → idempotência → escopo → verificação. Testes de histórias antes dos respectivos comportamentos. Locks e constraints complementam a transação. Root bootstrap é o único ponto que conhece implementações de ambos os módulos.

## Implementation Strategy

Luna implementa em worktree isolada; o orquestrador revisa fronteiras, concorrência, preservação de owner, sigilo e ausência de rota aberta. Integrar e verificar este pacote antes do código de autenticação IMP-004.

## Phase 7: Convergence

- [X] T018 Corrigir regra de último owner indevidamente embutida em tenancy/infrastructure/persistence/repositories.py, preservando ali somente integridade/mapping; provar troca atômica por persistência no teste de repository, deixando autorização e preservação do owner no caso de uso IMP-004 (plan: regras e transação fora de infraestrutura; contradicts).
- [X] T019 Tratar arquivo de configuração não UTF-8 como entrada inválida na tenancy/presentation/cli.py, sem traceback; verificar cenário do CLI (FR-006; partial).
