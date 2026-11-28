# Quickstart — IMP-011 verification

Implementation and commands run from the repository root, one directory above `SDD/`. This guide describes verification after implementation; it does not claim a test, migration, provider call, or Chroma integration has already run.

## Prerequisites

1. Python 3.12 and the checked-in `uv.lock` include `pypdf`, `chromadb`, and `langchain-openai` at the planned versions/ranges.
2. PostgreSQL points at a disposable dedicated database whose name ends in `_test`. Existing integration fixtures apply Alembic migrations and clear all business rows. **Never aim this test command at a development or production database.**
3. Chroma Docker server version 1.5.9 is reachable over HTTP at `127.0.0.1:58000`; it has no public exposure or telemetry. Tests create unique test collections and remove them.
4. No OpenAI credential is required for the test suite. Inject the deterministic fake provider or SDK `httpx.MockTransport`; the local Chroma integration uses deterministic vectors.

## Environment and migration

```bash
cd /path/to/repository
uv sync --frozen
export POUSADA_TEST_DATABASE_URL='postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test'
export POUSADA_KNOWLEDGE_CHROMA_URL='http://127.0.0.1:58000'
uv run alembic upgrade head
```

The `POUSADA_KNOWLEDGE_EMBEDDING_PROFILE_CODE` remains unset in default/test settings unless a test explicitly registers a complete immutable test profile. The API test for a missing profile expects 503 before any private file write or outbox event. Tests that exercise successful ingestion inject a complete profile and deterministic provider; they do not inherit ChatOpenAI defaults.

## Verification scenarios

1. **Manual text**: create with a valid `client_request_key: UUID` and <=100,000 characters. Assert CRLF/CR becomes LF, edge whitespace is stripped, Unicode code points are otherwise preserved, and the canonical text is what is hashed and persisted. Assert one document/version/job/extraction event in one transaction; repeat equivalent input and receive the same IDs; same key with different source returns 409.
2. **File sources**: upload a minimal textual PDF, DOCX, TXT and Markdown sample through the dedicated document route. Assert the file is private, has the expected checksum, and is associated to exactly one version. A profile configuration error returns 503 before storage. The generic `/files` route remains unchanged.
3. **Extraction limits**: reject a password-protected/corrupt PDF, 501-page PDF, >2,000,000 extracted characters, encrypted/DTD/duplicate/oversized ZIP DOCX, unsupported format, invalid UTF-8 text, empty/no-text source, parser timeout, and >2,048 chunks with safe visible codes. For timeout/cancellation, assert the parser child is killed and reaped.
4. **Scope and authorization**: use real PostgreSQL rows for two tenants, properties, resource and service. Verify correct `TenantContext` and public catalog-port checks; reject cross-tenant, incompatible property, both resource+service, inactive/non-manager membership, protected metadata keys, stale expected version and duplicate-key content mismatch.
5. **Chunk determinism**: assert exact 1,200-character maximum, 150-character overlap, stable order/page/section/offset locator into normalized text and SHA-256 IDs/hashes across repeated processing; `token_count` remains null.
6. **Embedding and Chroma**: use batch sizes 1, 32 and 33 boundaries; assert model/dimension/timeout/retry settings are explicit, returned vector count/dimension/finiteness, and no external OpenAI request. Against local Chroma HTTP, batch upsert then final verify readback of all IDs/hash metadata; assert no `documents` or source text is stored, `searchable=false`, and profile/tenant collection mapping is server-owned.
7. **Outbox/recovery**: interrupt after extraction, after embedding, after Chroma upsert, during final verification and on the final retry. Redeliver the same event and assert stable job/chunk/vector IDs, same counts and logical usage, exact vector manifest, current-generation-only settlement, and a visible terminal failure through the query projection. Explicit retry increments generation once; stale generation/claim cannot mark ready.
8. **Review boundary**: query paginated documents/versions/chunks as authorized managers. Assert detail/list/chunk GETs perform no writes or enqueues, expose only safe errors, keep publication `draft`, do not change `current_published_version_id`, and never turn Chroma content into guest retrieval.

## Commands after implementation

Execute na raiz do backend com `POUSADA_TEST_DATABASE_URL` apontando para PostgreSQL dedicado cujo banco termine em `_test` e `POUSADA_TEST_CHROMA_URL` apontando para origem HTTP loopback com porta explícita (por exemplo, Chroma do Compose em `http://127.0.0.1:8001`). Os caminhos integrados são:

```bash
uv run pytest tests/unit/test_knowledge_documents.py tests/unit/test_knowledge_extraction.py tests/unit/test_knowledge_chunker.py tests/unit/test_knowledge_processing.py tests/api/test_knowledge_documents.py
uv run pytest tests/integration/test_knowledge_document_persistence.py tests/integration/test_knowledge_document_registration.py tests/integration/test_knowledge_document_queries.py tests/integration/test_knowledge_processing.py tests/integration/test_knowledge_ingestion_flow.py tests/integration/test_knowledge_vector_index.py
uv run ruff check --no-cache src tests
uv run ruff format --check src tests
uv run mypy src tests
uv run pytest
```

Integration tests require `POUSADA_TEST_DATABASE_URL` and the local Chroma 1.5.9 HTTP service. If either is unavailable, report that exact limitation; do not count skipped integration tests as passed. The complete suite must include actual PostgreSQL migration/tenant/idempotency checks and local Chroma `upsert/get` checks; `FakeStore` or fake SDK success alone does not prove either integration.

## Runtime smoke

Depois de aplicar `alembic upgrade head`, configure banco, chaves JWT/email sintéticas
para teste e storage privado temporário. Execute `uv run python -m pousada.worker --once`
e `uv run python -m pousada.worker --status`. Uma fila de teste vazia deve indicar
zero eventos reivindicados e nenhuma falha. Inicie o processo contínuo, espere sua
inicialização e envie SIGTERM; ele deve encerrar com exit0. Use a fila dedicada de teste; o smoke consome seus eventos pendentes. O teste da feature
usa dados sintéticos; sua evidência não habilita conta externa ou publicação.
