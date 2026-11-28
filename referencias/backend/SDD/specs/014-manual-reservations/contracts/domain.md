# Contratos internos — IMP-014

Contrato implementado; tipos puros no domínio e ports, sem sessão/ORM/DTO/HTTP.
Factories/providers compõem os adapters na raiz do backend. [Modelo](../data-model.md).

## Ports específicos

Scope é sempre tenant_id:UUID e property_id:UUID; IDs UUID; limits int; after_id opcional;
períodos StayPeriod|TimePeriod; now datetime UTC. Retornos nunca são ORM.

| Port | Operações e implementação prevista |
| --- | --- |
| ReservationRequestRepository | get(scope,id,lock=False)→Request ou None; list(scope,status,assignee,after_id,limit)→tuple; save(Request)→None. SqlAlchemyReservationRequestRepository. |
| BookingRepository | get(scope,id,lock=False)→Booking ou None; get_by_request(scope,request_id)→Booking ou None; list(scope,filters,after_id,limit)→tuple; save(Booking)→None; list_item_revisions(scope,booking_id,after_revision,limit)→tuple. SqlAlchemyBookingRepository; itens são filhos. |
| ReservationOperationRepository | get(scope,id,lock=False); get_by_key(tenant,key); save(Operation); status_projection(scope,id,as_of)→OperationStatus puro. Lista de operações por alvo é scoped/cursor. SqlAlchemyReservationOperationRepository. |
| ReservationCommunicationRepository | get(scope,id,lock=False); list_for_entity(scope,request_id ou booking_id,after_id,limit); save(Communication); get_by_business_version(scope,entity,version,kind). SqlAlchemyReservationCommunicationRepository. |
| ReservationHistoryReader | list(scope,entity_kind,id,cursor ocorrido_at/id,limit)→tuple de mudança tipada. Reutiliza audit_events após autorizar a entidade. |
| CatalogBookingReader | inspect_items(scope,items:tuple[BookingOfferQuery,...],at:datetime)→BookingOfferSet puro com oferta, recursos derivados, cobertura de tarifas e políticas. Implementação na aplicação de catalog via seus repositórios. |
| HumanMessageQueue (conversations/domain/ports/outgoing.py) | queue_human(tenant,actor_user,conversation,client_message_key,observed_control_version,body)→Message. Implementado por QueueOutgoingText usando send_human existente e a mesma sessão da preparação. |

Ausência retorna None em lookup; violações esperadas têm erros tipados. Ports não fazem
commit. Application.errors contém ReservationNotFound/Denied/Conflict/InvalidInput;
domain.errors contém invariantes e conflitos de persistência reconhecidos. Falha SQL não
reconhecida não é mascarada; a borda encerra/rollback e registra falha de modo separado.

## Contratos existentes e extensões

- CatalogInventory.get_resource(lock=True), list_resources_after e InventoryChangeGuard
  continuam; CatalogRepository lê tipos/serviços. Somente composição conhece adapters dos
  dois módulos. CatalogBookingReader amplia leitura pública, não importa ORM em reservations. Seus tipos
  BookingOfferQuery/OfferSet pertencem a catalog e usam UUID/date/enums próprios, sem
  importar Period/BookingItem de reservations; o consumidor mapeia o período para cobertura local.
- PricingRepository recebe consulta scoped de tarifas publicadas sobrepostas ao intervalo,
  com paginação por chave estável; preserva API pontual do CatalogPriceReader. Políticas
  retornam objetos/versionamento/textos vigentes, sem interpretação automática.
- ConversationReader.get_contact/get_conversation existentes; acrescentar get_message
  (tenant,conversation,message_id)→Message ou None para evidência inbound exata. Verificar
  conversa/contato e propriedade quando já vinculada; conversa sem pousada não autoriza
  inferir outra, a reserva exige seleção explícita de property.
- MembershipRepository/TenantContext/PropertyRepository verificam ator/assignee atuais.
  NotificationRepository.add_if_absent e Notification.create fazem o aviso interno com
  referência opcional de solicitação; não criar outro inbox de equipe.
- OutboxRepository/Worker/EventHandler atuais fornecem claim/token/lease/retry/ACK.
  Adaptar os fakes/construções diretas afetados por assinaturas, sem default permissivo.

## Permissões propostas

| Papel | read_reservations | manage_reservation_requests | manage_reservations |
| --- | --- | --- | --- |
| owner/manager | Sim | Sim | Sim |
| attendant | Sim | Sim | Não |
| finance | Não | Não | Não |

Finance conserva read_agenda do13, sem ganho implícito de dados comerciais/contato.
Gerir reserva inclui revisão humana de preço/condições, confirmar/alterar/cancelar e
recuperação técnica da ação. Solicitação só pode ser atribuída a membro ativo com uma
das permissões de gestão acima. Cancelamento/leitura em pousada inativa continuam
permitidos com tenant/ator válidos; criação/alteração de compromisso exige unidade ativa.
Preparar mensagem exige também handle_conversations e controle humano atribuído ao ator.

