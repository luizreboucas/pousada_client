# Contract — IMP-012-B reindexação e cutover

Este contrato é pure-domain/application. Não importa FastAPI, Pydantic, SQLAlchemy, Chroma, SDK ou sessão. As assinaturas exatas dos Protocols permanecem sujeitas ao freeze com root após o gate A.

## Tipos e agregados

### `IndexingJob`

`IndexingJob` representa uma prova para um par exato versão/índice e tem kind imutável:

- `source`: evento inicial obrigatório `knowledge.extract.v1`; continua o fluxo existente de parser, chunker, embedding, index e verify. Um SOURCE pode ter extração e vários eventos de lote independentes em voo ao mesmo tempo; preserve a projeção/fencing A e não invente um `current_event_id` único.
- `reindex`: evento inicial obrigatório `knowledge.reindex_batch.v1`; começa dos `DocumentChunk` persistidos, calcula embeddings com o profile do índice alvo e não roda extração ou criação de chunks.

O domínio expõe início tipado, sem um `extraction_event_id` fictício:

```python
@dataclass(frozen=True, kw_only=True)
class SourceStart:
    extraction_event_id: UUID

@dataclass(frozen=True, kw_only=True)
class ReindexStart:
    reindex_event_id: UUID

IndexingJobStart = SourceStart | ReindexStart
```

A classe expõe `IndexingJob.create(..., start: IndexingJobStart, ...)` e `reconstitute(...)`; `create_source(...)` e `create_reindex(...)` podem ser conveniências tipadas. Reindex recebe a contagem de chunks existente (1..2048) ao criar. Ambos mantêm tenant, versão, índice, generation, status, retry, verify event e timestamps; somente REINDEX tem cursor/ordinal e `current_event_id` sequencial. SOURCE preserva extração e vários lotes independentes de A. SOURCE queued nunca executado pode ser `CANCELLED` com `started_at=None` e `finished_at` factual; reconstituição não inventa horário.

`get_source_for_version(tenant_id, version_id)` retorna somente o SOURCE único. `get_for_version_index(tenant_id, version_id, vector_index_id)` é exato. `list_for_version` pode ter vários resultados e nunca autoriza escolher o primeiro. `VectorRecord.indexing_job_id` pode apontar a qualquer kind, sempre com versão/índice/tenant idênticos. O ID persistido do SOURCE permanece identidade lógica nos retries mesmo se o target físico mudar; `_job_identity` e extraction-handler validation não o recalculam do `vector_index_id` mutável. Cada prepared attempt captura índice físico e generation.

### `VectorIndexReindexOperation`

Campos de domínio: `id`, tenant, expected active index ID, target index ID, persisted `environment`, client request key/hash, status, attempt generation, current event ID, cursors `last_document_id`/`last_source_job_id`, monotonic `event_sequence` e timestamps/erro allowlisted. Composite tenant/index/environment FKs provam que índices antigo/alvo compartilham ambiente; partial uniqueness usa a coluna persistida. Profile e geração do target são derivados do `VectorIndex` persistido; caller não fornece dimensão, modelo, namespace ou environment de storage.

Estados: `QUEUED -> COPYING -> QUIESCING_SOURCES -> CATCHING_UP -> SUCCEEDED`, com `FAILED` visível e `CANCELLED` apenas pela política explícita. `QUIESCING_SOURCES` enumera SOURCE jobs do índice antigo em páginas de no máximo32. A classe expõe `create(...)` e `reconstitute(...)`; create recebe dados tipados explícitos e reconstitute restaura sem efeito colateral.

Uma operação não terminal por tenant/environment. `same client_request_key + same canonical hash` devolve a operação existente antes de validar o active-index CAS atual, para replay depois de cutover. Mesma chave/hash divergente produz conflito. Nova chave durante campanha ativa produz `reindex_operation_exists`. O hash de intenção inclui profile alvo e expected active index.

## Requisições de aplicação

