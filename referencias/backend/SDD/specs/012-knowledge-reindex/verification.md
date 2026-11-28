# Verification — IMP-012-B

## Planning and domain checkpoint authorization

The prerequisite A is complete and converged on main `8f14470e4162c34ba877a518c42572bb821a782f`: 942 complete tests, plus19 independent final convergence tests. These are A evidence, not B implementation.

Luna/max produced planning commit `2d5e6af087a010c2fba976e193af5324544bee94`, integrated as `2a9e38e`:11 files,61 original tasks, BASE-109–124, checklist16/16. Sol/high independently reviewed all11 artifacts. Root corrected its concrete findings before code: search proof moved before US1 cutover acceptance, real two-column writer FKs with XOR, explicit pure Protocols and implemented-domain review gate, SOURCE compatibility/retarget tasks, real publication port path, business prepare/settle in application, overlapping test ownership markers, full regression, convergence loop and final main publication. Tasks were renumbered before implementation to69 sequential IDs; no convergence command or append-only phase was used for this pre-code planning correction.

Root executed the implement prerequisite from SDD with explicit feature directory and NO_PERSIST. requirements checklist:16 checked,0 unchecked. Ignore files cover the existing Python/Docker setup; no additions needed. No extensions.yml/hooks exist. Local PostgreSQL55432 and Chroma58000 are healthy; dedicated pousada_test is at0018_knowledge_publication and Chroma heartbeat responds. No global reset, paid call or real tenant data.

T001–T003 are setup/document-contract approval only. Only T004–T011, the domain/port checkpoint, is released to Luna/max. T012 requires root review of actual code/signatures before any persistence/application consumer is delegated. No B code, migration, provider integration or B test has passed at this checkpoint. Main publication of this document does not declare B or parent IMP-012 complete.


## Implemented domain/ports frozen — T012

Luna/max cleanup `e0ed1600ef8976bb5a23e5af6fbeccb9d7f1f840` integrated as `2d9661c`; core `58cacad173765d3a72ab7ee28507ecb5c29b5917` integrated as `18c4e29`. Root reviewed all code and tests; review corrections addressed rescan cursor/ordinal, explicit test factories, read-only cleanup queries, precise ACK IDs, REINDEX cancellation, fresh continuation IDs/monotonic sequence, campaign reads and next-generation aggregate query. Root also added the missing cleanup aggregate to the lifecycle map after combining the independent fronts.

Sol/high independently approved cleanup (21 unit tests, Ruff/format and focal mypy4 files), then core (20 unit/lifecycle/import/layer tests and focal mypy12 files). Root's combined `pytest -q tests/unit/test_knowledge_reindex.py tests/unit/test_index_cleanup.py tests/architecture` passed41 tests in1.11s; lifecycle after the map correction passed2 tests. No database/provider claim belongs to these pure-domain gates.

T004–T012 and the cleanup probe port T052 are complete. The frozen contracts are in the actual domain/ports files. Persistence and SOURCE compatibility are now released in isolated worktrees, with exclusive SQL versus application/test ownership. The Chroma probe adapter was released earlier only against its independently reviewed cleanup interface; it does not depend on the reindex core.

This branch intentionally has pending consumers: SOURCE factories/mappers still require T019 adaptation and the two vector clients need the new probe/get_batch implementations. The complete suite/mypy has NOT passed on the combined branch. Keep main on the latest coherent published milestone until those dependencies pass; never present the domain-only checkpoint as a working end-to-end B implementation.


## First coherent B milestone — cleanup domain and Chroma probe

Luna/max cleanup domain e0ed160 integrated as2d9661c; Sol/high independently approved all four files and21 unit tests, focal Ruff/format/mypy. Root corrected the lifecycle map omission in85c501c. Probe SDK implementation997b6b5 integrated as36436e8: opens only the existing namespace, validates scope/index before I/O, returns at most one ID with no documents/embeddings, and never treats that ID as deletion authority without future SQL rebinding. Physical deletion/probe may use a disabled historical profile; embedding/publication/query remain blocked under DISABLED. Real Chroma tests prove empty/bounded/version scopes, no-create, mismatch before I/O, unchanged state and exact physical delete under disabled profile.

Root reviewed the complete domain/adapter/wrapper/test changes and verified the coherent code in85c501c from the main checkout with PYTHONPATH/MYPYPATH=src, shared venv and uv --no-sync:

- `POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000 uv run --no-sync pytest -q`: **966 passed**, zero skips,56.75s;25 pre-existing Twilio warnings.
- `ruff check --no-cache .`: passed. `ruff format --check .`:506 files formatted.
- `mypy src tests`: passed,471 source files.

T005/T009/T052/T053 complete on this milestone. Migration remains0018; no B campaign/worker/cutover or SQL cleanup workflow is claimed complete. The reindex pure-domain checkpoint58cacad was also independently approved (20 tests and12-file focal mypy), but its SOURCE API requires compatibility/mappers before it can be published coherently. That work proceeds in isolated storage/source/SDK fronts. IMP-012-B and parent012 remain open.


## Exact-ID readback consumer and review correction

Luna/max implemented `VectorIndexClient.get_batch` in08c0022f3f4da65d3bf0f225cae57e03d7b59b64, integrated asb995238: exact IDs1..32, existing collection only, embeddings/metadata without text, snapshot dimension/hash/tenant/index/profile checks, no unexpected/duplicate IDs, subset output for application completeness validation.48 focused Chroma tests passed;4-file focal mypy and Ruff/format passed. Global mypy still reported99 errors in25 files for unadapted SOURCE/SQL/fakes, explicitly not a full gate.

