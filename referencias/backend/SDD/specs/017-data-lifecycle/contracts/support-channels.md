# Contrato US9 — suporte a canal individual

Implementado/verificado:49provas próprias,regressão214,gate2213 sem skips eAlembicdev0032/check.
POST de grants aceita property_channels,com operador/
pousada/TTL1..120/autoria/key/replay/epoch/revoke atuais. Quatro categorias anteriores
não ampliadas;downgrade0032 recusa qualquer recibo channels antesDDL,preservando0031.

GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/channels/{channel_id}` usa
JWTpróprio eUUIDs,JSONResponse nativo/private,no-store.401JWTinválido,404opaco para falta
de autoridade/item/escopo,422UUIDinválido. Não há parâmetro cliente para selecionar ambiente.

ChannelSupportReader.read(tenant_id,property_id,channel_id) retorna tupla pura Channel,
ChannelSupportConnection|None. ReadSupportChannel valida ambiente do servidor,confere
canal tenant/id/property explícito soblock/refresh e seleciona current_connection desse
ambiente,maiorversion,inclusive desconectada/falha. Confere associação/ambiente antes de
projetar. Referências privadas não existem na projeção que atravessa o módulo.

SupportChannelResponse:id,tenant_id,property_id(UUIDnão nulo),kindwhatsapp,display_name,
address,status,created_at,updated_at,connection nullable. Connection:id,provider,environment,
version,status,created_at,inbound_verified_at,outbound_verified_at,last_checked_at,
connected_at,disconnected_at. Sem secret_ref/provider_account_id/external_channel_id/
webhook/capabilities/configurações ou histórico. Ausência neste ambiente retorna null.

Tenancy channel_grant fixa finalidade;autoriza antes/depois usando tenant→user e depois
reader comchannellock. auth_version/roster/epoch/grant/TTL/pousada atuais;ChannelNotFound
viraSupportDenied. Audit support_channel_read,entitysupport_grant,atoroperador semvínculo,
property_id/scope/operator_revision/channel_id econnection_id quando existir. Sem endereço/
texto/config. Sessãofunction confirma auditoria antes de entregar JSON;COMMITfalho nega.

Não concede lista/history/export,mensagens,configurar/desconectar/verificar/envio de teste,
rotas de funcionário ou download. Composição monta somente reader/repo,audit/clock e
settings.environment;sem gateway ou consulta/validação de fornecedor.017segue parcial.
