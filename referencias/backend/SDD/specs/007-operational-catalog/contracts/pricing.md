# Contratos de preços e políticas — IMP-007 / responsável D

## Entidades e estados

`catalog/domain/pricing.py` define `RateRule`, `CatalogPolicy`, `PriceLookup` e os enums abaixo. D publica primeiro o domínio para que E possa importar `PublicationStatus` sem duplicá-lo.

| Enum | Membros e valores serializados |
| --- | --- |
| `PriceUnit` | `NIGHT`, `HOUR`, `PERSON`, `BOOKING`; valores em `lower_snake_case`. |
| `PublicationStatus` | `DRAFT`, `PUBLISHED`, `ARCHIVED`; valores em `lower_snake_case`. |
| `PriceState` | `FIXED`, `QUOTE_REQUIRED`, `MISSING`, `AMBIGUOUS`, `UNAVAILABLE`; valores em `lower_snake_case`. |

As três entidades são dataclasses `frozen` e `kw_only`.

`RateRule` tem, nesta ordem, os campos comuns `id`, `tenant_id`, `property_id`, `version`, `created_at` e `updated_at`, seguidos de `resource_type_id: UUID | None`, `service_id: UUID | None`, `price_unit: PriceUnit`, `amount_minor: int`, `currency: str`, `valid_from: date | None`, `valid_until: date | None` e `status: PublicationStatus`. Exatamente um entre `resource_type_id` e `service_id` deve ser informado. `amount_minor` aceita de 0 a 9.223.372.036.854.775.807. `currency` contém exatamente três caracteres ASCII maiúsculos. Os limites de vigência formam o intervalo `[from, until)`; `None` não impõe limite. Quando ambos existem, `valid_from < valid_until`.

Se a modalidade de preço for `QUOTE`, a consulta não retorna preço fixo, mesmo que existam regras antigas.

`CatalogPolicy` tem os campos comuns acima, seguidos de `resource_type_id: UUID | None`, `resource_id: UUID | None`, `service_id: UUID | None`, `code: str`, `content: str`, `status: PublicationStatus`, `valid_from: datetime | None` e `valid_until: datetime | None`. No máximo um dos três IDs de escopo pode ser informado; nenhum ID representa escopo geral da pousada. `code` contém de 1 a 80 caracteres ASCII que correspondam a `[A-Za-z0-9_.-]`. `content` contém de 1 a 20.000 caracteres. Os timestamps de vigência devem ser UTC e formam o intervalo `[from, until)`; `None` não impõe limite.

`PriceLookup` é dataclass `frozen` e `kw_only`, com os campos `state: PriceState`, `amount_minor: int | None = None`, `currency: str | None = None`, `price_unit: PriceUnit | None = None` e `rate_rule_id: UUID | None = None`. Os campos financeiros só são obrigatórios em `FIXED`; outros estados não devem receber um valor zero fictício.

## Ports de persistência e leitura

`catalog/domain/ports/pricing.py` define `PricingRepository(Protocol)` com métodos assíncronos:

```python
async def get_rate(
    tenant_id: UUID,
    property_id: UUID,
    rate_id: UUID,
    *,
    lock: bool = False,
) -> RateRule | None: ...

async def get_policy(
    tenant_id: UUID,
    property_id: UUID,
    policy_id: UUID,
    *,
    lock: bool = False,
) -> CatalogPolicy | None: ...

async def list_rates(
    tenant_id: UUID,
    property_id: UUID,
    *,
    limit: int = 50,
    offset: int = 0,
) -> tuple[RateRule, ...]: ...

async def list_policies(
    tenant_id: UUID,
    property_id: UUID,
    *,
    limit: int = 50,
    offset: int = 0,
) -> tuple[CatalogPolicy, ...]: ...

async def save_rate(value: RateRule) -> None: ...
async def save_policy(value: CatalogPolicy) -> None: ...
async def has_rate_overlap(candidate: RateRule) -> bool: ...
async def has_policy_overlap(candidate: CatalogPolicy) -> bool: ...
```

O port também define `applicable_rates` e `effective_policies`:

```python
async def applicable_rates(
    tenant_id: UUID,
    property_id: UUID,
    *,
    resource_type_id: UUID | None,
    service_id: UUID | None,
    on_date: date,
    price_unit: PriceUnit,
    currency: str,
) -> tuple[RateRule, ...]: ...

async def effective_policies(
    tenant_id: UUID,
    property_id: UUID,
    *,
    resource_type_id: UUID | None = None,
    resource_id: UUID | None = None,
    service_id: UUID | None = None,
    at: datetime,
) -> tuple[CatalogPolicy, ...]: ...
```

Regra publicada não pode se sobrepor a outra regra publicada do mesmo alvo, unidade de preço e moeda. Política publicada não pode se sobrepor a outra com o mesmo código e escopo. As verificações excluem o próprio ID durante uma atualização e usam intervalos semiabertos. `CatalogPriceReader(Protocol)`, no mesmo port, é interno e não recebe ator: suas consultas são autorizadas por IDs confiáveis fornecidos pela aplicação.

