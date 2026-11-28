# US29 — download privado revalidado

Implementado. GETprivadodeconteúdo fixaRCantesJWT na sessãocompartilhada usando dependency
existente. Files.get_content preserva leitura/autorização inicial ehash;depoisdofimreal
reavaliaTenantContext/File ecompara tenant/id/storage_key/size/checksum/name/mime/purpose.
Divergência→FileUnavailable503;DELETED/ausente/contextonegado→404;roleinsuficiente→403;
falhaSQL→erro genérico semconteúdo. Stable/logo/papelaindapermitido conservamresultado.
Semrefetch/novoport/DDL/alterarmetadata-upload. Reautorização não éautenticaçãoJWTcontínua:
ActorUUIDsemclaims,nãoauth_version/exp check novo,nemrevogação doúltimobyte/cópiasjáfeitas.


Gate66distintos/zero skips,Ruff980/mypy919/dev0043check/API200 emverification.md.
20novosHTTPPG/filesystemreaisincluemengineRRisolado,EXwait ebackendpróprioperdido.
