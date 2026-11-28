---
description: "Task list for IMP-012-A publication and retrieval"
---

# Tasks: IMP-012-A — Publicação e recuperação de conhecimento

**Input**: Design documents from `/specs/012-knowledge-publication/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), and [contracts/](contracts/).

**Organization**: Tasks are grouped by user story so each story can be implemented and verified independently after shared contracts and persistence are ready. Test tasks are included because the specification requires independent tests and PostgreSQL/Chroma acceptance.

## Phase 1: Domain and Port Checkpoint A

**Purpose**: Freeze pure lifecycle/search contracts before SQL models, routes, or worker wiring.

- [X] T001 [P] Add publication lifecycle factory, status, and revision tests in `tests/unit/test_knowledge_publication_domain.py`
- [X] T002 [P] Add published-vector base/publication hash projection tests in `tests/unit/test_knowledge_published_vectors.py`
- [X] T003 [P] Add retrieval filter, cap, and conflict value tests in `tests/unit/test_knowledge_retrieval_domain.py`
- [X] T004 Add `Document.publication_revision`, `DocumentVersion.published_at`, `DocumentPublicationJob`, and cleanup cursor lifecycle values in `src/pousada/modules/knowledge/domain/publication.py` and `src/pousada/modules/knowledge/domain/documents.py`
- [X] T005 Implement publication-only vector inputs, snapshots, manifest hashes, and scope-filter values in `src/pousada/modules/knowledge/domain/published_vectors.py`
- [X] T006 Implement pure search query, authorized context, candidate, source reference, and outcome values in `src/pousada/modules/knowledge/domain/retrieval.py`
- [X] T007 Define explicit publication/cleanup, read-only operation projection, and search `Protocol` ports in `src/pousada/modules/knowledge/domain/ports/publication.py` and `src/pousada/modules/knowledge/domain/ports/search.py`; extend the existing `DocumentRepository` with `save_document(...)` and `VectorIndexRepository` with `get_active(tenant_id, environment)`
- [X] T008 Add main aggregate create/reconstitute checks to `tests/architecture/test_lifecycle.py`

**Checkpoint A**: Freeze and review domain values and port signatures before any SQL, adapter, route, or worker consumer is delegated; confirm no SQLAlchemy/HTTP/SDK imports, no generic batch/job abstraction, explicit constructors, and publication hash explicitly includes the original `metadata_hash`.

---

## Phase 2: Foundational Persistence and Composition

**Purpose**: Provide bounded, tenant-safe durable state shared by the three user stories.

- [X] T009 Add real PostgreSQL upgrade, tenant-FK, and active-index uniqueness tests in `tests/integration/test_knowledge_publication_persistence.py`
- [X] T010 Create the Alembic migration for publication revision, version `published_at`, durable jobs/cursors, and one active index per tenant/environment in `migrations/versions/0018_knowledge_publication.py`
- [X] T011 Add SQLAlchemy publication/cleanup job models and document/version persistence fields in `src/pousada/modules/knowledge/infrastructure/persistence/publication_models.py` and `src/pousada/modules/knowledge/infrastructure/persistence/document_models.py`
- [X] T012 Add explicit publication job mappers and `published_at` mappings using domain `reconstitute(...)` in `src/pousada/modules/knowledge/infrastructure/persistence/publication_mappers.py` and `src/pousada/modules/knowledge/infrastructure/persistence/document_mappers.py`
- [X] T013 Implement publication/cleanup repositories with request-key lookups, current-event-ID effective state, exact ready-manifest reads, and a separate read-only operation-history projection as explicit `Protocol` implementations in `src/pousada/modules/knowledge/infrastructure/persistence/publication_repositories.py`
- [X] T014 Implement `VectorIndexRepository.get_active(tenant_id, environment)` and `DocumentRepository.save_document(...)` in the existing `src/pousada/modules/knowledge/infrastructure/persistence/document_repositories.py`; change active-index uniqueness to tenant/environment
- [X] T015 Verify migration upgrade/downgrade/re-upgrade, active-index race, exact BUILDING-to-READY promotion only after manifest proof, and composite scope constraints with `tests/integration/test_knowledge_publication_persistence.py`
- [X] T016 Add PostgreSQL migration-preflight tests for multiple active indexes per tenant/environment and pre-existing `published`/`superseded` versions without proven `published_at`; fail with repair guidance and never backfill from `created_at` in `tests/integration/test_knowledge_publication_persistence.py`

**Checkpoint**: No user story begins until Alembic, repository mappers, tenant constraints, active-index selection, and explicit composition pass against PostgreSQL.

**Foundation gate verified 2026-11-06**: T009–T014/T016 and the T031 repository pass. T015 remains unchecked only for the external-manifest-dependent BUILDING-to-READY settlement, to be exercised by US1/T019–T020; migration, scopes and uniqueness checks have passed. This is not publication acceptance.

---

## Phase 3: User Story 1 — Revisar, editar e publicar uma versão (P1) 🎯 MVP

**Goal**: Create metadata-only immutable versions and publish a ready version only after exact external verification and a fenced SQL pointer swap.

**Independent Test**: Publish a ready version over an existing publication. Confirm the old version remains current while batches run; after exact Chroma readback, one PostgreSQL transaction switches the pointer/status. Replay idempotently and reject stale, divergent, mismatched-profile, invalid-time, and incomplete-manifest attempts.

### Tests for User Story 1

- [X] T017 [P] [US1] Add publication use-case tests for idempotency, revision/pointer fencing, validity, explicit retry generation, and safe `reindex_required` in `tests/unit/test_knowledge_publication.py`
- [X] T018 [P] [US1] Add API permission, expected-revision, idempotency, terminal retry, operation-status, and safe-error tests in `tests/api/test_knowledge_publication.py`
- [X] T019 [US1] Add PostgreSQL plus Chroma HTTP publication/replace/replay tests, including the IMP-011 source verify event's current-generation processed ACK proof, in `tests/integration/test_knowledge_publication.py`

### Implementation for User Story 1

- [X] T020 [US1] Implement publication request, exact READY plus current processed-ACK source proof, persisted source index/profile checks, and fenced settlement in `src/pousada/modules/knowledge/application/use_cases/publication.py`
- [X] T021 [US1] Implement publication-specific Chroma update, exact readback, and full manifest verification in `src/pousada/modules/knowledge/infrastructure/chroma_publication.py`; every operation receives pure `EmbeddingProfile`, opens with `get_collection`, and uses no SQL
- [X] T022 [US1] Implement bounded publication batch and verify handlers; check current event/claim, attempt generation, and document fence before and after I/O, then treat redelivery after SQL success as a no-op in `src/pousada/modules/knowledge/infrastructure/publication_handler.py`
- [X] T023 [US1] Add `NewDocumentVersionMetadata` beside existing document command DTOs and reuse the `Documents` use case with a `new_version_metadata` path: lock document/latest version number, require effective READY/source-ACK/file proof, use only its server-owned source and persisted index/profile, require profile `ENABLED`, reject active-index mismatch before creation, then process normally without copying chunks/vectors in `src/pousada/modules/knowledge/presentation/dto/document_commands.py` and `src/pousada/modules/knowledge/application/use_cases/documents.py`
- [X] T024 [US1] Add typed publication request/retry and effective-operation DTOs in `src/pousada/modules/knowledge/presentation/dto/publication.py`
- [X] T025 [US1] Add manager routes for metadata version, publish/retry request, and read-only operation status in `src/pousada/modules/knowledge/presentation/publication_router.py`
- [X] T026 [US1] Wire publication use cases and handlers into `src/pousada/composition/knowledge.py` and `src/pousada/composition/worker.py`

**Checkpoint**: The old source stays available until SQL settlement; retries do not duplicate jobs or alter the ingestion manifest; a completed new source schedules exact cleanup of its superseded predecessor.

---

## Phase 4: User Story 2 — Retirar conteúdo com efeito verificável (P1)

**Goal**: Make archive/delete effective in SQL immediately and resume bounded exact-vector cleanup durably.

**Independent Test**: Retire a published document with Chroma unavailable. Assert the pointer/status revoke immediately, stale work cannot settle, cleanup progress/failure is visible, and later retry deletes only exact IDs in batches of <=32 without changing historical rows or the new version.

### Tests for User Story 2

- [X] T027 [P] [US2] Add pure cleanup cursor, keyset, idempotency, retry-generation, and stale-revision tests in `tests/unit/test_knowledge_retirement.py`
- [X] T028 [P] [US2] Add archive/delete/retry permission, read-only operation-history, and immediate-revocation API tests in `tests/api/test_knowledge_retirement.py`
- [X] T029 [US2] Add real PostgreSQL/outbox and Chroma HTTP outage/retry/late-write cleanup tests, including archive/delete during a claimed ingestion upsert, in `tests/integration/test_knowledge_retirement.py`

### Implementation for User Story 2

- [X] T030 [US2] Implement archive/delete command, revision increment, pointer clearing, logical stale-work invalidation, cancellation of the sole current nonterminal publication job, audit, and cleanup intent; leave queued outbox rows untouched for worker no-op ACK in `src/pousada/modules/knowledge/application/use_cases/retirement.py`
- [X] T031 [US2] Implement keyset cleanup selection and `has_claimed_vector_work` covering publication plus ingestion `index_batch` claims for the exact document/version scope in `src/pousada/modules/knowledge/infrastructure/persistence/publication_repositories.py`
- [X] T032 [US2] Implement exact-ID Chroma delete/readback in batches of at most 32, each operation bounded to 8 seconds; wait for physical vector claims, use pure profile and `get_collection`, keep SQL closed during I/O, and schedule exact cleanup after a stale publisher/indexer in `src/pousada/modules/knowledge/infrastructure/cleanup_handler.py`
- [X] T033 [US2] Add archive/delete/retry, paginated operation-history, and cleanup-operation DTOs/routes in `src/pousada/modules/knowledge/presentation/retirement_router.py`
- [X] T034 [US2] Wire cleanup handler and operation-status projection in `src/pousada/composition/worker.py` and `src/pousada/composition/knowledge.py`

**Checkpoint**: Database pointer/status blocks new results before Chroma cleanup. Delete/readback describes only the instant it observed; it does not claim PostgreSQL can cancel an external request already accepted by Chroma.

---

## Phase 5: User Story 3 — Recuperar fontes aplicáveis e sua proveniência (P1)

**Goal**: Return bounded, current, tenant/scope-authorized source text with verifiable provenance and honest conflict/cap outcomes.

**Independent Test**: Search with real PostgreSQL and Chroma data across tenants, versions, validity intervals, properties/resources/services, and free metadata. Only current candidates pass SQL revalidation. Return general and specific evidence together; same-category/language overlapping applicability with differing fingerprints requires review. A 200-candidate result is marked incomplete.

### Tests for User Story 3

- [X] T035 [P] [US3] Add search outcome/filter/candidate-cap and conflict-witness-outside-top-20 tests in `tests/unit/test_knowledge_retrieval.py`
- [X] T036 [P] [US3] Add JWT search route tests proving auth session release before provider I/O in `tests/api/test_knowledge_search.py`
- [X] T037 [US3] Add real PostgreSQL plus Chroma HTTP scope/validity/profile/provenance tests, including search retaining the old pointer during pending/failed replacement, in `tests/integration/test_knowledge_retrieval.py`
- [X] T038 [US3] Add final-snapshot membership, auth-version, pointer, index, and catalog revalidation tests in `tests/integration/test_knowledge_search_revalidation.py`; public module ports and knowledge reads share one read-only `REPEATABLE READ` transaction

### Implementation for User Story 3

- [X] T039 [US3] Implement the short route-specific identity provider with `sessions.begin()` and existing `get_current_identity` in `src/pousada/modules/knowledge/presentation/dependencies.py`
- [X] T040 [US3] Implement active-index query embedding, bounded candidate resolution, current SQL revalidation, and source/conflict results in `src/pousada/modules/knowledge/application/use_cases/search.py`
- [X] T041 [US3] Implement Chroma `query_embeddings` adapter with pure index/profile inputs, mandatory server-built filters, and only metadata/distance includes; call `get_collection` per query and never create a collection in `src/pousada/modules/knowledge/infrastructure/chroma_publication.py`
- [X] T042 [US3] Implement knowledge-owned current publication, SQL-only free-metadata, and exact chunk/reference revalidation in `src/pousada/modules/knowledge/infrastructure/persistence/search_repositories.py`; do not import identity/tenancy/catalog models or adapters
- [X] T043 [US3] Add typed search request/source/outcome DTOs and the manager search route in `src/pousada/modules/knowledge/presentation/dto/search.py` and `src/pousada/modules/knowledge/presentation/search_router.py`
- [X] T044 [US3] Wire public identity/tenancy/catalog ports, knowledge queries, persisted embedding profile, and Chroma client in `src/pousada/composition/knowledge.py`; the search coordinator owns short session scopes and opens a read-only `REPEATABLE READ` final snapshot before any revalidation

**Checkpoint**: Search never uses current settings to choose a profile. The pure query may contain its question with `repr=False`; bearer tokens and HTTP/SDK types never enter domain, and neither question nor source text is logged. Auth/context/current publication are revalidated in the final read-only `REPEATABLE READ` snapshot before text; cap and ambiguity are explicit.

---

## Phase 6: Polish and Cross-Cutting Verification

- [X] T045 [P] Update official knowledge schema/API design references for migration 0018 without changing RF/CA identifiers in `docs/schemas.md` and `docs/DESIGN.md`
- [X] T046 [P] Add safe audit and logging assertions for publication, retirement, and search in `tests/integration/test_knowledge_publication.py`
- [X] T047 Run the complete IMP-011 regression and IMP-012-A quickstart suite from `SDD/specs/012-knowledge-publication/quickstart.md`
- [X] T048 Run Ruff, formatting, focused mypy, lifecycle architecture, and full pytest checks in repository root `pyproject.toml`
- [X] T049 Record actual migration, PostgreSQL, Chroma HTTP, regression, and limitation evidence in `SDD/specs/012-knowledge-publication/verification.md`
- [X] T050 After the first `$speckit-implement` pass, run `$speckit-converge`, implement every appended convergence task, and repeat until it reports converged for `SDD/specs/012-knowledge-publication/tasks.md`
- [X] T051 After all checks and convergence pass, publish IMP-012-A on `main` as authorized by the user, verify that `main` points to the exact integrated commit SHA, and record that SHA in `SDD/specs/012-knowledge-publication/verification.md`

## Dependencies and Execution Order

### Phase dependencies

- **Domain/Port Checkpoint A** comes first and is reviewed/frozen before any SQL, adapter, route, or worker consumer is delegated.
- **Foundational persistence** blocks all user stories.
- **US1 and US2** can proceed independently after foundation when file ownership is separated; US2 integrates the cleanup event created by US1's successful replacement path.
- **US3** requires the publication projection and current version records from US1; it also verifies the immediate revocation contract from US2.
- **Polish** depends on all three stories.

### Parallel opportunities

- T001–T003 can run in parallel because they test distinct pure value files.
- After Checkpoint A is frozen, the migration test (T009), pure US1 tests (T017), and pure US2 tests (T027) can be prepared on distinct files; implementations remain blocked by the foundation.
- After foundation, US1 and US2 unit/API work can run in parallel when no one edits the shared `publication_repositories.py` or worker composition concurrently.
- After US1's publication projection is stable, the US3 pure tests/DTO can be prepared separately from US2's cleanup tests.

### Parallel examples by user story

After Checkpoint A and with separate file ownership, these tests can start together:

```text
US1: tests/unit/test_knowledge_publication.py (T017)
US1: tests/api/test_knowledge_publication.py (T018)

