# Data model — IMP-014

Modelo implementado nas migrations0021–0023; evidências em [verification.md](verification.md).
[Spec](spec.md), [domínio](contracts/domain.md), [preços](contracts/pricing.md).

## Domínio e identidade

Quatro raízes novas: ReservationRequest, Booking, ReservationOperation e
ReservationCommunication. Cada uma tem create/reconstitute explícitos e tipados, as mesmas
invariantes nos dois caminhos e restauração sem efeitos. BookingItem é filho imutável
quanto ao conteúdo comercial; pode ter factories explícitas para o mapper, sem virar
repositório/serviço independente. Registrar raízes e ResourceAllocation evoluído no lifecycle.

IDs UUID; tenant/property são imutáveis; versões inteiras positivas. created_at/updated_at
UTC aware, updated_at>=created_at; transição não retrocede updated_at. Sem datetime
naive, bool em inteiro, float monetário ou conversão silenciosa de período. Reutilizar
StayPeriod/TimePeriod e validação de offset/limites do13.

## ReservationRequest → reservation_requests

Campos comuns id, tenant_id, property_id, version, created_at, updated_at; contact_id;
conversation_id opcional; requested_resource_type_id/service_id opcionais; requested_dates
coletadas (conteúdo limitado, ainda não promessa de período); party_size opcional positivo;
preferences; missing_fields; assigned_membership_id opcional; attention_required;
status open/closed/converted; closed_reason opcional; assignment_sequence inteiro>=0.

Limites técnicos: preferences/requested_dates até 16KiB cada; missing_fields até 64 códigos
seguros de 1..80; texto livre de análise até 8000; motivo de fechamento 1..1000. Destinos e
responsável precisam existir no escopo/estar habilitados no momento da operação.
Open pode ser incompleto. Closed/converted não reabrem implicitamente; fechar resolve
attention_required, mas não marca uma notificação pessoal como lida. Converted é registrado
junto de uma Booking única; consultar a reserva pelo vínculo inverso, sem FK circular.

## Booking/BookingItem → bookings/booking_items

### Booking

id/tenant/property/version/datas; reference gerada pelo servidor, única por tenant;
contact_id; reservation_request_id opcional e única não nula por tenant; conversation_id
opcional; status pending/confirmed/cancelled; content_revision>=1; currency ASCII 3;
total_minor em 0..2^63-1; confirmation_policy_snapshot; accepted_terms_hash opcional;
customer_acceptance_message_id opcional; acceptance_kind inbound_message/manual_record;
acceptance_record opcional limitado a 1000; created_by_membership_id;
confirmed_at/cancelled_at/cancel_reason conforme estado.

Reference/escopo/origem/contato não mudam por PUT. Pending não ocupa inventário. Confirmar
exige itens e termos completos/aceitos, registra confirmed_at e incrementa version.
Amendment cria nova content_revision e incrementa version; cancelamento incrementa version,
registra motivo/datas, libera só suas alocações e não reabre. Cancelled retém confirmed_at
se já existia. Source_tool_execution_id fica fora desta migration: tool_executions não existe.

### BookingItem

id/tenant/property/booking_id; booking_revision; line_number; resource_id xor service_id;
allocation_resource_id derivado do catálogo (pode ser nulo para serviço sem inventário);
description_snapshot; stay_period xor time_period quando requer agenda; quantity positivo;
party_size pertinente positivo; billing_units positivo e price_unit explícito nas partes
aprovadas; currency; unit_amount_minor opcional/discount_minor/total_minor; pricing_snapshot;
status active/superseded/cancelled; datas. Até32 itens na revisão corrente.

Item novo recebe ID; conteúdo de revisão aceita é conservado. Confirmar não precisa
recriar itens: content_revision distingue conteúdo de version do agregado. Alterar cria
novo conjunto de itens de revisão, marca os antigos superseded e preserva seus snapshots.
Cancelamento marca itens correntes cancelled sem apagar conteúdo; reservas históricas
continuam consultáveis. Soma dos itens/partes e moeda são verificadas no domínio/aplicação,
não anunciadas como CHECK entre tabelas.