`effective_policies` inclui as políticas gerais da pousada e as do escopo informado; não inventa precedência entre elas.

```python
async def get_resource_price(
    tenant_id: UUID,
    property_id: UUID,
    resource_id: UUID,
    *,
    on_date: date,
    price_unit: PriceUnit,
    currency: str,
) -> PriceLookup: ...

async def get_type_price(
    tenant_id: UUID,
    property_id: UUID,
    resource_type_id: UUID,
    *,
    on_date: date,
    price_unit: PriceUnit,
    currency: str,
) -> PriceLookup: ...

async def get_service_price(
    tenant_id: UUID,
    property_id: UUID,
    service_id: UUID,
    *,
    on_date: date,
    price_unit: PriceUnit,
    currency: str,
) -> PriceLookup: ...
```

`ReadCatalogPrices` fica em `application/use_cases/pricing.py` e recebe, nesta ordem, `catalog: CatalogRepository`, `pricing: PricingRepository`, `tenants: TenantRepository` e `properties: PropertyRepository`. Valida tenant e pousada ativos, oferta com status `AVAILABLE` e `pricing_mode`. Recurso sem categoria retorna `QUOTE_REQUIRED`. Nenhuma regra aplicável retorna `MISSING`; uma retorna `FIXED`; mais de uma retorna `AMBIGUOUS`. Nunca seleciona a primeira regra. A consulta não calcula preço total de estadia nem realiza preço autônomo; data, unidade e moeda são explícitas.

## Caso de uso e DTOs

`CatalogPricing` fica em `application/use_cases/pricing.py` e recebe as dependências nesta ordem:

```python
CatalogPricing(
    context: TenantContext,
    tenants: TenantRepository,
    catalog: CatalogRepository,
    pricing: PricingRepository,
    reader: CatalogPriceReader,
    audit: AuditRepository,
    clock: Clock,
)
```

Os métodos de tarifas são `create_rate`, `update_rate`, `archive_rate`, `get_rate` e `list_rates`. Para políticas, existem `create_policy`, `update_policy`, `archive_policy`, `get_policy` e `list_policies`. A consulta pública chama-se `quote_price(tenant, property, actor, query: PriceQuery)`. Os argumentos de escopo seguem tenant, pousada e ator; depois vêm ID da entidade e input, quando aplicáveis. As rotas devem usar argumentos nomeados.

`presentation/dto/pricing.py` define `CreateRateInput`, `UpdateRateInput`, `CreatePolicyInput` e `UpdatePolicyInput`, com os campos do domínio; DTOs de update incluem `expected_version >= 1`. `PriceQuery` exige exatamente um entre `resource_type_id`, `resource_id` e `service_id`, e recebe `on_date`, `price_unit` e `currency`. Usar `CatalogPage` e `VersionInput` de `presentation/dto/common.py`.

As mutações bloqueiam o tenant, validam contexto atual com `manage_catalog`, bloqueiam a linha existente e exigem a versão esperada. Validam alvos e FKs do mesmo escopo, cuja oferta deve estar disponível. Conflito com regra publicada retorna 409. Arquivamento é versionado, define status `ARCHIVED` e audita. Escritas de política não geram efeitos financeiros. Leituras da API aceitam membros ativos e verificados. CRUD de texto bruto de política é seguro apenas como informação declarada; não deve apresentá-lo como regra financeira executável. D usa os erros e DTOs comuns de B; não altera os arquivos comuns.

## Rotas e persistência

`presentation/pricing_router.py` usa o prefixo `/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog`. Para `/rates` e `/policies`, expõe POST 201, GET de lista e GET por ID 200, PUT por ID 200 e DELETE por ID 204. `GET /price` retorna `PriceLookupDTO`. As respostas usam `JSONResponse` ou `Response` nativos, com `Cache-Control: private, no-store`.

O provider é `get_catalog_pricing` em `composition/catalog.py`.

`RateRuleModel` e `CatalogPolicyModel` ficam em `infrastructure/persistence/pricing_models.py`; `SqlAlchemyPricingRepository` fica em `infrastructure/persistence/pricing.py`. A migration é `0010_catalog_pricing`, com down revision `0009_catalog_core`. FKs compostas cobrem todos os alvos; constraints `CHECK` validam limite de datas, alvo, valor, versão e enums.

Escritas de regras conflitantes são serializadas pelo lock do tenant. Não é necessária extensão do PostgreSQL. Os testes são `tests/unit/test_catalog_pricing.py`, `tests/integration/test_catalog_pricing.py` e `tests/api/test_catalog_pricing.py`. Testes de PostgreSQL reais ficam pendentes até o contexto completo de migrations estar integrado e o parent autorizar o slot; não declarar testes simulados como execução real.
