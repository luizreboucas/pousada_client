# Data model — IMP-016

Migration0025_pilot_automation,após0024. Tipos puros,factories create/reconstitute explícitas
para AgentTurn,AgentPilotPolicy e AgentRequestLink,mappers sem regenerar IDs/datas.

## agent_pilot_policies

id UUID,tenant_id UQ/FK,revision>=1,configuration JSONB,updated_by_membership_id scoped,
created_at/updated_at UTC. Configuration:enabled_service_ids até32 UUID únicos,
availability_enabled bool,target_membership_id opcional scoped,rules até32 com code1..80,
trigger_terms1..16×80 únicos normalizados NFC/casefold,resposta1..1000,handoff bool.
Soma serializada<=16000. Nenhuma tool de reserva/bloqueio/pagamento,endpoint ou credencial.
Ausência de política=sem coleta/agenda/regra PMV implícita. Alteração expected_revision;
snapshot/revision nas execuções e auditoria de autoria,sem texto no evento/log.

## agent_turns

id UUID5(trigger),tenant_id,property_id opcional,conversation_id,trigger_message_id,
agent_id/version_id opcionais para contingência sem configuração,agent_revision e
policy_revision>=0,observed_control_version>=1,observed_inbound_sequence>=1,
current_event_id,claim_token,generation_started_at opcional,deadline,created_at/finished_at,
status prepared/generating/replied/handoff/cancelled/uncertain,reason_code seguro,
input_snapshot JSONB protegido,policy_snapshot JSONB protegido,answer opcional,
model_identity/input_tokens/output_tokens opcionais,output_message_id opcional,
handoff_id opcional,request_id/version opcionais,notification_status enum sent/no_recipient/
not_required,request_snapshot opcional (JSON<=65536) para fencing de revisão humana.
Snapshot público preserva link_id/request_id/last_turn_id,current_version distinta de
expected_request_version e proposta protegida;nenhum agregado estrangeiro é recriado.
UQ(tenant,trigger),UQ(tenant,id);FKs compostas conversation/trigger/property/agent/version/
output/handoff/request;CHECKs limites/status/horários/contagens iguais015.
Generating exige generation_started_at,versão ativa capturada e deadline futuro ao início.
Identity/input/versão/claim de geração nunca reescritos por replay. Terminal imutável por
repositório;generating vencido torna uncertain por conciliação,sem repetir LLM. Actor é
serviço,sem membership/JWT inventado. Turn preparado identifica observação mais recente;
novo inbound/controle/versão/política impede finalização factual e despacho.

## agent_turn_sources

id UUID5(turn,rank),tenant_id,turn_id,document_id/version_id/chunk_id,title,source_type,
locator JSONB,excerpt protegido,rank>=1. FKs scoped para turn e conteúdo,UQ(tenant,turn,chunk).
Somente fontes efetivamente citadas. Retirada oculta answer/excerpt nas queries e invalida
despacho factual. Política/fonte operacional fixa tem origem própria identificada,sem
fabricar chunk ou passar configuração como documento publicado.

## reservation_agent_request_links

id UUID5(tenant,conversation),tenant_id,property_id,conversation_id,request_id,
expected_request_version>=1,last_turn_id,created_at/updated_at. UQ(tenant,conversation),
FKs scoped conversation/property/request/turn. Pertence a reservations,acesso por seu port.
Somente request OPEN criado pelo agente pode ser complementado;versão atual precisa coincidir
com expected_request_version e snapshot do preparo. Revisão humana/interesse diferente gera
encaminhamento,sem sobrescrever ou duplicar. Turn repetido retorna recibo sem escrita.

## Conversa/despacho

SourceKind inclui handoff além de human/automatic. Handoff tem source_id=turn_id e
trigger_message_id,member null;CHECK shape equivalente à origem automática. Queue de aviso
valida pendência,control_version e texto fixo;dispatcher exige handoff ativo e autorização
pública do turn. Nenhuma negociação automática genérica em waiting_human.
ReceiveMessage registra mensagem e outbox agents.pilot.message.v1 juntos. Payload somente
schema_version,conversation_id,message_id e control_version observado;tenant e aggregate/event IDs devem corresponder.
Nova consulta limitada latest_inbound e histórico<=11 detecta excesso sem ler notas.
Contexto registra trigger_received_at UTC do servidor;legado sem timestamp não concede
nova geração. Control_version do evento nunca é atualizado por retomada/replay.

## Uso/migração

UsageEvent por turn/métrica UUID5,Decimal(tokens),agent.pilot.input_tokens/output_tokens;
custo desconhecido. Audit só IDs/revisões/motivos/estado. Sem prazo de retenção inventado.
Registrar models/migrations/fixtures/lifecycle e atualização dos testes de head/schema.
Downgrade recusa dados de turn/policy/link/origem handoff antes de DDL,sem perda silenciosa.
