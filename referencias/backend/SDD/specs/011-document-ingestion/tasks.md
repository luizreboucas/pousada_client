# Tasks: IMP-011 — Document ingestion

**Input**: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md)

**Implementation root**: repository root above `SDD/`; do not place backend code in `SDD/`.

**Tests**: Included because IMP-011’s specification and acceptance criteria explicitly require deterministic unit, API, PostgreSQL, and Chroma HTTP verification. No real embedding account or provider call is used.

**Ownership**: A = domain and frozen ports; B = persistence; C = parser/chunker; D = embedding/Chroma; E = registration; F = processing/retry. Parent owns package/settings/composition/worker wiring, dependency lock, migration model discovery, end-to-end integration and full-suite verification. Keep these file boundaries; do not edit another work package’s files before its checkpoint is accepted.

## Phase 1: Setup

**Purpose**: Add only the explicitly selected runtime packages needed by the feature.

- [x] T001 [P] Add `chromadb>=1.5.9,<2`, `langchain-openai>=1.7.3,<2`, and `pypdf>=6.10,<7` to `pyproject.toml` and resolve them in `uv.lock`; verify the locked environment with `uv pip check` without making a provider call. Observed lock:1.5.9/1.7.3/6.21.4; baseline590 tests, Ruff/mypy passed.

## Phase 2: Foundational — A domain/API checkpoint, then B persistence

**Purpose**: Freeze pure aggregate and port signatures before persistence or consumers depend on them. B begins only after parent review accepts checkpoint A.

- [x] T002 Add failing lifecycle and invariant tests for create/reconstitute paths of all seven knowledge aggregates in `tests/unit/test_knowledge_documents.py` and `tests/architecture/test_lifecycle.py`, covering invalid source XOR, metadata, scopes, profile completeness, generation fencing, and stable IDs.
- [x] T003 Implement frozen `DocumentScope`, `MetadataEntry`, `ChunkLocator`, and shared domain errors in `src/pousada/modules/knowledge/domain/values.py` and `src/pousada/modules/knowledge/domain/errors.py`.
- [x] T004 Implement typed `Document.create/reconstitute` and `DocumentVersion.create/reconstitute` with source, scope, request-key, request-hash, draft, and immutability invariants in `src/pousada/modules/knowledge/domain/documents.py` and `src/pousada/modules/knowledge/domain/document_versions.py`.
- [x] T005 [P] Implement `DocumentChunk.create/reconstitute` with deterministic ordinal/hash/locator invariants in `src/pousada/modules/knowledge/domain/document_chunks.py`.
- [x] T006 [P] Implement immutable `EmbeddingProfile` and `VectorIndex` factories in `src/pousada/modules/knowledge/domain/embedding_profiles.py` and `src/pousada/modules/knowledge/domain/vector_indexes.py`; distinguish logical provider `openai` from the infrastructure adapter library and require explicit model, revision, dimensions, metric, and normalization.
- [x] T007 [P] Implement `IndexingJob` and `VectorRecord` factories/transitions in `src/pousada/modules/knowledge/domain/indexing_jobs.py` and `src/pousada/modules/knowledge/domain/vector_records.py`, including generation, retry UUID/hash, outbox event IDs, and `pending` → `upserted` → `indexed` invariants.
- [x] T008 Define pure query/processing values and typed ports in `src/pousada/modules/knowledge/domain/queries.py`, `src/pousada/modules/knowledge/domain/processing.py`, and `src/pousada/modules/knowledge/domain/ports/documents.py`, `src/pousada/modules/knowledge/domain/ports/ingestion.py`, `src/pousada/modules/knowledge/domain/ports/embeddings.py`, and `src/pousada/modules/knowledge/domain/ports/vector_index.py`, `src/pousada/modules/knowledge/domain/ports/extraction.py`, and `src/pousada/modules/knowledge/domain/ports/chunking.py`; reconcile the concrete signatures in `SDD/specs/011-document-ingestion/contracts/processing.md` and freeze checkpoint A.
- [x] T009 Run the focused domain and architecture tests, resolve every lifecycle/type/import violation in the A-owned files, and record parent acceptance of the domain/API checkpoint before starting migration or consumers in `tests/unit/test_knowledge_documents.py`, `tests/architecture/test_lifecycle.py`, and `SDD/specs/011-document-ingestion/contracts/processing.md`.
- [x] T010 After A is accepted, add migration `migrations/versions/0017_document_ingestion.py` and ORM tables in `src/pousada/modules/knowledge/infrastructure/persistence/document_models.py`, enforcing tenant-composite FKs, version source XOR, request-key uniqueness, profile/version immutability constraints, job-generation uniqueness, and vector-record identity.
- [x] T011 Implement ORM/domain mappers and tenant-scoped persistence-only `get/add/save/list` repositories in `src/pousada/modules/knowledge/infrastructure/persistence/document_mappers.py` and `src/pousada/modules/knowledge/infrastructure/persistence/document_repositories.py`; make profile bootstrap insert-only (`ON CONFLICT` then read, never update) and leave profile-drift refusal, workflow transitions, generation/claim validation, outbox enqueue, and usage coordination in application use cases.
- [x] T012 Add real PostgreSQL migration/repository integration tests in `tests/integration/test_knowledge_document_persistence.py` for source XOR, composite-FK tenant isolation, client UUID uniqueness, stable ID constraints, locked reads, persistence tenant filters, and insert-only profile ensure under concurrent requests; test application-level generation/claim settlement in the US2 processing tests.

