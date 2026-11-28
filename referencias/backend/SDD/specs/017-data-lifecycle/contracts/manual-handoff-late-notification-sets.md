# US52 — origem de avisos posteriores de mensagem recebida (R99)

Spec736621d/BASE247/1136obrigações; raiz../src,../tests,../migrations/main/contexto017.
Arquivo0066_handoff_late_notification_sets.py, revisionID0066_handoff_late_notice_sets
(29caracteres, limitealembic_version32), down0065_handoff_notification_sets. SóSource1OID,
semruntime/model/Domain/port/case/CLI/queries/novohelper/campo/DML. Mesmos180dias e12meses.

## Prova adicional e delegação

PreservarOID/assinatura/STABLE/TABLE3 handoff_content_live_source(uuid,uuid,timestamptz),
backup exato handoff_content_0065_live_source. RETURNQUERYbackup/IF FOUND RETURN antes do
ramoampliado, mantém todas provas0065 e singulares0064 exatas. Derivarbody0065 por needles
comcardinalidadeexata, sem reconstruirSourceouduplicar6históricos; JSONraw/Sourcecohort/
R5pendingrecorded/keyscoverage/CERterminalguard/outbox/minimosinalterados.

Novo ramo sómesmo1manualbroadcast/2..100N/3flowsR98, destinatários únicos/deduppróprio,
READR93/UNREADR97 individuais oumistos. Exigir pelo menosumNoriginalcreated=H.created,
universo completoRootOUH. CadaN é originalOU posterior com origemprovada. Nposterior:
isfinite(created), H.created<N.created<=H.resolved, N.updated/readstatecoerente comoR98.
C5resolveR4 encerrajanela, nãoC5close. NãoexigirN.created<=Root.last_message_at: processamento
podeatrasar, close/resolution/businessclockjáancoramdepois. Nenhumclocknormalizado.

Para CADAposterior EXISTS messages m JOIN integration_events i JOIN message_identity_keys k:
m.t=root.t,m.root=root.id,m.inbox_id=i.id,i.t=m.t; k.id=m.id/k.t=m.t/k.root=m.root/
k.sequence=m.sequence/k.inbox_event_id=m.inbox_event_id/k.client_message_keyISNULL/
k.retirement_epoch_idISNULL; inboundtext/contact/received/emptyMedia pelo existente
conversation_content_inbox_is_canonical(m,assessment)IS TRUE. i.processed_at=N.created
exatamente, i.received_at<=H.latest_message_at=Root.last_message_at, assessmentfinito.
Não exigir i.received_at>H.created nem m.created=N.created: a entrega chegou antes e pode
ser processada duranteH; canonical0046jáprova i.received=m.created<=i.processed<=assessment/
providerScope/payloadHash/8keysEnvelope/SID/contactIdentity/channelconnection. Além de
intervalo há prova canônica real, semdados pessoais copiados/novosIDs/chaves noR5.

ReceiveMessage captura now, effectiveNow=max(now,event.received), refresha/notifica com
effectiveNow/settleprocessed=now. Canonicalrejeitaprocessed<received, logoNcreated=processed
naorigemválida. Prova ocorreEpochINSERT/R5BEFORE anteskeysMensagens/Inboxapagadas; guardK0046
usaIcanonicaldireta semSource/Snapshot, semciclo ou mudança deordem. ApósNretired/R5/Epoch,
terminalR98 independeM/I/Nread/createdclocks eliminados, CER/auditopacosinalterados.

## Manutenção

UP/DOWNRC/fullsuperset0065AEXNOWAITantesDDL; functions-only1public+1backup, zeroTableDDL-DML/
novoshelpers/backfill/stamp. DOWNpreDDL recusaqualquerR5plural(duplicataH/Event/Epoch em
qualquertenant) ouunknown/nonterminal/orphanretiredkey. CincoUUIDs não distinguem grupo
originalR98 de posteriorR99; recusaambos semflag/timefabricado. Singulares0065 históricos
READUNREAD/otherassumer/live-opaq permitemDOWN. SemR5/grupovivo podevoltar0065protected.
RestaurarOID/corpoSource0065 exato eDROPúnicobackup; demaisfn/catalog/schemaiguais.

## Implementação/testes proporcionais

Root+umSQLExtraalto: auxiliar SOMENTE0066 primeiro, depois_migration.pypósfreeze; root
únicoDB/check/test/Git/SSDs. NenhumPythonappRuntimechange. RootmainPGfixturehelper cria
HmanualsemalvoOwnerAoriginal, adicionaBATTENDANT viarepo e actualsignedWebhook+Inboxworker
(realPG, semLLM). Recebeclock1, avançaclock2 antesworker para provarcreated=processed e
m.created=received distinto. DepoiscloseC3/assumeC4/releaseR4closeC5, mixOwnerRead/BUnread.
FixtureManualScenario opcional queued_before_handoff=False: testa receber nova mensagem
ANTEShandoff, deixála pendente e sóprocessardepoisH/addB; defaults eContentScopeinalterados.
Não editar guards/apagarN original/forjartimestamps para positivos.

