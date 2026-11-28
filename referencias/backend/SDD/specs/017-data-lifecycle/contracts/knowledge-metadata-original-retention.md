# US41 — revisões de metadados do mesmo original (implementadoR88/0055)

Specd910b6d/BASE147/225. Raiz../src,../tests,../migrations. Core0055 publicado em64c2633,49críticosPASS; fechamento emverification.md.

## Contratos congelados

Nenhum modelo/coluna/port/CLI/estado novo. Original4SQL/6domínio,Source4,Candidate2,
Receipt9/VersionKey6,FileKey5 eglobalidentityguard idênticosUS40. DomainReceipt/Snapshot
UPL1..N com ordinais exatamente1..N (limite100existente); manualinalterado. Snapshotchama
sourcehelperquandohasFile/versionsnãoempty/primeira1; compara source.version_id==versions[0].id,
retired/revision/job comoantes. helperprova TODO conjunto. Não remover _writers_settled.

## Funções0055 e história

revision0055_knowledge_metadata_ret/down0054_knowledge_original_ret, somente funções.
PreservarOID/assinaturas:
- knowledge_original_retirement_source(uuid,uuid,timestamptz)→TABLE(file_idUUID,
  storage_keyUUID,version_idUUID,retired_atTIMESTAMPTZ,retirement_revisionBIGINT,cleanup_job_idUUID);
- knowledge_original_retirement_is_complete(uuid,uuid)→BOOLEAN;
- protect_knowledge_retention_receipt()→TRIGGER.
Backups exatos semcolisão (≤63bytes):knowledge_0054_knowledge_original_retirement_source,
knowledge_0054_knowledge_original_retirement_is_complete,
knowledge_0054_protect_knowledge_retention_receipt.

N1 mantémcomportamento0054 exato, inclusivepubdraft/archived; pode delegar backupSource/
Complete semrecursão. N>1 sourcecohort2..100 escopada tenant/doc eV1âncora, ordinais1..N,
mesmoFile/content_hash==File.checksum sóSQL, FileReady/purposeKnowledge/exclusivodoc,
source_textNULL/processingREADY/parser/chunkerNN. D.created≤V1.created≤F.created≤retired;
V2+created≥F.created, nondecreasingporordinal, cadaV.created≤updated≤retired, datasfinitas.
OtherDocfileRef/unknown/multifile/active/publishedpointer/holds/leases/capturas/efeitos
mantêmnegativaUS40;assessmentNULL apenasstructuralintent, nãoKReceipt.recordedAt.

Históriaplural: cada draft semP succeeded; cada superseded temPpróprio succeeded/gen1/
finished_at==V.published_at eexatamenteumPsucessor scopingtenant/doc,
expected_current_version_id==V.id,revisionmaior,finished_at==V.updated_at. Targetedcleanup
succeeded/gen1/target_document_version_id==V.id,retirement_revision==Psucessor.revision,
created_at==Psucessor.finished_at. Archived publicada temPpróprio finished==publishedAt,
V.updatedAt==wholeCleanup.createdAt; quandoháhistóriapublicada exatamenteumaarchived,
quando nãohá todasdraft. Pubjobsválidoscomrevision>0/<wholeRevision eR62completo.
SucessãoporP.revision/timestamps, NUNCAporordinalversão. Qualquerambiguidadepreserva.

## Exatidão e atomicidade

MesmoTenant→Doc→Receipt/holds→V/jobs/events/File/Key NOWAIT antesFence. PendingReceipt/
TODASVersionKeys→Original→FileKeymarker→Receiptmark enquantoD/V/Jvivem→DELETEtodos→
Filedeleted→deferredfinal. UploadReceiptmarkprova countsiguais e join exato de cadaKeycomV
(id,tenant,doc,version,client_request_key,created_at), semextra/faltante. Manualigual0054.
Completeplural requerKeycohort1..N e todasdatasválidas, fontesDoc eportodosKeyIDs ausentes
(D/V/C/R/I/P/J), mesmaorigem/FileKey/Filependingouausentepurged eholdsrefs. Chavesimutáveis
não podem reduziroconjuntoapósprova. PhysicalSQL→FS→SQL jáUS40,1File/purgeúnica;semnovosIO.

## Manutenção e evidência

UP RC/locksfulltransitivosACCESS EXCLUSIVENOWAIT antesDDL, semnegócioDML. DOWNmesmopreflight
recusa qualqueruploadReceiptremovedcom≥2Keyscope antesDDL;singularcompatívelpodevoltar0054.
Restaurar3corpos/OIDs exatos, dropapenasbackupspróprios, preservartodasfontes/bytes/43audit.
0054fixFKbackfillnominalmantido. TesteUS40derecusa0054 entraemsuarevisãoantesassessment,
restaurarheademfinallyecompararcorpos/OIDs; não confundirDDLlegítimo0055 comrecusa0054.

Prova realupload→metadatav2/v3→READY→publish/substituteinclusiveordem1,3,2→wholecleanup→
30dias→todasfontes/metadatafora/1FSoriginalpurged; embeddingsdeterminísticossintéticos.
NuclearnegsprovaexatadasKeys/statussuperseded/targetedcleanup/históriaparcial/clock;
proteçõesUS40/cancel/retry/COMMIT/replay/crossTenant/OIDs/maintenance. Gatecomplementar
únicofechamento/BASE226/converge. Provider/fiscal/backup/ZIP/018G1/IMP017permanecempendentes.


T389–391 implementados: Sourceplural exige também completude da sequênciaP de revisões:
wholeRevision==count(P)+1 e count(distinctP.revision)==count(P)==count(P in1..wholeRevision-1).
Isto fecha históriafaltante seminferirordemordinalVersion. Origem/ports/DDLtables iguais.
Source/Complete/Receipt guardpreservamtrêsOIDs, N1delegaçãoexata ecardinalidadeKeysN.
49 críticos distintos PASS (22PG/27unit); gatecomplementar eBASE226/converge pendentes.


T392/gate2924b6d aprovado:89 distintosPASS/zero skips(49críticos+40complementares), sem
falhas no complemento ou novoescopo. Dev0055/check/API200/3CLIcoldreadonly e1066format/
mypy993/131depsPASS. DocumentaçãoBASE226/T393 alinhada, convergependente; nenhuma
funcionalidade fora do recorte ou prova de fornecedor/backup/fiscal presumida.
