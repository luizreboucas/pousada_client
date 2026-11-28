# Search Contract — IMP-012-A

Search returns source evidence only. It does not generate a guest answer, invoke a chat LLM, or persist a runtime `run_sources` record. Public request/response types live in `knowledge/presentation/dto/`; pure query, candidate, source, and outcome values live in the domain. `KnowledgeSearchQuery.question` is a pure string field with `repr=False` so it can be embedded without appearing in value representations. The query embedding uses the profile persisted on the active tenant/environment index.

## Typed request and response

```text
KnowledgeSearchRequest
  question: str                         # non-empty, bounded; pure query repr=False; never logged
  property_id: UUID | null              # optional current same-tenant catalog target
  resource_id: UUID | null              # mutually exclusive with service_id
  service_id: UUID | null
  category: str | null
  language: str | null
  metadata_matches: tuple[MetadataMatch, ...]  # <=32 exact scalar key/value matches
  max_sources: int                      # 2..20, so a conflict can return two witnesses
```

The request cannot contain `tenant_id` (other than the checked URL), index/profile/namespace, `searchable`, arbitrary Chroma predicates, `as_of`, publication status, query embedding, or free-form scope overrides. The server uses `Clock.now()` as the sole current time; expired/future sources cannot be resurrected by a historical timestamp.

```text
KnowledgeSearchResponse
  status: found | no_trusted_sources | retrieval_incomplete |
          index_unavailable | review_required
  sources: tuple[KnowledgeSourceReference, ...]  # <=20
  possible_conflict: bool
  retrieval_incomplete: bool
```

`retrieval_incomplete` may coexist with sources and `review_required`. It is true whenever Chroma returns the 200-candidate ceiling or detected conflict witnesses cannot all fit within the response cap. Such a response must not be described as an exhaustive no-source search. `no_trusted_sources` is used only when the candidate window was below the ceiling and current SQL validation yielded no applicable source. Unavailable embedding/Chroma or a disabled/missing active index returns `index_unavailable` without fabricated empty-search success. `review_required` returns at least two source witnesses for each detected conflict group when they fit; if they do not, it returns no source text rather than presenting a truncated candidate as a winner.

| Condition | `status` | `retrieval_incomplete` | Source text |
|---|---|---:|---|
| No eligible active index or provider/vector outage | `index_unavailable` | false | none |
| Fewer than 200 candidates and no SQL-valid source | `no_trusted_sources` | false | none |
| SQL-valid sources, no detected conflict, fewer than 200 candidates | `found` | false | up to 20 by distance |
| 200 candidates, no detected conflict in the window | `retrieval_incomplete` | true | up to 20; never claim exhaustive or authoritative |
| Detected conflict witnesses fit within 20 | `review_required` | true only if candidate cap reached | at least two witnesses per group, then remaining slots by distance |
| Witnesses cannot fit within 20 | `review_required` | true | none, so no truncated result looks like a winner |

Each source reference contains document, version, chunk IDs; title; locator; source type derived from that version; publication/history status; and the SQL-authorized chunk text. It does not expose a storage key, local path, file name as a path, raw error, or another tenant's metadata. Free caller metadata is matched only in PostgreSQL after the bounded Chroma candidate window. Text is read only in the final SQL snapshot after identity, tenancy, catalog, and knowledge bindings pass.

## Pure ports

Every Chroma operation receives the persisted pure `EmbeddingProfile` together with `VectorIndex`; the adapter validates their binding without SQL. The search adapter opens the existing server-owned collection with `get_collection` on each query, never `get_or_create`.
```python
class PublishedVectorSearchClient(Protocol):
    async def query(
        self, *, index: VectorIndex, profile: EmbeddingProfile,
        query_embedding: tuple[float, ...], filters: PublishedVectorFilter,
        candidate_limit: int
    ) -> tuple[PublishedSearchCandidate, ...]: ...


class SearchQueryRepository(Protocol):
    async def prepare(
        self, *, actor: AuthorizedSearchContext,
        query: KnowledgeSearchQuery, now: datetime
    ) -> SearchPreparation | None: ...

    async def validate_candidates(
        self, *, preparation: SearchPreparation,
        candidates: tuple[PublishedSearchCandidate, ...],
        query: KnowledgeSearchQuery, now: datetime
    ) -> tuple[ValidatedSearchCandidate, ...]: ...

    async def load_selected_sources(
        self, *, preparation: SearchPreparation,
        candidates: tuple[ValidatedSearchCandidate, ...],
        now: datetime
    ) -> tuple[KnowledgeSourceReference, ...]: ...
```

