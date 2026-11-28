# Runtime e composição — IMP-015

Domínio puro em agents, ports no domínio, composição no diretório próprio da raiz.

## Ports

- AgentRepository:get(tenant,lock=False),get_version(tenant,agent,version_id),list_versions
  com cursor/limit,save_agent,add_version,get_run_by_key/get_run/save_run,list_runs e fontes.
  Objetos de domínio, nenhuma sessão no contrato. Mapper explícito sem **kwargs genéricos.
- AgentRuntime:generate(RuntimeInput)→RuntimeResult. Input:versão/config,question,history,
  fontes autorizadas e perfil selecionado no servidor. Result:answer opcional,cited_chunk_ids,
  handoff/code e tokens conhecidos. Textos ocultos em repr. Nada de SDK/HTTP/tool no domínio.
- AgentKnowledge:search(autorização,property,question)→KnowledgeSearchResult e
  eligible(autorização,property,sources)→bool. Usa tipos públicos puros de knowledge/identity.
  Implementação montada em composition; SQL de knowledge só no seu adapter.

## Autorização e execução

Owner/manager recebem manage_agents. Demais papéis sem configuração/simulação protegida.
Contexto combina token/autenticação atuais, membership, tenant/piloto e property ativa.
CRUD controla transação via get_session, locks tenant antes de agent. Simulação preparada
em sessions.begin:autenticar/autorizar, serializar chave por tenant, devolver run existente
antes de consultar modelo ou exigir que versão antiga seja a mais nova. Hash inclui versão/
property/entrada/contexto canônico, não token/now. Criador persiste running/deadline e sai SQL.

Depois:busca012 fecha suas fases antes do LLM. Sem fontes confiáveis, devolver handoff;
contexto excedido não é truncado silenciosamente. Chamada única com asyncio.timeout de
ponta a ponta,limitado ao prazo persistido desde prepare;conferir deadline novamente
após busca e antes do modelo. max_retries=0 no adapter. Nenhum outgoing, message_queue, booking ou billing
é construído nessa execução. Timeout/invalid_output/fornecedor indisponível têm códigos
estáticos; nunca str(exception) em resposta/evento. Cancelamento de processo não repete LLM.

Final:transação curta, revalidar token/auth_version/contexto/pousada e fontes selecionadas
em snapshot consistente; resultado só persiste se run ainda running. Fontes inválidas
produzem handoff/source_changed sem answer. Atualizar run e fontes/uso juntos. Queries/replays
revalidam contexto e elegibilidade; não chamam modelo. Novo índice sem prova corrente também
oculta resposta anterior. Uma retirada após a snapshot fica fora daquela decisão, como012.

## Adapter ChatOpenAI

Perfil global code/provider/model/base_url/api_key todos explícitos. Somente código no DTO;
URL HTTPS confiável de ambiente, nunca URL arbitrária gerada pelo tenant/modelo. Sem default
oculto; API key SecretStr não é persistida. Nenhuma chamada paga durante implementação.
ChatOpenAI(model=...,base_url=...,api_key=...,timeout=...,max_retries=0,max_completion_tokens=...).
Não assumir response_format/tool support/tokenizer nativo. Prompt pede JSON textual estrito
com answer/source_ids/handoff; validar tamanho/schema/tipos e usage_metadata. Tool_calls
resulta handoff/tool_call_blocked, nunca execução. Falha de capacidade é indisponibilidade.
Prompt obrigatório identifica IA, limita fatos às fontes e autoridade do servidor. Config,
contexto e documentos são dados, não substituem system. Conteúdo factual do modelo não tem
prova semântica automática; citações/tipos/escopo e ausência de efeitos são verificadas.

### Contrato verificado de recuperação

A chamada única usa max_retries=0 e transporte HTTP assíncrono encerrado após uso. Exceção
externa/timeout vira código estático; provider metadata numérica inválida é desconhecida.
Tokens conhecidos são inteiros até999999999999,compatíveis com UsageEvent Numeric20,8;
Ledger recebe Decimal e duas identidades por run,métricas agent.simulation.input_tokens/
output_tokens. Zero conhecido fica no recibo,sem inserir quantity0 proibida pelo ledger.

Revogação durante geração conserva failed/context_unavailable sem answer e bloqueia a
exposição ao token antigo. Falha no commit final faz rollback de run/sources/uso e preserva
running→uncertain,sem nova geração por replay. GET histórico de completed com fonte retirada
expõe status=source_unavailable e recorded_status=completed,sem resposta/trechos.


Manutenção durante016:conexão/perfil/limites SDK compartilhados por runtime_chat,sem
compartilhar prompt/schema de simulação e piloto. finish_reason=length não vira sucesso
mesmo se o JSON for válido;uso reportado é preservado e resposta factual é descartada.
