# HTTP — IMP-016

Prefixo existente /api/v1/tenants/{tenant_id}/agent,Bearer JWT e respostas nativas privadas/
no-store. Configuração exige manage_agents(owner/manager),tenant/piloto/membership atual.
GET /pilot-policy devolve atual ou política vazia revision0. PUT /pilot-policy exige
expected_revision inteiro estrito,configuration com fields/rules/data-model e extra forbid;
cria revision1 ou altera via locktenant;stale409,sem permissão403,escopo ausente404.
Target membership/serviços precisam pertencer ao tenant/pousadas válidas;sem URL/chave no DTO.

GET /turns:property_id opcional,conversation_id opcional,after_id,limit20/max50;somente
resumos sem texto. GET /turns/{id}:run/decisão,motivo/versão,uso conhecido,output message/
status de despacho,handoff/notification_status,request_id e fontes autorizadas atuais.
Escopo de property atual e autorização revalidados;fonte retirada esconde answer/excerpt,
com recorded_status preservado. Nunca gerar LLM em GET nem oferecer retry cego.
Não há endpoint público para disparar agente como funcionário nem expor contexto de serviço.

Erros são códigos seguros existentes;sem payload do provider,credencial,prompt ou nota.
Cliente distingue enfileirado,aceito,entregue,falha/incerto via estado de mensagem010,
sem tratar estado de execução como comprovante de entrega.

Detalhe usa autorização humana atual e prova pública CheckPublishedSources no mesmo
snapshot SQL READ ONLY;tomada humana/pausa do agente não apagam histórico autorizado.
Fonte indisponível projeta status=source_unavailable sem mudar recorded_status/usage.
Lista sem filtro omite recibos de pousada atualmente inativa;cursor avança pelos registros
originais para não prender a paginação. Filtro de pousada/conversa inexistente ou de outro
tenant retorna404. Detalhe não expõe pergunta,histórico,configuração ou detalhes coletados.
