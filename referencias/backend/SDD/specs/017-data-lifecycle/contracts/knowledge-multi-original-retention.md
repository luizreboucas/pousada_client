# US42 — vários originais exclusivos do documento (plano R89)

Spec85b818a/BASE147/227. Implementação em ../src, ../tests e ../migrations.
Contrato implementado no core ebe483f; gate4fe3374 aprovado (110distintos/zero skips). Dois agentes por padrão; terceiro nesta implementação
justificado por uma frente física independente da prova SQL e da retirada lógica.

## Modelo e contratos congelados

Original SQL mantém quatro campos: document_id,tenant_id,file_id,purged_at. PK passa a
file_id, identidade natural já globalmente única. Domain Original mantém seis campos e
create/reconstitute/complete; removed_at deriva do KReceipt e storage_key do FileKey.
Nenhum UUID, hash, contador, estado ou mapa versão–arquivo adicional é persistido.
Receipt9/VersionKey6/FileKey5 e FK tripla existente conservam campos e identidade.

Snapshot.original_sources: tuple[KnowledgeOriginalSource,...]=() substitui o singular.
Sources4 ordenados por file_id, IDs e storage_keys únicos, limite100; escopo tenant/doc
confere no blocker. Manual exige tuple vazio/semFile; upload exige Sources não vazio e
coorte1..N consecutiva. Source SQL retorna uma linha por File, somente quando TODOS os
FileGroups forem comprovados, com a primeira versão por ordinal como version_id âncora.
Snapshot lê V.id/version/file_id e compara conjunto distinto de Files e âncoras exatas,
retired/revision/job, antes de criar Source4; ainda executa R62 completo sem substituição.

KnowledgeRetentionRepository.remove(receipt,snapshot,*,originals:
 tuple[KnowledgeOriginalRetirement,...]=())->KnowledgeRemovalResult.
App usa create para cada Source, mesmo removed_at=now, sem IDs inventados. Manual mantém
chamada antiga sem keyword. Adapter exige igualdade exata ordenada antes de qualquer DML.
KnowledgeOriginalCandidate agora tenant_id/document_id/file_id (três UUIDs puros).
Port físico get(t,doc,file_id,*,for_update=False)->Original|None, candidates(*,limit,
after_document_id=None,after_file_id=None)->tuple[Candidate,...], finish(Original), counts().
Complete.complete(t,doc,file_id)->status exige File exato, Tenant primeiro e clock só após
releitura não terminal; repositório finish filtra tenant/doc/file e RETURNING file_id.
Clean e storage.purge_retired permanecem inalterados, sem SQL aberto durante I/O.

## DDL e três funções

revision0056_knowledge_multi_original/down0055_knowledge_metadata_ret. Sem DML/backfill.
Trocar pk_knowledge_original_retirements(document_id) por mesmo nome(file_id);
remover uq_knowledge_original_retirements_file redundante; preservar uq_scope tripla e
FKs receipt/file_identity/Key reversa diferida. Mesmo checkpurged finito e cinco guardsTRUNCATE.
ix_knowledge_original_retirements_pending passa(document_id,file_id) WHEREpurged_atNULL;
novo ix_knowledge_original_retirements_document(tenant_id,document_id,file_id) cobre irmãs.

Preservar três OIDs e assinaturas:
knowledge_original_retirement_source(uuid,uuid,timestamptz)→TABLE seis campos existentes;
knowledge_original_retirement_is_complete(uuid,uuid)→bool;
protect_knowledge_retention_receipt()→trigger.
Backups exatos, nomes≤63bytes:
knowledge_0055_knowledge_original_retirement_source,
knowledge_0055_knowledge_original_retirement_is_complete,
knowledge_0055_protect_knowledge_retention_receipt.
Demais funções0054/0055/FileKey/File/Intent/sharedguards e43Audit mantêm corpos/OIDs exatos.

## Prova e ordem indivisível

Uma origem delega comportamento0055 exato. Vários Files: V1..N READY, source_textNULL,
parser/chunkerNN, datas finitas não decrescentes; cada File exclusivo do Doc e KNOWNREADY.
Por FileGroup: maxOrdinal-minOrdinal+1=count, hashV==File.checksum só SQL, primeiraVersion
created≤File.created≤retired, reutilizações created≥File.created eupdated≤retired.
História publicada/substituída e sequênciaP completa0055, wholecleanup/ACK/capturas/
leases/holds/referências preservados. FileGroup não comprovado impede retorno de QUALQUER
Source: count(provenFiles)==count(expectedGroups) antes de emitir linhas.
Markers por File podem ser NULL ou doc próprio com Intent exato pending e KReceiptpending;
essa regra permite inserir a segunda origem quando a primeira já foi marcada.

