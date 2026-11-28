# US60 — conteúdo de respostas automáticas entregues/lidas (R107)

Spec111c620/BASE263;540FR/452AC/322SC=1314obrigações;017/main/raiz backend no paiSDD.
Python3.12/PG17/SQLAlchemy/Alembic/FastAPI/pytest/Chroma existentes. Sem nova dependência.

## Escopo e delta

Admission exclusivamenteT.replied/reason model_reply, policy_reply, model_availability,
notification not_required; semH/request/version/link/automatic_handoff ou outroefeito;
input/result30minimizados/snapshots/tokens/sources ausentes, scopeLIVE10chaves exato.
Disponibilidade é SELECT autorizada sem escrita de reserva/pedido, confirmada no código;
não inferir origem por NULL nem usar defaultRuntimefake(model_handoff) como positivo.
Mensagens inbound/contact/outbound/agent/text/media[]/autorMemberNULL; client_message_key
produzida/validada por uuid5(T,'reply') na autoridade de envio (output.id é UUID próprio),
Dautomatic/sourceT/trigger/control próprios; nenhuma Member fictícia. OO piloto ownprocessed,
OOsend ownprocessed/callback7keys canonical/hash/connection/account/SID/status; accepted não
é delivered. Todos atributos K/M/I e relações próprios e únicos, sem cópias/efeitos extras.

0072_agent_reply_content.py/revision0072_agent_reply_content/down0071_cancelled_turn_erasure.
4OIDs preservados/backups exatos reply_content_0071_:
- human_dispatch_live_source(source_message messages,assessment timestamptz):SQLSTABLE,
  TABLE(dispatch_id uuid,outbox_event_id uuid,channel_connection_id uuid,
  provider_message_id text,provider_status text,created_at timestamptz,last_activity_at timestamptz);
- conversation_retention_has_capture(target_tenant uuid,target_conversation uuid):SQLSTABLEbool;
- conversation_content_is_protected(target_tenant uuid,target_conversation uuid,assessment timestamptz):SQLSTABLEbool;
- conversation_content_epoch_complete(evidence conversation_retention_epochs):SQLSTABLEbool.
Três helpersSTABLE específicos:
- agent_reply_turn_is_minimized(evidence agent_turns):bool, fatos históricos/estrutura/scope armazenado;
- agent_reply_dispatch_live_source(source_message messages,assessment timestamptz):TABLE7 acima;
- agent_reply_retirement_is_terminal(evidence agent_turns,epoch conversation_retention_epochs):bool.
Nova protect_agent_turn_output_identity():VOLATILEtrigger; agent_turn_output_identity
BEFORE INSERT OR UPDATE OF output_message_id ROW, sem alterar guards70/71.
FK fk_agent_turn_output(t,Root,output) muda somente alvoM→K(t,Root,id)RESTRICT/UQ70existente.
Nenhuma outra tabela/coluna/index/UQ/counter/mapa/hash/PII/OID/trigger/Domainaggregate novo.

## DAG e relógios

minimized helper sem NOW/assessment artificial, CurrentRole/Agent/policy/availability atual,
retentor, Source/Ready/EpochComplete. Prova ownstoredT/Scope/30durations/relacionamentos,
entradaK-I/OO piloto e saídaD-M-K; fases vivas podem usar estrutura sem inventar entrega.
Capture universal preserva associações legadas e libera somente ownT minimizado com
par input/output vivo em fonte automática estrutural OU prova terminal própria. Uma captura
incerta protege a conversa inteira. Não chamar shim de source com infinity/NOW noCapture.
Source shim escolhe autor real: branch humano chama backup71 literal; agent usa helper
específico. Reusa leaf human_dispatch_proof_activity com assessmentREAL doSnapshot/epoch,
sem reentrar noCapture; OO piloto usa leaf anterior0048 somente pro tipo piloto.
Ambos originais pertencem ao MESMO epoch; provar cutoff e todas capturas antes primeira
alteração. Sem data fabricada; activity é latestbusiness/OOsend/callback received/processed,
não os marcos de limpeza30dias. T/input/result/O e provas futuras protegem, minimização
200→conteúdo201 não reinicia180. Todos relógios finitos/ordenados e<=assessment relevante.

Microfases: A ambosK/M/I vivos; A' R salva+DK própria marcada antesK; B Kinput/Koutput
marcados em qualquer ordem/bulk, ambosM/I ainda vivos; C D removido antesambosM, I depois
selado; D beforeComplete aindaE pendingRC; E Ecompleted. Helpers source aceitam somente
ownpendingR/DK/Kmixed próprio; terminal exige ambosK mesmoE, ownR/DK/OOsend/callback,
M/D ausentes, Iownsealed, OO piloto settled, evidênciaT própria/markers<=E.recorded;
Epending sóREAD COMMITTED, oucompleted finito. Nenhuma dependência Source→Capture→Source,
terminal→EpochComplete ou epochComplete→si mesmo. EpochComplete agrega coorteT propia
que já tem K noE; legadoscancel/humano continuam no ramo original. Proof histórico não
consulta holds/config atuais nem epochs posteriores. Protected atual acrescenta HoldT ativo
ou malformado/clocksHcreated-released futuros; review futura permitida, não autoexpira.
Impedimento novo bloqueia retirada nova sem invalidar entrega comprovada já concluída.

