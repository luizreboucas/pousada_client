# Implementation Plan: Atendimento integrado — IMP-016

**Branch**: main | **Date**: 2026-11-15 | **Spec**: [spec.md](spec.md),604acdc
**Status**: Concluído;US1–US3/montagem padrão/gates implementados e verificados;41/41 tarefas.
22 FR,18 AC,9 SC;checklist16/16;R1–R10 e corretivasT039–040 concluídas. Gate1732 sem skips;
convergência limpa e fechamento técnico verificado.

## Summary

Acionar o worker existente a partir de cada mensagem materializada,com evento ID-only
atômico à inbox. Agents persiste execução distinta da simulação e coordena preparação,
I/O limitado e finalização. Conversations fornece contexto/histórico público e handoff;
knowledge fornece busca/elegibilidade de serviço sem JWT humano fictício;reservations
fornece coleta de solicitação e consulta consultiva à mesma agenda. Composição monta ports.
Dispatcher existente ganha autorização de origem para validar versão ativa/regras/fontes
no ponto de decisão. Aviso de handoff tem origem própria,restrita a texto fixo e pendência
ativa;não libera negociação em waiting_human. Sem tool de confirmar/bloquear/cobrar.

## Technical Context

**Language/Version**: Python3.12,uv/lock atuais.
**Primary Dependencies**: FastAPI/Pydantic,SQLAlchemy/asyncpg,PG17,Alembic e ChatOpenAI do lock;
sem dependência nova,grafo/checkpointer ou protocolo de tools não comprovado.
**Storage**: migration0025_pilot_automation após0024;agent_turns,agent_turn_sources,
agent_pilot_policies e reservation_agent_request_links;extensão de CHECK da origem de despacho.
**Testing**: domínio puro/fakes tipados,PG real para locks/escopo/rollback e Chroma HTTP real;
ChatOpenAI com transporte fake,canal com gateway fake identificado. Sem provedor pago.
**Target Platform**: worker/API Linux existentes,independentes de frontend/navegador.
**Project Type**: monólito modular,API usa get_session function;workers sessions.begin por fase.
**Performance Goals**: sem SLO comercial inventado. Uma chamada LLM/turno,sem tools/retries;
pergunta<=4000,até10 mensagens<=2000,contexto<=32000,saída<=1600 (canal),limites015.
Histórico que não caiba encaminha explicitamente. Prazo efetivo persistido é mínimo do limite
configurado e orçamento do handler menos5s de fechamento;orçamento inválido recusa geração.
**Constraints**: tenant/pousada/controle/versão/trigger vêm do servidor;I/O sem SQL/mutex.
Gatilho conserva control_version do recebimento e horário da mensagem,sem reutilizar
autorização após release/ativação. Mutex conversa→tenant→registros na preparação/finalização;modelo fora da exclusão.
Dispatcher mantém exclusão pelo I/O e revalida origem na fase SQL anterior,como010.
**Scale/Scope**: piloto informativo/coleta,sem ferramentas comerciais autônomas,notificação
externa,política de retenção,frontend,deploy ou prova de fornecedor real.

## Constitution Check

| Princípio | Antes da pesquisa | Após desenho |
| --- | --- | --- |
| I Simplicidade | Reusar workers,dispatcher e handoff. | PASS:execução específica,quatro tabelas,sem motor genérico. |
| II Camadas | Domínio puro,ports Protocol. | PASS:contratos próprios de contexto/busca/solicitação;SQL/SDK apenas infra;composição liga módulos. |
| III Fontes | RF027–040/043–044/056–058/060–061. | PASS:PMV por tenant,D04/D06 e DP006/013/014 preservadas. |
| IV Tenant/humano | Validar antes de cada efeito. | PASS:controle/trigger/versão/regra/fontes cercam geração/finalização/despacho. |
| V Transações | SQL e outbox atômicos;I/O fora. | PASS:fases+fence de claim,receipt impede segunda geração e dedupe nos efeitos. |
| VI Evidência | PG/Chroma reais,providers fake. | PASS:provas de disputa/retirada/rollback/crash/retomada,gate e convergência. |
| Fluxo único | Etapas sequenciais/checkpoints. | PASS:sem subagente nem comandos/testes simultâneos. |

Nenhuma exceção constitucional. Desenho não constitui aceite implementado.

## Project Structure

### Documentation (this feature)

SDD/specs/016-pilot-automation:spec,plan,research,data-model,contracts/runtime.md,
contracts/integration.md,contracts/http.md,quickstart,verification,tasks,checklist.

### Source Code (repository root)

Raiz de implementação:/workspace/agente_pousada,pai de SDD/. Caminhos do backend:

