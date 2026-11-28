# Contratos — checkpoint A define as assinaturas concretas
## HTTP
POST /api/v1/tenants/{tenant}/conversations/{conversation}/messages/attachment
multipart file,body opcional,client_message_key,expected_control_version ->202 MessageResponse.
POST .../messages/commercial-media JSON body opcional,property_id,media_id,client_message_key,expected_control_version ->202.
GET .../messages/{message}/attachments -> lista de metadata segura; GET .../attachments/{attachment}/content ->bytes Bearer.
POST .../messages/{message}/media/{index}/download ->202 metadata, prepara legado/retry; sem body de URL/tenant/autor.
GET /media/twilio/attachments/{attachment}?token=JWT ->bytes temporários, não login/cookie.
Mídia no histórico antigo segue índice/MIME, sem URL privada. Metadata de anexo expõe estado/arquivo/nome/size quando permitido,
sem storage_key, referência remota ou token. Finance/outro tenant recusados. GET não cria jobs.
## Ports puros e donos
A publica: AttachmentRepository; ReceivedAttachmentQueue; AttachmentFileAccess (knowledge) para store_uploaded,
store_received com origem message/attachment, get_verified limitado a MESSAGE_ATTACHMENT/COMMERCIAL_MEDIA;
`MediaFetcher.fetch(connection: ChannelConnection, *, provider_message_id: str, media_url: str,
max_bytes: int) -> FetchedMedia`, limitado por bytes e vinculado à conexão histórica para o
adapter resolver conta/credencial sem transportar segredo bruto no domínio;
WhatsAppOutboundGateway.send_media;
MediaCapabilityIssuer/Decoder e OutboundMediaPreparer/PreparedMedia.
Campos, nomes e construtores congelados em checkpoint antes de B–F. Cada implementação herda Protocol explicitamente.
AutomaticReplyQueue pode aceitar seleção comercial tipada opcional contendo apenas
property_id/media_id, nunca arquivo/URL livre; a legenda crua vem exclusivamente de body.
## Eventos
conversations.whatsapp.send_media.v1: schema_version,message_id,dispatch_id,conversation_id,attachment_id; retry_safe=False.
conversations.whatsapp.download_media.v1: schema_version,attachment_id,download_version; retry_safe=True.
Texto v1 antigo intacto. Downloads verificam geração/token/lease ao concluir; POST possível nunca é repetido.
## Erros e limites
JPEG/PNG5MiB,PDF16MiB; recebido até10/32MiB. Caption1600 final incluindo aviso ilustrativo.
Formatos/referências proibidos e indisponibilidade ficam com erro sanitizado no anexo, sem apagar texto.
Chave/base ausentes impedem nova mídia com503 seguro. Conta e restrições atuais continuam018.
