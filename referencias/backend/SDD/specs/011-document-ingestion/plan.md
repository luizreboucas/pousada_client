# Implementation Plan: IMP-011 — Ingestão automática de documentos

**Branch**: `plan/imp011` | **Date**: 2026-10-30 | **Spec**: [spec.md](spec.md)

**Input**: IMP-011, RF-020–023/025, DESIGN §11, schemas §9, decisions BASE-086–091.
Implementation root is the repository parent of `SDD/`; no backend code belongs in this feature directory.

## Summary

Reuse private file storage, tenant authorization, and the PostgreSQL outbox. A dedicated document upload operation creates the private file (when applicable), document, immutable source version, one indexing job, and the first event in the request transaction owned by the HTTP session dependency. Three retry-safe event types perform bounded extraction, 32-chunk indexing batches, and final manifest verification. All SQL transactions end before parser, embedding, or Chroma I/O begins. A version becomes `ready` only after the actual Chroma IDs and hashes match the relational manifest; its publication state remains `draft`.

The selected vector backend is the local/deployed Chroma HTTP server using `chromadb.AsyncHttpClient`, with a server-managed collection per tenant/profile/environment/generation. The application supplies vectors from an explicit immutable global embedding profile through the logical `openai` profile using the `langchain_openai.OpenAIEmbeddings` implementation at the fixed official endpoint. Neither the chat LLM nor a model, dimension, profile, credential, namespace, or tenant value is inferred. Missing complete profile configuration returns 503 before file storage; a missing provider credential or provider outage produces a visible failed/retryable job as appropriate.

## Technical Context

**Language/Version**: Python 3.12.

**Primary Dependencies**: Existing FastAPI, Pydantic, SQLAlchemy async, Alembic and PostgreSQL; `pypdf>=6.10,<7` (locked environment version 6.21.4); `chromadb==1.5.9` HTTP async client; `langchain-openai==1.7.3` for `OpenAIEmbeddings`.

**Storage**: PostgreSQL is authoritative for documents, versions, chunks, profiles, jobs and vector manifests. Existing private `FileStorage` retains original uploads. ChromaDB 1.5.9 is the external vector store; it receives embeddings and scalar IDs/hashes/eligibility metadata only, never chunk text or Chroma `documents`.

**Testing**: pytest unit tests, API tests, PostgreSQL integration tests using `POUSADA_TEST_DATABASE_URL`, and local Chroma HTTP integration tests against the 1.5.9 Docker service at `127.0.0.1:58000`. Embedding tests use deterministic vectors; no provider account or paid call is required.

**Target Platform**: Linux/Python 3.12 API and the existing outbox worker; Chroma is a separate Docker service.

**Project Type**: Modular FastAPI backend.

**Performance Goals**: Bound each parser invocation to 8 seconds, each indexing event to at most 32 chunks, each embedding/upsert/final-readback request to 8 seconds and zero SDK retries. Their configured budgets plus a small SQL margin fit the existing 20-second Worker timeout and 60-second lease. Keep database transactions short and free of parser/provider/vector I/O.

**Constraints**: Upload <=25 MiB; manual text <=100,000 characters; PDF <=500 pages; extracted text <=2,000,000 characters; <=2,048 chunks. All are technical ceilings that may be reduced by settings. Initial chunking is deterministic at 1,200 characters with 150-character overlap. No OCR, audio, video, publication, semantic retrieval, pointer swap, or future ChatLLM configuration.

**Scale/Scope**: Tenant-isolated documents and generations in the existing application/outbox; seven explicit aggregates, one Alembic migration, three event types, two document source forms, four file formats, and read-only paginated inspection endpoints.

## Constitution Check

**Before design — PASS**

