# Data model — IMP-008

## channels

Channel frozen kw-only: idUUID,tenant_idUUID,property_idUUID|None,display_name1..120,addressE164,statusChannelStatus,created_atUTC,updated_atUTC. kind fixo whatsapp. Estados not_configured/awaiting_authorization/connected/failed/disconnected. UQ(tenant_id,id), FK composta de property; UQ(tenant_id,kind,address) entre canais não desconectados. Identidade/tenant/criação não mudam no save.

## channel_connections

ChannelConnection frozen kw-only: idUUID,tenant_idUUID,channel_idUUID,provider='twilio',environmentdevelopment/test/production,provider_account_idAC+32hex,external_channel_idE164,secret_ref1..120 sem espaços(reprFalse),statusChannelStatus,created_atUTC,versionint>=1,inbound_verified_atUTC|None,outbound_verified_atUTC|None,last_checked_atUTC|None,connected_atUTC|None,disconnected_atUTC|None. not_configured não é estado de conexão. disconnected exige disconnected_at; outros estados não têm essa data. connected exige provas inbound/outbound e connected_at; connected_at, se presente em qualquer estado posterior, exige essas provas e é preservado como histórico. FK composta tenant/channel. UQ(tenant_id,channel_id,environment,version) e seleção da configuração corrente pela maior versão, incluindo a última desconectada; criação usa1 e reconfiguração incrementa. Uma conexão não desconectada por canal/ambiente; uma identidade ativa global por provider/environment/account/number. Substituição desconecta anterior sem apagar dados.

## IncomingMessage e MediaReference

InboundMessage frozen kw-only: provider_message_idSM|MM+32hex, senderE164,recipientE164,bodystr<=65536(reprFalse),media tuple[MediaReference,...] até10. Body ou mídia obrigatória. MediaReference frozen: index>=0,urlhttps<=2048(reprFalse),mime_type1..120; índices0..N-1 em ordem. Endereços são normalizados retirando prefixo whatsapp: e validando +[1-9] seguido de até14dígitos; não inferir pousada.

Payload público v1: schema_version=1,channel_id,connection_id,provider_message_id,sender,recipient,body,media[{index,url,mime_type}]. Strings UUID. Inbox guarda received_at separado; payload não inclui campos voláteis. Inboxevent UUID5(NAMESPACE_URL,'pousada:twilio:{environment}:{account}:{MessageSid}'), provider_scope_key=accountSID,event_type=channels.whatsapp.message.received.v1.

Audit/usage existentes: um received com métrica channels.messages_received quantidade1, dedup por inbox.id; sem custo inventado. Quarentena tenantNULL/statusquarantined, sem uso/execução. Dados privados não entram em detalhes de auditoria/logs. Nenhuma nova tabela de mensagens/conversas/segredos neste pacote.
