# Contratos de integração — IMP-016

Somente composição conecta adapters;aplicação importa tipos/ports/casos públicos.

## Conversations

AutomationTriggerQueue.ensure_for_message(Message,observed_control_version):outbox ID-only
e versão de controle observada no recebimento,idempotente,mesma SQL da
inbox. Recepção não faz LLM/busca. AutomationContext puro contém tenant,property opcional,
conversation,channel/connection,contact,trigger/trigger_received_at UTC,latest_inbound_sequence,control_version e
histórico público bounded;nenhuma nota interna. Mensagem de atendente tem human_authored
explícito;envio sending/uncertain não expõe texto e marca histórico incompleto. Caso público ReadAutomationContext(ConversationAutomation) valida
escopo/estado/canal/piloto e oferece snapshot/current(context) sem identidade humana.
Port de leitura ConversationAutomation é distinto de AutomaticHandoff,sem stub de mutação
no leitor. AutomaticHandoff cria/atualiza pendência e notifica membros válidos com notify_handoff_members;
retorna handoff_id/control_version/notification_status. Aviso template fixo vai por fila com
SourceKind.HANDOFF,uma identidade turn,conversa aberta waiting_human e pendência vigente.
AutomaticDispatchAuthority.allowed(message,dispatch,conversation)→bool é port puro;produção
compõe caso público agents de autorização do run/fontes. Guard ausente recusa handoff/live;
contratos sintéticos anteriores de automatic preservam seus testes sem validar integração live.
O código de produção sempre monta guard. MessageHandler mantém mutex pelo envio,sem SQL em I/O.

## Knowledge

ConversationSearchAuthority.current(scope)→bool é Protocol do domínio knowledge,montado
com caso público de conversations. ConversationSearchScope identifica conversa/trigger/
control_version/pousada/deadline,sem JWT. AuthorizedConversationSearchContext é diferente
do contexto humano;SearchPreparation.actor e SearchQueryRepository.prepare aceitam união.
PrepareConversationSearch/ResolveConversationSearch revalidam autoridade antes/depois de I/O,
índice/perfil atuais e kernel de candidatos012. CheckConversationSources usa mesma preparação
e PublishedSourceEligibility015,sem embedding/Chroma na revalidação final/dispatcher.
HTTP humano não aceita esse contexto e conserva todas as verificações JWT/manage_files.

## Reservations

AgentRequestAccess valida contexto servidor,piloto/pousada/conversa,serviço/recurso disponíveis
no catálogo e ação habilitada. RecordAgentRequest recebe turn_id,contexto,coleta validada,
snapshot de request/link e escopo atual;não aceita ator inventado nem operação de booking.
Retorna request_id/version/created ou conflito seguro;grava link/request/audit/notificação
juntos na SQL do finalizador. Consulta existente por snapshot permite preservar revisão humana.
ReadAgentAvailability recebe contexto,resource_id/período/quantidade tipados e usa o mesmo
catálogo,locks/cálculo013;retorna observação consultiva sem mutação de capacidade.

Refinamento antesT028–031:may_collect(context,service_id,turn_id=None) consulta contexto/
política atuais;turn_id presente exige turno generating dessa conversa/contexto,binding/
política atuais,prazo válido e claim original ainda vigente. Snapshot não inventa turno.
Record usa mutex→tenant→autoridade→link→request;replay do mesmo turn retorna versão original
sem escrita. Snapshot difere ou request não OPEN/versão humana divergente:conflito seguro.
Coleta mescla scalars não nulos e pares não vazios com dados anteriores;serviço/tipo conhecido
diferente não substitui interesse no mesmo link. missing_fields é observação atual do modelo,
sem criar regra global de completude;request continua OPEN/attention_required e não confirma.
Audit só IDs/revisões,ator nulo;notificação in_app usa seleção/dedupe do fluxo manual014.

## Agents/worker

PilotTurnRepository oferece get_by_trigger/get/save,policy,source receipts e páginas scoped.
AgentPilotPolicyRepository e PilotRuntime são ports de domínio. PilotTurnHandler implementa
EventHandler e valida payload/evento/claim;prepare SQL fenced→generate fora SQL→finish SQL
fenced. Event retry_safe=True retoma SQL/concilição;nunca chama modelo quando marker já existe.
Status generating antes do deadline é adiado,após deadline vira uncertain/handoff. Exceção
não imprime payload/modelo. Uso/efeitos e turn concluem juntos;ACK perdido retorna receipt.
Desativar piloto,pousada,canais,agente ou alterar controle/regras/versão/trigger bloqueia efeito.
Conciliação pode criar pendência humana sem negociar;sem autorização não envia aviso.