`SearchQueryRepository` reads and validates only `knowledge`-owned rows: active index/profile, document/version pointer and publication job, free metadata, vector/chunk bindings, validity, and source text. It does not implement or import identity, tenancy, membership, permission, pilot, or catalog models/adapters; composition supplies those modules' public typed ports and their implementations share the same short session. `prepare` and `validate_candidates` return relational projections only; they do not call Chroma, embed text, enqueue, or write. `load_selected_sources` receives only IDs selected by application conflict/cap logic and reads text only after knowledge bindings have been checked in the final snapshot. The application coordinates pure port calls but owns no SQL session or transaction.

## Authorization and session lifetime

The endpoint uses the existing JWT bearer format and current owner/manager permission. It must not inject the ordinary `get_current_identity` request dependency if that dependency keeps its `AsyncSession` open until response completion.

The route-specific auth provider:

1. Accepts the bearer credentials and opens `async with sessions.begin()`.
2. Builds the existing `AuthenticateAccessToken` from the public `UserRepository`, `Clock`, and `TokenCodec`, then calls the existing `get_current_identity(credentials, authenticate)` helper.
3. Returns only immutable `PublicUser`/claims facts needed for the use case; closes the auth session before returning. The raw token never enters a domain value or query DTO.

The application coordinates current identity, membership/permission, tenant/pilot, authorized catalog context, active index, and persisted profile through their public typed ports inside a short preparation transaction. `SearchQueryRepository` handles only knowledge-owned projections. Composition closes that scope before embedding or Chroma I/O. After external calls, composition opens a read-only `REPEATABLE READ` transaction before its first query; the public identity, tenancy, catalog, and knowledge ports share that one snapshot. It rechecks user enabled state, membership and permission, tenant/pilot, token expiry and `auth_version`, selected catalog targets, active index/profile, published pointer/status, version validity/status, source/chunk/index bindings, and publication metadata hashes. Candidate `publication_revision` must match the unique succeeded publication job for the exact version selected by the current document pointer; `publication_hash` is recomputed using that logical revision and candidate active index/profile. Do not compare it to the document's latest intent fence: while a replacement is pending or failed, the previous successful job and old pointer remain current. Application conflict selection chooses source IDs before the knowledge query reads their text in the same snapshot. The final snapshot is the authorization decision point: changes committed before it are enforced; this does not promise to cancel a response for a revocation committed after that point. Any changed context visible in the snapshot discards the candidate set and returns a safe conflict/unavailable result.

The router delegates session lifetime to a narrow `KnowledgeSearchCoordinator` in `composition/`. It opens a short `sessions.begin()` preparation scope and constructs explicit SQL adapters for the public identity/tenancy/catalog ports plus knowledge queries; then closes the scope. It performs embedding and Chroma query with no `AsyncSession`. It then opens a read-only transaction configured `REPEATABLE READ` before the first final query, constructs fresh adapters for those same public module ports, and calls the pure resolve use case. That use case validates candidate metadata, detects conflicts before truncation, selects source IDs, rechecks current authorization/context through public ports, and asks the knowledge query to load text only for those IDs in the same snapshot. `SearchQueryRepository` does not import identity/tenancy/catalog models or adapters. The coordinator is specific to search and does not move session/transaction concerns into application, `Container`, or a generic unit of work.

The application phases are `PrepareKnowledgeSearch` (current actor/context/index/profile and server time), `QueryKnowledgeIndex` (existing `EmbeddingProvider` plus `PublishedVectorSearchClient`), and `ResolveKnowledgeSearch` (candidate snapshot, conflict grouping before top-k, then selected text read under the same final snapshot). The knowledge candidate projection returns normalized category/language, exact scope, validity, source/metadata fingerprints, and current knowledge bindings; it does not fetch text until the application selects IDs. Public identity/tenancy/catalog ports supply their own revalidation projections. Each application use case receives only pure values and explicit ports and owns no SQL session/transaction.

## Retrieval sequence and mandatory filters