## Escrita, reader e compatibilidade

Nova atribuição output nãoNULL: scopedK FOR UPDATE NOWAIT PRIMEIRO, exigeKativo eMlive
scoped; UPDATEvalorinalterado/NULL não cria captura nova. Sem exigirRC nofinishRR legado;
prepareRC70 e guardTtrigger70 continuam, bloqueando nova captura de história antiga.
OldRR sobreKretirado deve40001, oldRR comnovoK mas históriaantiga bloqueada porprepareRC.
Não alterar writers/produtores para tornar fake elegível.

Alias puro DispatchRetirement/DispatchSource para tipos10campos existentes, nomesHuman
físicos/adapters compatíveis preservados; case usa nome neutro, sem novo campo sourceKind.
PortConversationTurnRetentionReader.output recebe as_of:datetime; applicationCase passa
Clock.now(). Adapter primeiroMnormal; ausênciaM e handoffFalse permite projeção mínima
ownT/R/Ecompleted viahelperterminal+clock<=as_of e referências exatas, retornando somente
TurnOutputState comstatus/provider/outbox reais. Sem fabricar Message, sem repetir effects,
sem RequireCurrentRole dentroSQL; JWT/tenant/membership atuais daAPI permanecem prévios.
Sem mudarDTO/HTTP/CLI/callbackTo: Root/CI conservados, recipient continua verificado.
CER permaneceprotegida peloT e pelo transporte; nenhuma decisão sobrePII pósCER.

UP/DOWN full71tablesACCESS EXCLUSIVENOWAIT eREADCOMMITTED antesDDL,0businessDML/backfill.
Down recusa seoutput originalausente/incoerente ou Rnova ligada aT; restaura4corposmesmos
OIDs/FKoriginal/dropnovoTriggerFn+3helpers/backups sódepoispreflight. Dadoslegados71/70/
manual/R5/opaqueCER semnovoautomaticR permanecem compatíveis, inclusiveTcancelcomMretirada.
Não forçar Down apagandoevidência, desabilitandoguardas ou stamp. Finallyhead nos testes.

## Verificação e divisão

Root únicoDB/check/test/migration/Git. AuxExtraalto só0072 e depois próprioarquivo
migrationtests; Root FKmodel/aliases/case/portreader e novoPGtest. Críticos antescorepush:
trêsfamílias por delivered/read, minimização30 e180/lasttransport, pósretirada reader/replay
semnovosI-O, Toerrado/duplicado/novo status, accepted/unknownreason/mixed/future/holds/
late200→201/prova faltante, partial/deferredcommit/cancel/recovery, outputnewassignment/
oldRR/locks eDowncatalogABIcompat-beforeDDL. Uma cobertura complementar focal humana,
cancel70/71, finishRR+arquitetura/static/deps/devUPcheck/API/CLI-cold. Semfullreporepetido.
PG/Chroma/worker/callbackSDK real ondeexecutado vsmodel/embedding/gatewayfake explícitos.
Depois BASE264 docs, converge read-only/append-only/corrigirfora e fecho somenteUS60,
prosseguir017 elegível. D04/fiscalfinanceiro/reservasespecíficas/backups/cópiasexternas/
frontend/018G1 preservados. Sem produção/provedor/efeito pago/messageexterna.

Refinamento técnico antesSQL: PostgreSQL core não tem SHA1/uuid5; não instalar extensão
nem reimplementar criptografia nohelper. Provar chaveUUIDv5nãoNULL concordanteM/K,
identidadesimutáveis eT/D/Osend/CB completos, depois que a autoridade real de despacho
validou uuid5(T,'reply'). Não tratar output.id comoclient_message_key. A aplicação
continua validandoigualdade exata; não alteraautoridade/ABI/spec/política do produto.


## Resultado T560

Core `fb9750114fa5965bf533febe342bf5aecfab01f8` e gate
`87be70624544214dd2a015db02c713b238c1b8be` publicados/remotoconfirmados.4OIDs/ABIs/
backups71/3helpers1guard1trigger/FKoutput→K únicos deltas, Down0DMLfullRCNOWAIT eold
human49/cancel70/opaque71 compatíveis, outputretiradorecusaantesDDL. Humanbranchliteral,
nenhumaPII ouautoriafake. SameEpochinput+outputretirados/RootCI/T/Scope/statuspreservados,
prova históricaindependente dehold/config novos eProtectedaplicadoparanovaretirada.
41distintosPASSsem skips,25críticos+16complemento. Fonte/worker/minimizadores/PG/Chroma/
RecordDeliveryport/JWTHTTP reaislocais vsFakeClient/embed/gatewayfakes; nãoalegarcallback
HTTPsigned nospositivosautomáticos. Ruff1136/mypy1046/deps131/devtest72check0/API3x200/
5CLIreadonly/cold474400570x3PASS. BASE264/T560; T561convergência/T562fecho pendentes.
