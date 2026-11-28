# Contratos principais congelados — IMP-007

## Valor compartilhado

O arquivo `shared/domain/amenity.py`, sob responsabilidade de A, define os valores puros usados pelo catálogo e pelo perfil da pousada:

| Tipo | Contrato |
| --- | --- |
| `Availability(StrEnum)` | Valores `available`, `future` e `unavailable`. |
| `AmenityFact` | Dataclass `frozen` e `kw_only`, com `name: str` entre 1 e 120 caracteres e `status: Availability`. |

`AmenityFact` usa apenas a biblioteca padrão e `DomainError`. A deve publicar esse checkpoint antes de C começar. As comodidades de cada entidade são uma tupla com até 64 fatos; nomes repetidos após `casefold` são inválidos.

## Domínio do catálogo

Os tipos ficam em `catalog/domain/catalog.py`. São dataclasses `frozen` e `kw_only`; os campos estão descritos em `data-model.md`.

| Enum | Membros e valores serializados |
| --- | --- |
| `OfferStatus` | `AVAILABLE`, `FUTURE`, `UNAVAILABLE`, `ARCHIVED`; valores em `lower_snake_case`. |
| `ResourceKind` | `ROOM`, `CHALET`, `SPACE`; valores em `lower_snake_case`. |
| `PricingMode` | `FIXED`, `QUOTE`; valores em `lower_snake_case`. |
| `OccupancyBasis` | `STAY_DATE`, `TIME_SLOT`; valores em `lower_snake_case`. |
| `AllocationMode` | `EXCLUSIVE`, `SHARED`; valores em `lower_snake_case`. |
| `ServiceKind` | `DAY_USE`, `MEAL`, `COFFEE`, `EVENT`, `OTHER`; valores em `lower_snake_case`. |

`ResourceType`, `Resource` e `Service` têm `version >= 1` e timestamps em UTC. Nomes têm de 1 a 120 caracteres. Descrições podem ser vazias e têm limite de 10.000 caracteres. `code` aceita de 1 a 80 caracteres ASCII que correspondam a `[A-Za-z0-9_.-]`.

`capacity` e `guest_capacity`, quando presentes, são inteiros entre 1 e 2.147.483.647. `capacity` de um recurso `EXCLUSIVE` deve ser 1. `ResourceType.amenities` e `Resource.amenities` são tuplas de `AmenityFact`; `Resource.guest_capacity` é opcional.

Os campos de identidade, tenant, pousada e `created_at` são imutáveis. A versão é sempre positiva. Após a criação, `occupancy_basis`, `allocation_mode` e `capacity` ficam imutáveis até IMP-013; `guest_capacity` continua editável com controle de versão. Essa restrição é explícita e não simula uma validação contra alocações que ainda não existem.

`catalog/domain/errors.py` define `CatalogDomainError(DomainError)` e `CatalogIdentityConflict(CatalogDomainError)`. `CatalogIdentityConflict` representa conflito conhecido de unicidade de código no banco. Outros domínios podem declarar erros especializados em seu próprio `domain/errors.py` quando necessário. O domínio permanece sem dependência de framework.

## Ports do catálogo

O arquivo `catalog/domain/ports/catalog.py` define `CatalogRepository(Protocol)` com os seguintes métodos assíncronos:

```python
async def get_resource_type(
    tenant_id: UUID,
    property_id: UUID,
    resource_type_id: UUID,
    *,
    lock: bool = False,
) -> ResourceType | None: ...

async def get_resource(
    tenant_id: UUID,
    property_id: UUID,
    resource_id: UUID,
    *,
    lock: bool = False,
) -> Resource | None: ...

async def get_service(
    tenant_id: UUID,
    property_id: UUID,
    service_id: UUID,
    *,
    lock: bool = False,
) -> Service | None: ...

async def list_resource_types(
    tenant_id: UUID,
    property_id: UUID,
    *,
    limit: int = 50,
    offset: int = 0,
) -> tuple[ResourceType, ...]: ...

async def list_resources(
    tenant_id: UUID,
    property_id: UUID,
    *,
    limit: int = 50,
    offset: int = 0,
) -> tuple[Resource, ...]: ...

async def list_services(
    tenant_id: UUID,
    property_id: UUID,
    *,
    limit: int = 50,
    offset: int = 0,
) -> tuple[Service, ...]: ...

async def save_resource_type(value: ResourceType) -> None: ...
async def save_resource(value: Resource) -> None: ...
async def save_service(value: Service) -> None: ...
```

`CatalogInventory(Protocol)`, no mesmo arquivo, expõe somente `get_resource` com a assinatura acima. `SqlAlchemyCatalogRepository(CatalogRepository, CatalogInventory)` implementa `FOR UPDATE` quando `lock=True`. Depois de aguardar o lock, a leitura atualiza os dados carregados. O lock permanece até o fim da transação compartilhada da requisição.

No IMP-013, o caso de uso valida o contexto e bloqueia os recursos em ordem crescente de ID. A agenda consome esse port e nunca importa os models SQLAlchemy de catalog.

## Casos de uso e apresentação — responsável B

`catalog/application/errors.py` declara os erros compartilhados pelos casos de uso do catálogo:

