# Modelo — IMP-006

- files: idUUID PK, tenant_id FK obrigatório, storage_key UUID/string única opaca, original_name<=255 sem slash/backslash/NUL/CRLF, mime_type, size_bytes>0, checksumSHA256 hex64, purpose (knowledge/commercial_media/message_attachment/brand_logo), uploaded_by_membership_id obrigatório no upload, status ready/deleted, created_at UTC e deleted_at opcional coerente. UQ(tenant_id,id); FK composta para autor. Nenhuma URL pública no DTO.
- tenant_branding: tenant_id PK/FK, palette_code opcional, primary_color/accent_color/surface_color hex normalizado, logo_file_id opcional FK composta (tenant_id,logo_file_id)->files(tenant_id,id), version>=1, updated_by_membership_id FK composta e updated_atUTC. Sem row equivale a defaults com versão0. Reset persiste defaults com versão+1 e logoNULL.
- Uso de bytes e auditoria: existentes usage_events/audit_events são reutilizados no upload/save/reset. Dedup upload por file.id, sem contar tentativas novamente.
- Objetos sem row antiga são reconciliáveis; ready sem associação permanece. Não criar commercial_media/documents/ingestão neste pacote.
