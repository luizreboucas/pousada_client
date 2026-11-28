# Quickstart — IMP-012-B validation

Implementation and commands run from the repository root above `SDD/`. This guide describes the implemented automated validation; executed results and fixture limitations are recorded in verification.md. Planning itself did not perform these operations.

## Prerequisites

1. Python 3.12 and the repository's already provisioned locked environment. Use an isolated environment if dependencies must be installed; do not run `uv sync` against a shared environment.
2. A dedicated disposable PostgreSQL test database, with schema created by the migration fixtures from the accepted IMP-012-A baseline. Never use a development or production database; do not run global reset commands.
3. Local Chroma HTTP 1.5.9 on loopback. Integration tests use unique tenant/profile/generation collections and remove only resources created by the test.
4. Deterministic local embeddings for at least two persisted profiles with different model/dimension identities. No OpenAI paid endpoint, Twilio service, guest runtime, frontend or LLM call.

Configure only the approved test endpoints for the run:

```bash
export POUSADA_TEST_DATABASE_URL='postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test'
export POUSADA_TEST_CHROMA_URL='http://127.0.0.1:58000'
```

Use a dedicated disposable `_test` database. The migration fixture must derive Alembic settings from the explicit test URL; never run Alembic with an unset test target that could resolve to a local development database.

## Real acceptance journey

1. **Migration**: upgrade from the converged A schema; assert all legacy indexing jobs remain SOURCE with IDs, event references, status, timestamps, records, hashes and ACK facts intact. Confirm no arbitrary SOURCE `current_event_id` is backfilled. Exercise the queued/unstarted cancellation CHECK with `started_at=NULL`; prove failed preflight leaves schema unchanged; downgrade/re-upgrade preserves A facts.
2. **Profile selection**: request target using the complete configured profile code when the global row is absent and assert exact idempotent provisioning; seed a same-code/different-content row and assert conflict without update; use another persisted ENABLED code; reject unknown/disabled code. Prove new text/upload with changed settings resolves accepted replay first, otherwise mismatched profile returns `reindex_required` before file/version/job/usage effects. Metadata-only ignores settings and follows active profile.
3. **Copy and cutover**: use real JWT API, PostgreSQL and Chroma. Keep querying the old ACTIVE index while REINDEX jobs copy up to32 records. Prove target embeddings/base hashes differ under the new profile and readbacks match exact IDs/metadata. Concurrently publish and retire versions; final relational anti-join catches up the current pointer set. Assert the cutover preserves a continuously available ACTIVE index and leaves publication pointer/revision/`published_at` unchanged.
4. **SOURCE quiescence and recovery**: seed queued/unstarted, live claim, terminal failed-partial, and failed-after-complete-extraction SOURCE cases. Assert paging is bounded, no `started_at` is invented, known claims defer cutover, source work/late publication callbacks cannot mutate a newer attempt, and final global check catches a writer inserted behind the keyset cursor. Full extraction ACK plus exact count/ordinals/IDs/hashes/parser/chunker allows REINDEX recovery only when target index differs. If the SOURCE pair already equals ACTIVE, retry that SOURCE and do not create duplicate `(version,index)` work. SOURCE historical status/error stays visible while the version becomes process-ready from the full REINDEX proof.
5. **Draft, metadata, search**: after cutover, explicitly reindex one old-profile ready draft and one fully materialized failed draft; verify publish rejects missing active-index proof and accepts after exact READY/ACK. Create metadata-only version from locked latest origin and assert full snapshot semantics, active profile, no copied chunks/vectors/file bytes, and no settings fallback. Search proves logical publication plus exact active physical proof and rejects old-index/stale/wrong-profile records.
6. **Publication retry retarget**: fail an old-index publication after at least one confirmed batch. Reindex its version to ACTIVE, explicitly retry the same publication intent and assert job ID/key/hash/revision and `published_at` are preserved while attempt generation increments and physical ordinal/verify event restart. Replay returns its original accepted generation; invoke the old callback after retarget and prove it uses the prepared old index and cannot mutate the new job generation.
7. **Index cleanup**: cut over, delete Chroma IDs selected from SQL `VectorRecord` pages <=32, and prove the SQL history/records and same version's target-index IDs remain. Exercise a known `VectorRecord` behind the cursor via the final external existence probe (`get_collection`, bounded `get(where, limit=1, include=[])`); bind its ID back to the exact tenant/index/version row before deleting and recheck. A provider ID without matching SQL record must not be deleted and returns a safe mismatch. Two distinct compensations for one index coexist and are observed/retried by explicit cleanup job ID. Assert an active whole-index cleanup is refused; a draft READY/retryable version cannot be removed by version-on-index cleanup; terminal stale work can be cleaned. A post-probe late effect creates a new compensation and never reopens RETIRED.
8. **Boundaries and logs**: instrument session scope to prove SQL is closed during embedding, Chroma upsert/readback/delete/probe. Hold a known SOURCE/REINDEX/publication claim during final cutover and assert old index remains ACTIVE. Assert HTTP 401/403/404/409 errors remain sanitized, GETs do not write, and logs/outbox/audit omit bearer, source question/text, credentials, namespace and vector contents.

## Focused commands after implementation

```bash
uv run --no-sync pytest tests/unit/test_knowledge_reindex.py tests/unit/test_index_cleanup.py tests/unit/test_knowledge_documents.py
uv run --no-sync pytest tests/api/test_knowledge_reindex.py
uv run --no-sync pytest tests/integration/test_knowledge_reindex.py tests/integration/test_knowledge_index_cleanup.py tests/integration/test_knowledge_search.py tests/integration/test_migrations.py
uv run --no-sync pytest tests/architecture/test_lifecycle.py
uv run --no-sync ruff check --no-cache src tests
uv run --no-sync ruff format --check src tests
uv run --no-sync mypy src tests
uv run --no-sync pytest
```

Real PostgreSQL/Chroma integration results are required before accepting the cutover, source quiescence, physical proof and cleanup contracts. Fakes may cover pure idempotency/status decisions but do not prove migrations, locks, claim races, cutover continuity, readback, late-write compensation or absence of SQL during external I/O. Report unavailable services/skips as limitations, not passes. Do not report any result as executed during planning.
