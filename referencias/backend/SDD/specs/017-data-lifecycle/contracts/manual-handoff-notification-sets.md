# US51 — conjunto original de avisos internos (R98)

Spec43480fd/BASE245,1118obrigações. Implementação na raiz pai deSDD:src/tests/migrations.
0065_handoff_notification_sets down0064_handoff_unread_notification. Estado atual0064,
US1–50fechadas; mesmos180dias/12mesesUTC/CLI/lotes. Nenhuma política nova.

## Escopo e Source3

UmHmanualbroadcast/H2.targetNULL/H.assignedNULL, nos3históricos exatos R94–97: S1/H2/C3,
S1/H2/A3/C4 eS1/H2/A3/R4/C5. Assumercandiferir de qualquer destinatário. Provar conjunto
2..100N originais(created=H.created=H2clock), in_app, destinatários distintos/MemberUser
próprios/dedup próprio/reservationRefsNULL, tenant/root/handoff exatos, knownorigins.
Universo é todoN que referenciaRoot OUH, não só interseção válida. Rejeitar todo conjunto
se qualquerN extra/tardio/foreignscope/duplicado/invalidstate/unknown oucount>100; nunca
LIMITparcial. CadaREAD mantémR93:readfinite∈[created,assessment]/updated=read. CadaUNREAD
R97:readNULL/updated=created/createdfinite<=assessment. Mistura permitida, semUPDATEread.
Todos os demais predicados0064 e clocks/180business permanecem; não transformar body
singular em quorum parcial. Pode usar candidato representativo apenas após conferir o
universo inteiro, sem gravarN sintética nem alterar dados. Emitir Source3 uma linha/N
ordenada por notification_id após validar tudo; backup0064 mantém singulares exatos.

R5pendingEpoch usaassessment=recorded_at fixo; considerar0R5/todaskeysactive ou cobertura
exata/própria de R5 e todasN+1keysretired, jamais estado misto. INSERT de R5 intermediário
é transitório na mesma transação: Source completo continua comprovável enquanto keys
ativas, nenhum DELETE é permitido. Não reconstruirN apósEpochhistórica/opaca.

## Oito OIDs e dois helpers necessários

Preservar assinaturas/OIDs/volatilidade/retornos dos oito públicos e backup exato com
prefixo handoff_set_0064_:
- handoff_content_live_source(uuid,uuid,timestamptz) STABLE/TABLE3;
- protect_handoff_content_retirement() VOLATILE/trigger;
- protect_handoff_content_identity() VOLATILE/trigger;
- handoff_content_receipt_is_terminal(R5,Epoch) STABLE/bool;
- contact_handoff_opaque_witnesses(R5,Epoch,uuid) STABLE/TABLEevent_id;
- conversation_content_is_protected(uuid,uuid,timestamptz) STABLE/bool;
- contact_erasure_remove(uuid) VOLATILE/void;
- conversation_handoff_audit_proof(audit_events,timestamptz) STABLE/TABLEcanonical,parent_ended.

Dois helpers SQL específicos tipados R5/Epoch, sem dados novos:
1.handoff_content_group_covers_sources(R5,Epoch) STABLE/bool: bijeção exata de R5grupo
(t,epoch,H,E) com todoNligadoRootOUH, count1..100/semextra/foreignscopes/uniqueN/umaH/E;
sem Source/keys/terminal/RootSnapshot. PendingEpochcomRootUUID do próprioEpoch é suficiente,
semSELECTRootnecessário. Garante que nenhuma redução do conjunto começa comR5parcial.
2.handoff_content_group_is_absent(R5,Epoch) STABLE/bool: grupo1..100, cadaR5exatomesmogrupo/
Nunique, todasN+1keysretired e mesmasidentidades H/N globalmente ausentes; semRoot/Audit/
CER/Snapshot/Source/terminal. Valida também que nenhumR5 externo usa H/E/epoch/identidade.

Guard BEFOREINSERT R5 prova Source3completo/readiness/Epochpending eNEWmembroexato,
compatibilidade de todosR5irmãos com1t/epoch/H/E; SQLmalicioso não criaoutrogrupo.
AFTERINSERT armar keys SOMENTE quando coveragehelpertrue; fazerumUPDATEallN+H e exigir
exatamenteN+1updated ou já todasretired (AFTERmultirowpodeser chamado váriasvezes).
GuardIdentity false→true também exigecoveragehelper (semSource/keyState), para não
permitirUPDATEdireto apósprimeiroR5 reduziruniverso. Preservar outroschecks/locks/oldRR/
immutability/orphanbind/TRUNCATE/deferred existentes. DELETEsources exige keyretired;
partialR5cannotCOMMIT via deferredEpoch proof. Não desabilitartriggers/constraints.

TerminalLIVEpluraleopaqwitness devem validargrupoausente completo antes de darprova;
mesmos2/3/4witnessH2/A3/R4/C3-4-5, ownEpoch, typedcomposite source_row, semcallcycles.
Pode delegar aos backups com projeção deR5representativo somente se novo helper garante
as condições antes garantidas por uniqueH/E/epoch; não delegar para função que contaR5=1
sem adaptação explícita. NenhumDomain/modelEvent/CER14/Epoch/counter/readflag/clock novo.
ContactRemove dedup SELECTDISTINCT(event_id,epoch_id) antesUPDATEwitness, eventos originais
contados uma vez. Auditopaque dedup event.id ANTEScountOVERmatches; dois fatos de IDs
reais distintos continuamambíguos. Livecanonical/oldReceiptHeld/recordedsemreset intactos.
Protectedoutbox deve rejeitar referência a QUALQUER siblingR5/Nid, semEXISTS que aceite
um irmão não referido e oculte outro. Demaisguardas e locksources inalterados.

