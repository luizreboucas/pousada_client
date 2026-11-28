# Data Model — IMP-012-A

This model extends the seven IMP-011 knowledge aggregates and its PostgreSQL schema. Domain aggregates and values stay pure; SQLAlchemy models and mappers remain in infrastructure. Main aggregates have explicit `create(...)` and `reconstitute(...)` factories. Mappers reconstitute persisted state without UUID/time generation. The detailed public types and adapter methods are in [contracts/publication.md](contracts/publication.md) and [contracts/search.md](contracts/search.md).

## Existing entities used unchanged

- **DocumentVersion** remains immutable in source, content hash, scope, category, language, free metadata, validity, request identity, and processing result. Its existing `publication_status` remains `draft | published | superseded | archived`; ingestion creates only drafts. Add nullable `published_at timestamptz`; it is null before first publication, set once on publication, and preserved when later superseded/archived. Migration does not manufacture a timestamp from `created_at`: a pre-existing `published` or `superseded` row without trustworthy publication-time evidence fails preflight with explicit repair guidance. The initial IMP-011 database contains only drafts. A metadata edit creates a new draft version. Source type for a version is derived from the required XOR of `file_id` and `source_text`, never from the document's initial `source_type`.
- **DocumentChunk** remains the authoritative text/locator for a source reference.
- **IndexingJob** and **VectorRecord** remain ingestion records. Their source manifest, `searchable=false`, `metadata_hash`, and uniqueness are unchanged. A publication read does not mark an ingestion job ready or mutate vector records.
- **EmbeddingProfile** and **VectorIndex** keep their persisted immutable profile/namespace bindings. `ACTIVE` means this tenant/environment is selected for search. IMP-011 leaves indexes `BUILDING` even after a source verify ACK; do not blanket-promote existing rows. A publication can promote only the exact index whose source manifest and external publication manifest were both proved. That status transition does not assert every document in the collection was verified.

`ReadySourceManifest` is a read projection, not a new aggregate. For the exact version/index it requires raw source `IndexingJob.status=ready`, `indexed_chunk_count == expected_chunk_count`, every vector record `indexed`, effective version processing status `ready`, the current-generation `verify_event_id`, and that outbox event `processed`. A raw `READY` job before ACK is insufficient. The index may still be `BUILDING`. The projection is checked both when publication is requested and immediately before SQL settlement, so a current-generation draft verification retry cannot race publication. The external adapter then proves the exact existing collection and publication manifest before any index status promotion.

## Metadata-only version creation

The metadata-version request is a complete snapshot, not a partial update. It locks the document and compares `expected_current_version` to the latest version number (not `current_published_version_id`). It takes the source only from that locked latest version and requires effective processing `READY`, its exact source/index/profile manifest with current verify ACK `processed`, and a ready same-tenant private upload when the source is a file. Queued or failed source work is not retried as a side effect. The request's omitted nullable fields resolve to explicit `None`, and omitted/empty `metadata` resolves to `{}`; prior metadata is not silently inherited.

The exact source `IndexingJob`'s persisted index/profile is used without a Settings lookup or fallback. The profile must be `ENABLED` for new processing; a `RETIRED` profile is usable only for its already-active index and already-pinned accepted jobs. If an active tenant/environment index exists and differs from the source index/profile, reject with `reindex_required` before creating the version or job. Otherwise create a draft version and normal source processing job at that persisted index/profile. Re-extract and re-embed this new version through the existing pipeline; do not copy chunks/vectors or invent embedding reuse. Reuse the server-owned canonical manual text or private file association; never accept an arbitrary client `file_id` or source text.

## Changed entity: Document

Add `publication_revision bigint NOT NULL DEFAULT 0 CHECK (publication_revision >= 0)`.

`publication_revision` is a per-document monotonic fence for new publish and retirement intent, not the revision of the currently published source. It increments in the tenant/document transaction whenever a new intent invalidates earlier work. A publisher can settle only when its saved revision still equals the document revision and its expected current pointer still matches. Equivalent idempotent retries return the existing job and do not increment the revision. The existing `current_published_version_id` remains authoritative and is switched in the same transaction as target/previous version states. Archival/deletion clears it immediately. The existing composite FK continues to require the pointer's document and tenant to match.

While a replacement is pending or fails, search must continue validating the prior pointer through its own `DocumentPublicationJob(status='succeeded')` and that job's logical `publication_revision`. Do not require candidate publication revision to equal the document's latest intent fence. Publication success is unique for `(tenant_id, document_version_id)`, independent of index; A never republishes a succeeded/superseded/archived version. In B, reindexing reuses the successful publication job as logical eligibility proof and the active-index source/reindex job plus vector manifest as physical-presence proof. B recomputes the per-index `publication_hash` from the same successful publication revision and the new index/profile; it does not create a second publish success.

