# Contratos de mídia comercial — IMP-007 / responsável E

E usa o domínio e os contracts de A, além de importar `PublicationStatus` de D. Não duplica esses contratos.

## Entidade e ports

`catalog/domain/media.py` define `CommercialMedia` como dataclass `frozen` e `kw_only`, com os campos nesta ordem:

```python
id: UUID
tenant_id: UUID
property_id: UUID
file_id: UUID
resource_type_id: UUID | None
resource_id: UUID | None
service_id: UUID | None
caption: str
is_illustrative: bool
status: PublicationStatus
valid_from: datetime | None
valid_until: datetime | None
version: int
created_at: datetime
updated_at: datetime
```

No máximo um entre `resource_type_id`, `resource_id` e `service_id` pode ser informado. `caption` tem limite de 500 caracteres. `is_illustrative` é obrigatório. A versão é positiva e os timestamps são UTC. A validade usa o intervalo `[start, end)`; valores `None` não impõem limite. Aplicam-se também os limites e as verificações comuns de identidade e escopo.

`catalog/domain/ports/media.py` define `CommercialMediaRepository(Protocol)`:

```python
async def get(
    tenant_id: UUID,
    property_id: UUID,
    media_id: UUID,
    *,
    lock: bool = False,
) -> CommercialMedia | None: ...

async def list_for_property(
    tenant_id: UUID,
    property_id: UUID,
    *,
    limit: int = 50,
    offset: int = 0,
    resource_type_id: UUID | None = None,
    resource_id: UUID | None = None,
    service_id: UUID | None = None,
) -> tuple[CommercialMedia, ...]: ...

async def save(value: CommercialMedia) -> None: ...
```

Os filtros de escopo da listagem aceitam no máximo um alvo específico.

O mesmo arquivo define `PublishedMediaReader(Protocol)`, um port interno e confiável, sem ator e sem HTTP:

```python
async def get(
    tenant_id: UUID,
    property_id: UUID,
    media_id: UUID,
) -> CommercialMedia | None: ...

async def get_content(
    tenant_id: UUID,
    property_id: UUID,
    media_id: UUID,
) -> tuple[CommercialMedia, FileRecord, bytes] | None: ...
```

O reader revalida tenant e pousada ativos, publicação e validade, alvo atual disponível e arquivo `READY` com finalidade `COMMERCIAL_MEDIA` do mesmo tenant. Associação ausente ou inelegível retorna `None`. Falha de conteúdo é apresentada pela API como o erro seguro `CatalogMediaUnavailable`. Não retornar URL pública nem `storage_key`.

## Leitura publicada e operação por membro

`ReadPublishedMedia` implementa `PublishedMediaReader` em `application/use_cases/media.py` e recebe as dependências nesta ordem:

```python
ReadPublishedMedia(
    media: CommercialMediaRepository,
    catalog: CatalogRepository,
    files: FileRepository,
    storage: FileStorage,
    tenants: TenantRepository,
    properties: PropertyRepository,
    clock: Clock,
)
```

`get_metadata` verifica a elegibilidade atual. `get_content` também confere tamanho e SHA-256 e usa o armazenamento privado existente. Não criar outro adapter físico de armazenamento.

`CatalogMedia` fica em `application/use_cases/media.py` e recebe as dependências nesta ordem:

```python
CatalogMedia(
    context: TenantContext,
    tenants: TenantRepository,
    media: CommercialMediaRepository,
    catalog: CatalogRepository,
    files: FileRepository,
    storage: FileStorage,
    reader: PublishedMediaReader,
    audit: AuditRepository,
    clock: Clock,
)
```

Seus métodos assíncronos são `create`, `update`, `archive`, `get`, `list` e `get_content`. Os argumentos de escopo seguem tenant, pousada e ator; depois vêm ID da mídia e command/query, quando aplicáveis. As rotas devem usar argumentos nomeados. Os métodos retornam metadados do domínio; `list` retorna `(tuple[CommercialMedia, ...], next_offset: int | None)` e `get_content` retorna `(CommercialMedia, FileRecord, bytes)`.

Um gestor pode pré-visualizar rascunhos dentro do próprio contexto; os demais membros veem apenas publicações elegíveis. Não há hard delete nem limpeza dos bytes. As operações CRUD bloqueiam o tenant, exigem contexto atual com `manage_catalog`, conferem versão e escopo do arquivo, e exigem alvo disponível e arquivo pronto para publicação. A auditoria é atômica. Uma atualização pode trocar o alvo, desde que continue na mesma pousada e use arquivo válido; a versão esperada impede sobrescrever outra edição.

## DTOs e paginação

`catalog/presentation/dto/media.py` define:

| DTO | Contrato |
| --- | --- |
| `CreateCommercialMediaInput` | `file_id`, IDs de alvo opcionais, `caption` com padrão `''`, `is_illustrative` obrigatório, `status` com padrão `DRAFT`, `valid_from` e `valid_until`. |
| `UpdateCommercialMediaInput` | Os mesmos campos de `CreateCommercialMediaInput` e `expected_version >= 1`. |
| `MediaListQuery` | `CatalogPage` e IDs de alvo, com no máximo um alvo específico. |

A resposta pública contém todos os dados da associação, mas nenhum caminho, `storage_key` ou token de arquivo.

A paginação não pode ocultar permanentemente itens quando a revalidação do `FileRepository` os filtra. Examinar `limit + 1` candidatos brutos, filtrar os itens elegíveis e calcular `next_offset` a partir do offset dos candidatos mais o limite, mesmo que não reste nenhum item visível na página. Não calcular total nem fazer loop sem limite. Gestores veem todos os registros do escopo; não gestores veem apenas publicações elegíveis. A leitura de metadados do arquivo ocorre somente pelo port público; não fazer join com ORM de knowledge.

## Rota e composição

`catalog/presentation/media_router.py` usa o prefixo `/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/media` e expõe:

| Operação | Resposta |
| --- | --- |
| POST | 201 |
| GET de página | `items` e `next_offset` |
| GET por ID | 200 |
| PUT por ID | 200 |
| DELETE por ID com `VersionInput` | 204 |
| GET por ID em `/content` | 200, bytes privados, nome seguro em UTF-8 e `nosniff` |

Após construir o DTO, usar respostas nativas do FastAPI. Erros: ausente ou inelegível 404, acesso negado 403, conflito de versão 409, entrada inválida 422 e conteúdo indisponível 503. O provider `get_catalog_media` fica em `composition/catalog.py`. O provider `get_published_media` compõe o reader interno para consumidores futuros IMP-010/015.

## Persistência e testes

`CommercialMediaModel` fica em `infrastructure/persistence/media_models.py`; `SqlAlchemyCommercialMediaRepository` fica em `infrastructure/persistence/media.py`. A migration é `0011_commercial_media`, com down revision `0010_catalog_pricing`. FKs compostas cobrem tenant/arquivo e tenant/pousada/alvo. Constraints `CHECK` validam versão, quantidade de alvos, limites de vigência e estado.

Não há necessidade de IDs de autor fora dos registros de auditoria. Os testes são `tests/unit/test_catalog_media.py`, `tests/integration/test_catalog_media.py` e `tests/api/test_catalog_media.py`. Usar filesystem temporário real; testes PostgreSQL só após autorização do parent. Os casos devem provar que arquivos físicos ausentes ou com checksum incorreto não são compartilhados; também devem cobrir validade expirada, rascunho, arquivo de outro tenant, pousada incompatível e arquivamento sem remoção dos bytes.
