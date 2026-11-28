# US28 — proteção de File referenciado

Implementada0043:UPDATE real de descritor/status/purpose exigeRC e consulta quatro referências
atuais sob Filelock já detido. Vínculo em qualquer estado nega23514 sanitizado. No-op
retorna antesRC; referências de outra empresa/arquivo não bloqueiam. DELETE continua
sujeito àsFKs; não é acrescentado purger ou comando de revogação.

Tupla:tenant_id,id,status,deleted_at,storage_key,size_bytes,checksum,original_name,mime_type,
purpose. FunçãoVOLATILE protect_file_business_reference;triggerzz apósguard0041;
EXISTS semTenantlock/locks das origens. Índices(tenant_id,file_id) novos emcommercial_media
edocument_versions. DDLRC/NOWAIT nos dois sentidos, sem tocar dados ou OIDs0041/0042.
Histórico anterior não corrigido;legitimidade de remover vínculo exige seu próprio fluxo.


Códigos23514fixos file_business_reference_protected/file_business_reference_requires_read_committed.
Nove campos0041 preservam mensagem/ordem deguardexportanterior;purpose-onlyRC usa novoguard.
Gate113/checks emverification.md;DDLroundtrip conservaOIDs0041/0042,semFilepurge.
