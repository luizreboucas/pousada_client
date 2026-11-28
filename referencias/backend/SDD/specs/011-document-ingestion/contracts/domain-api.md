# Domain API — IMP-011 checkpoint A

Este arquivo congela os tipos puros e as assinaturas que consumidores B–F usam.
Todos os métodos recebem argumentos nomeados e tipados. `create` inicia apenas um
estado válido; `reconstitute` restaura o estado completo sem gerar UUIDs ou ler o
relógio. Ambos usam as invariantes de `__post_init__`. Transições de caso de uso usam
`dataclasses.replace`; repositórios não montam estados de workflow.

## Values

`values.py` define:

```python
class DocumentSourceType(StrEnum): ...  # upload, manual_text
class DocumentStatus(StrEnum): ...  # active, archived, deleted
class ProcessingStatus(StrEnum): ...  # queued, extracting, chunking, embedding, indexing, ready, failed
class PublicationStatus(StrEnum): ...  # draft, published, superseded, archived
class EmbeddingProviderKind(StrEnum): ...  # openai
class EmbeddingProfileStatus(StrEnum): ...  # enabled, disabled, retired
class DistanceMetric(StrEnum): ...  # cosine, l2, ip
class EmbeddingNormalization(StrEnum): ...  # none, l2
class VectorIndexBackend(StrEnum): ...  # chroma
class VectorIndexStatus(StrEnum): ...  # building, ready, active, retiring, failed
class IndexingJobStatus(StrEnum): ...  # queued, extracting, chunking, embedding, indexing, verifying, ready, failed
class VectorRecordStatus(StrEnum): ...  # pending, upserted, indexed, failed
class SourceFormat(StrEnum): ...  # pdf, docx, txt, markdown
```

`DocumentScope(*, property_id: UUID | None = None, resource_id: UUID | None = None,
service_id: UUID | None = None)` permits company scope, property scope, or a single
resource/service within a property. Tenant identity stays on the owning aggregate.

`MetadataEntry(*, key: str, value: str | int | float | bool)` stores normalized
lowercase keys and flat finite scalar values. Caller metadata is a sorted immutable
tuple, at most 32 entries, key length at most 64, string value length at most 1,024,
valid UTF-8, and canonical JSON size at most 8,192 bytes. Caller metadata rejects protected keys
listed by `PROTECTED_METADATA_KEYS`: `tenant_id`, `document_id`, `version_id`,
`document_version_id`, `version`, `title`, `file_id`, `source_text`,
`client_request_key`, `created_by_membership_id`, `chunk_id`, `profile_id`,
`embedding_profile_id`, `index_id`, `vector_index_id`, `job_id`,
`retry_client_request_key`, `retry_request_hash`, `attempt_count`,
`expected_chunk_count`, `indexed_chunk_count`, `searchable`, `source_type`,
`category`, `language`, `property_id`, `resource_id`, `service_id`, `scope`,
`metadata`, `processing_status`, `publication_status`, `status`, `content_hash`,
`metadata_hash`, `request_hash`, `locator`, `created_at`, `updated_at`,
`published_at`, `current_published_version_id`, `valid_from`, `valid_until`,
`generation`, `runtime_generation`, `error_code`, and `error_detail`. Vector system
metadata uses the same scalar value type and a separate fixed key set.

`ChunkLocator(*, char_start: int, char_end: int, page_start: int | None = None,
page_end: int | None = None, section_path: tuple[str, ...] = ())` uses half-open offsets
into normalized extracted text and one-based optional page bounds.

`ChromaNamespace(*, tenant: str, database: str, collection: str)` holds names generated
by the server. A caller, free metadata, and an agent never select these names.

The limits are title 255 characters, category 64, language 35, manual text 100,000,
extracted text 2,000,000, one chunk 1,200, and 2,048 chunks per version. Manual text
canonicalization replaces CRLF/CR with LF and strips leading/trailing whitespace; it
does not normalize Unicode. Uploaded content hashes use original bytes. Extracted
text normalizes line endings only, and locators refer to that exact text.

Pure helpers are `normalize_manual_text(text: str) -> str`,
`normalize_extracted_text(text: str) -> str`, `sha256_text(text: str) -> str`,
`metadata_sha256(entries: tuple[MetadataEntry, ...]) -> str`, and the deterministic ID
functions `stable_chunk_id(version_id: UUID, ordinal: int) -> UUID`,
`stable_indexing_job_id(tenant_id: UUID, version_id: UUID, index_id: UUID) -> UUID`,
`stable_vector_record_id(index_id: UUID, chunk_id: UUID) -> UUID`, and
`stable_external_vector_id(index_id: UUID, chunk_id: UUID) -> str`. Vector metadata
hashes exclude `metadata_hash`, `generation`, and `runtime_generation`. Source text,
metadata serialization, and digest inputs with invalid UTF-8 raise a safe
`DocumentDomainError` without echoing the offending value.

