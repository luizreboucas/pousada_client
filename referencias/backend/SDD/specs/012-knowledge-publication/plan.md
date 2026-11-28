# Implementation Plan: IMP-012-A — Publicação e recuperação de conhecimento

**Branch**: `plan/imp012a` | **Date**: 2026-10-30 | **Spec**: [spec.md](spec.md)

**Input**: IMP-012-A, RF-021–025, CA-001/005/006/018, DESIGN §11, schemas §9 and BASE-098–101. The backend implementation root is the repository parent of `SDD/`.

## Summary

Add explicit publication, logical retirement, and source retrieval to the existing `knowledge` module. PostgreSQL remains authoritative for document versions, publication state, the active vector index, authorization, and chunk text. Chroma receives only vector IDs and flat metadata. A durable publication operation updates metadata in bounded batches and verifies the complete vector manifest outside SQL; one fenced SQL settlement then changes the published version and pointer atomically. Until that settlement, the old version remains eligible. Retirement reverses that order: revoke relational eligibility and cancel stale work first, then clean exact vector IDs through a durable cursor. Retrieval embeds the request with the active index's persisted profile, queries Chroma with metadata and distance only, then revalidates all candidates in a fresh short SQL transaction before reading chunk text.

IMP-012-A does not change ingestion's `VectorInput`, `VectorSnapshot`, or `VectorRecord.metadata_hash`, and does not implement profile reindexing, the guest-answer runtime, physical retention, notifications, or a frontend. A profile/index mismatch returns `reindex_required`, keeping the current published source intact. IMP-012-B remains required to add explicit source/reindex job kinds and profile cutover.

## Technical Context

**Language/Version**: Python 3.12.

**Primary Dependencies**: Existing FastAPI, Pydantic, SQLAlchemy async, Alembic, PostgreSQL, shared outbox/worker, Chroma HTTP async client 1.5.9, and the existing embedding provider/profile ports. No new LLM or dependency is required.

**Storage**: PostgreSQL owns document and publication state, active index selection, jobs, authorization, candidate revalidation, metadata filters, and source text. Chroma stores embeddings and flat scalar IDs, hashes, publication eligibility, validity, category/language, and scope metadata; it never stores chunk text or `documents` values. The existing private file store remains the source for uploaded documents.

**Testing**: Pure domain/use-case tests; API tests; real PostgreSQL migration, isolation, locking, and outbox tests using `POUSADA_TEST_DATABASE_URL`; and local Chroma 1.5.9 HTTP integration tests. Deterministic embedding vectors avoid paid provider calls. Search-auth tests prove SQL sessions are closed during embedding/Chroma I/O.

**Target Platform**: Existing Linux/Python API and outbox worker, with PostgreSQL and Chroma as separate services.

**Project Type**: Modular FastAPI backend; no frontend in this repository.

**Performance Goals**: Publication and cleanup use sequential batches of at most 32 vectors, no batch table, and keyset cursors. Each adapter operation opens and validates the already-existing Chroma collection in at most 2 seconds; publication update plus exact readback is one operation bounded to 8 seconds; final manifest readback for at most 2,048 chunks is bounded to 8 seconds. Publication/search never create a collection. Stay within the existing 20-second worker handler and 60-second outbox lease. Search returns at most 20 sources from at most 200 Chroma candidates. Reaching the candidate cap sets `retrieval_incomplete`; it must never be reported as an exhaustive no-source result.

**Constraints**: Keep the four existing layers and pure `Protocol` ports. IMP-011 leaves indexes `BUILDING` after ingestion verification; only the exact index with a source-ready proof and externally verified publication manifest can become `READY` at final settlement, with no blanket backfill and no index-wide completeness claim. SQL sessions are short and never span embedding, Chroma, or file I/O. A narrow search coordinator in `composition/` opens SQL scopes around preparation and post-I/O resolution; each scope closes before external vector/provider I/O. The route uses a route-specific short authentication dependency built on the existing `get_current_identity` flow, then rechecks identity version, expiry, membership, tenant/pilot, index, publication, validity, and catalog scope after external I/O. Management keeps `manage_files`. User metadata remains bounded at 32 entries and 64-character keys; free-metadata matching occurs in SQL and is bounded by the candidate cap. The active index is selected by tenant/environment and its persisted profile, never by current ingestion settings. Chroma namespace data is server-owned.