```python
class ReindexIndex:
    async def request(
        self, tenant_id: UUID, actor_id: UUID, command: StartIndexReindex
    ) -> VectorIndexReindexOperation: ...

    async def retry(
        self, tenant_id: UUID, actor_id: UUID, operation_id: UUID,
        command: RetryIndexReindex
    ) -> VectorIndexReindexOperation: ...

    async def get_status(
        self, tenant_id: UUID, actor_id: UUID, operation_id: UUID
    ) -> VectorIndexReindexStatus: ...

class ReindexDocumentVersion:
    async def request(
        self, tenant_id: UUID, actor_id: UUID, document_id: UUID,
        version_id: UUID, command: ReindexDocumentVersionCommand
    ) -> IndexingJob: ...

    async def retry(
        self, tenant_id: UUID, actor_id: UUID, document_id: UUID,
        version_id: UUID, job_id: UUID, command: RetryReindexJob
    ) -> IndexingJob: ...
```

Per-version request key/hash are persisted in an immutable `DocumentVersionReindexRequest` receipt that maps the request to an exact `IndexingJob` and stores `accepted_generation`. The application checks this receipt before expected-active CAS, profile status, or current job state; equivalent replay returns the original job and accepted generation, and key reuse with another canonical hash conflicts. Different receipts may point to the same physical job when a bulk campaign or an earlier exact-pair no-op already created it. This request receipt is separate from the SOURCE/REINDEX retry key.

The HTTP actor is authorized via existing `manage_files`, tenant membership, pilot and document/catalog scope. Application reads `Clock.now()` and verifies authorization after the tenant lock. Resolve the explicit `profile_code`: if it matches the complete server-configured profile, composition may idempotently ensure/create that exact immutable global record; another code must resolve to an already persisted ENABLED profile. A same-code/different-content record conflicts and is never updated/reactivated. Reindex is never triggered as a side effect of a publish request.

## Operation acceptance

1. Reuse the request transaction and lock tenant first.
2. Resolve same-key operation replay before checking the expected active pointer or profile state. A changed hash conflicts.
3. Revalidate tenant/pilot/access, resolve the current active index, and require it to match `expected_active_vector_index_id`. Resolve the explicit target profile code under the rule above.
4. Allocate the next unused generation for `(tenant, target profile, environment)`, generate namespace server-side, and create a new BUILDING `VectorIndex`, operation, outbox start event and audit record atomically. Do no external I/O in this transaction.
5. The operation's first worker event explicitly provisions/verifies the target collection through the existing pure vector-index client. The request does not treat a missing collection as valid or write to the old index under the target profile.

## Per-version selection and no-op

For each current published version, or an explicitly requested eligible draft:

- Require an active document and complete immutable-origin materialization proof: SOURCE READY with exact verify ACK `processed`, or SOURCE FAILED with extraction ACK `processed` and a complete persisted chunk manifest (expected count, contiguous ordinals, same version, stable IDs/content hashes, parser/chunker facts). The source profile may be RETIRED/DISABLED as historical provenance; it is never used to calculate target vectors. If a failed SOURCE already targets the ACTIVE index, do not create REINDEX for the same pair; use explicit retry of that SOURCE. An already-ready exact pair follows the no-op rule below.
- For bulk campaign, the source may be the currently published version; its one successful `DocumentPublicationJob` supplies the unchanged logical publication revision.
- Use only stored chunk text and metadata. Load the persisted target profile/index and verify the profile/model/dimension/metric/normalization binding before calculating embeddings.
- If exact `(version, target index)` already has SOURCE READY + verify ACK `processed`, return it as a complete no-op proof. If it has REINDEX READY + ACK, same. If exact pair is queued/processing, return or resume that aggregate. Do not create another job/records for the pair. A terminal failed job requires explicit retry with expected generation and idempotency key/hash. A failed SOURCE with full origin on a different index uses REINDEX; if it is already on the target index, explicit SOURCE retry obeys the unique pair constraint.
- For a new client request, persist its immutable receipt after replay lookup and intent validation, even if the exact pair maps to an existing campaign-created/no-op job. Preserve the receipt's accepted generation across later progress; do not use the processing job's retry key as an alias.
- SOURCE `READY`/`FAILED` is historical origin status; active-index REINDEX `READY` is a separate physical proof. Public projections show both with kind/index identity; no consumer selects an arbitrary row from a version list.
- A target record gets a newly computed base metadata hash for the target profile/index. The source `VectorRecord` is never mutated. For an already published current version, each target metadata batch uses the old logical publication revision and recomputes `publication_hash` from the new base hash. The final reindex verify event checks the full exact target manifest before SQL marks the new job READY.

