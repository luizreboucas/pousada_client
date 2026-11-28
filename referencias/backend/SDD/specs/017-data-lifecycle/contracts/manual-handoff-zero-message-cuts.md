# US57 — cortes manuais sem nova Message (R104)

Speca386b75/BASE257,516FR/428AC/304SC=1248. Contexto017/main;raiz../src/tests/migrations.
Python3.12/PG17/Alembic/SQLAlchemy/pytest atuais, nenhuma nova dependência.
0069 implementada89d5c2d/gate57-d2a91af/BASE258; evidências em verification.md.

## Fronteira funcional

Após pelo menos um corte H-bearing concluído COM Message, novo Reopen em NOVOmodoAI,
Hmanual e Close, sem Message/nota/inbound novos. História R101/103 conhecida inteira,
100controles totais/1..100N por corte, original/READUNREAD/broadcast/direct/T com H
conforme produtores atuais. Zero atual só com Source inteira e predecessor real mais
recente concluído; Root.next_sequence-1=último through_sequence. Nenhuma autorização
por ausência de M, nota artificial, primeiro corte sem conteúdo, automação ou novo
modoWAITING. Msg≥1 legadas preservadas; zero pode repetir, e nota/positivo após zero.
180dias da atividade própria(maxEvent Close quando zero),12calmesesUTC por Audit.

## Delta de domínio e consumidor — root, quatro arquivos existentes

1. src/pousada/modules/conversations/domain/content_retention.py:
   Epoch conserva seus dez campos/factories/reconstitute. Ctrl/through intestrito≥1,
   message_count intestrito0..through, inbox intestrito0..message_count; zero implica
   inbox0. Demais invariantes/data/imutabilidade inalteradas. Snapshot recebe somente
   `has_handoff_content: bool = False`, valor puro emRAM, não persistido/exportado.
   Flag é presença de trabalho, não elegibilidade ou autorização.
2. application/use_cases/content_retention.py: earlyempty/already_removed sóse0M e
   semhas_handoff_content. Últimoepoch ordenado(seq,ctrl); retry exato confirma ambos
   limites/removedNN. Flagtrue passa TODASchecagens canonical/protected/deadline/hold/
   reserva/capture/export e salva R5/remove/complete na mesma transação pública atual.
   Nunca criar nota/mensagem ou pularSource; zero conta removed sóapósCOMMIT do ciclo.
3. infrastructure/persistence/content_retention.py: flag por H/N vivos do mesmoRoot
   ou EventH próprio semR5, no mesmo snapshot/tx, sem alterar ABI SQL do snapshot.
   Candidates/counts incluem M OU (predecessorH-bearingcompleto e trabalhoH/N presente),
   seleção coarse não decide elegibilidade. Counts conserva suas cinco chaves; ready
   SQL é autoridade de eligible. latest_epoch ordena seqDESC,ctrlDESC; remove/save
   existentes jáaceitam zeroK/I e chamam remoçãoH/N. Port methods/CLI atuais intactos.
   Predicate SQL privado pode ser compartilhado noadapter, sem abstraction genérica.
4. infrastructure/persistence/content_retention_models.py: duasUQs boundary passam
   `(tenant_id,conversation_id,through_sequence,control_version)` e equivalente
   erased_subject_id; CHECKcounts message_count>=0, demaislimites≥1/zeroInboxiguais.
   Mesmosnomes dos trêsconstraints; FKs/PK/índicesexplícitos/scopeUnique intocados.

Sem novo port method/aggregate/table/column/persistedflag/producer/CLI/HTTP, Model
change sótrêsconstraints. Snapshotfield puro não é nova cópia pessoal. Fonte HN
continuaSource3/R5fiveUUIDs, Event12/CER14/keys existentes.

## Migration0069 — auxExtraalto, quatro OIDs existentes

Arquivo/revision `0069_handoff_zero_msg_cuts.py`/`0069_handoff_zero_msg_cuts`, down
`0068_handoff_history_cuts`. Backups EXATOS `handoff_zero_0068_`. Preservar assinaturas,
OID/retorno/volatilidade dos quatro, zero helper novo:
- conversation_content_is_ready(uuid,uuid,timestamptz) SQL STABLE bool;
- conversation_content_epoch_complete(conversation_retention_epochs) SQL STABLE bool;
- handoff_content_live_source(uuid,uuid,timestamptz) PLPGSQL STABLE TABLE3H-N-E;
- handoff_history_cut_membership(conversation_retention_epochs,uuid) SQL STABLE
  TABLE(event_idUUID,control_versionINT,owner_epoch_idUUID).