Valores das partes são inteiros e produtos/somas são checados antes de persistir. Neste
recorte discount_minor=0: outra política de desconto não foi aprovada. Para múltiplas tarifas,
unit_amount_minor é o valor da parte única e fica nulo em múltiplas partes; pricing_snapshot guarda todas as partes
com taxa/valor/unidades/subtotal, sem fingir preço unitário uniforme. O total é a soma
exata das partes. Não reduzir precisão, escolher média ou arredondar por conta própria.

Snapshot de preço/termos: schema_version, oferta/versões, período, quantidades, partes de
preço e suas origens, políticas com IDs/versões/textos revisados, análise humana de condições,
moeda, total e hash canônico. Até128 partes na reserva, snapshot até 1MiB. Quote registra
valor, motivo, aprovador e eventual validade explícita. Conteúdo protegido de repr/log.

### Estados

| Origem | Operação | Destino/efeito |
| --- | --- | --- |
| pending | confirmar com versão/termos corretos | confirmed; mesmas revisão/identidade; reserved para cada item que consome. |
| pending | editar proposta válida | pending; nova revisão, sem ocupação. |
| confirmed | alterar com novo aceite/termos | confirmed; nova revisão e substituição atômica das ocupações. |
| pending/confirmed | cancelar | cancelled; release de suas alocações, sem reembolso. |
| cancelled | repetir cancelamento | mesmo resultado, sem transição/auditoria/comunicação nova. |
| cancelled | confirmar/alterar | conflito. |

## Evolução de ResourceAllocation

Acrescentar kind booking, status reserved e booking_item_id opcional. Booking exige item
não nulo, prazo ausente e status reserved/released neste incremento. Maintenance/internal
exigem item nulo e mantêm estados/prazos do13. Reserved conta como consumo em todas
projeções/repos/cálculos/guardas; não é tratado como held nem expirado pela CLI.

FK composta (tenant,property,booking_item_id,resource_id) aponta para
booking_items(tenant,property,id,allocation_resource_id). Uma UQ parcial por item permite
no máximo uma reserved ativa; históricos released permanecem. Período/quantidade e situação
corrente do item/reserva são validados pela aplicação sob locks na mesma transação.
Não afirmar que FK/CHECK verifica automaticamente dados de outra tabela.

As duas exclusões GiST existentes passam a considerar reserved. FK de mode/basis com
Resource continua. /blocks não pode criar, ler como bloqueio, editar, liberar ou consultar
histórico comercial; tipo de input operacional é separado da enumeração completa.

## ReservationOperation → reservation_operations

id/tenant/property; client_operation_key; kind tipado; schema_version=1; command_hash;
command_payload puro tipado, serializado explicitamente, protegido de repr/log e até 256KiB;
actor_user_id/actor_membership_id capturados no servidor; status accepted/succeeded/blocked;
current_event_id, event_sequence>=1; result_request_id/result_booking_id opcionais;
accepted_result (IDs/versões/status aceitos), error_code seguro opcional; datas.

UQ(tenant_id,client_operation_key). Hash cobre ação, escopo, alvo, versão esperada e dados
normalizados; não inclui horários voláteis nem token JWT. A primeira aceitação não muda
ator/comando em replay. Quem consulta/reapresenta precisa de permissão vigente para a ação.
Accepted não significa efeito concluído. Succeeded/blocked são recibos lógicos imutáveis;
status pending/processing/failed/waiting_reclaim é derivado do evento corrente da outbox,
com succeeded prevalecendo sobre erro técnico de ACK. Não persistir um RUNNING órfão.

Payload é união discriminada de dataclasses puras: Create/Update/Assign/CloseRequest,
Create/Amend/Confirm/CancelBooking. Não colocar DTO Pydantic no domínio. Mapper valida
schema/IDs/variantes, sem **kwargs ou desserializador genérico de agregados.

Retry técnico usa expected_event_id; o próximo ID é determinístico a partir de operation
+evento anterior. Redelivery e replay da mesma recuperação devolvem esse evento já aceito,
mesmo após progresso; não alteram o comando. Blocked exige novo pedido/chave e dados
revistos. Nunca criar recibo de sucesso fora da transação que fez o efeito.

