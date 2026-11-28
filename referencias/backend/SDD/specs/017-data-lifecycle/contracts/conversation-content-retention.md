# US32 — descarte de conteúdo de conversas estritamente elegíveis

Implementado0046/R79/BASE208, gate195 aprovado; convergênciab9d1699/fechamento concluídos. SemHTTP novo.180dias inclusivos da atividade individual comprovada,
Rootclosed/currentcontrolcoerente; apenas inbound/text/received e internal/text/recorded.
Sem reserva/request/link/communication,anexo/outbound/handoff/eventhandoff/notification/
turn/captura/inboxpendente ouunknown/outboxincompatível/exportativo. READYZIP conserva
7dias; reserved/purging bloqueia mesmo comJobterminal. Fonteausente/futura/incoerente
preservaunknown. Notas contam; inbound recebido antesRootcreated pode ser legítimo.

EscrowEpoch/Keys/Inboxprocessedterminal: pending só naTx, retirada completa antesCOMMIT,
recibo mínimo/holdhistórico, sembody/sender/recipient/hash. KeyUUIDMsgglobal eUQs inbox,
clientkey/sequence noescopo existente impedem replay/restoreRR; Rootreutilizável/seqavança.
Controltry→Tenant→Root→fontes/Keys/InboxNOWAIT comsavepoint; RC antesconsulta nos workers/
webhookparticipantes. Busy não deixa epoch ouTxabortada. SQLguarda prova/epochs/deferred,
markerInbox/ledger/evidências imutáveis, down conservadorantesDDL.

InboxRepository.retirement(event_id,tenant_id)→InboxRetirement(id,tenant_id,retirement_id)|None;
getfresh retornaNone para retirado, sem recomputarhashvazio. Intake autenticadoACKrecibo
antescompararbody/usage; ReceiveMessagechecaantesparse eapóslocks; notaretirada→Conflict.
EventoRAMantigo não rematerializa; novaidentidadereabreconversa. Nenhumapagamentodecontato/
File/reserva/ZIPpronto/fornecedor/backup ougarantiadeapagarbytes jáemRAM/transmissão.


Migrationfilename0046_conversation_content_retention.py, revisionID
0046_conversation_content_ret (≤32); não ampliar alembic_version para acomodar nome.


## Interfaces congeladas — T303

Domínio implementado: ConversationContentEpoch(id,tenant_id,conversation_id,
control_version,through_sequence,last_activity_at,message_count,inbox_count,recorded_at,
removed_at?); ConversationContentHold usa id/tenant_id/conversation_id/reason_code/
responsible_user_id/created_by/created_at/review_at/released_at?/released_by?. Factories
create/reconstitute; epoch.remove ehold.release preservam evidência já finalizada.
Snapshot puro:tenant_id/conversation_id/control_version/through_sequence/last_activity_at?/
message_count/inbox_count/canonical/closed/protected. Métodos exatos em
conversations/domain/ports/content_retention.py, incluindo lock_sources que retornafalse
emNOWAITbusy apósrollbacksavepoint. Caso/cycle não recebe body/hash na projeção.

Foreignports congelados:
- reservations:ConversationReservationContextReader.has_context(tenant_id,conversation_id).
- agents:ConversationCaptureReader.has_capture(tenant_id,conversation_id).
- tenancy:ConversationExportWorkReader.has_unsettled_export(tenant_id).

Shared InboxRetirement éfrozen(id,tenant_id,retirement_id), sem conteúdo. Adicionar
InboxRepository.retirement(event_id,tenant_id) na frenteT305; getfresh retornaNone se
marker presente. MessageRepository.client_key_retired(tenant_id,conversation_id,
client_message_key) consulta ledger scoped. Modelnames da frenteprincipal:
ConversationContentEpochModel/ConversationContentHoldModel/MessageIdentityKeyModel em
conversations/infrastructure/persistence/content_retention_models.py; columns mesmas do
domínio/R79. CamposInbox retirement_epoch_idnullable e payload_hashnullable, CHECKativo/
terminal eFKscoped(tenant_id,retirement_epoch_id)→epochs(tenant_id,id).

SQL consumido pelos adapters/repos (nomes congelados):
- conversation_retention_has_reservation_context(uuid,uuid)→boolean.
- conversation_retention_has_capture(uuid,uuid)→boolean.
- conversation_retention_has_export_work(uuid)→boolean.
- conversation_content_snapshot(uuid,uuid,timestamptz)→TABLE(control_version integer,
  through_sequence integer,last_activity_at timestamptz,message_count integer,
  inbox_count integer,canonical boolean,closed boolean,protected boolean).
  Zero rows seRootausente; parâmetros target_tenant,target_conversation,assessment.
- conversation_content_is_ready(uuid,uuid,timestamptz)→boolean para guardescrow:
  snapshotlocalcanônico/closed/conteúdo>0/due +semholds/contexto/captura/exportativo.

AuxiliarSQL pode nomear helpers/triggers internos, mantendo esses contratos e o schema
acima; informar nomes de constraints/guards de erro/reset ao principal/terceiro. Nenhum
helper admite retirar fonte a partir de epoch já confirmado. Não há FKretroativa de
Key.inbox_event_id paraInbox; formato órfão continuaunknown. Todos os lowerlocks de
fontes/Keys/Inbox sãoNOWAIT, sem espera key→root ou inbox→Tenant.


R79b: has_context cobre também Request/Booking por contact_id da identidade scoped da
conversa. conversation_idNULL não comprova ausência quando há vínculo canônico pelo
contato; estadosclosed/cancelled não equivalem a conclusão operacional. Sem novo prazo.


## Evidência integrada T304–T309

41 novos testes de integração nos arquivos content_retention, content_retention_replay e
content_retention_migration; gate195 distintos/zero skips, Ruff1004/mypy940, Alembiccheck
sem novas operações, dev0046/APIfria200. Migração e implementação não acionam o processo
mutante automaticamente. Não há descarte deFile/contato/reservas nem certificado de017.

## Prazo de encerramento da empresa

A partir da revisão 0076, o retentor pode retirar o conteúdo elegível antes de 180 dias quando a carência de 30 dias já venceu no relógio da operação e no banco. O comprovante antecipado guarda o identificador imutável do encerramento vigente da própria empresa. O comprovante ordinário guarda esse campo nulo. A conversa deve estar fechada, com atividade e efeitos conciliados e sem impedimento. O mesmo executor continua atendendo o ciclo local de descarte. A retirada de cadastro segue seu próprio contrato.

A revisão 0077 também admite o encaminhamento automático por falta de fonte confiável, resolvido no fechamento direto pela equipe. A prova exige a entrega ou leitura do aviso, um turno minimizado e encerramento válido, inclusive quando a conversa já tem 180 dias. Nesse caso o vínculo ao encerramento continua obrigatório. Saem as mensagens, o conteúdo da entrada e o despacho original. Ficam o comprovante de transporte, o motivo e o resumo fixos do encaminhamento e a notificação interna sem corpo. O histórico da equipe e o da IA deixam de fornecer a pergunta.
