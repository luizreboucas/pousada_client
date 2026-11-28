# Feature Specification: Atendimento automatizado integrado do piloto — IMP-016

**Feature Branch**: `main` (contexto `016-pilot-automation`)
**Created**: 2026-11-15
**Status**: Concluído;41/41 tarefas,US1–US3 aceitas localmente,1732 testes sem skips e convergência limpa.
**Input**: Continuar após IMP015,um único agente,Spec Kit completo e publicação de cada
etapa em main. Dependências014/015 concluídas;provider LLM e política de dados não definidos.

## User Scenarios & Testing

### User Story 1 — Receber resposta confiável sem navegador aberto (Priority: P1)

Como hóspede,quero receber informação da pousada pelo canal habilitado,com contexto e
fontes corretas,mesmo quando ninguém mantém a aplicação aberta.

**Why this priority**: fecha o atendimento do piloto sobre os controles existentes.
**Independent Test**: mensagem autenticada materializada,assistente ativo e fonte publicada
produzem resposta identificada como IA,rastreável até envio ou falha.

**Acceptance Scenarios**:

1. **Given** empresa/pousada/canal habilitados e agente ativo,**When** chega pergunta
   respondível,**Then** usa histórico/fontes autorizados e prepara uma resposta.
2. **Given** mensagem/evento repetido,**When** processado novamente,**Then** há uma
   execução lógica,no máximo uma chamada do modelo e uma resposta preparada.
3. **Given** modelo/base indisponível,limite excedido ou saída inválida,**When** não
   conclui,**Then** equipe recebe pendência com motivo seguro,sem falso sucesso.
4. **Given** canal sem pousada inequívoca,**When** pergunta depende dessa escolha,
   **Then** esclarece/encaminha,sem escolher pousada arbitrária.
5. **Given** fonte retirada entre geração e envio,**When** dispatcher decide,
   **Then** resposta factual antiga não é enviada e a situação fica consultável.
6. **Given** canal perde autorização,**When** tenta enviar,**Then** falha/incerteza
   permanece visível,sem declarar entrega nem reenviar cegamente.

### User Story 2 — Encaminhar e respeitar o controle humano (Priority: P1)

Como responsável,quero receber pendências e assumir/devolver conversas com garantia de
que uma resposta preparada não ultrapassa meu controle.

**Why this priority**: atendimento automático precisa preservar intervenção humana efetiva.
**Independent Test**: assumir durante geração bloqueia despacho;devolver e receber nova
mensagem usa histórico humano,sem repetir resposta ou ação anterior.

**Acceptance Scenarios**:

1. **Given** pergunta sem base,conflito,urgência/reclamação/pedido especial ou regra de
   encaminhamento,**When** decide,**Then** registra motivo/pendência,notifica responsáveis
   autorizados e prepara aviso de verificação sem prometer prazo não configurado.
2. **Given** resposta em preparação,**When** atendente assume e confirma controle,
   **Then** nenhuma resposta/solicitação automática daquela versão é executada.
3. **Given** modo humano/aguardando equipe,**When** chegam mensagens,**Then** atualizam
   histórico/pendência existente sem novas negociações automáticas.
4. **Given** devolução explícita,**When** nova mensagem exige resposta,**Then** considera
   acordos humanos/resultados anteriores,sem expor notas internas.
5. **Given** responsável inativo/ausente,**When** encaminha,**Then** falta/falha de
   destinatário fica visível,sem notificar usuário de outra empresa.
6. **Given** agente pausado ou empresa sem concessão,**When** retoma trabalho antigo,
   **Then** não executa novos efeitos automáticos nem perde o histórico recebido.

### User Story 3 — Coletar intenção sem confirmar compromisso (Priority: P1)

Como hóspede,quero informar serviço,datas,pessoas e preferências progressivamente,para que
a equipe avalie minha solicitação sem repetir perguntas ou prometer reserva garantida.

**Why this priority**: piloto coleta intenção;condições e confirmação continuam humanas.
**Independent Test**: mensagens progressivas geram solicitação vinculada,com dados e
pendências,sem reserva/bloqueio/cobrança;replay não duplica solicitação.

**Acceptance Scenarios**:

1. **Given** serviço com registro de intenção habilitado,**When** demonstra interesse,
   **Then** dados conhecidos/pendências formam solicitação vinculada e rastreável.