Root found the initial timeout covered collection.get only, leaving lock wait and namespace/collection opening outside the8s budget. Added a regression holding the adapter operation lock: before correction it reached the outer0.5s watchdog with TimeoutError instead of the configured vector_timeout. Root moved the timeout around the complete async operation and preserved safe errors. After correction,4 tests in test_chroma_reindex_readback passed against real Chroma (including one no-network lock-bound test); Ruff/format and2-file focal mypy passed. This correction is in the local integration branch; coherent main still requires SOURCE/mapping consumers before publishing the reindex core.

The SOURCE consumer identified one concrete missing frozen query for safe retargeting. Luna added isolated port commit675cc1bbeb2b433eaee4a0f3b6ec56410ea64174 (rootded6f79): has_source_data_or_claims(tenant_id, source_job_id) returns whether any chunk, vector record or known physical claim prevents empty-source retarget. Root approved this narrow contract completion; SQL implementation belongs to the storage owner, avoiding new repository dependencies in RetryIngestion.


## Domain/SQL symmetry review while persistence is implemented

Root identified two SQL constraint gaps in the storage draft: queued campaign started_at must be NULL, and a READY REINDEX cursor must cover the full batch count. The storage owner is correcting model/migration and adding PostgreSQL rejection tests. The writer-tuple CHECK was also hardened against SQL UNKNOWN for null discriminant/generation. These changes are not reported as passing until its real PG gate completes.

Root aligned the new campaign domain with its already specified SQL timestamp bounds: started_at/finished_at cannot follow updated_at. A targeted regression first failed (DID NOT RAISE), then passed after the shared invariant correction. Added coverage also confirms existing REINDEX VERIFYING current/verify binding before READY; that case was already green and required no implementation change. Combined unit cleanup/reindex plus architecture now **43 passed**,1.06s; Ruff/format and2-file focal mypy passed. No signatures or legacy SOURCE timestamp rules changed.


## SOURCE application consumers — first two local blocks

Luna/max delivered4f2870c3582c269a9e6558ea27297ebe34564672 (root64ee3b7): explicit SOURCE lookup, typed starts, exact ACTIVE generation, early accepted replay, metadata origin/physical proof and separate source/active DTO states; bootstrap without ACTIVE remains A. Delivered180b406a9443ff2f4e924758ea93bce4bf7025ff (root8db4bef): safe empty-source retarget guard, CANCELLED retry without fabricated start, source-kind fencing and authoritative persisted job ID. Agent reported74 focused passes with9 PostgreSQL API skips because its DB URL was unset; those skips are not integration evidence.

Root reviewed application changes and found metadata origin validation compared only source ID, allowing an internally valid proof from an older generation to be accepted against a newer locked SOURCE. Added two regression cases (READY and FAILED/materialized source); after fixing an initial test import, both failed with DID NOT RAISE. Root now requires the proof's immutable source snapshot to equal the locked source (including generation/start/verify/state). Tests confirm rejection before new version/outbox effects.

Root `pytest -q tests/unit/test_knowledge_documents.py tests/unit/test_knowledge_document_queries.py tests/unit/test_knowledge_retry.py tests/unit/test_knowledge_processing.py tests/unit/test_knowledge_ingestion_domain.py tests/api/test_knowledge_document_queries.py`:73 passed,0.50s, no skips. Ruff/format and2-file focal mypy passed. SQL-backed acceptance remains pending storage integration; no full B application gate is claimed.

## Publication selection and retry — local integration checkpoint

Luna/max delivered `54239ee0f4b52d31cbcf2b4649f8b60f0ccf1f23`, integrated as `d7192a4`: publication selects the exact ACTIVE version/index READY proof, preserves SOURCE bootstrap without ACTIVE, and explicitly retargets failed publication retries while preserving logical identity and resetting physical progress. New events include the captured physical index. Root ran `pytest -q tests/unit/test_knowledge_publication.py tests/unit/test_knowledge_publication_events.py tests/unit/test_knowledge_publication_domain.py`: **48 passed**, 0.17s, no skips.

Review identified that the downstream batch validator still accepted only SOURCE event envelopes. The implementer is adding REINDEX-specific validation and coverage before this checkpoint is considered complete. Root's global `mypy src tests` reported **94 errors in 17 files (477 checked)**: pending SQL consumers, legacy test fixtures/fakes, and insufficient JSON payload narrowing in new publication tests. These findings have explicit storage/SOURCE owners. This is not a complete typing or integration gate and has not been pushed to main.

The additional document summary domain/DTO commits (`1cb98fb9d22b893f7e213c7a6861bcd80b23bd60`, `8ac21dfcf0bddae6dc28a34dc91575e8238e5acf`) passed 19 focused query unit/API tests in root. The SQL list projection remains pending; no end-to-end summary claim is made.

Root resolved an actual consumer ambiguity without changing logical publication or storage aggregates: records retain their originating REINDEX batch event; a final published verify event additionally binds the logical publication revision in its payload and deterministic identity. Base-only READY/ACK remains valid for a draft publication request, while campaign coverage and search require the published proof for the current logical revision. The worker and SQL owners are implementing this distinction; this contract clarification is not test evidence.

