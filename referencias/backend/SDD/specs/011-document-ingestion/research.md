# Research — IMP-011

This research resolves the implementation choices delegated for IMP-011. The decisions are BASE-086–091 in the root `docs/DECISIONS.md`; source references are `../../../docs/DESIGN.md` §11, `../../../docs/schemas.md` §9 and `../../../docs/roadmap.md` IMP-011. The SDD constitution and root `AGENTS.md` govern layering, tenant scope, lifecycle factories and verification.

## Decisions

### Vector store and namespace

**Decision:** Use the Chroma HTTP server and the asynchronous Python client `chromadb.AsyncHttpClient`, version 1.5.9, with server 1.5.9. Keep one collection per tenant, immutable embedding profile, environment and vector-index generation. The service URL and any authentication are composition/runtime settings; no embedded persistent directory is shared between API and worker.

**Rationale:** Chroma is the schema’s preferred backend, the 1.5.9 local Docker service is already available, and a server boundary works consistently for API and outbox workers. The model design already maps tenant/profile/environment/generation to a server-owned namespace. The backend only receives precomputed vectors and simple scalar metadata: IDs, hashes, and `searchable=false`. Do not send chunk text or use Chroma’s `documents` field.

**Alternatives considered:** pgvector remains the documented alternative but would add a different adapter and database vector dimension concerns to this increment. Chroma embedded/persistent mode was rejected because multiple application processes must not share its directory.

**Evidence and limit:** The parent checked the real 1.5.9 HTTP client against the local service at `127.0.0.1:58000`: upsert was idempotent, exact readback worked, and no external connections were made. Acceptance must retain those local integration checks; this does not validate a production deployment.

### Embedding adapter and profile

**Decision:** Use `langchain_openai.OpenAIEmbeddings` from `langchain-openai==1.7.3`, wrapped by the domain’s `EmbeddingProvider` port. Require a complete immutable global profile: logical provider `openai`, explicit model name, model revision, dimension, distance metric and normalization. The first adapter uses the official `https://api.openai.com/v1` endpoint; do not add an arbitrary `base_url` field in this increment. Pass `model`, `dimensions`, `check_embedding_ctx_length=False`, `timeout=8`, and `max_retries=0` explicitly. Inject credentials as a secret at composition time; never persist or log them. No profile field inherits from the future `ChatOpenAI` configuration.

**Rationale:** Explicit provider, model, revision, dimension and normalization prevent vectors from different spaces being mixed. The fixed endpoint prevents same-named models on arbitrary compatible APIs from being conflated without storing endpoint identity. The application owns chunk boundaries and the selected model profile; Chroma’s collection embedding function remains unset. Provider-specific calls remain in infrastructure.

**Alternatives considered:** Chroma-managed embedding functions would obscure which model produced a vector. The chat model was rejected as an implicit embedding fallback. Arbitrary OpenAI-compatible endpoints were rejected until a provider-specific adapter/profile identity is designed. No arbitrary dimension or model is installed as a global default.

**Configuration behavior:** When profile code or any required provider/model/revision/dimension/metric/normalization setting is absent, document registration returns a sanitized 503 before calling `Files.upload`; no private file, document, version, job or outbox event is created. The profile repository bootstraps a complete configured profile with insert-only conflict handling and no manual SQL; application code refuses stored/configuration drift. When a profile is present but the API credential is missing, the accepted job is marked visibly failed with a safe code. Provider timeouts and retry classification remain visible and do not invent token counts or cost.

### Parser and supported source formats

**Decision:** Use `pypdf>=6.10,<7` (the resolved environment lock observed by the parent is 6.21.4) for textual PDFs; use `zipfile` and `xml.etree.ElementTree` for DOCX; decode TXT/Markdown as UTF-8; process manual text directly. Run PDF/DOCX extraction in a separate Python subprocess, kill and reap it after 8 seconds or cancellation, with no SQL session or provider secret in the child. No OCR, audio, video or image extraction.

**Rationale:** `pypdf` provides text per page and usable page locations without an external binary. The existing inspector already validates DOCX using standard-library ZIP/XML and rejects entity declarations. Direct XML extraction avoids loading and decompressing every `python-docx` package part. A subprocess gives a hard stop for parser CPU work; cancellation of the existing `asyncio.to_thread` inspector does not stop its thread.

**Alternatives considered:** `python-docx` 1.2.0 was present in a separate host Python but not in the project environment/lock and is unnecessary for the required text-only path. `defusedxml` was not installed and is not the existing inspector’s parser. A subprocess is preferred over a thread or an in-process `ProcessPoolExecutor` task that cannot reliably kill one wedged parse.

**Limits:** Files <=25 MiB; direct text <=100,000 characters; PDF <=500 pages; extracted text <=2,000,000 characters; <=2,048 chunks; limits are configurable downward. Keep the current XML member ceilings of 2 MiB for `[Content_Types].xml` and 8 MiB for `word/document.xml`; additionally cap DOCX members at 256 and cumulative uncompressed bytes at 64 MiB, and reject invalid paths, duplicate members, macros, encryption, DTD/entity declarations, malformed archives, CRC/decompression errors and textless sources. Read ZIP members with bounded streaming so declared sizes are never trusted by themselves.

### Chunking