- **I — Minimalism**: Reuse the current `Files`, file storage, outbox, worker, and module structure. Add three narrowly named events and one domain adapter boundary; no new queue, ETL framework, embedded Chroma directory, or generic base class.
- **II — Explicit contracts**: Define pure domain values and `Protocol` ports in `knowledge/domain`; keep SDK, ORM, HTTP and parser subprocess details in infrastructure/presentation/composition.
- **III — Traceability**: Every user story maps to RF-020–023/025 and the IMP-011 roadmap acceptance. BASE-086–091 are recorded in `docs/DECISIONS.md`; their technical consequences are captured here.
- **IV — Tenant isolation**: Derive tenant from the authenticated route/context and verify property/resource/service through public tenancy/catalog contracts. Chroma namespace is computed by the backend. Only `owner`/`manager` with `manage_files` may manage or inspect documents.
- **V — Durable effects**: Save document/version/job/event atomically. Use stable IDs, retry-safe outbox work, generation and claim fencing, short SQL transactions, and idempotent Chroma upserts. Queries derive effective state from the current job generation and its outbox events without writing.
- **VI — Honest evidence**: Cover invariants in unit tests, isolation and migration constraints in real PostgreSQL tests, and Chroma HTTP behavior against the local server with deterministic embeddings. Never report a local fake as a provider account validation.

**Post-design — PASS**: The seven aggregates have typed create/reconstitute paths and architecture lifecycle coverage. API, outbox, parser, embedding, vector and persistence contracts are separated. Publication/retrieval remain outside this increment. No constitution exception is requested.

**Documentation gate before implementation — PASS**: Parent commit `2bbb912` reconciles roadmap, DESIGN §11, schema §9, and D-02 with BASE-086–091 while preserving RF/schema identifiers. The implementation must continue to treat the root `docs/` files as product truth; these feature files do not replace them.

## Architecture and Work Ownership

### Request and API boundary

Expose separate JSON manual-text and multipart upload operations under `/api/v1/tenants/{tenant_id}/knowledge/documents`, plus matching new-version operations, paginated list/detail/version/chunk queries, and an explicit failed-job retry operation. Each mutating DTO carries a `client_request_key: UUID`; version creation also requires the expected current version and retry requires the expected generation. The JSON/multipart routes each provide exactly one source. The generic `/files` endpoint keeps IMP-006 behavior and does not silently create documents.

The request session dependency owns its transaction; application cases receive only session-bound ports and do not begin/commit transactions. Registration ensures the complete configured profile row exists without manual SQL, compares it with the stored immutable profile, and returns 503 on missing configuration or drift before `Files.upload`. For upload, `Files.upload`, document/version/job persistence, audit/usage records, and initial `knowledge.extract.v1` enqueue share the existing request `AsyncSession` and transaction. Scope metadata uses `TenantContext`, `PropertyRepository`, and `CatalogRepository` public contracts. Free metadata is flat and cannot override tenant, scope, publication, profile, processing, or system identifiers.

`GET` routes return DTOs with safe metadata, effective job state, codes and guidance; they do not create work or mutate state. Only authorized managers can inspect document versions/chunk text. Never return `storage_key`, provider credentials, Chroma locators, or raw parser/provider errors. Pagination is bounded.

### Domain and persistence

The contracts checkpoint defines seven immutable, explicit aggregate lifecycles: `Document`, `DocumentVersion`, `DocumentChunk`, `EmbeddingProfile`, `VectorIndex`, `IndexingJob`, and `VectorRecord`. Each exposes typed `create(...)` and `reconstitute(...)`; common invariants apply to both. `ChunkLocator` is frozen and uses tuples for section paths. No ORM, Pydantic, SDK or mutable JSON mapping enters the domain. `Document.source_type` records the initial source; each immutable `DocumentVersion` owns its actual file-or-text source, so later versions may change source type.

The migration materializes schema §9 with tenant-composite foreign keys and uniqueness, source XOR, immutable profile/version content, protected metadata keys, scope compatibility and hash/state constraints. `DocumentVersion.client_request_key` is the JSON/form request UUID; retry stores its UUID and canonical intent hash on the current `IndexingJob` generation. `IndexingJob` is unique per version/index and holds a mutable `generation >= 1`; `VectorRecord` is stable per chunk/index and points at its current batch outbox event. Its batch ordinal is derivable from the chunk ordinal, so no `indexing_batches` table is needed. The seven aggregates are added to `tests/architecture/test_lifecycle.py`.