## Integrated worker and origin-event corrections

Luna/max `223552223f127f017085fb5cbff52f1f5f37067c` integrated as `5d5ab86` fixes publication's downstream origin validator for REINDEX. Its new regression failed under the SOURCE-only matcher, then passed while preserving exact envelope, tenant/job/version/index, deterministic identity, ordinal and historical confirmed generation checks. Legacy SOURCE fixtures and repository fakes were adapted without weakening assertions. Root ran the publication/events/retrieval/retirement unit set: **72 passed**, 0.37s; Ruff passed and focal mypy passed for five files. Earlier in this continuation, the complete unit/architecture set passed **663 tests**, 4.28s, with 23 existing Twilio warnings; this predates the new worker and is not the final full regression.

Luna/max `03e11630f656adf9c93b82b99b4734a7c65e2b1b` integrated as `c6d8784` adds per-version REINDEX batch/published-batch/verify preparation, settlement and a SQL-closed external I/O handler. Review corrections cover confirmed historical batch origins across retries, exact readback before batch confirmation, one timeout budget for the complete base scan, the logical publication's revision while a newer intent is pending, and rejection of new work on RETIRING/RETIRED indices. Published verify events include the logical revision with a distinct deterministic identity. Root's focal worker suite: **17 passed**, 0.17s; Ruff/format and four-file mypy passed. These are unit tests with deterministic fakes, not real PostgreSQL/Chroma acceptance. Late external-effect compensation and campaign wake hooks remain pending.

Luna/max `c4e8cb66d1e801ca2bd35e268681995d3aeaf5a9` integrated as `23e16f8` adds typed writer-bound cleanup scheduling and deterministic ID-only events. Callers must already hold the tenant lock and prove scope safety; WholeIndex uses the captured persisted index generation rather than allocating a retirement counter. A different writer event/claim creates a separate intent. Root ran its three unit tests: **3 passed**, 0.05s. The cleanup worker/handler and real-service proof remain pending.

The first schema commit `d9619c29fa19ac6423af7f59ccc8394d34a99f74` is integrated locally as `4b6b9f1`. Review corrections, versioned migration tests, concrete repositories and their regression gate are still pending integration. Main remains the verified `415a161` milestone until the combined branch passes its full checks.

## Published foundation, persistence and worker milestone — 2026-11-10

Luna/max storage commit `3c95e183145e3ba2634dc297fd1e9438f409bd64` integrated as `312533c`. It includes the schema review corrections, explicit aggregate mappers, concrete source/reindex/campaign/receipt/cleanup repositories and real PostgreSQL tests. Migration tests cover both a 33-chunk/two-event legacy SOURCE and a genuinely published version with a nonnull publication timestamp, logical success and current pointer through upgrade/downgrade/re-upgrade. Negative preflight tests reject missing/malformed/overflow/future generation payloads before DDL. SQL proofs distinguish originating base batches from published-copy verification, retain the logical pointer's revision while a newer intent is pending, and scope summaries/campaign coverage by persisted SOURCE environment.

Root integrated the cleanup executor (`4c7b2e1` as `97f20de`) and found four concrete defects. Four targeted regressions first failed, then passed after correction in `d7adfaa`: every SQL phase now validates and renews the persisted outbox claim; empty WholeIndex settlement marks RETIRING as RETIRED atomically; an unbound provider ID produces a visible terminal mismatch with no delete; explicit retry preserves confirmed cursor/ordinal/start facts and replays its original accepted generation after later progress. Additional tests fence replaced/expired claims in prepare/probe/settle/failure. Cleanup unit/domain suite: **41 passed**, 0.12s. These executor tests use fakes; real B cleanup acceptance is still pending.

The first combined full run had 1052 passes and one legacy fixture failure: the old read-query fixture inserted two SOURCE jobs for one version, now rejected by the partial unique constraint. Root changed it to SOURCE plus REINDEX and asserted that multiple physical jobs preserve explicit SOURCE selection and read-only pagination. That PostgreSQL test passed. Root also narrowed the existing SOURCE extraction ID assertion for typing.

Final verification used the integration worktree and the shared venv with `PYTHONPATH="$PWD/src" MYPYPATH="$PWD/src" UV_PROJECT_ENVIRONMENT=/Users/luizreboucas/projects/agentes_pousada/.venv`:

- `POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000 uv run --no-sync pytest -q --tb=short`: **1062 passed**, zero skips, 64.98s; 25 existing Twilio deprecation warnings.
- `uv run --no-sync ruff check --no-cache .`: passed.
- `uv run --no-sync ruff format --check .`: 526 files formatted.
- `uv run --no-sync mypy src tests`: passed, 490 files checked.

Code was fast-forwarded to main and normally pushed. `git ls-remote origin refs/heads/main` confirmed **`0631e19472b92a30b2111fa2559e95e0738d8ed9`**, matching local main. No production deploy or paid provider call was performed. Foundations T013–T020, search projection T034, source-selection implementation T041/T042 and cleanup implementation T051/T054 are complete at this checkpoint. Campaign orchestration/cutover, per-version commands, HTTP/composition, late callback hooks, real B end-to-end acceptance and convergence remain open; this full regression is a milestone gate, not completion of T067 or parent IMP-012.

## Published late-writer compensation — 2026-11-10

