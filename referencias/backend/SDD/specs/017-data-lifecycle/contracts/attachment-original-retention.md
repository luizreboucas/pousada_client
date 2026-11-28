# US33 — anexos recebidos e originais: core implementado

Core0047 implementado, gate235 aprovado; convergência concluída emfcf3b44. BASE209/BASE210/FR285–294/SC165–170, R80 e planoUS33. NenhumaHTTPnova.
Reusar CLIdeconversa para retirada lógica/holds e CLIprópria explícita para originais;
status readonly, umaTxporconversa/umaetapafísica porintenção,limit1–100/cursorUUID/stop.

## Elegibilidade e prova

Somente inbound/media received/contact com1–10 posições contíguas; texto/notasUS32
continuam. Parear oitochavesInbox, media[index,mime_type,url], Message.media comreferência
privada e Attachmentreceived/ready. Filede propósito message_attachment/autoria sistema,
size/checksum/MIME iguais, exclusivo e semleasenemoutroref. Downloadoutboxprocessed,
retry_safe/schema1/attachmentID/version/aggregate/dedupe/cronologia do produtor. Sem
reserva inclusivecontato/captura/saída/handoff/notificação/incerteza/exportativo/holds.
Preservar desconhecido/divergente/incompleto; nenhumTTLFile.created_at ou checkoutimplícito.

## Protocolos

Epochpending validado→knowledge.prepareintents+Filekeys→conversations.detachAttachments/
Messages/Inbox→knowledge.deactivateFiles→epochfinal. MesmaTxRC,controltry/Tenant/Root/
lowerNOWAITsavepoint, semFS. CadaAttachmentDELETE temintenção atual; File sódesativa após
referências sumirem. Deferredrejeitapending/omissão/parcial. Identidadeglobalid/key imutável,
UPSERTcurrenteUQs protegemRR; nenhumapermissão porrecebo/markerisolado.

ApósCOMMIT, lerintenção/desativaçãoe fecharTx→RetiredOriginalStorage.purge_retired(key)
foraSQL→novaTxRC deconclusão revalida,removeFilemetadata e salva purged_at. FSrevoga/draina
sempre, obtémEX e limpa temporários identificáveis antespayload/fsync. Falhadeleta/COMMIT
mantémretry; duasexecuções podem repetirI/O idempotente, sóuma confirma/conta. Sem apagar
.outroskeys/guarda estável/.sealed; marcação de revogação permanece. Holdtardio protege
conteúdo futuro, não restaura nemcancela intenção confirmada. Legadonãoatribuível élimite.

Metadadosretidos: IDs/key/downloadidentity/datas/estado, semfilename/hash/body/URL. File
mantém descritor atual sóenquanto pendente, inacessível eomitido emnovasexportações; ao
final someFilemetadata. Leitorprivado revalidaScope/Message/Attachment/FileapósI/O sobRC;
ACKautenticado/replay/keysUS32 preservados. ZIPREADY7dias ebytesjáentregues/copiasexternas
não são apagados. Não incluiuploads/outbound/commercial/logo/knowledge/contato/reservas.

0047_attachment_original_retention.py, revision0047_attachment_original_ret≤32,
down0046_conversation_content_ret. Duastabelas próprias/backfilltécnico/guards/RC/NOWAIT,
OIDs ecorpos anteriorespreservados, downrecusandoevidência antesDDL. Semmutação emdev.
Interfaces exatas/fields/SQLconstraints congeladas no marco de fundação antes auxiliares.

## Interfaces congeladas — T314

Agregado implementado emknowledge/domain/attachment_original_retention.py:
AttachmentOriginalRetirement(id,tenant_id,conversation_id,epoch_id,message_id,attachment_id,
file_id,storage_key,download_event_id,download_version,recorded_at,deactivated_at?,purged_at?).
Todos IDsUUID, download_version inteiro0..2147483647 (não bool), datasUTC, deativação≥registro
etérmino exige deativação eéposterior/igual. create começa pending, reconstitute preserva
fatos; deactivate/complete são irreversíveis/idempotentes. AttachmentOriginalSource expõe
mesmos fatos deorigem sem id/deactivated/purged; OriginalRetirementCandidate sótenant/id.

