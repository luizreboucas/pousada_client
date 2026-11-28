# US61 — desfechos automáticos terminais sem entrega (R108)

Speced68d1c/BASE265/548FR460AC328SC=1336;017/main/raizbackendno paiSDD. Python3.12/
PG17/Alembic/SQLAlchemy/pytest/Chroma existentes; semnovadependência/PII/prazo/autoridade.

## Escopo e fontes reais

SóT.replied reasonmodel_reply/policy_reply/model_availability sempedido/H, conforme72.
Reusarinput/result30/Scope10/ownT-K-I-OO-pilot/Dautomatic/2MnosameEpoch180 ewholecohort.
Trêsformasadicionais:
A) préPOST cancel real PrepareDispatch: Mcancelled/errorNULL, DsemSID/status/error,
OOcancelled/settled, nenhumCBassociado; Source/produtor não fabricados.
B) WhatsAppSendRejected tipada: Mfailed/provider_rejected, DfailedsemSID eerror opcional
NULL/INT4não-negativo, OOprocessed; nenhumCBassociado. Não admitir timeout/5xx/429incerto.
C) callback próprio: SIDreal, M/Dfailed oucancelled concordantes, OOprocessed/CBJSON7
canonical/hash/escopo/tempo, ao menosumterminalstatusigual; acceptedpredecessorsemerror.
ParaFAILED Merrorprovider_failed; CANCELLEDMerrorNULL, Dcode podeNN conformeprodutor.
Unknown/OOfailed/pending/uncertain/outroreason/callbackoposto-extra-futuro/cópia/efeito
semprova mantémconjunto. Mensagemcanceled+OOcanceled sozinhos nãosão autorizaçãogeral.
Human eautomaticdelivered/read72 permanecemliteralmente nosramos anteriores.

## Migration e ABI congelada

0073_agent_reply_terminal.py/revision0073_agent_reply_terminal/down0072_agent_reply_content.
8OIDs preservados, backups com prefixo reply_terminal_0072_ salvoaliascompridoabaixo:
1.agent_reply_turn_is_minimized(evidence agent_turns) PLPGSQLSTABLEbool;
2.agent_reply_dispatch_live_source(source_message messages,assessment timestamptz)
 SQLSTABLETABLE(dispatch_id uuid,outbox_event_id uuid,channel_connection_id uuid,
 provider_message_id text,provider_status text,created_at timestamptz,last_activity_at timestamptz);
3.agent_reply_retirement_is_terminal(evidence agent_turns,epoch conversation_retention_epochs)
 SQLSTABLEbool;
4.human_dispatch_callback_is_canonical(source_event integration_events,connection channel_connections,
 target_message uuid,target_dispatch uuid,target_sid text,target_status text,
 dispatched_at timestamptz,assessment timestamptz) PLPGSQLSTABLEbool;
5.conversation_content_outbox_is_settled(source_event outbox_events,target_tenant uuid,
 target_conversation uuid,assessment timestamptz) PLPGSQLSTABLEbool;
6.contact_erasure_0049_conversation_content_epoch_complete(evidence conversation_retention_epochs)
 SQLSTABLEbool; backupEXPLÍCITO reply_terminal_0072_epoch_complete_0049 (nomeoriginal+prefixo>63);
7.protect_dispatch_identity_key() PLPGSQLVOLATILEtrigger;
8.retire_human_dispatch_identity() PLPGSQLVOLATILEtrigger.
Todas assinaturas/RETURNS/volatility/OIDs/exactbodybackup preservados nos respectivosramos.
ÚnicohelperNOVO SQLSTABLE:
agent_reply_transport_activity(source_event outbox_events,connection channel_connections,
 target_conversation uuid,target_message uuid,target_dispatch uuid,target_sid text,
 target_status text,dispatched_at timestamptz,assessment timestamptz)RETURNS timestamptz.
Nenhumtriggernovo/FK/UQ/index/tabela/coluna/counter/mapa/PII/backfill/DMLnegócio.