2. **Given** solicitação aberta,**When** complementa dados,**Then** atualiza intenção
   idempotentemente,sem sobrescrever negociação humana posterior.
3. **Given** consulta autorizada à agenda,**When** datas/recurso são inequívocos,
   **Then** usa agenda operacional e informa caráter consultivo,sem garantir capacidade futura.
4. **Given** dados ambíguos/incompletos ou serviço não habilitado,**When** pede reserva,
   **Then** esclarece/encaminha,sem inventar dados ou compromisso.
5. **Given** regras PMV cadastradas,**When** pede desconto,eventos,day use,fogueira ou
   comodidades,**Then** respeita regras publicadas e encaminhamentos obrigatórios.
6. **Given** outra empresa sem essas regras,**When** recebe pergunta,**Then** não herda
   dados,nome de responsável ou proibições específicos da Magia do Verde.

### Edge Cases

- Falha após chamada e antes de concluir registro:inconclusivo exige revisão,sem nova chamada.
- Mensagem nova durante geração:contexto antigo não vence intervenção/atualização posterior.
- Anexo sem texto interpretável ou histórico além dos limites:encaminhamento,sem ler nota
  interna ou publicar anexo implicitamente como conhecimento.
- Fonte expirada/reindexada/fora de escopo:inelegível também antes do despacho.
- Publicações coexistentes,mesmo de outro tenant ou revisão,não podem interferir na
  elegibilidade do manifesto atual nem multiplicar combinações internas da prova SQL.
- Pausa/ativação de outra versão durante geração:não concede autorização nova ao resultado.
- Mensagem após encerramento:reabertura segue política existente;devolver não reexecuta passado.
- Inbox atrasada:mensagem recebida antes da última intervenção humana não obtém nova
  autorização porque foi materializada depois de devolver/reabrir a conversa. Mensagem
  recebida depois dessa intervenção mantém a política de reabertura existente.

## Requirements

### Functional Requirements

- **FR-001**: Acionar trabalho durável por mensagem materializada,identificado por
  empresa/conversa/mensagem,independente de sessão do navegador.
- **FR-002**: Validar empresa/concessão,pousada/canal inequívocos,agente ativo/versão e
  controle da conversa antes de geração e de cada efeito automático.
- **FR-003**: Persistir versão,entrada,disparador,prazo,andamento/resultado;redelivery
  não repete modelo,resposta,uso ou solicitação lógica.
- **FR-004**: Obter histórico autorizado incluindo acordos humanos/resultados relevantes;
  excluir notas/credenciais,respeitando limites sem omissão enganosa.
- **FR-005**: Respostas factuais usam fontes publicadas/vigentes e dados operacionais
  autorizados;registrar referências usadas e revalidar antes de preparar/despachar.
- **FR-006**: Ausência/conflito/incompletude de fontes,modelo indisponível/saída inválida
  geram contingência rastreável,sem fatos,custo ou sucesso inventados.
- **FR-007**: Preservar hierarquia obrigatória e identidade de IA;texto não concede poderes
  nem escolhe tenant,pousada ou credenciais como autoridade.
- **FR-008**: Limitar entrada/contexto/saída/chamadas e prazo desde preparação;
  interrupção/incerteza não autoriza retry cego de modelo/envio.
- **FR-009**: Preparar resposta pelo despacho existente,com identidade e versão observada
  de controle;assumir/transferir/pausar invalida intenções ainda não iniciadas.
- **FR-010**: Encaminhar com motivo seguro,pendência única e notificação dos responsáveis
  atuais autorizados;mensagens aguardando humano atualizam essa pendência.
- **FR-011**: Avisar verificação pela equipe sem prometer prazo/êxito;ausência de
  destinatário/falha de notificação/envio permanece visível e consultável.
- **FR-012**: Devolver é explícito e considera histórico atual;reabertura mantém política
  existente,não reexecuta efeitos nem negocia enquanto aguarda humano.
- **FR-013**: Coletar serviço,datas,pessoas,preferências/contato progressivamente usando
  o já informado;ambiguidades pedem esclarecimento,sem cadastro para dúvida simples.
- **FR-014**: Registrar/atualizar solicitação habilitada com conversa,origem,dados/pendências;
  concorrência/replay não duplicam nem sobrescrevem revisão humana.
