# Document HTTP Contract — IMP-011

Base path: `/api/v1/tenants/{tenant_id}/knowledge/documents`. The `tenant_id` is checked against the current authenticated user and membership; the server derives the tenant used for storage and jobs. Owner/manager management uses the existing `manage_files` permission. These endpoints do not publish, retrieve content for guests, archive, or swap a published pointer.

## Create a document

### Manual text

`POST /api/v1/tenants/{tenant_id}/knowledge/documents/text`

- Content-Type: `application/json`
- Body: required `client_request_key: UUID`, `title`, `source_text`, optional `category`, `language`, flat scalar `metadata`, `valid_from`, `valid_until`, `property_id`, and one of `resource_id`/`service_id`.
- `source_text` is UTF-8, non-empty and <=100,000 Unicode code points after canonicalization: replace CRLF/CR with LF and strip leading/trailing whitespace. Do not apply Unicode normalization (such as NFKC) that can alter content. Persist/hash the canonical text; it is the sole source.
- A repeated `client_request_key` with the same canonical request hash returns the same document/version identity without storing another file or event; effective processing state may have advanced since the first response. A different request hash returns `409 Conflict`. Response: `201 Created`, `DocumentVersionResponse`, and a `Location` for the new document.

### Private file upload

`POST /api/v1/tenants/{tenant_id}/knowledge/documents/upload`

- Content-Type: `multipart/form-data`
- Parts: required `client_request_key` UUID, exactly one `file`, required `title`, optional category/language/flat metadata/validity/property and one optional resource or service target.
- Accepted formats: text-based PDF (`application/pdf`), DOCX, UTF-8 TXT, and UTF-8 Markdown, maximum 25 MiB. File name is display metadata only; it never becomes a filesystem path.
- Before `Files.upload`, compute the original-byte checksum/request hash from the bounded upload body and look up `client_request_key`; equivalent replay returns the same document/version identity without a second storage write, while differing intent conflicts. The operation invokes existing `Files.upload(..., purpose=FilePurpose.KNOWLEDGE, ...)` and creates file, document/version, job, outbox event, audit and logical usage through the same request session/transaction. The generic `/files` API is unchanged.
- Response: `201 Created`, `DocumentVersionResponse`, with a `Location` for the new document.

If no complete selected embedding profile is configured, either create endpoint returns a generic 503 before calling `Files.upload` or persisting any document/job. Do not probe Chroma or call a provider as part of an HTTP request. A missing embedding API key after a complete profile is configured is an asynchronous, visible job failure.

## Create a new version

`POST /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/text`

`POST /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/upload`

Use the same source and context fields as the matching create endpoint, but omit `title`: the title belongs to the logical document and remains the title returned for every version in this increment. Require:

- `client_request_key: UUID` in the JSON/form command.
- `expected_version` integer in the body/form; the document row is locked and the current version is revalidated before version allocation.
- A repeated key with an equivalent canonical request returns the same version identity; effective processing state may have advanced since the first response. The same key with different input returns `409 Conflict`. The UUID is non-secret and stored directly with a tenant-scoped unique constraint; a canonical `request_hash` detects intent mismatch. Concurrent new-version commands with stale `expected_version` return `409` and do not change the published pointer.

The new version preserves previous source and metadata, begins queued/draft, and receives a new logical version number. The current published pointer is not read-modify-written by IMP011.

## Retry a failed job

`POST /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version}/retry`

- JSON body: required `client_request_key: UUID` and `expected_generation`.
- Only an authorized manager may retry the current failed job. A stale generation conflicts. The job row stores the retry `client_request_key` UUID and canonical `request_hash` for its current generation. Repeating that key and intent returns the same generation; reusing it with different intent conflicts. The accepted retry UUID/hash is stored on the job; the deterministic extraction event ID is derived from job, generation and stage, with the generation in its payload.
- A successful retry returns `202 Accepted` and the current `DocumentVersionResponse`. It increments the job generation exactly once and queues `knowledge.extract.v1`; it never edits source content.
- Retry does not occur from GET, list, or detail queries.

## Read-only queries

- `GET /api/v1/tenants/{tenant_id}/knowledge/documents?limit=50&offset=0&category=...&language=...&property_id=...&resource_id=...&service_id=...&processing_status=...`
- `GET /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}`
- `GET /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version}`
- `GET /api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version}/chunks?limit=50&offset=0`

`limit` is 1–100; offset is non-negative. Scope filters use the same validation/public ports as writes. Queries are tenant-scoped, bounded, paginated and side-effect free. Chunk query returns text in ordinal order, content hash, token count (null until explicitly supported), and typed locator. The effective state/error comes from the job’s current generation and associated outbox events, including terminal outbox failures after a worker crash.

## Response and errors

`DocumentVersionResponse` includes document/version IDs and number, the source type derived from that version’s file/text XOR fields, the logical document title, validated scope and safe metadata, content hash, processing and publication states, configured profile code/provider/model revision/dimension (never credential), job generation and expected/indexed chunk counts, timestamps, safe error code/guidance, and an optional linked file’s safe original name/size/MIME/checksum. It excludes `storage_key`, filesystem paths, Chroma namespace/credentials, raw parser/provider exception text, and source bytes. Detail/list routes omit source text; authorized chunk pages are the explicit review surface.

- `400` invalid body/form syntax; `401` absent/invalid identity; `403` valid tenant member without manage permission; `404` unknown or cross-tenant document/context (do not reveal whether another tenant owns an ID).
- `409` idempotency payload mismatch, stale expected version/generation, or invalid current state; `413` body/file limit; `415` unsupported format/MIME; `422` invalid title/source/metadata/scope/validity.
- `503` missing selected complete profile or database/file availability needed before accepting. Chroma/provider unavailability after acceptance is recorded on the job and handled by its outbox retry policy; it is not reported as a successful request to process.

## Scope validation

Use `TenantContext.tenant_context(tenant_id, actor_id, property_id)` and the existing `manage_files` permission. For a provided property, use the public `PropertyRepository`; for a resource or service, require a property ID and call `CatalogRepository.get_resource(tenant_id, property_id, resource_id)` or `get_service(...)`. Reject absent/incompatible targets. Do not import tenancy/catalog SQL models or adapters into `knowledge`; composition injects their public contracts. `Document.source_type` records its initial origin; a new version may use either accepted source type and is governed by its own XOR source fields.
