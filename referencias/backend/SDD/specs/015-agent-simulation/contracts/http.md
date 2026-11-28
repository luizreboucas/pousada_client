# HTTP — IMP-015

Prefixo `/api/v1/tenants/{tenant_id}/agent`, JWT Bearer, manage_agents owner/manager.
Sem agente existente:GET404; criação explícita. Inputs frozen/extra=forbid, inteiros strict,
UUID tipado, textos/coleções limitados e sem NUL. Público só DTO/JSONResponse nativos.

| Método/path | Dados | Resultado |
| --- | --- | --- |
| PUT prefixo | expected_revision (0 ao criar),configuration |200 Agent + versão criada. |
| GET prefixo | tenant |200 Agent atual sem segredo. |
| GET /versions | after_version,limit default20/max50 |200 VersionPage. |
| GET /versions/{id} | UUID |200 versão scoped. |
| POST /activate | expected_revision,version_id |200 agente/ativo. |
| POST /pause | expected_revision |200 agente pausado. |
| POST /simulations | client_request_key,version_id,property_id,question,history |200/202 run. |
| GET /simulations/{id} | UUID |200 RunStatus,sem modelo. |
| GET /simulations | after_id,limit20/max50 |200 página scoped. |

POST simulação retorna200 terminal ou202 se replay de execução ainda running/uncertain.
Operação inicial é síncrona limitada e persiste running antes de I/O. Cada chave repete só
consulta. Mesmo hash recupera mesmo run; hash diferente409. Handoff/failure terminal é200
com status/código seguro, não sucesso factual. Version/profile ausente ou sem modelo retorna
run failed/runtime_not_configured; sem fontes trusted retorna handoff e não chama LLM.

RunStatus inclui mode=simulation,id,property,version,status/as_of,answer opcional,
handoff_code,source refs,available,usage(input/output tokens null quando ausentes),model
metadata não secretos. Source text só quando ainda elegível; conteúdo retirado sinaliza
source_unavailable e oculta answer/excerpts. Sem preço/fatura presumidos.

Falhas de autorização/contexto401/403/404 não expõem run de outro tenant. Entidade não
localizada404,versão/conflito409,DTO inválido422,infra/banco indisponível503. Erros usam
handlers existentes/request_id, sem exception strings ou material de cliente. Cache-Control
private,no-store nos dados. Endpoints de tools/mensagens/ativação de número não existem aqui.

## Estado e limites finais

Lista retorna RunSummary(id,property_id,version_id,status,started_at,finished_at),sem texto
de resposta; detalhe retorna recorded_status e status atual,que pode ser source_unavailable.
Uso é explícito/input_tokens/output_tokens,estimated_cost=null,cost_status=unknown.
Config fields e histórico não aceitam URL/chave/tenant/ator nem papel system em simulação.
Pausa em estado já pausado com revisão atual não incrementa revisão/audit.