## Seven aggregates

Every field below is frozen. Timestamp arguments are timezone-aware UTC. Optional
normalization, error, and status invariants are checked on both lifecycle paths.

```python
@dataclass(frozen=True, kw_only=True)
class Document:
    id: UUID
    tenant_id: UUID
    title: str
    source_type: DocumentSourceType
    created_by_membership_id: UUID
    status: DocumentStatus
    created_at: datetime
    updated_at: datetime
    deleted_at: datetime | None
    current_published_version_id: UUID | None

    @classmethod
    def create(cls, *, id: UUID, tenant_id: UUID, title: str,
               source_type: DocumentSourceType, created_by_membership_id: UUID,
               created_at: datetime) -> Document: ...
    @classmethod
    def reconstitute(cls, *, id: UUID, tenant_id: UUID, title: str,
                     source_type: DocumentSourceType,
                     created_by_membership_id: UUID, status: DocumentStatus,
                     created_at: datetime, updated_at: datetime,
                     deleted_at: datetime | None,
                     current_published_version_id: UUID | None) -> Document: ...


@dataclass(frozen=True, kw_only=True)
class DocumentVersion:
    id: UUID
    tenant_id: UUID
    document_id: UUID
    version: int
    file_id: UUID | None
    source_text: str | None
    content_hash: str
    scope: DocumentScope
    category: str | None
    language: str | None
    metadata: tuple[MetadataEntry, ...]
    valid_from: datetime | None
    valid_until: datetime | None
    processing_status: ProcessingStatus
    publication_status: PublicationStatus
    parser_version: str | None
    chunker_version: str | None
    error_code: str | None
    error_detail: str | None
    created_at: datetime
    updated_at: datetime
    created_by_membership_id: UUID
    client_request_key: UUID
    request_hash: str

    @classmethod
    def create(cls, *, id: UUID, tenant_id: UUID, document_id: UUID,
               version: int, file_id: UUID | None, source_text: str | None,
               content_hash: str | None = None, scope: DocumentScope,
               category: str | None, language: str | None,
               metadata: tuple[MetadataEntry, ...], valid_from: datetime | None,
               valid_until: datetime | None, created_at: datetime,
               created_by_membership_id: UUID, client_request_key: UUID,
               request_hash: str) -> DocumentVersion: ...
    @classmethod
    def reconstitute(cls, *, id: UUID, tenant_id: UUID, document_id: UUID,
                     version: int, file_id: UUID | None, source_text: str | None,
                     content_hash: str, scope: DocumentScope,
                     category: str | None, language: str | None,
                     metadata: tuple[MetadataEntry, ...],
                     valid_from: datetime | None, valid_until: datetime | None,
                     processing_status: ProcessingStatus,
                     publication_status: PublicationStatus,
                     parser_version: str | None, chunker_version: str | None,
                     error_code: str | None, error_detail: str | None,
                     created_at: datetime, updated_at: datetime,
                     created_by_membership_id: UUID, client_request_key: UUID,
                     request_hash: str) -> DocumentVersion: ...
```

`DocumentVersion.create` starts `queued`/`draft`, with no parser/chunker version or
error. Exactly one of `file_id` and canonical `source_text` is present. For text,
`content_hash` is calculated if omitted and a supplied hash must match; for upload, a
verified original-file SHA-256 is required. The version exposes a derived read-only
`source_type` property. `client_request_key` is the UUID from the JSON/form command,
never a header or content hash. The logical title remains on `Document`: it is accepted
only on initial document creation, and new-version commands have no title field. Their
request hash covers document ID, source and context fields, metadata, validity, and
expected version; initial registration also includes title.

