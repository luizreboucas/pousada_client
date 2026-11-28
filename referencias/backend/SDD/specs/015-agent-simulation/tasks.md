# Tasks: Agente configurável e simulação — IMP-015

**Input**: spec/plan/research/data-model/contracts/quickstart revisados.
**Raiz**: `/workspace/agente_pousada`, pai de SDD/; caminhos relativos ao backend.
**Fluxo**: um agente; comandos/testes sequenciais; sem delegação ou marcadores de paralelismo.
**Publicação**: cada marco coerente verificado exige checkpoint/commit/push main e SHA remoto.

## Phase 1: Setup

- [x] T001 Conferir checklist16/16, contexto015, fontes/dep010/012/014, ignorados e serviços dedicados; registrar baseline1342 e limites em SDD/specs/015-agent-simulation/verification.md.

## Phase 2: Fundação

- [x] T002 Escrever provas de config/versões/factories/imutabilidade/transições em tests/unit/test_agents.py, incluindo limites e inteiros estritos.
- [x] T003 Implementar Agent/AgentVersion/Configuration em src/pousada/modules/agents/domain/agent.py e erros em domain/errors.py:revision/latest_version>=1, paused/active, nome1..80,apresentação1..1000,idioma1..40,tom1..160,instruções<=8000,coleções<=16×200,perfil opcional1..80,timeout5..60,contexto2000..32000,tokens64..2048,config<=16000 e UTC sem efeitos ao restaurar.
- [x] T004 Escrever provas e implementar AgentRun/SimulationInput/RunSource e resultado puro em src/pousada/modules/agents/domain/runs.py e tests/unit/test_agents.py:running/completed/handoff/failed,deadline futuro,hash/chave imutáveis,pergunta<=4000,history<=10×2000,resposta<=8000,tokens opcionais>=0,uncertain projetado sem retry; textos ocultos de repr.
- [x] T005 Congelar ports AgentRepository/AgentRuntime/AgentKnowledge com tipos puros em src/pousada/modules/agents/domain/ports/agents.py, runtime.py e knowledge.py; revisar antes de consumidores.
- [x] T006 Escrever provas PG de constraints,escopo,UPDATE imutável,upgrade/downgrade e ciclo active pointer em tests/integration/test_agents.py e tests/integration/test_migrations.py.
- [x] T007 Implementar migration0024_agent_simulation, models/mappers/AgentRepository em migrations/versions/0024_agent_simulation.py e src/pousada/modules/agents/infrastructure/persistence/{models,mappers,agents}.py:quatro tabelas,UQs/FKs scoped/CHECKs/trigger,sem cascata;downgrade recusa dados antes de DDL.
- [x] T008 Registrar models/ciclo em migrations/env.py, tests/conftest.py, tests/integration/conftest.py e limpeza de migrations; registrar raízes em tests/architecture/test_lifecycle.py e verificar metadata/migração/fundação.

## Phase 3: US1 Configurar versões (P1)

**Objetivo**: um assistente por tenant, edição versionada sem alterar ativo.
**Prova independente**: HTTP/JWT real cria/edita/lê histórico e recusa stale/escopo/papel.

- [x] T009 [US1] Escrever provas HTTP/JWT/duas empresas/papéis/stale/concorrência em tests/integration/test_agents.py.
- [x] T010 [US1] Implementar ManageAgentConfiguration com TenantContext/identidade atual,tenant lock,audit e manage_agents owner/manager em src/pousada/modules/agents/application/use_cases/configuration.py, application/errors.py e src/pousada/modules/tenancy/domain/permissions.py.
- [x] T011 [US1] Implementar DTOs frozen/extra=forbid e rotas CRUD/lista paginada20/max50/Cache-Control em src/pousada/modules/agents/presentation/dto/agents.py e presentation/router.py, composto em src/pousada/composition/agents.py e registrado em src/pousada/main.py; não expor endpoint/credential por tenant.
- [x] T012 [US1] Verificar configuração/versões/imutabilidade/isolamento com PG real e arquitetura, lint/tipos; registrar aceiteUS1 em SDD/specs/015-agent-simulation/verification.md.

## Phase 4: US2 Simulação fundamentada sem efeitos (P1)

**Objetivo**: resposta/fontes/consumo e handoff seguro, sem ferramentas comerciais.
**Prova independente**: simulação pausada com busca real/modelo fake, replay,retirada/revogação.

