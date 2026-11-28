# US21 — auditoria da limpeza confirmada de exportações

US21 concluída e convergida em0040, com121 provas distintas aprovadas e sem skips.
Evidências em [verification.md](../verification.md). IMP017 permanece parcial;semdeploy.
Reutiliza [executorUS19/20](support-audit-retention.md),semnova tabela/port/CLIargs/rota.

## Escopo e provaR68

Dois pares exatos tenant_export_artifact/export_purge_started e
 tenant_export_artifact/export_purged somam-seaos10anteriores:scopeSQL12pares. Join
Artifact.id::text=entity_id/mesmoTenant eJob.id=Artifact.job_id/mesmoTenant. AtoresUser/
MembershipNULL;detailsobjetoJSONapenasjob_idstringcanônica doJob. Não lêconteúdo,
storage_key,checksum outoken,nemlevaJSONàaplicação. TodoAudit.occurred_at≤assessment.

Mínimo:COALESCE(Artifact.expires_at,Artifact.created_at+7diasUTC). Nãohá purging_at
armazenado. Qualquerpurged_atpresente deve ser≥mínimo. Started:PURGING/PURGED,
occurred_at≥mínimo e≤purged_atquandoexiste. Purged:PURGED/purged_atnãoNULL,
occurred_at≥purged_at. Nãoexige igualdade dosclocks:produtor persiste transição antes
deconsultar Clock novamente para audit.

Canonicalstarted aceitaPURGING para proteção/recibo prévio. Prontidão separada exige
ArtifactPURGED e purged_at≤assessment. FalhaI/O,claimperdido ourollbackpósdelete ficam
PURGING e bloqueiam,mesmoseZIPausente. OutboxACK nãoéconfirmação. NãoexigeJobEXPIRED,
ArtifactatualdoJob ououtboxPROCESSED;tentativas históricas/watchdogs pendentes são válidos.

Prazo audit12meses de calendárioUTC inclusivos/clamped desde própriooccurred_at;
confirmação tardia não reinicia. TTLZIP7dias inalterado. Holdpróprio/reviewvencida protege
atéreleaseexplícito. Recibo criado emPURGING conserva canonicalidade no recorded_at
original apósPURGED. EVENT_ID noscomandoshold/receipt édoAuditEvent,nãoArtifactID.

## Persistência, operação e limites

Revision0040_export_cleanup_audit_ret,arquivo0040_export_cleanup_audit_retention.py.
Copia por definição controlada três corpos públicos0039 para helpers
support_audit_0039_is_canonical/support_audit_0039_grant_ended/support_audit_0039_is_target.
CREATEORREPLACE mantém3OIDs públicos. Wrapperprontidão cerca legado porcategoria eevita
emprestar término entreGrant/Hold/Artifact comUUIDigual. Snapshot.grant_endedconserva
nome/tipo/port e significa fonteoperacionalencerrada dastrêscategorias.

Upgrade sófunçõesSQL/semDML;downgrade ACCESS EXCLUSIVE NOWAIT emAudit/keys/receipts/holds/
Tenant/Job/Artifactrecusa qualquerReceipt/Hold/keyretiredantesDDL,poisrecibosemfonte não
guardacategoria. Semhistória restaura corpos/OIDs0039 e removehelpers0040,semDML.

MesmaCLI python -m pousada.support_audit_retention,run[--once|--status]/limit1..100,
hold/release-hold/holds/receipt,erros/status/locks/RC/deferredguards/ledgerUUID/recibo5campos.
Descrição do parser explicita suporte e limpeza de exportações. Due/held/unknown podem
sesobrepor;contagensdeêxito pósCOMMIT. Operadorinicia/supervisiona,semserviço implantado.
Semnovas configurações/tabelas/entidades/ports/rotas/dependências oupermissões.

Retentor apaga sóAuditEvents elegíveis,semI/Odearquivo/provider,nemrepetirlimpeza/
publicação. PreservaArtifact/Job/tokens/todosoutbox/.sealed/holds/recibos/negócio/originais
edezpares anteriores. .sealedédo protocolooperacional existente,nãoalteradoporesteexecutor.
Reciboéaevidência,semnova cópia audit daremoção. Semnovoprazo deexpurgometadados,
certificaçãoWAL/backups/fornecedor/fiscal,deploy oufechamento017/018G1. BASE147/185/186.

Limite da prova: PURGED/.sealed confirma selagem/limpeza da cópia ZIP, não término de
cada leitura de arquivo original. Hoje build lê originais antes de adquirir o lock do
ZIP; fence da fase de leitura e leases duráveis são pré-requisitos de futuro descarte
de originais. US21 preserva esses arquivos e não executa seu descarte.
