# Contratos — IMP-009

## Fronteira pública

Domínio e ports sem framework; entity/DTO separados. A publica um checkpoint de tipos e assinaturas antes dos consumidores B/C/D. E é dono de domain/ports/mutex.py e congela desde já:

```python
class ConversationControlLock(Protocol):
    async def acquire(self, tenant_id: UUID, conversation_id: UUID) -> None: ...

class ConversationDispatchMutex(Protocol):
    def hold(self, tenant_id: UUID, conversation_id: UUID) -> AbstractAsyncContextManager[None]: ...
```

`ConversationLockBusy(DomainError)` representa disputa conhecida (fica em domain/errors.py, A cria). E compartilha função estável de chave bigint SHA-256(tenant+conversation+namespace), documentada/testada, igual nos dois adapters. API case traduz busy para UseCaseError/conflict; nenhuma sessão chega no domínio. Controle xactlock termina no commit/rollback, dispatcher sessionlock cobre o bloco externo sem transação DB aberta. Dedicação de pool2 e liberação segura pertencem à infra/composition.

O port público de leitura de controle/histórico recebe tenant/conversation explícitos e devolve valores puros. Cada consumidor futuro deve revalidar tenant/permissão/mode/control_version dentro da exclusão. Não considerar presença do port como execução de agente/envio.

## Checkpoint T003 — domínio e repositories

As entidades e enums públicos ficam em `modules/conversations/domain/`: `Contact`,
`ContactIdentity`, `Conversation`, `ConversationEvent`, `Message`,
`MessageMediaReference`, `Handoff`, `Notification` e `ConversationPolicy`. Todas são
dataclasses imutáveis e keyword-only. Enums públicos: `ConversationMode` (`ai`,
`waiting_human`, `human`), `ConversationStatus` (`open`, `closed`), `ConversationEventType`
(`started`, `assumed`, `released`, `transferred`, `handoff`, `closed`, `reopened`),
`MessageDirection` (`inbound`, `internal`), `MessageAuthorType` (`contact`, `member`),
`MessageContentType` (`text`, `media`), `MessageStatus` (`received`, `recorded`),
`HandoffStatus` (`pending`, `acknowledged`, `resolved`, `cancelled`),
`NotificationDeliveryChannel` (`in_app`), `NotificationStatus` (`unread`, `read`) e
`ReopenMode` (`ai`, `waiting_human`).

`derive_inbound_ids(tenant_id, channel_id, external_contact_id)` retorna
`InboundConversationIds(contact_identity_id, contact_id, conversation_id)` por UUID5. A
namespace pública e fixa é `13f087be-96a2-4c83-8e6d-35820e0fd00a`; o nome contém
`imp009:v1`, o tipo de entidade, tenant, canal e o sender autenticado com comprimento
prefixado. Os três IDs ficam conhecidos antes de consultar o tenant. Contact e identity
continuam limitados à identidade do canal; não há merge por semelhança. UUID5 é correlacionável
e não é segredo nem prova de autorização; as respostas continuam protegidas por JWT e tenant.

Os ports de escrita tipados são `ConversationRepository` (`get`, `get_by_contact_identity`
com `for_update`, `add`, `save`, `add_event`), `ContactRepository` (`get_contact_identity`,
`ensure_contact_identity`), `MessageRepository` (`get_by_inbox_event`,
`get_by_client_message_key`, `add`), `HandoffRepository` (`get_active`, `add`, `save`),
`ConversationPolicyRepository` (`get` com `for_update`, `save_if_version`) e
`NotificationRepository` (`add_if_absent`, `get_for_recipient`, `save`). Os adapters
implementam explicitamente seus `Protocol`s; a operação que retorna `bool` informa que uma
política foi salva na versão esperada ou que uma notificação foi inserida sem duplicar sua
chave no tenant.

`ConversationReader` é o port público de leitura e retorna somente valores de domínio.
Oferece `get_conversation`, `list_conversations`, `get_contact`, `list_contacts`,
`list_contact_identities`, `list_messages`, `list_events`, `get_active_handoff` e
`list_notifications`, sempre recebendo tenant; histórico também recebe conversation.
`ConversationFilters` expõe channel/status/mode/assigned/contact/from/until/limit/offset;
from/until filtram `last_message_at` em UTC. Limites de listagem são 1–100 e offset é
não negativo. `MessageHistoryFilters.before_sequence` é cursor exclusivo: mensagens
anteriores retornam em ordem crescente de sequence. A página mais recente busca as N
sequências menores que o cursor (ou as N mais recentes sem cursor); a próxima cursor é a
menor sequence da página. Eventos são ordenados por `control_version`, depois `id`, ambos
crescentes. Handoff ativo significa `pending` ou `acknowledged`. `Message` exige `channel_id`,
`channel_connection_id` e `inbox_event_id` em inbound, cujo status é `received`; esses campos
são nulos para nota internal.
Nota exige `client_message_key` UUID, autor membership, body de 1–10000 caracteres e status
`recorded`; permanece inelegível para despacho (`can_dispatch == False`). Body e referências
privadas de mídia não aparecem no `repr`; respostas públicas de mídia expõem somente índice
e MIME.

## HTTP

Raiz `/api/v1/tenants/{tenant_id}`; login JWT existente. `GET /conversations` com canal/status/mode/assigned/contact/from/until e limit1..100/offset>=0; `GET /conversations/{id}`; `GET /conversations/{id}/messages` por before_sequence/limit; `GET /conversations/{id}/events`; `GET /contacts` e `/contacts/{id}` (somente leitura recebida).

`POST /conversations/{id}/{assume|release|transfer|handoff|close|reopen}` exige `expected_control_version>=1`; transfer acrescenta target_membership_id, handoff reason_code/summary/target opcional. `POST /conversations/{id}/notes` exige body1..10000 e client_message_key UUID, sem efeito externo. Permissões/versão/contexto atual validados no servidor.

`GET /conversation-policy`; `PUT /conversation-policy` expected_version>=0,reopen_mode ai|waiting_human (owner/manager). `GET /notifications` e `POST /notifications/{id}/read` somente destinatário atual autorizado. Respostas native JSONResponse/Response com DTO público construído; erroscode/message/request_id; nenhum envelope genérico. Mídia pública somente índice/MIME, sem URL/segredo/storagekey. Eventos/audit não carregam texto privado.

## Ingestão e CLI

Evento de entrada: channels.whatsapp.message.received.v1, provider twilio, payload v1 do008. IDs/routing/account/environment/sender/recipient devem concordar com conexão/evento; nada escolhido pelo cliente/LLM. O consumidor depende de ports shared/channels/tenancy/conversations e compartilha sessão só na composição. Mesmo processo pode executar `python -m pousada.conversations --once|--status` ou loop; não modificar contrato do worker de outbox. Nenhuma rede externa.