- agents/domain/pilot.py,turn.py,ports/pilot.py e ports/pilot_runtime.py;
  application/use_cases/pilot_policy.py,pilot_turns.py,pilot_queries.py;
  infrastructure/runtime_pilot.py,pilot_handler.py,persistence/pilot_models.py,
  pilot_mappers.py,pilot.py;presentation/dto/pilot.py e router.py existentes.
- conversations/domain/automation.py,ports/automation.py;application/use_cases/automation.py;
  receive_message.py publica trigger por port;outgoing.py/dispatch.py e domain/outgoing.py
  suportam aviso restrito e guard público;persistence/repositories.py recebe consultas limitadas.
- knowledge/domain/retrieval.py e ports/search.py aceitam contexto de serviço distinto;
  domain/ports/conversation_search.py;application/use_cases/conversation_search.py;
  search.py extrai resolução já autorizada para reúso sem afrouxar autorização humana;
  persistence/search_repositories.py/source_eligibility.py preservam provas012.
- reservations/domain/agent_requests.py,ports/agent_requests.py;
  application/use_cases/agent_requests.py,agent_availability.py;infra persistence própria
  e migration para link de origem. Reusar RequestProposal/ReservationRequest e agenda013.
- composition/pilot_agents.py,pilot_knowledge.py e factories de conversations_worker.py,
  worker.py,outgoing.py,agents.py;settings existentes do modelo/worker.
- migrations/versions/0025_pilot_automation.py,env/fixtures/metadata/lifecycle.
- tests/unit/test_pilot_agents.py,test_pilot_runtime.py;
  tests/integration/test_pilot_persistence.py,test_pilot_knowledge.py,
  test_pilot_conversations.py,test_pilot_requests.py,test_pilot_flow.py;
  tests/architecture e regressões010/012/014/015 existentes.

Todos os caminhos de módulo começam em src/pousada/modules/. Nenhum consumidor importa
infra de outro módulo;apenas composição conhece adapters dos módulos envolvidos.

## Phase 0 — Research

[research.md](research.md) R1–R10 registram decisões e alternativas após inspeção local.
Não há pesquisa externa necessária,nem escolha de provider/capacidade presumida.

## Phase 1 — Design

[data-model.md](data-model.md),[integração](contracts/integration.md),
[runtime](contracts/runtime.md),[HTTP](contracts/http.md) e [quickstart](quickstart.md).
Domínio/ports revisados antes dos consumidores;tasks/analyze antecedem código.

## Complexity Tracking

T028–031:revisão do port AgentReservationAuthority antes de consumidores distingue leitura
de snapshot de escrita por turn_id. Escrita valida turno/claim/prazo/binding/política atuais
no mesmo snapshot SQL,além do contexto. RecordAgentRequest serializa mutex→tenant→link→request,
compara snapshot protegido e versão de link/request;humano/terminal/interesse diferente
causam conflito sem overwrite/novo request. Dados ausentes não apagam valores conhecidos;
missing_fields atual é pendência observada,sem requisitos comerciais inventados. Notificação
compartilha seleção/dedupe014;ator automático permanece nulo. Availability usa lock recurso,
mesmo sweep013 e limite1001/1000,sem expirar/gravar capacidade numa leitura consultiva.

Não reutilizar agent_runs de simulação para conversa real,nem usar membro/JWT inventado.
Link de solicitação é necessário para preservar revisão humana e dedupe entre mensagens.
Origem handoff impede que aviso seja uma exceção genérica ao modo humano.
Fila de aviso conserva pendência mesmo com janela010 vencida e registra Message cancelada;
dispatcher exige pendência/latest trigger/controle/corpo e guard explícito de origem.
T020 usa port de elegibilidade sem busca/modelo e sessão RR da fase prepare do MessageHandler;
fábrica de produção sempre instala guard real. Os controles de terminal/output/binding/
política se somam aos gates010/024,sem novo usuário ou JWT de serviço.
Erro SQL na preparação sem I/O vira TransientEventError;erro após gateway preserva semântica
010 sem novo POST. PolíticaT032 altera também revisão de controle de Agent sob locktenant,
sem novo draft/ponteiro ativo;RR detecta alteração durante espera por lock e recomeça SQL.

T019 monta ReadPilotCatalog pelo port público CatalogRepository e contexto público atual,
sem ator humano. Até64 registros brutos no conjunto resource_types/resources/services;
consultas limitadas a65 por grupo detectam excesso sem leitura ilimitada. Só itens AVAILABLE
da pousada entram na projeção,sem preços/descrições. Excesso/indisponibilidade gera handoff,
não truncamento silencioso;regra determinística dispensa catálogo. Limite é técnico do prompt.
Budget=floor(min(55,handler_timeout−5,lease−5));budget<1 mantém worker utilizável mas impede geração
no prepare (recibo de contingência),sem SDK/embedding. Finish usa até duas tentativas SQL
após DBAPIError,reutilizando resultado em memória e jamais repetindo generate. Factory liga
produtor padrão e registro agents.pilot.message.v1 juntos neste marco,com guardT020 já presente.
Contexto de busca de serviço é distinto do usuário e não exposto em endpoint de busca.

