# Validação executável — IMP-015

Três jornadas implementadas; resultados executados em [verification.md](verification.md).
Backend em /workspace/agente_pousada, Python3.12/uv,
PostgreSQL17 com banco dedicado pousada_test e Chroma1.5.9 reservado58000. Modelo/embeddings
fake nos testes, sem fornecedor real. Um comando por vez, sem subagentes.

```sh
cd /workspace/agente_pousada
export UV_CACHE_DIR=/workspace/.cache/uv
uv sync --frozen
export POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test
export POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000
unset POUSADA_DATABASE_URL
uv run --no-sync ruff check .
uv run --no-sync ruff format --check .
uv run --no-sync mypy src tests
uv run --no-sync pytest -q tests/unit/test_agents.py tests/unit/test_agent_runtime.py tests/integration/test_agents.py tests/integration/test_agent_simulation.py tests/integration/test_migrations.py tests/integration/test_metadata.py tests/architecture
uv run --no-sync pytest -q -x
```

Conferir migration0024/metadata/downgrade em banco descartável, sem apagar
cliente. Provar duas empresas/duas pousadas,owner/manager versus demais perfis, edição stale,
versões imutáveis e pointer ativo scoped. PUT inicial→simular pausado→ativar→editar→pausar
não envia mensagem. Fixture usa busca/composição/PG/Chroma reais e modelo fake; fonte é
publicada pelo fluxo existente. Resultado com fonte usada, sem fonte/conflict/incomplete,
modelo inválido/tool_calls/timeout,contexto excedido,consumo ausente/real conhecido.

Repetir chave antes/depois da conclusão não chama modelo outra vez. Simular falha entre
preparação/LLM/finalização, revogar usuário/permissão e retirar fonte durante a chamada:
nenhuma resposta antiga exposta. Conferir ausência de mensagens/contratos/ocupações reais,
segredos/textos em logs e custos inventados. Só após gate e convergência atualizar evidências.

## Configurar e consultar

Prefixo `/api/v1/tenants/{tenant_id}/agent`,Bearer JWT,manage_agents em owner/manager.
PUT inicial:expected_revision0 + configuration. GET/versions lista20/max50; GET/versions/{id}
consulta histórico imutável. POST/activate exige expected_revision e version_id; POST/pause
exige revisão. Editar/simular não move ativo; pausa conserva pointer histórico.

POST/simulations recebe client_request_key/version_id/property_id/question/history(user/
assistant fictícios).200 terminal ou202 em replay running/uncertain. GET/simulations/{id}
revalida acesso/fontes,sem LLM; GET/simulations só lista resumos sem resposta. Hash diferente
com mesma chave409; operação inconclusiva não tem retry automático. recorded_status conserva
o recibo; status=source_unavailable oculta resposta/trechos depois de retirada da fonte.

Perfil exige todos os campos POUSADA_AGENT_MODEL_PROFILE_CODE/PROVIDER/NAME/BASE_URL/API_KEY
no ambiente do servidor,sem fornecedor/modelo/endpoint padrão. BASE_URL HTTPS; a configuração
do agente escolhe o código exato do perfil. Chave em ambiente seguro,nunca no payload ou Git.
Sem perfil:failed/runtime_not_configured. Testes usam SDK com transporte HTTP fake e runtime
fake tipado; não demonstram fornecedor real. Embeddings da busca têm configuração separada.
Ativar configuração não inicia atendimento público neste pacote; integração live fica016.

Para conferir schema manualmente,com as chaves locais de desenvolvimento já preparadas,
executar alembic upgrade head/check com POUSADA_DATABASE_URL; antes da suíte,unset essa
variável e manter somente POUSADA_TEST_DATABASE_URL dedicada. Fixtures controlam suas chaves
sintéticas e nunca operam o banco de desenvolvimento. Não fazer chamadas pagas para validar.

O Chroma descartável da porta58000 deve usar --ulimit nofile=16384:16384 (comando no
README). Campanhas de suítes/coleções podem atingir o default1024 do daemon deste ambiente;
recriar somente a instância descartável quando necessário,nunca o volume de desenvolvimento.
