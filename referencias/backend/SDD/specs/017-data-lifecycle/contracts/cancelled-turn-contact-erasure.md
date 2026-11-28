# US59 — cadastro após turno cancelado comprovado (R106)

Specad61709/BASE261,532FR/444AC/316SC=1292. Contexto017/main, raiz../src/tests/migrations.
Contrato técnico congelado no planejamento; resultados ao final. Nenhuma decisão
deD04/política/fase nova.

## Delta congelado e identidade

Migration/revision0071_cancelled_turn_erasure.py/0071_cancelled_turn_erasure,
down0070_cancelled_turn_content. Seis OIDs preservados combackups turn_erasure_0070_:
- contact_erasure_has_external_context(uuid,uuid,uuid,uuid) SQLSTABLEbool;
- contact_erasure_snapshot(uuid,uuid,timestamptz) SQLSTABLETABLE:ABIcompleta70literal;
- contact_erasure_remove(uuid) PLPGSQLVOLATILEvoid;
- contact_erasure_completed_sources(contact_erasures,timestamptz) SQLSTABLEbool;
- protect_agent_turn_receipt() VOLATILEtrigger;
- protect_turn_retention_hold() VOLATILEtrigger.

Doishelpers novos específicos/STABLEbool:
agent_turn_cancellation_has_completed_trigger(evidence agent_turns);
agent_turn_cancellation_is_opaque(target_tenant uuid,target_turn uuid,
 assessment timestamptz,expected_erasure uuid).
DoistriggersNOVOSemagent_turn_retention_holds usamMESMAfnprotect_turn_retention_hold:
turn_retention_hold_identity BEFOREINSERTORDELETE ROW;
turn_retention_hold_truncate BEFORETRUNCATE STATEMENT. UPDATEtriggerexistente intacto.

AgentTurn.conversation_id passa nullable; PK/id/demaiscolunas/counters eFKs não mudam.
FKTRIPLA fk_agent_turn_trigger70permanece(t,Root,trigger)→K(t,Root,id)RESTRICT sem
recriar. Acrescentar fk_agent_turn_trigger_identity(t,trigger)→K(t,id)RESTRICT usando
UQexistente. Substituirsó2CHECKs ck_agent_turn_receipt_scope/context_binding emramos
live eopaque, mesmosnomes/novoscorposmodelcorrespondente. FormaLIVEpreservaliteral10keys,
RootUUIDNN/Domainatual; formaOPAQUE RootNULL, Scopeexato8keys removendoAPENAS
conversation_id/contact_id, cancelcontext_changed/2markers/snapshots-tokens-sources
zero/efeitosNone/not_required. Outrasoitochaves/valores/linhadeT/id/uso/versões/datas
preservados. Semnova tabela/coluna/hash/mapa/tombstone/contador/PII. Não converter
receiptScopeUUIDs emNULL parafabricarDomain; opaquenãoéAgentTurn operacional.

## Prova viva e relógios

Livehelper exige actualstoredT exato/070agent_turn_has_terminal_cancellationTRUE,
triggerKretirado/Inboxownsealed/mensagemglobalausente/EownliveRootconcluído finito,
clocksEordered e070origens/K-I-O/zerocópias. Nenhum Source/Ready/EpochComplete/CERComplete
ou retentor, semNOW/CurrentRole/Agent/policy. CERP snapshotexistente validaallEcomplete.
TodoHoldTliberado, datascreated/review/releasefinitas/created<review ecreated<=release;
review podefutura, liberaçãoéirreversível. Scope remanescente8keys não pode mencionar
qualquerdostrêsIDsantigos por chave/valor(nemUUIDdeoutrocampoambíguo).

external_context conserva TODASassociações antigas e exclui somente próprioTlive
canônico cujoRoot=targetRoot+scopeContact=targetContact eK/Ecompleted; não liberar
capturaexterna/história/request/turnRootoutro. Wholecohort: unknown mantémproteção.
Snapshotpreservatodoscampos/ABIs/clocks/R5 e acrescenta proteção explícita de H.created/
released >assessment e estrutureinvalidas necessárias;070Protected jáverifica
input/result/O.processed. ChecarE.removed<=assessment. Não usarassessmentinfinity/NOW
nohelper, nem fixarteto180purga: marcas200→conteúdo201→CER201 élegítimo.

## Protocolo CER e prova opaca