## Vinculação do gatilho antes do executor

O payload v1 inclui control_version inteiro positivo capturado na materialização. Executor
não pode reinterpretar o mesmo message_id sob uma versão posterior após assume/release ou
reabertura. Contexto expõe trigger_received_at do registro original;preparação rejeita
mensagem anterior ao updated_at da configuração ativa. Comparação é conservadora também
para edição de rascunho,sem mudar pointer ativo. Snapshot legado sem horário é consultável,
mas não concede geração. Ativação/retomada não geram backfill nem novo evento histórico.

AutomaticHandoffNoticeQueue.enqueue_notice recebe contexto original,turn_id,handoff_id e
control_version do receipt humano;retorna Message na mesma SQL,sem aceitar texto do modelo.
ImplementaçãoT024 deve impor template fixo e waiting_human/pêndencia atuais. O executor
consome esse port explicitamente;montagem de produção aguarda implementação realT023–T024.

AutomaticHandoff usa mutex→tenant→conversa e exige snapshot original atual antes de criar
pendência. Handoff/event/audit têm identidade derivada do turno e ator nulo. Replay da mesma
pendência esperando humano não muda controle nem cria notificações;receipt informa zero
novas notificações (o turno preserva o primeiro resultado na mesma SQL). Sem target explícito,
notify_handoff_members seleciona responsáveis elegíveis atuais;target explícito inválido/
revogado mantém pendência sem assignee/notificação,sem redirecionar para outros membros.
notify_handoff_members devolve a contagem realmente inserida;demais consumidores podem ignorá-la.

AvisoT024 compara latest inbound por ID (não apenas timestamp),pendência derivada do turno
e controle original+1. Port de fila retorna Message cancelada se a janela livre010 já
venceu,conservando pendência/notificação;não tenta I/O nem promete entrega. Dispatcher
também exige texto fixo,origem HANDOFF,pendência/trigger atuais e guard de origem injetado.

T020 separa PilotSourceEligibility (somente eligible) de PilotKnowledge (eligible+search),
para dispatcher não receber capacidade de embedding/modelo. Factory liga elegibilidade ao
mesmo AsyncSession do prepare;MessageHandler abre REPEATABLE READ antes de qualquer consulta,
fecha SQL antes de I/O e mantém mutex010. Guard confirma turno terminal/output/body/trigger,
binding ativo e política atual;resposta factual exige fontes atuais,regra exige correspondência
determinística. HANDOFF conserva gatesT024 e vínculo ao receipt. AUTOMATIC sem guard também
é recusado;testes legados010 podem atestar origem sintética explicitamente,só em fixtures.
Erro SQL antes do primeiro I/O é retry seguro da preparação;após invocar gateway mantém
semântica de efeito possível010. T032 deve invalidar revisão de controle do Agent na mesma
SQL de alteração da política,sem mover active_version/latest_version,para que RR aguardando
o lock não autorize controle anterior. Confirmar concorrência na prova pública de T032.

ReadPilotCatalog implementa PilotCatalogReader com CatalogRepository/ConversationAutomation
públicos:property obrigatória,contexto atual,apenas AVAILABLE,até64 registros brutos por escopo.
Excesso/indisponibilidade lança AgentCatalogUnavailable e prepare devolve contingência antes
de marker/modelo;regra literal não precisa de catálogo. Handler passa allow_generation=False
quando timeout−5 não comporta1s;nenhum runtime é chamado nesse caminho. SQL final repete no
máximo duas tentativas de DBAPIError,sempre com mesmo GeneratedPilotTurn,sem nova geração.

T031:AgentRequestReader oferece somente snapshot;AgentRequestRecorder estende leitura com
record. Dispatcher recebe contrato de leitura,sem operação de escrita. Prepare fixa snapshot
no turno;finish nunca atualiza esse recibo imutável. Após collect,template usa proposta
efetivamente persistida (snapshot novo só em memória),preserva versão/id em TurnEffects.
Despacho confere current_version/expected_version/last_turn/id/template,sem novo record.
Availability refaz leitura da agenda e compara template consultivo;capacidade mudada antes
do envio invalida mensagem antiga. Fences e ausência de efeitos comerciais preservados.

LeiturasT031 de snapshot/agenda não readquirem mutex da conversa:na preparação/finalização
ele já pertence à sessão,ou ao dispatcher em conexão externa. Leituras mantêm locks de
tenant/request/recurso e autoridade atual;record continua mutex→tenant antes de escrita.
