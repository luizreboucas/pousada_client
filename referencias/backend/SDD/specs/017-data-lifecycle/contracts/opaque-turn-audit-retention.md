# US62 — auditorias próprias de turnos opacos (R109)

Specac3e69b/BASE267;556FR468AC334SC=1358,017/main/raizbackendnopaiSDD. Python3.12/
PG17/Alembic/SQLAlchemy/pytest/Chroma existentes, semnova dependência/PII/TTL/autoridade.

## Delta único

migrations/versions/0074_turn_audit_retention.py/revision0074_turn_audit_retention/
down0073_agent_reply_terminal. TrêsOIDs preservados/assinaturas-RETURNS-volatility:
- support_audit_is_target(a audit_events)RETURNS boolean LANGUAGE sql IMMUTABLE;
- support_audit_is_canonical(a audit_events,assessment timestamptz)RETURNS boolean
 LANGUAGE plpgsql STABLE;
- support_audit_grant_ended(a audit_events,assessment timestamptz)RETURNS boolean
 LANGUAGE sql STABLE.
Backups EXATOS turn_audit_0073_is_target/is_canonical/grant_ended respectivamente.
Únicohelpernovo agent_turn_audit_proof(a audit_events,assessment timestamptz)
RETURNS TABLE(canonical boolean,parent_ended boolean) LANGUAGE plpgsql STABLE.
Target45→48pares: agent_turn/turn_content_removed; turn_retention_hold/
turn_retention_hold_created; turn_retention_hold/turn_retention_hold_released.
Ramoexclusivonesses3semfallback,45anterioresdelegadosliteralmente; helperfalse/false
nofatoinválido,nãopermitirfallbackparaoutrocontexto. OutrosOIDs/trigger/tabela/coluna/
FK/UQ/index/backfill/businessDML/metadata/runtime/port/DTO/CLI/API/producerinalterados.

## Prova canônica do fato

SempreOwnAuditpersistido: lookupid+a.tenant eROW(tenant,actorUser,actorMember,entitytype/
id,action,occurred,details::text) IS NOT DISTINCT FROM fieldsstored. JSON não tem=
emPG, comparetextoRawparaidentidade. OwnAuditKey.retired NÃOparticipa, játrue no
BEFOREDELETE; OLD aindaestápersistidoantesDELETE. NãoexigirAuditirmã ouRuntime/retentor.
a.actor_user_id eactor_membership_idNULL; EntityUUIDcanônicominúsculo/tipo-açãoexatos,
assessment/occurredfinite/occurred<=assessment. Semcastsdelegadoarbitrário. JSONoriginal
json_typeofobject/2-5-2chavesexatas count(*)=count(DISTINCTdecodedkey)/todosvaloresstrings
antesjsonb, rejeitandoescapesduplicados/extra/tipos/nonobject. Duplicidade nesteescopo
refere-seaschavesdecodificadasJSON,nãoexigirconservaroutraAudit. Catchsomente22P02/
22P05/22003, semcapturarfalhatransacionalcomoprova negativa/falsepositive.

Turnmin: entity_id=T.id::text, ownTenantT, actionturn_content_removed, occurredAt
proof.assessedAtoriginal, payloadEXATO2stringsinput_removed/result_removed derivadas
porigualdadeNULLSAFE aCadaMarkercomoccurredAt; >=1true. T.cancelled/context_changed/
zeroeffects/notificationnot_required/scopeválidoremanescente. Podeinput-onlyaoscreated+30
antesresultfinished+30, result-onlydepois, oubothsameclock; nãoexigirminimizaretapairmã
antes devalidarauditoriaprimeira. Datasdosmarkerspresentesfinitas/≥30diasdesdepróprias
created/finished conformeT; semconsiderarSourceCurrent. ParentEndedsemprefalseseRootviva.

HoldCreate: entity_id=H.id::text, ownTenantH.turn_id=T.id, occurredAtH.createdAt,
5stringsEXATAS(turn_id,responsible_user_id,reason_code,operator=H.created_by,
review_at=H.review_at.isoformatUTC). HoldRelease: occurredAtH.releasedAt/2strings
turn_id,operator=H.released_by. AtorembosNULL; operadorérótuloadminconfiável,nãoinventar
User/Membership, nemvalidarstatus/papelatualdoresponsável. reviewfinite/>created;
releasefinite/≥created quandoexiste, semautoexpireporreviewvencida. JSONreviewnãoé
parseado: gereUTC to_char('YYYY-MM-DD"T"HH24:MI:SS') + CASEsegundosfracionários0→''
ELSE'.'||to_char('US') END + '+00:00'. Exatos6dígitosseus!=0, zero sem'.000000'.
CanonicalHoldCreate podeacontecerquandoHativo/Tlivejácancelcontext_changed antesmin/
CER; nãocobrarliberaçãofuturaemassessmentantigoparaprovarCreate. Releaseexigefatoliberado.

## Origem versus término e relógios

Tliveválidocancelcontext_changed/zeroeffects permiteprovarfatos min/H;ParentEndedfalse.
T.RootNULL identificaopaq: derivarCERpor triggerK→E→erased_subject_id, todosscoped,
CERcompleted/isfinite/3subjectIDsNULL. Canonicalchamaagent_turn_cancellation_is_opaque(
 tenant,T.id,CER.erased_at,NULL) no RELÓGIO DURÁVELdaCER, nãonumassessmentantigo do