`source_type` remains an initial-origin field for compatibility. Queries and new-version construction derive current/version origin from `file_id` versus `source_text`.

## New aggregate: DocumentPublicationJob

One durable job represents one explicit attempt to publish one document version into one vector index. It is not a generic task or batch framework.

| Field | Type | Rule |
|---|---|---|
| `id`, `tenant_id`, `document_id`, `document_version_id`, `vector_index_id` | UUID | Composite FKs enforce same tenant/document/version/index scope. |
| `publication_revision` | bigint | Positive fence allocated by the initiating document transaction. |
| `expected_current_version_id` | UUID or null | Pointer observed by the manager; final settlement requires exact equality. |
| `client_request_key` | UUID | Idempotency key scoped to tenant/document. |
| `request_hash` | lowercase SHA-256 text | Covers action, target version/index, expected pointer/revision, and canonical intent. |
| `status` | enum text | `queued`, `preparing`, `verifying`, `succeeded`, `failed`, or `cancelled`. |
| `attempt_generation` | positive integer | Starts at 1; explicit retry after terminal failure increments this worker fence without changing the logical publication revision or vector IDs. |
| `expected_chunk_count` | integer | 1..2,048, copied from the ready source manifest. |
| `next_batch_ordinal` | integer | Starts at 0 and advances by exactly one after each confirmed batch. Batch `n` selects chunk ordinals `[n*32, (n+1)*32)`; the final batch may be shorter. No batch table. |
| `verify_event_id` | nullable UUID FK to outbox | Starts null; final manifest verification event is assigned after all batch metadata updates and remains the source proof ACK. |
| `current_event_id` | UUID FK to outbox | Points to the currently queued/claimed continuation event (initial batch, later batch, or final verify); every continuation/retry updates it atomically with the job. The outbox event is inserted/flushed before the job FK is saved in the same SQL transaction. |
| `created_at`, `updated_at` | UTC timestamp | Required lifecycle timestamps. |
| `started_at`, `finished_at` | UTC timestamp or null | Durable progress/audit facts. |
| `last_error_code` | safe code or null | No raw SDK response, URL, token, or source text. |

Unique `(tenant_id, document_id, client_request_key)` protects equivalent intent, and unique `(tenant_id, document_version_id)` keeps one logical publication job for that immutable version across automatic/manual retries. A matching key/hash returns the same job; a mismatch conflicts. `current_event_id` is the only event used to project the job's current effective outbox state, so a failed prior event cannot mask a retry or later continuation. A partial unique constraint allows at most one current nonterminal publish job per document. A succeeded job is therefore unique per version, independent of index; reindexing in B uses the reindex job, not another publication job. A new initial publish request for a version that already has a failed operation conflicts and points to the explicit retry route. `expected_chunk_count` is required when the job is created from a ready source manifest; `verify_event_id` is assigned only at the last batch. Do not encode a bidirectional equivalence between count and verification-event presence. The job's outbox event/claim token, document revision, expected pointer, and exact active-index/profile are all checked before settlement. Terminal outbox state projects to effective failure without a read-side write.

## New aggregate: DocumentVectorCleanupJob

A durable cleanup cursor handles replacement of a version or retirement of a document. The HTTP command creates the job and revokes SQL eligibility in one transaction; it never loads a whole document's versions or vector IDs.

| Field | Type | Rule |
|---|---|---|
| `id`, `tenant_id`, `document_id` | UUID | Same-tenant composite FKs. |
| `target_document_version_id` | UUID or null | A version ID cleans that version only (replacement); null cleans all versions for a retired/deleted document. |
| `retirement_revision` | bigint | Document revision at cleanup creation; fence captured in the immutable cleanup intent. A version-scoped cleanup may continue after later document revisions if its exact version remains retired and not current. |
| `client_request_key` | UUID | Idempotency key scoped to tenant/document/action. Internal replacement cleanup uses a deterministic server-generated key. |
| `request_hash` | lowercase SHA-256 text | Covers action, target scope, and retirement revision; same key/different hash conflicts. |
| `cursor_document_version_id`, `cursor_vector_index_id` | UUID or null | Last exact version/index pair processed. |
| `cursor_chunk_ordinal` | integer or null | Last deleted chunk ordinal in that exact pair. Keyset order is `(document_version_id, vector_index_id, chunk.ordinal)`. |
| `next_batch_ordinal` | integer | Starts at 0 and increments by one after confirmed delete/readback. Each event carries its expected ordinal so an old ACK replay cannot advance the cursor again. |
| `status` | enum text | `queued`, `processing`, `succeeded`, or `failed`. |
| `attempt_generation` | positive integer | Starts at 1; explicit cleanup retry increments this worker fence and resumes the same cursor. |
| `current_event_id` | UUID FK to outbox | Points to the current queued/claimed cleanup continuation. Every continuation/retry updates it atomically with the job; insert/flush the outbox event before saving this FK in the same SQL transaction. |
| `created_at`, `updated_at` | UTC timestamp | Required lifecycle timestamps. |
| `started_at`, `finished_at` | UTC timestamp or null | Progress timestamps. |
| `last_error_code` | safe code or null | Visible sanitized terminal failure. |

