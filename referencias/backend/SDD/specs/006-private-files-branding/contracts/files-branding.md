# Contratos — IMP-006

## Conhecimento: arquivos públicos internos

Domínio puro em modules/knowledge/domain/files.py: FileRecord frozen keyword-only, FilePurpose enum(knowledge,commercial_media,message_attachment,brand_logo), FileStatus enum(ready,deleted), FileLimits(max_document_bytes,max_image_bytes,max_logo_bytes,max_image_pixels), InspectionResult(mime_type,size_bytes,checksum).

Ports explícitos em knowledge/domain/ports/:
- FileRepository.get(tenant_id:UUID,file_id:UUID)->FileRecord|None; save(file:FileRecord)->None; is_tracked(storage_key:UUID)->bool e check_available()->None (últimos somente reconciliador interno; a verificação deve acessar os metadados antes de qualquer limpeza, inclusive quando não houver candidatos UUID).
- FileStorage.put(storage_key:UUID,content:bytes)->None; get(storage_key:UUID)->bytes; delete(storage_key:UUID)->None; older_than(cutoff:datetime,*,limit:int=100)->tuple[UUID,...]; discard_staging_older_than(cutoff:datetime,*,limit:int=100)->int. Métodos async, I/O bloqueante em thread; nenhuma chave vem do nome do upload. Temporários abandonados também respeitam carência/lote e rejeição de symlink.
- FileInspector.inspect(content:bytes,*,purpose:FilePurpose,declared_mime:str,original_name:str)->InspectionResult async; constructor do adapter recebe FileLimits.

Casos de upload/read/metadata recebem TenantContext público de tenancy, FileRepository e ports necessários, clock/limits/audit/usage. Sem transação própria/commit. `UploadFileInput`(original_name,declared_mime,purpose) fica presentation/dto; o mesmo objeto vai do router ao case, junto dos bytes limitados. Metadados públicos não incluem storage_key ou caminho.

Composition monta adapters; repos infra recebem Depends(get_session,scope='function'). Upload autoriza manage_files; download/metadados exigem manage_files, exceto brand_logo que qualquer membro ativo verificado do tenant pode ler. API não faz decisão de permissão fora do case. Arquivos/temas de outra empresa retornam erro seguro.

## HTTP

- POST /api/v1/tenants/{tenant_id}/files: multipart UploadFile + purpose; 201 FileResponse DTO público (nome do DTO pode ser FileMetadataResponse para não confundir objeto de transporte), native JSONResponse.
- GET /api/v1/tenants/{tenant_id}/files/{file_id}: 200 metadados autorizados.
- GET /api/v1/tenants/{tenant_id}/files/{file_id}/content: native Response(bytes), MIME real, Content-Disposition attachment com filenameUTF8 seguro, Cache-Control private/no-store e X-Content-Type-Options nosniff.
- GET /api/v1/tenants/{tenant_id}/branding: 200 tokens/logoID/version; Cache-Control private/no-cache, ETag contém tenant/version.
- POST /.../branding/preview: mesmo BrandingInput de save, resposta efetiva, sem escrita.
- PUT /.../branding: BrandingInput(expected_version>=0,palette_code opcional,primary_color/accent_color/surface_color opcionais,logo_file_idUUID opcional). Campos ausentes usam preset/defaults; body é substituição completa (logoNULL remove associação). 200 configuração nova; versão obsoleta409.
- POST /.../branding/reset: ResetBrandingInput(expected_version); 200 defaults persistidos em nova versão.

BrandingInput é compartilhado controller/case, Pydantic puro. Preview/save/reset exigem manage_branding owner/manager; GET qualquer vínculo ativo verificado. Reusar TenantContext e permissions_for. Expandir PermissionResponse/OpenAPI com manage_files/manage_branding, preservando permissões anteriores. Modelo branding separado, não duplicar repositório de arquivos; port FileRepository valida file ready+brand_logo+tenant. Lock do tenant antes da validação final do contexto/versão e save/reset.

Paletas: forest default primary#245C47 accent#8A571C surface#FFFFFF; ocean primary#1D4F91 accent#6D3A8A surface#FFFFFF; neutral primary#374151 accent#6B4F35 surface#FFFFFF. Texto#111827. Normalizarhexuppercase; contraste>=4.5:1 para text/primary/accent com surface. Semantic status/fontes não recebem campos de input. Logo raster não precisa passar regra de contraste de texto.

## Limites/configuração e CLI

POUSADA_FILE_ROOT default.private-files; caps documento25MiB, foto10MiB, logo2MiB e imagem40MP, configuráveis positivos. Body limit ASGI cobre maior cap+1MiB overhead e conta bytes recebidos antes do parser; excesso413 seguro e correlationID. Upload lê no máximo cap+1 e valida conteúdo real. Docx precisa container ZIP válido com membros esperados, sem aceitar zip genérico/macros; PDF assinatura/header+trailer básicos sem alegar parse/OCR; textoUTF8 semNUL; imagens decodificadas com formato esperado e sem animação. Arquivos de mensagens têm os formatos permitidos correspondentes, não binário irrestrito.

CLI `uv run python -m pousada.files cleanup-orphans --limit 100`: somente operador local, cutoff default24h, nunca apagar tracked/recente; não seguir symlink. Verificar DB antes de deletar cada órfão; DB indisponível aborta sem limpeza presumida. Compensar objetos após falha imediata de persistência e usar carência para falha de commit posterior. Sem endpoint de exclusão genérica/nenhuma coleta de ready sem associação. API/worker futuros usam o mesmo volume persistente na VPS; backup/retensão de produção seguem seus gates.