- **FR-015**: Disponibilidade usa somente agenda operacional autorizada,revalida escopo
  e não produz reserva,ocupação,garantia ou fórmula de preço nova.
- **FR-016**: Confirmar/alterar/cancelar reserva,desconto,bloqueio,cobrar,reembolsar ou
  declarar pagamento permanecem indisponíveis ao agente,independentemente do prompt.
- **FR-017**: Gerir regras de piloto como dados do tenant por usuário autorizado,com
  revisão/autoria;PMV não é regra global nem altera catálogo/conhecimento publicado.
- **FR-018**: Cobrir PMV001–010/013 quando dados/serviço habilitados;PMV011/012 pertencem
  à configuração/publicação existentes e PMV014 aos vínculos de conversão.
- **FR-019**: Separar estado/uso conhecido de entrega/custo/cobrança;auditar mudanças
  e efeitos sem conteúdo de mensagem,fonte,segredo ou nota em logs/eventos.
- **FR-020**: Consultar execuções/motivos/fontes/solicitações com autorização por empresa/
  pousada,paginação e proteção de conteúdo retirado ou acesso revogado.
- **FR-021**: Atendimento automático usa somente contexto/autorização do servidor e
  não se passa por funcionário para acessar fonte,agenda,solicitação ou canal.
- **FR-022**: Provider,notificação externa,retomada automática,política de dados e
  capacidades não configuradas permanecem pendentes,sem regras comerciais inventadas.

### Key Entities

- **Execução de atendimento**: mensagem,versão/contexto,decisão,fontes,uso e resultado.
- **Regra do piloto**: configuração versionada da empresa e ações informativas permitidas.
- **Intenção coletada**: dados progressivos/pendências da solicitação e conversa.
- **Resposta preparada**: intenção cercada pelo controle humano e validação atual.
- **Encaminhamento**: pendência,destinatários,motivo e situação do aviso.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Prova completa gera resposta rastreável sem navegador;repetição não cria
  outra chamada,resposta ou solicitação.
- **SC-002**: Zero ações automáticas iniciadas após controle humano,pausa ou revogação
  confirmados nas provas;efeitos já aceitos permanecem identificados.
- **SC-003**: Respostas factuais das provas têm fontes elegíveis na preparação e despacho;
  retirada impede envio factual antigo.
- **SC-004**: Contingências testadas têm motivo/pendência e situação visível de aviso;
  novas mensagens não repetem negociação/notificação lógica.
- **SC-005**: Duas empresas/duas pousadas não compartilham contexto,fontes,regras ou intenções.
- **SC-006**: Coleta preserva dados/revisão humana;zero reservas,ocupações,cobranças ou
  descontos produzidos pelo agente em todas as provas.
- **SC-007**: Cenários PMV habilitados respeitam restrições e diferenças entre serviços;
  dados específicos não aparecem em outro tenant sem configuração.
- **SC-008**: Devolver e receber mensagem usa acordos atuais sem repetir efeitos ou expor notas.
- **SC-009**: Falha/interrupção/timeout conserva execução consultável e uso explicitamente
  conhecido/desconhecido;incerteza nunca equivale a entrega concluída.

## Assumptions

- Fontes:roadmap016,RF027–040/043–044/056–058/060–061,FL002–004,CA006–008/015–018,
  PMV001–014,DESIGN9/12/14 e schemas8–10. Dependências014/015 fechadas em main5d965ef.
- D04 aberta:modelo/SDK substitutos identificados e PG/Chroma locais reais nos testes;
  fornecedor/modelo/endpoint reais só após escolha e smoke018.
- Notificação in_app existente,com responsáveis atuais/fallback autorizado;não inventar
  notificação externa ou prazo (DP013). Retomada/reabertura explícitas009,sem nova automática(DP014).
- Canal sem pousada pede esclarecimento/encaminha conservadoramente (DP006).
- PMV são exemplos configuráveis,sem provisionar cliente/número real ou publicar material
  implicitamente. PMV014 preserva vínculo de serviço para indicadores futuros024.
- Política de dados indefinida conforme responsável:D06/DP015 preservadas para017,sem
  descarte. Frontend,deploy,smoke real e ferramentas comerciais evoluídas fora deste pacote.
