# Modelo — IMP-010-B
MessageAttachment (novo agregado create/reconstitute):
id,tenant_id,conversation_id,message_id,index,origin(received/upload/commercial),status(pending/downloading/ready/failed),
mime_type,file_id?,file_checksum?,size_bytes?,property_id?,commercial_media_id?,commercial_media_version?,
is_illustrative,download_outbox_event_id?,download_version>=0,error_code?,created_at,updated_at.
UQ tenant/message/index. FKs compostas escopo mensagem/conversa/arquivo/material/outbox.
Ready exige arquivo/checksum/tamanho; commercial exige property/media/version; received permite pending sem arquivo.
Sem bytes, URL remota, capability ou corpo duplicado. Saída sempre índice0 e ready.
FileRecord autor nullable apenas purpose MESSAGE_ATTACHMENT, mantendo upload manual com autor. Files outros propósitos exigem autor.
Message outbound passa a admitir uma mídia e legenda0..1600; texto permanece1..1600.
Snapshot comercial e checksum são validados no enqueue/preflight/fetch; source URI privada é a referência recebida antiga.
CapabilityClaims é tipo puro de valor, não sessão/tabela.