**Checkpoint A**: Domain factories, pure values, ports, and lifecycle tests are reviewed and frozen. B and the user-story consumers do not edit those signatures afterward.

## Phase 3: User Story 1 — Cadastrar e iniciar processamento (P1)

**Goal**: An authorized owner/manager registers exactly one private file or canonical text source, creates an immutable draft version and recoverable job, and can safely create another version.

**Independent Test**: Register manual text and each allowed file type through dedicated routes; assert one version/job/extraction event, same-key replay returns the original result, mismatched intent conflicts, new versions retain old sources, and no published pointer changes. Missing complete profile returns 503 before private storage.

### Tests for User Story 1

- [x] T013 [US1] Add failing API tests in `tests/api/test_knowledge_documents.py` for manual text, multipart upload, version creation, UUID request-key replay/mismatch, profile-missing 503 before file storage, tenant/manager authorization, and property/resource/service scope validation.

### Implementation for User Story 1

- [x] T014 [US1] Implement the registration and new-version use cases in `src/pousada/modules/knowledge/application/use_cases/documents.py`; canonicalize manual text (`CRLF/CR` → `LF`, trim edges, preserve Unicode code points), hash before persistence, validate public tenancy/catalog ports, and invoke the existing `Files.upload` service instance backed by the request’s existing session only after profile and idempotency checks; keep `AsyncSession` and transaction management in the HTTP dependency; atomically persist document/version/job/extraction outbox, audit, and idempotent source-character usage.
- [x] T015 [US1] Implement JSON/form command DTOs and dedicated write routes in `src/pousada/modules/knowledge/presentation/dto/document_commands.py` and `src/pousada/modules/knowledge/presentation/documents_router.py` for text/upload registration and text/upload new-version operations; keep generic `/files` unchanged and never accept a tenant from free metadata.
- [x] T016 [US1] Add PostgreSQL-backed registration integration tests in `tests/integration/test_knowledge_document_registration.py` for one-transaction file/document/version/job/outbox/audit/usage writes, duplicate concurrent request keys, immediate upload compensation and late-rollback orphan reconciliation (existing private-file contract), and new-version source-type changes without pointer mutation.

**Checkpoint**: Text and file registration are tenant-safe, request-idempotent, private, and create queued work without publication.

## Phase 4: User Story 2 — Acompanhar resultado e repetir falha (P1)

**Goal**: Existing outbox work extracts, chunks, embeds and verifies each document version; `ready` means the real external manifest was checked. Failures are visible and explicit retries are fenced.

**Independent Test**: Drive extraction and all three event types using deterministic vectors, a real PostgreSQL test database and local Chroma HTTP 1.5.9. Assert exact IDs/hashes/dimensions before ready, safe failures and retries, stable logical usage, and rejection of stale generation/lease completion.

### C — Parser and chunker

- [x] T017 [P] [US2] Add extraction tests in `tests/unit/test_knowledge_extraction.py` for textual PDF, DOCX, UTF-8 TXT/Markdown, encrypted/corrupt or textless input, 500-page/2M-character/ZIP expansion limits, DTD/entities, invalid UTF-8, and child kill/reap on timeout/cancellation.
- [x] T018 [P] [US2] Implement bounded PDF/DOCX/TXT/Markdown extraction in `src/pousada/modules/knowledge/infrastructure/document_parser.py` and `src/pousada/modules/knowledge/infrastructure/document_parser_process.py`; use pypdf 6.x and bounded stdlib ZIP/XML, run parsing in a subprocess with an 8-second hard timeout/kill/reap, and reject unsupported, encrypted, oversized, or textless inputs without OCR.
- [x] T019 [P] [US2] Add deterministic chunker tests in `tests/unit/test_knowledge_chunker.py` for 1,200-character maximum, 150-character overlap, paragraph/whitespace boundaries, normalized-text offsets, page locators, SHA-256 hashes, stable UUIDv5 IDs, and the 2,048-chunk limit.
- [x] T020 [P] [US2] Implement the deterministic 1,200/150 `CharacterWindowChunker` in `src/pousada/modules/knowledge/infrastructure/chunker.py`; record page/section/character locators into CRLF/CR-to-LF normalized extracted text without Unicode NFKC/NFC changes.

