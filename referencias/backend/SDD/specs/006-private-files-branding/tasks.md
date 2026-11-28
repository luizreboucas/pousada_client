# Tasks — IMP-006: Arquivos privados e marca

**Input**: spec/plan/research/data-model/contracts. **Raiz**: repositório acima de SDD/. Testes explicitamente requeridos pela spec.

## Phase 1: Setup

- [x] T001 Conferir G0 cdd433f e produzir contratos em SDD/specs/006-private-files-branding/.
- [x] T002 Declarar Pillow/python-multipart, defaults de arquivos e volume privado em pyproject.toml, uv.lock, .env.example e src/pousada/shared/infrastructure/settings.py.

## Phase 2: Foundational

- [x] T003 Criar tipos puros FileRecord/FilePurpose/FileStatus/FileLimits/InspectionResult e ports públicos em src/pousada/modules/knowledge/domain/files.py e domain/ports/.
- [x] T004 Criar tabela files e repositório tenant-scoped com UQ/FK composta de autor em src/pousada/modules/knowledge/infrastructure/persistence/ e migrations/versions/0006_private_files.py.
- [x] T005 Expandir capabilities manage_files/manage_branding e DTO de permissões em src/pousada/modules/tenancy/domain/permissions.py e presentation/dto/team.py.

## Phase 3: US1 — Arquivos privados

- [x] T006 [US1] Escrever testes reais de bytes/assinatura/MIME/limites/symlink em tests/unit/test_file_storage.py e tests/unit/test_file_inspector.py.
- [x] T007 [US1] Implementar adapter privado por UUID com operações async em thread e escrita atômica em src/pousada/modules/knowledge/infrastructure/file_storage.py.
- [x] T008 [US1] Implementar inspeção real raster/assinaturas/documentos/texto e limites25/10/2MiB/40MP configuráveis em src/pousada/modules/knowledge/infrastructure/file_inspector.py.
- [x] T009 [US1] Implementar casos de upload/read/metadata com TenantContext/capabilities/compensação e audit+usage em src/pousada/modules/knowledge/application/use_cases/files.py.
- [x] T010 [US1] Criar DTOs puros/rotas upload201/download/content e metadata sem storage_key em src/pousada/modules/knowledge/presentation/dto/files.py e presentation/router.py.
- [x] T011 [US1] Implementar limite ASGI de bytes antes do parser e resposta413 correlacionada em src/pousada/shared/presentation/body_limit.py e src/pousada/main.py.
- [x] T012 [US1] Provar isolamento/rollback/limites reais da API com PostgreSQL em tests/api/test_private_files.py e tests/integration/test_private_files.py.

## Phase 4: US2 — Marca e prévia

- [x] T013 [P] [US2] Criar domínio de marca/paletas/contraste e testes de combinações inválidas em src/pousada/modules/tenancy/domain/branding.py e tests/unit/test_branding.py.
- [x] T014 [US2] Criar port/repositório e tabela tenant_branding com FK composta para files em src/pousada/modules/tenancy/domain/ports/branding.py, infrastructure/persistence/branding.py e migrations/versions/0007_tenant_branding.py.
- [x] T015 [US2] Implementar preview/save/read, validação de logo pelo port público e auditoria em src/pousada/modules/tenancy/application/use_cases/branding.py.
- [x] T016 [US2] Criar DTOs e rotas nativas de marca com cache privado/ETag por tenant/version em src/pousada/modules/tenancy/presentation/dto/branding.py e presentation/branding_router.py.
- [x] T017 [US2] Provar prévia sem escrita, logo de outro tenant/finalidade e permissão de manager/attendant em tests/api/test_branding.py e tests/integration/test_branding.py.

## Phase 5: US3 — Reset e concorrência

- [x] T018 [US3] Implementar reset/defaults, lock do tenant antes da validação final e versão esperada em src/pousada/modules/tenancy/application/use_cases/branding.py.
- [x] T019 [US3] Reproduzir duas escritas da mesma versão/primeira configuração e reset com PostgreSQL real em tests/integration/test_branding.py.

## Phase 6: US4 — Reconciliação

- [x] T020 [US4] Implementar reconciliação administrativa por lote/carência sem apagar tracked/recentes em src/pousada/modules/knowledge/application/use_cases/reconcile_files.py e src/pousada/files.py.
- [x] T021 [US4] Provar órfão antigo, ready não associado, arquivo recente e falha de banco sem deleção em tests/integration/test_file_reconciliation.py.

## Phase 7: Integration

- [x] T022 Integrar composição e routers/metadados, fixtures e migrations em src/pousada/composition/{knowledge,branding}.py, src/pousada/main.py, migrations/env.py e tests/conftest.py.
- [x] T023 Executar Ruff/mypy e suíte real completa com migrations006/007, registrando SDD/specs/006-private-files-branding/verification.md.
- [x] T024 Executar converge, corrigir lacunas e atualizar docs/{DESIGN,schemas,DECISIONS,roadmap,IMPLEMENTATION_LOOP}.md e README.md.
- [x] T025 Commitar e publicar pacote integrado; liberar IMP-007 no docs/roadmap.md.

## Dependencies and parallel examples

T003 é checkpoint de contratos para duas frentes. A implementa arquivos (T004,T006–010,T012,T020–021) e define FileRepository consumido por B. B implementa marca (T013–019) em arquivos separados; T014 depende do contrato/modelo de files e migration006. Parent owns T002/T005/T011/T022–025, serializa PostgreSQL e integra. Interfaces não são alteradas silenciosamente. US1 dá MVP interno; o pacote só conclui com US1–US4 verificados.
