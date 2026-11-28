# Data model — IMP-013

Proposta de implementação. [Spec](spec.md) e [pesquisa](research.md) são o contexto;
as tabelas descritas aqui ainda não existem no código.

## Domínio puro

Um agregado principal novo: `ResourceAllocation`, com factories explícitas e tipadas
`create(...)` e `reconstitute(...)`. Invariantes compartilhadas; reconstrução conserva ID,
versão, período, prazo e datas sem efeitos. Incluí-lo no mapa de lifecycle.

| Campo | Tipo puro | Regra |
| --- | --- | --- |
| id, tenant_id, property_id, resource_id | UUID | Identidade/escopo imutáveis. |
| version | int | Positivo, incrementa a cada transição efetiva. |
| kind | AllocationKind | maintenance ou internal neste pacote. |
| status | AllocationStatus | blocked, held, released ou expired. |
| allocation_mode | AllocationMode do catálogo | Cópia controlada, jamais escolhida pelo cliente. |
| occupancy_basis | OccupancyBasis do catálogo | Cópia controlada para consistência do período. |
| period | StayPeriod ou TimePeriod | Exatamente um, finito, não vazio, início menor que fim. |
| quantity | int | Estritamente inteiro positivo; exclusive exige 1. |
| expires_at | datetime UTC ou None | Obrigatório para held; ausente em blocked; conservado após término. |
| reason | str | Motivo operacional obrigatório, strip, entre 1 e 1000 caracteres. |
| created_at, updated_at | datetime UTC | updated_at não antecede created_at. |

`StayPeriod` contém duas dates (não datetimes). `TimePeriod` contém instantes aware,
normalizados a UTC. A borda aceita horários com offset que corresponda ao fuso da pousada;
recusa naive, offset incompatível e horário local inexistente, sem adivinhar DST/fold.

Criação com prazo gera held; sem prazo gera blocked. Prazo é posterior ao momento da
criação, aferido depois dos locks. Domínio não consulta o relógio: recebe `now` explícito.

### Transições

| Estado | Operação | Resultado |
| --- | --- | --- |
| blocked | editar período/quantidade/motivo, versão correta | blocked, versão+1. |
| held ainda vigente | mesma edição, versão correta | held, prazo preservado, versão+1. |
| blocked ou held vigente | liberar, versão correta | released, versão+1. |
| held com expires_at <= now | expirar | expired, versão+1. |
| released ou expired | repetir liberação | mesmo estado/versão, sem auditoria duplicada. |
| terminal | editar ou reativar | conflito, sem mudança. |

Leitura mantém `persisted_status` e calcula `effective_status` na avaliação: held vencido
aparece expired e não consome vagas, sem inventar nova versão/data de persistência.

## Capacidade e segmentos

Funções puras em `availability.py` recebem recurso, período e alocações; não usam DTO/ORM.
Considerar blocked e held com prazo maior que evaluated_at. Criar eventos de entrada/saída
nas fronteiras, agrupar deltas iguais e avaliar intervalos `[a,b)`; recortar na consulta.
Retornar também segmentos com ocupação zero e unir adjacentes com a mesma ocupação.

O pico deve ser <= capacidade, inclusive manutenção/internal. Ao editar, retirar a própria
alocação antes de acrescentar sua proposta. Ao reduzir capacidade, avaliar todos os
períodos consumidores, sem limitar à semana ou ignorar ocupação antiga ainda ativa.
Estado do recurso/pousada inelegível implica `can_allocate=false`, mesmo com vagas numéricas.

## Persistência proposta: migration 0020_inventory_agenda

Único head descendente de `0019_knowledge_reindex`; não executar neste planejamento.

1. Assegurar `btree_gist`; falta de permissão/extensão falha de modo explícito, sem fallback.
2. Acrescentar UQ a resources sobre `(tenant_id, property_id, id, allocation_mode,
   occupancy_basis)` para FK controlando as cópias das dimensões.
3. Criar resource_allocations com as colunas do agregado; period se desdobra em
   stay_period DATERANGE ou time_period TSTZRANGE, ambas nullable com exclusão mútua.
4. FK composta dessas cinco dimensões para resources, ON DELETE/UPDATE RESTRICT;
   UQ `(tenant_id, property_id, id)` e FK de escopo para a pousada. Não apagar histórico.
5. CHECKs para versão/quantidade positivas, enums do recorte, motivo, exactly-one range,
   range finito/não vazio e `[)`, e compatibilidade base/período. Testar limites explícitos
   infinity além de lower_inf/upper_inf. Exclusive exige quantity=1.
6. CHECKs de estado/prazo: held tem expires_at > created_at, blocked não tem prazo,
   expired tem prazo; released conserva o prazo original quando houver. Todo prazo não nulo
   deve ser posterior a created_at, inclusive em estados terminais.
7. Duas EXCLUDE USING gist: `(tenant_id WITH =, resource_id WITH =, stay_period WITH &&)`
   e equivalente time_period; predicado exclusive e status IN(held,blocked), range não nulo.
   O predicado depende do estado persistido, nunca de now().
8. Índices por escopo/recurso/id, GiST de períodos para shared quando necessário à consulta,
   e índice parcial `(expires_at, tenant_id, property_id, resource_id, id)` WHERE status=held
   para varredura. Índice de services por escopo/inventory_resource_id para a guarda.
9. Registrar models em migrations/env.py e fixtures API/integração; testar upgrade de 0019
   e banco vazio, exclusão, FKs e paridade Alembic/metadata. Downgrade só em banco descartável;
   não remover extensão compartilhada ao desfazer esta migration.

Não há tabela de reserva/item/cliente, coluna órfã de booking_item_id ou status comercial.
IMP-014 acrescentará a FK composta para o item e ampliará CHECKs/kinds/estados, preservando
IDs e ocupações operacionais. Não liberar kind booking antes dessa migração e integração.

## Catálogo e auditoria existentes

Resource continua dono de capacity/mode/basis/code; code não muda. Capacidade só muda
após a guarda comum. Modo/base só mudam sem alocações históricas; a FK reforça a proibição.
Vínculos de serviço incompatíveis são verificados no próprio catálogo sob o lock do tenant.
Mudança válida incrementa a versão do Resource, sem reescrever alocações.

Reutilizar audit_events, entity_type `resource_allocation`, entity_id=UUID da alocação e
tenant preenchido. Details tipados incluem property_id, resource_id, versão antes/depois,
período/quantidade/estado antes/depois, reason e origem human/system; sem dados de hóspede.
Auditoria e alocação compartilham transação. A consulta de histórico ordena por occurred_at/id,
mas versões registradas definem a sequência causal mesmo quando timestamps coincidirem.
A edição do catálogo amplia seu evento existente com dimensões antes/depois e motivo.

## Dados derivados e retenção

Agenda e disponibilidade são projeções, não agregados/tabelas extras. Sem cache autoritativo,
ledger paralelo, exclusão física de alocações ou política comercial nova de retenção.
Bloqueios terminais permanecem consultáveis; índices de vencimento deixam de selecioná-los.