Unique `(tenant_id, document_id, client_request_key)` protects logical retirement intent; the explicit cleanup repository lookup by that key returns the same cleanup job for an equal hash and conflicts on a changed hash. `current_event_id` identifies its current event for effective status/claim checks without a generic outbox payload search. User retirement keys come from the request; replacement/stale-publication follow-up cleanup uses a deterministic UUID derived from the exact document/version/index/revision/job batch so replay returns the same job. A cleanup retry reuses the job/cursor and uses the shared outbox deduplication key to preserve its retry request key/hash. Cleanup identity includes exact version/index records from its cursor, so deleting an archived document cannot reach vectors for a later document/version. An archived/deleted document is terminal in A; restoring or editing it back to active is rejected. A manager may create a distinct active document/version from a still-ready private source only through a new authorized command; old cleanup remains scoped to the old document identity.

Each event handles at most 32 IDs from one version/index pair, selected from relational `VectorRecord`/`DocumentChunk` rows. The query uses a stable keyset cursor; deletion uses those exact external IDs and is idempotent. Cursor advance and continuation event are committed atomically after Chroma confirms deletion/readback. The cleanup handler waits until physically claimed publication and IMP-011 ingestion `index_batch` work for the affected scope has exited (`has_claimed_vector_work`). Retirement logically invalidates stale publication/indexing work and marks the sole current nonterminal publication job cancelled; it does not mutate pending outbox rows or scan event payloads. When consumed, stale pending events see the terminal document/revision and ACK as no-op. Ingestion preflight/settlement refuses to create or settle records for a terminal/non-active document. A stale publisher/indexer schedules exact-ID cleanup after it observes the changed fence. A request already accepted by Chroma cannot be cancelled by PostgreSQL; therefore deletion/readback proves absence only at its observation instant. PostgreSQL pointer/status checks remain the hard eligibility gate and prevent uncertain residual vectors from returning text. It never deletes an entire collection.

Automatic outbox retries keep the same attempt generation and stable job/cursor. `current_event_id` always identifies the exact event whose effective outbox state projects current progress/failure; readers use the existing `OutboxRepository.get(current_event_id)`, not a generic JSON/payload search. An explicit retry after effective terminal failure of that current event increments `attempt_generation`, even if a crash left the raw job status at `preparing`, `verifying`, or `processing`. It enqueues the unfinished stage with a persisted retry key/hash, updates `current_event_id`, and reconciles raw job status atomically. Once a job has been committed `succeeded`, a later lost ACK cannot change it to failed and a redelivery is a no-op. The retry does not increment `publication_revision`; a concurrent publish/retire fence still cancels it.

For document-wide retirement, `document.status=archived|deleted`, pointer clearing, changing a currently `published` version to `archived` (while preserving `published_at`), revision increment, logical invalidation of obsolete work, cancellation of the sole current nonterminal publication job, audit, and `DocumentVectorCleanupJob` creation commit atomically. Pending outbox events are not updated; their handlers observe the terminal fence and ACK them as no-op. Historical document/version rows and private files remain for retention policy IMP-017. A cleanup failure leaves the relational revocation intact and visible.

## Active vector index invariant

Change the partial unique constraint on `vector_indexes` from `(tenant_id, embedding_profile_id, environment)` to `(tenant_id, environment)` where `status='active'`. Before creating the new constraint, migration code checks for tenants with multiple currently active rows and fails with safe remediation guidance rather than choosing/deactivating one silently. Do not blanket-backfill `BUILDING` rows. After the exact source `ReadySourceManifest`, per-batch readbacks, and complete external publication manifest all pass, final SQL settlement may promote only that source's index `BUILDING -> READY`; this is not proof that every source in the collection is complete. If no active row exists, the same transaction immediately promotes the proven index `READY -> ACTIVE` with pointer settlement. Add `VectorIndexRepository.get_active(tenant_id, environment)` and keep existing profile/index detail reads. A different index/profile while an active row exists returns `reindex_required`; IMP-012-A does not switch profiles.

