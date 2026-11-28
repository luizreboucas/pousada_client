---
description: "Implementation tasks for IMP-012-B reindexing and profile cutover"
---

# Tasks: IMP-012-B — Reindexação e troca de perfil

**Input**: Design documents in `SDD/specs/012-knowledge-reindex/`.

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, and `quickstart.md`.

**Implementation root**: repository root, one level above `SDD/`.

**Tests**: Required by the feature acceptance criteria. Write the focused tests before implementation and use PostgreSQL 17 and Chroma HTTP for the stated persistence and provider claims. No paid embedding endpoint is used.

## Phase 1: Setup

**Purpose**: Confirm the accepted A baseline and prepare isolated local verification.

- [X] T001 Confirm IMP-012-A is integrated at the accepted revision and migrations end at `0018_knowledge_publication.py`; record the prerequisite in `SDD/specs/012-knowledge-reindex/plan.md`.
- [X] T002 Confirm the dedicated PostgreSQL and Chroma test endpoints, unique test namespaces, and no-global-reset rules in `SDD/specs/012-knowledge-reindex/quickstart.md`.

---

## Phase 2: Foundational contracts, domain, and persistence

**Purpose**: Freeze B contracts and establish typed domain and persistence needed by all stories.

**Blocking gate**: No B application implementation starts until the root accepts the B domain/ports, event contracts, and migration preflight in `SDD/specs/012-knowledge-reindex/contracts/`.

- [X] T003 Review and freeze source/reindex aggregate, idempotency receipt, event, cleanup, lock-order, and migration contracts in `SDD/specs/012-knowledge-reindex/contracts/reindex.md`, `SDD/specs/012-knowledge-reindex/contracts/index-cleanup.md`, and `SDD/specs/012-knowledge-reindex/contracts/http.md`.
- [X] T004 [P] Write lifecycle and pure-domain contract tests for source/reindex start-event typing, SOURCE multi-event compatibility, SOURCE no-current-event, reconstitution without generated state, complete-origin proof, and exact per-version/index identity in `tests/unit/test_knowledge_reindex.py`.
- [X] T005 [P] Write lifecycle and pure-domain tests for whole-index/version-on-index cleanup scopes, writer identity, probe mismatch, and coexistence of cleanup intents in `tests/unit/test_index_cleanup.py`.
- [X] T006 Implement `IndexingJob` kind and typed start-event union, preserving A's SOURCE semantics and requiring sequential cursor/current-event only for REINDEX in `src/pousada/modules/knowledge/domain/indexing_jobs.py`.
- [X] T007 [P] Implement `VectorIndexReindexOperation.create(...)`/`reconstitute(...)`, persisted environment, bounded cursors, phase/status transitions, and wake sequence in `src/pousada/modules/knowledge/domain/index_reindex.py`.
- [X] T008 [P] Implement immutable `DocumentVersionReindexRequest.create(...)`/`reconstitute(...)` receipt values and key/hash/generation invariants in `src/pousada/modules/knowledge/domain/reindex_requests.py`.
- [X] T009 [P] Implement `IndexVectorCleanup.create(...)`/`reconstitute(...)`, discriminated cleanup scope, and typed SOURCE/REINDEX/publication writer references in `src/pousada/modules/knowledge/domain/index_cleanup.py`.
- [X] T010 Add the new aggregates and receipt to the lifecycle architecture map in `tests/architecture/test_lifecycle.py`.
- [X] T011 Implement pure typed repository/proof/client Protocols in `src/pousada/modules/knowledge/domain/ports/reindex.py`, `src/pousada/modules/knowledge/domain/ports/index_cleanup.py`, `src/pousada/modules/knowledge/domain/ports/reindex_requests.py`, and `src/pousada/modules/knowledge/domain/ports/ingestion.py`; preserve bounded reads and SQL-free signatures, and extend existing concrete vector ports only when required.
- [X] T012 Have root review and freeze the implemented domain/ports and lifecycle tests before delegating any persistence/application consumer; record the accepted signatures and checkpoint in `SDD/specs/012-knowledge-reindex/verification.md`.
- [X] T013 [P] Add SQLAlchemy persistence models and composite tenant-scoped constraints for campaign, request receipt, REINDEX, and index cleanup in `src/pousada/modules/knowledge/infrastructure/persistence/reindex_models.py` and extend existing source/vector mappings in `src/pousada/modules/knowledge/infrastructure/persistence/document_models.py`.
- [X] T014 Add explicit persistence mappers that call each aggregate's `reconstitute(...)` and preserve SOURCE's null sequential current-event field in `src/pousada/modules/knowledge/infrastructure/persistence/reindex_mappers.py` and `src/pousada/modules/knowledge/infrastructure/persistence/document_mappers.py`.
- [X] T015 Write real-PostgreSQL migration preflight, upgrade/downgrade/re-upgrade, and legacy preservation tests in `tests/integration/test_migrations.py` before adding migration behavior.
- [X] T016 Implement migration `migrations/versions/0019_knowledge_reindex.py`, including fail-before-DDL preflight, typed event/kind constraints, SOURCE uniqueness, request receipt, campaign environment FKs, cleanup scopes, and no fabricated SOURCE current event or timestamps.
- [X] T017 [P] Write PostgreSQL repository/constraint tests for exact source and version/index selection, receipt replay, environment FKs, and coexisting cleanup intents in `tests/integration/test_knowledge_reindex_persistence.py`.
- [X] T018 Implement the frozen SOURCE and exact version/index repository contracts in `src/pousada/modules/knowledge/infrastructure/persistence/document_repositories.py`, and campaign/request receipt/cleanup persistence in `src/pousada/modules/knowledge/infrastructure/persistence/reindex_repositories.py`.
- [X] T019 Adapt existing SOURCE factories, extraction/batch handlers, explicit source lookup, effective/summary projections and public document DTOs to the typed start and multiple jobs while preserving all IMP-011/A behavior in `src/pousada/modules/knowledge/application/use_cases/documents.py`, `src/pousada/modules/knowledge/application/use_cases/document_queries.py`, `src/pousada/modules/knowledge/application/use_cases/retry_ingestion.py`, `src/pousada/modules/knowledge/application/use_cases/ingestion.py`, `src/pousada/modules/knowledge/presentation/dto/document_views.py`, and `src/pousada/modules/knowledge/infrastructure/persistence/document_repositories.py`; update affected tests with meaningful source/physical distinction.
- [X] T020 Run focused migration, persistence, lifecycle, architecture, Ruff, and mypy checks; record only actual results in `SDD/specs/012-knowledge-reindex/verification.md`.

