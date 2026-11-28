# Contrato US10 — suporte a conversa/mensagem individuais

Implementado e verificado no gate2309sem skips/720,81s;95provas próprias. Grant property_conversations usa operador/pousada/
TTL1..120/autoria/key/replay/epoch/revoke atuais. Cinco categorias anteriores não ampliadas;
downgrade0033 recusa todo recibo conversations antesDDL,preservando0032.

GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/conversations/{conversation_id}`
retorna SupportConversationResponse; acrescentar `/messages/{message_id}` a esse caminho
no segundoGET retorna SupportMessageResponse. JWTpróprio/UUID/
JSONResponseprivate,no-store;401JWTinválido,404opaco para falta de autoridade/item/escopo,
422UUIDinválido. Não há seletor de pousada/ambiente/contato que conceda autoridade.

PropertyChannelScope.belongs_to_property(tenant_id,property_id,channel_id)->bool pertence
 a channels;ReadPropertyChannelScope usa somentecadastro scoped/refresh/IDs imutáveis,
 sem conexão/gateway/lockadicional. Global/ausente/foraescopoFalse. conversations usa esse
 port antes de buscar mensagem. ConversationSupportReader retornaConversation pura ou
 ConversationSupportMessage;confere tenant/id/conversa e origem de mensagem quandohouver.

SupportConversationResponse:id,tenant_id,contact_identity_id,channel_id,mode,status,
control_version,next_sequence,created_at,updated_at,assigned_membership_id,last_message_at,
closed_at. Referências somenteUUIDs;conversa humana/encerrada legível sem alteração.
SupportMessageResponse:id,tenant_id,conversation_id,sequence,direction,author_type,
author_membership_id,content_type,status,created_at,body,media(index,mime_type),channel_id,
error_code. Bodyfora de repr;inclui texto de negócio/nota/legenda. Sem private_reference,
external_message_id,channel_connection_id,inbox_event_id,client_message_key,configuração/
credenciais/snapshots técnicos/bytes ou link de mídia. Projeção privada excluída antes da
fronteira. Não expandir contato/canal/autor/arquivo/histórico.

Tenancy conversation_grant fixa categoria;SupportConversationAccess autoriza antes/depois,
usa port do dono,ConversationNotFound→SupportDenied,audit support_conversation_read com
actoroperador semmembership,entitysupport_grant,property_id/scope/operator_revision/
conversation_id/item_kindconversation|message emessage_idquandohouver. Sem texto/contato.
Sessãofunction confirma audit antesJSON;COMMITfalho não entrega dado/audit parcial.

Não concede lista/history/search/export,download,assumir/transferir/devolver,nota/envio,
política ou acesso normal de funcionário. Composição liga reader/bridge/repos/audit/clock,
sem gateway/modelo ou worker. Recorte não conclui017 nem altera retenção/encerramento.