Críticos antescorepush:3flowsmistos(actualreceived!=processed)→180before-boundary→allcopies
R5perN/keysN+1/CERuniqueFacts/count3-4-5→ownAudit12mo; READ/UNREADhomogêneos, entradaqueued
préHprocessadaduranteH, old0065lateprotectedvs0066eligible, singleton/originalbaseline.
Nlate semwitness/clocksemcorrespondência/pósresolve/badcanonicalI/extras/hold/unknown preservam
whole; atomicidade failedCOMMIT/cancel/cyclescontentCER/oldRRrestore/realJWTwaitTenant404
conformeimpacto/oldAuditHoldrecordedpreserved. Reusarhelperscriticosexistentes quando
asserções não presumem1N; novos positivos usamprodutorreal/readreal, semfalseread.
Migown0066:1OID/1backup/fullcatalog/fullschema/zeroDMLtableDDL/3flowsroundtrip/clocksiguais/
RCNOWAIT2sentidos/preDDL; DOWNanyplurallegacy0065(original) e0066late live-opaqrefuse,
legacysingularcompat/finallyhead. Não tentarDOWN65emfixturecomhistóriaplural semlimpar
porfixturelegítima; nenhumstamp/bypass/remoçãodehistória parareversão.

Complementofocalúnico: singularesUS50/US51grupooriginal3flows+oldAuditHoldcomNlateincertaconforme refinamento
continua canonical+ParentEndedfalse+retireProtected,8JWTreaders reais; arquitetura10US51
reutilizada semrecontar, poisappruntimeinalterado. Ruff/formato/mypy src tests/deps/
dev0066normalUPcheck/API200/3CLIhelpstatusreadonly/cold297FK. Reusarcríticos/semfullrepo/
testdocs/retentorDev/provider/deploy. DocsBASE248→convergeatélimpo→fechoUS52→017elegível.
D04/fiscal/reservas específicas/backup/FE/018G1/IMP017parcial mantidos.


## Refinamento de regressão head antes de código

O teste test_manual_handoff_broadcast_retention.py::
test_old_audit_hold_survives_real_inbound_renotification_and_still_protects cria Nlate real,
liberahold efechaH; não permaneceaberto. ComR99 essa origem íntegraagoraéelegível.
Para manter o cenário negativo de observação antiga comNmutable, adicionar SOMENTE após
renotify eantesnovarechecagemAudit uma atualizaçãoincerta de Nnova:updated=created+1s/
statusunread/readNULL. PreservartodasasserçõesReceipt.recorded/hold/canonicalantes-depois/
Sourceempty/retireprotected/rowsunchanged/ParentEndedfalse/removerunknown/R5count0 e
removalNULL, semalterarfixturedefault/autoridade. Old0065latecanônicaprotected continua
no próprio migrationtest. Novo casoUS52 oldAuditHold→latecanônica→releaseclose→contentCER
→ownAudit deveconservaroldrecorded eprovarnovoaceite, semmudartecnicamentepolíticahold.


## US52 — resultado local BASE248

Coreb17660b/gatee0b7f9fpublicados/confirmados.42PG/HTTPdistintosPASS/zeroskips,25críticos+
17complementares;0SQLfuncionalfix. CollectionerrorinicialimportDomain(0.43s)semcasosPG,
corrigidoantes4first/arquivadoem/tmp/us52-collection-error.{xml,log}/nãocontado. XMLs4first/
14rest/7migration/17comp todosPASSsemoverlap. Arquitetura10US51reutilizada,nãorecontada,
nenhumappruntimealterado. Ruff/formato1089/mypy1022/deps131/devtest0066normalUP/checkzeroop/
API3x200/3CLIreadonly/cold297FKPASS. Source1OID/backup0065/functions-only/0novosdadoshelpers.

3flowsreaisWAITING/HUMAN/READUNREADmistos/received!=processed→180allcopies→R5porN/keysN+1
→CER2-3-4facts/count3-4-5→ownAudit12mo; queuedpréH/processduranteHprovadocomoptinsemforjar.
Unknownsemwitness/pósresolve/badI/hold/atomicfailedCOMMITcancelcyclescontentCER/oldRRlateN/
JWTwaitTenant404/oldAuditHoldcanonicalLate→CER→auditpreservaoldrecordedPASS. NegativoUS49
adaptadoSÓNlate.updatedincerta, todasasserçõesintactas; old0065latecanônicaprotectedownmig.
Mig1OIDbackup/fullcatalog/schemazeroDMLtableDDL/RCNOWAIT2ways/UPDOWNlive; pluraloriginal
0065 e0066late live-opaqDOWNrefusepreDDL/singularesREADUNREADotherassumeropaqcompat.
RevisionID0066_handoff_late_notice_sets(29chars),basename0066_handoff_late_notification_sets.py.
SemretentorDev/deploy/provider/pago/provaexterna. T486convergência4347fb7/T487fecho concluídos,
IMP017parcial/D04/fiscal/reservas/backup/FE/018G1preservados.