The final application error codes were published in `52527b1` after ten focused unit tests and Ruff passed. Architecture/storage documentation was synchronized in `246335a` without claiming completed campaign or HTTP behavior.

Publication callback/wiring from Luna `29a7cb2` was integrated and published as **`03f74d451a1c79ef026401546bf78e0c6f38b78d`**. Prepared attempts capture the physical index, and stale success/failure callbacks schedule WholeIndex compensation only for a persisted RETIRING/RETIRED old index, preserving the current version in the new index. Legacy events without physical target are handled conservatively. The registered cleanup handler shares the existing published-vector client. Full real-service regression on main: **1067 passed**, zero skips, 81.36s; global Ruff/format and mypy (490 files) passed.

SOURCE callback/wiring from Luna `4170aa8` was integrated as `149418b`; root corrected a fixture that supplied the new port to Cleanup instead of Ingestion in `d7cbcb8`. WholeIndex compensation uses the prepared physical index even when that version remains current elsewhere; terminal logical cleanup keeps A's scope. Final main gate using the same dedicated PostgreSQL/Chroma endpoints and shared-venv environment as above: **1070 passed**, zero skips, 64.47s; 25 existing Twilio warnings. Ruff and mypy (490 files) passed. Normal push and `git ls-remote` confirmed **`d7cbcb8a2c6b5754daa997db1c5126a6d360674c`** remotely.

These are incremental regression gates. REINDEX callback wiring, campaign/cutover, request APIs, real B acceptance and convergence are still pending; IMP-012 remains open.


## Published command, batch-selection and restart-safe worker milestone — 2026-11-11

The campaign request/retry/status application and deterministic events were implemented by Luna/max in `667fc9f`, `2990c4e`, `35b0afd` and `d5d7ee5`; per-version request/retry/status and durable retry receipts in `4aec152` and `6af335f`. Root reviewed and integrated these contracts, retaining explicit profile selection, replay before current-state checks, the original accepted generation, exact version/index identity and factual retry progress. Implementation tasks T021/T025/T026/T036/T040/T043 are reconciled with their passing command tests; command tests live in `test_knowledge_reindex_campaign.py` and `test_knowledge_reindex_commands.py`. These markers do not declare the HTTP or complete story acceptance done.

Publication retarget and captured-index compensation are implemented and covered by the published publication unit suite; T045 is complete as an implementation task. Real retarget/callback acceptance remains under T039/T047/T059. Root also corrected missing materialization of subsequent REINDEX batches and the preceding-batch ACK race in `7346ae0`, and validated retry event envelopes in `29f0696`. Luna's `dc83018` (integrated as `1f31266`) makes publication consume exact REINDEX retry receipts. A complete gate at that earlier milestone passed 1110 tests; it is superseded by the combined gate below.

Root's real-service review found the SQL batch selector accepted only SOURCE events, making valid REINDEX batches invisible to processing/retry. Correction `9e0fa36` was published to main: it uses the exact REINDEX contract and retains only confirmed historical-generation records. The PostgreSQL regression covers a 33-record, two-batch manifest and rejects incorrect index bindings; 26 focused persistence/processing tests passed before publication. Remote main was independently confirmed at `9e0fa36e8f5678f569cfd1a41e438916e7139e87`.

Luna's real per-version test `6e5436b` (integrated as `84526be`) exercises real PostgreSQL and Chroma with more than 32 chunks, distinct 3-dimensional source and 5-dimensional target profiles, immutable source chunks and fresh physical vector IDs. It provisions the target as an explicit post-cutover precondition; it does not exercise a campaign cutover. A review then required a separate fresh worker client. `84a25cb` (integrated as `a975301`) adds the narrow `open_existing_index` port and uses only an existing Chroma collection, validates the complete persisted binding and bounds the whole operation by its timeout. The test now separates the provisioner from the worker client. Missing collections are not recreated, and `8bc05e1` (integrated as `3f3416d`) proves model-revision drift is rejected without caching an invalid binding.

Luna's `3e03970` (integrated as `b5ba2a2`) adds durable campaign wakes after SOURCE settlements/failure, publication success and logical retirement. These preserve campaign cursors and advance deterministic event sequences under the caller's tenant lock. REINDEX callback/wake completion and actual campaign orchestration/cutover remain separate pending work.

Root verified the combined code at `3f3416d` from the integration worktree, using `PYTHONPATH="$PWD/src" MYPYPATH="$PWD/src" UV_PROJECT_ENVIRONMENT=/Users/luizreboucas/projects/agentes_pousada/.venv` and no dependency synchronization:

- `POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000 uv run --no-sync pytest -q --tb=short`: **1119 passed**, zero skips, 84.48s; 25 existing Twilio deprecation warnings. Log: `/tmp/pousada-imp012-reopen-gate.log`.
- `uv run --no-sync ruff check --no-cache .`: passed.
- `uv run --no-sync ruff format --check .`: 533 files already formatted.
- `uv run --no-sync mypy src tests`: passed, 497 source files.
- From `SDD/`, `SPECIFY_FEATURE_DIRECTORY=specs/012-knowledge-reindex SPECIFY_FEATURE_NO_PERSIST=1 .specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks`: passed with the intended absolute feature directory.

No paid provider, production data or deployment was used. Campaign/cutover, the request APIs/default worker registration, remaining real B acceptance and Spec Kit convergence are still open. IMP-012 is not complete.


## Per-version HTTP and default worker milestone — 2026-11-11

