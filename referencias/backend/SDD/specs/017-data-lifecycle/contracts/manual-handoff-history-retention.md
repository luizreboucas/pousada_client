# US54 — histórico manual inteiro, primeiro corte H (R101)

Specea092d9/BASE251/1182obrigações. Raiz../src/tests/migrations/main/contexto017.
0067_handoff_manual_history.py revision0067_handoff_manual_history(27chars) down0066_handoff_late_notice_sets.
12OIDs+2helpers tipados/CHECKopaque+3infrafiles, nenhumDomain/port/case/producer/CLI/HTTP/
coluna/tabela/mapaPII/backfill/TTL/política nova. Mesmos180business/12mesesUTC.

## Fronteira e estado do produtor

RootcomeçaS1StartedAI/H2manual, terminaCfinal;3<=control_version<=100/1..100NwholeRoot,
primeira retiradaH: nenhumR5deEpochanterior relacionado àRoot/H/Event. ConhecidosA/T/R/C/
ReopenAI/eoutrosHmanuaisAI,1Hativa no máximo. ExcluirtransfersemH,assumeAIsemH,reopenNOVO
WAITING(autocriaH)/auto/capturas/reservas/dispatch/unknown/gaps/overbudget; preservarwhole.
NovoH nasceapenasAIaberta semHativa. Reopen partequalquermodofechado, NOVOmodeAI eassigneeNULL.

FonteControlCase está correta/inalterada: transfer criaN.created=updated=T.occurred/RootNN/
HNULL/unread/deduptransfer:EventUUID:membership:targetUUID; NÃO trocaH.assigned/status.
H.alvooriginal=Ehandoff.target permanece, Root.assignee mudaA/T. InboundnotifyusaHoriginal
ou broadcast, mesmoassigneeRootdepoisT. Não modificarprodutor nem inventarlegacyunbound.

```mermaid
stateDiagram-v2
    [*] --> IA
    IA --> Espera: encaminhar (H)
    Espera --> Humano: assumir (A)
    Humano --> Humano: reassumir ou transferir (A/T)
    Humano --> IA: devolver (R resolve H)
    IA --> Fechada: fechar
    Espera --> Fechada: fechar e resolver H
    Humano --> Fechada: fechar e resolver H
    Fechada --> IA: reabrir explicitamente em IA
```
Fechamento conserva modo/assignee no fato; helper guarda esse modo para previous_mode da
reabertura, não presume modoanteriorAI. Nenhuma role/statusatual doautor retrolevaautoridade
histórica; atores/targets precisamMember/Userpróprios/FKs/rawAuditquandoexigido.

## Dois helpers novos, semciclo

1.handoff_manual_history_reduce(history conversation_events[], require_started boolean,
assessment timestamptz) IMMUTABLE/TABLEcom saída tipada interna porEvent válido:
event_idUUID,control_versionINTEGER,handoff_event_idUUID(afiliaçãoHativa paraA/T/R/C e
própriaHno nascimento),active_handoff_event_idUUID(estadoAPÓS),resolved_handoff_event_idUUID
(sóR/C),closedBOOLEAN,modeTEXT,assignee_membership_idUUID. PodeusarWITHRECURSIVEouarrays
locais, nãoSQLDML/temp tables/typesgenéricos. Emite ZEROlinhas sequalquerinputinválido,
nunca prefixoparcial de inputdefeituoso. Contiguidade/IDsúnicos/timefiniteordem<=assessment/
shapeactor-target-reason/modos/assignee/1Hativa/budget<=100. require_startedTrue exigeS1
Started/prevNULL/newAI/actor-target-reasonNULL; false iniciaH2prevAI sobprovaexternaownEpoch
antesaceitarhistóriaopaca2..N. Caller validaescopoTenantRootouMarkerEpoch, nãohelper lêDB.
HreasonpodeNNoriginalouNULLapósredação; Sourceexigiráh.reasonNN=e.reason antesretirada.
A:WAITING→HUMANactor; reassumeHUMANsomenteactor=assignee,Hativa;T:HUMAN→HUMANtargetNN
!=assignee,actorNN,Hativa;R:HUMAN→AIresolveH/assigneeNULL;C:open→closedpreservemode/
assignee,resolveHseativa;Reopen:closed→openAIassigneeNULL/semH. H:AIopen→WAITING/assigneeNULL.
2.handoff_manual_history_audit_matches(a audit_events,e conversation_events,
expected_actor_user UUID) IMMUTABLE/bool. Provaapenasfato/rawJSONObject:tenant/action/
actorMembership/timeiguais/EactorNN/Auser=expectedNN, rawjson_each countstrings/decoded
uniquekeys/expectedJSONH1ifTargetNULLouH2ifNN/T2targetNN/A-R-C-Reopen1control_version.
NãoJSONBnormalizaantesrawcheck. CallerprovaMemberUser/FKpróprio/subjectRootouCER eambiguidade;
helpernãoconsultaRoot/Source/roles/clock/DB. Campos inalterados/nenhumpayloadcopiado.

