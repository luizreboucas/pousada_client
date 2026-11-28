# Contrato US8 — suporte a versão de conhecimento

Implementado/verificado:50provas próprias,195focais,gate2163 sem skips eAlembicdev0031/check.
POST de grants existente aceita property_knowledge,
com operador/pousada/TTL1..120/autoria/key/replay/epoch/revoke atuais. Grants anteriores
não ampliados; downgrade0031 recusa qualquer recibo dessa finalidade antesDDL.

GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/knowledge/documents/{document_id}/versions/{version_id}`
usa JWT próprio, UUIDs estritos, resposta nativa privada/no-store;401JWTinválido,
404opaco para falta de autoridade/item/escopo/documento excluído,422inputinválido.

KnowledgeSupportReader.read(tenant_id,property_id,document_id,version_id) retorna tupla
pura Document/DocumentVersion. ReadSupportDocumentVersion no dono trava documento atual,
nega DELETED e confere tenant/par/escopo explícito da versão. Versão global negada.
Arquivado/draft/failed/versão anterior legíveis para diagnóstico, sem alteração.

SupportDocumentVersionResponse contém tenant_id,document_id,title,source_type,
document_status,document_created_at,document_updated_at,document_created_by_membership_id;
version_id,version,source_text,file_id,scope(property_id/resource_id/service_id),content_hash,
category,language,valid_from,valid_until,processing_status,publication_status,error_code,
created_at,updated_at,created_by_membership_id,published_at. Referências somente UUIDs.
Texto manual é conteúdo cadastrado; upload retorna source_textnull efile_id,sem baixar.
Exclui metadata livre/error_detail/parser/chunker/keys/hashes técnicos/jobs/profiles/
ponteiro publicado global/chunks/vetores/extração/storagekeys/bytesoriginais/configfornecedor.

Tenancy autoriza antes/depois pelo knowledge_grant fixo ehelper privado atual;tenant→user→
document locks,auth_version/operador/epoch/grant/TTL/pousada atuais. Audit action
support_knowledge_read,entitysupport_grant,atoroperador semmembership,IDs de property/scope/
operator_revision/document/version,sem texto ou metadata. Commit da sessão function antes
JSON;falha noCOMMIT não entrega conteúdo nem audit parcial.

Sem lista/busca/export,writer/publicação/reprocessamento/download ou acesso normal como
funcionário. Sem job/I/O externo. Este contrato não fecha017 nem altera retenção/encerramento.