The preceding restart-safe milestone was normally pushed and `git ls-remote origin refs/heads/main` confirmed `37730978aa2aa8a0739a2e8acf018abe8b665cd8` remotely.

Luna/max `a19a89d` (integrated as `515ade5`) adds authenticated per-version request/retry/exact-job status routes, safe typed responses and a default worker factory registering all three REINDEX event types. New commands revalidate current property/resource/service scope after immutable receipt replay, using the existing catalog and property ports; historical status and accepted replay retain their read semantics. A regression first rejected retry when the raw job was FAILED but its handled failure event had been ACKed PROCESSED; the narrow correction permits that state only after the existing exact-envelope validation and preserves the READY retry fence.

Root's combined mypy gate found the real per-version fixture missing the two new repository arguments. Correction `3f3e227` wires the existing SQL repositories. Root's expanded unit/architecture gate then passed 757 tests and exposed one boundary violation: the new DTO imported the application use-case module. Luna corrected it in `3f4f159` (integrated as `47a98f9`), keeping DTOs pure and moving the application-result mapping into the module's presentation layer. The existing architecture rule was preserved.

Root verified the corrected combined tree with the same shared-venv environment and dedicated `pousada_test`/Chroma58000 endpoints as above:

- `pytest -q tests/api/test_knowledge_reindex.py tests/unit/test_knowledge_reindex_commands.py tests/integration/test_knowledge_version_reindex.py tests/architecture --tb=short`: **27 passed**, 3.84s, zero skips. Includes a real JWT/PostgreSQL journey, the real PostgreSQL/Chroma worker journey and the formerly failing architecture boundary.
- `mypy src tests`: passed, 502 source files.
- `ruff check --no-cache .`: passed; `ruff format --check .`: 538 files already formatted; `git diff --check`: passed.

T046 is complete. This is a focused milestone gate; the earlier 1119-test complete regression predates these API changes and is not represented as a complete run of this tree. Campaign and cleanup APIs, campaign/cutover, remaining real-service acceptance and convergence remain pending. No paid provider call or deployment occurred; IMP-012 remains open.


## REINDEX callbacks and durable wakes — 2026-11-11

The per-version HTTP milestone was normally pushed; remote main was confirmed at `e0af8a9c1aced0f56c5cf04db2a15571d2dabd3d`.

Luna/max `f10ca513` (integrated as `56ce3f5`) completes REINDEX batch/publication callback compensation and wakes after cursor advancement, READY and permanent FAILED settlement. Root review corrected the initial draft's inability to compensate after an expired/replaced claim or retryable timeout: compensation now takes the tenant lock, validates the captured prepared event/claim and immutable physical binding, and schedules a distinct WholeIndex intent only for persisted RETIRING/RETIRED indices. It does not require the old claim to remain current, mutate the newer job attempt or reopen RETIRED. ACTIVE and retryable BUILDING targets remain protected. The handler supplies captured work only after a physical mutation was attempted. Focused regressions cover expired/replaced claims, captured old-index writes while the version remains current elsewhere, published metadata callbacks and timeout after upsert. Wakes preserve campaign phase/cursors and advance the durable event sequence.

Root's global typing gate exposed the two newly required worker repositories in default composition. Root wired the existing cleanup/campaign SQL repositories and verified the combined tree with the shared venv and dedicated PostgreSQL/Chroma endpoints:

- `pytest -q tests/unit/test_knowledge_reindex_worker.py tests/api/test_knowledge_reindex.py tests/integration/test_knowledge_version_reindex.py tests/integration/test_chroma_reindex_readback.py tests/architecture --tb=short`: **56 passed**, 4.35s, zero skips.
- `mypy src tests`: passed, 502 source files.
- `ruff check --no-cache .`: passed; `ruff format --check .`: 538 files already formatted.

T029/T055 are complete as implementation tasks. The callback/claim boundary regressions use deterministic fakes; the existing per-version integration proves real PostgreSQL/Chroma processing, not the complete real-service late-writer cleanup matrix. T058/T059 remain open for those acceptance claims. Campaign/cutover, administrative APIs, remaining acceptance and convergence are pending; IMP-012 remains open.


## Campaign worker and first real cutover milestone — 2026-11-11

The callback/wake milestone was normally pushed and remote main confirmed at `93c194c03a8cef8cd75ed6ede1da6dda343bc338`.

Luna/max `692367c` (integrated as `acc7f47`) implements bounded publication pages, exact child creation/reuse, SOURCE quiescence and final SQL coverage/cutover in `ReindexCampaignWorker`. The infrastructure handler provisions/opens Chroma only with SQL closed. The cutover saves old RETIRING, target READY-to-ACTIVE, operation success, audit and an exact old-index cleanup intent in one tenant-first transaction. Logical publication identity, pointer and timestamp are preserved.

Root's review corrected three policy/race cases in the implemented checkpoint: a RETIRED target profile may finish an already accepted child while refusing missing work; mutable profile status/timestamps do not invalidate an otherwise immutable prepared binding; raw child READY with an exact verify event awaiting ACK defers the campaign rather than producing a permanent mismatch. Recoverable child failures retain the explicit parent retry path and the target/progress.

Root then corrected the actual Worker error contract in `50e7066`: retry-safe campaign events exhausted as `handler_timeout`/`handler_failed` can be explicitly retried, while a persisted terminal domain mismatch cannot be reopened merely because the worker subsequently stored a generic transient/timeout code. Five regressions failed before correction and passed afterward. The same commit adds the two required callback/wake repositories to the integration fixture. The campaign unit suite now passes 32 tests.

