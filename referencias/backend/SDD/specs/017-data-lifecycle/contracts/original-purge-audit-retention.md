# US39 — auditoria de purga de originais (implementado R86)

Specb5022b4/BASE147/221. Backend ../src,../tests,../migrations; core64b9153/gate05e2eea
confirmados.113distintosPASS/zero skips, docsBASE222/convergênciapendente.
Novo par attachment_original_retirement/purged,43totais. NenhumanovaAPI/CLI/tabela/coluna/
port/agregado/autoridade/IO/dependência. Executor tenancy mantémTx/holds/dedupe/status.

## Fonte e prazo

12meses calendárioUTC desdeAudit.occurred_at==Original.purged_at. ActorUser/MembershipNULL;
AudittenantNN/entityid UUIDlowercanonical==Original.id. JSONoriginal objetoexato3strings
conversation_id/file_id/epoch_id; json_eachantesJSONB rejeitadecodedduplicates/extras/tipos/
escapesambíguos; só22P02/22P05/22003 inconclusivos, infraestrutura propaga. OutraAudit do
mesmo tenant/entitytype/entityid preservaunknown. Não dependerAuditIdentityKeylive.

Reusar0052 contact_original_is_terminal(original,assessment),contact_original_matches_epoch
(original,epoch) econversation_content_epoch_complete(epoch). Essasprovas nãodependem da
canonicalgenérica deauditoria; nenhuma chamada remap contact_erasure_audit_subject_field.
Live: Original.conversation_id==Epoch.conversation_id,Rootmesmotenantviva,detailsRoot.
Opaco:ambosRootNULL,Epoch.erased_subject_id→ContactErasureid/tenant, erased_atNNfinito,
3oldIDsNULL,Original.purged_at≤erasure.recorded_at≤erasure.erased_at;detailsRootéâncora.

Canonicalfact precisa aceitarassessmentdeSupportAuditReceipt.recorded_at anterioràerasure:
helpers aindaexigemOriginal.purged_at≤assessment, maserased_at podeposterior. Nãoinventar
receipt novo oureiniciarprazo. Readiness/parent_ended exigeerased_at≤assessment no ramo
opaco paraexcluir agora; ramo vivo exigecanonicalterminal. AuditHoldativo incloverdue
protege; liberação preservaaniversáriooriginal. Auditoriadepurga nãoéauditoriadehold.

## Freeze SQL/manutenção

0053_original_purge_audit, down0052_purged_original_erasure. Helpers novos
original_purge_audit_is_canonical(audit_events,TIMESTAMPTZ) e
original_purge_audit_parent_ended(audit_events,TIMESTAMPTZ); targetpodeinline1par.
Preservar3OIDs/assinaturas porCREATEORREPLACE, backups exatos:
- support_audit_is_target(audit_events)→support_audit_0052_is_target
- support_audit_is_canonical(audit_events,TIMESTAMPTZ)→support_audit_0052_is_canonical
- support_audit_grant_ended(audit_events,TIMESTAMPTZ)→support_audit_0052_grant_ended

Dispatchsóentitytypeoriginal/actionpurged; demais42delegamcorpoexato. Dezpúblicos0052/
contacterasure/nullableRoot/FKs/guards/receipts imutáveis. audit_countUS38historicalnãoé
recontadopeloTTL. EpochComplete/terminal/queryunknown nãomodificados.
RC/ACCESS EXCLUSIVENOWAIT antesDDL nas comuns audit_events/identity_keys/receipts/holds
e nasfontes diretas/transitivas Tenant/ContactErasure/Root/Epoch/MessageKeys/Inbox/Original/
FileKey/File/Attachment/Message/Outbox/branding/commercialMedia/docVersions/FileLease/
DispatchKeys/HumanReceipts/Dispatch/ChannelConnection; incluiroutrasdependências transitivas
reais lidas peloshelpers0052/epoch. NenhumDMLnegócio/backfillpurga. DOWN recusaqualquer
AuditReceipt/AuditHold/retiredAuditKey antesDDL, restaura3exatoscorpos/OIDs/removehelpers.

## Provas e operação

ProdutoresreaisPG/assinatura/localFS (transportesSDKsintéticos explícitos), prazo/fonte
viva ouopaca/JSONduplo/duplicata/actor/futuro, holdcreatedvivo→release→erasure→removecom
receiptantigo, fonteausente/erroinfra/RR/foreign/2ciclos/falhaCOMMIT/contagempóscommit.
Provarsourcebusinesssnapshotigual eguards0052inalterados,3OIDs/backups/NOWAIT/DOWNantesDDL.
Críticosantespushcoeso; complementaruma vezfechamento, Ruff/mypy/deps/dev0053check/APIfria/
CLIauditstatusreadonly. Nenhumretentormutantedev/provider/deploy. BASE222/docs/converge/
fechosóUS39; fiscal/reservas/Dispatchcadastro/ZIP/provedor/backup/018G1 pendentes.
