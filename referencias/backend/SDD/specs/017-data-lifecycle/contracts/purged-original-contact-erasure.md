# US38 — cadastro apósoriginais recebidos purgados (implementado R85)

Spec1f9c8f1/BASE147/219. Raiz implementação ../src,../tests,../migrations.
Core3918af2/gatee58af0c confirmados; interfaces congeladas antescódigo/runtime.
Gate165distintosPASS/zero skips; documentaçãoBASE220, convergênciaUS38 pendente.

## Domínio/port/consumidores

knowledge.domain.attachment_original_retention.PurgedAttachmentOriginalReceipt: dataclass
frozen,kw_only; id:UUID,tenant_id:UUID,epoch_id:UUID,purged_at:datetime. ValidaçãoIDs e
tempoUTCfinito pelos mesmos helpers vivos. reconstitute explícito preserva todososcampos,
semfactorycreate ou Clock/UUID implícitos. Projeção nãoéagregadoprincipal; semlifecyclemap.
AttachmentOriginalRetirement vivo13campos permanece inalterado.

AttachmentOriginalRetirementRepository.get(tenant_id:UUID,retirement_id:UUID,*,
for_update:bool=False) -> AttachmentOriginalRetirement | PurgedAttachmentOriginalReceipt | None.
Nenhumoutrométodo muda assinatura. Save/deactivate_file/remove_metadata sóaceitamvivo e
recusamlinhaatual opaca antesmutação, porFileIdentityConflict. get passa a to_domain
sóconversation_idNN; ramoNULL exige purged_atNN antesreconstituteprojeção. to_domain direto
rejeitaNULL emvez deUUIDfalso. for_epoch/receipts filtraRootNN (lookupRootjárestringe),
candidates sódeactivatedNN/purgedNULL/RootNN; sources provavivaSQL; counts inclui todos.

CompleteAttachmentOriginal.complete verificaid/tenant, retornaalready_purged para
projeçãoterminal antesClock/save/remove/audit; nenhumfakeRoot. Ciclo reconhece mesma
projeção antesclean.clean. Clean aceita sóvivo. Intenção antiga emRAM não pode ser salva
apósreâncora; trabalhofísico jáadmitido mantém garantiaUS33 idempotente demesmachaveselada
(nãorestaura dado), semnovo protocolo físicoUS38. Fakes/consumidores narrowing explícito.

## Persistência e invariantes

0052_purged_original_erasure, down0051_conversation_audit_ret. Nenhumatabelanova ou
colunaduplicadadeâncora:13campos, sóconversation_idnullable. FKvivaexistente
fk_attachment_original_retirements_epoch(tenant_id,conversation_id,epoch_id) permanece
com ON DELETE RESTRICT e ON UPDATE NO ACTION, DEFERRABLE INITIALLY DEFERRED. Isso permite
Epochopaco antesIntentNULL mantendo guardEpoch0050 e sua prova0049 inalterados.
Novafk_attachment_original_retirements_epoch_scope(tenant_id,epoch_id) referencia
conversation_retention_epochs(tenant_id,id),RESTRICT.
Novack_attachment_original_retirements_erased:conversation_id IS NOT NULL OR purged_at IS NOT NULL.
NULL sóUPDATE deintenção purged comprovada sobContactErasurependente legítimo; INSERTNULL,
voltaaoRoot/alteraçõesoutros12campos proibidos. Estadofinal exigeEpochopaco comâncora
ContactErasurecompleta, mantendoFKestável eFileKey exata. Não apagarintenção/FileKey/
storagekey/downloadevento; nenhum mapadeRoot/telefone/nome/hash.

Prova terminal independente deepochcomplete: intenção purged finite/cronológica,
FileKeytenant/file/storage/retirement exatos; File/Attachment/Message ausentes e
nenhumareferênciaaoFile; downloadoutbox técnico terminal comprovado pelo contratoUS33,
semclaims/erro/trabalho pendente. Nunca usar ausência isolada debyte/metadata como prova.
Snapshot nega recorded/deactivated/purged futuros emassessment; datas técnicas nãoentram
maxatividadeUS36. Semrecursão: helperterminal nãoconsultaepochcomplete nemgenericcanonical.

## Protocolo de retirada

ManteradvisoryRoot→Tenant→fontesNOWAIT antespending; acrescentarintenção/FileKey aoslocks
existentes. Auditpurged: tenantNN,actorNULL,entity_type attachment_original_retirement,
actionpurged,entity_ididcanônico,occurred_at==purged_at<=assessment, AuditKeyviva eJSON
original objeto de3strings únicas conversation_id/file_id/epoch_id exatas. Examinar
json_eachantesJSONB, nãoaceitar duplicata escapada/extras. Demaisfamílias delegam contrato
0050 atual; protegerAuditHoldinclusiveoverdue epermitirsódetails.conversation_id→âncora
mediantepending. Demaisfatosaudit12meses imutáveis; canonicalidadeUS37semRoot ficaunknown.