### Extraction, chunking and indexing flow

1. `knowledge.extract.v1` identifies only `job_id` and `generation`. The infrastructure handler opens a short transaction and calls a prepare application case that validates the current job/event claim and loads source references. The handler verifies private file purpose, status, size and SHA-256, then runs parsing in a separate Python subprocess. The subprocess is killed and reaped on 8-second timeout or cancellation. Parser code receives bytes and format only, no SQL session or secret. It rejects encrypted PDFs, non-text/empty documents, malformed archives, DTD/entities and configured extraction limits. DOCX uses bounded `zipfile` plus standard-library XML; it does not invoke `python-docx`. TXT/Markdown require UTF-8.
2. The deterministic chunker pins `parser_version` and `chunker_version` to the version, writes stable chunk IDs, SHA-256 hashes and immutable page/section/offset locators into the normalized extracted text in one SQL transaction, then enqueues the batch events and records `expected_chunk_count`.
3. Each `knowledge.index_batch.v1` event names `job_id`, `generation` and `batch_ordinal`; at most 32 chunk IDs are in a batch. The handler closes the prepare session before `EmbeddingProvider.embed(...)` and Chroma I/O. `OpenAIEmbeddings` receives the profile’s explicit model and dimensions, `check_embedding_ctx_length=False`, `timeout=8`, `max_retries=0`, and an injected secret credential. The Chroma adapter upserts stable external IDs and scalar metadata without text. Each operation is bounded to 8 seconds; no per-batch readback is performed. A result case runs in a new handler-owned transaction, revalidates generation and current outbox claim token, applies the `upserted` transition, and records idempotent logical usage. Once every expected record is upserted, the last settlement enqueues the stable verification event.
4. `knowledge.verify.v1` reads all Chroma rows filtered by `document_version_id` in one bounded `get` operation (maximum 2,048 records), compares the exact expected ID set and hashes, and checks tenant, profile, dimensions and count against PostgreSQL without byte-comparing provider/Chroma floats. Only a current-generation, lease-valid result may mark all records `indexed` and the job/version `ready`; publication remains `draft` and the vector metadata retains `searchable=false`.

All event payloads are ID-only; event, job, chunk and vector identities remain stable for retries of the same logical source/profile. Collection identity includes tenant, profile, environment and vector-index generation. Execution generation and lease token fence relational completion but do not enter vector content/metadata hashes. A stale upsert is therefore identical for immutable content/profile, while stale SQL settlement is rejected. Explicit retry increments the job generation, uses new stage-event IDs, and returns through extraction. A query computes the effective stage/error from the current generation’s outbox rows, so a worker crash/terminal outbox failure is visible without an observer or GET-side write.

The existing HTTP session dependency and infrastructure Worker handlers alone own database transactions; application cases call pure ports and never receive an `AsyncSession` or a unit-of-work. Chroma’s selected async SDK has no public general request-timeout or close/aclose API. Wrap every call with `asyncio.timeout(8)` in the vector adapter and construct one client per worker process. For HTTPS, pass Chroma `Settings(chroma_server_ssl_verify=True)`; never pass `None` and rely on an implicit TLS verification default. Local HTTP development does not use TLS settings. Keep the existing shared Worker defaults (20-second handler timeout, 60-second lease); settings validation checks each 8-second adapter timeout and the combined batch budget fit inside the handler timeout.

Logical usage counts source characters and indexed chunks with stable deduplication keys. It does not invent tokens, provider cost or billing. A missing complete selected profile is a 503 before storage; absent API credential or provider/index error is recorded visibly and retried/failed according to its safe error class. Error codes are sanitized and user guidance is stable and localizable.

### Work packages and file boundaries

