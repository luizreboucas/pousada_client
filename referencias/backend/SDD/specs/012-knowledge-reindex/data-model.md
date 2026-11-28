# Data Model — IMP-012-B Reindexação e troca de perfil

**Implementation root**: repository parent of `SDD/`; code belongs in `../src/`, tests in `../tests/`, migrations in `../migrations/`.
**Prerequisite**: IMP-012-A integrated and converged before implementation.

This model extends the A schema without changing source content, the single logical publication fact, or hashes already stored for old indices. Names below are design names for review; the exact pure-domain and port signatures are frozen separately before implementation.

## 1. Existing entities read by B

### `EmbeddingProfile` (global, unchanged)

The complete persisted profile is immutable and contains provider, model/revision, dimensions, metric and normalization. A command explicitly supplies a `profile_code`. If it equals the code of the complete server-configured profile, composition may idempotently ensure/create that exact global record if absent. Other codes must already identify a persisted `ENABLED` profile. If an existing code has immutable contents that differ from server configuration, fail with conflict; never update or reactivate it. B never accepts model, dimension, provider, endpoint, credentials or a Chroma namespace from HTTP.

The target profile's state is checked at operation acceptance, each new catch-up/reindex start, and final cutover. Already accepted work may complete after `RETIRED`; no new catch-up is started under `RETIRED`. `DISABLED` prevents new external processing and readiness/cutover. Historical SOURCE provenance remains valid even if its old profile later becomes `DISABLED`; new processing uses only the enabled target profile.

### `Document` and `DocumentVersion` (unchanged logical identity)

The current pointer, logical publication status and existing `published_at` remain the authority for publication. Reindexing never changes the pointer, content, source/file, chunks, metadata, logical publication status or publication timestamp. The sole version-state exception is an exact full REINDEX proof for a fully materialized failed SOURCE: it may set only `DocumentVersion.processing_status=READY` and clear that processing error, while preserving SOURCE's historical status/error and all publication facts. A version with a current successful logical publication still has one `DocumentPublicationJob`; its historical index binding is not rewritten by B.

### `VectorIndex` (extended lifecycle)

Existing fields remain: tenant, profile, backend, environment, server-owned namespace locator, generation, status and timestamps.

Status lifecycle for a replacement:

```text
target: BUILDING -> READY -> ACTIVE
old:    ACTIVE -> RETIRING -> RETIRED
```

`failed` remains available for a target that never became ready. Add `retired` as a durable terminal status. A successful cutover keeps the existing partial unique constraint of one `ACTIVE` index per `(tenant_id, environment)`; the target and former active index change state in one SQL transaction while the tenant is locked. Generation is the next unused value for `(tenant_id, embedding_profile_id, environment)`, including `BUILDING`, `RETIRING`, `RETIRED` and `FAILED` rows. A failed or retired generation is never silently reused.

At most one cutover operation may be nonterminal per tenant/environment. A target index is explicitly bound to its operation and target profile; normal ingestion never selects a `BUILDING`, `RETIRING`, or `RETIRED` row.

## 2. `IndexingJob` with explicit source/reindex kind

`IndexingJob` continues to represent one exact document-version/index manifest. Add `kind` with persisted values `source` and `reindex`. Keep one logical SOURCE job per version and add exact target-index REINDEX jobs. SOURCE retains A's independently claimable extraction and batch-event projection; REINDEX is a sequential cursor workflow.

### Start-event union

The domain exposes a typed union instead of presenting one generic extraction field:

```python
IndexingJobStart = SourceStart(extraction_event_id) | ReindexStart(reindex_event_id)
```

- `source`: owns the current attempt's `extraction_event_id` of type `knowledge.extract.v1`; it runs the existing extraction/chunking path and may create multiple independent `knowledge.index_batch.v1` events. No single event is a truthful `current_event_id` for a source job.
- `reindex`: owns `reindex_event_id` of type `knowledge.reindex_batch.v1`; it starts from the immutable chunks already stored for the version. It has no extraction event, does not re-extract/re-chunk and never places a reindex event in `extraction_event_id`. Its sequential continuation has an exact `current_event_id` and batch ordinal.

