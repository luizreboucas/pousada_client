# Processing and Outbox Contract — IMP-011

The three event types use the existing `OutboxEvent`, `OutboxRepository`, and shared `Worker`. Every event is tenant-scoped, `retry_safe=True`, ID-only, and has a sanitized event type/error code. No session crosses an event handler or parser/provider/vector call.

## Event payloads

```json
{"schema_version":1,"job_id":"<uuid>","generation":1}
```

```json
{"schema_version":1,"job_id":"<uuid>","generation":1,"batch_ordinal":0}
```

The events are:

All three use `aggregate_type="indexing_job"` and `aggregate_id=job.id`. The application
builds them through one specific ingestion-event helper shared by registration/retry
and processing; it is not a new event framework.

- `knowledge.extract.v1`: one event for the document-version/index job generation. Its deterministic ID and deduplication key are stable for retries of that generation.
- `knowledge.index_batch.v1`: one event per 32-chunk ordinal range. The batch ID is stable for a generation and ordinal. Chunk IDs are read from PostgreSQL; no text or vector is placed in payload.
- `knowledge.verify.v1`: one final event for the generation, enqueued after every expected relational vector record is `upserted`. It verifies the complete expected manifest in Chroma.

The initial `IndexingJob` and `knowledge.extract.v1` are created in the same request transaction as document/version (and private file, when present). `DocumentVersion.client_request_key` is the create/version command key; `IndexingJob.retry_client_request_key` and `retry_request_hash` store the accepted retry command for the current generation. Extraction completion persists chunks and the exact expected count, creates vector-record rows and all stable index-batch events atomically. Each successful batch settlement marks those records `upserted`; the settlement that observes every expected record upserted enqueues the idempotent verify event. No fourth event or batch table is introduced.

## Domain ports

All interfaces live in `knowledge/domain/ports/`, use pure domain values, and are implemented explicitly in infrastructure. Their frozen signatures and lifecycle types are in [domain-api.md](domain-api.md), which is the checkpoint-A source of truth. In particular, `DocumentChunker.chunk` returns `ChunkDraft` values without IDs, tenant IDs, or timestamps; the application materializes `DocumentChunk` aggregates. The document repository supports lookup by version ID, latest version, and descending version history. The profile bootstrap is insert-only and returns the persisted profile for explicit configuration comparison.

The HTTP `get_session` dependency and infrastructure event handlers own session/transaction begin and commit. Application cases receive only session-bound ports and never accept `AsyncSession`, begin/commit a transaction, or implement a unit-of-work. The worker handler calls a prepare/failure/result case inside a short transaction, closes it, performs file/parser/chunker/embedding/Chroma port calls with no SQL session open, then opens a fresh session for the result case. Repositories expose only persistence operations; cases choose business actions and coordinate events, audits, and usage.

## Stage execution and transaction boundaries

### Extract

1. The infrastructure handler opens a short session transaction and calls the prepare case. The case loads current version/job/index/profile/file by tenant with row locks where needed, validates event generation and claim token through `OutboxRepository.renew(...)`, applies the extracting transition, and saves the job/version. The handler closes the session before file-storage and parser ports run.
2. For uploaded sources, read private file bytes and recheck `tenant_id`, `purpose=knowledge`, `status=ready`, size, and SHA-256 against `FileRecord`; manual text is read from the immutable version.
3. The handler invokes `DocumentExtractor.extract(...)`; its infrastructure adapter starts the parser child using `asyncio.create_subprocess_exec`, no shell, SQL session or secret. Pipe source bytes; parse with the pinned parser. On 8-second timeout or handler cancellation, kill and reap the process before reporting `parser_timeout`. Call the deterministic `DocumentChunker` outside SQL as well.
4. Normalize extracted line endings from CRLF/CR to LF without Unicode normalization, then run the fixed 1,200/150 chunker with pinned version. Chunk locator offsets refer to this exact normalized extraction text. Validate every chunk, locator, hash and the 2,048 cap before persistence.
5. The handler opens a fresh session transaction and calls the result case. The case reloads and locks the job/version, validates generation and active event claim through `OutboxRepository.renew(...)`, rechecks source/version hashes, creates stable chunk/vector aggregates and batch outbox events, applies job/version transitions, then coordinates explicit chunk/record repository `add_many`, job/version `save`, outbox `enqueue`, audit, and usage writes. If the claim is stale, discard the result.

### Index one batch

