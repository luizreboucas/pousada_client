# Contratos — IMP-010-A

## API

POST `/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/messages`: corpo body1..1600,client_message_key UUID,expected_control_version>=1; login Bearer e handle_conversations, responsável atual. Retorno202 MessageResponse nativo após commit; repetição exata retorna a mesma mensagem/estado efetivo. Sem campo público de author/tenant/automatic ou template arbitrário.

GET histórico existente inclui estados outbound efetivos e erro seguro, com os mesmos controles/paginação009. Não criar envelope genérico. Notas continuam rota/contrato interno separado.

POST `/webhooks/twilio/{connection_id}/messages/{message_id}/dispatches/{dispatch_id}/status`: formulário assinado Twilio em URL pública fixa, body<=256KiB/100campos; ACK204 depois de transação concluída. IDs não escolhem tenant arbitrário; binding verificado no servidor. Sem cookie/sessão de navegador.

## Domínio público

A publica o checkpoint concreto de entidades/enums/ports antes de B/C/D/E implementar. Tipos puros permitem: enfileirar intenção automática interna com source/trigger/control_version, preparar envio sob mutex, registrar recibo/callback sem downgrade, resolver estado efetivo por Message+Outbox, enviar texto/decodificar callback no gateway channels e registrar prova outbound no módulo dono.

Não aumentar ports antigos sem consumidor concreto; preferir novo port outgoing para leitura por ID/último inbound, preservando fakes/contratos009. Um Dispatch identifica a única tentativa com possível efeito; não criar mecanismo genérico de tentativas/workflows. Conteúdo fica em Message, outbox só IDs. Nova interface não constitui runtime automático de produção.

## Worker

Handler implementa EventHandler existente, respeita retry_safe=False, registra cancelamento sem chamada em versão/contexto obsoletos e usa o mesmo ConversationDispatchMutex. Composição recebe mutex como dependência explícita; CLI cria/fecha seu pool2. Transações curtas antes/depois da chamada, sem AsyncSession durante I/O. Timeout10s externo, sem retries HTTP. Repetir solicitação/reconectar não repete efeito possível; SID/prova final prevalece sobre incerteza técnica antiga.

## Checkpoint A — domínio e ports congelados

### Mensagem, dispatch e transições

`MessageDirection` acrescenta `OUTBOUND`; `MessageAuthorType` acrescenta `AGENT`; `MessageStatus` acrescenta `QUEUED`, `SENDING`, `ACCEPTED`, `DELIVERED`, `READ`, `FAILED`, `CANCELLED` e `UNCERTAIN`. Outbound só admite texto de 1–1600 caracteres, `channel_id`, `channel_connection_id`, `client_message_key`, e autor `MEMBER` com membership ou `AGENT` sem membership. Inbound permanece `CONTACT/RECEIVED`; nota permanece `MEMBER/RECORDED`; ambas continuam com `can_dispatch=False`. `Message.error_code: str | None` é um código seguro `[a-z][a-z0-9_.-]{0,79}` e só existe em falha/incerteza. Corpo continua `repr=False` e não é copiado para o dispatch.

`SourceKind` tem `HUMAN` e `AUTOMATIC`. `Source(kind, member_id=None, source_id=None, trigger_message_id=None)` exige somente `member_id` para origem humana; origem automática exige `source_id` e `trigger_message_id`. A verificação do tenant/conversa do trigger acontece no caso de uso que usa o port.

`Fingerprint.for_body(body) -> Fingerprint` calcula SHA-256 sem reter o texto; `Fingerprint.sha256` é somente metadata. `Dispatch` é frozen, `id` é a correlação da única tentativa com possível efeito, e contém `tenant_id`, `conversation_id`, `message_id`, `channel_connection_id`, `outbox_event_id`, `observed_control_version`, `source`, `fingerprint`, `created_at`, `provider_message_id=None`, `provider_status=None` e `provider_error_code=None`. `Message` não armazena `dispatch_id`; `Dispatch.message_id` é único e `OutgoingRepository.get_dispatch_for_message` resolve a relação.