## Bounded event protocol

All payloads use `schema_version: 1`, UUID/enum/integer fields only, and include job/operation identity, current generation and stage/ordinal. No event includes source text, embeddings, vector lists, profile secrets, Chroma namespace, bearer, or caller-controlled filters.

| Event | Payload fields | Effect |
| --- | --- | --- |
| `knowledge.reindex_index_page.v1` | operation ID, target index ID, expected active index ID, attempt generation, event sequence | In a short SQL transaction, scan at most32 current published versions after the persisted keyset cursor; create/reuse exact reindex jobs and next child events, then advance cursor/event atomically. |
| `knowledge.reindex_source_page.v1` | operation ID, old index ID, attempt generation, source-job keyset cursor | Under a short tenant-first transaction, scan at most32 SOURCE jobs on the old index. Fence queued/unstarted work without `started_at`; active claims defer that row/page. Preserve terminal SOURCE facts and advance the cursor durably. |
| `knowledge.reindex_batch.v1` | reindex job ID, version ID, target index ID, attempt generation, batch ordinal | Load at most32 exact chunks, compute new embeddings under target profile, upsert existing target collection and read back exact base manifest outside SQL; short settlement advances one ordinal and current event. No Chroma text/vector IDs are persisted in outbox payload. |
| `knowledge.reindex_publish_batch.v1` | reindex job ID, version ID, target index ID, logical publication revision, attempt generation, batch ordinal | For a still-current logically published version, update the already reindexed target IDs with target-profile publication metadata/hash and read back the exact batch outside SQL. A stale version cannot change publication state. |
| `knowledge.reindex_verify.v1` | reindex job ID, version ID, target index ID, attempt generation, expected count, optional logical publication revision | Read back the complete <=2048 target manifest. A later tenant-first SQL settlement checks current event/claim/generation, version/index/profile/source binding, final hashes and current publication relationship; only then sets READY and the current verify event. A published manifest includes the exact logical revision; a base-only verification omits it. |
| `knowledge.reindex_index_check.v1` | operation ID, expected active ID, target ID, attempt generation, event sequence | Under tenant lock, compare every current published pointer with exact target READY+processed-ACK proof. If missing, schedule catch-up/page events and retain old ACTIVE. If complete and target profile policy permits, atomically set old RETIRING and target ACTIVE. |

The parent campaign's published-version scan and source-job quiescence scan are cursor-bounded to32 rows per event. Final coverage is checked with one relational `NOT EXISTS`/anti-join over current pointers, logical publication successes, target READY proofs and processed verify ACKs; it does not load or iterate every version/manifest in Python under the tenant lock. A global `EXISTS` check also detects a new blocking SOURCE or live physical claim whose ID fell before the saved cursor; if found, retain old ACTIVE and restart a bounded source sweep from the beginning. The gate includes claims for SOURCE, REINDEX and publication writes that target the old physical index. Known live claims defer cutover; if a remote call outlives an expired claim, its prepared callback remains fenced to the captured old index and schedules exact compensation. Successful publication/retirement settlements during COPYING/CATCHING_UP notify the active campaign durably. Every child settlement wakes the campaign. Each trigger advances `event_sequence`; coalescing preserves phase and committed cursors. A stale page may advance only when its event sequence and cursor match; page cursor plus child outbox fanout commit atomically. Otherwise a continuation observes the committed cursor or replays idempotently from it, so a wake cannot discard an unprocessed page. Stale campaign events that no longer own the current event ACK without overwriting state. A target profile that became RETIRED may finish already accepted child work but cannot schedule missing catch-up; if any current pointer is missing, the campaign remains without cutover. DISABLED prevents new batches/settlement/cutover; the visible BUILDING target and confirmed progress remain for revalidated retry after re-enablement. Do not automatically clean a target that may still be retried. Cleanup of abandoned failed targets is outside B; mandatory B cleanup covers the old index after cutover.