```python
@dataclass(frozen=True, kw_only=True)
class DocumentChunk:
    id: UUID
    tenant_id: UUID
    document_version_id: UUID
    ordinal: int
    text: str
    content_hash: str
    token_count: int | None
    locator: ChunkLocator
    created_at: datetime

    @classmethod
    def create(cls, *, id: UUID, tenant_id: UUID,
               document_version_id: UUID, ordinal: int, text: str,
               token_count: int | None, locator: ChunkLocator,
               created_at: datetime) -> DocumentChunk: ...
    @classmethod
    def reconstitute(cls, *, id: UUID, tenant_id: UUID,
                     document_version_id: UUID, ordinal: int, text: str,
                     content_hash: str, token_count: int | None,
                     locator: ChunkLocator, created_at: datetime) -> DocumentChunk: ...


@dataclass(frozen=True, kw_only=True)
class EmbeddingProfile:
    id: UUID
    code: str
    provider: EmbeddingProviderKind
    model_name: str
    model_revision: str
    dimensions: int
    distance_metric: DistanceMetric
    normalization: EmbeddingNormalization
    status: EmbeddingProfileStatus
    created_at: datetime
    updated_at: datetime

    @classmethod
    def create(cls, *, id: UUID, code: str, provider: EmbeddingProviderKind,
               model_name: str, model_revision: str, dimensions: int,
               distance_metric: DistanceMetric,
               normalization: EmbeddingNormalization,
               status: EmbeddingProfileStatus,
               created_at: datetime) -> EmbeddingProfile: ...
    @classmethod
    def reconstitute(cls, *, id: UUID, code: str,
                     provider: EmbeddingProviderKind, model_name: str,
                     model_revision: str, dimensions: int,
                     distance_metric: DistanceMetric,
                     normalization: EmbeddingNormalization,
                     status: EmbeddingProfileStatus, created_at: datetime,
                     updated_at: datetime) -> EmbeddingProfile: ...

    def has_same_configuration(self, other: EmbeddingProfile) -> bool: ...


# has_same_configuration compares code, provider, model, revision, dimensions, metric,
# and normalization only; it excludes ID, status, and timestamps.

@dataclass(frozen=True, kw_only=True)
class VectorIndex:
    id: UUID
    tenant_id: UUID
    embedding_profile_id: UUID
    backend: VectorIndexBackend
    environment: str
    namespace_locator: ChromaNamespace
    generation: int
    status: VectorIndexStatus
    created_at: datetime
    updated_at: datetime

    @classmethod
    def create(cls, *, id: UUID, tenant_id: UUID,
               embedding_profile_id: UUID, backend: VectorIndexBackend,
               environment: str, namespace_locator: ChromaNamespace,
               generation: int, created_at: datetime) -> VectorIndex: ...
    @classmethod
    def reconstitute(cls, *, id: UUID, tenant_id: UUID,
                     embedding_profile_id: UUID, backend: VectorIndexBackend,
                     environment: str, namespace_locator: ChromaNamespace,
                     generation: int, status: VectorIndexStatus,
                     created_at: datetime, updated_at: datetime) -> VectorIndex: ...


@dataclass(frozen=True, kw_only=True)
class IndexingJob:
    id: UUID
    tenant_id: UUID
    document_version_id: UUID
    vector_index_id: UUID
    generation: int
    status: IndexingJobStatus
    attempt_count: int
    expected_chunk_count: int | None
    indexed_chunk_count: int
    extraction_event_id: UUID
    verify_event_id: UUID | None
    retry_client_request_key: UUID | None
    retry_request_hash: str | None
    started_at: datetime | None
    finished_at: datetime | None
    last_error: str | None
    created_at: datetime
    updated_at: datetime

    @classmethod
    def create(cls, *, id: UUID, tenant_id: UUID,
               document_version_id: UUID, vector_index_id: UUID,
               extraction_event_id: UUID, created_at: datetime) -> IndexingJob: ...
    @classmethod
    def reconstitute(cls, *, id: UUID, tenant_id: UUID,
                     document_version_id: UUID, vector_index_id: UUID,
                     generation: int, status: IndexingJobStatus,
                     attempt_count: int, expected_chunk_count: int | None,
                     indexed_chunk_count: int, extraction_event_id: UUID,
                     verify_event_id: UUID | None,
                     retry_client_request_key: UUID | None,
                     retry_request_hash: str | None,
                     started_at: datetime | None, finished_at: datetime | None,
                     last_error: str | None, created_at: datetime,
                     updated_at: datetime) -> IndexingJob: ...


@dataclass(frozen=True, kw_only=True)
class VectorRecord:
    id: UUID
    tenant_id: UUID
    document_chunk_id: UUID
    vector_index_id: UUID
    indexing_job_id: UUID
    external_vector_id: str
    batch_event_id: UUID
    content_hash: str
    metadata_hash: str
    sync_status: VectorRecordStatus
    indexed_at: datetime | None
    last_error: str | None
    created_at: datetime
    updated_at: datetime

    @classmethod
    def create(cls, *, id: UUID, tenant_id: UUID,
               document_chunk_id: UUID, vector_index_id: UUID,
               indexing_job_id: UUID, external_vector_id: str,
               batch_event_id: UUID, content_hash: str, metadata_hash: str,
               created_at: datetime) -> VectorRecord: ...
    @classmethod
    def reconstitute(cls, *, id: UUID, tenant_id: UUID,
                     document_chunk_id: UUID, vector_index_id: UUID,
                     indexing_job_id: UUID, external_vector_id: str,
                     batch_event_id: UUID, content_hash: str,
                     metadata_hash: str, sync_status: VectorRecordStatus,
                     indexed_at: datetime | None, last_error: str | None,
                     created_at: datetime, updated_at: datetime) -> VectorRecord: ...
```