`ProviderStatus` é um enum normalizado compartilhado com o gateway: `ACCEPTED`, `DELIVERED`, `READ`, `FAILED`, `CANCELLED`, `UNKNOWN`. `Observation(source, status, observed_at, provider_message_id=None, error_code=None)` usa fonte `RECEIPT`, `CALLBACK` ou `REJECTION`; receipt/callback exigem SID, rejeição conhecida exige `FAILED` sem SID. Código Twilio é `int | None`, aceitando apenas `type(code) is int` e valor não negativo. `transition_delivery(dispatch, message, observation) -> DeliveryTransition` é puro, preserva `READ` diante de `DELIVERED` tardio, aceita prova posterior para incerteza técnica e transforma conflito de SID/estados terminais em `UNCERTAIN` com `provider_message_id_conflict` ou `provider_status_conflict`. Esse estado de conflito não se resolve pela ordem de callbacks. `effective_delivery_message(message, dispatch, outbox_status=..., lease_expired=False)` resolve leitura sem SID: resultado falho/incerto ou lease vencida vira `UNCERTAIN/delivery_unknown`; cancelamento do outbox vira `CANCELLED`. SID com status conhecido ou desconhecido resolve incerteza técnica posterior para o estado provado (SID/status desconhecido vale `ACCEPTED`); os dois códigos de conflito permanecem `UNCERTAIN`, e estados `DELIVERED`, `READ`, `FAILED` e `CANCELLED` permanecem terminais.

### Ports de conversations

`OutgoingRepository` expõe `get_message(tenant_id, message_id, *, for_update=False)`, `get_contact_identity(tenant_id, contact_identity_id)`, `get_by_client_key(tenant_id, conversation_id, client_message_key)`, `latest_inbound_at(tenant_id, conversation_id)`, `get_dispatch(tenant_id, dispatch_id, *, for_update=False)`, `get_dispatch_for_message(tenant_id, message_id, *, for_update=False)`, `add_message(message)`, `save_message(message)`, `add_dispatch(dispatch)` e `save_dispatch(dispatch)`. Nenhuma alteração ao antigo `MessageRepository` é necessária. A identidade dá ao caso de uso o To E.164 esperado, sem expor esse telefone em repr.

`AutomaticReplyQueue.enqueue(*, tenant_id, conversation_id, source_id, trigger_message_id, observed_control_version, client_message_key, body) -> Message` é interno; não corresponde a rota HTTP nem inicia runtime de agente. A chave UUID é idempotente e o trigger é validado no mesmo tenant/conversa antes da escrita.

`DeliveryStates.for_message(message) -> Message` retorna estado efetivo para leitura. `DeliveryStatusRecorder.record_receipt(*, tenant_id, message_id, dispatch_id, receipt, observed_at) -> Message` e `record_status(*, connection_id, message_id, dispatch_id, update, observed_at) -> Message` recebem types de `channels.domain.outbound`; `record_status` verifica dispatch, conexão, identidade e consistência antes do ACK do ingress. Implementação e writes de inbox/resultado são uma transação do consumidor.

### Ports e types de channels

`SendReceipt(provider_message_id, status=ProviderStatus.ACCEPTED, error_code=None)` exige SID `SM|MM` + 32 hex e só pode declarar `ACCEPTED` ou `UNKNOWN`. `NormalizedUpdate(provider_account_id, provider_message_id, status, recipient=None, sender=None, error_code=None)` exige account `AC` + 32 hex e SID válido; `recipient` é Twilio `To` (hóspede) e `sender` é Twilio `From` (linha do canal), ambos privados em `repr`. `UNKNOWN` cobre status não vazio que o provedor ainda não conhece; callback malformado, assinatura inválida ou binding incompatível é rejeitado, não convertido em `UNKNOWN`.

`WhatsAppOutboundGateway.send_text(connection, recipient, body, *, message_id, dispatch_id) -> SendReceipt` valida To E.164 e que To não seja a própria linha, obtém From da conexão e monta StatusCallback canônico a partir de configuração do adapter e IDs. `decode_status(connection, *, message_id, dispatch_id, body: bytes, signature: str, content_type: str) -> NormalizedUpdate` valida assinatura sobre essa mesma URL fixa e verifica AccountSid/From com a conexão; retorna To para o recorder conferir com a identidade da mensagem. Rejeição definitiva usa `WhatsAppSendRejected(error_code: int | None)`; falha ambígua após possível POST usa `WhatsAppSendUnknown(error_code: int | None)`. Sem código, consumidor registra `provider_rejected` ou `delivery_unknown`; exceções não incluem body, telefone, segredo ou texto do provider.

`OutboundProofRecorder.record_outbound_proof(*, tenant_id, connection_id, observed_at) -> None` registra prova na conexão histórica; recebe chamada somente depois de receipt SID validado. Não recebe IDs/modelos de conversations.