### D — Embedding and Chroma adapters

- [x] T021 [P] [US2] Add SDK-fake tests in `tests/unit/test_knowledge_embeddings.py` asserting the exact fixed endpoint, explicit model/dimensions, timeout 8, zero retries, no SDK rechunking, vector-count/dimension/finiteness checks, and safe timeout/credential errors without network calls.
- [x] T022 [P] [US2] Implement the infrastructure `OpenAIEmbeddings` adapter in `src/pousada/modules/knowledge/infrastructure/embeddings_openai.py` using logical provider `openai`, fixed `https://api.openai.com/v1`, explicit profile model/dimensions, `check_embedding_ctx_length=False`, timeout 8, `max_retries=0`, and injected secret credentials.
- [x] T023 [P] [US2] Add local Chroma HTTP contract tests in `tests/integration/test_knowledge_vector_index.py` using deterministic vectors; verify collection identity, idempotent upsert, exact per-version ID/metadata readback, embedding dimension/finiteness without byte-equality of stored floats, and absence of `documents`/source text.
- [x] T024 [P] [US2] Implement the Chroma async HTTP adapter in `src/pousada/modules/knowledge/infrastructure/chroma_index.py` with one client per worker process, `asyncio.timeout(8)`, explicit TLS verification when HTTPS is used, <=32-vector upserts, no per-batch readback, and final `get(where={"document_version_id": version_id})` manifest verification; exclude text, runtime generation, and provider vectors from metadata/hash comparisons.

### F — Processing and retry

- [x] T025 [US2] Add failing stage-processing tests in `tests/unit/test_knowledge_processing.py` for extraction prepare/result, 32-chunk batching, `upserted` intermediate state, final verify event creation, idempotent event redelivery, safe visible error mapping, and no SQL session held across I/O.
- [x] T026 [US2] Implement extract/index-batch/verify prepare/result/failure cases in `src/pousada/modules/knowledge/application/use_cases/ingestion.py`; use only session-bound ports, never `AsyncSession` or transaction methods, and coordinate generation/claim fencing, aggregate transitions, outbox, audit, and stable usage dedupe keys.
- [x] T027 [US2] Implement handlers for `knowledge.extract.v1`, `knowledge.index_batch.v1`, and `knowledge.verify.v1` in `src/pousada/modules/knowledge/infrastructure/ingestion_handler.py`; own short `session.begin()` prepare/result/failure scopes, close sessions around file/parser/chunker/embedding/Chroma ports, preserve Worker defaults (20-second handler, 60-second lease), and create verification only after every expected relational record is `upserted`.
- [x] T028 [US2] Add PostgreSQL/outbox plus local-Chroma processing integration tests in `tests/integration/test_knowledge_processing.py` for crash/redelivery after extraction and upsert, full manifest verification, same-ID retry, stable source/chunk usage, expired lease fencing, stale generation, and effective status after terminal worker failure.
- [x] T029 [US2] Add retry API/use-case tests in `tests/api/test_knowledge_retry.py` for failed-only manager retry, required `client_request_key` plus expected generation, same-key replay, intent mismatch, concurrent/stale generation conflict, and visible failure after final outbox exhaustion.
- [x] T030 [US2] Implement explicit retry validation/use case and route in `src/pousada/modules/knowledge/application/use_cases/retry_ingestion.py`, `src/pousada/modules/knowledge/presentation/dto/document_retry.py`, and `src/pousada/modules/knowledge/presentation/document_retry_router.py`; use the HTTP dependency’s session-bound ports, never manage the transaction in the case; persist the UUID and intent hash on the current job generation and enqueue the deterministic next-generation extraction event atomically.

**Checkpoint**: Only final external verification may set vector records and document versions ready; publication remains `draft`.

## Phase 5: User Story 3 — Conferir versões, trechos e contexto (P2)

**Goal**: Managers inspect paginated tenant-safe document/version summaries and ordered chunk text/locators before publication.

**Independent Test**: Query two real PostgreSQL tenants with scope and status filters; verify stable ordering, pagination, safe DTO fields, cross-tenant 404, and unchanged DB/outbox state for all GETs.

### Tests for User Story 3

- [x] T031 [US3] Add failing query API tests in `tests/api/test_knowledge_document_queries.py` for list/detail/version/chunk pagination, filters, scope/profile/effective status, safe error projection, manager authorization, and no GET-side writes or enqueue.

