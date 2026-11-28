# Domain and Worker Contract — IMP-012-A publication

These are pure domain/application contracts. They do not import FastAPI, Pydantic, SQLAlchemy, Chroma, or an SDK. SQL repositories explicitly implement the protocols; composition injects them. Cases of use never commit or manage a session. HTTP providers own request transactions; worker operations use a short explicit `sessions.begin()` transaction before/after external I/O.

## Domain values

`PublicationJobStatus`: `queued`, `preparing`, `verifying`, `succeeded`, `failed`, `cancelled`.

`CleanupJobStatus`: `queued`, `processing`, `succeeded`, `failed`.

`PublicationBatch` binds a job, publication revision, exact version/index/profile, batch ordinal 0..63, and 1..32 `PublishedVectorInput` values. IDs and hashes are immutable. `PublishedVectorInput` contains the existing `external_vector_id`, the base draft metadata, publication metadata, base `metadata_hash`, and canonical `publication_hash`; it does not contain an embedding or text. The canonical publication hash explicitly includes the original `metadata_hash` value (for example as `base_metadata_hash`), because the existing `metadata_sha256` projection does not hash that field itself. `PublishedVectorSnapshot` validates the same ID/bindings and exact returned metadata. Its base projection must reproduce the original `VectorInput.metadata_hash`; its publication projection must reproduce `publication_hash` and `searchable=true`.

`PublishedVectorFilter` is server-built and includes tenant ID, active vector index ID, persisted embedding profile ID, `searchable=true`, current validity, and one of the applicable company/property/resource/service scopes. It cannot express removal of any mandatory predicate.

`PublishedSearchCandidate` contains only external vector ID, tenant/document/version/chunk/index/profile IDs, the safe metadata projection, and distance. It never contains text or a Chroma document.

## Small persistence ports

Use cases coordinate aggregate transitions, idempotency, outbox events, audit, and settlement explicitly. Persistence methods expose reads/projections and individual aggregate `add`/`save`; they do not accept a claim plus multiple old/new aggregates/events and do not implement workflow.

```python
class PublicationJobRepository(Protocol):
    async def get_by_request_key(
        self, *, tenant_id: UUID, document_id: UUID,
        client_request_key: UUID
    ) -> DocumentPublicationJob | None: ...

    async def get_for_update(
        self, *, tenant_id: UUID, job_id: UUID
    ) -> DocumentPublicationJob | None: ...

    async def get_for_version(
        self, *, tenant_id: UUID,
        document_version_id: UUID
    ) -> DocumentPublicationJob | None: ...

    async def list_nonterminal_for_document(
        self, *, tenant_id: UUID, document_id: UUID
    ) -> tuple[DocumentPublicationJob, ...]: ...

    async def get_ready_source_manifest(
        self, *, tenant_id: UUID, document_version_id: UUID,
        vector_index_id: UUID
    ) -> ReadySourceManifest | None: ...

    async def add(self, *, job: DocumentPublicationJob) -> None: ...
    async def save(self, *, job: DocumentPublicationJob) -> None: ...


class DocumentVectorCleanupRepository(Protocol):
    async def get_by_request_key(
        self, *, tenant_id: UUID, document_id: UUID,
        client_request_key: UUID
    ) -> DocumentVectorCleanupJob | None: ...

    async def get_for_update(
        self, *, tenant_id: UUID, job_id: UUID
    ) -> DocumentVectorCleanupJob | None: ...

    async def get_next_cleanup_batch(
        self, *, job: DocumentVectorCleanupJob, limit: int
    ) -> VectorCleanupBatch | None: ...

    async def has_claimed_vector_work(
        self, *, tenant_id: UUID, document_id: UUID,
        target_version_id: UUID | None
    ) -> bool: ...

    async def add(self, *, job: DocumentVectorCleanupJob) -> None: ...
    async def save(self, *, job: DocumentVectorCleanupJob) -> None: ...


class PublishedVectorIndexClient(Protocol):
    async def validate_existing_index(
        self, *, index: VectorIndex, profile: EmbeddingProfile
    ) -> None: ...

    async def publish_batch(
        self, *, index: VectorIndex, profile: EmbeddingProfile,
        records: tuple[PublishedVectorInput, ...]
    ) -> tuple[PublishedVectorSnapshot, ...]: ...

    async def verify_publication_manifest(
        self, *, index: VectorIndex, profile: EmbeddingProfile,
        expected: VerifiedPublicationManifest
    ) -> None: ...

    async def delete_and_verify_batch(
        self, *, index: VectorIndex, profile: EmbeddingProfile,
        external_vector_ids: tuple[str, ...]
    ) -> None: ...
```

