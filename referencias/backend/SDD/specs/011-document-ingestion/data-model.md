# Data Model — IMP-011

Implementation target: repository root above `SDD/`. The relational mapping extends `docs/schemas.md` §9 in migration `0017_document_ingestion.py`. Public aggregate values stay ORM-independent. All IDs below are UUID unless stated otherwise.

## Shared immutable values

### `DocumentScope`

- `property_id: UUID | None`
- `resource_id: UUID | None`
- `service_id: UUID | None`
- `tenant_id` is carried by the owning aggregate, not supplied by free metadata.
- Company scope has all three IDs absent. Property scope has only `property_id`. A resource or service scope requires `property_id` and exactly one target ID; resource and service are mutually exclusive.
- Application validation calls `TenantContext.tenant_context(...)`, public `PropertyRepository.get(...)`, and `CatalogRepository.get_resource/get_service(...)`. The returned catalog entity must match both tenant and property.

### `MetadataEntry` and `ChunkLocator`

- `MetadataEntry(key: str, value: str | int | float | bool)` uses a scalar, non-null value. Store an immutable, normalized tuple sorted by key; no nested mappings, arrays or mutable JSON enters the domain.
- Reject empty/invalid keys, duplicate keys, non-finite floats, oversized values, and protected caller keys including tenant/document/version/chunk/profile/index/job IDs, `searchable`, publication/processing state, hashes, locators, and timestamps. Keys use lowercase ASCII `[a-z][a-z0-9_.-]{0,63}`; caller metadata has at most32 entries, string values are at most1,024 characters, and canonical JSON is at most8,192 UTF-8 bytes. The same scalar value type carries a separate fixed set of system keys for Chroma metadata. The metadata serializer writes a flat JSON object in infrastructure.
- `ChunkLocator(page_start: int | None, page_end: int | None, section_path: tuple[str, ...], char_start: int, char_end: int)` is frozen. Page values are one-based and ordered; character offsets are non-negative, half-open, and ordered relative to the exact normalized extracted text. The mapper serializes the tuple path as a JSON array.
- Other explicit limits: title255 characters, category64, language35, safe error guidance512, manual text100,000, extracted text2,000,000, chunk1,200, and2,048 chunks per version. Manual text replaces CRLF/CR with LF and strips edges without Unicode normalization; uploaded source hashes cover original bytes. Extracted text normalizes line endings without stripping or Unicode normalization.


## Pure query and vector boundary values

These values are frozen and contain no ORM, SDK, or mutable JSON objects. Query values live in `domain/queries.py`; transient extraction/processing values live in `domain/processing.py`; they are not additional aggregates.

- `DocumentListQuery(limit: int, offset: int, category: str | None, language: str | None, property_id: UUID | None, resource_id: UUID | None, service_id: UUID | None, processing_status: ProcessingStatus | None)` enforces limit1..100 and non-negative offset. `DocumentSummary` carries document/version IDs and number, title, source type, category/language, validated scope, statuses, creation timestamps, and safe error code; it contains no raw source or storage key.
- `EffectiveJobStatus(job_id: UUID, generation: int, status: IndexingJobStatus, expected_chunk_count: int | None, indexed_chunk_count: int, error_code: str | None, error_detail: str | None)` is calculated from the current job generation and its outbox rows. It is a read-only projection.
- `ExtractedSpan(char_start: int, char_end: int, page_number: int | None, section_path: tuple[str, ...])` maps a span in normalized extraction text back to its source. `ExtractedDocument(text: str, spans: tuple[ExtractedSpan, ...])` is a transient parser result; the text field is excluded from repr/logging. `ChunkDraft(ordinal: int, text: str, locator: ChunkLocator)` is a transient pure chunker result with a computed content hash. The application materializes `DocumentChunk` values with stable IDs, tenant and explicit timestamp after chunking. Extractor and chunker run outside SQL sessions.
- `VectorInput(external_vector_id: str, embedding: tuple[float, ...], metadata: tuple[MetadataEntry, ...])` is the only upsert value. Compute the metadata digest over canonical fields without `metadata_hash`, then append that digest to the stored metadata. `VectorSnapshot(external_vector_id: str, embedding: tuple[float, ...], metadata: tuple[MetadataEntry, ...])` is returned by Chroma verification. `VerifiedManifest(expected_count: int, records: tuple[tuple[str, str, str], ...])` contains sorted `(external_vector_id, content_hash, metadata_hash)` entries and is constructed only after exact external readback.

## Seven aggregates

Each aggregate has a typed `create(...)` for a valid new state and a typed `reconstitute(...)` for persisted state. Reconstitution preserves IDs, timestamps, statuses and counters without allocating UUIDs or reading the clock. Both paths call the same invariants. Use `dataclasses.replace` for transitions; do not repurpose `reconstitute` as a command.

