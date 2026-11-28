# US40 — conhecimento carregado retirado e original (implementado R87/0054)

Spec5784487/BASE147/223. Raiz ../src,../tests,../migrations. Core0054 publicado em3aa7008.
1Docuploadarchived/deleted,1VersionREADYv1,1FileKNOWLEDGE exclusivo/Ready, sempublished
pointer (publication_statusdraft/archived permitido). R62writers/events/manifest/whole
cleanupterminal,30dias720h deWholeCleanupJob.createdAt, holds/capturas/leasesrefspreservados.
NãoTTLFile, nãoanexofictício. Título/conteúdo/metadata/cópias exclusivas eFileoriginalsaem.

## Freeze domínio/ports

Novodomínio knowledge_original_retention.py:KnowledgeOriginalRetirement6campos
document_id:UUID,tenant_id:UUID,file_id:UUID,storage_key:UUID,removed_at:datetime,
purged_at:datetime|None. create(...,removed_at) inicialpurgedNone; reconstitute6explícitos;
complete(now) mantémprimeiropurgedAt, UTCfinito/purged≥removed. Domainerror próprio
KnowledgeOriginalRetentionInvalid, busyKnowledgeOriginalLockBusy; mapearlifecycle.
KnowledgeOriginalSource4UUIDcampos tenant_id/document_id/file_id/storage_key, frozen;
KnowledgeOriginalCandidate2UUIDtenant/document. NenhumPIInorepr/status/log/recibo.

KnowledgeRetentionSnapshot.original_source:KnowledgeOriginalSource|None=None; validar
branchmanualhasFilefalse/sourceNone, uploadhasFiletrue/sourceexato/1v1. Receiptremoveupload
permite1VersionKeyv1,nenhumcampoextra; SourceTypeUploadpendentecontinuaválidaparaHold.
Statuslógicoaddbusy. KnowledgeRetentionRepository.lock_sources(tenant_id,document_id)->bool
novo, antesFence.advance eantesqualquerDML; remove(receipt,snapshot,*,original:
KnowledgeOriginalRetirement|None=None)->KnowledgeRemovalResult. AppRetainKnowledge cria
originalviafactorynosdadossnapshot/now, adapterrevalidaigualdade/fatosantesdeDML.

Novo KnowledgeOriginalRetirementRepository Protocol emdomain/ports/knowledge_original_retention:
get(tenant_id:UUID,document_id:UUID,*,for_update:bool=False)->KnowledgeOriginalRetirement|None;
candidates(*,limit:int,after_document_id:UUID|None=None)->tuple[KnowledgeOriginalCandidate,...];
finish(retirement:KnowledgeOriginalRetirement)->None; counts()->dict[str,int].
getprojetaderivadossemfakeUUID/data;finishsócompletedataqueigualaorigematual. Busy55P03
emsavepoint→typedbusy,sóerroesperadotraduzido. CompletecaseTenantfirst/lowerNOWAIT,clock
apósalready_purged; Cleanrecebepuro+RetiredOriginalStorage.purge_retiredforadaTx.
Retornosphysicalmissing/already_purged/busy/purged,contadorfailedsóapósrollback; selected/
after_document_idlimit1..100,cancelstopentreitens. NoDataModulecrossInfraimports.

## Freeze DDL/OIDs

0054_knowledge_original_ret (≤32), down0053_original_purge_audit. Tabela
knowledge_original_retirements(document_idUUIDPK,tenant_idUUIDNN,file_idUUIDUQNN,purged_at
TIMESTAMPTZNULL):pk_knowledge_original_retirements,uq_knowledge_original_retirements_file,
uq_knowledge_original_retirements_scope(tenant_id,file_id,document_id),
fk_knowledge_original_retirements_receipt(tenant_id,document_id)→KReceipt(tenant_id,id),
fk_knowledge_original_retirements_file_identity(tenant_id,file_id)→FileKey(tenant_id,id),
ck_knowledge_original_retirements_purged(finiteouNULL),
ix_knowledge_original_retirements_pending(document_id WHEREpurgedNULL).
FileKeyaddknowledge_retirement_idUUIDNULL;ck_file_identity_keys_retirement_scope
num_nonnulls(retirement_id,knowledge_retirement_id)<=1;
fk_file_identity_keys_knowledge_retirement(tenant_id,id,knowledge_retirement_id)→
Origin(tenant_id,file_id,document_id)RESTRICTDEFERRABLEINITIALLYDEFERRED. SourceFKs scoped.
KReceipt ck_knowledge_retention_receipts_removal estendeupload,retém30dias/datas/source/
markerspareados. FonteUploadremovedrequeroriginexata+v1key,manualinalterado.

