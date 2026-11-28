# Contratos internos — IMP-013

Contratos propostos, ainda não implementados. Tipos deste documento são puros; nenhum port
recebe AsyncSession, DTO Pydantic, request HTTP ou retorno ORM. [Modelo](../data-model.md).

## Ports e composição

| Contrato | Local e implementação | Operações tipadas previstas |
| --- | --- | --- |
| CatalogInventory existente | catalog/domain/ports/catalog.py; SqlAlchemyCatalogRepository | get_resource(tenant_id: UUID, property_id: UUID, resource_id: UUID, lock: bool=False) → Resource ou None; list_resources_after(tenant_id: UUID, property_id: UUID, after_resource_id: UUID ou None, limit: int) → tuple[Resource, ...]. |
| InventoryChangeGuard novo | catalog/domain/ports/catalog.py; CheckInventoryChange em reservations/application/use_cases/inventory.py | validate(current: Resource, proposed: Resource) → None; exige locks externos já obtidos e usa Clock injetado depois de awaits. |
| AllocationRepository novo | reservations/domain/ports/allocations.py; SqlAlchemyAllocationRepository | get(scope, id, lock=False); list_overlapping(scope, resource_id, period, after_id, limit); list_consuming(scope, resource_id, as_of, after_id, limit); has_any(scope, resource_id); save(allocation); list_due_resources(now, limit); list_due(scope, resource_id, now, limit). |
| AllocationHistoryReader novo | reservations/domain/ports/allocations.py; SqlAlchemyAllocationHistoryReader | list_history(scope, allocation_id, after_occurred_at, after_event_id, limit) → tuple[AllocationChange, ...]. |
| Clock/AuditRepository existentes | shared/domain/ports | now() → datetime UTC; append(AuditEvent) → None. |

Em AllocationRepository, scope são parâmetros tenant_id:UUID e property_id:UUID explícitos,
IDs são UUID, períodos StayPeriod ou TimePeriod, as_of/now são datetime UTC, limits são int.
get retorna ResourceAllocation ou None; listagens de alocações retornam tuple[ResourceAllocation,...].
list_due_resources retorna tuple de chaves puras (tenant_id, property_id, resource_id), sem
objetos ORM. save/validate retornam None e não fazem commit. Paginação por id é crescente;
list_due ordena por expires_at/id e só seleciona held vencido.

CatalogInventory.list_resources_after deve ser implementado também nos fakes tipados que
satisfazem o contrato, sem alterar a semântica de get_resource dos consumidores anteriores.
A guarda é dependência obrigatória do Catalog; atualizar composição, construções diretas e
fakes. Não usar default que permita editar dimensões sem consultar a agenda.

### Fronteiras

- composition/reservations.py monta portas de catálogo/tenancy e adapters de reservations
  com a mesma sessão da requisição. Providers HTTP usam escopo function existente.
- composition/catalog.py injeta CheckInventoryChange real em Catalog; somente composition
  importa as duas infraestruturas. Catalog aplica validação de serviços e salva Resource.
- Reservation use cases não importam models/repos/routers do catálogo; importam apenas
  domínio/ports públicos. Nenhum adapter de reservations consulta tabela resources via ORM.
- A consulta do histórico usa audit_events compartilhado, filtrado por tenant/entity/id,
  depois de verificar a alocação no tenant/pousada. Não há API genérica de auditoria.

## Casos de uso e propriedade das regras

| Caso de uso | Responsabilidade |
| --- | --- |
| ReadAgenda | Autorizar leitura, selecionar/bloquear página de recursos, calcular segmentos completos, projetar vencimento. |
| CheckAvailability | Mesmo cálculo para recurso/período/quantidade explícitos; sem escrita. |
| ManageBlocks | Criar, obter, editar, liberar e consultar histórico operacional; validar versão e auditar. |
| ExpireAllocations | Expirar held vencido, sob locks já obtidos, sem transação/commit internos. |
| CheckInventoryChange | Usar expiração e pico; impedir base/modo com qualquer histórico; não salvar Resource. |

Podem compartilhar funções específicas de autorização/expiração, sem classe base genérica,
container ou ledger duplicado. Commands/Queries/Responses são compartilhados em
reservations/presentation/dto; erros de operação em application/errors.py e invariantes
em domain/errors.py. Adapters convertem falhas reconhecidas de constraints em erros de
domínio, sem mascarar IntegrityError desconhecido.

