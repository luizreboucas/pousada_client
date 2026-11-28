# Tasks — Ciclo de vida dos agregados
Input:spec/plan/research/data-model/contracts. Implementação na raiz acima deSDD/.

## Phase 1: Setup
- [x] T001 Confirmar010-A publicado e BASE-076 em docs/DECISIONS.md, docs/DESIGN.md e AGENTS.md.
- [x] T002 Resolver templates Spec Kit e gerar artefatos em SDD/specs/010-domain-lifecycle/; verificar checklist9/9.

## Phase 2: US1 — Criação explícita
- [x] T003 [P] [US1] Implementar create/reconstitute nos7 tipos identity/tenancy do plano em src/pousada/modules/{identity,tenancy}/domain/, preservando factories existentes.
- [x] T004 [P] [US1] Implementar create/reconstitute nos7 tipos catalog/knowledge em src/pousada/modules/{catalog,knowledge}/domain/.
- [x] T005 [P] [US1] Implementar create/reconstitute nos10 tipos conversations/channels em src/pousada/modules/{conversations,channels}/domain/.

## Phase 3: US2 — Restauração
- [x] T006 [P] [US2] Migrar mappers to_domain de identity/tenancy em src/pousada/modules/{identity,tenancy}/infrastructure/persistence/ e imports dos testes.
- [x] T007 [P] [US2] Migrar mappers to_domain de catalog/knowledge em src/pousada/modules/{catalog,knowledge}/infrastructure/persistence/ e imports dos testes.
- [x] T008 [P] [US2] Migrar mappers to_domain de conversations/channels em src/pousada/modules/{conversations,channels}/infrastructure/persistence/ e imports dos testes.
- [x] T009 [P] [US2] Provar restauração/invariantes/estados históricos em tests/unit/test_identity_tenancy_lifecycle.py.
- [x] T010 [P] [US2] Provar restauração/invariantes/status deleted e Decimal/vigência em tests/unit/test_catalog_files_lifecycle.py.
- [x] T011 [P] [US2] Provar UUID5/version0/closed/delivery proof e invariantes em tests/unit/test_conversation_channel_lifecycle.py.

## Phase 4: US3 — Camadas
- [x] T012 [P] [US3] Trocar criação direta por create nos casos de uso/CLI de identity/tenancy em src/pousada/modules/{identity,tenancy}/; preservar replace de transição.
- [x] T013 [P] [US3] Trocar criação direta por create nos casos de uso catalog/knowledge em src/pousada/modules/{catalog,knowledge}/.
- [x] T014 [P] [US3] Trocar criação direta por create nos casos de uso conversations/channels em src/pousada/modules/{conversations,channels}/.
- [x] T015 [US3] Conferir24 factories/mappers/consumidores e registrar regra arquitetural útil em tests/architecture/test_lifecycle.py; manter testes de layers existentes.

## Phase 5: Integration
- [x] T016 Integrar/revisar os três worktrees, executar Ruff/formato/mypy e suíte PostgreSQL completa; registrar verification.md.
- [x] T017 Executar converge e atualizar docs/DESIGN.md, docs/DECISIONS.md, docs/IMPLEMENTATION_LOOP.md e AGENTS.md com estado aplicado.
- [x] T018 Commitar/push incremento verificado para main e liberar010-B conforme docs/roadmap.md.

## Dependencies and execution
A:T003/T006/T009/T012; B:T004/T007/T010/T013; C:T005/T008/T011/T014.
Cada frente implementa domínio antes dos seus mappers/casos e publica checkpoint completo próprio.
A/B/C em paralelo, sem editar contratos ou módulos alheios. Parent:T001–002/T015–018.
PostgreSQL exclusivo com o pai. Sem teste externo e sem chamada Twilio/LLM nesta refatoração.