Persistence stores the discriminant and separately named start-event references. A CHECK enforces the exact source XOR: `kind='source'` requires `extraction_event_id IS NOT NULL AND reindex_event_id IS NULL`; `kind='reindex'` requires `extraction_event_id IS NULL AND reindex_event_id IS NOT NULL`. Both start event references, verify event, and vector-record batch events use composite tenant-scoped FKs to outbox. `current_event_id` is nullable and is present only for sequential REINDEX. SOURCE keeps generation-bearing event payloads and their individual outbox claims; migration does not infer or backfill one current event from extraction, verify, or an arbitrary batch.

### Fields and invariants

| Field | Constraint / meaning |
| --- | --- |
| `kind` | `source` or `reindex`; immutable after creation. |
| `document_version_id`, `vector_index_id` | Exact tenant-scoped version and target index. The index profile is the only embedding profile for this job. |
| `generation` | Positive worker generation; independent of the `VectorIndex.generation`. |
| `start_event` | Typed union above. Its `event_type` must match kind; no fabricated extraction event for reindex. |
| `current_event_id` | Null for SOURCE; for REINDEX, exact tenant-scoped sequential continuation event, atomically advanced with the cursor. SOURCE effective state continues to use A's extraction/verify/batch event projection and bounded claim lookup; it is not collapsed to one arbitrary event. |
| `verify_event_id` | Exact source or reindex manifest-verification event; current event must match it at verification. |
| `expected_chunk_count` | 1–2048. For SOURCE it becomes known after extraction; for REINDEX it is known at creation from stored chunks. |
| `indexed_chunk_count` | Zero until the complete external manifest is verified; then equals expected count. |
| retry fields | Key and SHA-256 request hash are both null or both present. REINDEX retry reuses exact job/target/chunks and confirmed records. A SOURCE retry without records/claims may change index only under the explicit no-record retarget rule; it increments generation and creates a fresh extraction event. |
| execution timestamps/status/error | Preserve A CHECK/domain invariants for queued/started/terminal statuses, ordering and safe error codes. `reconstitute` preserves persisted facts. |

Constraints:

- Exactly one SOURCE job per `(tenant_id, document_version_id)`, protected by a partial unique index where `kind='source'`.
- At most one job of any kind per `(tenant_id, document_version_id, vector_index_id)`, retaining A's pair uniqueness. This makes SOURCE or REINDEX proof for one version/index unambiguous and prevents duplicate records.
- A target profile/index mismatch, wrong event kind, wrong generation, wrong verify ACK, missing chunk, future job, or wrong tenant never proves readiness.
- `get_source_for_version` returns only the one SOURCE job; `get_for_version_index`/explicit kind lookups return exact work for a requested pair. `list_for_version` may return multiple rows and is not a one-row contract.
- `current_event_id` is required only for `kind='reindex'`; it is null for SOURCE. REINDEX ordinal and expected chunk count use their own CHECKs and start-event type.
- Before B migration, preflight confirms legacy A job/event facts can be mapped without guessing. It sets existing jobs to `source`, preserves their IDs and current extraction reference, and leaves `current_event_id` null. It does not choose a batch event or backfill a pseudo-current event. Ambiguous legacy source/event state fails before migration changes schema with repair guidance.

### SOURCE quiescence and origin materialization proof

The campaign has a `QUIESCING_SOURCES` phase after its bounded published-version pages. It scans SOURCE jobs bound to the old index by stable job-ID keyset pages of at most32. Each page uses a short tenant-first transaction; active outbox claims prevent fencing and cause a later page/check event. No tenant lock is held during external I/O, claim-expiry wait or an unbounded scan.