`has_same_configuration` compares only code, provider, model name, model revision,
dimensions, metric, and normalization. It excludes ID, status, and timestamps. The
caller separately requires enabled status; provider/model/revision strings reject NUL
and have no defaults.

IDs are passed by the caller. `stable_chunk_id` uses version ID and ordinal;
`stable_indexing_job_id` uses tenant/version/index; vector record and Chroma IDs use
index/chunk identity. Chroma generation is collection identity; retry generation is
not part of vector IDs or metadata. `VectorRecordStatus.UPSERTED` is progress only.
`IndexingJobStatus.READY` requires the full expected count and verification event;
`indexed_chunk_count` remains zero until final readback succeeds.

Initial states from `create`: `Document` is active with no published pointer;
`DocumentVersion` is queued/draft; `VectorIndex` is building; `IndexingJob` is queued
at generation1 with zero attempts and no manifest; `VectorRecord` is pending. The
application supplies the explicit ID and creation timestamp; updated timestamps start
equal to creation time. `DocumentChunk.create` computes its content hash from text.

## Query and processing values

`DocumentListQuery(*, limit: int, offset: int, category: str | None, language: str |
None, property_id: UUID | None, resource_id: UUID | None, service_id: UUID | None,
processing_status: ProcessingStatus | None)` validates limit 1–100, nonnegative offset,
and compatible scope filters.

`DocumentSummary` fields: `document_id`, `version_id`, `version`, `title`, `source_type`,
`category`, `language`, `scope`, `processing_status`, `publication_status`,
`document_created_at`, `version_created_at`, and safe `error_code`.

`EffectiveJobStatus` fields: `job_id`, `generation`, `status: IndexingJobStatus`,
`expected_chunk_count`, `indexed_chunk_count`, `error_code`, and safe `error_detail`. It
is a read-only projection from the current job generation and associated outbox events.

`ExtractedSpan` fields: `char_start`, `char_end`, `page_number`, `section_path`.
`ExtractedDocument` fields: `text` (excluded from `repr`) and ordered `spans`.
`ChunkDraft` fields: `ordinal`, `text` (excluded from `repr`), and `locator`; its
`content_hash` property hashes its normalized UTF-8 text. Chunking returns drafts only;
the application materializes `DocumentChunk` with `stable_chunk_id`, tenant, and time.

`VectorInput` fields: `external_vector_id`, finite `embedding`, and sorted flat
`metadata`. Its `metadata_hash` property hashes the canonical metadata tuple. The only
metadata keys are `tenant_id`, `document_id`, `document_version_id`, `chunk_id`,
`vector_index_id`, `embedding_profile_id`, `content_hash`, and `searchable=false`.
`VectorSnapshot` returns the actual ID, embedding, and those metadata keys plus
`metadata_hash`. Verification checks finite values, dimensions and exact manifest IDs
and hashes, not exact float equality. `VerifiedManifest` contains `expected_count` and
sorted `(external_vector_id, content_hash, metadata_hash)` tuples.

## Ports

All ports are `Protocol`s. Repositories expose persistence reads/writes only; they do
not own a transaction, retry, outbox event, claim check, readiness decision, or
aggregate transition. `get_latest_version` selects the highest document version,
descending; `list_versions` is ordered by version descending. Chunk lists are ordered
by ordinal ascending. `ensure_configured` inserts the complete profile only when the
code is absent and returns the existing profile unchanged otherwise; the caller
compares it with settings and rejects drift. No profile `save` is provided.