DDL3CHECKsexistentes: remover ck_dispatch_identity_keys_retired_sid (guard+deferred
comprovamownR); substituir ck_human_dispatch_retirements_sid porSIDNULLORregexSM/MM34;
substituir ck_human_dispatch_retirements_status porcombinaçãoexata fechada com IS TRUE:
((SIDNULL AND(statusNULL ORstatusfailed)) OR(SIDNN ANDstatusINdelivered/read/failed/cancelled))
IS TRUE. DuascolunasR.provider_message_id/provider_status passamnullable. Não adicionar
CHECKcomquerynemreconstruirR. Sourcehumana continua exclusivamente delivered/read.

## Folhas de prova e fases

Minimized72mantémactualstoredT/Scope/input-OO/copies/zeroeffects, ampliaapenasstatus
Moutput conhecidos eDstatusnulo préPOSTexplicitamente(igualdadeNULLcomMnãovalida).
Source72eTerminal72 reusamnovoTransporthelper; igualdadesSID/statusR/DK/D são null-safe
ondeNULL écasolegítimo, semliberarNULLemoutroscaminhos. Sourceviva validad.errorcode
conformeA/B/C eM; callbackterminalcomcodeNN devecoincidircomD.provider_error_code::text,
eDcodeNN requer ao menosCBterminalprópriotestemunhando; NULLposteriornãolimpacodeantigo.
NoCBcanonicalramonegativo acceptedexigeerrorNULL, terminalexatamente targetStatus e
codeJSONinteirocanôniconão-negativo<=INT4max; códigos diferentesprotegem, semcast
arbitrário/destrutivo. PreservarhashASCIIJSON7/envelope/receivedprocessedocurred scope.
R49delivered/readramoliteral; novohelperdelegaaHumanProofActivity nessesdoisestados.
ComSIDnegativousaOOprocessed eTODOSCBcanônicos/algumtargetterminal/maxclocksreais,
comcodeconsistente, nenhumOOextra. SemSID: B usaOOcanonical0049processed; A valida
camposreaiscomo0049masstatuscancelledexplicitamente, semROWfake oualterarestado.
AmbossemSID exigemzeroCBassociado eOOextras, claimedfieldsNULL/lastErrorNULL/timesfinite.
HistóricoapósD/MremovidosusaR/CBcanônicosconsistentemente, semguardarnovoerrorcode,
semconfig/hold/role atual/Source-Ready-Complete recursivos. Marco deatividadeéMAXreal
business/transporte/OOterminal/callback, nuncadata deminimização; late200→201legítimo.

DAG72literal A→RBEFORE(sourceD/M)→RAFTERDKmark→Ksinput/output emqualquerordem/bulk→D
DELETE→MsDELETE→Isealed→EpochpendingRCbeforeComplete→completed. NoR/DKNULLsafeguards
reusamownepoch/RC eimmutability; nenhumtransientecommitável(deferred+Ready).
EmDKguardproibir QUALQUERSIDmudança seOLDretirementEpochNN ANTESearlyreturnsameEpoch;
semissoNULL→NN apósretiradapassaria. AtivaNULL→NNaceita receiptlegítimo. RAFTERDKUpdate
SID ISNOTDISTINCTFROM, antesguardOwnPendingR tambémnullsafe, oldRRretiredkey40001.

PublicCapture/Protected/Snapshot/Complete72 OIDs NÃOmudam. Afolha0049jáéfunção
contact_erasure_0049_conversation_content_epoch_complete, chamada porwrappers0050–72;
estender sóaliDKeTransport paraNoSID/negativos. OutboxsettledramovivoSourcejáserve,
pósD nullsafeDK/R eTransporthelper. GuardsRBEFORE/DispatchDELETE/deferredconsistency/
RetirementSources/SourceShim/FKoutput/guard72 nãoalterados; seuslookups dinâmicosreusam
novaprova. Holdnovoprotegenovaretirada, provaoldEindependente; RootCI/callbackTo/CERproteção
mantidos. Associaçõesincertas não são liberadas pelo novo status.

## Runtime puro e reader

