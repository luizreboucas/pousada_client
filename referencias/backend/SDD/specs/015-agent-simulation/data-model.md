# Data model — IMP-015

Proposta para0024_agent_simulation, após0023. Todos os tipos de domínio são puros;
Agent/AgentVersion/AgentRun têm create/reconstitute explícitos, IDs/datas preservados.

## agents

id UUID, tenant_id FK/UQ (um inicial), revision>=1, latest_version>=1,
status paused/active, active_version_id opcional, created_at/updated_at UTC.
UQ(tenant,id); FK(tenant,id,active_version_id)→agent_versions(tenant,agent_id,id),
RESTRICT/use_alter; active exige pointer não nulo, paused pode preservar pointer histórico.
Salvar nova configuração incrementa revision e latest_version; ativar/pausar incrementa
revision somente quando muda. Simulação não altera Agent. Criar começa paused.

## agent_versions

id UUID, tenant_id, agent_id, version>=1, configuration JSONB limitado, created_by_membership_id,
created_at UTC. UQ(tenant,agent,version), UQ(tenant,agent,id), FK(tenant,agent)→agents,
FK(tenant,created_by)→memberships; RESTRICT. Trigger recusa UPDATE; não reescrever histórico.
Configuration:assistant_name1..80,presentation1..1000,language1..40,tone1..160,
instructions até8000, allowed_topics/prohibitions/handoff_rules até16 entradas de até200,
model_profile_code opcional1..80, timeout_seconds5..60,max_context_chars2000..32000,
max_output_tokens64..2048. Soma serializada até16000 caracteres. Sem credential/endpoint
editável por tenant. Identidade verdadeira e limites de autoridade não são campos desligáveis.

## agent_runs

id UUID,tenant_id,property_id,agent_id,agent_version_id,client_request_key UUID,
request_hash SHA256, actor_user_id/actor_membership_id, status running/completed/handoff/failed,
input_snapshot JSONB limitado (question/context), answer opcional protegido, handoff_code
opcional seguro, model_profile_code/provider/model opcionais não secretos,
input_tokens/output_tokens opcionais de0..999999999999 (limite do ledger Numeric20,8), started_at/deadline/finished_at UTC.
UQ(tenant,key), FK de agent/version scoped, property scoped, user e membership scoped.
Modo somente simulation neste recorte; não criar vínculo fictício conversation/message.
Running exige finished_at null; terminal exige finished_at>=started_at. Deadline futuro.
Consulta projeta uncertain quando running vencido, sem iniciar novo trabalho ou mutação.
Resultado completo exige answer e fontes usadas; handoff não contém answer factual.
Snapshot/version/property/hash nunca são substituídos por replay. Nenhum retry automático.

## run_sources

id UUID, tenant_id, run_id, document_id/version_id/chunk_id, source_title, source_type,
source_locator JSONB, excerpt_snapshot protegido, rank>=1; UQ(tenant,run,chunk),
FK(tenant,run)→agent_runs; referências scoped a documents/versions/chunks RESTRICT.
São só fontes citadas/subconjunto validado, não todo candidato. Revalidação usa referências
públicas puras e o perfil/index/publicação vigente antes de servir resultado/trecho.
Fonte retirada expõe IDs/localizador e indisponibilidade, sem liberar texto/answer antigo.
Reter/excluir snapshots segue017/DP015; não inventar prazo.

## Auditoria e uso

Audit registra criar/editar/ativar/pausar com IDs/versões/ator, sem prompt/pedido/texto.
Finalização de run grava usage_event com dedupe agent_run_id e tokens conhecidos, identificando
execution_mode=simulation. Sem valores de custo se tarifa/fatura desconhecidas. Rollback
não deixa uso/sources sem resultado nem permite uma segunda geração do mesmo run.

## Migração

Criar tabelas/UQs/FKs/CHECKs/trigger, registrar em env/fixtures. Testar metadata, upgrade
vazio/0023 e roundtrip. Downgrade recusa runs/configs existentes antes de DDL; dados não
podem sumir silenciosamente. Remover pointer em fixtures antes de limpar tabelas resolve
ciclo legítimo; não usar cascata de descarte no runtime.