---

## Phase 3: User Story 1 — Trocar o perfil sem interromper o conhecimento publicado (Priority: P1)

**Goal**: Rebuild current published versions on a new explicit profile and atomically cut over only after exact target proof and source quiescence.

**Independent Test**: With real PostgreSQL, Chroma, JWT API, and at least two published versions, prove search remains on the old index during copy, concurrent publication/retirement is caught up, and a single final transaction activates the complete target without changing logical publication pointers or dates.

### Tests for User Story 1

- [X] T021 [P] [US1] Write unit tests for explicit profile selection/provisioning, request replay before active-index CAS, changed-hash rejection, active campaign uniqueness, and target status rules in `tests/unit/test_knowledge_reindex.py`.
- [X] T022 [P] [US1] Write PostgreSQL race tests for source inserted behind the quiescence cursor, active SOURCE/publication claims, wake coalescing, concurrent publish/retire, and final cutover serialization in `tests/integration/test_knowledge_reindex.py`.
- [X] T023 [P] [US1] Write real Chroma tests for fresh target embeddings, per-index metadata hashes, exact readback, lost ACK replay, and old-index availability until cutover in `tests/integration/test_knowledge_chroma_reindex.py`.
- [X] T024 [US1] Write JWT API tests for `manage_files`, pilot/tenant scope, operation start/status/retry, and safe conflict/unavailable responses in `tests/api/test_knowledge_reindex.py`.

### Implementation for User Story 1