5filesroot: conversations/domain/dispatch_retention.py; infrastructure/persistence/
{dispatch_retention_models,dispatch_retention,outgoing,turn_retention}.py. Semnovoport/
DTO/CLI/HTTP/ModelRegistry/producer. HumanDeliveryStatusLiteral2permanececompatível;
novoDispatchTerminalStatusLiteral4, R/Source/factories explícitasSIDstr|None/statusTerminal|None.
Domaincombinaçãodecampos correspondeSQL acima;create/reconstitute preservamIDs/datas.
Modelsdoisnullable/3CKs; repoSources/mappercastswidthcorreto. outgoing.retired_dispatch
DKeRSID.is_not_distinct_from: NoSIDreceipttambémreplay, semfabricarD/M. PrepareDispatch
járeturnearlyretired; RecordDeliveryjácobraSIDigual(origemSemSIDrejeitacallbackcomSID)
eTo/Fromantesno-op. Não ampliardestinatário/cadastro/credencialpermissão.
Reader72projetaCOALESCE(R.provider_status,'cancelled'), providerConfirmed=SIDNN eO.status
real; providerStatuscontinuaNone noprécancel. ComClockas_of+owncompletedEpoch, statusfail/
cancelprovado semMessagefake, corpo/errodiagnósticofabricado ouCurrentAuthnoSQLhistórico.

## Manutenção e validação proporcional

UP/DOWN full72tablesACCESS EXCLUSIVENOWAIT/READCOMMITTEDantesDDL/0businessDML. Down
recusaqualquerR.SIDNULL/Rstatusfora delivered-read/DKretiredSIDNULL ouforma desconhecida,
antesDDL; 72automatic/human delivered-read e71cancelopaque compatíveis. Restaurar8OIDs/
exatosbacks/CKs eNOTNULL/drophelper/backups somenteapóspreflight, finallyheadtest.

RootDB/test/check/migration/Gitúnico; auxExtraalto0073depoispróprioarquivo migtests.
Críticosantescorepush:6positivosrepresentativos de4formas(canceltipo2famílias,reject
2famílias,CBfailed/cancel2) semcrossproduct12, zeroefeito disponibilidade/30-180/minlate/
transportclock/replay/SIDNoSID/GETcurrentJWT. Negativosunknown/uncertainCBstatuscontraditório/
errorcodeDsemwitness-distinto/OOcancel-Mqueued/extraOO/future/holds/coorte, partial-cancel-
commit/2operators, DKoldRRrestoration/SIDnewonretiredNoSID. Ownmigcat8OIDs1helper3CK2null/
0DMLRCNOWAIT/DOWNbeforeDDL/legados72human-auto+71opaque. Complementoúnicofocal72/finishRR/
arquitetura/static/deps/dev73UPcheck/API3x200/5CLIreadonly/cold, semfullrepo/retentorDev/
modelreal/paid/deploy. DepoisBASE266docs/converge/fechoUS61 econtinuar017elegível.
D04/fiscalfinanceiro-reservasespecíficas/backups/cópiasexternas/FE/018G1/ToapósCER mantidos.


## Resultado T570

Core `98b2e0e729b3cb1eb2a2382749f43f1b95f90544` e gate
`51e4268b919a8d460edb91df55cb5d4f6c76f047` publicados/SHAremoteconfirmados.36distintos
PASSsem skips,20críticos+16complemento;8OIDs1helper3CK2null únicasalteraçõescatálogo,
fullRCNOWAIT/DownrefusebeforeDDL+compat72positive-auto-human/71opaque. NoSIDR/DK
ownEpochproven, lateSIDnegaRC-RR/sourceCBcodeswitness/readerrealstatus/ScopeRootCI
preservados eCERprotegida. Ruff1139/mypy1048/deps131/devtest73check0/API3x200/CLI-cold
PASS. NenhumfixSQLfuncionalapósprimeiroUP, semproducerforçado/PIIfake/Messagefictícia.
PG-Chroma-worker-controls-JWTlocaisreais vsmodelo/embed/gatewayfakes; CBautoNormalized
port,nãoSDK/HMACnessespositivos. BASE266/T570;T571convergência/T572fechopendentes.