```python
class DocumentRepository(Protocol):
    async def add_document(self, document: Document) -> None: ...
    async def add_version(self, version: DocumentVersion) -> None: ...
    async def save_version(self, version: DocumentVersion) -> None: ...
    async def get_document(self, tenant_id: UUID, document_id: UUID, *, lock: bool = False) -> Document | None: ...
    async def get_version(self, tenant_id: UUID, document_id: UUID, version: int, *, lock: bool = False) -> DocumentVersion | None: ...
    async def get_version_by_id(self, tenant_id: UUID, version_id: UUID, *, lock: bool = False) -> DocumentVersion | None: ...
    async def get_latest_version(self, tenant_id: UUID, document_id: UUID, *, lock: bool = False) -> DocumentVersion | None: ...
    async def list_versions(self, tenant_id: UUID, document_id: UUID, *, limit: int, offset: int) -> tuple[DocumentVersion, ...]: ...
    async def get_by_client_request_key(self, tenant_id: UUID, client_request_key: UUID) -> DocumentVersion | None: ...
    async def list_documents(self, tenant_id: UUID, query: DocumentListQuery) -> tuple[DocumentSummary, ...]: ...

class DocumentChunkRepository(Protocol):
    async def add_many(self, chunks: tuple[DocumentChunk, ...]) -> None: ...
    async def list_for_batch(self, tenant_id: UUID, document_version_id: UUID, batch_ordinal: int) -> tuple[DocumentChunk, ...]: ...
    async def list_for_version(self, tenant_id: UUID, document_version_id: UUID, *, limit: int, offset: int) -> tuple[DocumentChunk, ...]: ...

class EmbeddingProfileRepository(Protocol):
    async def get_by_code(self, code: str) -> EmbeddingProfile | None: ...
    async def get_by_id(self, profile_id: UUID) -> EmbeddingProfile | None: ...
    async def ensure_configured(self, profile: EmbeddingProfile) -> EmbeddingProfile: ...

class IndexingJobRepository(Protocol):
    async def add(self, job: IndexingJob) -> None: ...
    async def save(self, job: IndexingJob) -> None: ...
    async def get(self, tenant_id: UUID, job_id: UUID, *, lock: bool = False) -> IndexingJob | None: ...
    async def get_for_version_index(self, tenant_id: UUID, version_id: UUID, vector_index_id: UUID, *, lock: bool = False) -> IndexingJob | None: ...
    async def list_for_version(self, tenant_id: UUID, version_id: UUID) -> tuple[IndexingJob, ...]: ...
    async def get_effective_status(self, tenant_id: UUID, job_id: UUID) -> EffectiveJobStatus | None: ...

class VectorRecordRepository(Protocol):
    async def add_many(self, records: tuple[VectorRecord, ...]) -> None: ...
    async def save_many(self, records: tuple[VectorRecord, ...]) -> None: ...
    async def list_for_batch(self, tenant_id: UUID, job_id: UUID, batch_ordinal: int, *, lock: bool = False) -> tuple[VectorRecord, ...]: ...
    async def list_for_job(self, tenant_id: UUID, job_id: UUID, *, lock: bool = False) -> tuple[VectorRecord, ...]: ...

class VectorIndexRepository(Protocol):
    async def get_by_scope(self, tenant_id: UUID, embedding_profile_id: UUID, environment: str, generation: int) -> VectorIndex | None: ...
    async def add(self, index: VectorIndex) -> None: ...
    async def save(self, index: VectorIndex) -> None: ...
    async def get(self, tenant_id: UUID, vector_index_id: UUID) -> VectorIndex | None: ...

class DocumentExtractor(Protocol):
    async def extract(self, content: bytes, source_format: SourceFormat) -> ExtractedDocument: ...

class DocumentChunker(Protocol):
    def chunk(self, document: ExtractedDocument) -> tuple[ChunkDraft, ...]: ...

class EmbeddingProvider(Protocol):
    async def embed(self, profile: EmbeddingProfile, texts: tuple[str, ...]) -> tuple[tuple[float, ...], ...]: ...

class VectorIndexClient(Protocol):
    async def ensure_index(self, index: VectorIndex, profile: EmbeddingProfile) -> None: ...
    async def upsert(self, index: VectorIndex, records: tuple[VectorInput, ...]) -> None: ...
    async def get(self, index: VectorIndex, document_version_id: UUID) -> tuple[VectorSnapshot, ...]: ...
```

`IndexingJobRepository.list_for_version` localiza o perfil histórico sem depender do
perfil atual das settings. IMP-011 cria um job por versão; o caso de consulta exige
um resultado inequívoco e não escolhe arbitrariamente entre perfis. Reindexação e
seleção com múltiplos jobs pertencem ao IMP-012. O repositório só retorna os dados.
