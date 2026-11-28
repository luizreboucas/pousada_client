# Tasks — IMP-007: Catálogo operacional

Input: spec/plan/research/data-model/contracts. Raiz executável acima de SDD/. Testes explicitamente requeridos pela spec. Contratos de cada frente são checkpoint obrigatório antes de consumidores.

## Phase 1: Setup

- [x] T001 Conferir006 publicado, pesquisar fontes e gerar artefatos em SDD/specs/007-operational-catalog/.
- [x] T002 Conceder manage_catalog a owner/manager e expor PermissionResponse em src/pousada/modules/tenancy/domain/permissions.py,presentation/dto/team.py,presentation/router.py.

## Phase 2: Foundational

- [x] T003 Criar AmenityFact/Availability puros em src/pousada/shared/domain/amenity.py e ResourceType/Resource/Service/enums/ports em src/pousada/modules/catalog/domain/{catalog,errors}.py,domain/ports/catalog.py; publicar checkpoint exato de contracts/core.md.
- [x] T004 Criar core models/mappers/repo e migration0009 em src/pousada/modules/catalog/infrastructure/persistence/{models,mappers,catalog}.py e migrations/versions/0009_catalog_core.py, com FKs compostas tenant/property e capacidade/versão positivas.
- [x] T005 Criar erros de aplicação comuns e DTOs Input/CatalogPage/VersionInput em src/pousada/modules/catalog/application/errors.py e presentation/dto/common.py; publicar checkpoint para D/E.

## Phase 3: US1 — Perfil e ofertas

- [x] T006 [P] [US1] Escrever testes de perfil/versão/isoloamento em tests/unit/test_property_profile.py,tests/api/test_property_profile.py,tests/integration/test_property_profile.py.
- [x] T007 [US1] Criar PropertyProfile puro/port/model/repo em src/pousada/modules/tenancy/domain/property_profile.py,domain/ports/property_profile.py,infrastructure/persistence/property_profile{,_models}.py e migrations/versions/0012_property_profiles.py, com versão0 sem row e persistida>=1/autoria obrigatória.
- [x] T008 [US1] Implementar PropertyProfiles/DTO/rotas nativas em src/pousada/modules/tenancy/application/use_cases/property_profile.py,presentation/dto/property_profile.py,presentation/profile_router.py; nome/fuso atualizados na mesma transação, slug/identidade preservados.
- [x] T009 [US1] Criar CRUD versionado de categorias/recursos/serviços e DTOs compartilhados em src/pousada/modules/catalog/application/use_cases/catalog.py,presentation/dto/catalog.py,presentation/router.py; archive preserva referências.
- [x] T010 [US1] Provar escopo tenant/pousada, estados disponíveis/futuros/indisponíveis/arquivados e mesma versão concorrente em tests/unit/test_catalog.py,tests/api/test_catalog.py,tests/integration/test_catalog.py.

## Phase 4: US2 — Inventário e serviços

- [x] T011 [US2] Provar exclusive capacity=1 e guest_capacity separado de shared estoqueN em tests/unit/test_catalog_domain.py e tests/integration/test_catalog_persistence.py; expor get_resource(...,lock=True) real em domain/ports/catalog.py.
- [x] T012 [US2] Provar duas sessões aguardando o mesmo row lock em tests/integration/test_catalog_persistence.py e recusar mudança de capacidade/modo/base no use case existente em application/use_cases/catalog.py.
- [x] T013 [US2] Validar pool de serviço shared na mesma pousada e flags requires_human/requires_schedule/requires_advance_payment informativas em application/use_cases/catalog.py e testes core; não criar cobrança/alocação.

## Phase 5: US3 — Preços e políticas