## Intake HTTP

1. Autorizar tenant/ator/pousada e a ação; bloquear tenant para serializar chave lógica.
2. Normalizar/validar DTO e construir o comando puro; resolver chave existente ANTES de
   exigir versão/termos atualmente iguais. Hash diferente conflita; replay devolve operação
   original sem trocar ator/payload, após a autorização vigente.
3. Registrar Operation.accepted e reservations.operation.execute.v1, retry_safe=True,
   payload={operation_id}, aggregate_id=operation.id; ID/dedup determinísticos.
4. A borda confirma e retorna202 com operation_id/status_url, sem anunciar efeito comercial.
   Toda consulta posterior é sem escrita/claim/produção de eventos.

## Executor de negócio

Handler adapta OutboxEvent e monta caso de uso em sessions.begin(); aplicação não recebe
sessão nem chama commit. Uma operação por evento/SQL transaction; sem I/O externo.

1. Validar envelope, tenant, operation_id, evento corrente, token/lease persistidos;
   renovar com OutboxRepository.renew usando Clock atual. Claim substituído/expirado não escreve.
2. Lock tenant; descobrir recursos/booking/request por leitura scoped sem lock quando
   preciso, para obter o conjunto antigo+novo. Recursos por UUID crescente; depois
   request/booking, itens/alocações afetadas em ordem estável. Não adquirir mutex de conversa.
3. Revalidar contexto/ator/pousada/assignee e now após esperas. Succeeded/blocked são
   recibos terminais: devolver sem efeito, mesmo com ACK ausente. O recibo não autoriza
   acesso se o contexto já foi revogado.
4. Expirar held operacionais aplicáveis por todas páginas. Revalidar catálogo/termos,
   aceite e preço; excluir alocações correntes da própria reserva e simular todo o novo
   conjunto, inclusive vários itens que disputam o mesmo recurso, antes de salvar.
5. Validar novamente claim/token e now na decisão. Salvar request/Booking/itens/alocações,
   audit, notificações, Communication/evento e Operation.succeeded juntos.
6. Recusa de negócio esperada é Operation.blocked/error_code e não faz mudança parcial.
   Implementação deve validar antes de mutações de negócio ou delimitar savepoint na
   infraestrutura, fazendo rollback das mutações antes de gravar a recusa. Não continuar
   após IntegrityError numa sessão abortada. Falha técnica faz rollback da fase inteira;
   Worker registra retry/falha técnica e status é derivado, sem inventar sucesso.
7. ACK acontece pelo Worker depois do commit. Se lease é substituído após commit, o
   efeito já concluído permanece e o novo claim resolve o recibo, sem repetir reserva.

Recursos/itens antigos não podem mudar enquanto o conjunto de locks é calculado: o lock
de tenant serializa todas as escritas do catálogo/agenda/reservations. Recarregar a
identidade do alvo após locks; proibir troca silenciosa de contato/pousada/origem.

## Reserva e inventário

Confirmar cria uma reserved por item com allocation_resource_id, ligada ao item.
Conferir base/período, quantity, recurso derivado, status/versão corrente do booking.
Serviço sem inventário não aloca; unscheduled sem inventário admite ausência de período.
Serviço que exige agendamento precisa período explícito mesmo sem inventário.
Amendment prepara nova revisão de itens, libera as alocações antigas e cria as novas no
mesmo commit, sob locks de todos os recursos; falha conserva a revisão anterior.
Cancelar pending/confirmed não toca alocações alheias; repetir cancelamento é no-op lógico.

A enumeração completa inclui booking/reserved, mas CreateBlockInput só admite
maintenance/internal. ManageBlocks e /blocks rejeitam booking para get/update/release/
history. Leitura de agenda, list_consuming, consumes/peak, EXCLUDE e a guarda de catálogo
precisam incluir reserved; a CLI continua expirando apenas held operacional.

## Resultado/recuperação

Status de operação usa recibo e evento corrente: accepted/pending, processing ou
waiting_reclaim, succeeded, blocked ou failed técnico. O retorno identifica resultado
original (IDs/versões aceitos) e situação atual separadamente. GET nunca reclama trabalho.
Retry técnico requer evento anterior esperado, atual FAILED e permissão original vigente;
próximo evento determinístico evita dupla recuperação e permite replay depois do progresso.
Não mudar payload de operação bloqueada; iniciar novo pedido e novo aceite quando necessário.

## Histórico e composição

Booking/itens antigos, snapshots e alocações released permanecem. Audit detalha ação,
operation_id e versões antes/depois; conteúdo só em armazenamento autorizado, não em
outbox/log. Fábricas de negócio e comunicação são distintas e compartilham a mesma sessão
apenas dentro da respectiva fase. Não criar UoW/Container nem misturar o worker de vencimento13.