- A SOURCE `QUEUED` job with `started_at IS NULL` and no active claim may be marked `CANCELLED` with `started_at` still null and factual `finished_at`; the old pending extraction event is terminally fenced. The system never writes a made-up start time.
- `CANCELLED` is an internal job state, not a `DocumentVersion.processing_status`. A version projected from a fenced/cancelled SOURCE stays non-ready and is exposed as safe `FAILED`/`reindex_required` until a new physical proof is READY; no public DTO emits an unsupported `cancelled` processing status.
- A SOURCE that becomes `READY` or `FAILED` remains that historical state. A currently nonterminal SOURCE with a claim cannot be cut over or cleaned until the claim drains/expires and the event is fenced. A late callback carries physical index/generation/event from its prepared work and cannot change a newer generation.
- If an explicit retry finds no persisted chunks, no `VectorRecord` rows and no active claims for this source job, a queued-never-started/cancelled or effectively failed recoverable SOURCE may retain its already-persisted logical job ID, move to the ACTIVE index, increment generation and create a fresh `knowledge.extract.v1` event. That existing ID is authoritative on later attempts; do not recompute it from the mutable target index in `_job_identity` or extraction-handler validation. Each prepared attempt captures its old target/event and generation fences stale callbacks. It must not synthesize `started_at`; ordinary parser failures without valid source materialization retain A's recovery semantics. Partial chunks are not retargeted.
- If extraction ACK is `processed`, `expected_chunk_count` and parser/chunker versions are persisted, and exactly that many `DocumentChunk`s exist for the same tenant/version with ordinals `0..count-1`, deterministic stable IDs and recomputed content hashes, the immutable origin is fully materialized. A failed SOURCE with this proof is recovered through a distinct REINDEX job only when the ACTIVE index differs from the SOURCE physical index. SOURCE remains `FAILED`; old vector rows/FKs remain attached to their old index. REINDEX final proof may set only `DocumentVersion.processing_status=READY` and clear its processing error; content, metadata, parser/chunker facts, publication pointer/status/revision and `published_at` remain unchanged. If SOURCE already belongs to the ACTIVE index, pair uniqueness prevents a second job: use explicit retry of that SOURCE. A partial/inconsistent chunk set or unverifiable extraction event never proves READY.

Public projections expose the historical SOURCE status and its safe source error separately from active-index physical proof/status and logical publication status. Each job status includes kind and physical index identity where applicable; no endpoint selects an arbitrary row from `list_for_version`.

### `DocumentVersionReindexRequest` — immutable idempotency receipt

An explicit per-version HTTP request has a client key even when a bulk campaign already created the exact physical job. A small immutable receipt maps each accepted request to that unique job; it is not a second processing job or generic workflow aggregate. It exposes typed create/reconstitute factories for the repository lifecycle checks.

| Field | Constraint / meaning |
| --- | --- |
| `tenant_id`, `client_request_key` | Unique tenant-scoped request identity. |
| `request_hash` | Canonical SHA-256 over document/version, expected active index, and target profile/index identity; same key/different hash conflicts. |
| `indexing_job_id` | Composite tenant FK to the exact SOURCE/REINDEX job returned for the accepted request. Multiple receipts may point to one unique `(version,index)` job. |
| `accepted_generation` | Positive generation observed at acceptance; replay returns it even if that job has since advanced or retried. |
| `created_at` | Factual request acceptance time; no update or synthesized time on replay. |

Lookup by tenant/key happens before active-index CAS, profile state or current job status checks. A successful exact-pair no-op or campaign-created job may be mapped to a new request key only after validating the requested intent; its receipt preserves this request's hash and accepted generation. Retry keys remain separate on the processing job.

## 3. `VectorRecord` (same logical key, one row per physical index)

Existing record columns remain: tenant, chunk/version, vector index, indexing job, external vector ID, batch event, content hash, metadata hash, sync status, indexed time and error.

