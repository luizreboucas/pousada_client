# US44 — cadastro após encaminhamento manual já retirado (R91)

Specb47ba12/BASE147/231, maincheckpointd88a989. Raiz ../src,../tests,../migrations.
Implementado0058/corefe669da, gatec5541b7/93distintos aprovado; convergênciaef5899d e fechoT422 concluídos. Mesmo180dias4320h da última atividade de
negócio, nunca outra espera desde a limpeza técnica. CLI/ports/cases cadastrais existentes.

## Escopo e mínimos

Conjunto cadastral jáelegível cujo único impedimento restante é história manual terminal
US43. R5terminal completo, ambos keys aposentados, H/N ausentes, conteúdo/epochs completos,
sem reserva/captura/export/dispatch/hold/unknown. DoisfluxosR90 direto/assumed comprovados.
Uma R5 pode coexistir com outros epochs completos, por exemplo nota posterior járetirada;
novas atividades continuam no cálculo180dias. Não impor uma única época artificialmente.
Fonte incompleta/incerta preserva tudo. Auditoria manual presente é obrigatória na prova
viva deste recorte; ausência nessa avaliação é desconhecida. Após retirada cadastral,
prova opaca não depende de auditoria/papel/Root atuais e não recria audit járetirado.

R5(tenant,epoch,handoff,notification,event), Key4 tipado, ContactErasure14/seiscontadores,
Epoch/MessageKey/Hold/Originalpurged0052, três ledgers cadastrais e 43Audits mantêm campos.
Um campo novo privado em conversation_events: handoff_retirement_epoch_id UUID nullable.
conversation_id passa nullable. FKfk_conversation_events_handoff_retirement_epoch(t,marker)
→conversation_retention_epochs(t,id)RESTRICT; FK(t,conversation) imediata existente mantida.
UQuq_conversation_events_handoff_epoch_control_version(t,marker,control_version).
CHECKck_conversation_events_subject exige XOR live(convNN/markerNULL) ou opaque(convNULL/
markerNN e typehandoff/assumed/closed, reasonNULL). Sem backfill/DML/novoID/hash/counter.

Reancorar somente EventHANDOFF R5.event_id/rev2, CLOSED na rev3ou4do próprio EpochR5,
ASSUMEDrev3 sóno ramo4. Preservar id/t/type/rev/actor/target/modes/occurredAt e reasonNULL.
Started e outros eventos decontrole elegíveis continuam removidos pelo executor cadastral.
O marker aponta o próprio EpochR5, cuja erased_subject_id jáliga ContactErasureopaca;
semduplicar RootID/âncora ou criar mapa dos IDs antigos. event_count guarda totaloriginal
antesda operação, incluindo eventos removidos/reancorados, não contador novo de linhas.

## Seis OIDs e dois helpers

revision0058_handoff_contact_erasure/down0057_handoff_content_ret. Preservar assinaturas/OIDs:
- contact_erasure_snapshot(uuid,uuid,timestamptz), mesmos13 resultados existentes;
- contact_erasure_audit_subject_field(audit_events,uuid,uuid,timestamptz);
- contact_erasure_remove(uuid);
- protect_contact_erasure_event();
- protect_handoff_content_event();
- handoff_content_receipt_is_terminal(handoff_content_retirements,conversation_retention_epochs).
Backups exatos com prefixocontact_handoff_0057_ +nome original, todos<=63bytes.
SnapshotSQL13 preserva contact_id,contact_identity_id,latest_activity_at,epoch_count,
message_key_count,hold_count,audit_count,outbox_count,event_count,canonical,closed,
protected,held; os dois IDs de contexto são parâmetros. Não confundir com os14campos
persistidos do aggregateContactErasure, também inalterados.

contact_handoff_opaque_witnesses(R5,Epoch,UUID)->TABLE(event_id UUID). Terceiro argumento
NULL exige todo conjunto opaco com marker=R5.epoch. Convantigo permite conjunto misto
live+opaco SOMENTE com Epochjáopaco e ContactErasurepending contendo aqueleRoot. Conferir
R5scope/epoch/Control3ou4/datas finitas/removed≤erasure.recorded, aposentadoria dos2keys,
ausência globalH/N, exactos2ou3witnesses/nenhum markerextra, fatos e clocksR90 sem papel
atual. No final aceitar Parentpending sódurante prova intratransacional legítima, ou
Parentcomplete com3sourceIDsNULL; guarddeferred existente exige complete no commit.
Não chamar snapshot/ready/complete; não usar Root/audit atuais nem relógio implícito.

contact_handoff_event_can_reanchor(Event,Event)->bool. SomenteUPDATE sobRC, live→NULL/
marker, todosoutrosfatos iguais, witness exato da função acima e parentpending. Ambas
triggerfuncs0050/0057 permitem cedo apenas esse UPDATE; protegem INSERTopaque, drift,
DELETE de âncora opaca e restauração por snapshot/RR. Não modificar outros guards/OIDs.
Terminalpública delega ao backup0057 exatamente quando Epochlive; Epochopaco usahelper
comNULL. CompleteEpoch0057 jávalida cada ownR5 e CompletedSources0050 exige todosEpochs
completos e ausências peloRoot velho, além contagemgenéricaAudit: sem novoOID/counter.