CERadmissível exigeconteúdojáretirado, coorteinteira epleno0050snapshot. Locksatuais
0050/52→070lockSourcesjátravamT emordemNOWAIT; holdFK/novoguardserializaporT, semnovo
OIDdeLockSources. SobCERPpersistidopending/RC, antes de reancorarOutbox/Epoch/Key,
UPDATE todosTdoRoot elegíveis: RootNULL eScope-Root-Contact, semalterarqualqueroutro
campo. Guard0036novo ramo sóaceitaOLDid/tenant/livehelper epróprioCERPcom3cadastros
atuais/recordedAtprovado/clocks≤recorded eNEWigualOLDexcetoessesdoiscampos. Reconstituir
Root, mudarScope8ouestado/marcas deTjáopaco énegado. Demais0036UPDATEbodyliteral.

Inserir esse passo apósobservaçãoeantes rewrites deorigens. Auditoria eoutbox são
reancoradasEXATAMENTE pelo0050atual, payload.conversation_id→CERid (não retirar campo,
novoformato ou mudar dedup/event/status/aggregate). RemapearE/K/holdRoot e retirar
Event/Root/CI/Contact naordemexistente, semnovo contadorToumudançaCERP14fields.
Guard70INSERT/DELETE/TRUNCATE deTcontinuamprotegendoopaques, semalterarcorpos70.

OpaquehelperbuscaTdurávelpor(t,id), RootNULL/Scope8canônico eclassificaçãoconstante;
K(t,trigger)→E→CERmesmotenantsubject eIownmarker/scope/metadataimutáveis. K/E têm
RootNULL/erased_subject_id=mesmoCER; Mglobalausente, Ipayload{}/hashNULL/ownretEpoch.
O próprio usa0050canonical(...CERid,assessment,true), terminalcancelled/zeroClaims,
mesmocontrolVersion/dedup/id/aggregate, clocks I≤createdT≤finishT≤O.processed e
marcasT/holds/Eremoved/Oprocess≤CER.recorded; CERrecordedfinito≤assessment. Sem
requererconfiguração/papel/statusatual deChannel/Agent/User, nem leroldRoot/Contact
ou Scopeantigo/mapa. Aorigemfoiverificadaantestransição e agoraT/keys/receiptstêminvariantes
imutáveis. UUIDs8typed/finite/actualownbinding, semreinterpretarstringsinválidas.

expected_erasureUUID exigepróprioCER epermitependingapenasRC OUcompletedválido; caller
completed_sourcespassapending.id ecompletedAt. expected_erasureNULL exigeCERcompleted,
erased_atfinito≤assessment e3IDsCERPNULL para replayadmin. Não compararCERPstoredrow
inteiro aoargumentoOLD de completed_sources: BEFOREUPDATEusaOLDpending e deferredpode
revalidarcomstoredcomplete. Nunca chamarSource/Ready/EpochComplete/CERComplete/retentor
noOpaquehelper. completed_sourcespreservabody70 eexigeopaqhelper paraTODOSTdoKsubject;
ausência deTnão éautorização paradeletarrecibo (guard70+FKestável). OwnlegacysemTpermanece.

## Holds e replay administrativo existente

INSERT deHoldprimeirolockT(t,id)FORUPDATENOWAIT (semfiltroRootanteslock), depoisexige
Tlive; oldRRcomTantesER dá40001 e overlap55P03. NovoHoldopaq/ouorphan énegado, mesmo
sejáliberadoforjado. UPDATEtravaliveparent FORUPDATENOWAIT emordem e preserva corpo0036que garante
imutabilidade eactive→release irreversível; opaqpermiteapenasno-opexato. DELETEdeHold
évedado (nenhumcallerlegítimoapaga; liberaçãoexplícitaéúnicatransição), preservando
históricoativo/liberado. TRUNCATE exigeRC ANTESqualquervarredura e negaqualquerhistórico
presente; vazioRCpermitido. EvitaRRanterior aINSERTparecendo vazioeapagandofato invisível.
Não hábypassCASCADE. Sóresetexistente*_test suspende novoguardTRUNCATE emseulistado.

Port puro em agents/domain/ports/turn_retention.py:
get_released_erased_hold(tenant_id:UUID,hold_id:UUID,*,as_of:datetime)
 ->TurnRetentionHold|None. AdapterownSQL retorna sóholdliberado deT comOpaquehelper
modecompleted eprova≤as_of. Leiturarestrita semnovoslocks/Domainfake/novaauditoriaou
mutação; camposReleasedsãoimutáveis enewGuardnegaapagamento. Holdcreate/release tentam
fluxoliveoriginal e fallback SOMENTE TurnRetentionDenied; jamaisBusy/Conflict.
Create: exatasmesmascomparações deTenant/Turn/Hold/motivo/responsável/criador/review,
mismatchConflict; não revalidarestadoatualUseremreplay(fatooriginal). Release: devolve
primeiroreleased_at/by mesmooperadordiferente, comoDomain.releaseatual. Ausente ou
provaunknown/futura continuaDenied. ListHoldopaqnãoélookupnovo, podeDeniedsemcadastro.

