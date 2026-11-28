# US50 — aviso interno original ainda não lido (R97)

Spec447e49a/BASE243,1094obrigações. Raiz../src,../tests,../migrations/main/contexto017.
Core6f1b539/gate62-edf154b aprovados; convergência29e0811/fechoUS50 concluídos.
Mesmos180dias4320h/12mesesUTC/lotes/CLIs. Seisvariantes:3flowsS/H/C3,S/H/A/C4,S/H/A/R/C5
jácomprovados, dirigidos oubroadcastcomumaNoriginal. Nenhumcontrole/avisoextra/auto.

## Um OID e prova comum

0064_handoff_unread_notification/down0063_handoff_broadcast_retention. PreservarOID/
assinatura handoff_content_live_source(uuid,uuid,timestamptz) STABLE/TABLE3(handoff_id,
notification_id,event_id), backup exato handoff_content_0063_live_source. Sóumbackup e
publicCREATEORREPLACE; nenhumoutroOID/schema/DML/helper/model/field/Domain/port/case/DTO/
CLI/queries/terminal/CER/audit/counter novo oualterado.

Copiar corpo0063 exato viapg_get_functiondef/headerformat e validarneedles/cardinalidade.
Novoentry executa `RETURN QUERY SELECT legacy.* FROM handoff_content_0063_live_source(...);
IF FOUND THEN RETURN; END IF;` antesderamounread. READdirigido/broadcastdelegamprovasexatas
R93–96. Não aceitarREADinválidocomounread: ramonovo exigeexpressamenteN.status='unread',
N.read_atISNULL/N.updated_at=N.created_at/isfinite(N.created_at)ANDN.created_at<=assessment.
Estado real éunread, NUNCApending. N.created=H.created=H2clock/assessmentfinito/Scope,
únicaH/N/knownorigin/keys/auditraw/fullguarda demais permanecem. Não fazmark-read ou
UPDATEemN para habilitarretire; unreadin_app não éentregaexterna emtrânsito.

Usar corpoCOMUM3/4/5 doSource0063(removeo antigoearlydispatchqueexigiatargetNULL)
pararamounread, semreproduzircadeiadirigida antiga. H2.targetISNOTDISTINCTFROMH.assigned;
seH.assignedNN exigirN.recipient=H.assigned; seNULLmanterN.recipientFKpróprioNN. Dedup
sempreN.recipient, RootassigneeA3.actorNN emv4/RootAIsemassignee emv5/HresolveR4ouC,
helper/typedfactos/clocksR94–96 intactos. RawManualAudit1quandoTargetNULLou2quandoNN,
unique decodedkeys/countstrings eexpectedjson próprio, sempayloadinference. Todooutro
predicadoSource0063 literal: mensagens/inbox/summary/reason/extras/automáticos/turns/
outbox/reserva/capture/export/dispatch/holds/unknown e chavesR5pending. Epoch.recorded_at
fixaavaliação; dadoslidosdepoisdocorteficamprotegidos seforaescopo, semclockimplícito.

R5cincoUUIDs/Key4/CER14/Epoch/Event12/Source3/countersiguais. N removida aindaunread;
nenhumReadAt/actor/readflag oumapaRootnovo. Terminal/CER/auditR96 nãoconsultamNread e
jávalidamtaisprovas apósHNabsence. Mesmosopaques2/3/4/count3/4/5; Audit12mesesporfato,
oldhold/ReceiptprécontentRootvivo/copiasexternas/RoleCurrentboundariesinalterados.
Tenant→Root/lowerNlocks/RC/deferred/keyretired/COMMIT/countcommit atuais preservados;
readerJWTafterwait/recipient atualnegaexpired/revoked/foreign. Avisoapagado404autenticado,
semexposição/leiturafictícia/reaparecimento. Nenhumefeito pago/produção.

## Manutenção

UP/DOWNRC/fullsuperset0063ACCESS EXCLUSIVENOWAITantesDDL. DOWNrecusaqualquerR5ou
handoff_content_identity_keys.retired antesDDL, inclusivelegadosREAD: os cincoUUIDs não
registramseavisofoilido. Nãoinventarreadclockflag/mapaouapagarhistóriaparaDOWN. Émesma
justificativaconservadora0060. Sourcevivosemhistóriapodevoltar0063, ondeunreadéprotegida.
Restaurarcorpo/OIDexatos/DROPúnicobackup, zeroALTERTABLE/DML/newhelper/stamp.

