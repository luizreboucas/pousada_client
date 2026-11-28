# Implementation Plan: IMP-012-B — Reindexação e troca de perfil

**Branch**: `codex/imp012-reindex-plan` | **Date**: 2026-11-08 | **Spec**: [spec.md](spec.md)

**Input**: IMP-012-B, RF-021–025, CA-001/005/006/018, DESIGN §11, schemas §9 and BASE-098–124. The backend implementation root is the repository parent of `SDD/`.

## Summary

IMP-012-B moves an explicitly selected tenant to a new persisted embedding profile/index generation without making the existing published corpus unavailable during preparation. A durable index-reindex operation creates per-version reindex work, embeds existing immutable chunks under the target profile, verifies the complete target manifest per version, catches up publications and retirements that race with the copy, then atomically replaces the active index under the tenant lock. Publication remains one logical success per version; search additionally proves a ready source/reindex manifest for the active physical index. A distinct index-scoped cleanup retires the prior physical namespace without deleting a same-version copy in the new index. Profile selection, ordinary ingest, idempotent replay, metadata-only source reuse, draft reindexing, and terminal cleanup follow the contracts in [research.md](research.md).

The code prerequisite IMP-012-A is integrated and converged at `8f14470e4162c34ba877a518c42572bb821a782f` (942 full tests, 19 independent tests; T001–T052 complete). Root reviewed the B planning contracts and migration strategy, then reviewed and froze the implemented domain/ports at T012. Persistence and application consumers are released in isolated worktrees with explicit file ownership; their integration and full validation remain pending. No application code, tests, migrations or A documents were changed while planning.

## Technical Context

**Language/Version**: Python 3.12 (existing project runtime)

**Primary Dependencies**: Existing FastAPI/Pydantic, SQLAlchemy async, Alembic, shared outbox/worker, embedding/profile ports, Chroma HTTP adapter and existing domain types; no new package is planned.

**Storage**: PostgreSQL remains authoritative for profiles, indices, documents, source/reindex jobs, publications, event state and cleanup cursors. Chroma stores only vectors and server-owned metadata.

**Testing**: pytest; dedicated local PostgreSQL 17 and Chroma HTTP 1.5.9, with deterministic embeddings. No paid provider calls. Migration tests start from the accepted A schema and verify upgrade, rollback/re-upgrade, preflight and preservation.

**Target Platform**: Linux backend worker/API; local development services run in the approved dedicated Docker/loopback configuration.

**Project Type**: Existing Python modular monolith backend; no frontend changes.

**Performance Goals**: At most32 vector records per external batch; at most8 seconds for each embedding/upsert/readback/delete operation; a version keeps the existing maximum of2048 chunks. Index-wide enumeration and catch-up use durable keyset pages of at most32 versions per event. SQL transactions are short and are closed during embedding, Chroma and file I/O.

**Constraints**: One active index per `(tenant, environment)`; target is chosen by an explicit profile code. The complete server-configured profile may be idempotently ensured if its code matches; another profile must already be persisted and `ENABLED`. Existing active index remains the search source until complete coverage is proven. New text/upload uses the configured profile only if it matches the active persisted profile; idempotent replay is resolved first. Metadata-only uses its immutable source job and the active profile/index, without settings lookup. Reindex never creates chunks, copies embeddings, mutates source content or creates a second successful publication record. Only after parent gate A are new B domain/ports frozen and consumers delegated.

**Scale/Scope**: A reindex campaign may include any number of current published versions; it does not load all chunks/vectors into one request or event. Each version is limited to its existing ready manifest (1–2048 chunks); processing, proof, retry and cleanup advance in bounded pages. Only current published versions are mandatory for bulk cutover. A ready draft from a retired index is reindexed explicitly per version when needed.

## Constitution Check

**Gate before Phase 0**

