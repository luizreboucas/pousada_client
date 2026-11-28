# US49 — encaminhamento manual sem alvo com única notificação (R96)

Spec09a8e30/BASE241,1076obrigações; raiz../src,../tests,../migrations/main/contexto017.
Core5e7c1ca/gate58-889c7c0 aprovados; convergência8ac49de/fechoUS49 concluídos.
Mesmos180dias4320h e12mesescalUTC. Três históricos exatosS1/H2/C3 ouS1/H2/A3/C4 ou
S1/H2/A3/R4/C5, sem outrocontrole. H2.target eH.assigned NULL, sem preencherporinferência.

## Conteúdo, destinatário e mínimos

ÚnicaNreal in_app comFKtenant/root/H/recipientNN, N.created=H.created=H2.clock,
dedup handoff:H.id:membership:N.recipient. N.readfinite/updated=read/created<=read<=assessment
R93, não novo clockbusiness. Exatamente1H/1N, ausênciaextraN peloRoot OUH, chavesativas
oupendingR5próprio. Não usar equipe/roles atuais para reconstruir destinatários; Nguards
0057 jáimpedemdelete/reatribuirantesR5, dedupAFTERregisternão geraorphanKey. Inboundpode
renotificar comNextraapósequipealterada; todaNextra preservaconteúdo/cadastro mesmo se lida.

Root/H/Events: C3WAITING/assigneeNULL/HresolveC3; C4HUMAN/assignee=A3.actorNN/HresolveC4;
C5AI/assigneeNULL/HresolveR4/Closeautorindependente. AssumerpodediferirN.recipient.
Clocks/modos/atores/started/controlcount/orderRoot/HLlatest→Rootlast e<=resolvedClock
iguaisR94–95. ManualAudit originalraw1stringcontrol_version2 obrigatórioatéCER,
UserMembershipautor/H2clock/único fato/semautomaticduplicate. AllotherSourceguards
literalmenteherdados0060/61/62: finitude/MessageInbox/AgentTurn/outbox/knownsource,
reservas/capturas/exports/dispatch/holds etc. Nenhuma parteconhecida libera o conjunto.

R5cincoUUIDs/Key4/CER14/Epoch/Event12/Source3/countersinalterados. RetirarM/I/H/N/reason
atomic→CERexplicit:2/3/4opaquesH/C ouH/A/C ouH/A/R/C, event_countoriginal3/4/5.
H2targetNULL preserva fato sem mapaRoot/PII/readAtnovo. Mapper/export/queries/Domain/
port/model/case/CLI/guards/RR/currentJWTrecipientfence inalterados. Não inventarbranch
semnotificação/multiN/auto/controleextra nem trocarrecipientaoassumir.

## Seis OIDs, zero campo/helper novo

0063_handoff_broadcast_retention/down0062_handoff_other_assumer. PreservarOID/
assinatura/volatilidade/retorno e backups exatos prefixohandoff_bcast_0062_:
- handoff_content_live_source(uuid,uuid,timestamptz) STABLE/TABLE3.
- handoff_release_chain_is_canonical(4conversation_events,timestamptz) IMMUTABLE/bool.
- handoff_content_receipt_is_terminal(handoff_content_retirements,conversation_retention_epochs) STABLE/bool.
- contact_handoff_opaque_witnesses(handoff_content_retirements,conversation_retention_epochs,uuid) STABLE/TABLEevent_id.
- contact_erasure_audit_subject_field(audit_events,uuid,uuid,timestamptz) STABLE/text.
- conversation_handoff_audit_proof(audit_events,timestamptz) STABLE/TABLEcanonical,parent_ended.

Sourcebroadcast despachaH2manualtargetNULL emrootpróprio; dirigidosdelegam backup0062
exato. Derivarfolha handoff_release_0060_handoff_content_live_source(R93incluído) com
needles/cardinalidadevalidados porpg_get_functiondef: H.assignedNULL/H2targetNULL,
N.recipient scoped independente/dedup próprio, branches3/4(RootassigneeA3actorNN)/5(R94
helper/R4resolução), count3..5/joinsA3R4, expectedRaw1stringcontrol_version. Todooutro
predicado/chave/JSONraw/proteção herdado permanece. SourcependingusaEpoch.recordedfixo.