### `Document`

Fields: `id`, `tenant_id`, `title`, `source_type` (`upload` or `manual_text`, initial source), `created_by_membership_id`, `status` (`active`, `archived`, `deleted`), `created_at`, `updated_at`, `deleted_at`, `current_published_version_id: UUID | None`.

- Title is non-empty, trimmed, <=255 characters, and contains no NUL. Tenant and author are mandatory.
- The title belongs to the logical document. It is submitted only when the document is created; a new-version command reuses it and never stores a duplicate title on `DocumentVersion`.
- Initial status is active and the published-version pointer is null. IMP011 never changes the pointer or exposes a publish command.
- Versions are tenant/document-scoped through composite FKs. `source_type` records the initial origin; it does not constrain later versions to the same source type. Each version’s `file_id`/`source_text` is authoritative for that version.
- `documents` has no required latest-version counter in this increment. The repository gets the latest version by selecting the highest `version` for the tenant/document; version history is ordered by descending version.

### `DocumentVersion`

Fields: `id`, `tenant_id`, `document_id`, `version: int`, `file_id: UUID | None`, `source_text: str | None`, `content_hash: str`, `scope: DocumentScope`, `category: str | None`, `language: str | None`, `metadata: tuple[MetadataEntry, ...]`, `valid_from`, `valid_until`, `processing_status`, `publication_status`, `parser_version`, `chunker_version`, `error_code`, `error_detail`, `created_at`, `updated_at`, `created_by_membership_id`, `client_request_key: UUID`, `request_hash`.

- `version >= 1`; unique `(tenant_id, document_id, version)`.
- Exactly one source is present: `file_id` XOR `source_text`. File rows must match this tenant, purpose `knowledge`, and ready status. Direct text is canonicalized by replacing CRLF/CR with LF and stripping leading/trailing whitespace; it is UTF-8, non-empty after canonicalization, and <=100,000 code points. Do not apply Unicode NFKC/NFC normalization that could alter source content.
- `content_hash` and `request_hash` are lowercase SHA-256 hex. For uploads, `content_hash` equals the verified original `FileRecord.checksum`; for manual text, it hashes normalized UTF-8 source text. The initial create request hash includes the logical document title; a new-version request hash covers document ID, source hash, context, metadata, validity, and expected version, with no submitted title.
- `client_request_key` is required and unique within the tenant for registration. It is a non-secret UUID carried by each JSON/form command, not an HTTP header. A repeated key and equal canonical `request_hash` returns the same resource/version identity; its effective processing view may advance. A different request hash returns conflict.
- `publication_status` starts as `draft`; `published_at` and document pointer remain null. Source and caller metadata are immutable after creation. New content creates a new version.
- Processing values follow the existing schema: `queued`, `extracting`, `chunking`, `embedding`, `indexing`, `ready`, `failed`. Job `verifying` projects as version `indexing` until final verification succeeds.
- `valid_until`, when set, must be later than `valid_from`. Category is trimmed and bounded to64 characters; language is trimmed and bounded to35. `error_code` uses a sanitized stable code; `error_detail` is safe operator/user guidance, at most512 characters, and never a raw exception/provider response.

### `DocumentChunk`

Fields: `id`, `tenant_id`, `document_version_id`, `ordinal: int`, `text`, `content_hash`, `token_count: int | None`, `locator: ChunkLocator`, `created_at`.

- `ordinal >= 0`; unique `(tenant_id, document_version_id, ordinal)`.
- Text is non-empty, <=1,200 code points except a deterministic split still never exceeds that maximum; SHA-256 is over normalized UTF-8 text. `token_count` remains null because no tokenizer is selected.
- At most 2,048 chunks per version. Stable ID is UUIDv5 of version ID and ordinal. Same immutable input and parser/chunker version produce identical text, ordinal, locator and hash.

### `EmbeddingProfile`

Global immutable profile fields: `id`, `code`, `provider`, `model_name`, `model_revision`, `dimensions`, `distance_metric`, `normalization`, `status`, `created_at`, `updated_at`.

- `provider` is the logical enum value `openai`; the initial adapter uses `langchain_openai.OpenAIEmbeddings` at the fixed official `https://api.openai.com/v1` endpoint. No arbitrary `base_url` is stored in this increment. Model, revision, positive dimension, supported distance metric (`cosine`, `l2`, `ip`) and normalization (`none`, `l2`) are all explicitly present. No model or dimension defaults exist. Profile status is `enabled`, `disabled`, or `retired`.
- Profile content cannot be edited after use. A changed provider/model/revision/dimension/metric/normalization gets a new profile ID/code; retired profiles remain readable for history and retry of jobs pinned to them.
- Runtime selection is an explicit `POUSADA_KNOWLEDGE_EMBEDDING_PROFILE_CODE` reference to a complete enabled profile. Missing/invalid configuration blocks registration before storage with 503. This profile is unrelated to ChatOpenAI.