`VectorRecord.batch_event_id` remains the originating `knowledge.reindex_batch.v1` event even after publication metadata is written, as in A. Publication has separate batch events and a final verification whose payload and deterministic identity bind the logical publication revision. Base-only and published verification events have distinct identities. When logical publication belongs to another physical index, search and campaign coverage require a REINDEX verify ACK for the current logical revision; a READY draft/base proof alone cannot authorize cutover after that version is published elsewhere. When Publication A itself succeeds on the target physical index, its own publication proof plus the exact READY/base ACK is sufficient. A request to publish a draft may use the base READY proof and performs its own complete publication write/readback without rewriting the REINDEX job.

Batch and provider limits: no more than32 vectors per event; at most8 seconds for one embedding/upsert/publish/readback call; target manifest max2048 vectors per version. SQL is closed during every embedding, Chroma provision, write or readback. Outbox/SQL retry never advances the cursor unless that exact external readback succeeded.

## SOURCE quiescence and recovery

The operation does not turn A's multi-event SOURCE job into a single-current-event state machine. A tenant-first `knowledge.reindex_source_page.v1` transaction reads at most32 source jobs for the old index and checks their extraction, verify/batch outbox events and active claims. A live claim delays cutover; no external call or claim-expiry wait occurs while SQL is open. Generation/event identity fences stale SQL settlement. A late callback keeps the old physical index from its prepared work; it cannot mutate a newer attempt and may schedule only exact allowed compensation for the old index.

- A queued SOURCE with `started_at=NULL`, no records and no live claim is fenced as `CANCELLED`; leave `started_at` null and record only the actual cancellation time in `finished_at`. Its version projection is safe `FAILED`/`reindex_required`, never an unsupported `cancelled` processing status or READY.
- Preserve terminal SOURCE `READY` and `FAILED` as historical facts. For explicit post-cutover retry with no chunks, no `VectorRecord` rows and no active claims, retain the SOURCE ID, move its target to the ACTIVE index, increment generation and enqueue a fresh extraction event. Do not recompute that persisted source ID from the mutable index; generation/current extraction event fence old callbacks. Ordinary parser failures without valid materialization retain A's recovery semantics.
- If extraction ACK is `processed` and persisted facts prove exactly `expected_chunk_count` chunks with contiguous ordinals, same tenant/version, stable IDs, recomputed hashes and parser/chunker versions, recover a failed SOURCE through a distinct REINDEX only if ACTIVE differs from the SOURCE index. SOURCE remains `FAILED`; old records/FKs stay on the old index. REINDEX final verify sets only `DocumentVersion.processing_status=READY` and clears its processing error; it preserves content, metadata, parser/chunker facts, publication pointer/status/revision and `published_at`. If SOURCE already targets ACTIVE, pair uniqueness forbids a second job; use explicit retry of SOURCE. Partial chunks/unverifiable extraction do not prove readiness.
- A source profile may be DISABLED/RETIRED as historical provenance. Only target status governs new work. Public projection exposes source historical status/error, current-index physical proof/status and logical publication independently.

## Cutover and search proof

The final check locks tenant before operation/index/documents, and verifies:

- current active ID equals the captured expected old index, target is this operation's BUILDING index and target profile remains valid by status rules;
- source-quiescence pages reached the end and the global `EXISTS` check finds no blocking old-index SOURCE work or live SOURCE/REINDEX/publication claim; a newly inserted source behind the keyset cursor forces a new bounded sweep. Queued-never-started work is fenced without fabricated `started_at`; expired remote calls may still complete only on the old physical index and receive compensation.
- relational anti-join confirms every current published pointer has one successful logical publication plus exact target-index/profile SOURCE or REINDEX READY manifest and processed verify ACK; no full-set manifest iteration runs in Python under one lock.
- no current published version changed after the computed proof set because all A mutation paths acquire the same tenant lock and notify/reconcile the campaign;
- current tenant/pilot/access and any existing A publish/retire scope checks still pass.

If incomplete, it creates/reuses missing target work, emits the next check and leaves old `ACTIVE`; it never holds SQL open while reindexing. On success it commits old `ACTIVE -> RETIRING`, target `BUILDING -> READY -> ACTIVE`, operation `SUCCEEDED`, audit, and exact old-index cleanup intent atomically. The cutover transaction never updates a document pointer, logical publication status/revision, or `published_at`; a separate successful physical REINDEX proof may update only the version's processing status as specified above.

