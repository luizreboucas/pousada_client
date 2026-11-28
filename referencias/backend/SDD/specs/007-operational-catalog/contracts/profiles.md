# Contratos de perfil da pousada — IMP-007 / responsável C

O perfil pertence ao módulo `tenancy` e usa o `AmenityFact` compartilhado definido por A. A entidade `Property` existente, com `name`, `slug`, `timezone` e `status`, permanece preservada. Este incremento não cria uma API de cadastro público de tenant ou de pousada.

## Domínio e persistência

`tenancy/domain/property_profile.py` define `PropertyProfile` como dataclass `frozen` e `kw_only`, com os campos nesta ordem:

```python
tenant_id: UUID
property_id: UUID
description: str = ""
address: str = ""
latitude: Decimal | None = None
longitude: Decimal | None = None
phone: str = ""
email: str = ""
website: str = ""
opening_hours: str = ""
amenities: tuple[AmenityFact, ...] = ()
version: int = 0
updated_by_membership_id: UUID | None = None
updated_at: datetime | None = None
```

`address` e `opening_hours` são campos de texto. Os limites e as validações estão em `data-model.md`. Latitude e longitude devem ser fornecidas em par, ser finitas, estar nos intervalos `[-90, 90]` e `[-180, 180]`, respectivamente, e ter no máximo sete casas decimais. Strings não podem conter NUL.

Na versão 0, os metadados de atualização devem estar ausentes. Uma versão persistida, a partir de 1, exige esses metadados. A leitura padrão retorna a versão 0 sem gravar uma linha. Nome e fuso horário continuam em `Property`; não os duplicar no perfil.

`tenancy/domain/ports/property_profile.py` define `PropertyProfileRepository`:

```python
async def get(
    tenant_id: UUID,
    property_id: UUID,
) -> PropertyProfile | None: ...

async def save(profile: PropertyProfile) -> None: ...
```

O model `PropertyProfileModel` fica em `infrastructure/persistence/property_profile_models.py`; o adapter `SqlAlchemyPropertyProfileRepository` fica em `infrastructure/persistence/property_profile.py`. A tabela usa chave primária composta por tenant e pousada, FK composta para a pousada e para `updated_by_membership_id`, e constraint `CHECK` para versão positiva. `amenities` é armazenado em JSONB e convertido pelo mapper para o domínio puro.

A migration é `0012_property_profiles`, com down revision `0011_commercial_media`. O arquivo dessa migration pode ainda não existir na worktree de C; não editar migrations de outros responsáveis.

## Caso de uso

`PropertyProfiles` fica em `tenancy/application/use_cases/property_profile.py` e recebe as dependências nesta ordem:

```python
PropertyProfiles(
    context: TenantContext,
    tenants: TenantRepository,
    properties: PropertyRepository,
    profiles: PropertyProfileRepository,
    audit: AuditRepository,
    clock: Clock,
)
```

Suas assinaturas são:

```python
async def get_profile(
    tenant_id: UUID,
    property_id: UUID,
    actor_id: UUID,
) -> tuple[Property, PropertyProfile]: ...

async def save_profile(
    tenant_id: UUID,
    property_id: UUID,
    actor_id: UUID,
    command: SavePropertyProfileInput,
) -> tuple[Property, PropertyProfile]: ...
```

Ao salvar, bloquear o tenant, validar o contexto atual com usuário verificado e exigir `manage_catalog`. Conferir a versão esperada. Atualizar somente `Property.name` e `Property.timezone` pelo repositório existente; incrementar a versão do perfil, registrar autoria e auditar na mesma transação da requisição. Não alterar ID, slug, status ou tenant. Erros de validação do domínio são traduzidos para 422.

`tenancy/application/errors.py` declara `PropertyProfileDenied` e `PropertyProfileConflict`. `tenancy/domain/errors.py` declara `InvalidPropertyProfile`. C é responsável por essas adições.

## DTO e rota

`tenancy/presentation/dto/property_profile.py` define `SavePropertyProfileInput` com `name` de 1 a 120 caracteres, `timezone` IANA válida, `description`, `address`, `latitude`, `longitude`, `phone`, `email`, `website`, `opening_hours`, `amenities` e `expected_version >= 0`. As demais restrições seguem `data-model.md`.

O mesmo DTO é usado pelo controller e pelo caso de uso. É congelado, proíbe campos extras e não conhece HTTP. A resposta pública, tipada e sem segredos, contém nome, fuso horário, dados do perfil e versão.

`tenancy/presentation/profile_router.py` define:

```text
GET /api/v1/tenants/{tenant_id}/properties/{property_id}/profile
PUT /api/v1/tenants/{tenant_id}/properties/{property_id}/profile
```

GET aceita qualquer membro ativo e verificado. PUT exige owner/manager com `manage_catalog`. As respostas usam `JSONResponse` nativo e `Cache-Control: private, no-store`. O provider `get_property_profiles` fica em `composition/catalog.py`.

## Testes e integração

C é responsável por:

- `tests/unit/test_property_profile.py`
- `tests/api/test_property_profile.py`
- `tests/integration/test_property_profile.py`

Os testes de PostgreSQL só podem ser executados depois que o parent integrar todas as migrations e autorizar o slot. Devem verificar concorrência de versão, isolamento e rollback real; registrar que não foram executados até haver essa integração e autorização.
