# US48 — assunção por outro membro autorizado (R95)

Speca3ba3c6/BASE239,1058obrigações; raiz../src,../tests,../migrations, main/contexto017.
Implementado no core6607c89/gate43-328d1bf; convergência1720f9e/fechoUS48 concluídos.
Mesmos180dias e12mesesUTC. Apenas dois históricos conhecidos comA3.actor diferente
ou igual aH2.target: fechamento humanoC4, ou devoluçãoR4 eC5. Demaisfontes protegidas.

## Papéis e mínimos

H2.target=H.assigned=N.recipient original permanece obrigatório; Ndirigidaúnica/read
finito atéassessmentR93 e updated=read. Assumed.actorNN/FKmesmotenant pode diferir.
V4 RootHUMAN.assignee=Assumed.actor, HresolveClosed.actor/time. V5 RootAI.assigneeNULL,
HresolveReleased.actor/time eCloseautorindependente; helper4events/clocks iguaisR94.
Não exigirResolver=Assumer ou papéisatuais dos autores; produtores jáautorizamfatos.
Assumir não transfereN/read nem concede acessoaoassumer; JWT/recipient/currentfence
inalterados. RecibosR5/Key4/CER14/Epoch/Source3/contadores/Domain/model/port/case/DTO/CLI
inalterados. V4trêsopaques/event_count4;v5quatroopaques/event_count5. Nenhumdado novo.
ManualAuditobrigatóriaatéCER; ownAuditAssumed eoutroscanônicos independem deirmãs.

## Quatro OIDs, nenhum novo helper

0062_handoff_other_assumer/down0061_handoff_release_retention; preservarOID/assinatura/
volatilidade/retorno de4 públicos, backups exatos prefixohandoff_assumer_0061_:
1. handoff_content_live_source(uuid,uuid,timestamptz) STABLE/TABLE3.
2. handoff_release_chain_is_canonical(4conversation_events,timestamptz) IMMUTABLE/bool.
3. handoff_content_receipt_is_terminal(handoff_content_retirements,conversation_retention_epochs) STABLE/bool.
4. contact_handoff_opaque_witnesses(handoff_content_retirements,conversation_retention_epochs,uuid) STABLE/TABLEevent_id.

Sourcev4 deriva corpoexato handoff_release_0060_handoff_content_live_source (R93incluído),
selecionando explicitamenteRoot.control_version4; trocar sóRoot.assignee=H.assignedpor
Root.assignee=Assumed.actor eAssumed.actor=H.assignedporAssumed.actorNN. Demaisbranches
delegam backup0061públicoatual. V5delegado chamahelperpúblicoque troca sóigualdade
Assumed.actor=Handoff.target porAssumed.actorNN; todasoutrasprovasR94literais.

Terminalnovo branch sóliveEvidence4 derivadafolhaexata
contact_handoff_0057_handoff_content_receipt_is_terminal comAssumed.actorNN, demais
provasinalteradas/semRootlookup. Outrosramos inclusiveopaque4delegam backup0061;
encadeamento terminaemOpaqueWitnesspúbliconovo, semSource/Snapshot/CERcompleteciclo.
OpaqueWitness4 deriva handoff_release_0060_contact_handoff_opaque_witnesses, scope4 e
Assumed.actorNN; UNIONdelegabackup0061 paraothers (v5usahelpernovo). MesmoownR5/CER/
marker/mixedRC/count3or4/clocks/keyretired/globalHNabsence/NULLreason, nenhumalookup
currentRoot/auditirmã/currentRole/clockadicional. Folhaslegadas permanecem exatas.
Validar needles/cardinalidade via pg_get_functiondef/prosrc, não reimplementar guards.

NenhumaalteraçãoCHECK/schema/PK/FK/triggers/model/R5/retainer/queries/export/auditpairs.
Guard0057A3/C4 e0061R4/C5 jáfreeze porH2/Assumed3semReceiptvisible, reâncoraRCsomente
provaexata. Snapshot/removal/terminal/wrappers deauditoria usamOIDs públicos atuais.

## Manutenção e verificação

UP/DOWNRC/fullsuperset0061ACCESS EXCLUSIVENOWAIT antesDDL;4backupsexatos, somente
CREATE/REPLACE/DROPfunctions, zeroALTERTABLE/DML/backfill/newhelper/persistedclock.
DOWNantesDDL verifica cadaR5contra próprioEpoch/t eH2.id=R5.event. V3exigeH2targetNN,
semA3necessário. V4/v5exigemH2targetNN eA3actorNN iguais, exatamenteumdecada noescopo
live(t,conversation,markerNULL)ouopaque(t,ownEpoch,conversationNULL). Ausência/ambiguidade/
revisão desconhecida ou retiredKeysemR5preservam história viarecusa. Assimpermite todos
legadosv3/v4/v5sameassumer, inclusiveopacos; recusa novaassunçãodiferente járetirada,
sem usarRootMap/currentRole ouapagarrecibos. FontevivasemR5podevoltar0061/protegida.
Restaurar4corpos/OIDsexatos/DROPsó4backups. Nenhumstamp/limpezadehistória.

Root+SQLExtraalto, auxiliar somente0062/depois_migration.py; root mainPGtests semapp
runtimechange, todosDB/check/test/Gitserializados. FixtureabertaH2(assumeFalse/unread/
closeFalse)+segundomembrorealATTENDANT; realAssumeB→C4 ouReleaseA→C5, readoriginalA
before/after. Before180→retireall→CER3/4witnesscount4/5→ownAudit12mo; loginJWTBnega
POSTNoriginal/GETnãoincluiN; Areadapós180liberaimediatosemreset. Impedimentos/extraN/
extraControl/clock/actor/partial/failedCOMMIT/cancel/cycles/oldRR/tenant conformeimpacto;
reusar invarianteslegadasliteralmenteinalteradas, semmirror-tests.
Migrationtests:4OIDs/backups exact/fullcatalog/zeroTableDDL-DML/old0061Sourceprotected
vsnewTABLE3/normalUPDOWNlive+sameassumerR5v3/4/5opaque eDOWNotherassumerv4/5refusa
livepósR5eopaqueantesDDL, RC/NOWAITambossentidos/finallyhead. Críticosantescorepush.
Gatecomplementar únicoUS43–47/readers/arquiteturaafetados/Ruff/formato/mypy/deps/
dev0062check/APIfria3x200/3CLIhelpstatusreadonly/coldFK, semretentormutanteemdev/fullrepo
rotina/docsrerun. DocsBASE240→convergeatélimpo→fecharUS48→próximoelegívelSpecKit.
D04/fiscal/reservasespecíficas/backups/FE/IMP018G1/017parcial preservados.


## Resultado local — BASE240

31críticos+12complementares=43PG/HTTPdistintosPASS/zero skips. Fluxos v4/v5 reais
com autoria da assunção distinta e leitura original, inclusive após180dias, conteúdo/
cadastro/auditoria próprios e papel histórico alterado. FailedCOMMIT/cancel/cycles/
oldRR/partial/proteções/Nextra/Rootassignee incompatível e isolamento comprovados.
QuatroOIDs/backup/fullcatalog/esquema exato/zeroDML negócio/RCNOWAIT/UPDOWNlegados3/4/5
opacos e recusa nova história v4/v5 antesDDL. Nenhuma correção funcional SQL na integração.
Ruff/formato1077/mypy1014/deps131/dev0062/check/API200/3CLIreadonly/cold297FK passaram.
Arquitetura10anterior reutilizada, sem recontar. T454convergência1720f9e/T455fecho concluídos.