HelperR95 troca sóHandoff.targetNN por ausência dessa exigência; mantém4Events/atoresNN/
scopedtenant/revs/modos/clocks/order/exactIDs/reasonnoutraentrada. NãoconsultaRoot/R5/N/
Clock/currentRole. Chamadoresfiltramtarget/origem, porisso nãoampliaautorização. Dirigidos
anteriores continuamorigemNFtarget/assignedexatas, semefeito emdesconhecidos.

Terminalbroadcast live derivafolha0057 (contact_handoff_0057_handoff_content_receipt_is_terminal),
comH2.targetNULL, A3actorNN, C5helperR94/R95 ebranch3/4/5. PróprioR5/Epoch/finitude/
keysretired/globalHNabsence/NULLreason, semRootatual/Source/Snapshotlookup. Opaque(dentre
eles3/4/5) podedelegar backup0062 quechamaWitnesspúblico. Witnessbroadcast derivafolha
handoff_release_0060_contact_handoff_opaque_witnesses comscope3/4/5/H2targetNULL/A3NN/
R4C5helper/typed `event AS source_row`; mantémownR5/CERpendingoucompleto/clocks/keys/
globalabsence/marker/mixedRC/exact2-3-4facts. Dirigidosdelegam backups0062 exatos.
NenhumcicloSnapshot/Ready/Complete. CincoTRUNCATEguards/eventfreeze/reanchor existentes
continuamcontrolandoH2/A3/C4/R4/C5 independentementeReceiptvisível; reasonredactdelta1..3.

AuditCER helper mantémramosnãohandoffexatos. Rawmanualaceita1ou2chavesdistintasstrings,
mas payloadesperado baseadoemownwitness: targetNULL→sócontrol_version, targetNN→
control_version+target_membership_id. target:null/stringinventada/extras/duplicate ou
escapedduplicate rejeitados antesnormalização. OwnR5terminal, Event/MemberUser/clock,
AuditKeyviva/duplicatefamily/escopo/onlyentity_idremap/prazos preservados.

AuditmanualcanônicoVIVO comprova Rootfísico+H2 rev2/tenant/clock/modesAI→WAITING/actor
MemberUser/raw1quandoTargetNULL. NÃOdependerH/N/read/Rootclosed/R5/currentRole, talcomo
R92dirigido. PodecriarholdcomRootaberto epermanecerfactocanônicoapósNextra/cleanup;
ParentEndedfalseatéCERcompleto. O conteúdo/CERcontinuaexigindoNsingleton. Holdprotege,
nãoautoriza novoescopodestrutivo. Provaopaca usaWitnesspúbliconovo/ownAuditrawshape/
MemberUser, semirmãs/Root. OldassessmentcanonicalnãoexigeCERtime<=oldassessment;
ParentEndedatualexigeCER.erased<=assessmentatual. Unknownfallback/narrowexceptions/
duplicates/43+1pares/wrapperssupportAuditinalterados,12mesesdesdeownoccurred.

## Manutenção

UP/DOWNRC/fullsuperset0062ACCESS EXCLUSIVENOWAIT antesqualquerDDL;6backupsexatos,
CREATE/REPLACE/DROPfunctions somente. ZeroALTERTABLE/DML/backfill/helper/coluna/modelnovo.
DOWNantesDDL recusaR5unknown/ouEpochfora3/4/5/outerminalincerto/ouH2targetNULL, verificando
H2.id=R5.event/tenant/scopevivo(conversation,markerNULL)ouownEpochmarkeropaco/convNULL.
ChaveaposentadasemR5 tambémrecusa. Dirigidosv3/4/5(SameouOtherassumer) devemcontinuar
permitidos:0062jáabrangeoutroassumer, não reintroduzirigualdadeassumer-target.

