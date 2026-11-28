# Research — IMP-016

2026-11-15;mesmo agente,inspeção de receive_message,control,outgoing,dispatch,message_handler,
worker/search/retrieval/search_repositories,requests/agenda e composição. Sem chamadas pagas.

## R1 — Acionamento/recuperação

Decision:ReceiveMessage usa AutomationTriggerQueue por port;implementação enfileira evento
agents.pilot.message.v1 ID-only na transação que grava mensagem e marca inbox processada.
Handler reutiliza outbox worker e phases curtas. Identidade UUID5 por trigger,receipt de geração
persistido antes de I/O. retry_safe=True permite retomar SQL/conciliar,mas estado generating
jamais chama modelo outra vez. Antes do deadline aguarda tentativa;após prazo encerra
uncertain e encaminha. Cada escrita confere evento/claim/token/prazo após locks.
Montagem padrão do produtor só é ligada em T019 junto ao registro do handler;T012 fornece
composição injetável verificável. Isso evita enfileirar unknown_handler no rollout incremental.
Rationale:worker já entrega durabilidade/leases;retry do evento não significa retry LLM.
Alternatives considered:BackgroundTasks,LLM na inbox,novo scheduler ou chamada sob SQL;recusados.

## R2 — Contexto/humano

Decision:conversations oferece caso público de snapshot/validação de automação e handoff
com origem servidor. Valida tenant/piloto,canal/pousada/conversa/trigger mais recente,modo aberto
IA e control_version. Histórico público limitado,sem notas;acordos humanos preservados.
Geração fora do mutex;finalização usa mutex conversa→tenant e fences atuais. Mensagem posterior
invalida resultado antigo. Retomada só em mensagem nova após release explícito,sem replay histórico.
Rationale:tomada de controle não espera LLM e cancela o que ainda não foi enviado.
Alternatives considered:reusar ConversationControl com usuário fictício ou ler ORM alheio.

## R3 — Busca de serviço

Decision:novo AuthorizedConversationSearchContext puro,distinto de AuthorizedSearchContext
humano,com conversa/trigger/control_version/prazo. SearchPreparation/port SQL aceitam união;
nenhum token/auth_version/membership fictício. Port ConversationSearchAuthority consulta caso
público de conversations na composição antes de preparar/resolver/revalidar. Reusar kernel
bounded012,SQL/Chroma/filtros/prova de publicação/manifesto/ACK e sources015;busca humana
continua exigindo manage_files/JWT atuais sem afrouxar seus endpoints.
Rationale:worker não tem sessão humana e conteúdo publicado é autorizado pela operação.
Alternatives considered:JWT sintético,membership do owner ou busca direta Chroma;recusados.

## R4 — Despacho/aviso

Decision:AutomaticDispatchAuthority port em conversations valida origem run/fontes/regra/
versão ativa em SQL dentro da fase existente do dispatcher. Resposta normal exige IA;
aviso de handoff tem SourceKind.HANDOFF,pendência ativa,control_version atual e corpo fixo
"Vou verificar com a equipe. A confirmação será feita pelo atendimento humano.";não contém
texto factual do modelo nem promete prazo. Handoff/notificação/aviso e receipt são atômicos.
Check de source_kind/shape ampliado por migration0025;origens human/automatic preservadas.
Rationale:queue em IA seguida de handoff invalidaria o próprio aviso;permitir negociação
em waiting_human relaxaria controle. Falta de guard impede origem live,sem afetar humanos.
Alternatives considered:enviar diretamente do agente,ignorar versão de controle ou aviso livre.

Detalhe da filaT024:aviso exige pendência ativa derivada do turno,latest inbound original,
waiting_human e versão imediatamente posterior ao handoff. Janela livre010 vencida não
reverte a pendência/notificação interna:cria recibo de aviso cancelado na mesma SQL;outbox
comum conclui sem chamada ao gateway. Texto não é argumento do port. Dispatcher repete
pendência/trigger/modo/corpo e exige AutomaticDispatchAuthority explícita para HANDOFF;
sem guard essa origem é recusada. Prova de origem fake será identificada somente nos
testes de fila/despacho;composição real aguardaT020/T019,sem stub de sucesso em produção.

## R5 — Runtime/políticas PMV

Decision:PilotRuntime separado do runtime de simulação,reusando ChatOpenAI/configuração do
servidor/limites e uma chamada textual JSON sem tools. PilotDecision ação reply/collect/
availability/handoff,IDs de fontes,coleta e consulta opcionais estritamente validadas;nenhum
argumento tenant/autoridade aceito. Ações comerciais inexistentes são recusadas. Application
executa somente contratos informativos/coleta previamente habilitados. PMV configurada por
owner/manager com revisão,termos literais limitados/resposta/regra de encaminhamento e
serviços permitidos;match determinístico antes do modelo pode responder/encaminhar por regra.
Rationale:regras do tenant não são hardcode global,tools de fornecedor não comprovadas.
Alternatives considered:grafo/create_agent sem necessidade,bind comercial ou parser livre de tool.
Sem prova semântica automática de toda frase do modelo;políticas/efeitos/citações têm garantias
estruturais. Política modificada invalida despacho antigo;fixture configura PMV em tenant sintético.

