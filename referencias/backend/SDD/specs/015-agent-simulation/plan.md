# Implementation Plan: Agente configurável e simulação — IMP-015

**Branch**: `main` | **Date**: 2026-11-14 | **Spec**: [spec.md](spec.md)
**Input**: spec dc6369a;18 FR,15 AC,8 SC; provider ainda não definido pelo responsável.
**Status**: Concluído e convergido;gate final1412 sem skips,31 tarefas.

## Summary

Adicionar agents ao monólito: assistente único por tenant, versões imutáveis, ativação/pausa
explícitas e simulação identificável sem efeitos externos de negócio. Reusar identidade,
TenantContext, catálogo e a busca pública012. AgentRuntime tem entrada/saída puras; adapter
ChatOpenAI e prompts ficam na infraestrutura, sem tools vinculadas. Não é necessário
create_agent/LangGraph para uma chamada limitada, nem nova dependência.

Simulação tem três fases: preparar/persistir identidade em transação curta; buscar fontes
publicadas e chamar modelo fora de SQL; revalidar contexto/fontes e registrar resultado/uso
em nova transação. Um mesmo client_request_key nunca repete geração. Interrupção deixa
andamento inconclusivo consultável, sem retry implícito. Nenhum dispatcher/reserva é injetado.

## Technical Context

**Language/Version**: Python3.12 conforme pyproject/.python-version.
**Primary Dependencies**: FastAPI/Pydantic/SQLAlchemy/Alembic/asyncpg e langchain-openai já
pinados em uv.lock. ChatOpenAI.ainvoke, mensagens/usage_metadata do SDK só na infraestrutura.
**Storage**: PostgreSQL17; migration0024_agent_simulation após0023, tabelas agents,
agent_versions, agent_runs, run_sources. Eventos audit/usage existentes; sem outbox de modelo.
**Testing**: domínio/ports com fakes tipados; PG real, HTTP/JWT/composição e busca com
Chroma real e embeddings determinísticos. Transport fake do ChatOpenAI para contratos;
nenhuma chamada paga/credencial real. Regressão completa e arquitetura existentes.
**Target Platform**: API Linux existente; frontend em outro repositório.
**Project Type**: monólito modular, sessão de função HTTP para CRUD; coordenação explícita
por sessions.begin nas fases de simulação, conforme padrão de busca012.
**Performance Goals**: sem SLO inventado. Pergunta até4000 caracteres, até10 mensagens
fictícias user/assistant (cada uma até2000), configuração até16000 caracteres, contexto total
até32000 caracteres; resposta até8000, saída solicitada até2048 tokens, tempo5–60s, uma
chamada LLM por execução. Excesso encaminha ou recusa; não truncar fonte sem informar.
**Constraints**: nenhum provedor/modelo/endpoint padrão; perfil global explícito no servidor,
selecionado por código e capturado na execução. Sem endpoint/credencial livre em DTO de tenant.
**Scale/Scope**: um agente por tenant, config versionada e simulação síncrona identificável;
não inclui runtime público016, policies transacionais/tool_executions023 ou frontend.

## Constitution Check

| Princípio | Antes da pesquisa | Após desenho |
| --- | --- | --- |
| I Simplicidade | Reusar autenticação/busca/uso. | PASS: quatro tabelas específicas; uma chamada sem grafo genérico. |
| II Camadas | Tipos puros, ports explícitos. | PASS: AgentRuntime/AgentRepository/AgentKnowledge; SDK/SQL só infra; composição conecta módulos. |
| III Fontes/escopo | RF027–033,056–058,060–061. | PASS: D04 aberta e simulação isolada; não habilita ferramentas/produção. |
| IV Tenant/humano | Contexto atual e fontes autorizadas. | PASS: escopo/pousada e revalidação final; nenhuma tool ou mensagem real. |
| V Transações | I/O externo fora de transação. | PASS: fases curtas, identidade/resultado/uso duráveis e replay sem nova chamada. |
| VI Evidência | PG/Chroma reais e modelo fake. | PASS: integração não confundida com provedor; revogação/retirada/concorrência testadas. |
| Fluxo único | Um agente/comandos sequenciais. | PASS: spec→plan→tasks→implement→converge e main a cada marco. |

Nenhuma exceção constitucional. Reavaliado após pesquisa/modelo/contratos; somente desenho.

## Project Structure

### Documentation (this feature)

SDD/specs/015-agent-simulation:spec/plan/research/data-model/quickstart/verification,
contracts/runtime.md e contracts/http.md, checklist. Tasks pela etapa seguinte.

### Source Code (repository root)

Raiz de implementação `/workspace/agente_pousada`, pai de SDD/. Caminhos relativos:

```text
src/pousada/modules/agents/
  domain/agent.py, runs.py, errors.py
  domain/ports/agents.py, runtime.py, knowledge.py
  application/errors.py
  application/use_cases/configuration.py, simulation.py
  infrastructure/runtime_openai.py
  infrastructure/persistence/models.py, mappers.py, agents.py
  presentation/dto/agents.py, router.py
src/pousada/composition/agents.py
src/pousada/modules/knowledge/domain/ports/source_eligibility.py
src/pousada/modules/knowledge/application/use_cases/source_eligibility.py
src/pousada/modules/knowledge/infrastructure/persistence/source_eligibility.py
migrations/versions/0024_agent_simulation.py
tests/unit/test_agents.py, test_agent_runtime.py
tests/integration/test_agents.py, test_agent_simulation.py
tests/architecture/test_lifecycle.py
```

Adjacências explícitas: registrar models em migrations/env/fixtures, router em main,
manage_agents nos papéis owner/manager, settings globais do modelo e uso/auditoria existentes.
A elegibilidade de fontes continua propriedade de knowledge; nenhum adapter/model alheio
é importado por agents. Composição conhece ambos. Sem dependência nova ou mudança de lock.

## Phase 0 — Pesquisa

[research.md](research.md) R1–R6 resolvem desenho; provedor não escolhido é configuração
externa deliberada, não uma hipótese resolvida com modelo inventado.

## Phase 1 — Desenho

[data-model.md](data-model.md), [runtime](contracts/runtime.md), [HTTP](contracts/http.md)
e [quickstart](quickstart.md) congelam contratos antes das tarefas/consumidores.

## Complexity Tracking

Sem violação. Run é execução específica, não motor de workflow. Não usar mensagem real
para simulação, checkpointer independente, outbox de chamada cobrada com retry cego ou
um novo endpoint de busca que permita escopo fornecido pelo modelo.