- [x] T013 [US2] Escrever testes de runtime para JSON/texto/source IDs/tool_calls/limites/timeout e uso ausente em tests/unit/test_agent_runtime.py.
- [x] T014 [US2] Implementar adapter ChatOpenAI sem tools/max_retries=0 com perfil explícito em src/pousada/modules/agents/infrastructure/runtime_openai.py e settings globais em src/pousada/shared/infrastructure/settings.py; manter credencial SecretStr e sem defaults ocultos.
- [x] T015 [US2] Definir port público PublishedSourceEligibility em src/pousada/modules/knowledge/domain/ports/source_eligibility.py e caso de uso em application/use_cases/source_eligibility.py; implementar adapter knowledge em infrastructure/persistence/source_eligibility.py reutilizando prova SQL012 sem embedding extra nem ORM cross-module.
- [x] T016 [US2] Escrever testes PG/Chroma de fonte retirada/trocada/índice sem prova/escopo em tests/integration/test_agent_simulation.py antes de liberar revalidação ao runtime.
- [x] T017 [US2] Implementar preparação/replay/hash e finalização da simulação em src/pousada/modules/agents/application/use_cases/simulation.py:mesmo run/chave sem nova geração,uma chamada,status/usage/sources atômicos e estado incerto sem retry.
- [x] T018 [US2] Compor fases SQL curtas,autenticação/claims/contexto/versão/pousada e revalidação final por snapshot em src/pousada/composition/agents.py; busca/LLM fora da transação,sem injetar fila/reservas/cobranças.
- [x] T019 [US2] Expor POST/GET/list simulations via src/pousada/modules/agents/presentation/dto/agents.py e presentation/router.py com replay200/202,chave incompatível409,fontes atuais/retiradas sem texto antigo e consumo desconhecido null.
- [x] T020 [US2] Provar fluxo HTTP/PG/Chroma/modelo fake em tests/integration/test_agent_simulation.py:fonte usada,ausente/conflict/incomplete,modelo não configurado/invalid/tool_calls/timeout,contexto excedido,identidade IA e sem efeitos de negócio.
- [x] T021 [US2] Provar concorrência de chave/retirada/revogação durante geração,rollback final e simulação interrompida/uncertain em tests/integration/test_agent_simulation.py;modelo no máximo uma chamada e consultas sem LLM.
- [x] T022 [US2] Provar dados livres/segredos ausentes de logs/eventos e contagem de uso exata/ausente em tests/unit/test_agent_runtime.py e tests/integration/test_agent_simulation.py; registrar aceiteUS2 em SDD/specs/015-agent-simulation/verification.md.

## Phase 5: US3 Ativar/pausar (P1)

**Objetivo**: estado/versão ativa explícitos sem disparo público.
**Prova independente**: ativar→editar/testar preservando ativo→pausar; FK scoped/stale.

- [x] T023 [US3] Escrever provas de ativação/pausa/stale/ponteiro de outro agente/tenant e zero mensagem em tests/integration/test_agents.py.
- [x] T024 [US3] Implementar ativação/pausa auditadas e rotas em src/pousada/modules/agents/application/use_cases/configuration.py e presentation/router.py, com expected_revision e versão scoped.
- [x] T025 [US3] Verificar edição/teste sem mover ativo,pausa sem perder histórico e simulação pausada em tests/integration/test_agents.py e test_agent_simulation.py; registrar aceiteUS3 em SDD/specs/015-agent-simulation/verification.md.

## Phase 6: Verificação e fechamento

- [x] T026 Executar constraints/migração/metadata/arquitetura e focais de015/012/014, Ruff/formato/mypy; corrigir e registrar comandos/resultados reais em SDD/specs/015-agent-simulation/verification.md.
- [x] T027 Executar quickstart e regressão completa PG/Chroma, sem skips nem fornecedor real; atualizar SDD/specs/015-agent-simulation/quickstart.md e verification.md com contagens e limitações reais.
- [x] T028 Sincronizar contrato final/documentação/progresso em docs/DESIGN.md, schemas.md, DECISIONS.md, roadmap.md, IMPLEMENTATION_LOOP.md e README.md, preservando D04/DP015/futuros.
- [x] T029 Executar speckit-converge, acrescentar/corrigir lacunas e repetir até convergir em SDD/specs/015-agent-simulation/tasks.md; não marcar pacote pronto com corretivas abertas.
- [x] T030 Publicar fechamento e evidências em main,confirmar SHA remoto e selecionar próximo módulo elegível em docs/IMPLEMENTATION_LOOP.md; manter limites externos/credenciais/frontend.

## Dependencies & Execution Order

Setup→domínio/ports→schema/SQL→US1→US2→US3→gate/convergência. US2 usa a configuraçãoUS1;
US3 só publica depois de simulação disponível. Internamente, métodos de domínio de estado
podem existir na fundação, sem liberar endpoints incompletos. Testes antes de consumidores.
Não há execução simultânea de comandos/testes nem subagentes; disputas do produto são
concorrência interna deliberada dos testes, com barreiras observáveis. Sem novos marcadores
ou exemplos de paralelismo. MVP verificável:US1; pacote015 só encerra com três jornadas.

## Coverage

FR001:T009–012/018/021; FR002–005:T002–012/023–025; FR006–009:T004/015–021;
FR010–012:T013–014/018/020; FR013–016:T004/017/019/021–022; FR017–018:T005/014/018/026–030.
SC001/007:US1/US3; SC002/005:knowledge/US2; SC003/004/006/008:T013–022. Toda tarefa tem
caminho e prova correspondente.30 tarefas, sem oportunidade de delegação autorizada.

## Phase 7: Convergence

- [x] T031 Respeitar deadline persistido na geração em src/pousada/modules/agents/application/use_cases/simulation.py:usar somente orçamento restante desde prepare e impedir LLM após busca que esgotou prazo; provar busca lenta/prazo já vencido sem chamada nem uso em tests/integration/test_agent_simulation.py, conforme FR-012/FR-015 e US2/AC4 (partial,HIGH,F1).