Port ConversationAttachmentOriginals emknowledge/domain/ports/conversation_attachment_originals.py:
prepare(tenant_id,conversation_id,epoch_id)→None e deactivate(tenant_id,conversation_id,
epoch_id,now)→None. Implementação é caso deuso do dono knowledge, que cria porfactory;
infra consulta sources/mapape reconstitute. MesmoSession/Tx doepoch, semCOMMIT/FS. Sem
falha busy recuperável depoisdeinserirepoch: lowerlockscompletos são tomados antes; falha
inesperada posterior propaga para rollbackintegral, nunca retorna busy comepochpending.

Port próprio AttachmentOriginalRetirementRepository:
- sources(tenant,conversation,epoch)→tuple[AttachmentOriginalSource,...].
- for_epoch(tenant,conversation,epoch)→tuple[AttachmentOriginalRetirement,...].
- save(retirement)→None: insertpending ou atualização sódeactivated_at/purged_at.
- deactivate_file(retirement,now)→None, apósdetach.
- get(tenant,retirement_id,for_update=False)→record|None; lockNOWAIT saudável/typedbusy.
- remove_metadata(retirement)→None, sódepoisI/O ecomprovas atuais.
- candidates(limit,after_id?)→tuple[OriginalRetirementCandidate,...], desativado/nãopurgado.
- receipts(tenant,conversation,limit,after_id?)→tuple[record,...].
- counts()→dict[str,int],readonly.
AttachmentOriginalLockBusy emknowledge/domain/errors.py sinaliza lowerNOWAIT. Errosde
identidade/Fileaposentada sãoFileIdentityConflict; invalidoriginal éAttachmentOriginalRetentionInvalid.
RetiredOriginalStorage.purge_retired(key) ficaemports/files.py: sucesso confirma drenagem/
limpeza; erro/cancelamento aguarda I/Opróprio iniciado, semcertificar drenagemdosoutros ou
conclusão. Retry repete revogação/drenagem. delete comum não recebe essasemânticaterminal.

### Models/DDL/nomes

Arquivo próprio knowledge/infrastructure/persistence/attachment_original_retention_models.py:
AttachmentOriginalRetirementModel(table attachment_original_retirements),
FileIdentityKeyModel(table file_identity_keys). FileModel recebe FK(id)→Keys.id RESTRICT
`fk_files_identity_key`. DatasTIMESTAMPTZ, IDsUUID, download_versionINTEGER.

Intent tem exatamente13 campos doagregado (doisúltimosnullable), sem estado/string ou
conteúdo. UQs: uq_attachment_original_retirements_scope(tenant_id,id),
uq_attachment_original_retirements_file_binding(tenant_id,file_id,id),
uq_attachment_original_retirements_file(file_id),
uq_attachment_original_retirements_attachment(attachment_id),
uq_attachment_original_retirements_storage_key(storage_key).
FKs fk_attachment_original_retirements_epoch(tenant_id,conversation_id,epoch_id)→
epochs(tenant_id,conversation_id,id), fk_attachment_original_retirements_file_identity
(tenant_id,file_id,storage_key)→Keys(tenant_id,id,storage_key), ambasRESTRICT.
Checks download_version≥0,deactivated_atNULLou≥recorded_at,
purged_atNULLou(deactivated_atNOTNULL epurged_at≥deactivated_at), datasfinitas.
Índices ix_attachment_original_retirements_pending(id) parcial desativado/nãopurgado e
ix_attachment_original_retirements_conversation(tenant_id,conversation_id,id).

