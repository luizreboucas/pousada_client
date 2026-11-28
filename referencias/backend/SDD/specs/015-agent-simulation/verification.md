# Verification — IMP-015

## Especificação — 2026-11-14

IMP014 fechado e remoto confirmado em911b51f:1.342 testes,48 tarefas e convergência limpa.
Aplicadas pousada-implementation/speckit-specify, template ativo consumido via resolução
do Spec Kit e feature selecionada em.specify/feature.json, ignorado. Branch permanece main.
Fontes funcionais/técnicas e dependências010/012 conferidas;18 FR,15 AC,8 SC e checklist
16/16 PASS. Sem extensions.yml/hooks. Nenhum código/teste novo de015 nesta etapa.
Responsável confirmou ausência de provedor definido; D04 permanece aberta, sem nome de
modelo ou capacidades fictícias. Simulações usam configuração explícita/fake nos testes.
Próximo:plano técnico, contratos, modelo e quickstart antes de tasks/implementação.

## Plano técnico — 2026-11-14

Spec publicada/remoto confirmado emdc6369a. Aplicada speckit-plan, setup-plan resolveu
contexto/template015; sem extensions.yml/hooks. Desenho revisto por um agente:research R1–R6,
modelo0024/quatro tabelas, contratos HTTP/runtime e quickstart previstos. Gate dos seis
princípios PASS antes/depois; sem exceção. Código/SDKs locais e lock consultados; nenhuma
dependência nova, SQL/teste015 ou provedor externo executado nesta etapa.

Decisões:perfil explícito sem padrão, simulação em três fases fora de SQL no I/O, chave
sem retry cobrado, fontes revalidadas em knowledge por contrato público e simulação sem
fila de mensagens/negócio. Próximo:speckit-tasks/analyze antes da implementação.

## Tarefas e análise — 2026-11-14

Plano publicado e remoto confirmado em6f34926. Aplicada speckit-tasks com setup-tasks/template
ativo e prerequisites015.30 tarefas sequenciais com caminhos,sem delegação/paralelismo:
setup1,fundação7,US1 quatro,US2 dez,US3 três,gate cinco. MVP independente:US1.

Speckit-analyze somente leitura conferiu spec/plano/tasks/constitution:18 FR e8 SC com
cobertura100%,30 tarefas mapeadas,15 AC contemplados,zero ambiguidade/duplicação/finding
constitucional. FR001:T009–012/018/021; FR002–005:T002–012/023–025; FR006–009:T004/015–021;
FR010–012:T013–014/018/020; FR013–016:T004/017/019/021–022; FR017–018:T005/014/018/026–030.
Nenhum hook em extensions.yml. Próximo:speckit-implement,T001 e testes/domínio/ports.
Sem código015/testes015 executados neste marco; baseline completo continua1342 de014.

## T001–T005 — domínio e ports — 2026-11-14

Tasks publicadas e remoto confirmado eme446354. Aplicada speckit-implement:prerequisites
015/checklist16/16/ignores conferidos,sem hooks. Baseline1342 pertence ao fechamento014.
Testes primeiro reproduziram ausência do módulo. Agent/AgentVersion/AgentConfiguration e
AgentRun/SimulationInput/HistoryMessage/ModelResult implementados sem SDK/ORM/HTTP:factories
explícitas,UTC,versões/configuração imutáveis,ativar distinto de editar,hash/identidade do run,
uncertain projetado sem retry,limites estritos e conteúdo livre oculto de repr. Ports de
persistência/runtime/knowledge congelados antes dos consumidores.

Testes unitários/arquitetura:27 PASS; Ruff/formato focal PASS e mypy global601 arquivos PASS.
Sem banco/schema/rotas/runtime015 ainda; nenhuma jornada inteira declarada pronta.
Próximo:T006–T008,provasPG/migration0024,models/mappers/repositório e lifecycle.

## T006–T008 — persistência e migration0024 — 2026-11-14

Domínio publicado/remoto confirmado eme6a3cdd. Provas primeiro reproduziram repositório
ausente. Migration0024 congela DDL explícito das quatro tabelas, constraints/FKs de escopo,
pointer ativo RESTRICT, trigger que impede UPDATE de versões e guarda de downgrade antes
de DDL com dados existentes. Mappers restauram agregados por reconstitute; repositório
protege identidade/recibo terminal e mantém fontes efetivamente citadas separadas. Modelo
LLM pode registrar identidade não secreta em resultado, sem credential/endpoint no banco.