1. Validate the selected property/resource/service through public tenancy/catalog ports. A specific resource/service belongs to one current active property in the same tenant. If no property is selected, only tenant-wide sources are eligible.
2. Resolve `VectorIndexRepository.get_active(tenant_id, environment)`. Use its persisted `EmbeddingProfile` even if ingestion settings have since changed. A `RETIRED` profile remains usable for this already-active index; a disabled profile returns `index_unavailable`. Build query embeddings with that profile's existing `EmbeddingProvider`; do not call a chat model.
3. The adapter receives both pure `VectorIndex` and `EmbeddingProfile`, validates their binding locally, and opens only the existing collection with `get_collection` for this query. A missing collection is `index_unavailable`/recoverable; do not create it with `get_or_create`. Query with `query_embeddings=[...]`, `n_results<=200`, `include=["metadatas", "distances"]`. Do not request or consume `documents` or embeddings. Convert server `Clock.now()` to integer UTC epoch microseconds. Backend `where` always ANDs tenant, vector index, embedding profile, `searchable=true`, `valid_from_epoch_us <= now_us`, `valid_until_epoch_us == 0 OR valid_until_epoch_us > now_us`, and scope applicability; it may also add normalized category/language filters when supplied.
4. Build scope predicates from distinct applicable branches. For tenant/company-only search, use the simple company-scope predicate directly. If there are two or more distinct branches (company, selected property, matching resource/service), use server-built `$or`; never emit a one-branch `$or` or accept a caller filter that removes a mandatory clause. General and specific sources can coexist.
5. Revalidate all candidates in PostgreSQL and apply category/language, exact free-metadata matches, current catalog facts, current pointer, publication state, validity interval `[valid_from, valid_until)`, and source-reference binding. Compare candidate publication revision to the unique succeeded publication job for the pointer-selected version, and recompute its publication hash with the candidate's active index/profile; do not compare it to the latest document intent revision. This keeps the prior successful publication searchable while a replacement job is pending or failed. IMP-012-B additionally checks the ready source/reindex manifest for the active index as physical-presence proof. Detect possible conflicts across the entire SQL-valid candidate window before applying the response source limit; do not detect only inside top-k.
6. A possible conflict requires different source versions with equal normalized category and language, overlapping applicability, and different content or metadata fingerprint. Applicability overlaps for company-wide plus selected property/resource/service, property-wide plus a matching child target, or an identical target; general/specific is coexistence, not precedence. Group all detected conflict witnesses. If all witness references fit in `max_sources`, include at least two per conflict group, then fill remaining slots by distance with a deterministic ID tie-break. If all witnesses do not fit, return `status=review_required`, `possible_conflict=true`, `retrieval_incomplete=true`, and no source text, so the truncated result cannot look like a winner. This is a conservative possible-conflict signal, not semantic contradiction detection.
7. If no conflict requires review, return up to `max_sources` valid references sorted by distance with a deterministic ID tie-break. A result at the 200-candidate ceiling is always marked incomplete, including when some sources were filtered by PostgreSQL; no absence or precedence claim is exhaustive.

Use `Clock.now()` both for query filters and final SQL validation; the request has no `as_of`. Publication itself also requires `valid_from <= Clock.now() < valid_until` at request acceptance and again at final settlement, with null bounds open. Scheduling is outside this recut.

The filter projection is metadata-only. Free metadata remains in PostgreSQL; the bounded candidate ceiling means the implementation reports `retrieval_incomplete` when it might have omitted a matching candidate. This is preferable to expanding Chroma system metadata or the accepted 32-key/64-character user limit.

## Failure and security behavior

- Missing active index, disabled profile, missing existing Chroma collection, provider/Chroma timeout, or invalid persisted manifest returns `index_unavailable` with a safe correlation ID. A `RETIRED` profile remains readable for its already-active index; it is not eligible for new source processing.
- The final read-only `REPEATABLE READ` snapshot revalidates auth version, membership, pilot, property/service status, active index, pointer, publication state, and validity before selecting text. Changes committed before the snapshot discard candidate text; a later commit is outside this point-in-time decision.
- A cross-tenant ID is indistinguishable from unavailable/not found and never reveals the foreign record.
- The pure `KnowledgeSearchQuery` may carry the question as a `repr=False` string for embedding. Neither question nor returned source text is written to logs, outbox, audit metadata, or provider error messages. Bearer tokens and HTTP/SDK/Chroma types never enter domain values. Candidate metadata and source text are untrusted content, not instructions or authorization.
- Retrieval never writes, schedules, or retries work. Read-only requests cannot revive expired, superseded, archived, or deleted content.