Keys:id(PKglobal)/tenant_id/storage_key/retirement_idnullable. UQs
uq_file_identity_keys_scope(tenant_id,id),uq_file_identity_keys_binding(tenant_id,id,storage_key),
uq_file_identity_keys_storage_key(storage_key). FKtenant→tenants RESTRICT;
fk_file_identity_keys_retirement(tenant_id,id,retirement_id)→Intents(tenant_id,file_id,id),
DEFERRABLE INITIALLY DEFERRED/use_alter para ciclo. Índiceix_file_identity_keys_retirement
(retirement_id) parcial nãonulo. FKs/Filekey binding nunca permitem reatribuição id/key/tenant.
IntentINSERT autorizado aposentaKey atomicamente, sem exigir queinfra altereKey àparte.

Constraints deerro da admissãoFile: ck_file_identity_keys_identity e
ck_file_identity_keys_retired (23514), alémdosUQs acima efilesPK/storagekeyexistentes.
Reset exclusivode*_test pode suspender SOMENTE trêsguardsnovas deTRUNCATE:
file_identity_keys_retention_truncate ONfile_identity_keys,
attachment_original_retirements_truncate ONattachment_original_retirements,
files_retirement_truncate ONfiles; truncartodasfontes/evidênciasjuntas antes restaurarguards.
Produto não tembypass. Outros nomes dehelpers/triggers internos podemserescolhidos peloauxiliar.

Helper SQL congelado:
attachment_original_retirement_sources(target_tenantUUID,target_conversationUUID,
target_epochUUID)→TABLE(message_idUUID,attachment_idUUID,file_idUUID,storage_keyUUID,
download_event_idUUID,download_versionINTEGER,recorded_atTIMESTAMPTZ).
Exigeepochpendingválidonoscope; não retorna conteúdo,0linhas para texto semanexos.

Preservar nomes/assinaturas/OIDs/retornos0046 de
conversation_content_inbox_is_canonical(messages,timestamptz),
conversation_content_outbox_is_settled(outbox_events,uuid,uuid,timestamptz),
conversation_content_is_protected(uuid,uuid,timestamptz),
conversation_content_snapshot(uuid,uuid,timestamptz),
conversation_content_lock_sources(uuid,uuid),
conversation_content_epoch_complete(conversation_retention_epochs).
Guardare restaurar corpos exatos no downgrade. Helpers novosdevem preservar stepsinternos
pending válidos durante prepare, sem promoverepochjáfinal aautorização de novosFiles.

AttachmentDELETE de conjunto sobepochpending exigeIntent correspondente; fonte retirada
não érestaurável. Fora desseprotocolo, contratosanteriores deassociação não recebem nova
política. Desvinculação anterior deixaMedia/Inboxincoerente e portanto não elegível. File/
Key NOWAIT garante quefalha busy ocorreantesepochpending. Etapa física não pegaTenant,
Root ou mutkeylock: Fileidentity aposentaareutilização e .sealed/EXcoordenaIOreal. FINAL
trancaIntent eFile/KeyNOWAIT antesDML, emsavepoint, retornando busy saudável seocupados;
FileDELETE+receiptpurged ficamnumaTx comdeferredprova deestado, e contagem sóapósCOMMIT.


## Precisões de integração — R80c

Também foi preservado/substituído/restaurado o corpo e OID de
protect_message_identity_key() (sete provas0046 ao todo), que antes aceitava somente
texto para aposentadoria. A ordem de remoção é MessageKeys→Attachments→Messages/Inbox;
prepare de originais ocorre antes e File desativa depois. Backbone de referência e
replay anteriores preservado. FileIdentityKeysFKtenant nomeadofk_file_identity_keys_tenant.

Composição standalone registra os paisFKdiretos necessários sem carregar a API; cold
resolution dos mappers deIntent/File/Audit validada. CLI --help fria e runstatus/once/
receipts reais validados. Erros/cancelamento nunca certificam conclusão física ausente;
235 casos distintos e limites de fontes externas registrados emverification.md.
