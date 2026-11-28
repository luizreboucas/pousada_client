# Contrato HTTP — IMP-014

Contrato implementado e verificado. Prefixo:
`/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings`.
JWT Bearer e identidade verificada; autor/tenant/property não vêm do body.

## Comandos e consultas

| Método e sufixo | Input | Resultado |
| --- | --- | --- |
| POST /requests | client_operation_key, contato/conversa/origem, dados coletados, responsável opcional |202 OperationAccepted. |
| GET /requests | status/assignee opcionais, limit/after_id |200 RequestPage. |
| GET /requests/{id} | path |200 RequestResponse. |
| PUT /requests/{id} | chave, expected_version, dados editáveis |202 operação. |
| POST /requests/{id}/assign | chave, expected_version, assignee ou null |202 operação. |
| POST /requests/{id}/close | chave, expected_version, motivo |202 operação. |
| POST /preview | proposta de itens/partes/condições |200 TermsPreview com evaluated_at/blockers/hash. Sem escrita. |
| POST / | chave, contato/origem, solicitação opcional, currency e itens propostos |202 operação de reserva pending. |
| GET / | filtros de status/contato/request, limit/after_id |200 BookingPage. |
| GET /{booking_id} | path |200 BookingResponse com revisão corrente. |
| PUT /{booking_id} | chave, expected_version, nova proposta/termos, aceite quando confirmado |202 operação de alteração. |
| POST /{booking_id}/confirm | chave, expected_version, expected_terms_hash, condições/aceite |202 operação de confirmação. |
| POST /{booking_id}/cancel | chave, expected_version, motivo |202 operação de cancelamento. |
| GET /{booking_id}/items | revisão opcional, limit/cursor |200 ItemHistoryResponse. |
| GET /requests/{id}/history | limit/cursor de audit |200 HistoryResponse. |
| GET /{booking_id}/history | limit/cursor de audit |200 HistoryResponse. |
| GET /operations/{operation_id} | path |200 OperationStatus. |
| POST /operations/{operation_id}/retry | expected_event_id |202 evento de recuperação aceito. |
| GET /communications/{communication_id} | path |200 CommunicationStatus. |
| GET /requests/{id}/communications | limit/after_id |200 CommunicationPage. |
| GET /{booking_id}/communications | limit/after_id |200 CommunicationPage. |
| POST /communications/{communication_id}/prepare | conversa do mesmo contato, expected_control_version, expected_event_id |202 preparação segura ou resultado existente. |

Declarar rotas estáticas antes de /{booking_id}; preservar /agenda, /resources/... e /blocks
sem colisão. Registrar o router013 antes do novo; teste HTTP/OpenAPI prova as duas famílias.

## Contrato de aceitação202

OperationAccepted contém operation_id, client_operation_key, kind, accepted_at,
status_url e replayed. Não usa booking_status=confirmed nem anuncia que o recurso já foi
ocupado. A borda confirma a operação/outbox antes da resposta. GET status retorna estado
lógico, estado técnico efetivo, safe_error_code, as_of e accepted_result separado de
current_entity_version/status. Em sucesso, IDs permitem consultar o resultado de negócio.

O intake valida DTO/contexto/chave e grava o comando. Versão/capacidade/termos são
revalidados na execução; conflito de negócio resulta status blocked com código tipado,
não HTTP409 fictício numa operação202 anteriormente aceita. Erros imediatos de envelope,
chave ou acesso usam o mapeamento abaixo. Cliente pode consultar andamento; não reenviar
com nova chave para contornar uma operação ainda pendente/incerta.

Retry técnico só recupera FAILED, com o mesmo comando; replays do mesmo expected_event_id
referem o evento aceito originalmente e mostram o estado atual separadamente. Operação
blocked exige dados revisados/novo aceite/nova chave; SUCCEEDED não é executada novamente.

## DTOs e validação

Inputs frozen/extra=forbid; quantidades, versões, unidades faturáveis e dinheiro rejeitam
bool/fração/coerção silenciosa. UUIDs são tipados; hash SHA256 minúsculo 64. Chave de operação
não é derivada de nome/texto para evitar confundir duas contratações legítimas.

Request input: contact_id, conversation_id opcional, resource_type_id/service_id, requested_dates e dados
coletados limitados, party_size, preferences, missing_fields e assignee opcional. Identidade,
status arbitrário, papel e notificação são campos do servidor. Datas ambíguas só são admitidas
como dados coletados da solicitação, não como período de uma reserva efetiva.

Booking input: origem, moeda, itens com resource_id xor service_id, período discriminado
por basis (stay_date/time_slot do13), quantity/party_size, PriceParts/condições propostas.
Não aceitar allocation_resource_id, allocation_mode, booking_item_id arbitrário, status,
reference, author, paid ou policy_waiver genérico. Itens novos são identificados no servidor.

Preview/confirm/amend validam fontes/quantidades/partes conforme pricing.md. Até32 itens,
128 partes totais, body canônico 256KiB e snapshot 1MiB; falha explícita, sem truncamento.
Preço total nunca é float; currencyASCII 3 e somas/produtos em 0..2^63-1. Períodos locais têm
o mesmo tratamento de DST/offset/overflow do13; limite de 31 dias só é de suas consultas.

Paginação de requests/bookings/comunicações: UUID crescente, default 50/max 100, limit+1
para continuação. Histórico usa par occurred_at/id (ambos ou nenhum), default 50/max 100;
respostas identificam versões para ordem causal. Filtros/cursors de outro escopo não expõem
entidade alheia. Leitura sem side effects/locks de escrita/worker disparado.

Responses públicos tipados antes de JSONResponse; Cache-Control private,no-store.
BookingResponse tem referência/situação/revisão/itens/condições/total, pendências de envio
e resultado permitido; não retorna payload bruto da operação nem segredo de claim/outbox.
Histórico não reinterpreta snapshots antigos à luz do catálogo atual.

## Erros e códigos seguros

| Condição imediata | HTTP |
| --- | --- |
| JWT ausente/inválido |401. |
| Contexto/entidade alheia/inexistente |404. |
| Membro válido sem permissão da ação |403. |
| Mesma chave com conteúdo incompatível, retry/prepare não seguro |409. |
| DTO, quantidade, cursor, período, moeda, limite técnico inválidos |422. |
| Infraestrutura reconhecidamente indisponível |503; demais falhas seguem handler comum. |

Blocked.error_code tem enum fechado, incluindo stale_version, terms_changed,
capacity_conflict, confirmation_requirements_missing, payment_verification_unavailable,
invalid_acceptance e ineligible_offer. Nunca usar exceção/valores do cliente como detalhe.
Se códigos próprios forem expostos via HTTPException, registrar mensagens estáticas no
tradutor compartilhado sem importar módulos de negócio nele; testar fallback seguro.

Contrato público de aplicação usa os mesmos Commands/Queries/Responses do módulo, sem HTTP.
Isso permite futuros consumidores tipados sem habilitar tools, LLM ou atendimento automático.
