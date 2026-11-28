# Modelo — IMP-010-A

- Message: estender direção outbound, autor member/agent conforme origem interna e estados queued/sending/accepted/delivered/read/failed/cancelled/uncertain. Preservar inbound/notes009. Outbound tem canal/conexão, client key e autor/origem coerentes; não tem inbox inbound. Body privado1..1600, erro seguro opcional; SID obrigatório quando a prova o exige.
- Dispatch: um registro por mensagem/tentativa com possível efeito; tenant/message/conversation/connection, outbox_id, control_version observada, origem humana ou automática/trigger/source estáveis, fingerprint, timestamps e prova/status/erro de provedor quando necessário. Conteúdo não é duplicado. IDs aleatórios de correlação não são autorização.
- Status inbox: IntegrationEvent já existente, event_type channels.whatsapp.message.status.v1; dedup por conta/ambiente/SID/status/erro, payload somente fatos permitidos. Dados e mark_processed na mesma transação.
- Outbox: event_type conversations.whatsapp.send_text.v1, aggregate=message, payload IDs/schema e retry_safe=False. Mesmo tenant e mensagem do despacho. Sem evento publicado antes de registrar handler.
- ChannelConnection: prova outbound atualiza conexão histórica; status global só sobe se ainda atual/elegível e com provas inbound/outbound.

A congela campos/signatures reais no checkpoint de domínio. B cria migration0015 e checks/FKs/UQs correspondentes sem antecipar tabela de anexos010-B. Domínio não carrega FastAPI/Pydantic/ORM/SDK; todos adapters implementam Protocol explicitamente. Leitura efetiva de estado é aplicação por ports, não mutação escondida de banco.