- [X] T025 [US1] Add ID-only campaign/page/batch/verify event builders and deterministic replay IDs in `src/pousada/modules/knowledge/application/use_cases/reindex_events.py`.
- [X] T026 [US1] Implement explicit target profile resolution, immutable server-configured profile ensure, active-index expected-value check, campaign request replay, target generation creation, audit, and atomic outbox acceptance in `src/pousada/modules/knowledge/application/use_cases/reindex_index.py`.
- [X] T027 [US1] Implement bounded current-publication enumeration and child REINDEX creation/reuse, keeping page cursor and child outbox fanout in one transaction in `src/pousada/modules/knowledge/application/use_cases/reindex_index.py`.
- [X] T028 [US1] Implement bounded SOURCE quiescence pages and final behind-cursor `EXISTS` restart, without locking across waits/I/O or inventing `started_at`, in `src/pousada/modules/knowledge/application/use_cases/reindex_index.py` and `src/pousada/modules/knowledge/application/use_cases/ingestion.py`.
- [X] T029 [US1] Implement sequential REINDEX rules, prepare/settle, readiness and claim/ACK fencing in `src/pousada/modules/knowledge/application/use_cases/reindex_version_worker.py`; keep `src/pousada/modules/knowledge/infrastructure/reindex_handler.py` limited to session orchestration and target-profile embedding/upsert/readback outside SQL.
- [X] T030 [US1] Implement final relational anti-join coverage and tenant-first atomic old-RETIRING/target-READY-to-ACTIVE cutover, preserving publication pointer/revision/`published_at`, in `src/pousada/modules/knowledge/application/use_cases/reindex_index.py`.
- [X] T031 [US1] Add `get_reindex_index` composition and register campaign worker handlers without changing existing shared dependencies in `src/pousada/composition/knowledge.py` and `src/pousada/composition/worker.py`.
- [X] T032 [US1] Add typed campaign request/status/retry DTOs and routes with current authorization and sanitized errors in `src/pousada/modules/knowledge/presentation/dto/reindex.py` and `src/pousada/modules/knowledge/presentation/reindex_router.py`.
- [X] T033 [US1] Register the campaign router in the application without removing A publication/retirement/search routes in `src/pousada/main.py`.
- [X] T034 [US1] Update search/revalidation projection to require logical publication plus exact active-index SOURCE/REINDEX READY manifest and processed ACK, without choosing an arbitrary job from a version list in `src/pousada/modules/knowledge/infrastructure/persistence/search_repositories.py` and `src/pousada/modules/knowledge/application/use_cases/search.py`.
- [X] T035 [US1] Pass the real PostgreSQL/Chroma campaign, concurrent publication/retirement, search continuity, and final cutover acceptance in `tests/integration/test_knowledge_reindex.py` and `tests/integration/test_knowledge_chroma_reindex.py`.

**Checkpoint**: US1 is independently usable when the old index remains searchable until complete target proof, the cutover is atomic, and the acceptance tests above pass against real services.

---

## Phase 4: User Story 2 — Reindexar uma versão pronta antes de publicá-la (Priority: P2)

**Goal**: Give a specific ready/materialized version an explicit idempotent proof on the active index, while preserving source history and handling normal ingestion, metadata-only creation, publication retry, and search consistently.

**Independent Test**: After cutover, explicitly reindex a ready draft and a SOURCE-failed-but-completely-materialized version; prove they retain version/content identity, publication remains blocked until exact active-index proof, and retry/replay never creates duplicate `(version,index)` work.

### Tests for User Story 2

- [X] T036 [P] [US2] Write unit tests for version request receipt replay before CAS/profile/job checks, changed-hash conflict, exact-pair no-op, and SOURCE retry versus REINDEX eligibility in `tests/unit/test_knowledge_reindex.py`.
- [X] T037 [P] [US2] Write tests for complete and incomplete SOURCE extraction manifests, historical disabled source profile, physical READY projection, and metadata-only source selection in `tests/unit/test_knowledge_documents.py`.
- [X] T038 [P] [US2] Write API/PostgreSQL tests for new upload/text profile matching, early accepted replay, generation greater than one, unknown/disabled profile rejection, and metadata-only ignoring current settings in `tests/api/test_knowledge_reindex.py` and `tests/integration/test_knowledge_document_registration.py`.
- [X] T039 [P] [US2] Write PostgreSQL/Chroma tests for publication retarget with prior cursor progress, verify retry, original retry replay, and late callback bound to its captured old index in `tests/integration/test_knowledge_publication.py`.