Ordem auditremap ainda comfonteviva→Epochopaco→keys/holds→intençãoRootNULL→DELETE3raízes
→completeUS36namesmaTx. Guards eprovas deEpoch precisam aceitartransição validada sem
relaxar ramovivo, deferredconferefinalsemRoot/vínculoincompleto; contagemAudit inclui
novafamília econtadoresUS36 nãoaumentam porconveniência. Falhatotalrollback, contaapósCOMMIT.

## Manutenção/verificação

PreservarOIDs públicos alterados porCREATEORREPLACE, copiarexatamente cada corpo0051
antesmudança embackups próprios. RC/ACCESS EXCLUSIVENOWAIT antesDDL cobrindotodasfontes
transitivas0050(incluindoevidênciaContact/Original/Keys/leases/audit/holds). DOWN recusa
qualquerintençãoRootNULL antesprimeiroDDL; corpos/FKs/NOTNULL retornamexatos quando
permitido, evidênciaUS36anteriormantida. NenhumDMLdepurga/backfilldeconteúdo.

Testes críticos PG/HTTP/FS reais antespushSQL+participantes, semproviderreal. Gate
complementar uma vezfechamento, docsBASE220/converge/fechosóUS38. DevsomenteDDL/check/
statusreadonly; semretentormutante. Fiscal/reserva/Dispatch/ZIP/provedor/backup/018G1
preservados. ListaSQLexata congelada abaixo apósinspeção do guardEpoch.


## Freeze de interfaces SQL

Helpers novos próprios de0052, prefixocontact_original_, semchamarEpochComplete na
prova terminal. Osdez públicos abaixo preservam assinaturas/OIDs e têmbackups exatos
prefixopoce_0051_ seguido donome original (menos63bytes):

| Público | Argumentos |
| --- | --- |
| contact_erasure_has_external_context | uuid,uuid,uuid,uuid |
| contact_erasure_audit_is_associated | audit_events,uuid,uuid,uuid,uuid |
| contact_erasure_audit_subject_field | audit_events,uuid,uuid,timestamptz |
| contact_erasure_snapshot | uuid,uuid,timestamptz |
| contact_erasure_lock_sources | uuid,uuid |
| contact_erasure_completed_sources | contact_erasures,timestamptz |
| contact_erasure_remove | uuid |
| conversation_content_epoch_complete | conversation_retention_epochs |
| protect_attachment_original_retirement | semargumentos |
| check_attachment_original_consistency | semargumentos |

Auditassociated acrescenta lookup porIntentid técnico mesmoJSONausente/incorreto/escapado;
metadadoincerto não pode escapar àclassificação conservadora. CompletedSources conta
novafamília apósremap e rejeitaoldrefs/malformados sobreIDs técnicos dosrecibos.
protect_conversation_content_epoch e trêswrappersUS37 NÃO são alterados.
Bases de0047download e0049/0050Epoch conservadas; função terminal própria aceita osramos
vivo/opaco comescopoexplícito eJSONoriginal exato, sem dependerdaRootapagada.


T362 freeze final: helpers contact_original_is_terminal(attachment_original_retirements,
timestamptz) e contact_original_matches_epoch(attachment_original_retirements,
conversation_retention_epochs). Terminalvalidarecorded≤deactivated≤purged≤assessment,
FileKey/ausências/referências/downloadtécnico canônico no instanteoriginal. MatchesEpoch
verificatenant/id/ramosNULLsafe, recorded_at==epoch.recorded_at, deactivated≤removed≤purged,
MessageKeyinboundretirada exata/sequence/subject. NenhumchamaEpochComplete/GenericAudit.
Duas auditorias canônicaspurged para mesmoIntent tornamorigemambígua; faltanãoinventaAudit.
FundaçãoT362 preservouportativo; coreT363–365 aplicouunion/mapper/consumidores/DDL
congelados. Projeção terminal4campos econtrato integral implementados/verificados.


T370 esclarece FR337/SC196/AC5 semmudançafuncional: observação deconfirmado no get impede
novaadmissãoFS; não promete interromperoperaçãoFSjáadmitida antesdessaobservação, cujo
término idempotente comseal/storagekey écontratoUS33 preservado. Complete deumaintenção
stale consultaestadoatual e não reemiteaudit ourecriafontes.