AuditReceiptgravadoantesCER. AuditoriaassessedAtnãoexpõeestadofuturo: canonicaléorigem
historicacomprovada, parent_ended:=canonicalANDCER.erased_at<=assessmentexplicitamente.
Helper71provaownK/I/E/O/T eHliberados; novosholds/estado desconhecidocontinuamprotegendo
novaretirada. SemParentEndedporRootausente/branco/TTL, nemCurrentRole/Agent/channelconfig.
Nãochamarcontact_erasure_completed_sourcesdepoisCER: contagemdeoutrasAuditsoriginais
podediminuirlegitimamentepor12meses. Estes3tiposnãoentraramnessecountouremapoldRoot.
NãochamarAuditCanonical/GrantEnded/Ready/retentorrecursivamente. RemoverAudit nãomuda
T/H/CER/K/I/E/O/Scope8/generation/uso oureleasedHoldFR140replaysemnovofato. ParentProof
independentedeAuditirmã, podecoorte2T eordemremovalsindependente. Prazoexistenteé
occurred_at+12calendarUTCmonths, fronteira±1us; CER/liberação/purgatardia nãoresetam.
OwnAuditHoldativo(reviewvencidoououtrafutura)nãoliberapeloParentEnded, usaexecutor38.

## Lock/maintenance

Reusarleases,advisory/Tenant/Audit/Key/Receipt/hold eguards/deferred38, semnovoalvo
mutávelpararetirada:ParentT-H eCERclosedfactsprotegidos71. Full73tablesACCESSEXCLUSIVE
NOWAIT/READCOMMITTEDantesDDLnosdoissentidos,inclagent_turn_retention_holds e fontes
referenciadas,0businessDML. Downconservador0059: ANY support_audit_retention_receipts/
support_audit_retention_holds ouaudit_identity_keys.retired recusaantesDDL (não guarda
categoria); nãodistinguirqualReceiptveiodonovotipo. Semesses3legados72/73despachos e
71opaqnãoimpedemDown. Restorar3corpos mesmosOIDs/drophelperbackups, nenhumhistórico
apagado/stamp/guarddisabled;testesfinallyhead. AusênciaAuditKeyativa não éautoridade.

## Validação e entrega

RootúnicoDB/check/test/migration/Git; auxExtraalto só0074depoisownmigtest. Rootnovo
PGtest `tests/integration/test_opaque_turn_audit_retention.py`, reusaUS58/59helpers/
realAssume-pause-cancel/min30/content180/CER/CLIadminHoldCreateRelease. Testar3familias
juntas e2stagesinputonly/resultonly/bothmarker, CreateHoldantesmin/CERCanonicaltrue/
Parentfalse/ownAuditHoldRgravadaantesERreviewoverdue/release/readministrativeReplay/
Userdisabled/opaq→12mesescadaAudit±1us, Source9fieldsownT/H ecoorte2T/siblingdeletada.
Noauditirmãacount nãoinvalidaT-CERhelper/FR140replay; latepurgepreservaoriginaltempo.
RawJSONdupdecoded-escaped/extra/tipos/UUIDscope/future/auditCompositeforjado protegem;
oldRRrestore/locks/partial-COMMIT-cancel/contagenssóconfirmadas/sourceunprovenmixed.
Ownmig3OIDsABIsbacks1helper/count45→48/0schema-businessDML/fullRCNOWAITboth/73protege→74
admite eDownrecibosqualquercategoriarefusebeforeDDL/compat73NoSID-negative e71opaq.
Críticosantescorepush;complementoúnicolegadosaudit45/arch/static/deps/dev74UPcheck/API/
5CLIreadonly/cold, semfullreporepetida/retentorDev/provedorreal/paid/deploy. Model/embed/
gatewayfakesvsPGChroma-worker-controles reais explicitados, HMACsóquandoexecutado.
DepoisBASE268docs rootSDD+docsMédio7oficiais, converge read/append-only/corrigirfora/
publicarconfirmarmain/fechoUS62/seguir017elegível. D04/fiscalfinanceiroreservasespecíficas/
backups/cópiasexternas/FE/018G1/ToapósCER preservados, IMP017parcial.


## Resultado T579

Core `f5a708c74cc234fc9ccfcdcc17fd3bec2fd8bc93` e gate
`3da426f0c7402abd8c5601557390a7bc8ecbbc98` publicados/SHAremoteconfirmados.3OIDs1helper/
45→48/noOutroDeltaRuntimePortSchema, ownStoredAuditraw+2-5-2JSON/CanonicalvsParentEnded/
CERclockfixo/Siblingsindependência/12calmo/Downconservador implementadossemfixfuncional
SQLapósprimeiroUP.18DISTINTOSexecutadosPASS0skip,16critical+2legacy;10arquiteturaUS61
reutilizados por0src/testarchdelta, nãoexecutadosUS62. Ruff1142/mypy1050/deps131/devtest
74check0/API3x200/5CLIreadonly/cold474400570x3PASS. ParentT-H-CER-I-O-K-E eFR140replay
preservados, semnovoPII/autor/TTL/fornecedor/produção. BASE268/T579;T580-T581pendentes.