Preservar5OIDs comexatosbackups prefixknowledge_original_0053_ (nomes≤63bytes):
protect_knowledge_retention_receipt(),protect_file_identity_key(),register_file_identity(),
protect_retired_original_file(),check_attachment_original_consistency(). Inserçãoglobal
FileKeyUPSERTantiRR/restore reconheceambasorigens, ramoanexoinalterado. Finalphysicalnão
adquireTenantapóslowerlocks; CompletecasejátemTenantprimeiro. Triggersnovos:
knowledge_original_retirement BEFOREI/U/D→protect_knowledge_original_retirement;
knowledge_original_retire_identity AFTERINSERT→retire_knowledge_original_file_identity;
knowledge_original_consistency DEFERREDAFTERI/U origin e
knowledge_upload_receipt_consistency DEFERREDAFTERUPDATE receiptuploadremoved→
check_knowledge_original_consistency. File/Keyshareddeferred dispatchanovohelperantesramo
ativo, mantendoanexo. Sourceid/storagebinding/tenantimutáveis, startpurgedNULL, completar
umavez, nuncaDELETEorigem.

Helpers:
knowledge_original_retirement_source(uuid,uuid,timestamptz)STABLE retorna
(file_idUUID,storage_keyUUID,version_idUUID,retired_atTIMESTAMPTZ,retirement_revisionBIGINT,
cleanup_job_idUUID). assessmentNULLapenasprovastructuraldoinsert, finitoapp/receiptcompletion.
ExigirVersion.created≤File.created≤retired ehashVersion==File.checksum sópredicadoSQL;
retired/revision/jobidexatos, Filepurpose/exclusividade/ref/leases/holds/Sourceescopados.
knowledge_original_retirement_is_complete(uuid,uuid)STABLEBOOL:Receiptremovedupload+1v1key/
DocVersionJobsChunksausentes/Keymarkerexato; pendingFiledeleted+deletedAt==removedAt,
ou purged≥removed/ausênciaFileporid/storage. Semdependênciarecursiva deaudithelpers.

TRUNCATEprotect_knowledge_original_truncate() mantémhistóricoKB comorigem/marker; nomes
knowledge_original_retirements_truncate,knowledge_retention_receipts_original_truncate,
knowledge_retention_version_keys_original_truncate,files_knowledge_original_truncate,
file_identity_keys_knowledge_original_truncate. Reset*_test desabilitaSÓessesnomesno
resetdedicado e incluiOrigin/KReceipt/Holds/VersionKeys no MESMO TRUNCATECASCADE queFiles/
FileKeys (FKsrecíprocas),reabilitafinally. Nadadebypass/configDBruntime.
RC/ACCESS EXCLUSIVENOWAIT antesDDL sobretodasfontes/FKs/transitivosreais;UPsemDMLpurga.
DOWN preflightqualquerOrigin/knowledgeMarker/removedUploadReceiptantesDDL; restaura5corpos/
OIDs/CHECKexatos,removeapenasprópriosconstraints/guards/table/coluna. Nãoalterar43Audit.

## Ordem indivisível e participantes

Tenant→D→Receipt/holds→V→File→Key; lowerNOWAIT/savepoint antesFence.advance, recheckR62/
safety/capturas/leases/references. PendingKReceipt/VersionKey→IntentINSERTcomfontesvivas→
Keymarker→UPLOADReceiptremovedverificadoENQUANTOD/V/Jvivem→DELETEJ/P/R/I/chunks/V/D→
FiledeletedAt=removedAt(apósVersionfora,conforme0043). Deferredexigeestadofinalcompleto,
qualquerfalharollbacktotal. ManualmantémordemSQLUS17antiga. NãousarReceipt.recordedAt
comoassessmentdaorigem; Holdpodecriá-loantesretirada.
Apóscommitlogical, ciclofísicoreleOrigemcurtaTxRCfechaSQL→seal/drain/purgeRetired+staging
atribuívelUS33→finalTenant/Receipt/Intent/File/Key→DeleteFilemetadata+purgedAtna mesmaTx.
ContaapósCOMMIT; retryfalha/cancelamentopreservaorigempending; already_purged nãoreinicia.
ReleituraterminalencerraantesIO, trabalhofísicojáadmitidoconcluiidempotenteconformeUS33.
Files.get_contentgetatual/postIO/descritorjáexistem,manter. GETmetadataadotaRCantesJWT
comdependencyexistente. Exportdataexcludeambosmarkers; leases/descriptoradmissionatual
protegemcapturasanteriores;nenhumprotocoloJWTnovoouleasefictícia.