| Principle | Result | Application to B |
| --- | --- | --- |
| I — Simplicity, minimalism and clarity | PASS | Add only concrete reindex, campaign and index-cleanup concepts; no generic workflow framework. |
| II — Independent domain and explicit contracts | PASS | Pure typed aggregates/ports; ORM, FastAPI, Chroma SDK and sessions remain outside domain. |
| III — Official sources, scope and traceability | PASS | Scope is IMP-012-B and RF-021–025; B decisions are appended as BASE-109+ without changing prior IDs. |
| IV — Tenant isolation and human control | PASS | Existing `manage_files`, tenant/pilot and catalog checks; tenant lock first; no client-selected namespace or LLM authorization. |
| V — Explicit transactions and durable effects | PASS | Outbox and rows are atomic; workers use short scopes and keep SQL closed during external I/O; retries preserve confirmed progress. |
| VI — Proportional verification and honest evidence | PASS | Real PostgreSQL and Chroma acceptance tests are required; planning is not represented as implementation evidence. |

**Gate before implementation**: IMP-012-A must be integrated and converged. Root reviews the final B domain/ports and the migration/backfill strategy before implementation work starts. There are no justified constitution exceptions.

## Design and compatibility

1. Keep `IndexingJob` as one explicit aggregate with `kind=source|reindex`. Its start event is a typed union: SOURCE retains A's extraction and independently claimable batch events; REINDEX owns a reindex-batch start and a sequential cursor/current event. Migration does not backfill a pseudo-current event for SOURCE. A tenant-first, bounded source-quiescence phase fences queued/unstarted source work without a fabricated `started_at` and waits for active claims. `get_source_for_version` is the only source-provenance selector; pair lookups return unique work and never guess from a list.
2. Add a `VectorIndexReindexOperation` aggregate for full tenant/index cutover. It stores the expected current active index, target index, request key/hash, status, generation, current event, and durable published-version and source-job cursors. One nonterminal operation per tenant/environment prevents overlapping campaigns. It pages through current publications, creates/reuses per-version reindex jobs, fences old-index source work in pages of at most32, and runs catch-up when the live pointer set changes.
3. Add `IndexVectorCleanup` as a separate durable aggregate. Its explicit scope is either the whole nonactive index or one version on a named index. Old-index retirement uses whole-index scope. A stale writer on an active index may only clean its exact stale version; after `RETIRED`, a compensating whole-index job is permitted without reopening or changing the index state. It waits for physical claims and checks absence in bounded batches.
4. Preserve successful `DocumentPublicationJob` as the unique logical publication of a version. On a new index, the reindex path computes a new base hash from its own index/profile inputs and a publication hash from that base hash plus the existing logical revision. It never rewrites old `VectorRecord` rows, source hashes, `published_at`, or the successful publication job.
   An effectively failed/uncertain publication may change only its physical target on an explicit retry, when document revision, expected pointer and generation are still current and target REINDEX proof is READY with processed verify ACK. Keep job ID, logical idempotency key/hash and publication revision; audit `from_index`/`to_index`; increment attempt generation, reset the physical batch cursor and verify event, and perform all destination writes/readback again. A prior retry replay returns its recorded accepted generation; a SUCCEEDED publication is never retargeted. A late callback binds to the physical index in its prepared event, never the job's now-current target.
