# Contrato US35 — textos humanos entregues/lidos

Implementado BASE214/core8b193a9 em0049; gate195 aprovado em8640253, convergência concluída emdf4cbe2. BASE213/R82/R82a e T331 preservam o desenho. Raiz backend=pai deSDD; prazo180dias de
atividade individual máxima (Messages/Eventos/Outbox/callbacks canônicos), sem novoTTL.

## Dados e interfaces a congelar na fundação

HumanDispatchRetirement dez campos puros: dispatch_id,tenant_id,conversation_id,epoch_id,
message_id,outbox_event_id,channel_connection_id (UUID),provider_message_id(SM|MM+32hex),
provider_status(delivered|read),created_at(UTC originalDispatch). create/reconstitute
mesmas invariantes, sem gerarIDs/datas. HumanDispatchSource: dispatch_id,message_id,
outbox_event_id,channel_connection_id,provider_message_id,provider_status,created_at.
HumanDispatchRetirementRepository.sources(tenant_id,conversation_id,epoch_id)→tupleSource;
save(retirement)→None, sem commit. OutgoingRepository.client_key_retired(tenant,root,key)
→bool; retired_dispatch(tenant,dispatch_id)→HumanDispatchRetirement|None sóepoch concluído.
Mapper retirement_to_domain(model) reconstitui. Campos/models/constraints exatos serão
congelados emT331 antesfrentes; ledger e recibo obedecem ao data-model.

## Fonte e retirada

Humano/texto/media[]/delivered|read/Member coerente, Dispatch fingerprintSHA256UTF8(body),
vínculos deMessage/Connection/Outbox/tenant coerentes. send_text processed, semclaim,
retry_safeFalse, aggregateMessage e dedupewhatsapp-send:dispatch, payload quatrochaves
schema_version/message_id/dispatch_id/conversation_id, schema inteiro1. TestemunhaInbox
processada do mesmoSID/status final, semclaim, provider/environment/account, externalID
SID:status:error, setechaves técnicas e hashUTF8 canônico. Selecionar TODO conjunto por
messageID OR dispatchID OR provider/environment/account/SID, sem omitir fonte malformada
por associação parcial. Incerto/extra pessoal preserva. Callbacks atuais não contêmfone.
Timestamp futuro/ordem impossível preserva; últimaatividade inclui provas e conclusão.

Epochpending→criarrecibos/marcarDispatchKey→prepararFiles→marcarMessageKeys enquanto
originais existem→DELETEAttachments/Dispatch antesMessages→Inboxinbound redigido→Files
inativos→epochfinal. Qualquer falha reverte SQL inteiro; Filelimpeza sócontratoUS33 depois.
Deferred impede receiptfake/parcial/epochpending/Dispatchreinsert. SeisfunçõesOIDs/backups
0048 conformeplan; outboxsettled reconhece fonteviva/receipt para epochs posteriores.

## Participantes e operação

Chave retirada nega texto/upload/commercial/auto/notice/nota antesFileStorage ou queue;
ledgerMessage jáéglobalcomscopechaveTenant/Root. NovoID/chave legítimos permitidos.
PrepareDispatch noadvisory compartilhadoreconhece receipt antescorpo e nãochamagateway.
Delivery callback authenticado, conta/tenant/conexão/IDs/SID eendereços opcionais CIatual
congruentes→None, semnovoInbox/Usage/Audit/proof. SDKmesmoSIDcongruente→None, erradonegado.
Linhas vivas retornamMessage; semMessage artificial. RC nasbordas antesJWT/primeiroSQL.
LedgerDispatch reservaID econn/SID contraRR/restoreglobal; metadados mínimos não sãoexportados.
CLI/holds/receipts doepoch atuais; nenhumaHTTPnova/autorun/deploy. DDLRC/NOWAIT/downrecusa
US35, seiscorpos/OIDs e estruturasUS32/33 preservados. Unknown não autoriza descarte.


Sequência R82a: T331 cria somente os tipos/ports novos e congela as assinaturas acima;
T333 altera OutgoingRepository/DeliveryStatusRecorder junto aos seus adapters/fakes e
consumidores. A fundação não publica um port ativo que seus implementadores ainda não atendem.


## T331 — congelamento para implementação (25/11/2026)

Tipos puros implementados: HumanDispatchRetirement(10),HumanDispatchSource(7),
HumanDeliveryStatus Literal[delivered,read]; HumanDispatchRetirementRepository.sources/save.
Não alterar o port ativo emfundação (R82a). T333 adiciona OutgoingRepository:
client_key_retired(tenant_id:UUID,conversation_id:UUID,client_message_key:UUID)→bool;
retired_dispatch(tenant_id:UUID,dispatch_id:UUID)→HumanDispatchRetirement|None.
DeliveryStatusRecorder.record_receipt/record_status→Message|None, None sóno-opretirado.
Fakes devem implementar os métodos explicitamente; nenhum fallbackproduto.