## Operação e evidência

knowledge_retentionsegueSQLlógico/removed; novasnapshot/candidates/counts identificam
uploadestritamenteelegível semreclassificarFilegenérico. Novoparclioriginal:
python -m pousada.knowledge_original_retention run --status|--once --limit1..100
[--after-document-idUUID],processopróprioexplícito comstop/loopcomoUS33,semautorun.
counts{total,pending,purged};erro/logsócodigoeIDsopacos,nenhumfilepath/filename/hash.
Statusdistinguemlogicalremoved vsphysicalpending/purged; backup/ZIP7dias/outrosprovedores
fora. SemnovaHTTP/UI/autoridade/pago/deploy.

CríticosPG/HTTP/HMAC/JWT/Chroma/parser/localFS reais comtransportesembedding/modelos
sintéticos explícitos:upload→extract/index→retire/vectorcleanup→30d→SQL/FS,1v1Fileexclusivo;
negativefronteira/unknown/multi/shared/holds/reviewoverdue/captures/leases/pendingwriters;
RR/oldwriters/FileKeyglobal/replay/crossTenant/postIO/exports/failedCOMMIT/cancel/fsync/
staging/busy/preFence/nocountpartial/2cycles;5OIDs/oldanexo/manual/43audits/FKs/DOWN/
TRUNCATEpreservação/metadata. Gatecomplementaruma vezfecho,docsBASE224/convergeatélimpo;
nenhumretentormutantedev/providerreal/anonimizaçãoglobal/fechamentoIMP017/018G1.


Registrocold: KnowledgeOriginalRetirementModel4campos emretention_models.py.
FileKeymodule attachment_original_retention_models.pyregistra retention_modelscomalias
pararesolverFKnovaemprocessofrio semHTTP; nenhumFKpendedependentedaimportação detestes.
Backendrodageral modelregisternormalmigrations/env.py. Completefísico começaTenant,
mesmoquandocandidatosforamselecionadosantes; lowerlocksReceipt/Intent/File/Key sódepois.
Physicalauditpairnovo nãoénecessário:recibo/originalpurgedAt comprova físicoeAuditlógico
US17 seguecontrato;43paresAuditpermanecem. SQLhelpercapturasnãosubstituiportsafetyagents.
SourceDBproof podeconsultarfontesconhecidas conservadoramente,semimportarinfraestrangeira
naaplicação; locks deDDLcobremtabelastransitivasrealmenteconsultadas.


T379 freeze executado: novosSource4/Candidate2/Retirement6 e port físico UNCONSUMED
implementadoscomsignaturas acima; KnowledgeOriginalCleanupStatus missing/already_purged/
busy/purged.13provasfocais(11domínio+2lifecycle)PASS,mypy5/Ruff5PASS. Nenhumaalteração
ativa emSnapshot/Receipt/portlógico/DDL/consumidores atécorecoesoT380–383.


T380–383 implementados e publicados em3aa7008 com71 críticos distintos PASS. O registro
T379 acima permanece histórico: porta física antes não consumida agora tem adapters,
casos, composição e CLI explícitos. get/candidates/finish/counts conservam assinaturas;
preflight inclui holds/Version/chunks/jobs/manifestos/Outbox/File/Key NOWAIT antesfence.
FKs dos compositores de ambos os originais resolvem semHTTP em processo frio; importação
de retention_models pelo FileKey é necessária ao novo vínculo recíproco. 43 pares de
auditoria preservados. Gate complementar/documentação/convergência em verification.md.


T384: gate59107c8 com222 distintos PASS/zero skips. UP0054 drena somente a FK diferida
fk_file_identity_keys_retirement (IMMEDIATE→DEFERRED) apósfullpreflightNOWAIT antesDDL,
validando o backfill0047 no upgrade encadeado com Filevivo. SemSETALL/commit/bypass;
cinco corpos/OIDs e43pares continuam iguais. Dev0054/check/API200 e trêsCLIcoldreadonly
PASS; regras de negócio não foram ampliadas. DocumentaçãoBASE224/T385, converge pendente.
