# Contract — limpeza física por índice IMP-012-B

Este contrato complementa [reindex.md](reindex.md). A limpeza B tem escopo físico explícito e não amplia `DocumentVectorCleanupJob` de A.

## Agregado e escopos

`IndexVectorCleanup` tem `create(...)` e `reconstitute(...)`, usando uma união tipada:

```python
@dataclass(frozen=True)
class WholeIndex:
    vector_index_id: UUID

@dataclass(frozen=True)
class VersionOnIndex:
    vector_index_id: UUID
    document_version_id: UUID

IndexCleanupScope = WholeIndex | VersionOnIndex
```

O agregado persiste tenant, scope, request key/hash, status, attempt generation, ordinal/cursor, current event, timestamps e erro seguro. Compensation opcional referencia uma origem tipada:

```python
@dataclass(frozen=True)
class IndexingJobWriter:
    job_id: UUID
    event_id: UUID
    generation: int
    claim_token: UUID

@dataclass(frozen=True)
class PublicationJobWriter:
    job_id: UUID
    event_id: UUID
    generation: int
    claim_token: UUID

CleanupWriter = IndexingJobWriter | PublicationJobWriter
```

O registro também preserva `writer_physical_vector_index_id`, que pode diferir do índice mutável atual do job de publicação após retarget. No SQL, writer_indexing_job_id e writer_publication_job_id são colunas nullable separadas, cada uma com FK composta de tenant para a tabela concreta. Um CHECK XOR exige a coluna correspondente ao discriminante, ou ambas nulas sem writer; não existe FK condicional fictícia nem tabela genérica de writers. O domínio mantém a união tipada; nunca se infere o tipo pelo ID. O evento/callback do writer não autoriza alterar esse job.

- `WholeIndex` só é aceito se o índice alvo não estiver ACTIVE. Cutover bem-sucedido agenda esta limpeza para o antigo índice RETIRING. Ela remove somente IDs/records desse índice; não apaga a coleção por nome nem alcança versões no índice novo.
- `VersionOnIndex` só é aceito se a versão exata for terminalmente inelegível e o trabalho que poderia gravar estiver cercado, sem claim ou retry aceito. `current_published_version_id != version_id` sozinho não basta: draft READY/retryable e retry REINDEX no mesmo par continuam válidos. No ACTIVE, essa modalidade nunca remove outra versão; para índice antigo também permanece limitada à versão informada.
- Escrita tardia num índice RETIRED cria nova intenção `WholeIndex` para aquele índice e não o reabre. Escrita tardia de versão stale no índice ACTIVE pode criar `VersionOnIndex` somente após provar que a versão não é corrente nem retryable.

Intenções são idempotentes por tenant/request key/hash e incluem scope e writer claim/event/generation quando forem compensação. Intenções diferentes coexistem; não existe unique não-terminal global por índice. Deletes de IDs exatos são idempotentes, e uma escrita nova depois de um cursor anterior cria outra intenção durável.

## Eventos e I/O

`knowledge.index_cleanup_batch.v1` carrega somente `schema_version`, cleanup job ID, generation, batch ordinal, índice físico, scope discriminado e referência opcional tipada do writer. Sem texto, vetor, namespace, token ou IDs externos em payload.

Em transações curtas tenant-first, o caso prepara até32 IDs persistidos do escopo e prova que não há claim conhecido que ainda possa escrever no escopo. SQL fecha antes de cada chamada Chroma; timeout externo é no máximo8s. O adapter usa somente índice e profile persistidos, `get_collection`, `get(..., limit<=32, include=[])`, `delete(ids=...)` e readback de ausência. Nunca cria coleção nem chama `delete_collection`.

Depois que o cursor SQL chega ao fim, o handler faz probe externo limitado do escopo usando o namespace persistido. O probe retorna no máximo um ID, sem documentos ou embeddings. Se houver ID, um novo lookup SQL tenant-first o associa a um `VectorRecord` do mesmo índice e, para `VersionOnIndex`, à versão exata; só então o handler pode deletar e verificar aquele ID. Se nenhum record conhecido corresponder, não remove o ID externo e marca `index_cleanup_mismatch` seguro para recuperação operacional. Se houver record associado que ficou atrás do cursor, o worker remove apenas o ID conhecido e revarre páginas SQL bounded; nunca autoriza delete somente pelo valor devolvido pelo provider. Se o probe não encontrar ID, liquida sucesso com a afirmação limitada: o escopo observado estava vazio naquele instante. Não afirma permanência contra escrita remota já em voo ou posterior.

Se uma chamada remota expirada terminar depois da observação final, seu callback conserva o índice físico preparado, não altera o writer atual e agenda compensação nova. O índice continua RETIRED; a limpeza anterior continua sendo um fato concluído da observação feita, e a nova intenção mostra o efeito tardio. A publicação/cutover nunca depende de deletar primeiro o índice antigo.

Para `WholeIndex`, marcar o índice RETIRED ocorre só depois de cursor SQL completo e probe externo vazio, em liquidação tenant-first. Para compensação em índice já RETIRED, status não muda. `VersionOnIndex` nunca muda lifecycle do índice. Falha/indisponibilidade/mismatch mantém cursor e progresso confirmados para retry explícito; o endpoint não restaura publication nem status do documento. Como várias intenções de limpeza podem coexistir por índice, status/retry sempre recebem `cleanup_job_id` explícito; nunca escolhem por índice ou generation isoladamente.

## Teste de aceite obrigatório

PostgreSQL e Chroma reais devem provar: limpeza old-index preserva a cópia da mesma versão no índice novo; cleanup page de IDs em lotes <=32; probe final detecta ID de VectorRecord conhecido atrás do cursor e revarre/delete apenas esse ID; probe de ID sem record SQL correspondente não apaga nada e falha com mismatch seguro; reentrega após ACK perdido é idempotente; duas intenções de compensação distintas para o mesmo índice coexistem e status/retry selecionam ID explícito; escopo WholeIndex em ACTIVE é recusado; VersionOnIndex recusa draft READY/retryable, mas aceita versão comprovadamente terminal; late callback após índice RETIRED cria nova compensação sem reabrir status; nenhuma sessão SQL permanece aberta durante `get`/`delete`/readback/probe; logs/outbox/audit não guardam texto ou conteúdo do vetor.