### `VectorIndex`

Fields: `id`, `tenant_id`, `embedding_profile_id`, `backend` (`chroma`), `environment`, `namespace_locator: ChromaNamespace`, `generation: int`, `status` (`building`, `ready`, `active`, `retiring`, `failed`), `created_at`, `updated_at`.

- `generation >= 1`; unique `(tenant_id, embedding_profile_id, environment, generation)` and unique physical namespace locator.
- Namespace locator is generated by the server and stored as a pure tuple/value. For Chroma it resolves tenant/database/collection, never from client or model input. Collection identity includes tenant, profile, environment and vector-index generation.
- Chroma server/client HTTP is configured outside the domain. API and worker share an HTTP server; they do not share an embedded persistence directory. `active` and pointer swaps are reserved to IMP012.

### `IndexingJob`

Fields: `id`, `tenant_id`, `document_version_id`, `vector_index_id`, `generation: int`, `status` (`queued`, `extracting`, `chunking`, `embedding`, `indexing`, `verifying`, `ready`, `failed`), `attempt_count`, `expected_chunk_count: int | None`, `indexed_chunk_count: int`, `extraction_event_id`, `verify_event_id: UUID | None`, `retry_client_request_key: UUID | None`, `retry_request_hash: str | None`, `started_at`, `finished_at`, `last_error`, `created_at`, `updated_at`.

- Unique `(tenant_id, document_version_id, vector_index_id)`; one logical job survives retries. `generation >= 1`, attempt/indexed counts are non-negative; expected count is null until extraction, then 1..2,048. `ready` requires `expected_chunk_count == indexed_chunk_count` and final manifest verification.
- Stable job ID is UUIDv5 of tenant/version/index. Retry requires failed/current state, `client_request_key: UUID`, and expected current generation. It increments generation once and stores the key and canonical request hash on the job row for that generation; a repeated key and equal hash returns the same generation. A reused key with different intent conflicts; stale expected generation conflicts. The retry request hash covers job ID, expected generation and caller intent. The deterministic extraction event ID is derived from `(job_id, generation, stage)`, using the shared ingestion-event helper; the accepted retry key and request hash remain on the job row.
- Each event carries `job_id` and generation; index batches also carry `batch_ordinal`. The current outbox claim token and generation must both validate in every SQL settlement. Old events are cancelled/stale and cannot update current job/version state.
- Effective API status joins the job’s current generation to its extraction, batch and verification outbox rows. Terminal failed outbox state is visible even after a worker crash, without an observer or query mutation.

### `VectorRecord`

Fields: `id`, `tenant_id`, `document_chunk_id`, `vector_index_id`, `indexing_job_id`, `external_vector_id`, `batch_event_id`, `content_hash`, `metadata_hash`, `sync_status` (`pending`, `upserted`, `indexed`, `failed`), `indexed_at`, `last_error`, `created_at`, `updated_at`.

- Unique `(tenant_id, document_chunk_id, vector_index_id)` and `(vector_index_id, external_vector_id)`. Chunk, job and index relationships must resolve to the same tenant, version and vector-index generation.
- Stable ID and external ID are derived from vector index ID and chunk ID; they remain unchanged across retries of that logical vector. `batch_event_id` identifies the current generation’s event; batch ordinal is `chunk.ordinal // 32`.
- `content_hash` equals the related chunk hash. `metadata_hash` hashes the canonical sorted scalar metadata excluding `metadata_hash`, `generation`, and `runtime_generation`; the stored Chroma metadata adds that digest afterward. A successful bounded upsert marks a record `upserted`, not verified. Final version-filtered readback checks the exact expected external ID set and content/metadata hashes, then marks all records `indexed` in one SQL transaction. The job’s `indexed_chunk_count` stays zero until this complete external verification succeeds; an upsert response/count alone cannot produce `ready`.

## Relational constraints and state boundaries

- New migration is `migrations/versions/0017_document_ingestion.py` after migration 0016. Register all new persistence models before Alembic autogenerate/checks.
- All tenant-scoped FK relationships use `(tenant_id, id)` uniqueness and composite FKs. Add explicit version/job/index composite constraints for chunk/record ownership.
- Chroma metadata contains only string UUIDs/IDs, `content_hash`, `metadata_hash` and boolean `searchable=false`; it contains neither text nor generation. The relational database remains authoritative for tenant, publication, validity and scope.
- `ready` in this increment means extraction/chunks/embeddings/index manifest are complete for review. It never means `published`, `active`, or searchable for guest responses.
- Audit upload/version/retry actions in the request transaction. Usage uses stable dedupe keys for source characters and verified indexed chunks; retries must not increase counts. Do not record invented tokens/cost.