Search continues to select publication logic through the current document pointer and its one successful publication record, regardless of that record's historical `vector_index_id`. It then requires the active index's persisted profile and exact READY source/reindex manifest with processed verify ACK, plus A's validity, catalog, tenant, scope, chunk and content checks, in its final coherent read snapshot. A successful publication record by itself is not physical proof for the active index.

## New uploads, metadata-only and publication retry

- **New text/upload**: first resolve accepted request-key replay and return the existing version/job if hash matches, even if settings changed. For new intent, resolve the explicitly configured persisted profile; it must match the current ACTIVE profile. Reuse that exact active index, including generation >1; mismatch returns `reindex_required` before stored file/version/job/usage effects. With no active index, use A's explicit initial profile bootstrap. Never select BUILDING/RETIRING/RETIRED as new-ingest target.
- **Metadata-only**: preserve BASE-106. Select the unique SOURCE job from the latest version for origin provenance; accept raw SOURCE READY or a complete immutable-origin proof from extraction ACK plus the full chunk manifest when SOURCE is FAILED. A ready private file is still required for upload. Separately require a READY/verify-ACK physical proof for the latest version on the current ACTIVE index before creating metadata-only work. Source profile status does not block historical content. Process the new immutable version with the enabled active profile/index; do not consult configured ingestion settings, choose a REINDEX job as the logical source, copy chunks/vectors or create file bytes.
- **Publication**: a new logical publication requires complete READY/ACK proof on the active index; otherwise return `reindex_required`, with no implicit per-version reindex. A failed/uncertain existing job may be retargeted only through explicit retry when revision/pointer/generation remain current and target reindex READY/ACK proof exists. Keep ID, key/hash/revision; audit from/to; increment generation, set target index, zero ordinal and clear verify ID, then rewrite/read back the whole target manifest. Retry-key replay returns its original accepted generation. A SUCCEEDED job never retargets.
- **Late callbacks**: event/prepared work includes the physical target index. After retarget or retirement, old callback cannot read the mutable `job.vector_index_id` as its I/O target, fail/advance the new generation, or alter source/version/publication. It can only schedule the exact allowed cleanup scope for the old index.

## Ports (pure Python)

These are illustrative method contracts, not implementations; final names/signatures are part of the pre-code freeze.

```python
class IndexingJobRepository(Protocol):
    async def get_source_for_version(self, *, tenant_id: UUID, version_id: UUID) -> IndexingJob | None: ...
    async def get_for_version_index(self, *, tenant_id: UUID, version_id: UUID, vector_index_id: UUID, lock: bool = False) -> IndexingJob | None: ...
    async def add(self, *, job: IndexingJob) -> None: ...
    async def save(self, *, job: IndexingJob) -> None: ...

class VectorIndexReindexRepository(Protocol):
    async def get_by_request_key(self, *, tenant_id: UUID, key: UUID) -> VectorIndexReindexOperation | None: ...
    async def get_for_update(self, *, tenant_id: UUID, operation_id: UUID) -> VectorIndexReindexOperation | None: ...
    async def add(self, *, operation: VectorIndexReindexOperation) -> None: ...
    async def save(self, *, operation: VectorIndexReindexOperation) -> None: ...

class DocumentVersionReindexRequestRepository(Protocol):
    async def get_by_request_key(
        self, *, tenant_id: UUID, client_request_key: UUID
    ) -> DocumentVersionReindexRequest | None: ...
    async def add(self, *, request: DocumentVersionReindexRequest) -> None: ...


```

The request receipt is immutable after `add`; there is no `save` or mutation method. Application loads it before the current active-index CAS, profile status, or processing-job state. Additional concrete ports are index-reindex and index-cleanup repositories, target profile/index readers, source/chunk readers, existing outbox/audit/tenant/document/publication ports, embedding adapter, vector clients and a pure namespace generator. No port accepts an `AsyncSession`, executes a workflow transaction, or imports ORM/HTTP/SDK types.