## Cinco campos, PK e adapters

R5 mantémtenant_id,epoch_id,handoff_id,notification_id,event_id; DomainR5/Source3/ports/
usecase loop jáexistentes. TrocarPK pk_handoff_content_retirements handoff_id→notification_id,
droparUQ uq_handoff_content_retirements_{notification,event,epoch}; manterduasFKRESTRICT.
Criar ix_handoff_content_retirements_{epoch,handoff,event} pares(tenant_id,respectivo_id).
Nenhumcampo/backfill/DML. R5mínimo porN, sharedH/E/epoch; HNkey4igual, N+1keysretired.

Root altera somente três adapters/models:
src/pousada/modules/conversations/infrastructure/persistence/handoff_retention_models.py
PKnotification e índices; handoff_retention.py SourceORDERBYN/0..100sameH/E/uniqueN,
save lookupglobalNidentity/tenantconflict detectado; content_retention.py valida0..100/
mesmot/epoch/H/E/Nunique→DELETEtodosNcomRETURNINGsetexato→DELETEH1→redactEvent1.
Nunca deleteHporN. Sem novosports/mappers/cases/DTO/CLI/Query/authorization. Caso existente
iteraSources e flushR5, depoisremoção; idempotência perN dentroEpoch preservada.

## Manutenção

UP/DOWNREADCOMMITTED/fullsuperset0064 AEXNOWAIT antesDDL; nenhumDML/tablecopy/reenableall/
stamp. Constraints/índices e oito funçõesbackups+doishelpers sãoúnicodelta.
DOWNpreDDL recusa qualquer duplicata nos antigosUQglobaisH/E/epoch, estado desconhecido/
órfão/incompatível ougrupo plural, preserva singulares0064 READ/UNREAD/live/opaq/otherassumer.
RestaurarPK/UQs exatos/indexes antigos/corpos/OIDs eDROPsomente backups/helpers novos em
ordem de dependência. Nenhuma limpeza dehistória parafacilitarDOWN.

## Provas e trabalho paralelo

Root+umSQLauxiliarExtraalto; só0065 primeiro, depois_migration.py pósfreeze. Root serializa
checks/DB/tests/Git e implementa3runtimefiles+mainPGtest+fixtureoptin. Fixturedefault não
muda; adicionarparam explícito que cria segundoMemberATTENDANT elegível ANTEShandoff,
mesmoprodutorreal para2N. Não forjarNnormalizados para positivos. ReadArealJWTouQuery
real, NdeBpermaneceunread;2READ/2UNREAD/mistos nos3flows/100limite seproporcional.

Críticos antescorepush:3flowsprodutoresreais/mistos→180boundaryallcopies/R5porN/keysN+1/
CERfactuniqueCounts/audit12mo; homogeneousREAD/UNREAD e100/101limitsource; partialR5SQL,
prematurekeyUPDATE/DELETE/partialCOMMITrecusados; failedCOMMIT/cancel/cycles/contentCER;
extraRoot-onlyN/outboxreferenceNth/updatedfuture/hold/oldRRsourcebind/restore;
JWTwaitTenant→retirecommit→404/recipientauthoritymantida. Migown0065:8OIDs/backups/twohelpers/
fullcatalog/schemaexpected/noDML/old0064pluralprotected→newSource/singularcompat/
RCNOWAIT2ways/UPDOWNlive eDOWNpluralR5live-opaqrefusepreDDL/legacyread-unreadsingleallowed.

Gatecomplementar único e focal: singulares3flowsREADUNREAD+oldAuditReceipt+8JWTreaders,
arquitetura pois3runtimefilesmudam, Ruff/formato/mypy src tests/deps/dev0065normalUPcheck/
API200/3CLIshelpstatusreadonly/coldFK; reutilizarcríticos semrerun, semfullrepo porhistórico.
Não executarretentormutanteemdev/deploy/provider/pago. DocsBASE246 sóapósgate, converge
atélimpo/publicarconfirmar/fecharUS51/continuar017elegível. D04/fiscal/reservas/backup/
FE/018G1/IMP017parcial mantidos.


## US51 — resultado local BASE246

Core5a515f8/gateda76bd1 publicados e confirmados:59distintosfinalPASS(49PG/HTTP+10arquitetura),
32críticos+27complementares/zero skips/zeroSQLfuncionalfix.2testissuesiniciais recuperadas
(JWTantespulo180dias expira/colunaAuditid); sócasosafetados rerun, XMLs originais mantidos.
3flowsmistos→content/CERuniqueFacts/count3-4-5→ownAudit12mo, homogêneosREADUNREAD,
100retira/101protegewhole/4SQLpartialzerokeyretired/bulkINSERTarmaN+1/saveidempotente,
extraRootOnly/clock/outboxNthantesedepoisR5/hold/failedCOMMITcancelcyclescontentCER/
JWTwaitTenant404/recipientSiblingdenied-ownallowed/oldRRrestore/oldAuditrecordedpreserved.
7migownrevision8OIDs/backups+2helpers/fullcatalog/schemaexpectedzeroDML/RCNOWAIT2ways/
UPDOWNlive, pluralR5live-opaqDOWNrefuse e3legadossingulares0064READ-UNREAD-otherassumer
DOWNcompatíveis. 3runtimefiles/fixtureoptin/defaultsintactos/DomainR5Source3portscaseiguais.
Ruff/formato1086/mypy1020/deps131/devtest0065normalUP/checkzeroop/API3x200/3CLIreadonly/
cold297FKPASS. Nenhumretentormutanteemdev/deploy/pago/provider/provaexterna. Docsreutilizam
gate, T478convergênciad3a146d/T479fecho concluídos;IMP017parcial/decisõesexternasmantidas.