RC/full0068ACCESS EXCLUSIVENOWAIT antesqualquerDDL, mesmo locksuperset exato.
4backups+4substituições eDROP/ADD somente3constraints; semDML/backfill/tablecolumn/
FK/type/trigger/extrahelper ou novo parâmetro público. CREATEs individuais paraasyncpg.
Os índices implícitos das duasUQs mudam com as respectivas constraints.

## Quatro provas sem vacuidade ou ciclos

Ready delega exato68 primeiro. Novo ramo usa snapshotcanonical/closed/notprotected,
message_count=0/inbox_count=0/through>=1/180days e SourceEXISTS integral. Conserva
hold/reserva/capture/export e todos os gates do body68. Source não chamaReady.
Complete aplica backup68 paraTODOS e, para zero, exige EXISTS R5 do próprioepoch/
tenant e terminal own; ausência de Message/Key/Inbox não satisfaz por si só.
Member nunca chamaComplete/Ready/Source/Terminal/Witness; sórelacionamentos/groupAbsent/
pureReducer67. DAG Source→pastComplete→Terminal/Witness→Member/absence, semciclo;
Ready→Snapshot/Source, EpochINSERT→Ready, Complete não reavalia Source corrente.

Source: delegação exata68 primeiro; estender seu ramo composto preservando R101
origens/autoridades/audits/oldIproof/strict-inclusive/budget/currentcoverage/outboxallrefs.
Todos prefix/sort/past/predecessor/future/pending usam par lexicográfico(seq,ctrl),
não sóseq. Anterior real mais recente, não pular inválido. Currentepoch exato pending
permitido, todososoutros anteriores completos; futuros de parmaior não escondem
markers próprios nem autorizam corte. Admitir M>0 conhecido OU zero REAL semM e
max(past.through_sequence)=Root.next_sequence-1, Ctrl avança e novoH atual integral.
Nada de gap de sequência tolerado até COMMIT; a própria Source deve recusar.

Past.message_count=seq-previousSeq; zero só com owns_events e Ctrl↑, firstpositive
por previousSeq0/through>=1. Todos clocks antigos K→I→ownEpoch/statuspayloadhash/
ausênciaMglobais continuamexatos; zero não cria Inboxnemkeynemorigem deNlate.
Inventory vazio só aceito com key_count0=message_count0 e ownR5/Hnovo; bool_andNULL
não pode liberar outrocut. OldI sóatividade; Nlate exige origem currentI própria.
CurrentN/H com keysallactive OU allretired+ownpendingcoverageigual, parcial nãoaposenta.
ReferênciasOutbox aTODOSoldR5H/N/E eEvents2..N continuam bloqueando antes/depoisR5.

Member: cuts `(epoch.seq,epoch.ctrl)<=(evidence.seq,evidence.ctrl)`, window orderporpar;
lagseq ectrl dos própriosincluídos; seqnão decresce, ctrl não decresce, pelo menosuma
avança. Zero seqempata requermessage_count0/inbox0/ownEvents/Ctrl↑/novoHnafaixa, nunca
nota-only ou primeiroepoch. Positivos exigemdeltaSeq=message_count, notasCtrligualsemH.
Owners continuam faixasdecontroleH-bearing disjuntas/inclusivofinal/≥1Hporfaixa,
zero tem owner próprio, notas não recebem Event. Wholeprefixvalidantesemitir/zeroRows
sequalquerfalha, razões H NULL e R5own/keysretired/HNglobalabsence iguais.
Live aceita apenas NEW.removedAt contra storedpending com todosoutroscamposiguais;
opaque é storedEXATO/movingRootCERpróprio/mixedrowmarkersrange/todosmarkersprefix,
futureowner legítimo não invalidaoldprefix. Último H-bearingCtrl=Root.ctrl paraCERnova.

Terminal/Witness, groupcoverage/absence/identity/source/R5/Event/epoch/truncate guards,
SQLsnapshot/Protected/lockSources, CERsnapshot/SubjectField/remove/reanchor e Audit45
corpos literais inalterados. Peerleitura de0046epochguards/KeyInboxguards/0050CER e
0057R5 confirmouuso deID/snapshot-ready/complete, sempremissa extra≥1. CERordem todosE
→K/Hold→Events→complete preservada; UQopaqcomCtrl permite seqrepetida semcolisão.
EpochCount inclui zero; messageKeyCount não inventa linha. AuditH/T/oldrecorded/TTL
iguais; content_removed com strings'0' mantém shape atual sem novo par/escopo opaco.
Se delta adicional inevitável, refinar SDDANTES de editar outroOID/arquivo.