Modelos root em persistence/dispatch_retention_models.py:
DispatchIdentityKeyModel(table dispatch_identity_keys): id UUID PK,tenant_id UUID,
channel_connection_id UUID,provider_message_id nullableString34,
retirement_epoch_id nullableUUID. UQ uq_dispatch_identity_keys_scope(tenant_id,id);
indexuniqueparcial uq_dispatch_identity_keys_connection_sid(channel_connection_id,
provider_message_id) WHERE provider_message_id IS NOT NULL. FKs RESTRICT:
fk_dispatch_identity_keys_tenant(tenant_id→tenants.id),
fk_dispatch_identity_keys_connection(tenant_id,channel_connection_id→channel_connections.
tenant_id,id),fk_dispatch_identity_keys_epoch(tenant_id,retirement_epoch_id→
conversation_retention_epochs.tenant_id,id). Checks ck_dispatch_identity_keys_sid
(SIDnull ou SM|MM+32hex) e ck_dispatch_identity_keys_retired_sid(marker exigeSID).

HumanDispatchRetirementModel(table human_dispatch_retirements): id UUID PK (=dispatch_id
puro),tenant_id,conversation_id,epoch_id,message_id,outbox_event_id,channel_connection_id
UUIDnotnull,provider_message_id String34notnull,provider_status String16notnull,
created_at TIMESTAMPTZnotnull(originalDispatch). UQs uq_human_dispatch_retirements_message
(message_id),uq_human_dispatch_retirements_outbox(outbox_event_id). FKs RESTRICT:
fk_human_dispatch_retirements_key(tenant_id,id→dispatch_identity_keys.tenant_id,id),
fk_human_dispatch_retirements_epoch(tenant_id,conversation_id,epoch_id→
conversation_retention_epochs.tenant_id,conversation_id,id),
fk_human_dispatch_retirements_message_key(tenant_id,message_id→message_identity_keys.
tenant_id,id),fk_human_dispatch_retirements_connection(tenant_id,channel_connection_id→
channel_connections.tenant_id,id),fk_human_dispatch_retirements_outbox(tenant_id,
outbox_event_id→outbox_events.tenant_id,id). Checks ck_human_dispatch_retirements_sid e
ck_human_dispatch_retirements_status(delivered|read). SemFK aMessage/Dispatch deletáveis.
DispatchModel.id FK fk_outgoing_dispatches_identity_key→dispatch_identity_keys.id.
Nenhuma coluna serverdefault nova nos IDs/datas (dados derivados da fonte real).

SQL human_dispatch_retirement_sources(target_tenant UUID,target_conversation UUID,
target_epoch UUID) RETURNS TABLE(dispatch_id UUID,message_id UUID,outbox_event_id UUID,
channel_connection_id UUID,provider_message_id TEXT,provider_status TEXT,created_at
TIMESTAMPTZ). Exige epochpending escopado e retorna fontes canônicas; 0linhas é válido
para contexto semsaída. IDs deTenant/Root/Epoch são do argumento/epoch validado. Aplicação
cria agregado; adapter retirement_to_domain(HumanDispatchRetirementModel) reconstitui,
mapear id→dispatch_id. Mapper importável pelo adapter outgoing do mesmo módulo, sem
instanciar repo oculto ou importar infra estrangeira. Save imutável/idempotente para
mesma prova, mudança de vínculo nunca atualiza recibo existente.

Backups exatos, mesmasassinaturas/OIDs: conversation_content_0048_outbox_is_settled,
conversation_content_0048_is_protected,conversation_content_0048_snapshot,
conversation_content_0048_lock_sources,conversation_content_0048_epoch_complete,
protect_message_identity_0048_key. Provas internas novas podem ser funções locais
específicas; única projeção consumida porroot é human_dispatch_retirement_sources.
Runtime lowerlocks após legado0047: outgoing_dispatches→dispatch_identity_keys→
integration_events(callbacks), UUIDordenado/NOWAIT emsavepoint jáexistente; Tenant/Root
held. Recibo marcado/preparado enquanto fontesvivas; DELETE Dispatch antesMessages.
Não retornar busy saudável após epochpending se mutação parcial inesperada: propagar
atérollback inteiro. Deferred exige receipt↔ledger↔MessageKey↔epochconfirmado e originais
removidos; SID/ID/marker reservados contraRR eoutraempresa. Sem alteração decontadorInbox.

Três guardas TRUNCATE novas, nomes obrigatórios para reset*_test:
- dispatch_identity_keys_retention_truncate ON dispatch_identity_keys;
- human_dispatch_retirements_truncate ON human_dispatch_retirements;
- outgoing_dispatches_retirement_truncate ON outgoing_dispatches.
Reset desabilita somenteguardas pertinentes no banco*_test, TRUNCATE conjunto com
MessageKeys/Epochs/Files e novosledgers/receipts CASCADE, restaura guardas antescommit;
nenhum bypass emproduto. Manutenção RC/ACCESS EXCLUSIVE NOWAIT nas tabelas existentes
0047 e novas/Dispatch/callbacks antesDDL; down recusa qualquer novo receipt/markerUS35
antesDDL, restaura seisfunções/OIDs e remove só0049, sem apagar negócio ouhistóriaUS32/33.