Canonicalize manual source text before persistence and hashing by converting CRLF/CR to LF and stripping leading/trailing whitespace; do not apply Unicode NFKC/NFC, which can alter source content. Extraction and chunk offsets use the exact normalized text, so locator offsets can be reproduced.

**Decision:** `CharacterWindowChunker` uses a fixed 1,200-character maximum and 150-character overlap in its first version. It normalizes CRLF/CR to LF without Unicode normalization, prefers paragraph/whitespace boundaries, and records stable ordinal, content SHA-256 and immutable locator data. Pin `parser_version` and `chunker_version` on each immutable document version; leave `token_count=None`.

**Rationale:** These bounds fit 2 million characters comfortably below the 2,048-chunk cap and avoid depending on a tokenizer/model choice. Page/paragraph locators let staff verify and correct source material before publication.

**Alternatives considered:** Token-aware chunking is deferred until the selected model/tokenizer is explicitly supported. No random splitting, mutable offsets or source-path-derived IDs.

### Durable work and actual completion

**Decision:** Reuse the existing PostgreSQL outbox with exactly three concrete events: `knowledge.extract.v1`, `knowledge.index_batch.v1`, and `knowledge.verify.v1`. All are retry-safe. Each event payload has only `job_id`, `generation`, and the batch ordinal where applicable. A batch is <=32 chunks. There is one `IndexingJob` per version/index, with a mutable current generation and stable logical job ID.

Stable UUIDs and content-derived hashes identify versions/chunks/vector records. Every retry of one version/profile reuses those identities. Each vector record stores the current batch event ID; its ordinal is derivable from the associated chunk. A successful upsert marks the record `upserted`, not `indexed`; the progress count is not proof of readiness. Once all records are upserted, the verify event checks the complete relational manifest against actual Chroma IDs, metadata hashes, tenant, profile and dimensions in one bounded readback (up to 2,048 records). Only that full readback marks records `indexed` and permits ready.

The outbox claim token plus current job generation fence SQL settlement. Runtime generation is deliberately absent from the Chroma metadata/hash; stale attempts can only upsert the same immutable content/profile/IDs. An explicit retry increments the generation and creates new stage event identities. Effective status queries combine the job generation with its outbox rows, surfacing terminal failure after crashes without an observer or hidden GET write.

**Alternatives considered:** A second broker, custom ETL/orchestration framework, separate batch table, observer/trigger, generic worker rewrite, per-batch vector readback, or independent ingestion worker were rejected. Keep the existing worker’s 20-second handler timeout/60-second lease. Each provider/vector call has an explicit 8-second `asyncio.timeout`, and settings validation checks the combined batch budget fits.

The Chroma async client has no public general request-timeout or close/aclose API. Wrap calls at the adapter boundary with `asyncio.timeout(8)` and create one HTTP client per worker process. HTTPS must construct Chroma `Settings(chroma_server_ssl_verify=True)`; `None` does not enable certificate verification. Do not reach into SDK private members for cleanup. Local HTTP does not use TLS settings.

### Registration, tenant scope, and usage

**Decision:** Dedicated document endpoints call existing `Files.upload` for private upload sources, then save document/version/job/outbox/audit/logical usage in the same request `AsyncSession` transaction. The generic `/files` endpoint retains IMP-006 behavior. Manual text and upload paths are separate JSON/multipart routes, each with exactly one source. Each command carries a `client_request_key: UUID` and canonical `request_hash`; version replacement also checks expected current version. Retry carries the same typed key and expected generation.

Use `TenantContext.tenant_context(...)`, public `PropertyRepository`, and public `CatalogRepository.get_resource/get_service` contracts. A resource or service scope requires a compatible property and the two target IDs are mutually exclusive. The tenant always comes from the validated route/session. Keep management permission at the existing `manage_files` rule. Store only flat custom metadata and reject protected/system keys. Queries are paginated, read-only and authorized to managers. `Document.source_type` records the initial origin; a later immutable version may use the other accepted source type.

Logical usage counts source characters and indexed chunks with stable deduplication keys. Do not estimate provider tokens or cost.

## Observed package/runtime evidence

The repository targets Python 3.12. The root’s resolved environment reported `chromadb==1.5.9`, `langchain-openai==1.7.3`, `pypdf==6.21.4`, and a passing `uv pip check`. Earlier inspection of the project base showed pypdf, python-docx, defusedxml and chromadb were absent before the dependency setup. Therefore implementation must add/update dependencies and `uv.lock`; do not infer that an earlier base environment already contains them. The separate host Python’s `python-docx==1.2.0` is not needed.

The file inspector currently runs in `asyncio.to_thread`, checks PDF signatures rather than extracting PDF structure/text, and parses DOCX with `zipfile` plus `xml.etree.ElementTree`; it does not use `defusedxml`. It already caps two DOCX XML members but not entry count or cumulative expansion. Its thread cannot be killed on asyncio timeout, hence the separate parser process.

## Source decision reconciliation

Parent commit `2bbb912` records BASE-086–091 and aligns the root roadmap, DESIGN §11, and schema §9, preserving RF/schema identifiers and the IMP-012 publication/retrieval boundary. Those root documents remain product truth; this feature plan is implementation guidance, not a replacement source.