- **A — Domain/API contract checkpoint**: own only `src/pousada/modules/knowledge/domain/`, `src/pousada/modules/knowledge/domain/ports/`, corresponding domain unit/lifecycle tests, and freeze the signatures in `contracts/`. No persistence or consumers before this checkpoint is accepted.
- **B — PostgreSQL persistence**: after A, own the IMP-011 Alembic migration and `knowledge/infrastructure/persistence/document_{models,mappers,repositories}.py` plus migration/repository integration tests. Do not edit A’s domain/port signatures.
- **C — Parser/chunker**: after A, own parser/chunker modules under `knowledge/infrastructure/`, subprocess invocation and dedicated extraction/chunk unit tests. Do not edit persistence, adapters, settings or composition.
- **D — Embedding/Chroma adapters**: after A, own provider/vector protocols’ infrastructure adapters under `knowledge/infrastructure/` and deterministic Chroma HTTP tests. Do not edit models/repositories, use cases or composition.
- **E — Registration and document queries**: after A and B contracts are accepted, own application use cases/DTOs/document router/tests. Invoke existing public file, tenant, property and catalog contracts. No composition/settings edits.
- **F — Event processing/retry**: after A, own application processing/retry cases and infrastructure event handlers/tests, integrating B/C/D only through frozen ports. No worker registration/composition edits.
- **Parent composition and integration**: own `composition/knowledge.py`, worker registration/settings/provider/entrypoint, `pyproject.toml`/`uv.lock`, migration model discovery, OpenAPI integration, documentation reconciliation and full-suite validation. Keep changes to shared worker configuration minimal and preserve current event handling.

Each package uses a separate worktree or an agreed sequential checkpoint. Do not overlap migrations, domain contracts, or composition files. The first implementation checkpoint is A; B–F may start only after its contracts are reviewed, and integration occurs after their owned files are complete.

## Project Structure

### Documentation (this feature)

```text
SDD/specs/011-document-ingestion/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── tasks.md
└── contracts/
    ├── documents.md
    ├── domain-api.md
    ├── processing.md
    └── vector-index.md
```

### Source Code (repository root, parent of `SDD/`)

```text
src/pousada/modules/knowledge/
├── domain/
│   ├── values.py
│   ├── documents.py
│   ├── document_versions.py
│   ├── document_chunks.py
│   ├── embedding_profiles.py
│   ├── vector_indexes.py
│   ├── indexing_jobs.py
│   ├── vector_records.py
│   ├── queries.py
│   ├── processing.py
│   └── ports/
│       ├── documents.py
│       ├── ingestion.py
│       ├── extraction.py
│       ├── chunking.py
│       ├── embeddings.py
│       └── vector_index.py
├── application/use_cases/
│   ├── documents.py
│   ├── document_queries.py
│   ├── ingestion.py
│   └── retry_ingestion.py
├── infrastructure/
│   ├── document_parser.py
│   ├── document_parser_process.py
│   ├── chunker.py
│   ├── embeddings_openai.py
│   ├── chroma_index.py
│   ├── ingestion_handler.py
│   └── persistence/
│       ├── document_models.py
│       ├── document_mappers.py
│       └── document_repositories.py
└── presentation/
    ├── documents_router.py
    ├── document_queries_router.py
    ├── document_retry_router.py
    └── dto/
        ├── document_commands.py
        ├── document_views.py
        └── document_retry.py

tests/
├── unit/test_knowledge_documents.py
├── unit/test_knowledge_extraction.py
├── unit/test_knowledge_chunker.py
├── unit/test_knowledge_embeddings.py
├── unit/test_knowledge_processing.py
├── api/test_knowledge_documents.py
├── api/test_knowledge_document_queries.py
├── api/test_knowledge_retry.py
├── integration/test_knowledge_document_persistence.py
├── integration/test_knowledge_document_registration.py
├── integration/test_knowledge_document_queries.py
├── integration/test_knowledge_processing.py
├── integration/test_knowledge_vector_index.py
├── integration/test_knowledge_ingestion_flow.py
└── architecture/test_lifecycle.py

migrations/versions/0017_document_ingestion.py
**Structure Decision**: Extend the current `knowledge` module, `composition/`, shared Worker/outbox and existing tests/migrations at the repository root. Names above are ownership targets; adjust only when the frozen contract demonstrates a concrete existing-file fit. Never implement backend code beneath `SDD/`.

## Complexity Tracking

No constitution violations or additional framework are required.