Registry Alembic e fixtures conhecem os models; limpeza pausa agente antes de limpar pointer
para satisfazer CHECK e cicloFK. Teste global de migrations inclui as quatro tabelas novas;
head esperado atualizado também na prova de downgrade de014. Essas adaptações mantêm as
asserções de integridade/contagem em vez de ignorá-las. Lifecycle registra as três raízes.

POUSADA_TEST_DATABASE_URL dedicada + pytest -q tests/unit/test_agents.py
tests/integration/test_agents.py tests/integration/test_metadata.py
tests/integration/test_migrations.py tests/integration/test_manual_reservation_persistence.py
tests/architecture -x:52 PASS,zero skips (9,59s). Inclui SQL inválido,versão estrangeira
existente,pointer inexistente,imutabilidade,run roundtrip,metadata em processo fresco e
upgrade/downgrade sem destruir dados14. Ruff/formato globais646 e mypy605 PASS.
Próximo:T009–T012,configuração/versões HTTP e permissões; simulação/ativação ainda não expostas.

## US1/T009–T012 — configuração HTTP — 2026-11-14

Schema publicado/remoto confirmado emcd0f59f. ManageAgentConfiguration/AgentAccess e
DTOs/routers/factories implementados; manage_agents concedida somente a owner/manager.
TenantContext e claims atuais são revalidados após tenant lock; PUT cria paused ou nova
versão sem mover ativo,GETs scoped e paginados não escrevem. Audit contém somente IDs/
versões/ator; nenhuma URL/credential de modelo aceita pelo DTO. Erros nativos seguem
request_id e códigos existentes; respostas privadas/no-store.

PG/HTTP/arquitetura/domínio:40 PASS,zero skips (7,99s). Provas incluem versão antiga
idêntica,paginação,duas empresas existentes,401/403/404,campos extra422 e concorrência
real com duas requisições bloqueadas no tenant observadas via pg_stat_activity:uma edição
200 e outra409,apenas duas versões. Ruff/formato globais652 e mypy611 PASS.
Simulação e endpoints de ativação/pausa ainda não expostos; US1 não conclui015.
Próximo:T013–T022,runtime sem tools,fontes públicas/revalidação e fases da simulação.

## T013–T014 — runtime limitado sem ferramentas — 2026-11-14

US1 publicada/remoto confirmado em4036c9e. Testes primeiro reproduziram adapter ausente.
OpenAICompatibleRuntime usa ChatOpenAI real do lock,uma chamada,max_retries=0,timeout,
contexto/saída limitados e transporte assíncrono encerrado por chamada. System obrigatório
identifica IA e limita autoridade; preferências/documentos/contexto são dados JSON na
mensagem de usuário. Nenhuma ferramenta vinculada ou writer de negócio disponível.

Perfil/model/provider/base_url HTTPS/key explícitos,sem padrão; perfil ausente/incompatível
não chama modelo. Settings/env example oferecem somente campos opcionais,com vazio unset.
SDK atual usa max_completion_tokens (alias conferido em model_fields); não se presume
suporte nativo de JSON schema/tools pelo endpoint. Saída textual é validada; IDs não fornecidos,
tool_calls,JSON inválido e limites resultam em código estático,sem resposta factual.
Uso ausente permanece null; informações do provedor não entram em log/erro. Não há prova
semântica automática de toda frase; isolamento e efeitos proibidos são estruturais.

pytest -q tests/unit/test_agent_runtime.py tests/unit/test_agents.py tests/unit/test_settings.py:
53 PASS. Inclui ChatOpenAI verdadeiro com HTTP MockTransport,uma requisição compatível e
uso12/5; nenhuma rede/provedor real. Timeout não repete chamada. Ruff/formato654 e mypy613
PASS. Próximo:T015–T016,revalidação pública de fontes/índice012; depois fases HTTP da simulação.

## T015–T016 — elegibilidade pública das fontes — 2026-11-14

Runtime publicado/remoto confirmado em453cbd1. Testes primeiro reproduziram caso de uso
knowledge ausente. CheckPublishedSources reusa PrepareKnowledgeSearch para contexto/índice
ativo e um port específico de elegibilidade. Adapter do próprio knowledge reutiliza a
projeção SQL012 de publicação/manifesto/ACK/perfil/índice e compara texto/identidade/locator
e escopo; nenhum embedding/Chroma/LLM adicional nessa revalidação. Não houve ORM cruzado.