The real `test_campaign_copies_published_version_and_cuts_over_after_readback` publishes one version through HTTP, requests an authorized campaign through the application and drives real PostgreSQL/Chroma processing with separate fresh provisioner/child clients. It verifies exact searchable target readback, ACTIVE/RETIRING state, one logical publication and unchanged current pointer/`published_at`; provider calls assert the SQL pool is released. It is the first real cutover journey, not the full two-publication/concurrency/search-continuity acceptance of T022/T023/T035.

Root verified the combined tree at `50e7066` with the shared-venv environment and dedicated services described above:

- `pytest -q tests/unit/test_knowledge_reindex_campaign.py tests/integration/test_knowledge_reindex.py --tb=short`: **33 passed**, 2.31s, zero skips.
- `POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000 uv run --no-sync pytest -q --tb=short`: **1150 passed**, zero skips, 68.90s; 25 existing Twilio deprecation warnings. Log: `/tmp/pousada-imp012-campaign-gate.log`.
- `mypy src tests`: passed, 504 source files. `ruff check --no-cache .`: passed. `ruff format --check .`: 540 files already formatted.

Implementation tasks T027/T028/T030 are complete. T037 is also reconciled against the already passing metadata-origin tests for complete/incomplete failed SOURCE, disabled historical profile, exact active proof and stale source-generation rejection in `test_knowledge_documents.py`. Campaign HTTP/default worker registration, cleanup APIs, the broader real acceptance matrix and convergence remain open. No production deployment or paid provider call occurred; IMP-012 remains open.


## Administrative APIs and real cleanup/recovery checkpoint — 2026-11-11

The prior campaign milestone was normally pushed; remote main confirmed `0fc316fc218dd8f1d2b7b26858a451f4b343e5be`.

Luna/max cleanup API `e3612ae` (integrated as `0385142`) and campaign API `7c02773` (integrated as `a8f72ae`) register the native FastAPI routes, pure module DTOs, explicit factories and all six REINDEX/campaign events in the default worker. Cleanup list/status/retry use an exact cleanup ID and bounded cursor; status distinguishes raw business state from the current outbox event's effective state. JWT/PostgreSQL tests verify owner/attendant/other-tenant/pilot authorization, retry receipts, default handler registration and SQL listeners showing GET performs no INSERT/UPDATE/DELETE/FOR UPDATE. GET composition injects no vector client. No credentials, namespace, writer claim token or source text is exposed in these responses.

Root review correction `9057fad` preserves a terminal cleanup's own safe business error/success instead of replacing it with a generic outbox ACK failure. Root also fixed Tenant/Membership variable shadowing exposed by global mypy in both API fixtures (`9057fad`, `a429295`). T031/T032/T033/T056/T057 are complete; T024 stays open for the additional negative command-response assertions being added by its owner.

Luna/max `e46213f` (integrated as `74736e3`) adds two real PostgreSQL/Chroma cleanup cases. WholeIndex cleanup rejects ACTIVE before probe/delete, then removes the old RETIRING index's SQL-bound vectors while preserving the same version's vector in ACTIVE. A controlled late Chroma upsert plus captured REINDEX application callback creates a second intent without reopening RETIRED; that intent removes only the old physical copy. A separate unbound provider ID remains present and never authorizes deletion. These cases seed the physical cutover precondition and explicitly construct captured callback work; they are not an end-to-end campaign or naturally timed network race. The wider cursor/claim/ACK/terminal-scope/privacy acceptance matrix is still in progress.

Root verified the combined administrative API tree at `a429295`, with the shared venv and dedicated PostgreSQL/Chroma endpoints:

- API/cleanup/architecture focused command (`tests/api/test_knowledge_reindex_campaign.py`, `test_knowledge_index_cleanup.py`, `test_knowledge_reindex.py`, cleanup-command unit tests, real index-cleanup integration and `tests/architecture`): **22 passed**, 4.74s, zero skips.
- `POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000 uv run --no-sync pytest -q --tb=short`: **1162 passed**, zero skips, 70.12s; 25 existing Twilio deprecation warnings. Log: `/tmp/pousada-imp012-admin-api-gate.log`.
- `mypy src tests`: passed, 517 source files. Ruff check and format check: passed, 553 files formatted.

After that full run, Luna/max test-only checkpoint `876be0a` (integrated as `f35d058`) expands the existing real campaign journey: the actual Worker stores `transient_event_error` at max_attempts=1, explicit retry resumes, a child fails under DISABLED with raw FAILED/processed ACK, and re-enablement plus another parent retry resumes the SAME child/generation before a real cutover. Original retry receipts replay their accepted generations after success. The migration test now seeds factual A publication plus queued B campaign, proves downgrade refusal before DDL, verifies A pointer/date/publication/hash/index preservation, then performs legitimate downgrade/re-upgrade after removing only its own B fixtures. Root ran **3 integration tests** (the complete `test_knowledge_reindex.py` and `test_migrations.py` files), all passed in 3.09s; global mypy (517 files), Ruff and format passed again. This targeted result verifies those later test changes without representing the earlier 1162-test run as a rerun of the modified tests. T061 is complete.

