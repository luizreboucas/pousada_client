# Quickstart — IMP-012-A validation

Implementation and commands run from the repository root above `SDD/`. These are future verification instructions; this planning change has not applied a migration or contacted PostgreSQL, Chroma, or an embedding provider.

## Prerequisites

1. Python 3.12 and the repository's locked environment (`uv sync --frozen`).
2. A disposable PostgreSQL database whose name ends in `_test`; integration fixtures run migrations and clear business data. Never point the tests at development/production data.
3. Local Chroma HTTP server 1.5.9 reachable on loopback (default example `127.0.0.1:58000`). Tests create unique collections and remove only those test collections.
4. No OpenAI or LLM credential. Inject deterministic embeddings and vectors. Do not invoke a guest runtime.

## Start local dependencies

```bash
cd /path/to/repository
uv sync --frozen
export POUSADA_TEST_DATABASE_URL='postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test'
export POUSADA_TEST_CHROMA_URL='http://127.0.0.1:58000'
```

Use the repository's isolated Compose profile or approved local services if the example ports differ. The database must be disposable and dedicated. The integration-test fixture applies migrations using `POUSADA_TEST_DATABASE_URL`; do not run Alembic with only that variable set, because Alembic reads `POUSADA_DATABASE_URL` and could otherwise target a development database. Migration verification includes upgrade from IMP-011 and downgrade/re-upgrade in a fresh test database; it proves active-index uniqueness changes from tenant/profile/environment to tenant/environment without silently selecting among multiple active rows, does not blanket-promote legacy `BUILDING` indexes, and fails with actionable repair guidance for pre-existing `published`/`superseded` versions lacking trustworthy `published_at` evidence.

## End-to-end checks

1. **Explicit publication and replacement**: register a ready source version using deterministic embeddings and real PostgreSQL/Chroma. Request publication and assert its state remains pending until metadata batches, per-batch readback, and full manifest verification pass. While replacement is pending and after a forced terminal failure, query and assert the old successful pointer/job still returns the old version. Settle the publication and assert old version `superseded`, target `published`, and pointer/index active changes commit atomically. Replay the same idempotency request and assert one job/audit intent; reuse the key with another request hash and assert conflict. Verify an active-index profile mismatch returns `reindex_required` and leaves the current source unchanged.
2. **Metadata edit**: create a new immutable version from a complete metadata snapshot using the locked latest version number as the expected value. Assert omitted nullable fields and empty/omitted custom metadata clear prior values, the source is taken from the server-owned latest version only after effective READY/source-ACK/file readiness proof, a retired profile or active-index mismatch fails before version/job creation, and the accepted version follows normal reprocessing without copying chunks/vectors. The request cannot choose a file ID or source text, no duplicate file is written, old version fields remain unchanged, and the new version is still draft/unpublished.
3. **Current validity**: test open interval bounds at exactly `valid_from`, immediately before `valid_until`, and at `valid_until`. The server `Clock.now()` controls both publish acceptance and final settlement. A source not currently valid cannot be published or returned; no `as_of` query can restore it.
4. **Retirement and cleanup recovery**: archive/delete while Chroma is unavailable. Assert SQL pointer/status revocation and outbox/cleanup job commit first, so a subsequent real search cannot expose text. Resume exact-ID deletion in batches of <=32 after the outage and assert cursor/idempotency. Inject a late or uncertain stale publisher operation and assert SQL still blocks its candidate, the operation cannot settle, and exact cleanup/readback is visible without claiming a cross-store atomic cancel.
5. **Tenant/scope retrieval**: seed two tenants and several property/resource/service versions in PostgreSQL plus real Chroma records. Query with a deterministic embedding and assert tenant, active index/profile, `searchable`, validity, category/language, and general-OR-applicable-specific filters. Return source document/version/chunk/locator and SQL text only for current applicable candidates. Include same-category/language overlapping scopes with different fingerprints; assert every source is returned and `review_required` is set with no precedence winner.
6. **Free metadata and bounded candidates**: seed a result set larger than the 200-candidate ceiling with SQL-only custom metadata filters. Assert at most 20 sources are returned, all candidate processing is bounded, and reaching 200 returns `retrieval_incomplete`, never an exhaustive no-source status. Metadata limits remain 32 entries/64-character keys; null values and protected keys are rejected.
7. **Auth I/O boundary and revalidation**: exercise the JWT search route with pool size 1 and an embedding/Chroma adapter that waits while another short SQL query executes. Assert the short authentication session is returned before external I/O. Commit changes to membership, tenant/pilot, token `auth_version`, expiry, active index, pointer, validity, or catalog state before the final read-only `REPEATABLE READ` snapshot and assert the candidate text is discarded; assert all public identity/tenancy/catalog ports and knowledge reads use that same final snapshot. Assert raw bearer, question, and source text are absent from logs/outbox/audit. A state change committed after this final decision snapshot is outside the point-in-time check.
8. **Read-only behavior**: query publication/search status repeatedly and assert no write, revision increment, outbox event, retry, or file operation occurs.

## Focused commands after implementation

```bash
uv run pytest tests/unit/test_knowledge_publication.py tests/unit/test_knowledge_retrieval.py tests/api/test_knowledge_publication.py tests/api/test_knowledge_search.py
uv run pytest tests/integration/test_knowledge_publication.py tests/integration/test_knowledge_retirement.py tests/integration/test_knowledge_retrieval.py
uv run pytest tests/architecture/test_lifecycle.py
uv run ruff check --no-cache src tests
uv run ruff format --check src tests
uv run mypy src tests
uv run pytest
```

The focused integration suite must use the real disposable PostgreSQL database and local Chroma HTTP server. Fakes prove pure retry/filter decisions only; they do not prove migration constraints, transaction fencing, Chroma metadata update/readback/query/delete, or absence of text in returned provider fields. Do not report a skipped/unavailable service as a passed integration. No command requires a real embedding API, chat LLM, or production provider.
