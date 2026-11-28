# US47 — atendimento devolvido à IA e encerrado (R94)

Spec625ebe7/BASE237,1040obrigações; raízes ../src,../tests,../migrations, main/contexto017.
Mesmo180dias4320h e12mesescalUTC. Nenhuma decisão essencial nova. Implementado no core060d8a0/gate58-bf563e0;
convergência5267dd6 e fechamentoUS47 concluídos.

## Fluxo e contratos mínimos

Terceiro fluxo exato startedAI1→handoffmanualdirigido2→assumed3pelo destinatário→
released4HUMAN→AI→closed5AI→AI. UmaH/umaNdirigida/readfinito entrecreated eassessment
(R93). H.resolved_by=Released.actor; H.resolved_at=updated_at=Released.occurred_at;
H.assigned=Handoff.target=Assumed.actor. Close.actor NN pode diferir; RootAI/assigneeNULL.
H.latest=Root.last e finito<=Release.clock; sequênciaH≤A≤R≤C≤assessment. Isso não prova
categoricamente ausência de entrada posterior; manter todos os guardsSource/Protected
para fontes, inbox, capturas, turns, outbox/dispatch, export/reserva/hold/unknown.

R5cincoUUIDs/Key4/Erasure14/Epoch/sixcounts/Source3 invariáveis. NenhumnovoDomain/port/
case/DTO/CLI/field/counter/mapaRoot/clockpersistido. Eventmodel existente sóCHECKsubject:
acrescentar released no ramo opaco convNULL/markerNN/reasonNULL. Domínio/mapper/export
mantêm regra viva/negação opaca. QuatrotestemunhosH2/A3/R4/C5 próprios noEpochR5;
Started1 sai naerasure e event_count=5 original, semconverter emquatrocontados. Reâncora
RC commixedwitnesses existente; cada fato verifica ownEpoch/não confundirhistóriaviva.

## Cinco OIDs e helper puro

0061_handoff_release_retention/down0060_handoff_late_notification. PreservarOID,assinatura,
volatilidade/retorno e backups exatos com prefixo handoff_release_0060_:
- handoff_content_live_source(uuid,uuid,timestamptz) STABLE/TABLE3.
- handoff_content_receipt_is_terminal(handoff_content_retirements,conversation_retention_epochs) STABLE/bool.
- contact_handoff_opaque_witnesses(handoff_content_retirements,conversation_retention_epochs,uuid) STABLE/TABLEevent_id.
- protect_handoff_content_event() trigger, preservarvolatilidade.
- conversation_handoff_audit_proof(audit_events,timestamptz) STABLE/TABLEcanonical,parent_ended.

Únicohelper novo handoff_release_chain_is_canonical(handoff conversation_events,
assumed conversation_events,released conversation_events,closed conversation_events,
assessment timestamptz) RETURNS BOOLEAN LANGUAGE sql IMMUTABLE. Puro: sóinputs,
COALESCEfalse, quatroIDs distintos, tenantNNigual, tipos/revs2/3/4/5, atoresNN, handoff
AI→WAITING/targetNN, assumed WAITING→HUMAN/actor=target/targetNULL/reasonNULL,
release HUMAN→AI/targetNULL/reasonNULL, closedAI→AI/targetNULL/reasonNULL, clocks
finitos eH≤A≤R≤C≤assessmentfinito. H.reason é comparado aoH vivo antescleanup,
ouNULL nos chamadores terminal/opaco, nãoimporNULL nohelper. Scopeconv/marker e
contagemexataficamnochamador; CTEwitnesses adiciona `event AS source_row` para passar
linha tipada de conversation_events aohelper (nãoRECORDanônimo). Purehelper não consultaRoot/R5/roles/audit nemclock.

Branches3/4 delegam aos backups exatos, mantendoR93/pendingEpoch.recorded_at fixo.
Ramo5 Source reaproveita integralmente o predicado vigente, adaptando somente controle,
joinReleased/Assumed e resolução/Root/latest. Podeusar cópia literal validada por
needle+cardinalidade em vezreimplementar/relaxarguards. Terminalvivo5 provaR5/Epoch,
4eventos/reasonsredacted/exactscope/keysretired/globalHNabsence/finiteEpoch; não exige
Rootatual nemlookupcircularSource/Snapshot. Terminalopaco usaOpaqueWitnesses.
OpaqueWitnesses5 mantém provas vigentes CERpending/completo/ownR5/keys/globalabsence/
mixedreanchor e contagem4, aplica helper comassessmentEpoch.last_activity_at. Ramos
3/4 delegados. Snapshot/removal/CERguards/epochcomplete/completedSources existentes já
chamam esses públicos, semalterar interfaces, contadores ououtrosOIDs.