Provas usam PG e Chroma HTTP reais; manifesto READY inicial é fixture sintética,publicação
com claims/handler/SQL/Chroma e busca são reais. Fonte arquivada,vencida,renomeada,perfil
desabilitado,índice retiring ou metadata_hash inválido deixam de ser elegíveis; outra pousada
existente,texto adulterado e auth_version revogada também falham. Não foi burlado trigger
de conteúdo imutável:expiração é testada avançando relógio da fixture.

A suíte de arquitetura encontrou Protocol auxiliar de SDK fora de domain/ports no adapter
anterior; removido em favor de BaseChatModel do SDK,sem levar tipos SDK ao domínio.
Regressores de search012 + fontes/runtime/arquitetura:47 PASS. Após acrescentar escopo/token,
focal fonte/runtime/arquitetura:27 PASS; runtime isolado repetido11 PASS após ajuste de fake.
Zero skips. Ruff/formato658 e mypy617 PASS. Próximo:T017–T022,fases/HTTP da simulação,
replay/retirada/revogação/consumo atômico e ausência estrutural de efeitos de negócio.

## US2/T017–T022 — simulação HTTP recuperável — 2026-11-15

Retomada no checkpoint5e6dd14 confirmado no remoto,sem agentes adicionais. A implementação
local iniciada no dia anterior foi concluída e verificada:preparação com chave/hash e run
running em SQL curto; busca/LLM fora de transação; finalização em snapshot REPEATABLE READ
com identidade/piloto/permissão/pousada/fontes atuais. Bridge só usa os ports SQL dentro
das fases; nenhum writer de canal/reserva/cobrança é construído. Perfil ausente é falha
explícita,sem modelo padrão. Replay200/202 e GET nunca repetem LLM; payload incompatível409.

Resultado/fontes usadas/consumo Decimal são atômicos e deduplicados. Tokens ausentes
permanecem null e custo desconhecido; limite de contagem compatível com Numeric20,8 do
ledger existente,sem truncar/estimar uso. Revogação durante geração impede exposição e
conserva recibo failed/context_unavailable sem resposta; fonte alterada gera handoff com
consumo conhecido. Retirada posterior oculta answer/excerpts no GET sem reescrever recibo.
Lista contém apenas resumos sem resposta. Deadline vencido projeta uncertain e não reexecuta.

ProvasPG/Chroma/HTTP reais com runtime fake tipado:22 PASS. Incluem publicação/busca reais
(manifestoREADY inicial sintético),fonte ausente/conflitante,incomplete por probe explícito,
SDK real/interface com transporte fake,tool_calls/JSON inválido/timeout/contexto excedido,
retirada/revogação durante geração,duas requisições da mesma chave bloqueadas por barreira,
resultado tardio,rollback após inserir fontes e dois eventos de uso. Rollback deixa run
running→uncertain,zero fontes/uso,sem outra chamada. Perfis ausentes,outra pousada existente,
tenant estrangeiro,campos de autoridade/history system inválidos são recusados.

Contagens antes/depois provam zero mensagens,contatos,notificações,solicitações,reservas e
ocupações novas pela simulação. Texto de exceção/segredo não aparece em resposta/log.
Gate focal:pytest tests/unit/test_agents.py tests/unit/test_agent_runtime.py
tests/integration/test_agents.py tests/integration/test_agent_simulation.py tests/architecture:
74 PASS,zero skips (35,90s); Ruff/formato659 e mypy618 PASS. Nenhum provedor real chamado.
Próximo:T023–T025,ativação/pausa explícitas; depois gate completo e convergência015.

## US3/T023–T025 — ativar e pausar — 2026-11-15

US2 publicada/remoto confirmado em40e860f. Prova inicial reproduziu404 em activate antes
da implementação. Activate/Pause exigem manage_agents atual,tenant lock,expected_revision
estrita e versão realmente existente no mesmo agente/tenant. Mudança salva estado e audit
com ator/antes/depois juntos; repetir pausa já efetiva com revisão atual é no-op sem nova
auditoria. Pausa preserva pointer histórico,edição cria versão sem trocar ativo e simulação
continua permitida enquanto pausado,sem reativar atendimento.

pytest tests/integration/test_agents.py tests/integration/test_agent_simulation.py:38 PASS,
zero skips (35,38s); Ruff/formato659 e mypy618 PASS. Provas incluem versão estrangeira
existente,revisão obsoleta,booleano rejeitado,papéis,autoria e duas ativações/uma pausa no
audit,zero mensagens; três simulações antes/depois de editar/pausar preservam pointer e
revision do agente. Ativar configuração não comprova fornecedor ou atendimento público016.
Próximo:T026–T030,quickstart/regressão completa,fontes finais e speckit-converge.