All core HTTP/worker paths now exist. Real multi-publication concurrency/search continuity, the remaining US2/cleanup/privacy cases, final documentation and convergence are still pending. No production deployment or paid provider call occurred; IMP-012 remains open.


## HTTP conflict codes and command negatives — 2026-11-13

Root resumed from the preserved integration checkpoint and confirmed both dedicated service containers running; remote main was still the earlier `0fc316fc218dd8f1d2b7b26858a451f4b343e5be`. The administrative API/recovery commits above remained local while execution was interrupted.

Luna's negative campaign API test identified a boundary gap: the new declared StrEnum codes were sanitized into generic `conflict` because the shared HTTP translator did not yet recognize them. Three focused regressions reproduced the problem. Root correction `e6b35d6` adds only the declared `reindex_conflict`, `reindex_operation_exists` and `index_cleanup_conflict` codes with static messages; arbitrary string/dictionary/undeclared details retain the existing safe fallback. No module import was added to shared presentation.

Luna/max `1cf5f7e` (integrated as `7959792`) adds request replay, changed-hash rejection, a new key during an existing campaign and unavailable-profile assertions. Integration resolved only equivalent fixture variable names; all new assertions were preserved. T024 is complete.

Root's current focused gate used the same shared-venv and dedicated PostgreSQL/Chroma environment as above:

- `pytest -q tests/api/test_errors.py tests/api/test_knowledge_reindex_campaign.py tests/api/test_knowledge_index_cleanup.py tests/architecture --tb=short`: **27 passed**, 5.40s, zero skips.
- `mypy src tests`: passed, 517 source files.
- Ruff check and format check: passed, 553 files formatted.

The most recent complete regression remains the recorded 1162-test run before these later test/boundary changes; the current result is explicitly focused. Campaign concurrency/search continuity, remaining US2/cleanup/privacy acceptance and final convergence remain open. IMP-012 is not complete.


## Per-version recovery, publication/search and SOURCE retry — 2026-11-13

The administrative APIs and safe conflict checkpoint were normally pushed; remote main confirmed `964b40aaec47a0a1968bcf27c7f89d7e6047d439`.

Luna/max `c009b7d` (integrated as `4cc3610`) extends the real per-version journey through normal publication and search on the new ACTIVE index. Both READY-origin and FAILED-origin variants pass. The extraction/chunks/vector writes and ACKs come from the real worker; the FAILED variant explicitly seeds a failed logical SOURCE snapshot after READY as its recovery precondition. It does not claim a provider/worker failure was naturally produced. Target ACTIVE is also a seeded post-cutover precondition, not a campaign run. Luna `0c6fcfb` (integrated as `9af1075`) additionally asserts exact preservation of SOURCE last_error/started_at/finished_at and all original VectorRecord fields. Root verified both variants against real PostgreSQL/Chroma: 2 passed in4.32s.

Luna `3be1595` (integrated as `2c76024`) adds real SOURCE retry cases for empty, partially materialized and completely materialized origin. Empty SOURCE retargets the same persisted job to exact ACTIVE with generation2; partial/full materialization refuses that retarget. The negative cases exposed an HTTP boundary gap: `RetryIngestion` raised the declared REINDEX_REQUIRED error, but the old router let it become a generic400. Root regression reproduced the missing translation; correction `f1fd279` returns409 with the safe StrEnum. Root's combined version-reindex/SOURCE-retry/API-retry gate passed **9 tests**,4.84s, zero skips. T044 is complete.

Root extended the same review correction to registration's `_call`/`_translate` in `5c4d97d`, so new ACTIVE-profile conflicts are translated by that route instead of falling through generic use-case400. Existing registration API/unit tests: **34 passed**,4.18s. Retry/API error tests: **20 passed**,3.21s. Global `mypy src tests` passed (517 files), Ruff and format passed (553 files). The broader new registration acceptance is still being implemented under T038; this correction does not mark it complete.

Publication retry retarget, multi-publication concurrency/search continuity and the remaining cleanup/privacy cases are still in progress. No paid provider or production deployment was used; IMP-012 remains open.


## Final implementation, acceptance and convergence — 2026-11-13

Root integrated the final Luna/max acceptance checkpoints: registration `fe67d7d` (`3ca8302`), cleanup `f9ebe792`/`066a5586` (`3bf336c`/`86daf77`), binding mismatch `5be10bc` (`dbc284e`), publication retry `a43c109` (`6f80df7`), current/source-index projection `0684bfa` (`174bb40`), and campaign races/profile change `7027851`/`f72b63b`/`6aff274` (`17ee1ff`/`5c48293`/`f3f2beb`).

The real publication test exposed the last SQL consumer gap: publication identity still included physical target and save did not write its changed value. Root correction `9a476df` permits the explicit failed-publication retry target while preserving logical identity and refusing retarget of SUCCEEDED. The two real PostgreSQL/Chroma publication tests passed. Root added two PostgreSQL regressions (`da6034c`) proving that an already successful publication cannot change physical target even if a caller increments generation. Integrated callback/retirement fixtures were aligned with current repositories in `4a8c3f6`.

