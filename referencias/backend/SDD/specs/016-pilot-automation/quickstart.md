# Validação executada — IMP-016

Executado em2026-11-16:1732 testes sem skips,Ruff/formato710 e mypy668 PASS.
Evidências/limitações em verification.md;modelo/gateway sintéticos,sem integração real de provider.
Backend /workspace/agente_pousada;Python3.12,uv frozen,PG17 pousada_test,Chroma1.5.9 porta58000
com nofile16384. Modelo/embeddings e gateway sintéticos;sem pagamento/envio externo.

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
uv run --no-sync pytest -q tests/unit/test_pilot_agents.py tests/unit/test_pilot_runtime.py tests/integration/test_pilot_persistence.py tests/integration/test_pilot_knowledge.py tests/integration/test_pilot_conversations.py tests/integration/test_pilot_trigger.py tests/integration/test_pilot_requests.py tests/integration/test_pilot_flow.py tests/integration/test_pilot_operational_flow.py tests/integration/test_pilot_policy.py tests/integration/test_pilot_pmv.py tests/integration/test_migrations.py tests/integration/test_metadata.py tests/architecture
uv run --no-sync pytest -q -x
```

Validar recebimento assinado/inbox→materialização/outbox→handler do agente→dispatch/outbox→
gateway fake/receipt. Sem sessão web,fonte publicada real;repetições/ACK perdido/crash após
modelo não duplicam chamada/solicitação/resposta/uso. Assumir/pausar/retirar fonte antes de
despacho bloqueiam saída. Notificação in_app e aviso de verificação são rastreáveis;sem
responsável é visível. Retomada explícita usa mensagens humanas,exclui notas e não repete passado.

Coleta em mensagens sucessivas preserva dados e revisão humana;agenda vem de013,sem
alocação. Duas empresas/pousadas e PMV por tenant;zero booking/bloqueio/cobrança/desconto.
Verificar0025 upgrade/downgrade recusa dados,metadata,arquitetura e CLI worker once/status/
SIGTERM com PG/Chroma e providers fake. Execução manual com provider real só após definição
D04/autorização no018. Política de dados017 segue pendente,nunca inventar descarte.

### Checkpoint T019 (2026-11-15)

Composição padrão do produtor/handler ligada e guard real instalado. Gate1621 PASS sem
skips (PG17/Chroma1.5.9 locais reais,LLM/gateway simulados),Ruff/formato700,mypy658 PASS.
CLI worker/inbox --status e --once em base teste vazia,contínuos com readiness PG e SIGTERM
exit0. Isso não é integração real de fornecedor nem aceite integral das três jornadas016;
provas de fluxoT021 e jornadas restantes continuam abertas em tasks.md.

### Gate completo T034–035 (2026-11-16)

- pytest -q -x --tb=short -o faulthandler_timeout=60:1732 PASS,zero skips (490,59s),
  26 avisos de dependências/teste preexistente,sem falha. Inclui regressões010/012/014/015,
  metadata,migrations/recusa de downgrade com dados e arquitetura.
- Ruff/formato710,mypy src tests668 PASS;dev alembic current0025 e check sem diferenças.
- CLIs reais pousada.worker/pousada.conversations em pousada_test vazia:--status com
  contadores0,--once claimed0,contínuo com readiness por conexão PG e SIGTERM exit0.
  Secret de desenvolvimento lido fora do checkout,sem exibir valores;nenhum job externo.

Composição padrão possui produtor/handler/guard reais e API privada /pilot-policy e /turns.
GET policy revision0 não inventa regras;PUT owner/manager valida serviço/pousada/alvo e
invalida controle do Agent sem draft/ativação. Fonte retirada/revisão humana/capacidade
mudada cancelam intenção antiga no dispatcher. Fornecedor D04 e política D06/DP015
continuam abertos;gate não é aceite de implantação/conta real/relatório024.