PreflightadicionalparaReceiptAudit(cincocampos)→AuditVIVO(t,id)/conversation/handoff→
H2(t,Rootvivo,typehandoff,rev2,targetNULL). CompararIDs deRootcomspellingnormalizadosem
CASTinseguro, semrecalcularcanonicalatual/mutableN. ReceiptAuditregistraoldhold eFKhold
(t,event_id) cobreholdativoouliberado. Auditbroadcastjáapagado/remapeado exigeCER/R5 e
é detectadopeloH2ownEpochacima; não bloqueargenericamenteas44famíliasdirigidas/legadas.
Restaura6corpos/OIDsexatos eDROPsó6backups; nãoapagarhistória/stamp/copiardado paraDOWN.

## Implementação e evidência

Root+SQLExtraalto/arquivosindependentes/rootúnicoDB/test/check/Git. Auxiliar só0063,
depois_migration.py autorizado; root mainPGtests comManualScenario(directed=False)
realS/H/N/read/assume/close ehelperrelease quandonecessário, defaultsfixturesintactos.
Trêsfluxos/readearlylate/180before-boundary→content→CER2-3-4witnesscount3-4-5→ownAudit12mo,
assumerdistintoNorig apósequipeampliada semnovaN, JWTnãodestinatárionegado/readoriginal.
Unread/future/createdlate/extraN/automatic/controls/holds/reserva/capture/export/unknown
conformeimpacto; failedCOMMIT/cancel/cycles/oldRRanchors/typedidentity/foreignscope.

RealholdAuditimediatoRootaberto/unread/semR5, oldrecorded/raw1; addmembro+realinbound
renotificaNextra eprovaHold/Receiptcontinua reconstituível/nãopurgeauditRootvivo/Source
protegeall. Caso separadooldHoldreleased→read/close/content/CER/ownAuditanniversary mantém
recordedoriginal eprópriosclocks; JSONraw1ambíguo/null/number/duplicate rejeitado.
Migration:6OIDs/backups/catalog/fullschema/zeroTableDDL-DML/old0062bcastprotectedvsnewTABLE3,
RC/NOWAIT2sentidos, normalUPDOWNlive eR5dirigidosv3/4/5(otherassumerincluído)opacos,
DOWNbroadcastR5live/opaq eAuditReceiptopenantesR5/apósNextra antesDDL, finallyhead.
Criticosantespushcore; gatecomplementarúnicoafetadosUS43–48/JWT/arquiteturareuso/Ruff/
format/mypy/deps/dev0063check/API3x200/3CLIreadonly/coldFK. Nada mutanteemdev/provider/
deploy/fullreporotina/docsrerun. BASE242docs→convergeatélimpo→fechoUS49→próximoelegível.
D04/fiscal/reservasespecíficas/backup/FE/IMP018G1/017parcial preservados.


Adaptação de regressão head: em test_manual_handoff_content_retention.py remover
somenteparamManualHandoffScenario(directed=False) eIDbroadcast do negativo
`test_unproven_notification_or_target_preserves_entire_conversation`; conservarunread
e todasassertivas. O antigobroadcastprotected fica comprovado na própria0062 do
migrationtest0063. ExceçãoUS49explicitada, nãoenfraquecerdesconhecidos/múltiplasN.


## Resultado local — BASE242

45críticos+13complementares=58PG/HTTP distintosFINALPASS/zero skips. Uma expectativa de
rótulo no teste foi corrigida para canonicalTrue/ParentEndedfalse/unknown, sem mudança
funcional SQL e rerun somente do caso afetado/novos. Três fluxos/readearlylate/assumerB/
JWTrecipient/180dias→content→CER→ownAudit12meses; oldHold/ReceiptantesR5preservadoapós
realinboundNextra, conteúdo-CERprotegidos/auditParentfalse. Raw1e2 exatos/decodedunique,
clocks/impedimentos/failedCOMMIT/cancel/cycles/oldRR/typedkeys/foreignscope passaram.
Mig6OIDs/backup/fullcatalog/schemaexato/zeroDML-tableDDL/RCNOWAIT/UPDOWNdirigidos3-4-5,
recusa broadcastR5live-opaq eReceiptAuditopenantesR5 eapósNextra antesDDL, históriaintacta.
Ruff/formato1080/mypy1016/deps131/dev0063/check/API200/3CLIreadonly/cold297FK aprovados;
arquitetura10anterior reutilizada sem recontagem. T462convergência8ac49de/T463fecho concluídos.