Eventguard preservaexatamenteopaque/reanchor branchR91; H.reasonredaction delta3
somenteEpochpending/R5/provaFonte completa. CongelarReleased4porH2+Assumed3mesmoantesClose5; congelarClosed5porH2/A3/R4 mesmo
semReceiptvisível (snapshotRRantigo), sem impedirredação/reâncoraprovadas naoperaçãoRC.
Não usar visibilidadeR5comoúnicaguard de manutenção deâncoras.

Audithelper extensão apenas allowlist interna inclui released; mesmos rawJSON strings,
unique decodedkeys/UserMembership/ownEventclock/rev/sujeito, canonicalassessmentantigo
semexigirCERtime<=oldassessment eparentended atual. RamoopacoReleased agora4witness;
ramosvivos3OIDs atuais delegados e44pares inalterados (released jáeraorigemconhecida).
Não exigir presençaAuditoriaReleased emSource/livecadastro: poderia ter sidoretirada
legitimamente aos12meses comRootvivo. ManualAudit continuaobrigatória atéCERcomplete;
outrasauditorias não são fontespositivas da prova.

## Manutenção e ordem

RC/fullsuperset0060ACCESS EXCLUSIVENOWAIT antesqualquerDDL; cinco backups/body/OIDs
exatos, umhelper eALTERsomenteCHECKsubject, zeroDML/backfill/novacoluna/PK/FK/index.
DOWN antesDDL recusaR5cujoEpochausente/oucontrol_versionNOTIN(3,4), eopaqueEventReleased
markerNN. PreservarR5v3/4inclusiveopaco sem bloquearEpoch5 alheio semR5. Falta de
prova/R5emkeyretiredambígua devepreservar história; não limpar/dropar/stamp. Restaurar
cinco corpos/OIDs/CHECKanterior eDROP sóhelper/backups. Normalroundtrip para0060 com
históriav3/4 continua válido;0060DOWNsubsequente mantém própria guarda conservadora.

## Implementação, provas e fechamento

Root+auxiliarSQLExtraalto, semterceiro: auxiliar só0061 e depois_migration.py autorizado;
root únicoDB/checks/Git e modelCHECK+mainPGtests, fixtureoptin sóseprecisar produtorreal.
Tests main: fluxorealrelease/close/readearly/late, twoactorslegítimos, before180→boundary
retiraM/I/H/N/reason/R5/Key4/Epoch, US44erasure4opaques/5event_count, US45releasedAudit
own12mo/priorreceipt/siblingalreadyremoved. Negativoscronologia/atores/modes/extraEvent/
unread/extraN/auto eguardsreserva/capture/export/hold; failedCOMMIT/cancel/twocycles/
oldRRanchorfreeze/HNrestore/crosstenant. Reusar guardslegadossembroadenallrepo.
Migrationtest: exact5OIDs/backups/fullcatálogo/onlyCHECKdelta/zeroDML/UPDOWNliveeopaque
legacyv3/4; old0060v5Sourceprotected→newSource3, RC/NOWAIT2sentidos/preDDL eDOWNhistory5
refusedintact. Isolarprópriarevisão/finallyhead noshistóricossóseafetados.

Críticosantespushcore; gatecomplementar único proporcionalR90–93, readers/cadastro/audit/
arquiteturaafetados; Ruff/formato/mypy src tests/deps/devhead0061check/API3x200/3CLIs
helpstatusreadonly/coldFKs. Nenhumretentormutanteemdev/fakecomoprodução/deploy/fornecedor.
DocsBASE238sóapósevidência; converge readonly/appendcorreçõesatélimpo/fecharUS47/seguir
próximoelegível. IMP017parcial/D04/fiscal/reservasespecíficas/backup/FE/IMP018G1mantidos.


## Resultado local — BASE238

32críticos+26complementares=58distintosPASS/zero skips,48PG/HTTP+10arquitetura.
Provas reais confirmaram os três estágios, autores distintos, fonte sem auditoria de
release já retirada legitimamente, ownAudit opaco, oldhold/receipt, quatro testemunhos/
contagem5, falhas de commit/cancel/disputa/oldRR, manutenção e compatibilidade v3/v4.
Somente formatação e ajustes nos testes durante integração; nenhum fix funcional SQL.
Ruff/formato1074/mypy1012/deps131/dev0061/check/API200/3CLIreadonly/cold297FK passaram.
Documentação usa este gate sem repetir suítes. T446convergência5267dd6/T447fecho concluídos.
