# Contrato US5 — suporte a cadastro individual do catálogo

Implementado e verificado no gate2066. Concessão em POST `/api/v1/tenants/{tenant_id}/support-grants`
aceita também `scope:property_catalog`; todos os demais campos, atores, TTL1..120min,
replay201/200, conflito409, listagem/revogação permanecem iguais ao contratoUS3.
Categoria é distinta de property_profile; grant histórico nunca é ampliado.

GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/catalog/{kind}/{item_id}`
exige JWT do operador atual, mesmo sem membership. kind é enum fechado
`resource_type|resource|service`, item_id UUID. Tenant/pousada/categoria vêm do grant;
não aceita SQL/campos/expansões do cliente. Dados comerciais: DTOs existentes
ResourceTypeResponse/ResourceResponse/ServiceResponse, conforme kind. Uma entidade por
resposta, sem resolver resource_type_id/inventory_resource_id para conteúdo adicional.
Estados future/available/unavailable/archived preservam o valor real do cadastro.

200 JSONResponse nativa/private,no-store somente após auditoria confirmada; negação
de grant/item/escopo404 com mensagem opaca, JWT inválido401, kind/UUID inválido422,
falha técnica500 sem conteúdo. RespostaOpenAPI union dos três DTOs; nenhuma URL física.
Não montar list/writer/preço/mídia/arquivo/exportação. Grant de catálogo nega rota/profile;
grant de perfil nega rota/catalog. Rotas normais continuam exigindo membership/permissões.

Port público catalog/domain/ports/support_catalog.py:
`read(tenant_id,property_id,kind,item_id) -> ResourceType|Resource|Service`.
Implementação explícita ReadSupportCatalog no dono usa CatalogRepository e confere
IDs/escopo retornados; item ausente levanta CatalogNotFound. Tenancy chama após validar
grant, revalida autoridade/tempo antes da auditoria, converte negações para SupportDenied.
Audit action `support_catalog_read`,entity support_grant,ator operador sem membership,
details property_id/scope/operator_revision/item_kind/item_id,sem conteúdo do cadastro.

Migration0029 aceita somente property_profile/property_catalog. Downgrade recusa linhas
de catálogo inclusive revogadas; nunca converte consentimento. Não muda tabelas de
catálogo, retenção ou outbox. Evidências locais em verification.md; não é validação de produção.