## Gate inicial e convergência F1 — 2026-11-15

US3 publicada/remoto confirmado em2f24e4e. Quickstart focal executado:81 PASS,zero skips
(40,97s),incluindo migrações/metadata/arquitetura. Ruff/formato659 e mypy618 PASS.
Regressão completa:1410 PASS,zero skips,26 avisos existentes (228,83s),com PG/Chroma reais,
modelo/embeddings fake e nenhum fornecedor pago. Comando:uv run --no-sync pytest -q -x.

Primeira campanha interrompida após172 testes/um erro de infraestrutura:servidor Chroma
atingiu1002 descritores sob nofile1024 e não conseguiu abrir banco SQLite interno,sem OOM
ou falta de disco. Instância descartável58000 recriada com nofile16384,sem tocar dados dev;
README/helper de setup e rascunho de instalação da nuvem atualizados. Dois testes de disputa
passaram antes da campanha completa acima. Rascunho salvo ainda exige publicação das
configurações do ambiente para reutilização futura; ambiente atual já está corrigido.

speckit-converge:18 FR,15 AC,8 SC,6 decisões R1–R6,6 princípios e30 tarefas conferidos.
F1 partial/HIGH em FR012/015,US2/AC4:generate inicia timeout completo após prepare e pode
chamar modelo após busca consumir deadline persistido. Somente T031 acrescentada à Phase7;
nenhuma alteração de spec/plan/código pelo converge. Não há hooks de extensão.
Próximo:implementar T031 com prova RED/GREEN,prazo restante e zero chamada após expiração;
repetir gate relevante e convergência antes de encerrar015/iniciar016.

Responsável informou que política de retenção/exportação/anonimização/exclusão/suporte
não está definida. D06/DP015 permanecem abertas para017,sem regra destrutiva inventada.

## T031 — orçamento desde a preparação — 2026-11-15

Gate/convergência publicados e remoto confirmado em348fb21. Prova RED reproduziu uma
chamada do modelo após deadline já vencido. Generate agora recusa prazo esgotado antes da
busca,limita asyncio.timeout ao menor orçamento restante/configurado e confere deadline
após recuperar fontes,antes do LLM. Finalização continua descartando resultado tardio de
chamada já iniciada e preservando uso conhecido,sem repetir efeito.

Duas provas HTTP/PG/Chroma cobrem atraso entre preparo/geração e busca real que consome
prazo. Ambas não chamam modelo,retornam runtime_timeout com uso desconhecido e replay do
mesmo run. Focal simulação/runtime/domínio/arquitetura:64 PASS,zero skips (36,68s).
Ruff/formato659 e mypy618 PASS. Próximo:regressão completa justificada pela mudança de
limite de geração,repetir converge e encerrar015 antes de016.

## Fechamento T026–T030 — 2026-11-15

CorretivaT031 publicada/remoto confirmado emda41baf. Regressão final executada com o mesmo
comando/env dedicados do quickstart:1412 PASS,zero skips,26 avisos existentes (267,10s).
Inclui012/014,fixtures/migrations/metadata,domínio/HTTP/SDK fake e arquitetura. Ruff e formato
659 arquivos,mypy618 PASS. Helper de setup da nuvem reexecutado com sucesso:uv frozen,
PG/Chroma prontos,Alembic0023→0024 no banco dev e check sem operações novas;sem imprimir
credenciais. Testes permanecem exclusivos no banco pousada_test/Chroma58000.

Segunda execução de speckit-converge:zero findings,18 FR/15 AC/8 SC,6 decisõesR1–R6,
6 princípios e31 tarefas conferidos. tasks.md byte-idêntico durante converge:
SHA256185b88596d3a1642bb50cf5dcec32c709cbad1dcbf0e3817c4861c4597b2199f antes/depois.
Sem hooks. Marcação de fechamento/documentação realizada depois,pela implementação.

US1,US2,US3 e31/31 tarefas concluídas. Docs oficiais/contratos/README/roadmap/checkpoint
sincronizados. Este marco publica fechamento normal em main;confirmar SHA remoto antes
de selecionar016. D04/provedor real,D06/DP015,frontend,credenciais de canal e deploy seguem
pendentes. Nenhuma chamada paga ou mensagem externa;simulação não comprova atendimento live.
Próximo:IMP016 via specify→plan→tasks→analyze→implement→converge,um agente sequencial.