1. The infrastructure handler opens a short prepare transaction and calls the application case to read 32 ordered chunks, current profile/index, generation, expected count and stable record IDs. It closes the session before external calls.
2. First call `VectorIndexClient.ensure_index(index, profile)` outside SQL with a total timeout of `min(2, configured_io_timeout)` seconds. This includes lazy client initialization after a process restart and is required in every batch before any paid embedding call; extraction does not depend on Chroma. Then `EmbeddingProvider.embed(profile, chunk_texts)` runs outside SQL with an 8-second timeout. Require exact vector count, exact positive profile dimension, and finite numbers. The configured `OpenAIEmbeddings` call explicitly supplies the model, dimensions, `check_embedding_ctx_length=False`, `timeout=8`, `max_retries=0`, and injected API key; credentials never enter job/profile/payload/logs.
3. Chroma HTTP `upsert` runs outside SQL with an 8-second adapter timeout. Do not perform per-batch readback. Use no `documents`; metadata is the canonical scalar tuple: tenant/document/version/chunk/index/profile IDs, content hash, metadata hash, `searchable=false`. Do not include generation in its hash/metadata.
4. The handler opens a fresh result session after the upsert. The result case reloads and locks current job/records, validates generation and active event claim through `OutboxRepository.renew(...)`, then uses `dataclasses.replace` to mark only these records `upserted` and save them. The application enqueues the verify event when the full expected set is upserted; `indexed_chunk_count` remains zero until verify. A stale result cannot mark records or job complete. Source-character usage is recorded once in the version transaction; chunk usage is recorded once when final verification succeeds, with keys that do not change on retry.

### Verify and ready

1. The infrastructure handler opens a short prepare session; the application case snapshots complete expected IDs/hashes, profile dimensions, tenant/index generation and verifies every relational record is `upserted`. The handler closes the session.
2. Query Chroma in one bounded `get(where={"document_version_id": version_id})` request (the document cap is 2,048) and compare the exact returned ID set with expected IDs, plus tenant/profile/index IDs and content/metadata hashes. Filtering by version lets verification detect unexpected extra rows for that version. Include embeddings for the dimension/finiteness check. A missing/extra ID, mismatch or count discrepancy is a failure/retry, never readiness.
3. After the Chroma read, the handler opens a fresh result session. The application result case reloads and locks job/version/records, validates current generation and verify-event claim through `OutboxRepository.renew(...)`, compares the full manifest, then uses `dataclasses.replace` and explicit record/job/version `save` calls to mark records `indexed`, set `indexed_chunk_count=expected_chunk_count`, and mark the version/job ready. Retain publication status `draft` and write logical chunk usage with stable deduplication keys. If generation or lease is stale, do not advance the current job.

Keep the existing shared Worker defaults of a 20-second handler timeout and a 60-second lease. Parser, embedding, Chroma upsert and final readback each have an 8-second hard budget. An index batch has at most2 seconds for index initialization/validation plus one embedding and one upsert request (18 seconds combined at the default limits), leaving margin for preflight/settlement; verify has one readback. Settings validate these budgets against the configured Worker handler timeout. Chroma SDK calls are wrapped in `asyncio.timeout` because the selected SDK has no public general timeout or close/aclose method; create one async client per worker process. For HTTPS, construct Chroma `Settings(chroma_server_ssl_verify=True)`; `None` does not enable certificate verification. Do not create a second worker or access private SDK members for cleanup.

## Idempotency, fencing, retry and visible failures

- `OutboxRepository.enqueue` deduplicates by tenant/key and rejects a key reused with different event content. Event IDs and batch IDs are deterministic for the job/generation/stage. Retries of an outbox event keep its event ID; new explicit user retry increments generation and receives new stage event IDs.
- The handler’s `OutboxEvent.claim_token` is the lease fence. Each handler-owned result transaction invokes an application case that checks tenant, current job generation, event ID, matching claim token and unexpired lease through existing `OutboxRepository.renew(...)` before issuing persistence `save` operations. Persistence repositories do not own this workflow decision.
- Chroma upsert uses stable external IDs based on vector-index ID and chunk ID. Retrying identical immutable source/profile writes the same values. A different source is a new document version; a different profile/index generation is a different vector-index identity. `upserted` is intermediate progress; only final readback changes a record to `indexed`.
- `knowledge.extract.v1` permanent failures persist safe `failed` state/code. Transient parser-service/Chroma failures remain retryable. Provider key absent is terminal and visible until explicit retry/configuration. Existing Worker terminal outbox status is included in `EffectiveJobStatus`, so a crash/timeout on a final attempt is visible even if the version’s last stored stage is still processing.
- Effective status is a pure query projection from current `IndexingJob` generation and related outbox rows. GET/list never enqueue, retry, mutate timestamps, or synthesize chunks.

## Safe error vocabulary

Examples: `embedding_profile_missing`, `embedding_credentials_missing`, `source_file_unavailable`, `source_checksum_mismatch`, `unsupported_format`, `malformed_pdf`, `encrypted_pdf`, `pdf_page_limit`, `no_extractable_text`, `docx_archive_invalid`, `docx_archive_limit`, `parser_timeout`, `text_limit`, `chunk_limit`, `embedding_timeout`, `embedding_failed`, `vector_unavailable`, `vector_readback_mismatch`, `stale_generation`, `lease_lost`. Persist only normalized code and safe guidance; raw SDK, path, secret, document text, and stack trace stay out of API responses/audit/outbox payloads.