5. Search validates the current publication record and the physical `READY` source/reindex proof for the active index/profile, with verify outbox status `processed`. The historical `DocumentPublicationJob.vector_index_id` does not have to equal the active index after reindex. A successful publication without active-index proof is insufficient.
6. A new text/upload request first resolves any accepted idempotency replay. For a new intention, configured profile must match the active profile; matching selects that exact index, including a generation above1. A mismatch fails before persisted file/version/job/usage effects. Metadata-only keeps BASE-106's source/active-profile selection and does not inspect current settings. A failed historical SOURCE is eligible only under B's narrow BASE-124 refinement: extraction ACK plus complete immutable manifest and separate READY/ACK proof in the current active index. If no active index exists, A's explicit initial bootstrap remains authoritative.
7. Resolve an explicit target `profile_code`. If it matches the complete server configuration, composition may ensure/create that immutable global profile when absent; a different code must already be persisted and `ENABLED`. Never update or reactivate existing profile data. A pinned `RETIRED` target job can finish but cannot schedule missing catch-up. A `DISABLED` target stops new external work and prevents settlement/cutover; the visible `BUILDING` destination and partial records remain available for revalidated retry after re-enablement. Do not automatically delete or clean a destination that may still be retried. The mandatory B cleanup covers the old index after cutover; abandonment cleanup for failed targets is outside this package. Historical source proof is not blocked by its source profile's current status.
8. Writes and readbacks use the persisted target profile. Reindex uses current `DocumentChunk` text and existing IDs as source facts, generates fresh embeddings, creates target-index `VectorRecord`s, and verifies the exact target manifest. It does not rerun extraction/chunking or copy old embeddings. Target index collection creation is an explicit operation; query, publication, verification and deletion continue to open only the persisted collection.
9. Every mutation/settlement takes tenant lock before document, job, index or campaign locks and revalidates after waiting. It closes SQL before profile embedding, Chroma create/upsert/readback/delete. At final cutover, the tenant lock serializes publication/retirement and the operation re-evaluates all current pointers. If any current published version lacks target READY proof plus processed verify ACK, it schedules bounded catch-up and leaves the old index active.
10. The migration adds `RETIRED`, job kind/start-event representation, a partial unique source-job constraint, operation and cleanup persistence, and supporting indexes/FKs/CHECKs. It preflights legacy rows and backfills from persisted event facts only. SOURCE keeps its A event projection and has no single `current_event_id`; only REINDEX requires its sequential current event. If source identity, event typing or unique source provenance cannot be proved, migration fails before schema mutation with explicit repair guidance; it never invents an event, source, `started_at`, publication or status.

## Project Structure

### Documentation (this feature)

```text
SDD/specs/012-knowledge-reindex/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── verification.md (created after implementation verification)
├── tasks.md
├── contracts/
│   ├── reindex.md
│   ├── index-cleanup.md
│   └── http.md
└── checklists/requirements.md
```

### Source Code (repository root, one level above `SDD/`)

```text
src/pousada/modules/knowledge/
├── domain/
│   ├── indexing_jobs.py
│   ├── index_reindex.py
│   ├── index_cleanup.py
│   ├── reindex_requests.py
│   └── ports/{ingestion.py,publication.py,reindex.py,index_cleanup.py,reindex_requests.py}
├── application/use_cases/
│   ├── reindex_index.py
│   ├── reindex_version_worker.py
│   ├── reindex_document_version.py
│   ├── index_cleanup.py
│   ├── reindex_events.py
│   ├── index_cleanup_events.py
│   ├── ingestion.py
│   ├── documents.py
│   ├── publication.py
│   ├── document_queries.py
│   └── retry_ingestion.py
├── infrastructure/
│   ├── reindex_handler.py
│   ├── index_cleanup_handler.py
│   └── persistence/{document_models.py,reindex_models.py,document_repositories.py,document_mappers.py,reindex_repositories.py,reindex_mappers.py}
├── presentation/{reindex_router.py,router.py,document_queries_router.py}
└── presentation/dto/{reindex.py,document_commands.py,publication.py}

migrations/versions/0019_knowledge_reindex.py
src/pousada/composition/{knowledge.py,worker.py}
src/pousada/main.py

tests/unit/{test_knowledge_reindex.py,test_index_cleanup.py,test_knowledge_documents.py}
tests/api/test_knowledge_reindex.py
tests/integration/{test_knowledge_reindex.py,test_knowledge_reindex_persistence.py,test_knowledge_chroma_reindex.py,test_knowledge_index_cleanup.py,test_knowledge_search.py,test_migrations.py}
tests/architecture/test_lifecycle.py
```

Existing files outside this list may be added only when the frozen contracts or analyzer identifies a concrete dependency; do not change docs of A or unrelated modules. In particular, the HTTP/search compositions and repositories need a reviewed ownership map before code delegation.

**Structure Decision**: Extend the existing `knowledge` package and composition. Implement at the repository root paths above, not inside `SDD/`. Use specific source/reindex/campaign/index-cleanup contracts; do not add a generic job coordinator or frontend.

## Implementation sequence and gates

