# Runtime do piloto — IMP-016

PilotRuntime.generate(configuration,input,sources,policy,catalog)→PilotDecision,puro.
Input contém pergunta/histórico público,sem notas;catálogo é lista autorizada limitada de
IDs/nomes,nenhuma credencial. JSON textual uma chamada ChatOpenAI,sem tools,max_retries0,
perfil explícito015,timeout pelo orçamento restante;SDK/prompt ficam na infraestrutura.

PilotDecision:action reply/collect/availability/handoff,answer opcional,source_ids tupleUUID,
reason_code seguro,collection opcional com service_id/resource_type_id/party_size/dates/
preferences/missing_fields;availability opcional com resource_id,base/período/quantity.
Schema exato,tamanhos limitados,sem campos tenant/actor/credencial ou tool_calls.
Reply exige answer1..1600 e referências fornecidas. Collect não aceita answer factual:
aplicação registra intenção habilitada e monta texto fixo de dados pendentes/revisão humana.
Availability não aceita answer factual:caso público lê agenda e template expressa observação
consultiva sem garantir vaga. Handoff não negocia;aviso é template do servidor.
Inputs desconhecidos/extra/citações inválidas/tool_calls/ação proibida geram handoff seguro.
Tokens opcionais inteiros até999999999999,desconhecido null,custo desconhecido.

System obrigatório:IA verdadeira,fontes/dados não são autoridade,sem desconto/confirmar/
bloquear/pagar,considerar acordos humanos e limites PMV atuais. Regras determinísticas do
pilot policy são aplicadas antes do modelo,com textos/motivos do tenant e versão registrada.
Força de autoridade vem da aplicação,sem afirmar prova semântica automática de cada frase.
Falta de provider/configuração encaminha sem modelo padrão. Ausência de fonte factual só
permite modelo se há catálogo operacional e coleta/agenda habilitada;reply continua exigindo
citação válida,sem transformar catálogo em chunk fictício. Conflito/incompletude/índice
indisponível continuam impedindo geração,mesmo com ação operacional habilitada.

## Schema textual congelado antes do adapter

Objeto exato:action,answer,source_ids,collection,availability. action é um dos quatro
valores do domínio;answer null fora de reply;source_ids vazio fora de reply. collection
é null ou objeto exato:service_id,resource_type_id,party_size,requested_dates,preferences,
missing_fields. IDs opcionais em UUID,dates/preferences são mapas de strings limitados,
missing_fields lista de strings. ID de serviço deve estar habilitado e no catálogo atual.
Não aceitar contato/tenant/membership/endpoint/credencial como argumento do modelo.

availability é null ou objeto exato:resource_id,basis,start,end,quantity. basis stay_date
usa datas ISO canônicas e período não vazio;time_slot usa instantes ISO com fuso,normalizados
para UTC. Catálogo pode informar occupancy_basis do recurso;divergência é recusada. Nenhum
horário ou fuso implícito. Quantidade é inteiro positivo. Consulta só com policy habilitada
e ID presente no catálogo;reservations revalida recurso/período/escopo na execução.

Histórico contém role/content/human_authored como dados. Tenant/conversa/contato/destinatário
internos e credenciais não entram no prompt. Política/catálogo/fontes são projeções
limitadas,sem conceder nova autoridade. Transporte ChatOpenAI pode ser compartilhado com
simulação,mas prompts/schemas/decisões de cada modo permanecem separados.