## Refinamento R10 — horário original da inbox e intervenção humana

Antes da ligação padrãoT019,caracterizar inbox materializada após assume/release,mas
recebida antes dessa intervenção. O control_version observado durante materialização
não concede autorização retroativa. AutomationHistoryReader expõe latest_human_control_at
scoped por tenant/conversa e até a versão atual;ReadAutomationContext recusa trigger com
created_at anterior ao recibo humano mais recente. Sem recibo humano,fluxo inicial permanece
válido;reabertura automática continua válida para mensagem recebida depois do fechamento
humano,mesmo que seu evento automático tenha horário de processamento posterior. Não usar
conversation.updated_at,que muda com mensagem ou handoff. Sem migration nem mudança009.

## Refinamento R9 — correlação do manifesto SQL antes do despacho

Gate do marcoT023 reproduziu consulta de fontes bloqueando avanço do full no caso320
vetores. EXPLAIN de diagnóstico mostrou cópias internas de document_publication_jobs e
manifest_chunk em subconsultas que deveriam usar linhas externas. CorretivaT039 primeiro
caracteriza coexistência de tenants/revisões/reindex e ausência de interferência;depois
explicita correlação de publicações/chunks nos EXISTS,sem remover nenhuma prova de
tenant/índice/manifesto/ACK. Validar cap320→200→20,retirada,provas negativas e full.
Sem migration,dependência,setting global de banco ou novo requisito comercial.

Refinamento de custo:mesmo após corrigir correlação,14 provas PG/Chroma passaram em62,84s.
Materializar a prova por par indexing_job/publication_job,restrita aos jobs dos IDs de
candidatos já limitados,antes da junção por chunk. Mantém contagens globais/ordinal/ACK
de todo manifesto e verificação individual;evita reexecutar as provas globais em combinações
de chunks/eventos. Prova adicional:batch inválido de vetor não selecionado bloqueia também
a fonte selecionada,válida isoladamente. Não substituir manifesto completo por amostra.

## Refinamento T031 antes dos consumidores

Prepare captura AgentRequestReader.snapshot no create de AgentTurn quando coleta habilitada,
sem recapturar em replay. Finish usa RecordAgentRequest com snapshot protegido e reader da
agenda,templates de servidor sem answer livre do modelo. Collection confirma apenas registro
de intenção e pede dados ainda não informados;availability comunica observação consultiva
sem garantir reserva. Dispatcher recebe somente AgentRequestReader e reader de agenda:
confere request/link/versão/last_turn/template atuais ou recalcula bool de capacidade e
template antes de gateway. Revisão humana/capacidade mudada cancela saída antiga.
Erro de limite/escopo/revisão antes de escrita vira handoff;prazo esgotado depois de registrar
request/fila causa rollback de toda finalização e posterior conciliação,sem efeito parcial.
Sem fontes factuais,catálogo operacional com ação habilitada pode permitir collect/availability;
reply continua exigindo fonte/regra,conflito/incompletude/índice indisponível mantêm contingência.

Prova RED do primeiro envio operacional identificou mutex externo do dispatcher em outra
conexão:leitor não pode readquirir esse mutex. Snapshot de request e leitura da agenda usam
locks tenant/request/recurso e contexto atual;somente escrita record adquire mutex→tenant.
Prepare/finish já possuem mutex da própria sessão;dispatcher possui mutex externo durante
leitura/envio. Nenhuma flag permissiva/fake de autorização no produto.

T032 antes de consumidores:Agent.invalidate_policy altera somente revision/updated_at sob
expected_revision,sem latest_version/status/active pointer novos. Catálogo publica port
CatalogServiceLookup.get_service_for_tenant(tenant,id,lock=False),implementado em seu próprio
adapter;ManagePilotPolicy pode conferir pousada ativa/serviço AVAILABLE sem varrer todas as
pousadas ou importar models estrangeiros. Port estreito não altera CatalogRepository dos
consumidores existentes. GET vazio revision0;PUT strict/extra forbid,manage_agents,tenant
lock,alvo elegível atual e serviços disponíveis do tenant/audit atômico.

T033 organiza aceites PMV em tests/integration/test_pilot_pmv.py:políticas cadastradas pela
API humana,fluxo de workers real,sem transformar regras da Magia do Verde em defaults
globais. Casos de número não vinculado e publicação manual reusam008/011/012;sem leitura
automática de grupo. PMV014 verifica vínculos de serviço/request,sem antecipar relatório024.
