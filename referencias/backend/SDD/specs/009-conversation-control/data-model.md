# Modelo — IMP-009

Tabelas de negócio têm tenant_id/id, FKs compostas e timestamps UTC. Domínio puro; repos não fazem commit.

- Contact: nome opcional, id determinístico por identidade, sem unicidade global de telefone/nome e sem merge automático.
- ContactIdentity: contact_id,channel_id,external_contact_id,verified_at,verification_method=authenticated_webhook; UQ(tenant,channel,sender). Verifica origem do canal, não identidade civil.
- Conversation: contact_identity_id,channel_id,mode ai/waiting_human/human,status open/closed,assigned_membership_id opcional,control_version>=1,next_sequence>=1,last_message_at/closed_at opcionais,created/updated. UQ(tenant,identity), human exige responsável; sem atribuição histórica de pousada.
- Message: conversation_id,sequence>=1,direction inbound/internal,author_type contact/member,body<=65536 (nota<=10000),content_type,text/media,private media references,connection_id,inbox_event_id,external_message_id,client_message_key,author_membership_id opcionais conforme origem;status received/recorded. UQ(tenant,conversation,sequence),UQ(inbox_event_id) quando presente,UQ(tenant,conversation,clientkey) quando presente. Internal não possui conexão/externalevent/eligibilidade de envio.
- ConversationEvent: tipo started/assumed/released/transferred/handoff/closed/reopened,actor membership opcional,snapshot modo anterior/novo,control_version,reason/target seguros e timestamp; imutável sem conteúdo de nota/mensagem.
- Handoff: reason_code1..80,summary1..2000,assigned_membership_id?,status pending/acknowledged/resolved/cancelled,latest_message_at?,resolved_by?,resolved_at?,timestamps; uma ativa por conversa. Mensagem nova atualiza a mesma pendência.
- Notification: recipient membership,conversation/handoff,delivery_channel in_app,status unread/read,deduplication_key,created/updated/read_at. UQ(tenant,dedupkey); notificação não representa aviso externo. Leitor revalida destinatário atual.
- ConversationPolicy: tenantPK,reopen_mode ai/waiting_human,version>=1,updated_by/at. Ausência=default waiting_human versão0; apenas gestor altera com expected_version.
- integration_events: adicionar available_atUTC,attempt_count>=0,last_error? e failed; statusreceived disponível pode ser bloqueado no consumo. Defer por acesso revogado não gasta tentativas; erro seguro sem conteúdo. Guardreceived em settle impede sobrepor conclusão de outro consumidor.

Nomes Python/assinaturas finais são congelados no checkpoint de domínio, comunicado a B/C/D antes de implementar. Migration0013 é dona de todas tabelas conversations;0014 apenas inbox. FKs relevantes também validam canal da identidade/conversa, conexão da mensagem, autor/assigned/notification do mesmo tenant.