- [x] T014 [P] [US3] Congelar RateRule/CatalogPolicy/PriceLookup/enums e ports em src/pousada/modules/catalog/domain/pricing.py,domain/ports/pricing.py; checkpoint para PublicationStatus consumido por E.
- [x] T015 [US3] Criar persistência/tabelas de preços/políticas em infrastructure/persistence/pricing{,_models}.py e migrations/versions/0010_catalog_pricing.py, com preço inteiro0..2^63-1,alvo exato e limites de vigência.
- [x] T016 [US3] Implementar CatalogPricing/ReadCatalogPrices/DTO/rotas em application/use_cases/pricing.py,presentation/dto/pricing.py,presentation/pricing_router.py; publicar preço por data/unidade/moeda ou estado explícito sem motor sazonal.
- [x] T017 [US3] Provar orçamento/ausência/ambiguidade, períodos[from,until),sobreposição publicada concorrente e políticas textuais sem efeitos em tests/unit/test_catalog_pricing.py,tests/api/test_catalog_pricing.py,tests/integration/test_catalog_pricing.py.

## Phase 6: US4 — Materiais comerciais

- [x] T018 [P] [US4] Criar CommercialMedia/ports/PublicationStatus reusado em src/pousada/modules/catalog/domain/media.py,domain/ports/media.py, com no máximo1alvo específico e is_illustrative obrigatório.
- [x] T019 [US4] Criar repo/model/migration0011 em infrastructure/persistence/media{,_models}.py e migrations/versions/0011_commercial_media.py, FKs compostas de arquivo/escopo/target e publicação vigente.
- [x] T020 [US4] Implementar CatalogMedia/ReadPublishedMedia/DTO/rotas e paginação{items,next_offset} em application/use_cases/media.py,presentation/dto/media.py,presentation/media_router.py; reusar FileRepository/FileStorage, verificar checksum/estado atual e preservar bytes ao arquivar.
- [x] T021 [US4] Provar draft/vencido/arquivo alheio/escopo errado/indisponível, leitura autorizada e páginas esparsas em tests/unit/test_catalog_media.py,tests/api/test_catalog_media.py,tests/integration/test_catalog_media.py.

## Phase 7: Integration and polish

- [x] T022 Compor casos/providers/ports em src/pousada/composition/catalog.py, registrar rotas/modelos/fixtures e tabelas esperadas em src/pousada/main.py,migrations/env.py,tests/conftest.py,tests/integration/conftest.py,tests/integration/test_migrations.py.
- [x] T023 Executar Ruff/formato/mypy e suíte PostgreSQL real completa, roundtrip0009–0012 e metadata, registrar SDD/specs/007-operational-catalog/verification.md.
- [x] T024 Executar converge, corrigir lacunas e atualizar docs/{DESIGN,schemas,DECISIONS,roadmap,IMPLEMENTATION_LOOP}.md e README.md, mantendo DP-009/011 e gate humano intactos.
- [x] T025 Commitar/publicar incremento integrado; liberar dependências de IMP-011/013 em docs/roadmap.md somente após integração.

## Dependencies and parallel execution

A:T003/T004/T011–012; primeiro AmenityFact/domain/ports checkpoint, depois persistência. B:T005/T009–010/T013; publica erros/DTO comuns antes de D/E. C:T006–008 depende só AmenityFact. D:T014–017 depende core e comuns; publica PublicationStatus antes de E. E:T018–021 depende core, comuns e PublicationStatus. Parent:T002/T022–025; coordena cadeia9→10→11→12 e PostgreSQL. Contratos/documentação são legíveis e não podem mudar silenciosamente durante consumidores.

US1 é MVP interno; pacote só conclui com US1–US4 verificados. Código paralelo, um dono por arquivo; sem testes PostgreSQL concorrentes. Nenhuma reserva/cobrança/IA ou dado comercial real presumido.

## Phase 8: Convergence

- [x] T026 Revalidar concessão de acesso piloto no port público ReadCatalogPrices, retornando unavailable após revogação, e provar leitura prévia seguida de revogação em tests/unit/test_catalog_pricing.py, por FR-003/SC-001 e Constitution IV (partial, HIGH).