### Implementation for User Story 3

- [x] T032 [US3] Implement read-only tenant-scoped query use cases and `DocumentListQuery` handling in `src/pousada/modules/knowledge/application/use_cases/document_queries.py`; project current-generation outbox failures without observer writes and never return raw source or storage keys from list/detail.
- [x] T033 [US3] Implement safe response DTOs and separate read routes in `src/pousada/modules/knowledge/presentation/dto/document_views.py` and `src/pousada/modules/knowledge/presentation/document_queries_router.py`; bound limit/offset and return chunk text only on the authorized paginated review route.
- [x] T034 [US3] Add PostgreSQL query integration tests in `tests/integration/test_knowledge_document_queries.py` for tenant isolation, validated property/resource/service filters, stable chunk locator/order, manager-only review, bounded pagination, safe projections, and zero changes to documents/jobs/outbox after GET.

**Checkpoint**: Authorized staff can inspect the full draft and its provenance; no query publishes or retrieves content for guests.

## Phase 6: Composition and acceptance

**Purpose**: Wire the accepted module into existing application/outbox composition and run the real local end-to-end acceptance path.

- [x] T035 Wire adapters, routes, settings, and three existing-worker handlers in `src/pousada/composition/knowledge.py`, `src/pousada/composition/providers.py`, `src/pousada/composition/worker.py`, and `src/pousada/shared/infrastructure/settings.py`; register migration models in `migrations/env.py`; build the complete configured embedding profile from required settings without model/dimension defaults, have `EmbeddingProfileRepository.ensure_configured` insert-or-read without mutating existing profiles, and reject profile drift; add full manual-text plus PDF/DOCX/TXT/Markdown end-to-end tests using disposable PostgreSQL, local Chroma HTTP and deterministic embeddings in `tests/integration/test_knowledge_ingestion_flow.py`; update command/evidence guidance in `SDD/specs/011-document-ingestion/quickstart.md` and run the focused, migration, lint, type, and full test suites without a provider account.

## Dependencies and execution order

- **Setup**: T001 is independent and precedes runtime/integration verification.
- **A checkpoint**: T002 → T003 → T004–T007 → T008 → T009. T005–T007 can be implemented in parallel after T003 because they own distinct aggregate files.
- **B persistence**: starts only after parent accepts T009; T010 → T011 → T012.
- **US1**: depends on T001, accepted A, and B/T012; within the story use T013 → T014 → T015 → T016.
- **US2**: C parser/chunker (T017–T020) and D embedding/Chroma (T021–T024) depend on accepted A and T001 and can proceed in separate files while B/US1 proceeds. Orchestration T025–T028 depends on B plus the parser, chunker, embedding, and Chroma ports/adapters. Retry T029–T030 depends on B and the job/outbox contract; it can use a seeded failed-job fixture.
- **US3**: depends on B/T012 and the accepted query value/port; T031 → T032 → T033 → T034. Its query/router files are separate from US1 and US2 write/retry routers.
- **Composition/acceptance**: T035 depends on completion of the owned module files and tests in US1–US3.

## Parallel opportunities

- After T003, T005, T006, and T007 own distinct domain files and can run in parallel; T004 is separate but establishes the central document/version contract.
- After A and T001, C and D can proceed independently: parser/chunker (T017–T020) and embedding/Chroma (T021–T024) use separate files. PostgreSQL persistence B can progress in parallel with those adapters.
- Once B is accepted, US1 registration, US3 query, and the isolated C/D adapters can progress in parallel. Do not overlap files or start any consumer before checkpoint A.

## Implementation strategy

Deliver the MVP registration path first: US1 produces private immutable versions and one recoverable extraction job while leaving all content draft. Complete US2 before calling ingestion operational: readiness requires a real Chroma manifest verification, and all provider tests remain deterministic/local. US3 then completes staff review and provenance. T035 is the final composition and acceptance gate; it must not claim external provider validation.

## Phase 7: Documentation and publication

- [x] T036 Run Spec Kit convergence against the integrated implementation, resolve remaining gaps, and reconcile `docs/DESIGN.md`, `docs/schemas.md`, `docs/roadmap.md`, `docs/DECISIONS.md`, `docs/IMPLEMENTATION_LOOP.md`, `README.md`, and `SDD/specs/011-document-ingestion/verification.md` with executed evidence and operational limits.
- [x] T037 Commit and push the verified increment to remote main, record its commit in `docs/IMPLEMENTATION_LOOP.md`, and mark IMP-011 complete only after the registration, processing, query, and real local integration acceptance gates pass.