DAG: Source→reduce/raw; coverage/absence→relações/própriacadeia→reduce, NUNCA Source ou
keysstatepara coverage; terminal/witness→absence+reduce; CER→terminal/witness/raw;
Auditprefix→reduce/raw eopaque→witness. NãoSource↔Snapshot/EpochComplete↔terminal cycles.

## Doze OIDs e compatibilidade

PreservarOID/assinaturas/retornos/volatilidade,backups exatos prefixohandoff_history_0066_:
1.handoff_content_live_source(uuid,uuid,timestamptz)STABLE/TABLE3;
2.handoff_content_group_covers_sources(R5,Epoch)STABLE/bool;
3.handoff_content_group_is_absent(R5,Epoch)STABLE/bool;
4.protect_handoff_content_retirement()VOLATILE/trigger;
5.protect_handoff_content_event()VOLATILE/trigger;
6.handoff_content_receipt_is_terminal(R5,Epoch)STABLE/bool;
7.contact_handoff_opaque_witnesses(R5,Epoch,uuid)STABLE/TABLEevent_id;
8.conversation_content_is_protected(uuid,uuid,timestamptz)STABLE/bool;
9.contact_erasure_snapshot(uuid,uuid,timestamptz)STABLE/TABLE13;
10.contact_erasure_audit_subject_field(audit_events,uuid,uuid,timestamptz)STABLE/text;
11.conversation_handoff_audit_proof(audit_events,timestamptz)STABLE/TABLEcanonical,parent_ended;
12.conversation_audit_is_target(text,text)IMMUTABLE/bool (confirmarvolatilidadecatálogo).

Source primeiroRETURNQUERYbackup0066/IF FOUNDRETURN, demaisbranches/helpers/terminal/
rawCER preservamlegadosR90–99 por delegação quandoforma antiga, incluindoREADUNREAD/
originais eNlate/dirigidos-broadcast/otherassumer/R3-4-5. NãoalteraroutrosOIDs, wrapper
conversation_audit_is_canonical/parent_endedjádelegamdinamicamenteaoProof, reanchorhelper
contact_handoff_event_can_reanchorjáusaWitnessdinâmico e genericJSONinvariância, remover
CERjáDISTINCT(event,epoch); locksources/EpochComplete/Identityguard/TRUNCATE/Sourceguard
permanecemcorpos literais comhelpers públicos fortalecidos. Se descobre inevitáveldelta
extra, comunicar eajustarartefatos antes editar, nãoesconderdesvio.

## Source TABLE3 e bijeções

Carregarcadeiacompleta1..N/Rootclosed/controlVersionN evalidarfinalmode/assignee/closedAt/
createdAt/started/finite/updated<=assessment. Matchúnico todosH.uuid↔Ehandoff(manualactorNN),
mesmotenantRoot/reasonnonempty=E.reason/summarynonempty/created=E.time/assignedORIGINAL=E.target,
statusresolved/resolved_at=updated_at=primeiroR/Crespectivo/time-actor. Mesmo reason/time/
actor nãoédesempateporUUID; cadaH/E precisaúnica correspondência. FinalHnãoéâncoraparaHantiga.
H.latest_message_at=maxM.received deIcanônica/Key próprio processadaatéresolver. Compare
corteestrito(<resolver) einclusivo(<=resolver): empatequealteramax preserva, nãoinferirordem.
OrigemsanaseMessage/Inboxcanonical0046eprópriaschaves, sem novo campoSnapshot. Legados
Fonte0066 mantidos exatos emdelegação e não sofremrestrição nova deempate.

UniversoNwholeRootOUtodosH, jamaisLIMITsubconjunto. Cadaparticipanteclassificaemorigemúnica:
- Horiginal:N.handoff=H/RootNN/created=H.created/deduphandoff:H:membership:recipient;
  HtargetNNexigerecipientoriginaltarget, broadcastpermiteMembersprópriosdistintos.
- Hlate: mesmaH/Root/deduprecipient, Hcreated<Ncreated<=Hresolved, I.processed=Ncreated/
  M-I-Keycanônicos/I.received<=Hlatest; Horiginaltargetcontinua (nãoRootassigneeT).