### Implementation for User Story 2

- [X] T040 [US2] Implement per-version explicit request/retry application flow and immutable receipt lookup before current-index/profile/job-state checks in `src/pousada/modules/knowledge/application/use_cases/reindex_document_version.py`.
- [X] T041 [US2] Update ordinary new text/upload selection to use only the matching persisted ACTIVE index, including generation greater than one, while resolving accepted replay first and rejecting mismatch before file/version/job/usage writes in `src/pousada/modules/knowledge/application/use_cases/documents.py` and `src/pousada/modules/knowledge/application/use_cases/ingestion.py`.
- [X] T042 [US2] Update metadata-only version creation to select the latest locked SOURCE as origin, require full origin plus active physical READY/ACK proof, ignore current settings, and use the enabled ACTIVE profile without copying chunks/vectors in `src/pousada/modules/knowledge/application/use_cases/documents.py`.
- [X] T043 [US2] Implement explicit recovery of a failed SOURCE with complete extraction materialization through a distinct REINDEX only when its physical index differs from ACTIVE; preserve SOURCE error/history and limit version changes to processing readiness in `src/pousada/modules/knowledge/application/use_cases/reindex_document_version.py` and `src/pousada/modules/knowledge/infrastructure/reindex_handler.py`.
- [X] T044 [US2] Implement explicit post-cutover SOURCE retarget retry only without chunks, vector records or physical claims, retaining its persisted ID and fencing old events/physical index, in `src/pousada/modules/knowledge/application/use_cases/retry_ingestion.py`, `src/pousada/modules/knowledge/application/use_cases/ingestion.py`, and `src/pousada/modules/knowledge/infrastructure/persistence/document_repositories.py`; test the no-record/partial/full-origin cases in `tests/integration/test_knowledge_reindex.py`.
- [X] T045 [US2] Implement publication retry retarget to exact active-index REINDEX proof, resetting only physical cursor/verify event and fencing prior prepared callbacks by captured physical index in `src/pousada/modules/knowledge/application/use_cases/publication.py` and `src/pousada/modules/knowledge/infrastructure/publication_handler.py`.
- [X] T046 [US2] Add per-version request/retry/status DTOs and routes, including read-only GET by exact job ID, with kind/index projection, manage_files authorization, and source/physical/publication status separation in `src/pousada/modules/knowledge/presentation/dto/reindex.py` and `src/pousada/modules/knowledge/presentation/reindex_router.py`.
- [X] T047 [US2] Pass PostgreSQL/Chroma version recovery, active-profile upload, metadata-only, publication-retarget, and search proof acceptance in `tests/integration/test_knowledge_reindex.py`, `tests/integration/test_knowledge_publication.py`, and `tests/integration/test_knowledge_search.py`.

**Checkpoint**: US2 is independently usable when an old-profile ready/materialized version can obtain active-index proof and normal publish/search flows consume only that proof while retaining logical SOURCE/publication history.

---

## Phase 5: User Story 3 — Acompanhar a retirada do índice anterior (Priority: P3)

**Goal**: Remove only the old physical index's SQL-bound vector IDs, with durable progress and safe late-write compensation.

**Independent Test**: With PostgreSQL and Chroma, cut over and clean the old index; prove the same version's target-index copy remains, unknown external IDs are never deleted, and delayed old-index writes create a separate retryable cleanup intent.

### Tests for User Story 3

- [X] T048 [P] [US3] Write PostgreSQL tests for WholeIndex ACTIVE rejection, VersionOnIndex exact terminal guard, multiple cleanup intents per index, explicit cleanup ID lookup/retry, and composite writer identity in `tests/integration/test_knowledge_index_cleanup.py`.
- [X] T049 [US3] Write real Chroma probe/delete/readback tests for known SQL IDs behind the cursor, unknown external IDs, post-probe writes, and preservation of target-index records in `tests/integration/test_knowledge_index_cleanup.py`.
- [X] T050 [P] [US3] Write pure aggregate tests for bounded cursor progress, ACK-loss replay, immutable physical writer target, and RETIRED non-reopening in `tests/unit/test_index_cleanup.py`.