## Testes existentes e prova nova

Root+SQLExtraalto/default2; auxiliar só0064/depois_migration.py, root allDB/check/test/Git.
MainPG:6variantesUNREADprodutoresreais/before180→boundaryretireallstillunread→CER→ownAudit,
N.read_atNULLantes/DMLsemUPDATEread/fiveUUIDssemreadfield/clock180e12minalterados;
updatedclockdivergente/unknownstatusseatingível/extraN/hold/reserva/capture/export/unknown,
failedCOMMIT/cancel/cycles/oldRRanchors/typedkeyrestore/foreignconformeimpacto. UnreadJWT
POSTwaitingTenant→retiradaconfirma→reader404semfalseread, claims/rolesatuaispreservados.
OldAuditHoldopen→release→closeSEMread→content/CER/auditmantémoldrecorded. READbaseline
antes/apósclose eFutureReadprotegida, assumerB/destinatárioAescopeoriginalintactos.

Adaptaçãoprecisa de3tests, semremoverasserçõesdeautoridade/atomicidade:
1.test_manual_handoff_content_retention.py negativoUnreadpassaausarupdated_atdivergente
 (1sdepoiscreated) parafonteincerta; conservaIDs/asserçõesSourceempty/retireprotected/
 rowsintactas/assert_source_intact. Originalunread0063protectedficamigtestownrevision.
2.test_manual_handoff_late_read_retention.py firstreadapós180deixadeexecutarretireANTES
 doleitor, poispoderiaapagarunread; substituirsóexpectativapréreadProtectedporSource3
 elegívelreadonly+rowsiguais. ManterJWTPOST200/replayreadAtinicial/Rootclocksemreset/
 retiredepoisread/oldpost404/Epochclock. Avisopermanecelegívelenquantooperadornãoretém.
3.test_manual_handoff_other_assumer_retention.py testeassumercannotreadoriginal mantém
 GET[]/POST404/NreadNULL/rowsiguais; nãopressupõeproteçãoUnreaddepois180. ConfirmarSource3
 readonlyemvezretirepréread, chamarhelperanteriorparareadA. Fonte nãoéfalsa prova deB:
 retenção agoraindependedaleitura, autoridadeNcontinuaoriginal. Semfixturedefaults ou
 enfraquecercrossTenant/claims/erro; registraralteraçãosemânticaexplicitamentenodoc.

Migrationsown0064: umOID/backup/fullcatalog/fullschema/zeroTableDDL-DML/Readoldbodydelegate,
old0063unreadprotectedvsnewSource3/clocksiguais/UPDOWNlive/RCNOWAIT2sentidos/preDDL;
DOWNqualquerR5UNREADlive/opaq eREADlegadopréUP/keyretiredrefusado, históriaintacta/finallyhead.
Críticosantescorepush; gatecomplementarúnicoREADUS43–49/JWT/adaptações/arquiteturareuso/
Ruff/formato/mypy/deps/dev0064check/API3x200/3CLIreadonly/coldFK, semfullrepo/docsrerun/
retentorDev. BASE244docs→convergeatélimpo→fechoUS50→próximoelegívelSpecKit.
D04/fiscal/reservasespecíficas/backup/FE/IMP018G1/017parcial preservados.


## Resultado local — BASE244

46críticos+16complementares=62PG/HTTP distintosPASS/zero skips/zero fix funcional SQL.
Seis UNREADvariantes180boundary→allcontentsemUPDATEread→CER→ownAudit12mo/receipt5UUIDsem
readflag/Epochclockintacto; JWTUnreadPOSTTenantwait→retirecommit→404. OldAuditReceipt
préread→closeSEMread→contentCERauditmantémrecorded. Proteções/updatedincerto/partial/
commitfails/cancel/cycles/oldRR/foreignscope e READlegado/readlate/claimsoriginais passaram.
Três regressões adaptadas conforme plano, sem retirar asserções de autoridade/clock/rows;
old0063unreadprotectedownrevision provado. Mig1OID/backup/fullcatalog/schemaexato/zeroDML-
tableDDL/RCNOWAIT2sentidos/UPDOWNlive/DOWNUnreadlive-opaq eREADlegadopréUPrefusadosantesDDL,
históriaintacta. Ruff/formato1083/mypy1018/deps131/dev0064/check/API200/3CLIreadonly/
cold297FK PASS, arquitetura10anterior reutilizada semrecontar. T470–471concluídos/convergência29e0811.