The active index's saved `embedding_profile_id` selects the query provider/model/dimensions. Settings for future ingestion do not alter it. A retired but pinned profile remains usable for its existing active index; a disabled profile blocks new publication and retrieval. The index row is constrained to one active selection, not one per profile.

## Publication metadata projection

No publication fields are stored in `VectorRecord`. The Chroma publication projection for each existing external vector ID contains flat scalar values for:

- the existing tenant/document/version/chunk/index/profile IDs and content hash;
- `searchable=true`, `metadata_hash` (unchanged base ingestion hash), a versioned `publication_hash`, and publication revision;
- category/language, scope kind and present scope IDs;
- integer `valid_from_epoch_us`/`valid_until_epoch_us`, using `0` to represent an absent endpoint and exact UTC epoch microseconds for present endpoints.

The canonical publication-hash object explicitly includes the original base `metadata_hash` field (for example under the key `base_metadata_hash`), plus all publication fields and their exact bindings. The existing `metadata_sha256` calculation ignores the `metadata_hash` field itself, so it cannot be used as the publication hash input without that explicit inclusion. A `PublishedVectorSnapshot` strips publication-only fields, projects `searchable=false`, and validates the original draft `metadata_hash`; it then validates `publication_hash` independently. Optional fields are omitted, never stored with null values. Caller free metadata remains in `DocumentVersion.metadata`, uses the existing 32-entry/64-character-key validation, and is filtered in PostgreSQL after bounded Chroma retrieval.

## Search-only values (not persisted aggregates)

- **AuthorizedSearchContext**: immutable tenant, actor/membership, auth version, issued/expiry facts, selected active property, and current index/profile IDs. It contains no bearer token or client-selected namespace.
- **KnowledgeSearchQuery**: normalized question stored as a pure string with `repr=False`, optional verified property/resource/service context, category/language filters, bounded exact-match free metadata filters, and a result ceiling 2..20 (two are needed for conflict witnesses). Caller tenant/index/profile/searchable/namespace or historical-time filters are not representable. The question may enter this value for embedding but is never logged; bearer tokens, HTTP/SDK objects, and Chroma types do not enter domain values.
- **PublishedSearchCandidate**: external vector ID, bound chunk/version/index IDs, publication hash/revision metadata, and distance; never text. SQL validation associates its logical revision with the unique succeeded publication job for the document's current pointer and recomputes the per-index publication hash from the active profile/index. IMP-012-B additionally requires a ready source/reindex manifest for the active index as physical-presence proof.
- **KnowledgeSourceReference**: document/version/chunk IDs, safe title/locator and historical status, plus SQL-authorized chunk text only in the final response value.
- **KnowledgeSearchResult**: source tuple plus explicit `found`, `no_trusted_sources`, `retrieval_incomplete`, `index_unavailable`, or `review_required` status. A cap marker may coexist with valid sources and conflict review. Conflict grouping is computed over all SQL-valid candidates before the 2..20 response truncation; if witness pairs do not fit, return no source text with review/incomplete markers instead of presenting an apparent winner.

## State transitions and atomicity

Publication requires `valid_from <= Clock.now() < valid_until` at request acceptance and final SQL settlement, with null bounds open. There is no scheduled publish and no query-provided historical `as_of`. If validity changes during external preparation, final settlement fails and leaves the old pointer unchanged.

Publication:

```text
DocumentVersion: draft + ready --(prepare and exact vector verification)--> published
Previous version: published --(same final SQL transaction)--> superseded
Document.current_published_version_id: previous/null --(same transaction)--> target
Document.publication_revision: r --(new intent)--> r+1
```

Before final settlement, the previous pointer and published status remain unchanged. A stale/failed publish cannot settle. Republishing an already `superseded` or `archived` version is rejected; create a new immutable version, reusing the private source when appropriate.

Retirement:

```text
Document.active + pointer --(SQL revoke transaction)--> archived/deleted + null pointer
Document.publication_revision: r --(retire intent)--> r+1
Outbox cleanup: queued --> processing --> succeeded | visible failed
```

Chroma state is an asynchronous cleanup concern only. The final read-only `REPEATABLE READ` SQL snapshot in composition is the authorization decision point: state committed before that snapshot is enforced while public identity/tenancy/catalog ports and knowledge queries share it, and text is read only after those checks in the same snapshot. A revocation committed after that decision point is outside this snapshot's guarantee. PostgreSQL's current pointer/status is checked before source text is read, so residual vectors cannot return text for state visible to the final snapshot.