### Implementation for User Story 3

- [X] T051 [US3] Implement cleanup-specific event builders, scope validation, idempotent request identity, and tenant-first cleanup prepare/settle/retry application in `src/pousada/modules/knowledge/application/use_cases/index_cleanup_events.py` and `src/pousada/modules/knowledge/application/use_cases/index_cleanup.py`.
- [X] T052 [US3] Extend the published-vector client port with a bounded existence probe that returns at most one ID and never returns documents or embeddings in `src/pousada/modules/knowledge/domain/ports/publication.py`.
- [X] T053 [US3] Implement the Chroma probe using only the persisted namespace and a finite timeout, without collection creation or `delete_collection`, in `src/pousada/modules/knowledge/infrastructure/chroma_publication.py`.
- [X] T054 [US3] Implement cleanup worker batches, SQL-record rebind before any probe-discovered delete, bounded rescan for known IDs behind cursor, and SQL-closed Chroma calls in `src/pousada/modules/knowledge/infrastructure/index_cleanup_handler.py`.
- [X] T055 [US3] Extend writer-claim checks for SOURCE, REINDEX, and publication physical work, and schedule exact compensation without mutating a newer writer attempt in `src/pousada/modules/knowledge/application/use_cases/ingestion.py` and `src/pousada/modules/knowledge/infrastructure/reindex_handler.py`.
- [X] T056 [US3] Add cleanup list/status/retry DTOs and routes keyed by explicit `cleanup_job_id`, with manage_files and index/job scope checks in `src/pousada/modules/knowledge/presentation/dto/reindex.py` and `src/pousada/modules/knowledge/presentation/reindex_router.py`.
- [X] T057 [US3] Register cleanup repositories, factory, worker handler, and router while preserving A routes and the shared published-vector client in `src/pousada/composition/knowledge.py`, `src/pousada/composition/worker.py`, and `src/pousada/main.py`.
- [X] T058 [US3] Pass real PostgreSQL/Chroma cleanup, retry, probe mismatch, late compensation, and target-preservation acceptance in `tests/integration/test_knowledge_index_cleanup.py`.

**Checkpoint**: US3 is independently usable when old-index cleanup is retryable, exactly scoped, externally verified at the probe instant, and cannot affect a same-version target copy.

---

## Phase 6: Polish and cross-cutting validation

**Purpose**: Prove race boundaries, migration safety, observability and convergence across the three stories.