## DOWN69→68 e preservação de legado composto

AntesDDL recusar QUALQUERepochmessage_count0/inboxincoerente ou seqduplicada por
tenant+sujeito liveRoot/opaqueCER, orphan/scope/retiredkeysemR5/unknownproof. NÃO
recusar múltiplos H-bearing positivos:0068já os suporta. Não provar capacidade68
somente por Terminal/Witness públicos que chamam Member69 transitivamente.
Para novo composto positivo exigir backup68Member EXATO com ownEvent/owner próprias;
para legados67 anteriores admitir provasdiretasexatas67 (LIVEterminal backup
handoff_cuts_0067_handoff_content_receipt_is_terminal; OPAQUEWitness backup
handoff_cuts_0067_contact_handoff_opaque_witnesses) OU backup68Member próprio.
Verificar todosR5/markers/keys/anchors sem pular órfãos. Snapshot/canon atual legado
não deve criar falsa manutenção. Positivos68 dois/trêscortes vivos/opacos e noteepochs
compatíveis devem DOWN/UP sem mudar linhas. Restaurar4corpos/OIDs,3constraints,
dropar4backups emordem, semstamp/apagarhistória/guardbypass.

## Arquivos e provas proporcionais

Root quatro runtimefiles acima; tests/integration/test_manual_handoff_zero_msg_cuts.py;
novo tests/unit/test_handoff_zero_msg_cuts.py e ÚNICAadaptação antiga antecipada:
tests/unit/test_conversation_content_retention.py, tuple inválido(3,7,0,0) passa para
(3,7,-1,0); zero agora válido como contagem, outrasassertions intactas, nova prova
create/reconstitute0/bool-negative-invalid e SQLpositive-domain não é autorização.
Não mudar helpers/fixtures antigos: rootcria producer Reopen→H→Close SEMadd_note em
novoarquivo; reusa start/retire_cut/note_cut/prove_erasure deUS56 quandoassertionsválidas.
Aux0069 e depois SOMENTE tests/integration/test_manual_handoff_zero_msg_cuts_migration.py,
apósSQLfreeze; root únicoDB/test/check/Git. Doisagentes porpadrão, semterceiro.

Críticos antes corepush: zero real/repetido2x seqigual/Ctrl↑ e180before-boundary;
notaapósepositivo posterior/CERownEvent/oldKeysimutáveis/clocksoldI/AuditH-TownTTL;
firstzero/noSources/scope-fakeEpoch/gap/pendingpartial/vacuousCompleteprotected;
wholeR5/keyarmor/currentHNdelete/atomicCOMMIT-cancel-content-CER/twoCycles/countaftercommit;
candidates/statuscounters/idempotence/oldRRforgedrestore/currentJWT/old-currentOutbox/
hold/reserva/export protegem. Distinguir pureDomain/functionPGvirtual deprodutorreal.
Mig69:4OIDs/backupexato/ABI, só2UQ+CK schema delta/0DML/RCfullNOWAITboth;
68protege→69admite; zeros1–2vivos/opacosDOWNrefuseantesDDL; vários positivos68 e
legacy67singlescompat/notas/audithold preservam DOWN/UP; finallyhead. Nenhumstamp.

Complemento único: focaispositivosUS56/legado67, captura existente se pertinente,
10arquitetura agoraexecutadas (Domain/case/modelmudaram), estáticos/deps/dev69normal
UPcurrentcheck/API3x200/cincoCLIshelp-statusreadonly/cold472-398. Nãofullrepo,
repetirdocs-suíte/retentorDev/provider/pago/deploy. DocsBASE258→converge read/appendonly
→fecharUS57→próximo017elegível. D04/conservação específica/backups/FE/018G1 preservados.


## Resultado T530 — BASE258

4OIDs4runtime2UQ1CK entregues, nenhum helperSQL/campo/tabela/portmethod/CLI/HTTPnovo.
Gate57distintos executadosPASS0skip, incluindo seis manutenções comcatálogo completo,
ABIs/backups/corpos/schemaapenastrêsconstraints e índicesimplícitos. UnitzeroFactories
não é autorização: PG comprovou missing/partialR5 ecompositevazio negados. Zero1–2
reais/notes-positiveafter/CERowner/clockaudit/failures/cycles/guards passaram. Nenhuma
falha funcional/DDL nas rodadas críticas; tipagem/imports/formato corrigidos sem
relaxarassertions. Complemento executou arquitetura10atual porDomainCaseModelalterados.
[evidências](../verification.md). Documentação alinhada, convergência `3329844` e fecho US57 concluídos.