## Leitura/mapper e composição

pilot_models.py sónullableRoot+FK; turn_retention_models.py só2CKstrings. pilot_mappers
negaopaquepreTypeAdapter comAgentInvalid, nuncaScopeUUIDNULL. PilotRepository.get/
by_trigger/listfiltramRootNN, save detectaexistenteopaq eAgentVersionConflict (não
inseriridnovamente). TurnRetentionRepository.location/candidatesfiltramRootNN;
contadorpreservado poisopaqjátemasduasmarcas; aliasnullableclaro semtypeignore.
DTO/Domain/HTTP/CLI/usage/exportcontratos existentesintactos; GET404 e listomiteopaq.
PilotTurns.fence validaOclaim/payload/statusantesT: oldreplaynãoinsereumturno de novo.
DuplicateInboxSID antigo usaIretirado; novoSIDcrianovoRoot/Contact/K independente.

ExtrairsomenteimportsDEMÓDULOSmodel eMODEL_MODULESexplícitos de migrations/env.py
para src/pousada/composition/persistence_models.py, mantendo lista/metadata/nomes,
semSettings/provedor/HTTP/scanner/session/I-O/framework. env.pyimporta registry e
mantémBase/Settings/logging/runner comoantes. pilot_agents.py e turn_retention.py
registram esse móduloantes flush; importfrioresolveTODOSFKs dos3processos separados
(pilot_agents/worker/turn_retention), não só18FKsAgentTurn nemstatusSQL. Não importar
agregadosdeinfraentredonos; sócomposição/registry cruzammodels conformearchitecture.

## Manutenção, fronteiras e gate

UP/DOWN full70ACCESS EXCLUSIVENOWAIT inclT-Holds antesDDL eRCantesquery; zeroDMLbusiness/
backfill/retentor/stamp. DOWN antesDDL recusasequalquerT.RootNULL/shapeopaqouincerto
que70nãorepresenta. TliveMpresenteOUconteúdojáretirado70compatívelpermiteDOWN71→70
(nãousarpreflight70→69queexigeM). Restaurar6body/OID/ABIexatos,2CKsNOTNULL/remover
FKnovo/2triggers/2helpers/6backups; preservarFKtripla70/restantes e todaslinhas.

AuxSQLsó0071, depoisfreezeauxsótest_cancelled_turn_contact_erasure_migration.py;
Rootrestantesruntime+conftestline/test_cancelled_turn_contact_erasure.py. Semedições
sobrepostas/auxcheckDBGit. TestescríticosPG-Chroma-worker-controle/HTTPJWT eCASCADE/
oldRR/holdreplay/zeroOldScope/wholecohort/atomiccountDownantespush; complementoúnico
focallegado70/69/retentor+Hold/arch10/static/deps/devUP71check/API3x200/CLIreadonly/
fullcoldgraphsemHTTP. Runtime/embeddings/gatewayfakesexplícitos, nãofornecedor/signedHTTP
semexecutar. BASE262docs→converge→fecho→próximo017; D04/fiscal-reservaespecífica/
backups/cópiasexternas/FE/018G1/dispatchTo fora. Não prometer novasABIs apósesta lista
semrefinarplan/tasks/analyze antescódigoextra.


## Resultado T550

Contrato implementado core `c273ce2a586bc24861c3ad82cece6ef1a8f0d3f7`, gate
`c111846a7b5547872349b3ca70c61c75a773db1f` confirmado.42distintosPASSsem skips,
25críticos+17complemento.6OIDs/2helpers/2newHoldtrig/FKstable+2CKnullable/CERP14literal,
releasedHoldFR140replay/oldRR/clockfuture/DAGpending-completed confirmados emPGreal.
Modelsregistryexplicitopuro resolve570FKs/87tabelas emcada3composiçõesisoladas sem
Settingsconstruction/network/main; oldgapUS58resolvido. Dev/test0071normalUPcheck0/
API3x200/5CLIreadonly;Ruff1133/mypy1044/deps131. Runtime/embedding/gatewayFAKES,
entradaRepositoryInboxWorker nãoHTTPsigned;JWTHTTP real. NenhumnovoPII/mapa/prazo/
provider/retentorDev/produção. BASE262/T550, convergência `f62ebb2` e fechoUS59 concluídos.

FechoUS59 apósconvergência `f62ebb2` confirmada; IMP017parcial/próximo próprioSpecKit.
