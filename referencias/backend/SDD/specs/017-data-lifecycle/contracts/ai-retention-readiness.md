# US13 — consulta preparatória dos prazos de IA

Implementado/verificado em BASE169;gate2596 sem skips/head0034check aprovado. GET /api/v1/tenants/{tenant_id}/ai-retention-readiness.
JWTpróprio/owneratual activeverified/pilot/TenantACTIVE;revalidar auth_versionint exata
apósTenant→actorUserlock e antes/depois do port. Closing conserva somente viasUS12.
200JSONnativo/private-no-store;401JWTinválido,404opacoautoridade/tenant,422UUIDinválido.
Sem body,queryselector de tempo/prazo/pousada,senha,list ou ID de execução.

Resposta explícita:tenant_id,assessed_atUTC,retention_days30,simulations/attendance cada
{input_due:bool,result_due:bool,unresolved_due:bool}. Todosfalse válidos para empresa vazia.
Seis EXISTS do dono scopedtenant:Run.started_at/finished_at eTurn.created_at/finished_at
<=assessed_at-30dias,pendentesantigos Runrunning ouTurnprepared/generating/uncertain.
NULLfinished não éresultado antigo. Uncertain conserva pendência mesmo terminado.

Registros/resultados antigos são indicadores de marcos,sem provar conteúdo existente,
conformidade,recibos preservados ou autorização paraapagar. Sem snapshots/texto/sourceIDs,
conteúdo de mensagem/config privada,arquivo ou cópia. Falha impede conjunto inteiro.
GETnão escreve nada/gera audit ou job/chama fornecedor. Repetição preserva todo negócio.
Sem descarte,novoprazo/consentimento ou ampliação de exportação/encerramento;017parcial.