The existing `DocumentRepository` owns both `Document` and `DocumentVersion` records; IMP-012-A adds its explicit `save_document(...)` method rather than inventing a separate `DocumentVersionRepository`. `TenantRepository`, `VectorIndexRepository`, `OutboxRepository`, and audit ports remain owners of their own records. The read-only operation-query port exposes the current publication projection and paginated combined publication/cleanup history, including effective outbox state; status GETs do not infer workflow or write. For mutations, use cases lock the tenant first, read/lock the target document, call `create`/`replace` for domain transitions, and explicitly add/save each aggregate and event through its owning port. Composition gives those adapters the existing request/worker transaction; the outbox event and business records commit or roll back together. A CAS predicate in a repository may protect one row write, but it cannot decide the whole publication workflow.

```python
class PublicationOperationQueries(Protocol):
    async def get_document_status(
        self, *, tenant_id: UUID, document_id: UUID
    ) -> DocumentPublicationStatus | None: ...

    async def list_document_operations(
        self, *, tenant_id: UUID, document_id: UUID,
        limit: int, cursor: OperationCursor | None
    ) -> OperationPage: ...
```

Its `DocumentPublicationStatus`, `PublicationOperation`, `OperationCursor`, and `OperationPage` projections are pure domain values in `knowledge/domain/publication.py`. Each operation stores `document_revision` from that exact job: `publication_revision` for publication or `retirement_revision` for cleanup. This is a historical snapshot and must not be replaced with the document's current `publication_revision`; cleanup retry uses its saved revision even if a newer publication has advanced the document. The implementation follows each nonterminal job's `current_event_id` through the existing `OutboxRepository.get(event_id)` to project effective outbox state without generic payload search or triggering retries/transitions. A job already settled as SQL `succeeded` remains succeeded if its worker ACK is later lost; outbox failure cannot undo committed publication/cleanup, and redelivery is a no-op.

`get_ready_source_manifest` is a read projection for the exact version/index, even when the IMP-011 `VectorIndex` row remains `BUILDING`. It proves source readiness only if the selected source job is raw `READY`, all expected vector records are `indexed`, the version's effective processing status is `ready`, and the current-generation verify event exists with outbox status `processed`. This prevents publication during the window after a job row becomes ready but before its final verification ACK, or while a draft verification retry is still current. Check this complete proof at request acceptance and final settlement. The external adapter separately proves the exact existing collection and every expected vector's final published manifest; only then may final settlement promote this exact index `BUILDING -> READY`, and (if there is no active index) `READY -> ACTIVE` in the same transaction. This does not claim all documents in that index were verified. IMP-012-A does not require exactly one job from `list_for_version`; it selects by the actual index and requires this verified ready manifest. Before B permits reindex work, it adds `kind=source/reindex`, a partial unique source-job constraint, and `get_source_for_version`; do not add B fields or profile cutover in A.

`get_next_cleanup_batch` is a bounded SQL projection. It returns at most `limit<=32` exact IDs and their one version/index bindings using the persisted keyset cursor. `has_claimed_vector_work` covers physical publication and ingestion `index_batch` claims for the exact document/version scope, not queued outbox events. The cleanup handler waits for those claims before selecting/deleting the next exact IDs; pending stale events later observe the terminal document/revision and ACK as no-op. The use case performs Chroma delete/readback outside SQL, then creates the next cursor/job state and outbox event explicitly in a new short transaction.

## Durable event contract

All payloads are JSON objects with `schema_version: 1`, `job_id`, and the current fence. They contain no source text, Chroma namespace, credentials, or vector list.

Normal continuation events use a deduplication key derived from `(job_id, revision, attempt_generation, stage, batch_ordinal?)`. A manual retry derives its first resumed event UUID deterministically from the fixed feature namespace plus `(job_id, retry_client_request_key)`. Its payload stores canonical `request_hash` and the new generation. A repeated retry calls `OutboxRepository.get(event_id)`: same hash returns the recorded generation/job; different hash conflicts. Subsequent continuation events use normal job/generation/stage deduplication keys. Insert/flush each next outbox event before saving its job `current_event_id` in the same transaction; update that pointer on every continuation and retry. GET and worker claim/fence checks follow only this current ID. The outbox event remains the retry-intent record, so no second retry-history table or generic outbox JSON lookup is added.

| Event | Payload additions | Effect |
|---|---|---|
| `knowledge.publish_batch.v1` | `publication_revision`, `attempt_generation`, `batch_ordinal` | Load the exact 1..32 rows for `batch_ordinal`; metadata-only update and exact readback; in one short SQL transaction advance the ordinal by **one**, enqueue/flush the next batch or verify event, set `current_event_id` to it, and save the job. |
| `knowledge.publish_verify.v1` | `publication_revision`, `attempt_generation` | Read back the complete <=2,048-record publication manifest; in a later short SQL transaction recheck `current_event_id`, current claim/fence and ready-source proof, then explicitly save target/old versions, document/index, job, audit, cleanup job, and outbox state. |
| `knowledge.cleanup_batch.v1` | `retirement_revision`, `attempt_generation`, `batch_ordinal` | Wait for claimed publication and IMP-011 `index_batch` work for the affected scope to exit; require `current_event_id`, revision/generation/ordinal to match; ensure its target version is still retired (or the whole document is terminal); select the next exact 1..32 IDs from one version/index pair; delete and verify absence; in a short SQL transaction advance the keyset cursor and ordinal by one, enqueue/flush a continuation event, set `current_event_id`, and save the job. A redelivery with an old ordinal is a no-op. |

