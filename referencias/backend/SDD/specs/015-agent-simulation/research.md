# Research — IMP-015

2026-11-14; pesquisa pelo mesmo agente. Fontes:spec/constitution/REQUIREMENTS/DESIGN12/
schemas8, knowledge/search/coordinator/SQL e identidade/tenancy. Nenhum spike de provedor.

## R1 — SDK e perfil sem fornecedor decidido

Decision:reusar langchain-openai pinado, ChatOpenAI.ainvoke sem tools/structured-output
nativo. Perfil do servidor exige código/provider/model/base_url/credencial explícitos;
versão pode selecionar código ou permanecer sem perfil. Config incompleta gera falha segura.
Rationale:responsável confirmou ausência de fornecedor; compatibilidade não prova recursos.
Alternatives considered:modelo/endpoint OpenAI padrão, agente genérico ou dependência langchain
extra. Rejeitados por decisão pendente/simplicidade. SDK e HTTP fake verificam contrato local;
smoke real somente com provedor configurado no018.

## R2 — Histórico e ativação

Decision:um Agent por tenant com revision otimista, versionamento separado e pointer ativo
scoped. Versões imutáveis; edição não move pointer. Tenant lock serializa cria/edita/ativa/pausa.
Rationale:schema e RF027/033; simular pausado é permitido, não equivale a ativar público.
Alternatives considered:atualizar prompt em linha ou criar um agente por pousada sem requisito.

## R3 — Simulação recuperável e custos

Decision:client_request_key scoped + hash do pedido/version/property/contexto. Preparar run
running com deadline; somente seu criador chama LLM. Replay consulta. Fase externa sem SQL,
sem retry LLM; falha/timeout registra código, interrupção permanece inconclusiva e projeta
uncertain após deadline. Finalização usa run ID/estado esperado, registra uso conhecido
atomicamente. Custos não são estimados sem tarifa; tokens ausentes são null.
Rationale:FR014/015 impedem repetir uma chamada potencialmente cobrada após perda de resposta.
Alternatives considered:retry automático, transação aberta no HTTP externo ou novo scheduler.

## R4 — Fontes e retirada

Decision:usar busca pública012 com ator/claims reais e DocumentScope do servidor. Novo
contrato público knowledge de elegibilidade revalida referências já selecionadas por SQL,
reusando a projeção de publicação/manifesto/índice ativo do adapter existente. Sem embedding
ou nova busca nessa revalidação. Rodar na mesma snapshot SQL final da identidade/resultado.
Rationale:retirada/reindexação/revogação entre busca e modelo não pode liberar resposta antiga.
Alternatives considered:confiar só no snapshot pré-LLM ou repetir busca paga em todo GET.
Não relaxar o filtro012 nem importar ORM de knowledge em agents. Histórico devolve referências
com indicação de indisponibilidade; resposta/trechos são ocultos se não mais elegíveis.

## R5 — Autoridade e saída do modelo

Decision:system prompt obrigatório não editável na infra, configuração como preferências,
fontes/contexto em mensagens de dados não confiáveis. Sem tools registradas; resposta textual
JSON simples é validada para answer/source IDs/handoff, rejeitando chamadas de ferramenta,
IDs não fornecidos, saída sem fonte factual e campos extra/inválidos. Sem fontes/conflict/
incomplete não chamar LLM, gerar handoff. Identidade IA é obrigatória no prompt e envelope.
Rationale:prompt não concede permissão; proibição de efeito é estrutural e independente do LLM.
Alternatives considered:um LLM autorizador, confiar em tenant_id gerado, ou bind de tools
comerciais desabilitadas só por texto. Não afirmar prova semântica automática de toda frase.

## R6 — PG e integração

Decision:0024 cria quatro tabelas e imutabilidade de versão; active pointer por FK scoped
RESTRICT/use_alter. Fixtures limpam pointer antes das tabelas; teste de migrations também
conhece novas tabelas. Runs/sources usam FKs compostas e queries limitadas. Sem modelo/endpoint
real no banco, somente identificadores de perfil usados e metadados não secretos.
Rationale:restauração determinística, isolamento real e regressores existentes devem continuar.
Alternatives considered:SQLite, estado em memória ou snapshot sem referências verificáveis.