- The existing unique `(tenant_id, document_chunk_id, vector_index_id)` key allows one physical record per chunk/index, whether its job is source or reindex.
- The job FK must match tenant, version and index; the chunk must belong to the same version; the index must be the job's exact target.
- Reindex creates new rows for the new index using new embeddings calculated from the immutable chunk text under the target profile. The new base `metadata_hash` is computed with that target index/profile projection. Old-index rows and their base hashes are not updated or reused as a target manifest.
- For a published version, target publication metadata/hash is computed from the target record's new base hash and the existing successful publication's logical revision. No second successful publication job or `published_at` rewrite is permitted.
- An already READY source/reindex job for the exact target pair is returned as existing proof; a queued/running job is resumed/replayed; a terminal failure requires explicit retry. No code path creates another job or duplicate records for that pair.

### Failed publication retry after an index cutover

The existing one-per-version `DocumentPublicationJob` remains the unique logical intent/result. A `SUCCEEDED` row is never retargeted. An effectively `FAILED`/`UNCERTAIN` row may change its physical `vector_index_id` only through explicit retry, when the publication revision, expected pointer, and job generation are still current and the same version has a REINDEX job `READY` with verify ACK `processed` on the current ACTIVE target index/profile.

That retry preserves publication job ID, original client request key/hash and `publication_revision`, and audits `from_index`/`to_index`. It increments `attempt_generation`, resets the physical batch ordinal to zero, clears the old-index `verify_event_id`, and reexecutes the complete destination metadata/readback. Replaying an accepted retry returns its original accepted generation even if the job later advances. Old prepared events retain their original physical index ID; after retarget they cannot fail the job or advance its current cursor/generation. A late old write may enqueue compensation only for the old index. A second publication job is never created.

## 4. `VectorIndexReindexOperation` — full tenant/environment cutover

One durable operation owns a full switch to one target index. The target `VectorIndex` is created in `BUILDING` and its persisted profile is the explicitly requested target profile.

| Field | Constraint / meaning |
| --- | --- |
| `id`, `tenant_id` | Stable aggregate identity and tenant root. |
| `target_vector_index_id` | Required FK to exactly one target `BUILDING` index; unique across operations. Profile/environment/generation are derived from that persisted index. |
| `expected_active_vector_index_id` | Required tenant-scoped FK to the active index observed at acceptance; final settlement requires it still be active. |
| `environment` | Persisted value copied from the target index. Composite tenant/index/environment FKs prove target and expected-active indices share this value; partial uniqueness uses this column, not an ORM-only derived attribute. |
| `client_request_key`, `request_hash` | Tenant-scoped idempotency. Same key/hash replays the operation; same key/different hash conflicts. Hash covers the target profile and expected active index. |
| `status` | `queued`, `copying`, `quiescing_sources`, `catching_up`, `succeeded`, `failed`, `cancelled`. Only a successful final transaction marks success. A failed but retryable campaign retains its target and confirmed progress. |
| `attempt_generation`, `current_event_id` | Positive generation and exact tenant-scoped continuation/retry event. Terminal outbox failure is visible; a successful SQL cutover is not undone by lost ACK. |
| `last_document_id`, `last_source_job_id` | Nullable keyset cursors for bounded publication enumeration and source quiescence. Each page is at most32 rows; resetting a catch-up sweep does not scan an unbounded set under one lock. They never represent vector data or source text. |
| `event_sequence` | Monotonic durable wake/fence sequence. Publication/retirement/reindex triggers coalesce into a fresh continuation without clearing the committed page cursors or losing child-job fanout. A stale page can commit progress only if its sequence and cursor still match; otherwise it schedules/acknowledges the newest durable continuation without overwriting progress. |
| `started_at`, `finished_at`, `last_error_code` | Persisted factual timestamps and safe allowlisted terminal error; CHECKs align status and timestamps. |
| common audit/timestamps | Tenant-scoped event/audit facts; `updated_at >= created_at`. |

Constraints and flow:

- Unique `(tenant_id, client_request_key)` and one nonterminal operation per `(tenant_id, environment)`; composite FKs bind persisted environment to target/expected-active index rows.
- Target profile is resolved by explicit `profile_code`. A code matching the complete server-configured profile can be idempotently ensured/created; another code must already be globally persisted and ENABLED. Existing immutable records are never modified/reactivated. Target index generation is next-unused for profile/environment; namespace is server-generated and unique.
- Scheduler pages at most32 current published document/version pairs per event; it creates or reuses exact `(version,target-index)` reindex jobs and advances the cursor in the same SQL/outbox transaction. It also pages SOURCE work on the old index in bounded quiescence events.
- Every child must reach raw READY with all expected target records and its verify event ACK `processed`. A parent check locks the tenant and uses a relational `NOT EXISTS`/anti-join coverage query over current pointers, unique logical successes and exact target READY/ACK proofs. It does not load/iterate every published version or chunk manifest in Python under one tenant lock. If coverage is incomplete it queues/catches up and leaves the old index ACTIVE; if exact coverage and source quiescence hold, it swaps atomically. A publication/retirement during copy therefore cannot leave a current pointer without target proof.
- A publication/retirement/reindex child trigger increments `event_sequence` and durably requests a campaign continuation. Event coalescing preserves phase and both keyset cursors; committed page advances and child outbox fanout are atomic. If a stale page loses its sequence/cursor fence, the newest continuation observes the committed cursor or repeats idempotently from the old cursor; no wake may silently replace an unprocessed page.
- No “one current set hash” is treated as proof without its per-version physical manifests. Historical/noncurrent versions do not block the cutover; any stale target vectors remain ineligible and are removed by exact cleanup.

## 5. `IndexVectorCleanup` — index-scoped physical cleanup

This is a separate aggregate, port and persistence model from A's `DocumentVectorCleanupJob`, whose scope is one version/document/index.

| Field | Constraint / meaning |
| --- | --- |
| `id`, `tenant_id`, `vector_index_id` | Stable ID and required tenant/index binding. `scope_kind='index'` requires the index be non-ACTIVE; `version_on_index` may target an ACTIVE index only while that exact version is proven noncurrent/invalid. |
| `scope_kind` | `index` or `version_on_index`; CHECK makes the scope explicit. |
| `document_version_id` | Null only for `scope_kind='index'`; required and tenant/version-bound only for `scope_kind='version_on_index'`. This is a typed two-case scope, not a generic list of nullable targets. |
| `client_request_key`, `request_hash` | Deterministic idempotency for old-index retirement or late-writer compensation. Distinct writer claim/generation/event facts distinguish physical effects. |
| `status`, `attempt_generation`, `next_batch_ordinal`, `last_vector_record_id`, `current_event_id` | Durable bounded delete cursor and retry fence. Batch is at most32 exact IDs; event pointer moves atomically with cursor. |
| `writer_aggregate_type`, `writer_indexing_job_id`, `writer_publication_job_id`, `writer_physical_vector_index_id`, `writer_event_id`, `writer_generation`, `writer_claim_token` | Optional typed evidence for a late-write compensation. Writer kind is `indexing_job` (SOURCE/REINDEX) or `publication_job`; two nullable ID columns have real composite tenant-scoped FKs to their respective tables; an XOR CHECK requires exactly the column selected by the discriminant (or both null for a non-compensating intent), and captured physical index/event/generation/claim form one exact origin tuple. They are not an instruction to mutate that writer job. |
| `started_at`, `finished_at`, `last_error_code` | Persisted execution facts and safe terminal error; status/time CHECKs. |

`scope_kind='index'` is used after successful cutover for the entire former index and for compensation after a writer lands in a RETIRED index; this scope is forbidden while the index is ACTIVE. `scope_kind='version_on_index'` may target an ACTIVE index only after proving the version is terminally ineligible and the exact writer job/event/generation is fenced with no accepted retry/claim that can still write. Merely being a DRAFT or absent from `current_published_version_id` is insufficient: a READY or retryable draft and exact-pair retry remain valid and their records must not be deleted. It may also target an old index. An entire-index job may mark an old `RETIRING` index `RETIRED` after all IDs are absent; a compensating job on an already `RETIRED` index leaves that status unchanged. Neither case touches a different index. The job waits for physical claims known to the database for the exact scope. A partially written target from a retryable/disabled operation is not an old-index cleanup target and is never automatically deleted; explicit abandoned-target cleanup is outside B.