Tenant→Doc→Receipt/holds→Version/chunks/jobs/events→TODOS Files/Keys porUUID, NOWAIT em
savepoint antesFence. PendingReceipt/TODASKeys→TODOSIntents/markers→Receiptremoved ainda
com D/V/J vivos→DELETEJ/P/R/I/chunks/V/D→desativarTODOSFiles no mesmo commit. Receiptmark
valida bijeção SourceSet↔IntentSet+Keymarkers e V↔VersionKeys (seis fatos exatos). Não aceita
apenas arquivo/versão âncora válida, nenhuma retirada parcial em falha ou concorrência.

Complete global com várias origens comprova um Receiptremoved upload e Keycohort1..N,
ausências por TODOSKeyIDs e Doc,2≤OriginalCount≤KeyCount e NENHUMA origem inválida:
LEFTJOINFileKey exata tenant/file/doc/storage binding; pending requer Filedeleted e
File.deletedAt==Receipt.removedAt; purged requer purged≥removed eFileausente porid/storage.
Irmãs podem misturar pending/purged. Conjunto é imutável: INSERT pósDoc removido falha,
Intents/Keys não podem ser apagados ou reatribuídos. Guard FileDELETE consulta estado
global antes de tirar o alvo; IntentUPDATE seguinte valida só ausência/fatos do próprio
File, sem exigir estado global no intervalo; deferred confirma todas as irmãs no commit.

## Física, cursor e operação

Leitura curtaRC→FS exata foraSQL→finalTenant/Receipt/IntentFile/File/Key→Filedelete+
purged_at do File exato na mesmaTx. Conta após commit, não depois apenas do unlink.
Candidate ordem(document_id,file_id); dois cursors opcionais. File sem Doc é inválido;
sóDoc significa começar depois do documento inteiro; par significa seguir depois daquela
origem dentro do Doc. Result after_document_id/after_file_id são ambosNone no EOF.
Cursor marca último TENTADO (varredura), não confirmação: failed/busy permanecem pendentes,
EOF reinicia varreduraNone/None, --once sem cursor retenta pendentes. Assim não há starvation
por página de falhas nem salto de irmãs não tentadas. Não alegar purga integral por EOF.
CLI preserva --after-document-id e adiciona --after-file-id, valida par antesSettings/DB;
JSON inclui ambos. Contagens são por original/File; lógico continua por documento.
Erro/log só código e IDs opacos de documento/arquivo, sem paths/nomes/hash.

## Manutenção, compatibilidade e prova

UP/DOWN RC/fulltransitiveACCESS EXCLUSIVENOWAIT antesDDL. DOWN recusa GROUPBYdocument_id
HAVINGcount(*)>1 antesDDL, inclusive todas purgadas. Uma origem porDoc, ainda que muitas
versõesUS41, volta0055 sem DML; restaurar PKdoc/UQfile/índicependingdoc/três corpos/OIDs
exatos e remover só índice/backups próprios. Não alterar0054/0055.

Root ajusta logical/domain/ports/models/fixture/testes; SQL auxiliar sómigration; terceiro
físico sóadapter/case/composition/CLI e teste de ciclo. Root único DB/checks/testes/Git.
Composição física registra User/Channel parents: leitura fria atual resolveCLI, mas falta
resolver todoFKgraph; corrigir e provar coldFK semHTTP, API/devcheck continuam no gate.

Fixture opt-in new_upload_versions (ordinais com novoFile, default(1,)), files:
tuple[FileRecord,...], file_contents:Mapping[UUID,bytes]; campos legados file_id/storage_key/
content/version_id continuam a primeira origem. version_ids contém todas. ProdutoresHTTP
novaversion/upload e metadata, parser/worker/Chroma locais reais, embeddings sintéticos.
Nuclear doisuploads+metadados porgrupo→publicar/substituir→wholecleanup→30dias→SQLtodo→
FSporFile/partialfailure/retry. Cobrir all-or-noneSource/Intent/Keys, proteção no segundo
File, arquivo ausente não é prova, duasexecuções/failedCOMMIT/cancel/oldwriter/RR, lote1
cortandoDoc:File1falha→File2→EOF→nova varredura retentaFile1. TrêsOIDs/backups/PK/FKs/
DOWNsingular/multirecusa/reset/coldmetadata. Críticos antespush coeso, gateproporcional no
fecho uma vez, docsBASE228/converge. Semprovider/fiscal/backup/018G1/IMP017completo.


## Resultado T402

BASE228: PKfile/SourceSet/IntentSet/Complete universal e cursor por original implementados
e comprovados. 67 críticos +43 complementares distintos, sem sobreposição;57 PG/FS,
43 domínio e dez arquitetura. Dev0056/check/API200/CLIsreadonly/coldFK PASS. Nenhum
fornecedor, backup, conservação específica ou IMP017 completo certificado. Convergência
e fecho permanecem T403–404; documentação reutiliza o gate aprovado.