US2: tests/unit/test_knowledge_retirement.py (T027)
US2: tests/api/test_knowledge_retirement.py (T028)

US3: tests/unit/test_knowledge_retrieval.py (T035)
US3: tests/api/test_knowledge_search.py (T036)
```

Keep the PostgreSQL/Chroma tests serial when they share a database or service. Avoid parallel edits to `publication_repositories.py`, `composition/knowledge.py`, and worker registration.

### User-story dependencies

- **US1 (P1)**: starts after foundational persistence; no dependency on US2 or US3.
- **US2 (P1)**: starts after foundational persistence; retirement is independently testable. Replacement cleanup integration also consumes US1's terminal publication event.
- **US3 (P1)**: starts after foundation and depends on US1 to publish candidate data; cross-story tests verify US2 revocation.

### Implementation strategy

Deliver US1 first as the MVP increment: one current source can be explicitly replaced without downtime. Then add independent retirement recovery (US2) and source retrieval (US3). A complete IMP-012 package still requires the separately scoped IMP-012-B profile reindex/cutover work; this plan does not mark the parent package complete.

All tasks use the required checklist format with sequential IDs, explicit story labels for story phases, `[P]` only for independent files, and implementation/test file paths. Tests must fail before corresponding implementation is accepted.


## Phase 7: Convergence

- [X] T052 Expose authorized, read-only historical version metadata and explicit document/publication state after logical deletion in `src/pousada/modules/knowledge/application/use_cases/document_queries.py` and `src/pousada/modules/knowledge/presentation/dto/document_views.py`; preserve current document/list/chunk and search restrictions, test tenant/permission isolation and absence of effects in `tests/unit/test_knowledge_document_queries.py` and `tests/integration/test_knowledge_full_flow.py`, per FR-013, SC-004, US2/AC4 and plan: pointer/history (partial, HIGH; F1).