## ReservationCommunication → reservation_communications

id/tenant/property; reservation_request_id xor booking_id; business_version; kind
request_received/booking_confirmed/booking_changed/booking_cancelled; conversation_id
opcional; original_actor_user_id/membership_id; preparation_actor_id/membership_id;
observed_control_version opcional; rendered_body/snapshot protegidos (até 1600 caracteres);
status pending/manual_action/queued; safe_error_code opcional; current_event_id/event_sequence;
client_message_key determinístico; message_id opcional; datas.

UQ por tenant/tipo/entidade/versão de negócio. Corpo comercial de uma intenção é imutável;
message_id e queued concluem juntos com Message/Dispatch/outbox do10 na preparação.
DeliveryStates fornece accepted/delivered/read/failed/cancelled/uncertain: não duplicar
callback ou estado de entrega nesta tabela. Nova preparação só se não houve mensagem/
efeito possível; mensagem existente é consultada, não reenviada. Detalhes no contrato.

## Notificação interna existente

Estender Notification e seu DTO/mapper com reservation_request_id e
reservation_property_id opcionais, ambos nulos ou ambos preenchidos; FK scoped para a
solicitação. Conversa/handoff existentes permanecem compatíveis. Add_if_absent usa chave
determinística por solicitação/assignment_sequence/destinatário, não nome/telefone.
Sem responsável: notificar owner/manager ativos e manter a solicitação na fila da equipe;
com responsável: notificar o responsável habilitado. Nenhum campo/linha de notificação
é usado como comprovação de aceite ou de pagamento.

## Migrations0021–0023 e integridade

1. Criar cinco tabelas e UQs/FKs de tenant/property/contato/conversa/ator/alvo, todas RESTRICT.
   Vínculo de conversa com contato e de aceite com inbound é validado por leitura pública
   e, quando exposto no modelo atual, reforçado por UQ/FK composta sem ORM entre módulos.
2. Criar UQs de reference, origem de solicitação, revisão/linha e item/recurso derivado.
3. Alterar alocações preservando rows013, índices, FKs e btree_gist; recriar os CHECKs e
   EXCLUDE com os estados admitidos antes de qualquer escrita booking.
4. Adicionar CHECKs de estados/datas/quantidades/dinheiro, exatamente um alvo/período,
   recibos/resultados e vínculos opcionais de comunicação/notificação. Chaves de evento
   referenciam a outbox existente; sem ciclo request↔booking↔operation.
5. Registrar models em migrations/env e fixtures. Testar upgrade vazio/0020, SQL negativo,
   metadata e preservação real de bloqueios/holds/history existentes.
6. Downgrade em banco descartável: recusar antes de DDL se existir dado14 ou evento14
   não terminal; não apagar contrato/recibo silenciosamente. Após remover fixtures próprias,
   restaurar exatamente0020, incluindo notificações e exclusões, sem remover btree_gist.

Auditoria compartilhada registra operação, autor e antes/depois por versão, sem apagar
histórico nem colocar conteúdo em logs/eventos. Não duplicar ledger de capacidade,
pagamento, scheduler ou remetente. Políticas DP009/010/011 seguem pendentes.

### Contrato final de armazenamento

Request conserva dados coletados em proposal JSONB com referências contact_id,
conversation_id, resource_type_id, service_id e assignee_id também em colunas/FKs;
CHECK mantém ambas representações consistentes. Booking guarda o snapshot completo em
terms e a prova atual em acceptance JSONB. customer_acceptance_message_id é nulo em
aceite manual e FK RESTRICT(tenant_id,conversation_id,id) de messages para inbound.
CHECK verifica tipo de aceite, conversa obrigatória para inbound e coerência JSON/coluna;
a aplicação valida direção inbound/autor contato por port público, sem inferir consentimento.
Audit preserva before_terms/after_terms e before_acceptance/after_acceptance por versão;
campos só aparecem no histórico autorizado. ConfirmationConditions permanece dentro de terms.
0022 fecha brechas de SQL NULL nos CHECKs;0023 backfill preserva provas legadas e falha
se inválidas, sem inventar evidência. Downgrade0023 conserva JSON e auditoria.