**Scale/Scope**: Three P1 user stories, one Alembic migration, explicit publication and cleanup jobs, bounded search, public typed DTOs, and focused architecture/API/PostgreSQL/Chroma coverage. Max version manifest is 2,048 chunks; external write/delete batch is 32; search candidate ceiling is 200.

## Constitution Check

**Before design — PASS**

- **I — Minimalism**: Reuse the current knowledge module, repositories, private file storage, outbox, worker, catalog/tenancy contracts, and Chroma client. Add feature-specific publication/search contracts and jobs; no generic lifecycle, batching, or vector framework.
- **II — Explicit contracts**: Keep domain values and `Protocol` ports in `knowledge/domain`; use cases in `knowledge/application/use_cases`; SQL/Chroma adapters in infrastructure; DTOs and routes in the module's presentation; explicit wiring in `composition/`. Aggregates expose `create` and `reconstitute`; mappers call `reconstitute`.
- **III — Traceability**: The stories map to RF-021–025 and CA-001/005/006/018. BASE-098–101 resolve manual publication, pointer fencing, active-index profile selection, and a separate publication manifest. B remains open.
- **IV — Tenant and human control**: Tenant, membership, pilot, management permission, property, resource, and service are derived or checked server-side. Search content is untrusted data and cannot change authority or filters. No answer-generation runtime is added.
- **V — Durable effects**: Every mutation and outbox event commits together. External vector work occurs after SQL closes; retries use stable IDs and current revision/claim checks. Retirements revoke SQL eligibility before cleanup.
- **VI — Evidence**: PostgreSQL and local Chroma HTTP tests prove the boundaries that fakes cannot. No provider network call is needed or claimed.

**After design — PASS**: The migration and jobs implement these existing policies without changing constitution, ingestion, or source-of-truth documents. Read-only queries do not write or enqueue. One active index per tenant/environment is enforced in PostgreSQL. Search exposes text only after current SQL revalidation.

## Project Structure

The implementation is in the repository root above `SDD/`. Extend the existing modules rather than creating a second application tree.

```text
src/pousada/modules/knowledge/
├── domain/
│   ├── publication.py
│   ├── retrieval.py
│   └── ports/{publication,search}.py
├── application/use_cases/
│   ├── publication.py
│   ├── retirement.py
│   └── search.py
├── infrastructure/
│   ├── publication_handler.py
│   ├── cleanup_handler.py
│   ├── persistence/{publication_models,publication_mappers,publication_repositories}.py
│   └── chroma_publication.py
└── presentation/
    ├── dto/{publication,search}.py
    ├── publication_router.py
    └── search_router.py
src/pousada/composition/knowledge.py
migrations/versions/0018_knowledge_publication.py
tests/
├── unit/ knowledge lifecycle and bounded-query cases
├── api/ management/search authorization and session-boundary cases
├── integration/ knowledge publication, retirement, search and Chroma HTTP
└── architecture/test_lifecycle.py
```

Existing files may be extended when a frozen contract fits their current responsibility. Keep SQLAlchemy models/mappers separate from domain aggregates, implement repository protocols explicitly, inject `Depends(get_session)` only in SQLAlchemy repository constructors, and do not let repositories perform workflow decisions. Construct repositories explicitly in composition; no generic container is introduced.

## Delivery Order

1. Freeze domain values, ports, and lifecycle architecture checks before persistence or routes (checkpoint A); no consumer of these ports is delegated before that review is complete.
2. Add the migration and SQL mappers/repositories, including the active-index uniqueness change and durable jobs/cursors.
3. Implement and independently verify metadata revision, explicit publish, version replacement, and atomic settlement (US1).
4. Implement and independently verify archive/delete revocation and cursor-driven cleanup (US2).
5. Implement and independently verify bounded retrieval with short auth/SQL sessions and actual Chroma query (US3).
6. Run integration, architecture, Ruff, formatting, and mypy checks; retain the parent IMP-012 open for B.

## Complexity Tracking

No constitution violations. The publication/cleanup job state is required to recover distributed PostgreSQL/Chroma work; it is feature-specific and does not introduce a generic job or batch framework.