The final campaign test uses a 3D source and explicit persisted ENABLED 5D target, different model/revision identities, real Chroma IDs/embeddings/base/publication hashes and old-index search before/during copy. It has two initial publications, adds a publication while BUILDING, archives another, catches SOURCE inserted behind the cursor, waits for a known expired PROCESSING claim, and serializes archive/final check through two live SQL transactions and an Event barrier. Source/target profile states are independently asserted. Event availability is controlled by the fixture to coordinate interleavings; server wakes remain active. The first combined full run passed1181 and exposed one timing-dependent test expectation: old index was already RETIRED instead of RETIRING. The correction accepts both valid lifecycle points but, for RETIRED, additionally proves the operation's writer-free WholeIndex receipt is SUCCEEDED, target/pointers remain correct, probe is empty and collection count is0. No assertion was skipped.

Cleanup acceptance now includes eight real PostgreSQL/Chroma cases: >32 rows, behind-cursor known-ID rebinding/rescan before deletion, unknown-ID refusal, ACK loss, cursor-preserving retry, exact VersionOnIndex terminal policy, target preservation and SOURCE/REINDEX/publication late compensation on RETIRED. INFO capture is positively asserted with the real safe formatter; sensitive source/question text, bearer/credentials/claim tokens, namespace and vector contents are scanned in logs/outbox/audit. Pure/fake-based cleanup tests separately prove replay after SQL SUCCEEDED with ACK absent does not probe/delete/read another page or reopen RETIRED.

### Executed final gate

Implementation root: integration checkout above SDD. Environment prefix for every Python tool:
`PYTHONPATH="$PWD/src" MYPYPATH="$PWD/src" UV_PROJECT_ENVIRONMENT=/Users/luizreboucas/projects/agentes_pousada/.venv`.
Dedicated endpoints: `POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test`, `POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000`.

- Code checkpoint: `f3f2bebc19abf6d8e01cdd2c7142675c3bceef46`.
- `uv run --no-sync pytest -q --tb=short`: **1182 passed**, zero skips,80.82s;25 existing Twilio deprecation warnings. Log: `/tmp/pousada-imp012-final-gate.log`.
- `uv run --no-sync mypy src tests`: passed,517 source files.
- `uv run --no-sync ruff check --no-cache .`: passed.
- `uv run --no-sync ruff format --check .`:553 files formatted.
- Source recovery/retry/API focused gate:9 passed; registration/PostgreSQL API:13 passed; cleanup/domain/worker/command gate:58 passed; combined API/publication/cleanup/architecture:20 passed; successful-publication SQL-provenance guard:2 passed. These are focused gates with overlapping cases, not additional unique tests to add to1182.

### Quickstart acceptance mapping and limits

All eight quickstart stages were exercised through the automated matrix: migrations/preflight/refused downgrade and A preservation; explicit profiles/registration replay/mismatch; real campaign/search/cutover; SOURCE quiescence/recovery; per-version draft publication/search and metadata; publication retry/captured callbacks; exact cleanup/probe/retry; and authorization/SQL-I/O/log boundaries. Chroma acceptance is co-located with PostgreSQL campaign/per-version/cleanup tests and the readback suites; a duplicate planned `test_knowledge_chroma_reindex.py` file was unnecessary. Task intent and IDs are preserved.

Preconditions are explicit: the per-version scenario seeds the post-cutover ACTIVE index; its FAILED SOURCE variant seeds logical failure after real completed materialization. Metadata-only acceptance seeds SQL READY proof. Callback races use captured prepared work and controlled real writes; clocks/Event barriers control deterministic scheduling. These are real PostgreSQL/Chroma operations with deterministic local embeddings, not validation of paid provider quality or uncontrolled network timing. No production deployment, paid endpoint or real tenant data was used. A final empty cleanup probe is a point-in-time observation, not a promise against arbitrary later remote writes.

### Spec Kit convergence

The implement workflow had run before assessment. From SDD, prerequisites with `--json --require-spec --require-tasks --include-tasks` passed for the intended absolute feature directory. Requirements checklist remained reviewer-owned and unchanged:16 checked,0 unchecked. T001–T069 are unique, consecutive and well-formed; BASE-109–124 are present and preserved.

Convergence assessed present code against23 FRs,9 SCs,18 acceptance scenarios (50 intent items),10 design decisions and all6 constitution principles plus implementation/delegation rules. Independent read-only reviews of campaign/search and version/publication paths reported no remaining code gap after the source-index projection was fixed. Final outcome: **converged**,0 missing/partial/contradicts/unrequested findings,0 tasks appended. No empty phase was created. `tasks.md` stayed byte-for-byte unchanged during convergence (SHA256 `39ff1104c5a281dd224db364b65faaef979ebc828ec733a44ae488f8001b76f8`); later checkbox reconciliation is implementation bookkeeping. No before/after extension hooks exist.

T001–T068 are complete. T069 and parent closure await normal final publication and exact remote verification; no implementation work remains.


## Final publication and parent closure — 2026-11-13

The complete converged implementation and acceptance evidence were fast-forwarded to main and normally pushed. `git rev-parse main` and `git ls-remote origin refs/heads/main` independently matched **`88139674a35c525c07b525a4b1151a3a630adc83`**. The verified code checkpoint remains `f3f2bebc19abf6d8e01cdd2c7142675c3bceef46`; later changes only record evidence/task/documentation status.

T069 is complete after that confirmed publication. All69 original tasks are checked, no convergence tasks were necessary, and parent IMP-012 (A+B) is concluded. README, DESIGN, schema notes and roadmap reflect the result; no unrelated package was marked complete or started. This final closure entry is documentation only and is published by a following normal push. No further implementation or required verification remains for IMP-012.