- T: N.handoffNULL/RootNN/created=T.time/deduptransfer:T:membership:T.target/recipienttarget;
  TafiliaçãoHvemreducer, R5ancoraH.uuid/Ehandoff.id, nãoHfictícia oueventT no R5.
TodoHao menos1original; todaT exatamente1Nprópria; recipientpodeapareceremH eT porque
origens/dedupsdistintas. READR93/unreadR97/clocksantesassessment/raw-NreservationrefsNULL/
in_app/Keyspróprias eoutrosguardsinalterados. Nenhumreadfictício ouR5fieldnovo. Emitir
Nordenadopornotification_id comH/Einequívocos,somenteapósvalidartodoRootcohort.

ManualAuditsH/TexigemfatoscanônicosprópriospresentesatéCER, sembanirtodasas outrasH/TdoRoot.
DemaisA/R/C/Reopenaudits podemter sidoretiradaslegitimamente enquantoRootviva; nãoexigir
presença. Quandoexistem, provarawfacta.Event/MemberUser semrolecurrent. Dados/Audits
extras automáticos/ambíguos protegem; não confundir eventos diferentes sópornome/clock se
revisão/IDdistintosprovados. OutboxreferênciaaQUALQUERN/H/Event2..NinclT-Reopenbloqueia,
tantoantesSourcequantoProtectedpósR5, semEXISTSirmãovazio ocultaroutroref.

## Cobertura Epoch antes de qualquer chave

R5mantém5UUIDs/PKN/duasFK/3índices; muitosH/E nomesmoEpoch comH↔Ebijetivos/Nunique,
nenhumsharedH/Eemepochoutro ououtroTenant. BEFOREcadaR5validaSourceinteiro/NEWmembro/
pendingEpochrecordedfixo, permitindooutrosHdomesmoEpoch masnenhumconflitoH-E/epoch/tenant.
coveragehelpersemSource/keyState exigebijeçãoALLNliveRootOUallH→ALLR5Epoch eALLHlive→R5H/E,
semextraRootOnly/foreignScope. PartialumHinteiro semrestoEpochcontinuaFALSE, nenhumkeyretire.
AFTERsóarmaquandoEpochcompleta: umUPDATEtodosN+DISTINCTH/expectedN+H ou0játodosretired;
multirowAFTERrepetidoidempotente. Identityguard existenteusacoveragehelper epermanece
proteçãoSQLdireta. SourceaceitaallKeysactive OU allKeysretired+coverageownpending, nuncamisto.

absencehelper exigeALLR5EpochcombijectiveH/E, todasN+Hkeysretired/globalausênciaHN e
allEhandoffpertencentesàcadeia2..final doEpoch. NãoRootSource/Role/recursion ouauditsatuais.
TerminalLIVEverificaStarted1+cadedados/contextoEpoch e witnessopaco2..N; terminalOPAQUE
Started1jáapagado,CERownpending-final/markers ecadeia2..N, semrecriarRoot/time.Todoscontroles
2..NcomoWitnessúnicos, nãoapenasH2/A3/R4/C5; CERmoveDISTINCTE-EpochantesdeapagarS1/3Roots,
mesmaordemUC/contagensCER14/Event12/Epoch/Messagekeys. CKSubjectalargaopaque tiposde
H-A-R-C para H-A-R-C-T-Reopened/ReasonNULL (sóCHECK,no colunas/FKs novas).

GuardEvent congelaqualquercontrole>=2apósH2visível, independentementeR5noutrasnapshotRR,
permitindosóredaçãoHreasonNULLdeltaúnicasobpendingownEpoch e reanchorcanônico. Tentativa
oldRRdeeditTestemunhafuturaT/Reopen ourestaurarH/Nretiradobloqueada antesdealterarhistória.
Semdisablingtriggers/clockforjado/guardbypass/stamp. ERAuditremap: SubjectFieldaceitaH/T
próprios eoutrosknownfacts viahelper, SnapshotreconheceTODOShandoff/transferred nosR5Epoch
semoldcountH=1/banallothers; semcadaR5duplicarcountE. SourceguardsH/N/deleteRowexistentes
funcionamT.rootNN/HNULLpoisvalidamporN.id; nãoalteraroutroOIDapenasporconveniência.

## 45º fato de auditoria e impedimentos antigos

