# HTTP Contract — IMP-012-B

Base path: `/api/v1/tenants/{tenant_id}/knowledge`. Every route uses the existing bearer mechanism and checks tenant membership, pilot and existing `manage_files` permission, including status GETs. Commands acquire the tenant lock first and revalidate authorization after waiting; read-only GETs do not take a write lock or perform DML. Resource IDs never select a storage namespace. Responses are typed module DTOs built before native FastAPI `JSONResponse`. No generic success/error envelope is added.

## Start a tenant index reindex

`POST /vector-indexes/reindex`

```json
{
  "client_request_key": "uuid",
  "expected_active_vector_index_id": "uuid",
  "profile_code": "profile-code"
}
```

The `profile_code` is an explicit target choice. If it matches the complete server-configured profile, composition may ensure/create that exact immutable global record if missing. Other codes must already be globally persisted and ENABLED. A same-code profile with different immutable contents conflicts; no existing profile is edited/reactivated. The command never accepts a model, dimension, provider, credential or namespace.

An equivalent key/hash replays the same operation before checking the current active pointer/profile status. A new intent requires the expected ACTIVE index to match and the target profile to be valid. Success returns `202 VectorIndexReindexOperationResponse` with operation ID/status, old/target index IDs, safe progress, event-effective phase, safe error and cleanup status when created. It does not claim the new index is active until the final proof transaction.

## Observe/retry the campaign

`GET /vector-indexes/reindex/{operation_id}` returns a read-only operation projection with target profile code (never provider credentials or collection name), published-version and source-quiescence cursors/counts, and old-index cleanup status. It distinguishes current ACTIVE index from target status. No read runs I/O, schedules an event or retries.

`POST /vector-indexes/reindex/{operation_id}/retry` takes `client_request_key`, `expected_attempt_generation`. It is allowed only for an effectively failed/uncertain retryable campaign and reuses the same operation, target index and confirmed progress after revalidating tenant/profile/index state. If target profile remains DISABLED/RETIRED with missing work, retry is rejected and old index remains ACTIVE. A successful cutover is never retried or reversed.

## Reindex one ready/materialized version

`POST /documents/{document_id}/versions/{version_id}/reindex` takes `client_request_key` and expected active index identity. It requires the version's complete immutable-origin proof. SOURCE READY is accepted with its exact verify ACK; SOURCE FAILED is accepted only with extraction ACK and complete persisted chunk manifest. The source profile may be disabled because this is historical origin. If active index equals the SOURCE's physical index and the SOURCE is failed, use the existing explicit SOURCE retry; unique `(version,index)` prohibits a second job. Otherwise one exact REINDEX job for `(version, active index)` is replayed/reused.

`POST /documents/{document_id}/versions/{version_id}/reindex/{job_id}/retry` retries an effectively failed exact REINDEX job only when that job is bound to the current ACTIVE index, using expected generation and idempotency key/hash. A job on an old index is not silently retargeted; an explicit version request creates/reuses the exact active pair. Retry cannot mutate SOURCE status or create another job for the same pair.

`GET /documents/{document_id}/versions/{version_id}/reindex/{job_id}` returns one read-only projection after checking the tenant/document/version/job binding. It reports kind, physical index, generation, effective event status, confirmed ordinal/count and safe error; it performs no DML or external I/O.

Responses distinguish `source_status` plus safe `source_error_code`, `active_index_id`, `active_physical_job` (`kind`, job ID, status, generation, proof), and logical publication status/revision. A complete REINDEX proof may make `DocumentVersion.processing_status=ready` while the historical SOURCE stays FAILED; the response never rewrites that history. No projection chooses an arbitrary job from a version list.

## Metadata-only version after cutover

`POST /documents/{document_id}/versions/metadata` keeps the complete snapshot command from A. The source is the locked latest version's unique SOURCE job and immutable-origin proof; for uploads, the private file must still be ready. A SOURCE FAILED with complete extraction/chunk proof is allowed when the latest version also has READY physical proof on the current ACTIVE index. New processing always uses the enabled persisted ACTIVE profile/index, without consulting current embedding settings or choosing a REINDEX job as the logical source. It creates a normal immutable version; it does not copy chunks/vectors or file bytes.

## Retry index cleanup

`GET /vector-indexes/{vector_index_id}/cleanups?limit=50&cursor=...` returns a bounded, stable page of cleanup jobs for that index. Because distinct late-write compensations coexist, each item has an explicit `cleanup_job_id`, scope, status, generation, cursor progress and safe error; the route never chooses one by index or generation.

`GET /vector-indexes/{vector_index_id}/cleanups/{cleanup_job_id}` returns one read-only cleanup projection after verifying the exact index/job binding.

`POST /vector-indexes/{vector_index_id}/cleanups/{cleanup_job_id}/retry` takes `client_request_key` and expected attempt generation. It reuses that exact cleanup and confirmed cursor. Whole-index scope is rejected while ACTIVE. No route cleans an in-progress retryable BUILDING target; hygiene for explicitly abandoned targets is outside B.

## Errors and privacy

Expected public codes include existing `forbidden`, `document_not_found`, `idempotency_key_reused`, `version_conflict`, `version_not_ready`, `reindex_required`, plus `reindex_conflict`, `reindex_operation_exists`, and `index_cleanup_conflict` as frozen with application errors. External errors map to safe allowlisted codes such as `index_unavailable`/`index_timeout`; never return raw SDK/SQL errors. Responses and logs omit source text, chunk text, credentials, bearer, namespace/collection locator and raw provider payload. Status GETs do not enqueue, mutate cursors, retry or create audit events.
