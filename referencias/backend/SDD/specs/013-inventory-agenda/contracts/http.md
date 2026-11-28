# Contrato HTTP e CLI — IMP-013

Proposta para implementação. Prefixo HTTP existente em DESIGN §14:
`/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings`.
JWT Bearer, identidade verificada e contexto de servidor; IDs de ator/tenant não vêm do body.

| Método e sufixo | Input principal | Sucesso |
| --- | --- | --- |
| GET /agenda | start_date; end_date opcional; resource_id opcional; limit; after_resource_id |200 AgendaResponse. |
| GET /resources/{resource_id}/availability | period tipado; quantity |200 AvailabilityResponse. |
| POST /blocks | resource_id, kind, period, quantity, reason, expires_at opcional |201 AllocationResponse. |
| GET /blocks/{allocation_id} | path |200 AllocationResponse. |
| PUT /blocks/{allocation_id} | expected_version, period, quantity, reason |200 AllocationResponse. |
| POST /blocks/{allocation_id}/release | expected_version |200 AllocationResponse atual; terminal é no-op. |
| GET /blocks/{allocation_id}/history | limit, after_occurred_at/after_event_id opcionais como par |200 AllocationHistoryResponse. |

Não expor tenant, property, allocation_mode, status arbitrário, actor ou booking_item no body.
Inputs imutáveis com extra=forbid e mensagens sem valores sensíveis. quantity e versões
rejeitam bool/fração/coerção silenciosa. Antes de serializar, construir o DTO público tipado;
usar JSONResponse nativo e Cache-Control private,no-store. Sem envelopes genéricos.

## Períodos

`period` é uma união discriminada por basis:

- stay_date: start_date/end_date ISO, datas locais e fim excluído.
- time_slot: start_local/end_local ISO com offset explícito do fuso da pousada; normalizar
  internamente a UTC. Recusar datetime naive, horário local inexistente e offset que não
  corresponde àquela hora na unidade. Em horário ambíguo, o offset válido desambigua.

Em GET availability, os mesmos campos chegam como query plana com basis e apenas um par
de limites. Agenda semanal usa start_date e end_date default=start_date+7; end_date é
excluído. Máximo 31 dias locais. Para time_slot, converter cada meia-noite local a um
instante; recusar fronteira local indeterminada em vez de fixar duração de 24h.
Disponibilidade individual também tem limite de 31 dias locais, sem impor esse teto à
criação de bloqueios ou à redução de capacidade.

## Respostas e paginação

AgendaResponse: tenant_id, property_id, timezone, start_date/end_date, evaluated_at,
resources (página), next_after_resource_id ou null. Página default 10/max 20 por resource UUID;
com resource_id explícito não aceitar cursor incompatível. Buscar limit+1 para continuação.

Cada recurso inclui id, code, name, version, status, basis, mode, capacity, guest_capacity,
allocations sobrepostas e segments completos dentro da janela (occupied/free/can_allocate).
Erro 422 se um recurso exceder 1000 alocações sobrepostas: a página inteira falha, sem resumo
parcial; sugerir reduzir janela. Recursos filtrados por ID inválido/alheio retornam 404.

AvailabilityResponse: resource_id, resource_version, timezone, period, quantity,
evaluated_at, eligible, can_allocate, min_free e segments. Falta de capacidade é 200 com
can_allocate=false; parâmetros inválidos são 422. A resposta nunca segura uma vaga.

AllocationResponse: identidade/escopo, version, kind, persisted_status, effective_status,
resource_id, basis/mode, period, quantity, expires_at, reason, created_at/updated_at e
evaluated_at. Períodos por horário retornam instantes UTC e timezone da unidade para
apresentação; períodos de estadia continuam datas. Vencimento lógico não inventa versão.

AllocationHistoryResponse: allocation_id, items com event_id/occurred_at, autor humano ou
system, action, versões e antes/depois tipados; next cursor como par occurred_at/event_id.
Default 50/max 100; ordem crescente, scope conferido pelo próprio registro da alocação.

## Erros

| Condição | HTTP |
| --- | --- |
| JWT ausente/inválido |401 conforme autenticação existente. |
| Contexto, recurso ou alocação inexistente/alheio/inacessível |404 sem revelar existência. |
| Membro válido sem permissão de gestão |403. |
| Capacidade, versão ou transição incompatível |409. |
| Período, quantidade, prazo, cursor ou janela inválida/densa |422. |
| Infraestrutura indisponível |503 quando reconhecida; falhas inesperadas seguem handler comum. |

Escritas em unidade/recurso inelegível retornam 409 quando o contexto é autorizado;
consulta mostra ausência de oferta; liberação/histórico permanecem possíveis para unidade
inativa, sem relaxar a exigência de tenant/usuário/vínculo válidos.

POST cria uma operação nova; não anunciar retry idempotente. Se houver resultado incerto,
consultar antes de repetir. PUT não pode mudar recurso, kind, expires_at ou reativar terminal.
Release terminal retorna estado sem nova versão/auditoria, após nova autorização.

## Ajuste no contrato existente de catálogo

PUT `/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/resources/{resource_id}`
permanece o caminho de edição. Acrescentar inventory_change_reason opcional, obrigatório
se capacity/mode/basis mudarem. Preservar expected_version e ResourceResponse. Código não
muda; guarda real recusa pico incompatível e modo/base com histórico. Sem rota duplicada.

## CLI privilegiada prevista

- `python -m pousada.inventory_worker --once`: um ciclo limitado; JSON de contagens, exit 0.
- `python -m pousada.inventory_worker --status`: contagem de held/vencidos sem escrita, exit 0.
- `python -m pousada.inventory_worker`: polling contínuo até SIGINT/SIGTERM, sem navegador.
- Configuração inválida/sem banco: exit 2; falha operacional: exit 1; nunca imprimir URL,
  credenciais, motivos ou dados de cliente. Não inicia worker de outbox nem chamadas externas.

São comandos futuros; ainda não executáveis neste marco de planejamento.
