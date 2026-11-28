# US23 — proteção durável dos originais de exportação

Implementado. Fluxo prepareRC→captureRR→COMMIT→admitRC→COMMIT→buildI/O→publishRC.
ExportOriginalUses.admit(scope,originals,now)/release(tenant,artifact) éport público puro;
adapter knowledge recebe mesma sessão. Chamador tenancy mantém locks/revalida autoridade
antes/depois das esperas/inserts. Admit sóBUILDING/RESERVED/claim/tentativaatuais,mesmo vazio.
ReadyFilesúnicos/atuais/descritores iguais;divergência aborta inteiro,zero leitura física.
União idempotente porArtifact/File mantémcreated_at e referências anteriores.

Lease sobrevive a retorno/fail/cancel/timeout/Jobterminal/ACK/restart;semexpiry.
Cleanup mantémprepare→sealI/O→finish;finish confirmaPURGED eapaga sóprópriasleases egrava
audit na mesmaTx. Erro/claimlost/COMMITfail mantémproteção;watchdoghistórico recupera.
ArtifactPURGED impede novaadmissão/restauração mesmoleasesausentes. GuardSQL protegeFile
UPDATEdescritores/DELETE,leaseUPDATE/DELETEprematuro eTRUNCATECASCADE. Manutenção privilegiada
DROP/DISABLE TRIGGER nãoestácoberta;downgradeNOWAITrecusa leases/âncoras antesDDL.

SemnovaAPI/CLI/prazo/purgeFile/deploy. Semprova retroativa de builders antigos ou deoutros
leitores,backup/provedor/fiscal ouconclusão017/018G1. Reset privilegiado sóDB_test emfixtures.