## Seleção, auditoria e ordem indivisível

Snapshot modifica somente a exclusão de Event.handoff da allowlist de controle, admitindo
R5 exato, Epochlive completo/removed≤assessment e auditoria manual canônica. Demais termos
literais de canonicalidade/atividade/contadores/proteções intactos; não usaroldProtected
ANDNOTknown que liberaria outros bloqueios. Mais épocas completas permanecem permitidas.
Auditoriapresente deve corresponder conversation/handoff, entity_idRootcanônico, ator
Membership→User/Event.actor, tempo/rev/targetR5. JSON ORIGINAL exatamente2strings/chaves
únicas control_version/target_membership_id, antesJSONB, sem duplicata manual/automática,
AuditKeylive. Exceções só22P02/22P05/22003. SubjectField='entity_id'; demaisformas delegadas
0057. Holdpróprio protege; details e todosdemaisfatos ficam bytewiseintactos no remap.

Mutex→Tenant→Root/lower NOWAIT existentes jálockam todos Event/Epoch/Audit/Key/Holds
mutados. R5 e Key4 sãoimutáveis/retired, não criar lowerlocks/7ºOID semnecessidade. Antes
mover, revalidar preprova completa soblocks. Criar Parentpending canônico→auditentity_id
opaco enquantoRoot/Event/Epochvivos→outbox→Epoch→keys/holds/originais0052→WITHwitnesses
(helper comoldRoot) UPDATEsomente2/3EventsparaNULL+marker→DELETEdemaisEvents→trêsraízes→
completeParent limpando3IDs. Não reconsultar snapshot/ready após mover fontes; helpers
não se chamam circularmente. Falha emqualquer etapa/COMMIT rollbackintegral. Parentdeferred
existente impede commitar pending sem fontes ou com moveparcial, mesmo se terminalhelper
aceitarpending no intervalo. Contagens sóapóscommit. Sem efeitos externos/cópias privadas.

## Model, mapper e exportação

infrastructure/persistence/models.py altera somente ConversationEventModel: convoptional,
markerprivate econstraints exatos. Domain/DTO/port/CLI/cases/factories existentes não mudam;
ConversationEvent continua representando conversa viva. mappers.py.from_model rejeita linha
opaca viaConversationInvalid, semUUID fictício, clock ou cache. to_modellive mantémmarkerNULL.
ExportData.conversation_events filtra convISNOTNULL antesprojeção; não incluircolunamarker
emJSON/CSV. Listas/get scoped porRoot permanecem, desaparecimentoobservado sobRC jáexistente.
Composiçãofria registra modelos existentes; não criar novoagregado oufoundationartificial.

## Manutenção e evidência

UP/DOWN RC/supersettransitiveACCESS EXCLUSIVENOWAIT antesDDL; incluirR5/Key4/Event/Epoch/
Erasure/sourceRoots/Audit/ledgers/0052deps. DOWNrecusa qualquer EventmarkerNN ouconvNULL
antesDDL, mesmo Parentcomplete. LiveUS43 podevoltar0057 semDML. Restaurar6corpos/OIDs e
retirar sóobjetos próprios/coluna, NOTNULLconv; não apagar história ou stamp. Cinco guards
TRUNCATE0057 jáprotegemEvent; resets*_test mantêmguardsprivilegiados eTRUNCATEconjunto.

Teste real fixtureoptinManualHandoffScenario direto/assumed→US43→prepare/erasecadastro
viaexecutor existente,180diassemnovaespera. Provar 3raízes/payloads ausentes, mínimos/R5/
EpochComplete/contactcomplete vivos+opacos, markers2/3 exatos/Eventfacts/auditbytes, leitura/
exportsemopaque/factoryreject, holds/release/rollbackCOMMIT/twoCycles/NOWAIT/cancel/late,
replayauthold/newSIDnewUUID4/oldRR/foreign/drift/omissão/markerextra/unknown. SeisOIDs/backups/
colunas/FKs/XOR/cold/UPDOWNrecusasemDDL/legado0050/52/57. Atualizar testeUS43queexigia
protected após redaction para exigir operação cadastral explícita e proteção desconhecida;
capacidade nova não muda a limpezaUS43 por si. Comparações históricas isolam própria
revisão/restauramhead sem retirar provas. Críticos antespushcoeso, complemento único no
fecho, docsBASE232/converge/continuidade. Doisagentes, rootúnicoDB/checks/Git. D04/fiscal/
reservas específicas/backups/FE/018G1/IMP017parcial preservados.0058 verificada em PG real.


BASE232:35críticos+58complementares distintos aprovados, zero skips. SQL13outputs
Snapshot e Erasure14 preservados.35 inclui dois fluxos reais e migrations;58 cobre
compatibilidade0050/52/57, leitores e arquitetura. Mypy1006/formato1065/dev0058/check/
API200/quatroCLIreadonly/cold291FK aprovados. Recorte concluído/convergido emef5899d, T421–422 concluídos.