conversation/transferred adiciona45ºpar,42anteriores+originalpurge+handoffpreservados.
TlivecanônicaimediatamesmoRootopen/provaPrefixoS1..T queindependeH/Ncurrentmutable/papel/
CER/R5; Hlivequalquerrevisãocomprefixoconhecido, não sóH2. ParentEndedfalseatéCERcompleta.
Prefixo próprio cortaemEventversão, controles posteriores nãoinvalidamoldReceipt/hold.
RawH1/2,T2,A-R-C-Reopen1 decodedunique/strings/MemberUser/time.SubjectnormalizadoUUIDsem
CASTinseguro.PósCERdedupEventUUIDantescountambiguity, reverOwnEpochtypedwitness/coortes
semexigirAuditirmãpresente. CanonicaloldassessmentnãoexigeERtime<=oldrecorded; remoção
ParentEndedrequerERtime<=assessmentatual. Mesmos5Receipt/2AuditKey/10Hold/12calUTCmonths.

## Três arquivos de infraestrutura

handoff_retention.py sourcesordered0..100N/uniqueN/H→E eE→Hconsistentes(muitospares),
saveglobalPKNinalterado; content_retention.py ALLR5EpochvalidauniqueN/bijeçãoH-E/scopetenant
+epoch/limit→DELETEALLN(t,Root,IDs;TnãoexigeHfield)RETURNINGexactset→DELETEALLHunique
RETURNINGexactset→UPDATEALLhandoffE.reasonNULL1xRETURNINGexactset. Não loopdeleteHporN,
nãodeletarTEvent.Modelmodels.py CKSubjectinclT/Reopen. NenhumDomainPortCaseDTOCLIexport
querymapper/produtorchange. Mapper/exportopaque jáfiltram/rejeitamRootNULL econtinuam.

## Manutenção e rollout de dados

UP/DOWNRC/fullsuperset0066AEXNOWAITANTES qualquerDDL. ÚnicodeltaschemaCHECKSubject,
12publicOIDs/backups+2helpers,zeroDMLnegócio/backfill/tabela/coluna/índicenovo. DOWNpreDDL
recusaqualquerR5queNÃO cumpraformaexataTerminal0066(originalshape3/4/5), novosopaqueT/Reopen,
unknown/orphan/colisão ouhistóriaT45Receipt/HoldantesR5 (joinReceiptAuditvivotransferred,
independentedeNcurrent; apósCER/R5 jádetecta). Nãousar apenasversion>5: S/H/A/T/C e
S/H/C/Reopen/C têmtamanho5 e são incompatíveis. PreservarTODOSlegados0066inclusiveplural
originais/tardios/READUNREAD/otherassumer/live-opaq (0066nãoé0065; DOWN0067permitelegado
0066plural). Restaurarcorpos/OIDs/CHECKexatos/dropbackups/helpers emordem. Nãoremoverhistória
paraDOWN/nãostamp. Sourcevivo newhist semreceiptspermitevoltar0066protected, salvoTReceipt.

## Provas e cadência

Root+SQLExtraalto default2/arquivo0067sóaux, root3infra/mainPG; auxiliar_migration.py só
apósSQLfreeze, rootúnicoDB/check/test/Git. 28novasobrigações. Casosreaissubstanciais:
S/H/A/T/R/C/Reopen/H/C(v9,múltiplosH); S/H/C/Reopen/C(v5semA/R); S/H/A/T/C(v5novo);
reassume+multipletransfer+Nlatecanonical/destinatáriosrepeteentreorigens, rolesdisabled
posteriores. Source0066protege/newretira→CERfatos2..Núnicos/countN→cadaAuditown12mo;
HantigalastMmenorRootlastMdepoisreopen prova cortepróprio. RealTproducerNroot-time-dedup/
Horiginalinalterado/recipientJWTAdeniedBallowed, semFakeproducerfix.

PureReducerPGvirtualtypedarrays+rawAuditmalformed(JSONdecodeddupe/numeric/extra/clock)
podemverificarinvalidprefix/genesis/transitions/time/overbudget/gaps, classificarcomo
funçãoPGvsprodutorreal.Semasserçõesquemeramenterepetemcódigo. AmbiguousHmapping/timecut,
TsemH/reopenWAITING/priorHcut/extraN/outboxT-Reopen/hold/reserva/capture/exportpreservamwhole.
PartialR5firstHcompletonãoretirekey/deletenFonte; directkeySQL/partialCOMMITrefusam;
bulkallEpocharmaH+Numaúnica, failedCOMMITcancelcyclescontentCER/oldRRT-Reopenedit+identity
restore/realJWTwaitTenant404/45AuditHoldprefixantesR5oldrecorded/fiscalguards conformeimpacto.