- `CatalogDenied`
- `CatalogNotFound`
- `CatalogConflict`
- `InvalidCatalogInput`
- `CatalogMediaUnavailable`

Todos derivam de `UseCaseError`. B cria esses erros primeiro; D e E os importam e não alteram o arquivo comum.

`presentation/dto/common.py` define `Input(BaseModel)`, com `frozen`, `extra="forbid"` e `hide_input_in_errors`; `CatalogPage(limit: int)` aceita de 1 a 100 e tem padrão 50, e `offset: int` tem mínimo 0; `VersionInput(expected_version: int)` exige mínimo 1. B publica esse checkpoint para D e E.

`presentation/dto/catalog.py` define os seguintes campos de entrada:

| DTO | Campos |
| --- | --- |
| `CreateResourceTypeInput` | `name`, `kind`, `description`, `amenities`, `pricing_mode`, `status`. |
| `UpdateResourceTypeInput` | Os campos de `CreateResourceTypeInput` e `expected_version >= 1`. |
| `CreateResourceInput` | `resource_type_id` opcional, `code`, `name`, `description`, `amenities`, `occupancy_basis`, `allocation_mode`, `capacity`, `guest_capacity` opcional e `status`. |
| `UpdateResourceInput` | Os campos de `CreateResourceInput` e `expected_version >= 1`. |
| `CreateServiceInput` | `name`, `kind`, `description`, `requires_human`, `requires_schedule`, `requires_advance_payment`, `inventory_resource_id` opcional, `pricing_mode` e `status`. |
| `UpdateServiceInput` | Os campos de `CreateServiceInput` e `expected_version >= 1`. |

`status` tem padrão `FUTURE`; definir `AVAILABLE` explicitamente torna a oferta disponível. `description` e `amenities` têm padrão vazio. As respostas públicas são tipadas e não expõem caminhos de persistência. Não criar Commands ou Queries separados que dupliquem esses DTOs.

`Catalog` fica em `application/use_cases/catalog.py` e recebe as dependências nesta ordem:

```python
Catalog(
    context: TenantContext,
    tenants: TenantRepository,
    catalog: CatalogRepository,
    audit: AuditRepository,
    clock: Clock,
)
```

Para cada entidade — resource type, resource e service — há métodos `create_*`, `update_*`, `archive_*`, `get_*` e `list_*`, com os nomes completos abaixo:

| Entidade | Métodos |
| --- | --- |
| Resource type | `create_resource_type`, `update_resource_type`, `archive_resource_type`, `get_resource_type`, `list_resource_types`. |
| Resource | `create_resource`, `update_resource`, `archive_resource`, `get_resource`, `list_resources`. |
| Service | `create_service`, `update_service`, `archive_service`, `get_service`, `list_services`. |

Os argumentos seguem esta ordem: `tenant_id`, `property_id`, `actor_id`, depois o ID da entidade quando houver e, por fim, o command ou query. As rotas devem usar argumentos nomeados para evitar confundir os três UUIDs de escopo. Create recebe o respectivo `Create...Input`; update recebe o `Update...Input`; archive recebe `VersionInput`; list recebe `CatalogPage`. Os métodos retornam a entidade ou uma tupla de entidades; archive retorna `None`.

Toda mutação bloqueia o tenant antes de validar o contexto e bloqueia a entidade existente para atualização. A versão esperada deve coincidir e a auditoria é atômica na mesma transação. Categoria de recurso e inventário de serviço devem pertencer ao mesmo tenant e à mesma pousada. O recurso associado a um serviço deve ter `SHARED`. Reclassificar o recurso é permitido; alterar suas dimensões de inventário não é permitido neste incremento. GET/list aceitam qualquer membro ativo e verificado. Escritas exigem `manage_catalog`, concedido a owner/manager. DELETE arquiva com controle de versão; não há hard delete.

`presentation/router.py` usa o prefixo:

```text
/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog
```

Para `/resource-types`, `/resources` e `/services`, as rotas são POST 201, GET de lista e GET por ID 200, PUT por ID 200 e DELETE por ID 204 com corpo `VersionInput`. Após montar o DTO, as respostas usam `JSONResponse` ou `Response` nativos, com `Cache-Control: private, no-store`. Erros: domínio inválido 422, acesso negado 403, escopo não encontrado 404, conflito 409 e mídia indisponível 503. O provider fica em `composition/catalog.py`, `get_catalog`.

## Persistência — responsável A

Os models `ResourceTypeModel`, `ResourceModel` e `ServiceModel` ficam em `infrastructure/persistence/models.py`; o repositório fica em `infrastructure/persistence/catalog.py` e os mappers em `mappers.py`.

Usar constraints SQL `CHECK` para versões, capacidades positivas e enums; FKs compostas para o escopo, incluindo tipo e recurso. `Resource.code` é único por tenant e pousada. Não importar infraestrutura de outro módulo. O repositório recebe diretamente `Depends(get_session, scope="function")` no construtor e nunca confirma a transação.

A migration é `0009_catalog_core`, com down revision `0008_whatsapp_channels`. Todas as tabelas do tenant têm `UQ(tenant_id, id)` e `UQ(tenant_id, property_id, id)` para permitir FKs compostas entre pousadas. Conflitos de identidade conhecidos são tratados por atributos da exceção, nunca pelo texto da mensagem.
