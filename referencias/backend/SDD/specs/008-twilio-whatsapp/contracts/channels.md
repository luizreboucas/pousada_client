# Contratos congelados — IMP-008

## Tipos e ports públicos

Tipos exatos em domain/channel.py: Channel,ChannelConnection,ChannelStatus,normalize_whatsapp_address(str)->str, conforme data-model.md. domain/message.py: MediaReference,InboundMessage e InboundMessage.as_payload(*,channel_id:UUID,connection_id:UUID)->dict[str,JsonValue] (JsonValue de shared.domain.events).

ChannelRepository em domain/ports/channels.py, todos async:
- get(tenant_id:UUID,channel_id:UUID,*,lock:bool=False)->Channel|None
- list_for_tenant(tenant_id:UUID,*,limit:int=50,offset:int=0)->tuple[Channel,...]
- save(channel:Channel)->None
- get_connection(connection_id:UUID,*,lock:bool=False)->ChannelConnection|None (global somente ingresso interno autenticado)
- current_connection(tenant_id:UUID,channel_id:UUID,environment:str)->ChannelConnection|None (maior version, incluindo desconectada; não ordenar por timestamp/UUID)
- save_connection(connection:ChannelConnection)->None

WhatsAppWebhookGateway em domain/ports/whatsapp.py:
- async validate_connection(connection:ChannelConnection)->None (valida ref/tenant/account localmente, não comprova fornecedor)
- async decode(connection:ChannelConnection,body:bytes,signature:str,*,content_type:str)->InboundMessage

Domain/errors.py: ChannelsDomainError(DomainError),ChannelBindingConflict(ChannelsDomainError),WebhookRejected(ChannelsDomainError),InvalidWebhook(ChannelsDomainError),CredentialsUnavailable(ChannelsDomainError). Casos em application/errors.py: ChannelAccessDenied,ChannelNotFound,ChannelConflict,InvalidChannelInput (UseCaseError). Adapters herdam ports explicitamente. Repo SqlAlchemyChannelRepository recebe AsyncSession via Depends(get_session,scope=function); save flush sem commit; constraints de binding/current geram ChannelBindingConflict seguro.

## Adapter Twilio e configuração

TwilioWebhookGateway(WhatsAppWebhookGateway) em infrastructure/twilio_webhook.py, construtor(public_base_url:str|None,credentials_json:str|None). JSON privado por ref: {ref:{tenant_id:UUIDstr,account_sid:AC...,auth_tokens:[ativa,anterioropcional]}}. Nunca log/repr tokens/JSON; valida ref/tenant/account em cada decode/configuração. Sem fallback para outras envvars arbitrárias. Tokens1..2 não vazios, entradas inválidas geram CredentialsUnavailable seguro. Ref aceita [A-Za-z0-9_.-]{1,120}.

CanonicalURL = base.rstrip('/')+'/webhooks/twilio/'+str(connection.id). Não usar Host/proxy. BaseHTTP(S) sem usuário/query/fragment; HTTPS em production (settings valida). Query no webhook não é suportada e é rejeitada. Form-urlencodedUTF8 máximo256KiB/100campos; rejeitar campos repetidos. SDK RequestValidator verifica todos os campos, com token ativo/anterior, antes de normalizar/usar conteúdo. Exigir prefixo whatsapp: em From/To (não rotular SMS como WhatsApp), AccountSid==config, To==external_channel_id após normalização, MessageSid,From; SmsStatus se presente deve ser received. NumMedia default0 inteiro0..10 e cada MediaUrlN/MediaContentTypeN presente. Não buscar URLs. Normalizar só allowlist; credenciais/assinatura/campos extras não persistem.

## Casos e HTTP