The expected chunk count is known from the ready source manifest before the publication job is created. `DocumentPublicationJob.verify_event_id` starts null and is assigned to the publication-manifest verify event after all batches succeed; `current_event_id` starts at the first batch event and tracks every current stage/retry. Do not add a bidirectional check equating verify-event presence with expected-count presence; the count is required from job creation onward. Separately, `ReadySourceManifest` requires the IMP-011 `IndexingJob.verify_event_id` to have effective outbox ACK `processed` before publication acceptance and again at settlement. The publication verify handler checks its current claimed event/fence and external full-manifest result, then commits SQL `succeeded`; the later outbox ACK does not gate that already-committed success, and a redelivery after settlement is a no-op. A terminal failure of a current event makes a nonterminal job effectively retryable. Every event carries a worker attempt generation; an older claimed attempt cannot advance after a manual retry increments it.

Every vector adapter operation receives the persisted pure `EmbeddingProfile` next to `VectorIndex` and validates profile/model/dimension/metric/normalization locally without SQL. `validate_existing_index` opens only an already existing server-owned collection; each `publish_batch`, `verify_publication_manifest`, search `query`, and `delete_and_verify_batch` also calls `get_collection` for its operation. No publication, verify, search, or cleanup operation uses `get_or_create`. A missing collection is a sanitized `index_unavailable`/recoverable failure and cannot be treated as an empty ready index.

The worker handler timeout remains 20 seconds; the outbox lease remains 60 seconds. Opening and validating the existing collection is at most 2 seconds. `publish_batch` includes Chroma's internal preflight, update, and readback under a single 8-second timeout. Final manifest verification and delete+absence verification each have an 8-second total timeout. SDK errors are mapped to sanitized retry-safe/terminal use-case errors. A retry repeats the same stable IDs/cursor; it cannot advance SQL progress without exact external confirmation. If a stale publish observes an invalidated document revision after an external call, it creates exact-version follow-up cleanup with a deterministic idempotency key; SQL remains the eligibility gate even if Chroma accepted a request that could not be cancelled.

## Use-case outcomes

- `request_publication` returns an existing equivalent job for the same key/hash, conflicts on changed intent, rejects a non-ready/draft source or stale expected pointer/revision, and returns `reindex_required` before external work when profile/index differs from the current active index. If the immutable version already has a failed job under another key, reject a second initial job and direct the manager to explicit retry.
- `retry_publication` requires effective terminal outbox failure for the event referenced by `current_event_id`, current document publication revision, and expected attempt generation. `retry_cleanup` requires effective terminal failure for its `current_event_id`, the cleanup job's saved `retirement_revision`, expected attempt generation, and proof its exact target is still retired. A version-cleanup retry does not require equality with the document's latest publication revision, because a newer version may already be current; its exact version/index cursor and status/pointer checks protect that newer version. A raw aggregate may still read `preparing`, `verifying`, or `processing` after a crash; the outbox projection is authoritative for effective failure. Retry increments only the attempt generation, uses stable IDs/cursor, reconciles raw status, and adds a new current outbox event. An equivalent retry key/hash recovered by deterministic event ID returns the existing attempt; changed intent conflicts. `succeeded`, `cancelled`, or stale jobs cannot be retried.
- It requires current validity at acceptance and final settlement: `valid_from <= Clock.now() < valid_until`, null bounds open. A window that changes during external preparation prevents settlement; there is no schedule field or historical override.
- A failed external attempt leaves the prior published pointer intact and exposes sanitized job/outbox status. Retry the same immutable version through its existing job; a distinct new version uses a fresh idempotency key and current expected revision. A succeeded, `superseded`, or `archived` version is never published again.
- Final settlement is an application decision: it checks current claim, revision, expected pointer, target/source status, validity, current tenant/pilot/scope, and exact active index/profile. It is a no-op/cancel result if stale. It does not require the original uploader or accepted request actor to remain active after durable acceptance; actor membership remains in audit history.
- `retire_document` changes logical status/pointer, increments the fence, marks the sole current nonterminal publication job `cancelled`, and creates the durable cursor job/event and audit facts in one SQL transaction. This logically invalidates stale publication/indexing work; it does not mutate queued outbox rows or add a cancel-pending lookup. When consumed, those events observe the terminal document/stale revision and ACK as no-op. IMP-011 preflight and settlement reject a terminal/non-active document, so claimed index work cannot settle new records after retirement. Cleanup retries never change document/version publication state.

## Audit and redaction

Record actor membership, tenant, document/version, action, request key/hash, old/new pointer, revision, and final safe outcome. Do not persist query text in outbox/audit. Do not expose raw source text, path, file key, SDK response, host, or credentials in public job status or logs.