- [X] T059 Verify late SOURCE, REINDEX, and publication callback compensation against a RETIRED index without changing current jobs or reopening the index in `tests/integration/test_knowledge_index_cleanup.py` and `tests/integration/test_knowledge_reindex.py`.
- [X] T060 Add safe positive INFO capture and assert bearer, question/source text, credentials, namespace, and vector contents are absent from API, worker, outbox, and audit logs in `tests/integration/test_knowledge_reindex.py` and `tests/integration/test_knowledge_index_cleanup.py`.
- [X] T061 Verify downgrade/re-upgrade refuses or preserves nonterminal B effects and never loses A publication/index state in `tests/integration/test_migrations.py`.
- [X] T062 Run all focused IMP-012-B unit, API, architecture, PostgreSQL migration/repository, and real Chroma suites; fix failures without skipping or weakening assertions in the corresponding `tests/` files.
- [X] T063 Run project Ruff, format check, and `mypy src tests`; resolve B findings without broad ignores in the affected `src/` and `tests/` files.
- [X] T064 Execute the real-service acceptance sequence in `SDD/specs/012-knowledge-reindex/quickstart.md` and record exact commands, results, skips, and limitations in `SDD/specs/012-knowledge-reindex/verification.md`.
- [X] T065 Re-run Spec Kit prerequisite and task-format checks, reconcile task completion and decision IDs in `SDD/specs/012-knowledge-reindex/checklists/requirements.md`, `SDD/specs/012-knowledge-reindex/tasks.md`, and `docs/DECISIONS.md`.
- [X] T066 Update accepted knowledge schema/design and project progress without marking unrelated roadmap packages complete in `docs/schemas.md`, `docs/DESIGN.md`, `docs/roadmap.md`, and `README.md`.
- [X] T067 Run the complete IMP-011/A/B regression (`pytest -q`), Ruff, format and `mypy src tests` with real dedicated PostgreSQL/Chroma; record actual commands, results and limitations in `SDD/specs/012-knowledge-reindex/verification.md`.
- [X] T068 After the first implementation pass, execute `$speckit-converge`, implement every appended task with Luna/max, and repeat until converged for `SDD/specs/012-knowledge-reindex/tasks.md`.
- [X] T069 Publish verified milestones and the final converged B implementation to `main` with normal push, verify exact local/remote SHA and record it in `SDD/specs/012-knowledge-reindex/verification.md`; only then close parent IMP-012.

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Confirms the A baseline and dedicated local services; no B implementation starts here.
- **Foundational (Phase 2)**: Depends on Setup. Root contract/domain-port freeze is mandatory and this phase blocks all three stories.
- **US1 (Phase 3)**: Depends on the complete foundation. It delivers the target-index reindex worker and cutover that later stories consume.
- **US2 (Phase 4)**: Depends on the foundation and the shared REINDEX batch/verify pipeline from US1. It adds per-version selection, source recovery, post-cutover ingestion/metadata and publication retry. Active-index search proof is mandatory in US1 before its cutover acceptance, not deferred to US2.
- **US3 (Phase 5)**: Depends on the foundation and US1 cutover. Its callbacks and cleanup claims also consume US2's per-version retry and writer identity rules.
- **Polish (Phase 6)**: Depends on all accepted story gates and the final frozen contracts.

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Phase 2 and is the MVP. The old active index stays available until exact target proof and bounded source quiescence are complete.
- **User Story 2 (P2)**: Uses the target job/worker protocol delivered by US1; it adds per-version requests and existing ingestion/publication/search integrations.
- **User Story 3 (P3)**: Uses the successful cutover from US1 and the exact writer attempt identities from US2; cleanup remains a separate aggregate and route.

### Parallel Opportunities

- After the B contract freeze, the pure campaign, request-receipt and cleanup aggregates are separate files and can be implemented in parallel with their independent unit tests.
- The migration tests can be authored independently from the pure aggregate tests; migration implementation follows the accepted model and preflight tests.
- Within each user story, test files for independent API, domain and PostgreSQL/Chroma boundaries can be written in parallel before their implementation tasks.
- Once the foundation is accepted, US1's API DTO work can proceed separately from campaign worker implementation. US2 and US3 consume the shared writer protocol. Index cleanup can be implemented independently after its concrete ports are frozen; expose the cutover route only once its cleanup event has a registered handler.

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Setup and the B contract freeze.
2. Complete domain, migration, persistence and repository foundation.
3. Implement US1 and prove old-index availability, full target coverage, source quiescence and atomic cutover with real PostgreSQL/Chroma.
4. Validate the US1 checkpoint with active-index search proof and a registered old-index cleanup handler; continue through US2 and US3 before declaring IMP-012 complete.

### Incremental Delivery

1. Foundation enables the three concrete workflows without a generic job framework.
2. US1 makes an explicit profile switch safe and searchable.
3. US2 gives ready/materialized individual versions and ordinary post-cutover writes a safe active-index path.
4. US3 removes only old-index vectors and records late effects as separate compensations.
5. Cross-cutting validation records only real services and commands actually exercised.

## Notes

- Every task uses checklist syntax, a sequential ID, a story label only inside a user-story phase, and at least one exact repository path.
- `[P]` marks work on distinct files that has no dependency on an unfinished task; shared-file integration tasks are intentionally sequential.
- Per-story independent test criteria are stated before implementation tasks. Test tasks precede their corresponding implementation tasks.
- B implementation tasks remain blocked until root accepts the final B contracts/domain/ports; A remains closed at the revision in `plan.md`.