Channels(context:TenantContext,tenants:TenantRepository,channels:ChannelRepository,gateway:WhatsAppWebhookGateway,audit:AuditRepository,clock:Clock,environment:str,public_base_url:str|None).
- create(tenant_id,actor_id,command:CreateChannelInput)->tuple[Channel,ChannelConnection]
- list_channels(tenant_id,actor_id,query:ListChannelsQuery)->tuple[tuple[Channel,ChannelConnection|None],...]
- get_channel(tenant_id,actor_id,channel_id)->tuple[Channel,ChannelConnection|None]
- configure(tenant_id,actor_id,channel_id,command:ConfigureConnectionInput)->tuple[Channel,ChannelConnection]
- disconnect(tenant_id,actor_id,channel_id,command:DisconnectChannelInput)->tuple[Channel,ChannelConnection]

DTOs presentation/dto/channels.py: CreateChannelInput(display_name1..120,address,property_idUUID|None,provider_account_id,secret_ref); ConfigureConnectionInput(provider_account_id,secret_ref,expected_connection_idUUID); DisconnectChannelInput(expected_connection_idUUID); ListChannelsQuery(limit1..100default50,offset>=0default0). Frozen/extra forbid/hide secrets in errors/repr. Cases recebem o mesmo DTO do router. create/configure/disconnect locktenant antes de contexto/permissão atual manage_channels. Configure preserva address/property do canal, desconecta anterior preservando provas históricas e cria conexão nova com version anterior+1 (primeira1); expected_connection_id obsoleto409.

ReceiveWhatsApp(channels:ChannelRepository,tenants:TenantRepository,inbox:InboxRepository,usage:UsageRepository,audit:AuditRepository,gateway:WhatsAppWebhookGateway,clock:Clock,environment:str,properties:PropertyRepository).
- async __call__(connection_id:UUID,body:bytes,signature:str,*,content_type:str)->UUID
- Autenticar configuração carregada sem usar payload para escolher tenant; lock tenant; refrescar conexão e verificar binding/estado atual. Ambiente é do processo. Calcular ID UUID5 conforme data-model. Depois do lock buscar inbox por esseID; equivalente retorna existente sem efeito novo, divergente409. Se canal possui property_id, exigir pousada atual ativa pelo port público PropertyRepository; repetição já guardada continua idempotente. Novo evento elegível usa tenant/current received; inativo/desconectado/suspenso vai quarantined/tenantNone sem uso. Configuração antiga nunca ganha nova elegibilidade. receive/usage/audit e inbound_verified_at na mesma requesttx. Não enfileirar tipo de outbox sem handler;009 consome backlog received e marca processado atomicamente.

Routes em presentation/router.py:
- POST /api/v1/tenants/{tenant_id}/channels 201 ChannelResponse.
- GET /api/v1/tenants/{tenant_id}/channels list paginada; GET /.../{channel_id}200.
- POST /.../{channel_id}/connections200; POST /.../{channel_id}/disconnect200.
- GETs qualquer membro ativo verificado; mudanças manage_channels(owner/manager).
- DTO público: canal{id,tenant_id,property_id,kind,display_name,address,status,connection{id,provider,environment,status,inbound_verified_at,outbound_verified_at,last_checked_at,webhook_url,capabilities{receiving_verified,sending_verified,app_coexistence:"unverified",history_import:"unverified",number_migration:"unverified"}}|None}. Nunca secret_ref/auth_token/provider credential JSON. Construir PydanticDTO antes de JSONResponse nativo; cache private/no-store. PublicURL deve existir para configurar; falta config503.

presentation/webhook_router.py POST /webhooks/twilio/{connection_id}, sem Bearer; requer X-Twilio-Signature/form e corpo<=256KiB real. Sem query. Sucesso200 ResponseXML `<Response/>` após commit via Depends scope=function; cabeçalhos requestid/no-store. signature/binding403; malformed400; missingconnection404; conflict409; config503; oversize413. Nunca retornar mensagem/segredo. Global BodyLimitMiddleware continua; limite próprio evita parser/corpo maior antes do case.

Parent owns composition/channels.py, settings POUSADA_TWILIO_WEBHOOK_PUBLIC_BASE_URL opcional e POUSADA_TWILIO_CREDENTIALS SecretStr JSON opcional, manage_channels/permissãoDTO, main/registry/fixtures/docs. Sem REST env credential key/API calls externos.
