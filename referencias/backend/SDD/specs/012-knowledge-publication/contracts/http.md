# HTTP Contract — IMP-012-A

Base path: `/api/v1/tenants/{tenant_id}/knowledge`. Every route uses the existing bearer-token mechanism and revalidates current tenant membership/pilot state. The tenant path is checked against the authenticated actor; it never directly chooses a storage namespace. Management operations require the existing `manage_files` permission (owner/manager). Public DTOs are shared between application and presentation only through `presentation/dto/`; no domain/port imports Pydantic.

## Create an immutable metadata version

`POST /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/metadata`

Request JSON:

```json
{
  "client_request_key": "uuid",
  "expected_current_version": 4,
  "category": "policies",
  "language": "pt-BR",
  "metadata": {"season": "summer"},
  "valid_from": "2026-11-01T00:00:00Z",
  "valid_until": null,
  "property_id": "uuid",
  "resource_id": null,
  "service_id": null
}
```

The body is a complete metadata snapshot, not a PATCH. Omitted nullable fields default to `null`, and omitted or empty `metadata` defaults to `{}`; those values clear prior metadata instead of inheriting it. `expected_current_version` is a compare-and-set against the locked latest version number, not `current_published_version_id`. The DTO does not accept `file_id`, storage key, source text, a path, or a replacement upload.

The server locks the document and latest version, then takes the source only from that version. It requires effective version processing `READY`, the exact source job/index/profile manifest, a current-generation verification event with effective outbox ACK `processed`, and a same-tenant ready private file when the source is an upload. It does not retry queued/failed source work as a side effect. The source job's persisted index/profile is authoritative; do not consult current `Settings` or use a fallback. New work requires that profile to be `ENABLED`; a `RETIRED` profile remains usable only for its already-active index and already-pinned accepted jobs. If an active tenant/environment index exists and differs from the source index/profile, return `409 reindex_required` before creating the version or processing job. Otherwise create a new draft and run the normal extract/chunk/embed/index pipeline for that version under the persisted profile; do not copy chunks/vectors or reuse embeddings. Existing document metadata limits and protected-key validation apply. The XOR scope rule allows tenant-wide, property, or one resource/service within a property; resource and service cannot both be set.

Equivalent replay of `client_request_key` returns the same version/job; a different canonical request hash returns `409 idempotency_key_reused`. A source that is not effectively ready returns `409 version_not_ready`; an active index/profile mismatch returns `409 reindex_required`; a stale latest-version number returns `409 version_conflict`. Success is `201 DocumentVersionResponse` with a `Location` for the new version.

## Request publication and observe progress

`POST /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version_id}/publish`

Request JSON:

```json
{
  "client_request_key": "uuid",
  "expected_current_version_id": "uuid-or-null",
  "expected_publication_revision": 7
}
```

The server derives the version's source/index/profile from PostgreSQL. It accepts only an active document and `ready` draft with a complete verified source manifest whose validity contains server `Clock.now()` (`valid_from <= now < valid_until`, null bounds open). The same check is repeated at final settlement; if the window closes during preparation, publication does not settle. This recut has no scheduled publication. Profile/index mismatch returns `409 reindex_required`, retaining the existing pointer. An equivalent replay returns the same job. A different intent with the same key returns `409 idempotency_key_reused`. A new key targeting a version with an existing failed job returns `409 publication_operation_exists`; resume it through the explicit retry route. A stale expected pointer or revision returns `409 publication_conflict`. Durable acceptance returns `202 PublicationOperationResponse`; it does not claim publication is complete.

`GET /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/publication`

Returns the current pointer and latest publication operation with effective job phase, bounded batch progress, the document's `publication_revision` intent/fence, and a sanitized error code. That intent/fence can be newer than the logical revision of the successful publication currently named by the pointer while a replacement is pending or failed; the two values are not interchangeable. It performs no write, retry, or enqueue.

`GET /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/operations?limit=50&cursor=...` returns the stable paginated history of publication and vector-cleanup jobs with effective outbox state, progress, and safe failure code. It uses an explicit read-only `PublicationOperationQueries` projection that follows each job's `current_event_id` through the existing `OutboxRepository.get(event_id)`; it does not search outbox JSON or infer workflow. It is read-only and includes terminal cleanup failures so delayed vector deletion remains visible.

`POST /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version_id}/publish/retry` retries only an effectively terminally failed publication operation. This includes a terminal outbox failure while the raw job row still says `preparing` or `verifying`. Its body is `{"client_request_key":"uuid","expected_publication_revision":7,"expected_attempt_generation":2}`. It reuses the same job, version, vector IDs, and completed batch cursor; it increments only `attempt_generation` and resumes the unfinished stage. The first resumed event UUID is deterministic from job ID and retry key; its persisted request hash returns the same attempt on replay and conflicts on changed intent. `succeeded`, `cancelled`, stale, or obsolete jobs cannot be retried. Automatic outbox retries continue before the operation becomes terminally failed.

Publication errors: `401 unauthenticated`, `403 forbidden`, `404 document_not_found` (including another tenant), `409 version_not_ready`, `409 publication_conflict`, `409 publication_operation_exists`, `409 idempotency_key_reused`, `409 reindex_required`, and `503 publication_unavailable`. Error bodies use the shared safe `code/message/request_id` contract; raw SQL, Chroma, URLs, tokens, paths, and source content are never returned.

## Archive or logically delete

`POST /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/archive` archives the logical document. `DELETE /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}` logically deletes it. Both require this bounded JSON command:

```json
{"client_request_key": "uuid", "expected_publication_revision": 7}
```

In one SQL transaction they validate permission, increment the revision, clear the current pointer, change document state, logically invalidate obsolete publication/indexing work, save the sole current nonterminal publication job as `cancelled`, write audit facts, and create the durable vector-cleanup job/outbox event. Pending outbox events are consumed as no-op and ACKed when their worker sees the terminal document or stale revision; the command does not mutate queued outbox rows. Claimed ingestion `index_batch` and publication work cannot settle new records; cleanup waits for their physical claims before selecting exact IDs to delete. The response is `202 DocumentCleanupResponse`: logical retirement is effective now; vector/file cleanup is pending and separately observable. It does not delete physical files or historical rows.

Repeating the same key/hash returns the existing cleanup result. Divergent or stale intent returns a safe `409`. A cleanup terminal failure remains visible in the operation query; it never restores the pointer or archived/deleted status.

`POST /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/cleanup/{cleanup_job_id}/retry` resumes that effectively terminally failed cleanup, including a terminal outbox failure while the raw cleanup job says `processing`. It accepts `client_request_key`, `expected_retirement_revision`, and `expected_attempt_generation`. `expected_retirement_revision` matches the cleanup job's saved intent; a version-scoped cleanup need not match the document's newer revision because it may already publish a distinct current version. The server rechecks that the exact target version remains retired (or the whole document is terminal). It reuses the job/cursor and exact IDs, increments only the attempt generation, and uses a deterministic retry event UUID/request hash for replay. It cannot activate or restore the retired document.

## Search sources (management/preview boundary)

`POST /api/v1/tenants/{tenant_id}/knowledge/search`

This authenticated route returns source snippets and provenance for staff preview and future internal consumers. It does not call an LLM, create an answer, publish, or mutate knowledge. The request/response and session lifetime are defined in [search.md](search.md). It requires an active manager context and current tenant/pilot. Query values cannot choose tenant, index, profile, Chroma namespace, or mandatory filters.