1. **Gate A and B contract freeze**: A is integrated/converged at `8f14470e`. Root reviews typed source/reindex aggregate lifecycle, SOURCE multi-event compatibility, repository selections, idempotency, event envelopes, bounded source quiescence, campaign lock order, cleanup scope and search proof. No implementation task starts until the B contracts/domain/ports are accepted.
2. **Foundation**: add lifecycle/unit/constraint tests and migration/preflight, then persistence/mappers/repositories. Test `kind=source` legacy facts with no current-event backfill, REINDEX event typing/current cursor, unique source work, exact version/index record ownership, and cancellation of queued/unstarted source without `started_at`.
3. **US1 — bulk reindex and cutover**: implement request/target creation, bounded campaign enumeration, per-version reindex processing, external verification, current-set catch-up and atomic cutover. Verify that the prior index remains queryable until target coverage is complete.
4. **US2 — version reindex and post-cutover writes**: add explicit reindex of a ready draft on the active index; adapt source selection, new upload/text profile matching, early accepted replay, and metadata-only active-profile behavior. Preserve current generation >1 lookups.
5. **US3 — index cleanup**: implement separate scope/aggregate/handler, claim waiting, exact delete/readback and safe late compensation. Extend A cleanup claim projection for reindex writers without changing its version-target semantics.
6. **Cross-cutting validation**: API authorization and safe status projections, search proof selection, migration upgrade/rollback/re-upgrade, IMP-011/A regressions, Ruff/format/mypy, real Postgres/Chroma quickstart, and final Spec Kit convergence. Record only executed results in the B verification artifact.

## Verification strategy

- Unit tests cover pure aggregate factories/reconstitution, source/reindex start-event union, SOURCE multi-event projection versus REINDEX sequential cursor, no fabricated timestamps, full source materialization proof, per-version request-key receipts/replay before CAS and changed-hash conflict, plus operation/cutover and cleanup-scope transitions.
- PostgreSQL tests cover migration from A, preflight refusal without partial DDL, unique source job, per-version/index uniqueness, composite tenant scope, operation idempotency and concurrency. Use at least two simultaneous transactions for request, publication/retirement, source inserted behind a quiescence cursor, and final cutover races.
- Real Chroma HTTP tests use unique namespaces and deterministic embeddings with profiles of different models/dimensions. They prove that old and target collections remain distinct, embeddings are recalculated, exact IDs/hash metadata are read back, and cleanup of old collection does not delete the same version in the target. A bounded final probe can delete a provider ID only after exact SQL `VectorRecord` binding; an unknown ID fails safely.
- API tests use real JWT/test application dependencies and PostgreSQL for profile selection, tenant authorization, reindex status/retry, idempotent upload replay before changed-profile rejection, metadata-only after cutover, and safe errors.
- Worker tests instrument vector operations and session scopes: assert no SQL is open during provider/vector calls; exercise expiry, claims, generation/event fences, write success with lost ACK, raw failed delivery, target profile status changes, bounded source quiescence pages and catch-up. Final coverage uses a relational anti-join/`NOT EXISTS`, not a Python walk of every manifest. A partial disabled/failed BUILDING target is retained for retry and is not automatically cleaned.
- Publication retry tests use a PostgreSQL/Chroma attempt that has advanced its old-index cursor, then prove retargeting starts at ordinal0 on the ACTIVE target; they replay the accepted retry and deliver the old callback after retarget to ensure it cannot mutate the new generation.
- Search tests keep querying the old profile during copy, assert no gap during atomic cutover, reject wrong/stale index proof, use the current logical publication with a target reindex proof, and prevent sources retired or substituted during the operation from leaking.
- Cleanup tests use actual external vector IDs and prove target index unaffected; after `RETIRED`, delayed writers can only enqueue a compensating old-index cleanup and cannot reactivate or clean the target.
- Test profile embeddings are deterministic/local; no OpenAI paid endpoint, Twilio runtime, guest runtime, frontend, or general retention cleanup is in scope.

## Complexity Tracking

No constitution violations or extra project layers are planned. The two new concrete workflows are necessary because index-wide profile cutover and index-scoped deletion have different correctness scopes from A's per-version publication and cleanup.