A guarda publica `InventoryChangeConflict`, derivado de CatalogDomainError e definido em
catalog/domain/errors.py; Catalog traduz para CatalogConflict. A implementação em
reservations não vaza seu próprio erro para o router do catálogo. Falhas conhecidas de
alocação são AllocationConflict no domínio e InventoryConflict na aplicação de reservations;
a apresentação converte para 409. Inputs inválidos usam os erros de entrada correspondentes.

## Escrita de ocupação

1. A borda abre a transação; obter TenantRepository.lock e autorizar contexto vigente.
2. Para rota com allocation_id, primeiro descobrir seu resource_id por leitura scoped sem
   lock; após bloquear o recurso, recarregar a alocação e validar a identidade imutável.
   Obter recursos por CatalogInventory com lock=True em ordem UUID crescente. Neste pacote
   cada bloqueio pertence a um único recurso; manter a ordem para consumidores futuros.
3. Revalidar autorização e obter now depois das esperas. Consultar a alocação por escopo,
   conferir seu recurso imutável e bloquear alocações afetadas em ordem estável.
4. Expirar held vencidos aplicáveis; se forem muitos, esgotar páginas antes da capacidade.
5. Revalidar now/prazo na decisão final. Ler todas as ocupações consumidoras, sem somar só
   uma página; excluir a versão atual em edição e aplicar o cálculo puro segmentado.
6. Criar via create ou transicionar com invariantes/replace, salvar e auditar; retornar DTO.
7. get_session confirma antes de responder; falha em qualquer ponto faz rollback completo.
   CLI usa sessions.begin por recurso, sem chamar commit em caso de uso.

Falha do flush por exclusão GiST retorna conflito 409 após rollback da borda. Nunca continuar
na sessão abortada. A auditoria registra só o que a transação efetivamente concluiu.

## Mudança de dimensões

Catalog mantém lock do tenant e recurso e expected_version. Código imutável continua
protegido. Para dimensões diferentes, exigir inventory_change_reason, validar Resource
proposto e vínculos catalogais, depois chamar a guarda na mesma sessão. Base/modo exigem
has_any=false; capacidade exige pico <= proposta. Atualizar versão/auditoria do recurso
na mesma transação. Edição sem mudar dimensões permanece compatível.

## Leitura e tempo

Primeiro validar tenant/ator e PropertyRepository scoped; depois selecionar recursos e
bloqueá-los em UUID crescente, sem lock do tenant nem escrita. Após locks, revalidar contexto
e capturar evaluated_at. Recursos já obtidos continuam protegidos enquanto se lê a agenda,
sem adquirir lock de tenant depois de recurso. Dados são observação coerente da página;
uma página seguinte tem nova avaliação e não é snapshot global de toda a pousada.

Usar sempre o catálogo atualizado (populate_existing), não identidade ORM antiga.
Pousada inativa permite leitura histórica/liberação com contexto de tenant ainda válido;
create/update de ocupação exigem pousada ativa. Oferta inelegível nunca gera can_allocate.

## Rotina de vencimento

CLI inventory_worker separada da outbox. O adapter lista até 32 recursos com held vencido;
para cada recurso, abre sessions.begin e segue tenant → recurso → alocações, processando
até 128 vencimentos. Laço contínuo repete com poll de 1s quando não há trabalho; --once faz
um ciclo limitado, --status só conta estados/vencidos. Nenhum payload/motivo em stdout.

Cada transição e audit são atômicos; falha não marca row como processada. Retomada seleciona
rows ainda held; repetir é no-op quando já expired/released. SIGTERM encerra entre operações,
com rollback se uma transação for cancelada. Operação interna privilegia expiração já devida,
sem criar ocupações ou conferir ao tenant suspenso direito de uso.

## Compatibilidade futura

IMP-014 deve acrescentar vínculo obrigatório ao item e states/kind comerciais antes de usar
esta agenda. IMP-023 só poderá converter held vigente na mesma alocação, revalidando vaga e
permissões; prazo vencido não ressuscita. Nenhum port/rota de confirmação ou conversão é
implementado em 013. Não atribuir aceite comercial completo de CA-009 a estes contratos.