## R6 — Solicitação/agenda

Decision:reservations publica RecordAgentRequest/ReadAgentAvailability,autorizados por
contexto de conversa e allowlist da política atual;sem actor humano inventado. Link scoped
conversa→solicitação e última versão aceita impede sobrescrever revisão humana/duplicar
intenção aberta. Reusar RequestProposal/ReservationRequest,audit/notificação in_app e catálogo.
Dados coletados são intenção não confirmada;sem alocação,preço final ou booking.
Consulta reaproveita cálculo/locks da agenda013,retorna observação consultiva e template
fixo,nunca confirmação. IDs de serviço/recurso vêm de catálogo autorizado e são revalidados.
Rationale:request manual existente exige ator real;duplicar entidade ou burlar autorização é incorreto.
Alternatives considered:chamar operação manual pelo owner,novo inventário ou cobrança simulada.

## R7 — Estados/limites/evidência

Decision:tabelas distintas de simulação;run e fontes/uso/solicitação/intenção de envio são
atômicos na finalização. Uso conhecido usa ledger Decimal/dedupe por turn/métrica,ausente null,
sem custo inventado. Deadline efetivo respeita handler externo (default20s,menos5s parafechar)
e configuração015;handler/lease atuais precisam suportar orçamento ou geração é recusada.
Turno inconclusivo visível sem reexecução;falha de notificação/nenhum destinatário registrada.
Rationale:transação não desfaz modelo/envio;outer timeout não pode silenciosamente reiniciar modelo.
Alternatives considered:marcar succeeded ao enfileirar,ocultar ausência de tokens ou aumentar timeout global.

## R8 — Pendências/fases

Decision:D04 e D06 abertas conforme responsável,DP006 sem escolha arbitrária,DP013 usa
in_app existente,DP014 usa release/reopen explícitos. Número novo/PMV011 e publicação manual/
PMV012 já pertencem008/011/012;PMV014 vincula serviço/request,indicadores consolidados024.
Rationale:desenho/fixtures não provam fornecedor,número habilitado ou política comercial.
Alternatives considered:provisionar tenant real,inventar descarte/prazo/retomada;recusados.

## R9 — correlação SQL do manifesto

Evidence:full travou duas vezes em SELECT vector_records.external_vector_id no caso320
vetores. VACUUM ANALYZE da base descartável permite isolado5,20s,mas full volta a travar.
EXPLAIN local com plugin temporário (fora do repositório,timeout15s,somente dados sintéticos)
mostra document_publication_jobs_1 e manifest_chunk_1 como relações internas adicionais.
Inspeção:_has_invalid_manifest_batch_event correlaciona apenas IndexingJobModel;EXISTS
interno enumera modelos fixos e omite alias de chunk recebido como expressão.
Decision:provar interferência de outra publicação/revisão com PG antes da correção e tornar
explícita a correlação das linhas externas,preservando relações próprias e todos os predicados.
Rationale:estatística/plano pode expor combinações multiplicadas;limite de candidatos não
autoriza manifesto parcial nem dependência de publicações alheias. Hipótese de custo será
verificada pelo full após correção;EXPLAIN não é aceite funcional.
Alternatives rejected:relaxar ACK/manifesto,aumentar orçamento,ignorar cap ou usar manutenção
periódica da base teste como prova de solução. Nenhum ajuste global em produção autorizado.

Characterization:duas fontes válidas de reindex same-index passam a retornar zero após
publicação de revisão diferente de outro tenant (RED). Correlação explícita corrige positivo
e copied-index,mas rodada de14 provas ainda62,84s. Refinar implementação com CTE MATERIALIZED
do par job/publicação e filtro pelos jobs dos candidatos (máximo200),sem repetir checagens
globais por chunk. Acrescentar negativo de batch inválido fora da seleção para preservar
manifesto completo;cap real e full são a evidência de custo e regressão.

## R10 — Inbox atrasada após intervenção humana

O produtor observa control_version durante materialização. Uma mensagem recebida antes de
assume/release pode estar na inbox e ganhar a versão nova quando processada depois. O
controle original do gatilho sozinho não cobre essa janela. Usar o último evento humano
(actor_membership_id presente),scoped tenant/conversa e versão<=atual,como limite temporal
para o horário recebido original. Eventos automáticos de started/reopened não são esse
limite:ocorrem ao processar a inbox e não podem bloquear toda mensagem inicial/reaberta.
Preservar materialização/reabertura009;somente elegibilidade automática016 é cercada.