Migown0067:12OIDs/backups2helpers/fullcatalog/schemaCHECK-only/zeroDML/alllegacySource
andR5v3-4-5singleplural0066compat/RCNOWAIT2ways/UPDOWNlive/newhistoryDOWNlive-opaqrefuse/
newshapev5 eTReceiptopenantesR5refuse/finallyhead. Críticosantescorepush. Complementofocal
único oldR99newcoordinatorR100/8JWT/architecture/static/deps/dev0067normalUPcheck/API/
4CLIreadonly/coldFK297. Reusarcríticos/semfullrepo/testdocs/mutatingdev/deploy/provider.
DocsBASE252apósgate→convergeatélimpo→fechoUS54→próximo017elegível. D04/fiscal/reservas
específicas/backup/FE/018G1/017parcialmantidos; nãochamarwholeIMP017ouprodcompletos.


## Refinamento de preflight antes de código

AntesR5 não sóT45: Handoff emrevisão>2tambémganhacanonicalnovo. DOWNdeveconsultar todo
ReceiptAuditligadoaAuditVIVOactionH/T: subconsultaescalar dobackup0066
conversation_handoff_audit_proof(a,receipt.recorded_at).canonical IS NOT TRUE recusa;
zeroRowsT viraNULL/refusa, H>2ouH2quenãoseriamprovadossob66refusam,H2legadoaindacanônico
passa. HoldFKcobreactive/released/oldrecorded.AuditapagadoapósCERtemR5newshapecapturada.
ParaR5OPAQUE não basta backup deTerminal66, pois ele chama WitnessPÚBLICOdinamicamente.
ExigirexplicitamentebackupEXATO0066 de contact_handoff_opaque_witnesses, grupoúnicoH/E
porEpoch/shape/checkantigos. LIVEpodeusarTerminalbackupcomgrupoúnico+shapelegado. Ambos
mantêmlegado0066pluralREADUNREADoriginais/tardios; nenhumCurrentN/RoleparaDOWNhistórico.
Reducer validadotodomaterializadoantesemitir, nuncaRETURN NEXTincrementalseinputposterior
inválido deixa prefixo aceito. NenhumOIDextraidentificadopeloSQLpeer/zerocódigoatéfreeze.


## Limite histórico do próprio Epoch

TerminalidadeLIVEusa somenteEventprefix2..Epoch.control_version (Started1seexistente),
nãoRoot.control_versionatual; controleslegítimos posteriores nãoinvalidamoEpochconcluído.
A fronteiradoprimeirocorte implicaCERnovaforma somentequandoRoot.ctrlaindaéocorte
comprovado/semnovoHcut: sehouvecontroleposterior, Snapshotdevenegarconservadoramente antes
qualquerefeito emvezdeaceitarCERedeixarguardfalharnomeio. Composiçãoatravésdecortes
anteriores érecortefuturo; nãoapagarTime/Epochantigoparatorná-locompatível.
Legados0066 mantêmrotasantigas, inclusivecleanupdecontrolesconhecidosposterioresque
nãoeramtestemunhasdeseuEpoch. GuardDELETEprecisapreservarexceçãoCERPENDING/RClegítimapara
não-testemunhasdeseucortelegado, emvezdeproibirtodos>=2semexceção. UPDATE/restauração
seguecongeladaapartirH2visívelmesmoRRsemR5novo. TodaWitnessprópria deEpochnovo/antigo
continuaimpossívelDELETE, sóreanchorcanônico sobCERPENDING; prefixo2..EpochNimutável.
AdicionarPGfocal queEpochpermanecevalidodepoisreopen/closelegítimos eSnapshotnewshape
protegeforaocorte, comlegadoreusado.SemnovoOID/campo/policy;éfronteira jáprimeirocorte.


## Resultado da implementação US54 — 26/11/2026

Core `031b782` e gate `1dbb47d` publicados e confirmados em main. Os 65 críticos e 23
complementares passaram: 88 distintos, zero skips. Incluem 14 entradas virtuais tipadas
de funções PG, sem tratá-las como produtores reais. O primeiro fluxo encontrou um alias
SQL em conflito; a correção foi reaplicada por DOWN/UP normal no banco sintético e os
seis focais passaram. Catálogo/12 OIDs/backups exatos/2 ABIs/CHECK único/zero DML/RC-NOWAIT,
legados 0066 live e opacos, novas formas v5/v9 e recibos H8/T4 antes de R5 foram provados.

Ruff/formato 1.097 arquivos, mypy 1.029 e 131 dependências PASS. Dev/test em 0067, check
sem operações, API fria 200, quatro CLIs somente leitura e FKs frias 297 PASS. BASE252
registra o resultado; convergência `2c015fa` e fecho US54 concluídos.
O escopo e as exclusões deste contrato permanecem, sem mudança de prazos, novas cópias
pessoais ou alteração de produtores. Evidências em [verification](../verification.md).