After the SQL cursor is exhausted, a bounded external probe returns at most one candidate ID using the persisted namespace and typed scope, without documents/embeddings. The worker must look that ID up by `(tenant_id, vector_index_id, external_vector_id)` in `VectorRecord` and verify the optional version scope before deletion. An ID without matching SQL record is an `index_cleanup_mismatch`; it is not authority for arbitrary provider deletion. A known late record behind the cursor can be deleted exactly and followed by another bounded SQL sweep. Whole-index cleanup success means no scoped ID was observed at its final probe instant; a later remote write creates another compensation intent and does not invalidate the recorded observation or reactivate the index.

Constraints: request key is unique per tenant and each cleanup intent key/hash includes its exact scope plus writer claim/event/generation when compensating; distinct late effects coexist. Do not impose one nonterminal cleanup per index: a late write can occur after another cursor passed its location, and each exact delete is idempotent. FKs bind tenant/index/version/writer/outbox. An index-scope target has no document/version FK; a version-scope target has the exact tenant/version. No A cleanup row is broadened or converted into this new aggregate.

## 6. Retrieval and logical publication projection

For a candidate to reach the final search result, the relational snapshot must prove:

1. The `Document.current_published_version_id` names the target version, and its logical publication record is the unique successful publication for that version; its historical `vector_index_id` may be the old index.
2. The active `VectorIndex` row matches tenant/environment and its persisted profile; that profile permits read of the active index.
3. The version has a `READY` SOURCE or REINDEX job for that exact index/profile. Its exact verify event has processed ACK, expected and indexed chunk counts match, and all candidate `VectorRecord`s are linked to the same version/index/job and expected hashes.
4. The per-index publication hash is recalculated from the target record's base hash and the unchanged logical publication revision. Document validity, scope, and catalog checks from A remain enforced.

Search never selects an arbitrary job from a multi-row version list, trusts a successful publication bound to the old index as target proof, or returns text before final current-pointer/index/profile/provenance validation. In-progress target rows on `BUILDING` are not queryable because search always resolves only the single `ACTIVE` index.

## 7. Migration 0019 and lifecycle

The B migration follows the latest accepted A schema (`0018` and application contract). It must:

1. Preflight one source job per version and exact source event typing plus tenant/index/version/event bindings. Do not backfill `current_event_id` for SOURCE because A can have independent simultaneous batch events. If a legacy row is ambiguous or cannot satisfy B constraints, fail with corrective guidance before altering schema.
2. Add source/reindex kind and event-union persistence, add `cancelled` job status with CHECKs that allow a queued never-started SOURCE to retain `started_at IS NULL`, and backfill old jobs to `source` preserving all identifiers, timestamps, hashes, record links and statuses; add source partial uniqueness and the exact version/index uniqueness guard. Add immutable per-version request receipts with tenant/request-key uniqueness, exact job FK and accepted generation.
3. Add `retired` to vector index status constraints while preserving one ACTIVE `(tenant, environment)` and all profile/environment/generation uniqueness.
4. Add the request-receipt, reindex-operation and index-vector-cleanup tables with composite tenant FKs, typed scope/kind CHECKs, outbox current-event constraints and scoped idempotency. Cleanup requests with distinct writer identities coexist; do not add a single nonterminal-cleanup-per-index uniqueness rule.
5. Support downgrade/re-upgrade preserving old index records, logical publication job, pointer/status and dates. Downgrade must not silently drop active cleanup/reindex effects; it either requires terminal/no-B data preflight or refuses with safe guidance.

All new aggregates expose explicit `create(...)` and `reconstitute(...)`; reconstitution restores persisted IDs, event IDs, cursor, statuses and dates without generating a new event/time. `IndexingJob.create(...)` takes the typed start-event union; `create_source(...)`/`create_reindex(...)` may only be typed conveniences. Include new aggregates in `tests/architecture/test_lifecycle.py`.
