# Feature Specification: Ciclo de dados — recortes do IMP-017

**Feature Branch**: `main` (contexto `017-data-lifecycle`)
**Created**: 2026-11-16
**Status**: US1–63 fechadas. T592–605 concluídas. O aceite do backend para o roteiro local do piloto foi demonstrado em 27/11/2026. A operação com frontend, VPS e fornecedores reais entra na IMP-018. [Aceite da IMP-017](aceite-roadmap.md).
**Input**: Continuar após IMP-016 com Spec Kit,assistência paralela limitada e publicação por marco em main.
Histórico US1/US2: no início do recorte a política estava indefinida(BASE139). Posteriormente foi aprovada
operacionalmente emBASE147/DATA_POLICY,com retenções específicas pendentes. Este recorte
de US1/US2 permanece limitado a comprovantes. US3 implementou suporte ao perfil e US4
implementa a exportação executável, sem alterar os contratos legados.

## User Scenarios & Testing

### User Story 1 — Registrar intenção sem executar descarte (Priority: P1)

Como proprietário, quero solicitar exportação ou encerramento e obter um comprovante
persistente, sabendo que a execução aguarda a política de dados.

**Why this priority**: implementa a solicitação prevista em RF-063 sem escolher prazos,
acesso ou regras de descarte ainda não aprovados.
**Independent Test**: proprietário solicita os dois tipos e recebe comprovantes distintos,
pendentes de política, preservando acesso, reservas e conteúdo.

**Acceptance Scenarios**:

1. **Given** proprietário ativo e verificado de empresa habilitada, **When** solicita
   exportação, **Then** registra tipo, empresa, autoria e data, em espera de política.
2. **Given** a mesma autorização, **When** solicita encerramento, **Then** registra um
   pedido distinto, sem cancelar assinatura, suspender acesso ou apagar dados.
3. **Given** pedido existente, **When** repete a solicitação, inclusive simultaneamente,
   **Then** recebe o mesmo comprovante e há um único registro de criação e auditoria.
4. **Given** falha ao registrar auditoria, **When** a operação termina, **Then** não
   persiste pedido sem sua evidência de autoria.

### User Story 2 — Consultar comprovantes com autorização atual (Priority: P1)

Como proprietário atual, quero consultar os pedidos da empresa sem expor os dados a
outras empresas, a antigos proprietários ou ao administrador global.

**Why this priority**: registro de intenção não concede acesso de suporte nem privilégio
permanente a quem perdeu a propriedade.
**Independent Test**: consultar como proprietário atual retorna somente comprovantes da
empresa; troca de propriedade altera imediatamente quem pode solicitar e consultar.

**Acceptance Scenarios**:

1. **Given** pedidos em duas empresas, **When** proprietário consulta a sua, **Then**
   recebe somente seus comprovantes e o impedimento de política fica explícito.
2. **Given** gestor, atendente, financeiro ou administrador global sem propriedade,
   **When** tenta solicitar ou consultar, **Then** não recebe comprovante nem cria pedido.
3. **Given** propriedade transferida, **When** antigo e novo proprietários consultam,
   **Then** somente o proprietário atual tem acesso; autoria original é preservada.
4. **Given** vínculo, usuário ou acesso da empresa revogado, **When** consulta/solicita,
   **Then** aplicam-se as negações atuais do piloto, sem concessão implícita de suporte.

### User Story 3 — Autorizar suporte temporário para uma pousada (Priority: P1)

Como proprietário ou gestor,quero autorizar uma pessoa identificada do suporte a consultar
os dados necessários de uma pousada por tempo limitado e poder revogar esse acesso.

**Why this priority**: aplica o ponto1 aprovado pelo responsável sem conceder leitura
irrestrita ao administrador nem acesso do operador como se fosse funcionário da empresa.
**Independent Test**: gestor concede leitura do perfil comercial a operador habilitado;
operador consulta,a ação fica auditada,revogação/vencimento impedem nova leitura.

**Acceptance Scenarios**:

1. **Given** proprietário ou gestor ativo/verificado, **When** concede suporte para
   pousada e perfil comercial, **Then** somente operador identificado/habilitado recebe
   autorização explícita de leitura por até2horas,com autoria e validade consultáveis.
2. **Given** criação repetida, **When** mesmos dados/referência são reenviados, **Then**
   devolve a concessão original sem renovar validade ou duplicar auditoria;outros dados
   na mesma referência conflitam.
3. **Given** concessão válida, **When** operador autenticado consulta o perfil indicado,
   **Then** recebe somente esse perfil e sua consulta é auditada sem copiar o conteúdo.
4. **Given** concessão revogada ou vencida, **When** tenta consultar novamente, **Then**
   não recebe dados;renovar exige nova autorização,nunca reativa concessão antiga.
5. **Given** outro operador,empresa,pousada,papel insuficiente ou dado não concedido,
   **When** tenta criar,revogar ou consultar, **Then** nega sem expor dados alheios.
6. **Given** operador desabilitado, **When** tenta usar concessão antiga,inclusive após
   reabilitação, **Then** acesso permanece negado até nova autorização da empresa.
7. **Given** revogação concorrente ou falha de auditoria, **When** confirma a operação,
   **Then** novas leituras respeitam a revogação confirmada e nenhum dado é liberado sem
   auditoria persistida;falha de criação/revogação desfaz seus efeitos relacionais.

### User Story 4 — Obter uma cópia privada dos dados da empresa (Priority: P1)

Como proprietário,quero confirmar minha identidade e receber uma cópia identificada dos
 dados de negócio da empresa,com arquivos originais disponíveis,sem depender da sessão
 permanecer aberta e sem expor segredos ou dados de outras empresas.

**Why this priority**: executa a exportação aprovada emBASE147/RF063sobre os comprovantes
 e controles existentes,sem antecipar encerramento ou descarte dos registros originais.
**Independent Test**: proprietário confirma senha,solicita pacote,o processamento termina
 e,nova confirmação feita,baixaZIPCSV/JSON/originais com cobertura/manifeste verificáveis;
 gestor/suporte/outro tenant não obtêm pacote e expiração impede novo download.

**Acceptance Scenarios**:

1. **Given** proprietário atual,ativo/verificado, **When** confirma sua identidade para
   solicitar exportação, **Then** recebe confirmação temporária de uso único,restrita à
   empresa,identidade/versão da conta e finalidade;senha não é armazenada nem divulgada.
2. **Given** confirmação válida, **When** solicita e repete a mesma referência, **Then**
   há um único pedido executável e um comprovante de autoria,sem duplicar processamento;
   mesma referência com significado divergente conflita e não renova a confirmação.
3. **Given** pedido aceito e dados de múltiplas pousadas, **When** processa, **Then**
   produzZIPprivado comCSV/JSON/originais disponíveis somente da empresa,e manifesto de
   cobertura,contagens,integridade e arquivos indisponíveis;sem consulta a fornecedores.
4. **Given** gestor,operador de suporte,antigo proprietário ou usuário de outro tenant,
   **When** tenta confirmar,solicitar,emitir acesso ou baixar, **Then** nega sem expor dados.
5. **Given** pacote pronto, **When** proprietário faz nova confirmação para download,
   **Then** acesso autenticado é válido até24h,nunca além dos7dias de disponibilidade do
   arquivo;e confirmação de solicitação não substitui a de download.
6. **Given** senha incorreta,confirmação usada/expirada,de outro tenant/finalidade ou versão
   da conta revogada, **When** tenta executar ação sensível, **Then** nega e não produz efeito.
7. **Given** proprietário/permissão/impedimento muda durante processamento ou antes do
   download, **When** revalida, **Then** conteúdo não é disponibilizado pela autorização antiga.
8. **Given** falha/reentrega/queda antes ou depois de gravar o arquivo, **When** retoma,
   **Then** conserva um pedido lógico,estado honesto e recuperação segura,sem publicar
   arquivo incompleto nem permitir que tentativa antiga ressuscite cópia descartada.
9. **Given** expiração do pacote, **When** tenta baixar ou executa limpeza, **Then** nega
   imediatamente e elimina a cópia privada recuperavelmente,inclusive temporários e
   tentativas abandonadas,sem apagar os dados de negócio originais.
10. **Given** suspensão comercial explicitamente classificada, **When** proprietário
    solicita/baixa, **Then** preserva a via de exportação;impedimento legal/de segurança
    documentado ou suspensão não classificada nega essa exceção,sem liberar acesso geral.
11. **Given** fonte esperada ausente,integridade divergente,capacidade excedida ou prazo
    vencido, **When** não pode concluir, **Then** mostra falha/atraso seguro e não rotula
    pacote parcial como concluído;CSVnão executa fórmulas originadas de texto eJSONpreserva valores.
12. **Given** falha de auditoria, **When** confirma solicitação ou prepara download,
    **Then** não confirma o efeito nem libera bytes;auditoria não copia conteúdo,senha ou token.

### User Story 5 — Consultar um cadastro do catálogo com suporte autorizado (Priority: P1)

Como proprietário ou gestor, quero permitir que o operador de suporte consulte um tipo
de recurso, recurso ou serviço da pousada para investigar um cadastro, sem dar acesso
a reservas, mensagens ou alterações.

**Why this priority**: amplia o suporte com dados necessários e consentimento específico,
preservando a separação entre consultar um cadastro e exportar dados da empresa.
**Independent Test**: gestor concede a categoria de catálogo para uma pousada; operador
identificado consulta um item indicado, a consulta fica auditada e a revogação bloqueia
nova leitura. A concessão de perfil comercial não autoriza o catálogo.

**Acceptance Scenarios**:

1. **Given** proprietário ou gestor autorizado, **When** concede acesso ao catálogo da
   pousada, **Then** a categoria fica explícita, com operador, autoria e validade de até2h,
   preservando repetição idempotente e revogação existentes.
2. **Given** concessão de catálogo válida, **When** operador consulta um tipo de recurso,
   recurso ou serviço identificado, **Then** recebe somente o cadastro da pousada concedida,
   incluindo estado, descrição e configuração comercial, com registro da consulta.
3. **Given** grant de perfil ou item de outra pousada/empresa, **When** tenta consultar,
   **Then** não recebe conteúdo nem confirmação da existência do item.
4. **Given** grant vencido/revogado, operador desabilitado, conta/permissão revogada ou
   empresa/pousada indisponível, **When** tenta ler, inclusive após esperar outra operação,
   **Then** a autoridade atual é conferida e a leitura é negada; reabilitar não revive grants.
5. **Given** falha ao registrar a consulta, **When** prepara a entrega do cadastro,
   **Then** não entrega conteúdo nem mantém registro parcial da operação.
6. **Given** operador com concessão de catálogo, **When** tenta listar/exportar em massa,
   alterar dados, ler perfil ou usar caminhos de funcionário, **Then** a concessão não
   concede essas capacidades; conteúdos de reservas, conversas, arquivos e segredos ficam excluídos.
7. **Given** concessões de perfil anteriores, **When** a nova categoria é introduzida,
   **Then** elas mantêm finalidade, prazos, revogação e acesso original, sem ampliação automática.

### User Story 6 — Investigar uma solicitação ou reserva com suporte autorizado (Priority: P1)

Como proprietário ou gestor, quero autorizar o suporte a consultar uma solicitação ou
reserva conhecida da pousada para investigar sua situação, sem permitir alterações ou
abrir os demais dados da empresa.

**Why this priority**: amplia o suporte com consentimento específico sobre registros
operacionais já existentes, sem depender da definição de descarte desses registros.
**Independent Test**: gestor concede a categoria de reservas da pousada; operador
identificado consulta uma solicitação ou reserva indicada, com auditoria, e perde acesso
após revogação. Grants de perfil e catálogo não autorizam essa leitura.

**Acceptance Scenarios**:

1. **Given** proprietário ou gestor autorizado, **When** concede a categoria de reservas,
   **Then** registra operador, pousada, finalidade, autoria e validade de até2h, com
   repetição idempotente e revogação existentes.
2. **Given** concessão válida, **When** operador consulta uma solicitação ou reserva por
   referência, **Then** recebe somente o registro da pousada, com situação e dados atuais
   de negócio, inclusive notas da solicitação, itens atuais e condições da reserva.
3. **Given** registro ausente, de outra empresa/pousada ou concessão de outra categoria,
   **When** tenta consultar, **Then** não obtém conteúdo nem confirmação de existência.
4. **Given** expiração, revogação, desabilitação ou versão de identidade alterada,
   **When** tenta ler, inclusive depois de aguardar outra operação ou durante a leitura,
   **Then** a autoridade atual impede entrega; reabilitação não restaura grant antigo.
5. **Given** falha ao confirmar a auditoria, **When** prepara o resultado da consulta,
   **Then** não entrega conteúdo nem deixa auditoria parcial ou alteração de negócio.
6. **Given** concessão de reservas, **When** tenta alterar, confirmar, cancelar, listar,
   exportar, ler mensagens/arquivos ou usar acesso de funcionário, **Then** a concessão não
   permite essas capacidades e a resposta exclui snapshots técnicos/segredos brutos.
7. **Given** grants/fluxos anteriores e registros terminais, **When** introduz a categoria,
   **Then** preserva grants de perfil/catálogo/exportação e permite investigar o estado
   atual de solicitação encerrada/reserva cancelada sem reativar ou alterar o registro.

### User Story 7 — Revalidar a sessão de suporte após espera (Priority: P1)

Como responsável pela empresa, quero que os leitores de suporte mantenham a mesma
garantia de identidade atual, inclusive quando uma sessão é substituída enquanto a
consulta aguarda outra operação.

**Why this priority**: uniformiza uma garantia já adotada nas categorias novas, sem
ampliar consentimento ou adicionar conteúdo ao suporte.
**Independent Test**: consulta autenticada de perfil aguarda uma alteração da identidade;
depois de confirmar a substituição da sessão, nega conteúdo e auditoria de leitura.
Sessão atual continua lendo com o mesmo contrato, também em catálogo e reservas.

**Acceptance Scenarios**:

1. **Given** sessão válida no início e consulta de suporte aguardando, **When** a versão
   da identidade muda antes de a leitura prosseguir, **Then** perfil, catálogo e reservas
   negam conteúdo e não registram uma leitura autorizada pela sessão antiga.
2. **Given** sessão e concessão atuais, **When** operador consulta perfil, **Then** mantém
   os dados/formato e a auditoria já existentes, sem nova senha, token ou permissão.
3. **Given** concessão que vence durante a leitura do perfil, **When** prepara a entrega,
   **Then** revalida validade/identidade antes da auditoria e não libera conteúdo expirado.
4. **Given** grants históricos ou operador desabilitado/reabilitado, **When** aplica a
   garantia uniforme, **Then** preserva categorias, prazos, revogação e negações anteriores,
   sem converter consentimento ou ressuscitar acesso.

### User Story 8 — Investigar uma versão de documento da pousada (Priority: P1)

Como proprietário ou gestor, quero autorizar o suporte a consultar uma versão conhecida
 de documento vinculada à pousada para investigar seu conteúdo cadastrado e sua situação,
 sem abrir documentos de toda a empresa ou permitir publicações e alterações.

**Why this priority**: amplia o diagnóstico com consentimento específico, preservando o
 vínculo explícito da versão à pousada e os controles atuais de suporte.
**Independent Test**: gestor concede a categoria de conhecimento; operador consulta uma
 versão indicada da pousada, com auditoria. Documento global, outra versão fora da pousada
 ou documento excluído não é entregue; revogação impede nova consulta.

**Acceptance Scenarios**:

1. **Given** proprietário ou gestor autorizado, **When** concede acesso ao conhecimento
   da pousada, **Then** registra categoria própria, operador, autoria e validade de até2h,
   preservando repetição e revogação sem ampliar grants anteriores.
2. **Given** concessão válida, **When** operador consulta documento e versão conhecidos
   vinculados explicitamente à pousada, **Then** recebe identificação, título, estado,
   autoria, datas e dados de negócio dessa versão, incluindo texto manual cadastrado,
   referências de recurso/serviço/arquivo e situação de processamento/publicação.
3. **Given** versão global, de outra pousada/empresa/documento, referência ausente ou
   documento excluído, **When** tenta consultar, **Then** não recebe conteúdo nem confirmação
   de existência. Documento arquivado e versão anterior não excluída podem ser diagnosticados.
4. **Given** grant de outra categoria, expiração, revogação, desabilitação ou sessão
   substituída, **When** consulta, inclusive após espera ou durante leitura, **Then** a
   autoridade atual impede entrega; reabilitação não restaura concessões antigas.
5. **Given** falha ao confirmar a auditoria, **When** prepara a resposta, **Then** não
   entrega conteúdo e não deixa auditoria parcial ou alteração dos dados de negócio.
6. **Given** concessão de conhecimento, **When** tenta listar, buscar, baixar originais,
   ler conteúdo extraído, alterar/publicar/reprocessar ou usar acesso de funcionário,
   **Then** a concessão não permite essas capacidades; exclui metadados livres, detalhes
   internos de erro, segredos e configurações de fornecedores.
7. **Given** grants e fluxos anteriores, **When** introduz a categoria, **Then** preserva
   consentimento e comportamento das demais categorias e da exportação privada; nenhuma
   versão, arquivo, publicação ou processo de ingestão é alterado pela consulta.

### User Story 9 — Diagnosticar um canal da pousada com suporte autorizado (Priority: P1)

Como proprietário ou gestor, quero autorizar o suporte a consultar um canal conhecido da
pousada e o último estado de sua conexão no ambiente da aplicação, sem dar acesso a
credenciais, mensagens ou operações no fornecedor.

**Why this priority**: permite investigar cadastro, falhas e verificações já registradas
com consentimento específico, sem tratar a consulta como teste real da integração.
**Independent Test**: gestor concede a categoria de canais; operador consulta um canal
indicado da pousada e sua conexão atual, com auditoria. Canal global, outra pousada ou
categoria diferente são negados; revogação impede nova leitura.

**Acceptance Scenarios**:

1. **Given** proprietário ou gestor autorizado, **When** concede a categoria de canais,
   **Then** registra operador, pousada, autoria e validade de até2h, com repetição e
   revogação atuais, sem ampliar grants anteriores.
2. **Given** concessão válida, **When** operador consulta um canal conhecido da pousada,
   **Then** recebe nome, endereço, estado e datas do canal e, quando houver, identificação,
   fornecedor, ambiente, versão, estado e datas de verificação/conexão da última conexão
   registrada no ambiente da aplicação. Ausência de conexão fica explícita.
3. **Given** canal global, de outra empresa/pousada, inexistente ou grant de outra
   categoria, **When** tenta consultar, **Then** não recebe conteúdo nem confirmação de
   existência. Canal desconectado ou com falha pode ser diagnosticado sem ser reativado.
4. **Given** grant vencido/revogado, operador desabilitado ou sessão substituída,
   **When** consulta, inclusive após espera ou durante a leitura, **Then** a autoridade
   atual impede entrega; reabilitar operador não restaura consentimento antigo.
5. **Given** falha ao confirmar a auditoria, **When** prepara o resultado, **Then** não
   entrega conteúdo e não confirma auditoria parcial ou alteração dos dados de negócio.
6. **Given** concessão de canais, **When** tenta obter configuração privada, histórico de
   conexões, mensagens, listas, exportação, configuração/desconexão ou envio de teste,
   **Then** não recebe essas capacidades, nem acesso normal como funcionário. A consulta
   usa somente registros locais e não verifica a disponibilidade atual do fornecedor.
7. **Given** conexões de múltiplos ambientes e grants/fluxos anteriores, **When** introduz
   a categoria, **Then** o cliente não escolhe outro ambiente pela referência do canal,
   as quatro categorias anteriores permanecem independentes e nenhum cadastro, conexão,
   mensagem ou processo é alterado pela leitura.

### User Story 10 — Investigar uma conversa ou mensagem da pousada (Priority: P1)

Como proprietário ou gestor, quero autorizar o suporte a consultar a situação de uma
conversa conhecida e uma mensagem indicada dessa conversa, com vínculo comprovado à
pousada, sem abrir o histórico da empresa ou permitir intervenção no atendimento.

**Why this priority**: permite diagnosticar atendimento registrado, preservando a origem
pelo canal e o controle humano, com consentimento independente das outras categorias.
**Independent Test**: gestor concede a categoria de conversas; operador consulta uma
conversa e mensagem por referência, auditadas. Canal global, outra pousada e mensagem de
outra conversa são negados; revogação impede nova consulta.

**Acceptance Scenarios**:

1. **Given** proprietário ou gestor autorizado, **When** concede suporte a conversas da
   pousada, **Then** registra categoria própria, operador, autoria e validade de até2h,
   com repetição, epochs e revogação atuais, sem ampliar grants anteriores.
2. **Given** concessão válida e conversa de canal vinculado à pousada, **When** operador
   consulta a conversa ou uma mensagem indicada, **Then** recebe somente a situação,
   controle, responsável e datas da conversa ou os dados de negócio da mensagem: texto,
   direção, autoria, sequência, tipo, estado, data e índice/tipo de mídia sem conteúdo.
   Conversa encerrada e nota interna podem ser investigadas sem reabertura ou alteração.
3. **Given** canal global/ausente/de outra pousada, conversa de outra empresa, mensagem
   ausente/de outra conversa ou origem de canal incompatível, **When** tenta consultar,
   **Then** não recebe conteúdo nem confirmação de existência; referências não expandem
   contato, canal, arquivos ou outras mensagens.
4. **Given** expiração, revogação, operador desabilitado ou sessão substituída,
   **When** consulta, inclusive depois de espera ou durante leitura, **Then** revalida
   autoridade atual e nega conteúdo; reabilitação não restaura grant antigo.
5. **Given** falha ao confirmar auditoria, **When** prepara a resposta de conversa ou
   mensagem, **Then** não entrega conteúdo e não confirma auditoria parcial ou alteração
   de conversa, mensagem, controle, notificação ou fila.
6. **Given** concessão de conversas, **When** tenta listar histórico, buscar, exportar,
   baixar mídia, ler configuração privada, assumir/transferir/devolver, registrar nota
   ou enviar resposta, **Then** a concessão não permite essas capacidades nem acesso de
   funcionário; referências privadas e dados técnicos não atravessam o módulo.
7. **Given** as cinco categorias anteriores e canal de origem estável, **When** introduz
   a categoria, **Then** preserva grants e operações anteriores, comprova a pousada por
   contrato do dono do canal e não usa afirmação do cliente como autoridade. A consulta
   não chama fornecedor ou modelo nem agenda processamento.

### User Story 11 — Consultar pendências antes do encerramento (Priority: P1)

Como proprietário, quero consultar os sinais de pendências da empresa antes de tratar
seu encerramento, para encaminhar reservas e operações em andamento à equipe humana
sem cancelar compromissos ou repetir efeitos externos.

**Why this priority**: prepara o tratamento humano exigido pela política aprovada antes
que se possa confirmar encerramento e iniciar a carência. A consulta não é autorização
para encerrar e não substitui a análise das obrigações da empresa.
**Independent Test**: proprietário consulta a própria empresa e recebe somente presença
ou ausência dos sinais definidos abaixo; outra empresa, gestor ou suporte não obtém o
relatório. Resolver uma pendência altera uma consulta posterior sem executar encerramento.

**Acceptance Scenarios**:

1. **Given** proprietário atual, ativo e verificado de empresa habilitada, **When** consulta,
   **Then** recebe empresa, instante da avaliação e os nove indicadores definidos, cobrindo
   todas as pousadas da empresa, sem registros, textos, credenciais ou dados de outra empresa.
2. **Given** solicitações abertas e reservas pendentes ou confirmadas, **When** consulta,
   **Then** identifica cada presença separadamente; encerradas/convertidas/canceladas não
   acionam o respectivo indicador. Reserva confirmada antiga permanece identificada: não
   deduzir sua conclusão pela data, pois o estado atual não registra conclusão do serviço.
3. **Given** mensagens a enviar, de resultado incerto ou aceitas aguardando entrega,
   **When** consulta, **Then** distingue esses três sinais; entregues/lidas/falhas/canceladas
   não os acionam. Incerteza permanece visível sem retentar ou simular cancelamento externo.
4. **Given** simulação ou turno de atendimento em andamento, ou turno incerto, **When**
   consulta, **Then** informa os três sinais correspondentes; prazo vencido não converte
   execução em concluída ou oculta incerteza. Execuções terminadas não aparentam trabalho ativo.
5. **Given** identidade, propriedade ou acesso revogado enquanto consulta aguarda,
   **When** prossegue, **Then** revalida autoridade atual antes de obter e entregar os sinais;
   gestor, atendente, financeiro, suporte e administrador sem propriedade são negados.
6. **Given** falha ao obter parte dos sinais, **When** consulta, **Then** não entrega relatório
   parcial nem transforma a falha em ausência de pendências. Consulta repetida não grava
   pedidos, auditoria de ação, tarefas ou alterações em qualquer dado de negócio.
7. **Given** relatório sem sinais ou comprovante legado de encerramento, **When** consulta,
   **Then** não confirma encerramento, não inicia carência, não interrompe automações nem
   cancela reserva/assinatura ou apaga dados; relatório é observação temporária, não passe
   para uma confirmação futura. Contratos e fluxos existentes permanecem preservados.

### User Story 12 — Confirmar encerramento e desistir durante a carência (Priority: P1)

Como proprietário, quero confirmar o encerramento depois de tratar reservas e pendências,
interromper a operação da empresa e ter30dias para exportar ou desistir, preservando
compromissos e efeitos externos já existentes e sem confundir essa ação com descarte.

**Why this priority**: executa a etapa reversível aprovada emDATA_POLICY§3, sem inventar
prazos de retenção específica ou considerar um relatório preparatório como autorização.
**Independent Test**: proprietário sem pendências revalida identidade, confirma e recebe
comprovante com carência30dias; acesso operacional e novas automações são negados. Pode
exportar ou desistir dentro da carência; depois da desistência, trabalho antigo não renasce.

**Acceptance Scenarios**:

1. **Given** proprietário atual de empresa ativa/habilitada, **When** confirma com nova
   verificação da identidade, referência da intenção e declaração explícita de revisão
   humana, **Then** verifica pendências atuais, registra autoria e carência30dias e coloca
   a empresa em encerramento, sem executar pedido legado ou relatório preparatório.
2. **Given** solicitação aberta,reserva pendente ou reserva confirmada com compromisso
   futuro/em curso ou sem término determinável, **When** tenta confirmar, **Then** nega
   até tratamento humano pelos fluxos existentes. Reserva confirmada inteiramente passada
   pode permanecer como histórico, sem inventar estado concluído ou apagar a reserva.
3. **Given** envio aguardando execução/em execução/aceito ainda não entregue/incerto,
   simulação ativa,turno ativo/incerto ou trabalho de integração em processamento,
   **When** confirma, **Then** nega sem novo comprovante ou efeito até resolver pendência.
4. **Given** mesma referência confirmada, **When** repete a intenção, **Then** devolve
   mesmo comprovante/autoria/prazo sem renovar carência ou duplicar auditoria; referência
   de outro autor ou outra intenção enquanto há encerramento ativo conflita.
5. **Given** empresa em encerramento, **When** membro,operador ou trabalho tenta operação
   normal/nova automação, **Then** nega. Proprietário preserva somente as vias específicas
   de consulta do comprovante,exportação e desistência, com autoridade atual.
6. **Given** carência ativa, **When** proprietário exporta com confirmação própria,
   **Then** preserva as regras anteriores de exportação, validade e exceções documentadas;
   impedimento de segurança/legal continua negando acesso. Não dar acesso de funcionário.
7. **Given** carência ativa, **When** proprietário atual confirma desistência com nova
   verificação de identidade, **Then** registra o fato uma vez e restaura o acesso ativo
   sem cancelar assinatura/reserva ou apagar histórico. Repetição conserva o mesmo fato.
8. **Given** desistência confirmada e trabalhos/mensagens anteriores à restauração,
   **When** chegam atrasados ou são repetidos, **Then** não produzem novo atendimento,
   resposta,solicitação comercial ou chamada automática; somente novas intenções recebidas
   depois da restauração podem iniciar atendimento. Resultados já aceitos são preservados.
9. **Given** fim exato dos30dias, **When** tenta desistir ou obter acesso pela exceção de
   carência, **Then** nega;comprovante indica espera da execução operacional posterior,
   sem declarar eliminação concluída. Repetir desistência já registrada não reabre empresa.
10. **Given** alteração concorrente de identidade,propriedade,acesso ou pendência,
    **When** confirmação aguarda, **Then** usa autoridade e fatos atuais antes de confirmar;
    papéis insuficientes,credencial inválida e dados de outra empresa não geram sucesso.
11. **Given** falha na confirmação da persistência ou auditoria, **When** confirma/desiste,
    **Then** não entrega sucesso nem deixa estado parcial, prazo novo ou auditoria solta.
    Eventos registram somente identificação/autoria/prazos,sem senha ou conteúdo de negócio.
12. **Given** encerramento/desistência concluídos neste recorte, **When** observa dados e
    operações antigas, **Then** preserva compromissos,recibos,deduplicação e identidade
    global;nenhum descarte,conta externa,cancelamento comercial ou liberação018/G1 ocorre.

### User Story 13 — Consultar prazos dos registros de execução de IA (Priority: P1)

Como proprietário, quero consultar quais grupos de registros de IA atingiram o prazo
operacional de 30 dias e se existem execuções antigas ainda não resolvidas, para acompanhar
a preparação da retenção sem confundir idade com conclusão ou autorização para apagar.

**Why this priority**: a política aprovada exige retenção de textos/snapshots por30dias e
preservação de provas mínimas de operações em trânsito. A consulta torna os marcos e as
pendências observáveis antes da execução do descarte, sem nova política jurídica.
**Independent Test**: proprietário consulta somente indicadores da própria empresa;
entradas/resultados com instantes diferentes cruzam o prazo separadamente, execuções
antigas em voo continuam indicadas, e todas as tabelas permanecem intactas.

**Acceptance Scenarios**:

1. **Given** proprietário atual ativo/verificado de empresa ativa/habilitada, **When**
   consulta os prazos de IA, **Then** recebe empresa, instante de avaliação, prazo de30dias
   e seis indicadores de registros: entradas/resultados antigos e pendências antigas,
   separadamente para simulações e atendimentos automáticos.
2. **Given** entrada registrada há30dias e resultado registrado depois, **When** consulta,
   **Then** somente o indicador da entrada atinge o prazo; resultado só o atinge no próprio
   marco. O instante exato de30dias pertence ao grupo antigo, sem arredondamento de data.
3. **Given** simulação ainda em execução ou atendimento preparado/em geração/incerto
   registrado há30dias, **When** consulta, **Then** informa pendência antiga sem inferir
   término pelo timeout, lease ou calendário. Grupos de idade e pendência são independentes.
4. **Given** várias pousadas da empresa e registros de outra empresa, **When** consulta,
   **Then** abrange todas as próprias, inclusive histórico, e a outra empresa não interfere.
5. **Given** gestor,atendente,financeiro,suporte ou proprietário sem elegibilidade atual,
   **When** tenta consultar, **Then** nega sem informar indicadores nem existência de dados.
   Empresa em encerramento conserva somente as vias específicas já aprovadas na US12.
6. **Given** mudança concorrente de identidade,propriedade ou acesso durante espera,
   **When** consulta é liberada, **Then** confere autoridade atual e nega se revogada;
   alteração após leitura também impede liberar o resultado.
7. **Given** falha de leitura dos registros, **When** consulta, **Then** não entrega conjunto
   parcial nem converte falha em ausência. Respostas e erros são privados e não contêm textos.
8. **Given** consulta ou repetição, **When** observa o armazenamento e efeitos, **Then**
   nenhum texto,recibo,resultado,arquivo,estado ou fila foi alterado; não há nova concessão,
   exclusão,certificação de conformidade ou execução de modelo/fornecedor.

### User Story 14 — Remover conteúdo vencido das simulações com segurança (Priority: P1)

Como responsável pela operação, quero que entradas e resultados vencidos das simulações
sejam removidos automaticamente, preservando recibos mínimos, pendências e impedimentos
individuais, para cumprir o prazo aprovado sem repetir chamadas ou restaurar conteúdo.

**Why this priority**: executa o primeiro descarte de conteúdo de IA aprovado em BASE147,
limitado às simulações concluídas, com recuperação e exceções explícitas antes de apagar.
**Independent Test**: simulação terminal cruza os marcos de30dias, perde entrada/resultado
separadamente e conserva recibo;repetir chave não chama modelo,impedimento impede remoção,
e falha de confirmação mantém conteúdo/estado/auditoria anteriores.

**Acceptance Scenarios**:

1. **Given** simulação terminal sem impedimento, **When** entrada atinge30dias, **Then**
   remove pergunta,histórico e prova derivada do conteúdo,conservando somente identificação,
   escopo,chave,autoria,estado original e instantes necessários ao recibo mínimo.
2. **Given** resultado registrado depois da entrada, **When** somente entrada venceu,
   **Then** resultado conserva seu prazo próprio;quando ele atingir30dias,remove resposta,
   cópias das fontes e detalhes capturados do resultado. O limite exato pertence ao vencido.
3. **Given** simulação ainda em aberto,mesmo com timeout ou idade vencidos, **When** limpeza
   procura conteúdo, **Then** não a transforma em concluída nem remove prova da operação em voo.
4. **Given** impedimento individual com motivo,responsável identificado e data de revisão,
   **When** prazo vence, **Then** conserva conteúdo operacional enquanto houver impedimento
   ativo,inclusive com revisão atrasada. Não criar impedimento geral a partir de exportação.
5. **Given** operação administrativa confiável, **When** registra/libera impedimento,
   **Then** valida empresa,simulação,responsável e fatos atuais,audita e repete a mesma
   intenção sem duplicar;liberação é irreversível e nova proteção tem nova referência.
6. **Given** trabalho vencido persistido, **When** processo reinicia,ocorre falha ou dois
   processadores disputam, **Then** retoma em lotes limitados,sem duplicar remoção/auditoria
   nem declarar sucesso antes da confirmação. Impedimento concorrente usa o estado atual.
7. **Given** remoção e auditoria na mesma operação, **When** há falha de persistência ou
   confirmação, **Then** não deixa entrada/resultado/fontes parcialmente removidos,recibo
   falso ou auditoria solta. Nova tentativa pode concluir a mesma etapa.
8. **Given** conteúdo removido e objeto/resultado antigo entregue atrasado, **When** tenta
   persistir ou finalizar novamente, **Then** não restaura conteúdo,fonte ou prazo e não
   repete modelo/uso. Fatos mínimos e autoria original permanecem protegidos.
9. **Given** resultado vencido,ainda que preservado por impedimento ou limpeza pendente,
   **When** usuário autorizado consulta, **Then** não recebe resposta ou cópias das fontes;
   estado exibido distingue vencimento e remoção do resultado original da simulação.
10. **Given** mesma chave de entrada já vencida/removida, **When** repete a requisição,
    **Then** conflita sem nova execução. Nova intenção com nova chave segue autorização
    normal;papéis e empresa em encerramento não ganham exceção de atendimento.
11. **Given** várias empresas e estados de acesso, **When** limpeza técnica é executada,
    **Then** limita cada alteração à simulação selecionada,independente de suspensão/piloto;
    preserva métricas de uso já registradas,identidade global e demais negócios.
12. **Given** recorte concluído, **When** verifica seus efeitos, **Then** apenas conteúdo
    operacional de simulações elegíveis foi removido. Atendimentos automáticos,mensagens,
    conhecimento publicado,arquivos,fornecedores externos,backups e retenções específicas
    não são declarados eliminados;exportação mantém suas exclusões anteriores.

### User Story 15 — Remover cópias internas antigas do atendimento automático (Priority: P1)

Como responsável pela operação,quero que cópias internas antigas do atendimento sejam
removidas no prazo aprovado,sem perder o comprovante do que ocorreu,alterar mensagens ou
reservas,ou permitir que uma repetição execute novamente uma ação antiga.

**Why this priority**: aplica os30dias de textos/snapshots deIA ao atendimento integrado,
cujo recibo também protege efeitos externos e precisa sobreviver à remoção do conteúdo.
**Independent Test**: atendimento concluído com efeitos resolvidos perde suas cópias
internas por marcos de30dias;recibo e referências de efeitos permanecem;repetição não
chama modelo/canal nem cria solicitação. Atendimento aberto,incerto,impedido ou com efeito
em trânsito conserva armazenamento protegido,mas não divulga resultado já vencido.

**Acceptance Scenarios**:

1. **Given** atendimento concluído sem impedimento ou efeito técnico pendente, **When**
   vence o prazo da entrada, **Then** remove pergunta,histórico e cópias internas de
   contexto,política e proposta coletada,preservando identificação e comprovantes mínimos.
2. **Given** resultado registrado depois da entrada, **When** cada fato atinge30dias,
   **Then** entrada e resultado têm marcos próprios;no prazo do resultado remove resposta,
   decisão bruta,identidade/consumo capturados do modelo e todas as cópias de fontes.
3. **Given** atendimento aberto,em geração ou incerto,inclusive com término registrado,
   **When** fica antigo, **Then** não o concilia nem remove por idade ou timeout.
4. **Given** efeito vinculado aguardando envio,retry,confirmação ou conciliação, **When**
   avalia remoção, **Then** conserva conteúdo necessário à operação e mostra bloqueio;
   ausência ou divergência de comprovação não é tratada como efeito resolvido.
5. **Given** reserva/solicitação de negócio ainda aberta,mas efeito de criação comprovado,
   **When** avalia remoção, **Then** distingue pendência comercial de execução técnica em
   trânsito;preserva integralmente o registro original de negócio e seu vínculo.
6. **Given** impedimento individual registrado por operação confiável, **When** vence a
   revisão ou desabilita o responsável, **Then** continua protegendo até liberação explícita;
   múltiplos impedimentos e repetição preservam fatos,sem ampliar acesso humano aos dados.
7. **Given** queda,falha de confirmação ou dois processamentos concorrentes, **When**
   retoma, **Then** conteúdo,fontes,marcadores e auditoria confirmam juntos;falha conserva
   o estado anterior e nenhuma etapa ou contagem confirmada é duplicada.
8. **Given** leitura autorizada ou finalização concorrente, **When** espera a remoção,
   **Then** observa o recibo atual ou falha seguramente,sem conteúdo antigo ou restauração.
9. **Given** resultado vencido,mesmo impedido ou com processo parado, **When** consulta,
   **Then** informa vencimento/remoção e estado original,sem resposta,fonte ou reconstrução
   usando mensagens originais;referências e situação dos efeitos continuam metadados.
10. **Given** evento repetido,geração capturada ou despacho antigo após remoção, **When**
    tenta retomar, **Then** não cria nova chamada ao modelo,envio,solicitação,uso ou snapshot;
    comprovação e atualizações legítimas de efeitos existentes permanecem preservadas.
11. **Given** duas empresas e várias pousadas, **When** executa remoção ou administra
    impedimento, **Then** escopo é isolado e saída/auditoria/logs contêm somente metadados;
    exportação/suporte não ganham uma nova via de conteúdo interno.
12. **Given** remoção concluída ou tentativa de reduzir versão/restaurar conteúdo antigo,
    **When** verifica recibos e demais dados, **Then** impede ressurreição e preserva uso,
    mensagens,anexos,reservas,documentos,configuração e identidade;sem certificar backups.

### User Story 16 — Observar prazos do conhecimento retirado (Priority: P1)

Como proprietário, quero saber se há documentos retirados antigos e pendências de limpeza,
para preparar o ciclo de dados sem confundir retirada de uso com eliminação de conteúdo.

**Why this priority**: aplica a política aprovada de conhecimento retirado antes de desenhar
remoção física de suas cópias, sem inventar prazos nem abrir acesso ao conteúdo.
**Independent Test**: a empresa com documento arquivado ou excluído logicamente recebe
seis sinais de idade, prova temporal, limpeza vetorial e origem conservada; outra empresa
não afeta a resposta e nenhuma consulta lê ou altera conteúdo.

**Acceptance Scenarios**:

1. **Given** proprietário atual ativo e verificado de empresa ativa/habilitada, **When**
   consulta a preparação, **Then** recebe só empresa, instante do servidor, prazo30dias e
   seis indicadores, sem IDs de documentos, texto, nomes, hashes ou referências privadas.
2. **Given** documento inteiro retirado com prova durável e inequívoca do instante, **When**
   completa30dias, **Then** o indicador de prazo inclui o limite exato; alterações posteriores
   de processamento não mudam o início da contagem.
3. **Given** retirada sem prova temporal confiável ou com provas divergentes, **When**
   consulta, **Then** mostra tempo desconhecido e não inventa início por última atualização.
4. **Given** limpeza enfileirada, em processamento, falha ou sem confirmação, **When**
   consulta, **Then** mostra pendência/falha sem concluir que o armazenamento externo sumiu.
5. **Given** origem manual, referência de arquivo ou chunks ainda registrados, **When**
   consulta, **Then** mostra sua existência sem carregar corpo, arquivo ou vetor.
6. **Given** várias empresas/pousadas, documentos ativos ou versões antigas de documento
   ainda ativo, **When** consulta, **Then** considera só documentos inteiros retirados da
   própria empresa; não amplia o relatório a categorias não implementadas.
7. **Given** alteração concorrente de autoridade ou retirada, **When** a leitura espera,
   **Then** usa dados atuais e revalida identidade antes da resposta ou falha sem parcial.
8. **Given** consulta repetida, erro ou dados vazios, **When** processa, **Then** não cria
   cópia, auditoria, fila, limpeza ou chamada externa; dados originais e US1–15 permanecem.

### User Story 17 — Remover conteúdo operacional de conhecimento manual retirado (Priority: P1)

Como responsável pela operação, quero que documentos inteiramente manuais e retirados
percam seu conteúdo operacional no prazo aprovado, preservando comprovantes mínimos e
as proteções necessárias para impedir repetição ou restauração de trabalho antigo.

**Why this priority**: executa uma parte útil da retenção de conhecimento, depois de
observar seus prazos emUS16, sem apagar arquivos compartilhados nem contornar proteções.
**Independent Test**: um documento manual retirado e sem dependências protegidas é
removido atomicamente após30dias; permanecem somente recibos semconteúdo e chaves mínimas.
Repetição não recria documento, fontes ou consumo. Prova insuficiente bloqueia a operação.

**Acceptance Scenarios**:

1. **Given** documento inteiro manual retirado e prova inequívoca do instante, **When**
   completa30dias sem impedimento ou dependência pendente, **Then** elimina texto, título,
   metadados livres, chunks e dados técnicos exclusivos previstos no recorte, com recibo mínimo.
2. **Given** fronteira de30dias, **When** avalia antes, no limite ou depois, **Then** usa o
   instante original da retirada; última atualização e repetição não renovam nem antecipam prazo.
3. **Given** origem por arquivo, documento ativo ou prova temporal ausente/ambígua, **When**
   avalia, **Then** conserva os dados e informa a razão, sem presumir que todos os candidatos são removíveis.
4. **Given** capturas deIA emtrânsito ou fontes ainda conservadas pelo dono, **When** avalia,
   **Then** bloqueia remoção e preserva fontes/impedimentos, sem limpar outra categoria para forçar elegibilidade.
5. **Given** escrita/limpeza não comprovada ou histórico incerto, **When** avalia, **Then**
   não trata timeout, cancelamento ou ausência de prova como término suficiente para apagar.
6. **Given** referência de campanha, reindexação ou operação compartilhada não suportada,
   **When** avalia, **Then** conserva os dados e a operação compartilhada, sem remoção em cascata.
7. **Given** impedimento individual confiável, **When** vence a revisão ou desabilita o
   responsável, **Then** continua protegendo até liberação explícita; repetição preserva fatos.
8. **Given** falha de escrita/confirmação ou disputa entre processos, **When** tenta remover,
   **Then** conteúdo, recibos, chaves e auditoria confirmam juntos ou permanecem como antes.
9. **Given** remoção confirmada, **When** repete registro/versão ou retoma evento antigo,
   **Then** não reconstitui fonte, arquivo, fila, vetores ou consumo, nem reutiliza suas chaves.
10. **Given** duas empresas/pousadas e leitores concorrentes, **When** administra proteção
    ou remove, **Then** revalida escopo e estado atual sem divulgar conteúdo antigo ou afetar outra empresa.
11. **Given** consulta de prazos, suporte ou exportação depois da remoção, **When** lê,
    **Then** conserva contratos e evidências mínimas, sem reconstruir conteúdo por cópias originais.
12. **Given** resultado administrativo ou falha, **When** informa situação, **Then** mostra
    somente metadados e contagens confirmadas, sem declarar eliminação de backup/fornecedor ou conclusão integral017.

### User Story 18 — Observar a preparação da retenção de conversas (Priority: P1)

Como proprietário, quero conhecer sinais atuais de idade, armazenamento e pendências das
conversas para preparar a política de180dias, sem confundir atividade antiga com autorização
para apagar dados ou com conclusão comprovada de uma reserva.

**Why this priority**: aplica a observação da política já aprovada antes de construir o
retentor de conversas e seus vínculos, preservando contatos, notas, anexos e reservas.
**Independent Test**: proprietário atual recebe somente nove sinais da própria empresa,
instante de avaliação e prazo180dias. Notas e mudanças de controle registradas participam
da atividade observada; caches não substituem fatos. Associação de reserva sem prova de
conclusão aparece como desconhecida. A consulta não altera nem remove dados.

**Acceptance Scenarios**:

1. **Given** proprietário atual, conta ativa/verificada e empresa operacional, **When**
   consulta, **Then** recebe empresa, instante do servidor, prazo180dias e nove indicadores
   agregados, sem conteúdo ou identificadores privados, com resposta privada não armazenável.
2. **Given** mensagens, notas internas e marcos de controle registrados, **When** o último
   marco consistente alcança180dias, **Then** sinaliza idade da atividade no limite inclusivo;
   atualização genérica ou cache não renova o prazo, e atividade recente registrada prevalece.
3. **Given** fatos ausentes, futuros ou sem comprovação do estado corrente, **When** avalia,
   **Then** sinaliza tempo desconhecido e não inventa idade vencida para essa conversa.
4. **Given** vínculo direto ou indireto de solicitação/reserva com conversa, **When** consulta,
   **Then** observa o contexto pelo dono e mantém conclusão desconhecida enquanto faltar prova;
   cancelamento e término previsto não constituem conclusão operacional.
5. **Given** mensagens pendentes, incertas ou aceitas ainda sem resultado final, **When** lê,
   **Then** apresenta os sinais separadamente sem concluir ausência de efeitos ou elegibilidade.
6. **Given** duas empresas ou atores sem autoridade atual, **When** consultam, **Then** não
   cruzam dados e não entregam relatório a gestor, suporte ou operador global sem propriedade.
7. **Given** espera concorrente, mudança de autoridade ou falha de um dono, **When** conclui,
   **Then** usa autoridade atual e não libera resposta parcial nem valores de estado anterior.
8. **Given** consulta concluída ou recusada, **When** compara o estado operacional, **Then**
   não há escrita, auditoria nova, fila, leitura de arquivo ou efeito externo;US1–17 são preservadas.

### User Story 19 — Eliminar auditoria de suporte vencida com proteção individual (Priority: P1)

Como responsável operacional, quero aplicar os12meses aprovados à auditoria de suporte
identificada com segurança, com impedimentos e comprovantes mínimos, preservando os
consentimentos e o histórico de outras operações.

**Why this priority**: executa uma categoria com prazo já aprovado sem esperar definições
fiscais ou inferir conclusão de reservas, reduzindo os dados de auditoria conservados.
**Independent Test**: um registro canônico de suporte de12meses oumais é removido uma única
vez, com recibo sem conteúdo;registro recente,incoerente,alheio ou protegido permanece.
Falha reverte a operação e reinício permite continuar sem restaurar o registro antigo.

**Acceptance Scenarios**:

1. **Given** auditoria canônica de suporte associada à própria concessão já terminada,
   **When** alcança12meses de calendário desde o fato, **Then** elimina somente esse evento
   e mantém comprovante mínimo sem autor,concessão,recurso,detalhes ou hash do conteúdo.
2. **Given** limite de aniversário anual,inclusive29de fevereiro, **When** avalia o prazo,
   **Then** só elimina no limite inclusivo,com ajuste ao último dia válido;datas futuras,
   concessão ausente,tempo ou classificação incoerente conservam o evento.
3. **Given** auditoria de reserva,outbox,operador global ou categoria desconhecida,
   **When** processa o lote de suporte, **Then** preserva esses eventos e todos os dados
   operacionais,identidades,concessões,arquivos e cópias de exportação.
4. **Given** impedimento individual com motivo,responsável,escopo e revisão,
   **When** revisão vence ou responsável é desabilitado, **Then** mantém proteção até
   liberação explícita;impedimentos sobrepostos,replay e empresa são respeitados.
5. **Given** falha antes ou durante confirmação da remoção, **When** retoma o processo,
   **Then** evento e comprovante não divergem,não conta remoção não confirmada e continua
   com os demais itens;duas execuções concorrentes removem o mesmo evento no máximo uma vez.
6. **Given** evento já removido, **When** tenta reintroduzi-lo com a identidade antiga,
   **Then** nega restauração,mesmo por outra empresa/categoria ou transação antiga,sem
   repetir efeito de suporte ou eliminar os consentimentos usados na idempotência.
7. **Given** administração local confiável, **When** executa,status,protege,libera ou
   consulta comprovantes, **Then** usa lotes limitados,interrupção segura e respostas sem
   payload de auditoria,sem permissões HTTP novas ou chamada a fornecedores.
8. **Given** US1–18integradas, **When** conclui este recorte, **Then** conserva seus contratos
   e não afirma eliminação de backup/fornecedor,prazo fiscal ou conclusão integral017/018G1.

### User Story 20 — Reter a auditoria dos impedimentos já liberados (Priority: P1)

Como responsável operacional,quero aplicar o prazo de auditoria também aos fatos de
criação/liberação dos impedimentos de suporte,depois de liberada a proteção,sem apagar
os próprios impedimentos ou seus comprovantes operacionais.

**Why this priority**: completa dois produtores conhecidos da auditoria de suporte com a
política jáaprovada,sem manter uma cópia auditável nova para cada descarte de auditoria.
**Independent Test**: auditoria de impedimento liberado,canônica e com12meses desde seu
próprio fato é removida pelo executor existente;parentativo ouholdpróprio conserva audit.
Impedimentos e comprovantes duráveis permanecem mesmo quando a fonte inicial já foi apagada.

**Acceptance Scenarios**:

1. **Given** criação/liberação de impedimento próprio com prova canônica, **When** o fato
   atinge12meses de calendário e parentestá liberado, **Then** elimina só esseAuditEvent
   com recibo mínimo,sem apagar parent,recibo da fonte original ou demais auditorias.
2. **Given** parentativo ou revisão atrasada, **When** seu audit envelhece, **Then** preserva
   o audit até liberação explícita;release posterior não reinicia o prazo do fato original.
3. **Given** holdpróprio sobre auditadministrativo criado antes de liberar o parent,
   **When** parenté liberado, **Then** reciboprévio permanece válido eholdpróprio segue
   bloqueando;remoção exige também sua liberação explícita.
4. **Given** fonte original removida, **When** avalia audit de seu impedimento,
   **Then** usa metadados duráveis sem reconstruir fonte ou apagar a cadeia de proteções.
5. **Given** vínculo/ator/shape/tempo divergente,ouautor referência ao próprioevento,
   **When** processa, **Then** conserva o evento sem cruzar empresas ou inventar finalização.
6. **Given** concorrência com release/hold,falha noCOMMIT ou reinício, **When** retoma,
   **Then** só conta remoção confirmada eidentidade removida não volta porRC/RR/categoria.
7. **Given** executor eCLIUS19 existentes, **When** processa lote misto de categorias,
   **Then** preserva os oito produtores anteriores,deduplicação/grants/negócio/outbox/global,
   sempermissão/provedor novo ou declaração de conclusão017/018G1.

### User Story 21 — Reter auditoria da limpeza confirmada de exportações (Priority: P1)

Como responsável operacional, quero aplicar o prazo de auditoria aos fatos de limpeza
já confirmada das cópias ZIP, preservando os comprovantes que impedem repetição de efeitos.

**Why this priority**: aplica os12meses já aprovados a dois produtores conhecidos, sem
alterar os prazos das cópias ou confundir ausência física com confirmação de limpeza.
**Independent Test**: auditoria canônica de limpeza de Artifact PURGED é removida após
12meses do própriofato e sem impedimento; PURGING permanece, mesmo se arquivo ausente.
Artifact,Job,tokens,outbox e impedimentos continuam preservados.

**Acceptance Scenarios**:

1. **Given** início/fim de limpeza canônicos da própriaempresa e Artifact PURGED,
   **When** o fato atinge12meses de calendário, **Then** remove só a auditoria elegível,
   atomicamente com recibo mínimo, sem novo acesso ao arquivo ou repetição da limpeza.
2. **Given** Artifact PURGING por falha externa, perda de claim ou rollback após I/O,
   **When** o audit envelhece, **Then** conserva o audit até confirmação durável PURGED;
   arquivo ausente e confirmação do outbox não substituem essa prova.
3. **Given** recibo/hold registrado durante PURGING, **When** limpeza é confirmada,
   **Then** a proteção anterior continua válida; confirmação tardia não reinicia o prazo
   do audit, e revisão vencida conserva impedimento até liberação explícita.
4. **Given** tentativa antiga já eliminada e Job em tentativa posterior ou watchdog pendente,
   **When** avalia, **Then** usa o Artifact original confirmado, sem exigir que seja o atual
   ou que o Job inteiro esteja expirado; recibos, tokens e todas as filas permanecem.
5. **Given** ação, ator, JSON, empresa, JobID ou tempo incoerente,
   **When** processa, **Then** conserva o evento e não toma emprestada conclusão de Grant,
   Hold ou Artifact de outra categoria/empresa com UUID coincidente.
6. **Given** disputa com confirmação/proteção ou falha no COMMIT,
   **When** retoma, **Then** preserva dados em trânsito, conta apenas remoção confirmada
   e nega reinserção da identidade antiga inclusive em transações iniciadas antes da remoção ou em outras categorias.
7. **Given** executor e dez pares anteriores, **When** processa lote misto,
   **Then** mantém contratos US1–20 e CLI, preserva negócio/arquivos/recibos e não declara
   limpeza de backups/fornecedor ou conclusão integral017/018G1.

### User Story 22 — Proteger a leitura real de originais durante a exportação (Priority: P1)

Como responsável operacional, quero que a confirmação de selagem de uma cópia impeça
novas leituras de originais daquela tentativa, sem confundir cancelamento com fim do I/O.

**Why this priority**: estabelece a barreira necessária antes de admitir leases e futuro
retentor de arquivos originais, usando a selagem e a exclusão mútua já existentes.
**Independent Test**: selagem anterior impede qualquer leitura; construção anterior mantém
proteção até as leituras e a gravação reais terminarem. Cancelar a chamada não libera
antecipadamente a proteção nem permite que um ZIP reapareça após a selagem.

**Acceptance Scenarios**:

1. **Given** cópia selada ou já construída, **When** uma construção antiga tenta iniciar
   a leitura de originais, **Then** recusa antes de ler qualquer original e preserva o estado.
2. **Given** construção admitida antes da limpeza, **When** lê originais e constrói o ZIP,
   **Then** a limpeza aguarda o fim efetivo e depois sela/elimina a cópia, sem recriação tardia.
3. **Given** cancelamento, timeout ou encerramento durante leitura/gravação,
   **When** ainda há I/O real em execução, **Then** conserva a proteção até seu término,
   não admite originais adicionais e não devolve recibo de sucesso à chamada cancelada.
4. **Given** cancelamento enquanto aguarda admissão ou antes de receber seus recursos,
   **When** termina, **Then** não deixa proteção ou descritores órfãos e não lê originais.
5. **Given** disputa entre tarefas/processos ou muitas limpezas aguardando a mesma cópia,
   **When** a construção precisa concluir sua leitura, **Then** mantém progresso e exclusão
   mútua sem bloquear a execução das demais operações.
6. **Given** original ausente/corrompido ou erro de gravação,
   **When** a operação falha, **Then** libera recursos só após o fim efetivo, não publica
   ZIP parcial e permite que a limpeza posterior conclua a selagem.
7. **Given** US1–21 integradas, **When** usa exportação, download e limpeza existentes,
   **Then** preserva conteúdo/formato, limites, isolamento, autorizações e prazos vigentes;
   nenhum original é apagado ou lease/prazo novo criado neste recorte.

### User Story 23 — Preservar uso durável de originais por exportação (Priority: P1)

Como responsável operacional, quero que arquivos necessários a uma exportação admitida
permaneçam protegidos até a confirmação de limpeza da sua cópia, inclusive após falhas
ou reinícios, para preparar um descarte futuro sem interromper leitores em andamento.

**Why this priority**: a proteção local US22 precisa de uma referência durável entre
arquivos e cópias antes de autorizar qualquer retentor de arquivos originais.
**Independent Test**: após capturar dados, revalidar autoridade e descritores atuais antes
de ler;proteções confirmadas sobrevivem a falha/reinício e só deixam de valer quando a
limpeza daquela cópia é confirmada, sem afetar outra cópia ou empresa.

**Acceptance Scenarios**:

1. **Given** captura concluída e autoridade vigente, **When** admite os originais disponíveis,
   **Then** confirma proteção durável de todos antes de iniciar qualquer leitura real;
   originais indisponíveis não são lidos nem recebem falsa proteção de disponibilidade.
2. **Given** autoridade, tentativa ou descritor alterado após captura ou durante espera,
   **When** tenta admitir, **Then** recusa sem proteção parcial nem leitura, considerando
   estado atual em vez de evidência anterior à espera.
3. **Given** uma ou várias cópias protegem um arquivo, **When** processo falha, reinicia,
   perde posse, excede prazo ou conclui a construção, **Then** conserva as proteções
   até confirmação da limpeza de cada cópia;nenhum estado terminal do pedido as expira.
4. **Given** limpeza em trânsito ou falha antes da confirmação, **When** consulta proteção,
   **Then** ela permanece;confirmação bem-sucedida remove apenas as referências daquela
   cópia na mesma operação, e repetição não recria proteção nem repete leituras.
5. **Given** arquivo protegido, **When** tenta removê-lo ou alterar seus descritores de
   leitura, **Then** recusa;operações concorrentes de admissão e alteração consideram
   a ordem efetivamente confirmada e preservam outras empresas/arquivos não protegidos.
6. **Given** dados ou vínculos incoerentes e falhas de confirmação, **When** grava/libera
   proteção, **Then** não deixa proteção parcial, liberação antecipada, restauração indevida
   ou contagem falsa de êxito, inclusive por manutenção do armazenamento.
7. **Given** contratos US1–22 integrados, **When** exporta/baixa/limpa cópias existentes,
   **Then** preserva conteúdo, autorizações, prazos e recuperação, sem descarte de originais
   ou certificação de outros leitores, migração retroativa, backup/fornecedor ou017/018G1.

### User Story 24 — Reconhecer cancelamento somente após terminar a leitura comum (Priority: P1)

Como responsável operacional, quero que uma leitura comum de arquivo cancelada só seja
considerada encerrada após terminar seu trabalho físico, para preparar a coordenação
futura dos leitores sem entregar conteúdo ou iniciar etapas posteriores após cancelamento.

**Why this priority**: os leitores fora da exportação precisam da mesma evidência de
conclusão real antes de qualquer protocolo futuro de descarte de arquivos.
**Independent Test**: bloquear leitura real,cancelar ou exceder prazo e observar chamada
pendente até liberar a operação física;ao terminar,não entrega conteúdo à chamada cancelada.

**Acceptance Scenarios**:

1. **Given** leitura física em andamento, **When** cancela,inclusive repetidamente,ou
   excede o prazo, **Then** aguarda término real e propaga cancelamento/prazo sem sucesso falso.
2. **Given** consumidor autorizado aguarda o arquivo, **When** cancela durante a leitura,
   **Then** não retorna conteúdo nem prossegue após esse cancelamento;leituras normais,
   erros e proteções de arquivos existentes mantêm seus contratos.
3. **Given** US1–23 integradas, **When** aplica essa garantia à leitura comum, **Then**
   preserva originais e comportamento público,sem nova admissão,exclusão,prazo,descarte
   ou prova de ausência de outros leitores/versões antigas.

### User Story 25 — Coordenar I/O e revogar acesso local de uma origem (Priority: P1)

Como responsável operacional, quero coordenar leitores e escritores da mesma origem local
 e poder fechar novas admissões antes de confirmar o término das anteriores,sem apagar
originais ou mudar a recuperação de gravações órfãs.

**Why this priority**: fornece a barreira física necessária aos próximos protocolos de
ciclo de arquivos,sem criar uma política de descarte ou proteger somente um consumidor.
**Independent Test**: leituras simultâneas coexistem;escrita/remoção aguardam;revogação fecha
novos leitores/escritores enquanto espera os admitidos e confirma somente após término real.

**Acceptance Scenarios**:

1. **Given** duas leituras da mesma origem e operação em origem diferente, **When**
   escritura ou exclusão comum disputa a primeira, **Then** leituras coexistem,mutação
   aguarda e a outra origem continua progredindo.
2. **Given** gravação admitida primeiro, **When** leitura/exclusão disputa, **Then** só
   observa a origem após término real da gravação,sem substituir objeto jáexistente.
3. **Given** revogação explícita, **When** leitores/escritores antigos ainda operam,
   **Then** fecha novas admissões e aguarda os antigos;confirmar não apaga os bytes e
   repetir a operação conserva a revogação sem presumir drenagem anterior concluída.
4. **Given** cancelamento/timeout/encerramento durante admissão ou I/O, **When** termina,
   **Then** não deixa proteção/descritores órfãos nem declara conclusão física prematura;
   revogação jápersistida continua conservadora e recuperável.
5. **Given** exclusão comum usada por compensação ou retry, **When** remove um objeto
   não revogado, **Then** mantém possível a recriação legítima da mesma chave,sem tornar
   essa exclusão uma revogação permanente.
6. **Given** temporário novo com origem comprovada e coletor concorrente, **When**
   publica/coleta/revoga, **Then** suas operações participam da coordenação da origem;
   temporários legados sem vínculo mantêm compatibilidade e limite explicitamente registrado.
7. **Given** consumidores/formatos/privacidade vigentes, **When** usa o armazenamento
   atualizado, **Then** preserva contratos públicos e originais;nenhuma rota/worker de
   revogação ou descarte é montada,nem presume controle de conteúdo jácopiado ou versões antigas.

### User Story 26 — Preservar arquivos retomados durante a limpeza de órfãos (Priority: P1)

Como responsável operacional, quero que a limpeza de um objeto antigo sem cadastro não
apague bytes que um upload ou retry está registrando, inclusive após perda de conexão,
sem mudar o prazo técnico de órfãos ou o contrato de upload.

**Why this priority**: fecha a janela entre observar ausência de cadastro e remover o
objeto,enquanto outra operação pode retomar os mesmos bytes e confirmar o cadastro.
**Independent Test**: disputar cadastro e coleta em ambas as ordens;confirmado cadastro,
coleta antiga não apaga bytes,mesmo se perdeu conexão e o retry reusou o mesmo objeto físico.

**Acceptance Scenarios**:

1. **Given** escritor registra um objeto, **When** a coleta disputa a mesma origem,
   **Then** considera a confirmação atual;cadastro confirmado preserva bytes e rollback
   permite nova avaliação sem impedir operações de outras origens desnecessariamente.
2. **Given** coletor observou órfão e depois perdeu conexão, **When** retry registra os
   mesmos bytes antes da exclusão antiga, **Then** a observação antiga deixa de autorizar
   remoção,mesmo que identidade física e idade do objeto não tenham mudado.
3. **Given** escrita recria bytes ou perde conexão durante I/O, **When** coletor retoma,
   **Then** espera o trabalho físico e reavalia idade/identidade;objeto fresco conserva
   o prazo técnico existente e operação incompleta não produz cadastro confirmado falso.
4. **Given** upload humano aguarda coordenação, **When** autorização ou vínculo muda,
   **Then** reavalia antes de gravar,com fatos e instante atuais;sem novo acesso implícito.
5. **Given** anexo recebido é repetido ou disputado, **When** retoma registro,
   **Then** relê cadastro atual após esperar e preserva identidade determinística e
   integridade,não registra bytes indisponíveis nem duplica o cadastro.
6. **Given** candidato desapareceu ou mudou desde a observação, **When** tenta removê-lo,
   **Then** conserva objeto divergente e só conta remoção efetivamente concluída;
   capturar observação deve preceder a consulta decisiva de ausência de cadastro.
7. **Given** contexto de coordenação inválido,falha ou contratos anteriores,
   **When** executa upload/coleta, **Then** falha sem exclusão indevida ou cadastro parcial,
   preservando respostas,limites,compensação,staging e escopo de órfãos,não Filepurge.

### User Story 27 — Recusar novos vínculos a arquivos indisponíveis (Priority: P1)

Como responsável operacional, quero que um novo logo, mídia, documento ou anexo use um
arquivo atualmente disponível e compatível, inclusive quando seu estado muda durante
a gravação, sem apagar ou revalidar retroativamente os vínculos históricos.

**Why this priority**: existência e empresa do arquivo não comprovam sua disponibilidade
atual. A admissão do vínculo precisa participar da coordenação do estado do arquivo.
**Independent Test**: disputar nova associação e mudança de estado nas duas ordens;
associação posterior ao arquivo indisponível falha sem persistir vínculo parcial.

**Acceptance Scenarios**:

1. **Given** arquivo disponível e compatível da mesma empresa, **When** cria ou troca
   associação, **Then** admite o vínculo e preserva os contratos de logo/mídia/documento/anexo.
2. **Given** arquivo inexistente,de outra empresa,indisponível ou incompatível,
   **When** tenta nova associação, **Then** recusa sem persistir o vínculo ou efeitos parciais.
3. **Given** mudança concorrente do estado do arquivo, **When** uma associação espera,
   **Then** considera o estado confirmado após esperar;admissão anterior mantém proteção
   até o fim da transação,sem autorizar descarte de um arquivo járeferenciado.
4. **Given** vínculo histórico inalterado ou remoção de vínculo opcional,
   **When** atualiza outros fatos ou desvincula, **Then** preserva a operação legítima,
   sem exigir que o arquivo histórico volte a estar disponível.
5. **Given** contexto que não permite observar o estado atual depois da espera,
   **When** tenta nova associação, **Then** recusa conservadoramente;falha ou cancelamento
   não confirma vínculo parcial e referências existentes não são eliminadas.
6. **Given** contratos e retenções anteriores, **When** instala a proteção,
   **Then** preserva dados e interfaces;nenhum arquivo érevogado/apagado nem se presume
   que essa admissão substitua verificação de referências em um futuro descarte.

### User Story 28 — Preservar arquivos enquanto mantêm vínculos existentes (Priority: P1)

Como responsável operacional, quero que um arquivo ainda associado a logo, mídia,
versão de documento ou anexo preserve sua disponibilidade e os dados que identificam
seu conteúdo, para que uma mudança concorrente não invalide um vínculo já confirmado.

**Why this priority**: validar novos vínculos não protege os que já existem. A mudança
posterior do arquivo precisa observar essas referências antes de ser confirmada.
**Independent Test**: disputar mudança do arquivo e admissão do vínculo nas duas ordens;
quem espera considera o resultado confirmado da outra transação.

**Acceptance Scenarios**:

1. **Given** qualquer um dos quatro vínculos existentes, **When** tenta tornar o arquivo
   indisponível ou mudar seu descritor protegido, **Then** recusa e conserva arquivo e vínculo.
2. **Given** associação confirmada enquanto uma mudança do arquivo espera,
   **When** a mudança retoma, **Then** considera a referência atual e recusa a alteração;
   rollback da associação permite nova avaliação.
3. **Given** mudança legítima de arquivo sem referências confirmada primeiro,
   **When** uma nova associação retoma, **Then** observa a disponibilidade e finalidade
   atuais, preservando a negação de novos vínculos incompatíveis.
4. **Given** outra empresa, outro arquivo ou ausência de referências,
   **When** altera legitimamente um arquivo ou repete seus dados sem mudança,
   **Then** referências alheias não bloqueiam a operação e contratos vigentes permanecem válidos.
5. **Given** vínculo histórico já existente na instalação da proteção,
   **When** instala ou atualiza fatos sem trocar o vínculo,
   **Then** conserva os dados anteriores sem reparo, apagamento ou revalidação retroativa implícita.
6. **Given** proteção de exportação, falha, cancelamento ou manutenção concorrente,
   **When** a operação termina, **Then** preserva as proteções e a atomicidade anteriores,
   sem executar descarte, revogação física ou criar política de retenção.

### User Story 29 — Revalidar o download privado depois da leitura (Priority: P1)

Como responsável pela empresa, quero que o download privado reavalie o acesso e o
arquivo depois de esperar pela leitura, para não entregar bytes com uma permissão ou
um descritor que já mudou durante essa operação.

**Why this priority**: a autorização anterior à leitura não observa alterações
confirmadas enquanto a operação aguarda ou lê o armazenamento privado.
**Independent Test**: pausar leitura real,confirmar revogação ou mudança do arquivo,
retomar e comprovar que a resposta não entrega os bytes.

**Acceptance Scenarios**:

1. **Given** vínculo,permissão,usuário ativo/verificado ou empresa deixam de permitir
   acesso durante a leitura, **When** a leitura termina, **Then** reavalia o contexto
   confirmado e nega a entrega,com os erros públicos existentes.
2. **Given** arquivo fica indisponível ou seu descritor de leitura muda,
   **When** retoma após obter os bytes, **Then** recusa entregar o conteúdo com a
   observação anterior,sem buscar automaticamente outra origem.
3. **Given** contexto e descritor continuam válidos, **When** conclui a leitura,
   **Then** devolve conteúdo e headers existentes;mudança de papel que ainda permite
   o acesso e leitura legítima de logo continuam funcionando.
4. **Given** ambiente usa uma visão persistente anterior às mudanças,
   **When** inicia o download privado, **Then** estabelece uma visão atual antes da
   autenticação e a reavaliação observa mudanças confirmadas durante a leitura.
5. **Given** erro na revalidação,cancelamento ou falha/integridade da leitura,
   **When** a operação termina, **Then** não devolve sucesso ou conteúdo como fallback,
   e conserva a conclusão física real já estabelecida.
6. **Given** demais leitores,uploads e política vigentes, **When** integra a mudança,
   **Then** preserva contratos e escopo;nenhum File é revogado/apagado nem se promete
   reautorizar continuamente a transmissão ou remover bytes já copiados.

### User Story 30 — Reter auditoria canônica do catálogo por seu próprio prazo (Priority: P1)

Como responsável operacional,quero eliminar após doze meses a auditoria de criação,
alteração e arquivamento dos cadastros básicos e mídias do catálogo,sem apagar os
cadastros nem depender de sua situação comercial atual.

**Why this priority**: a política já define doze meses desde o fato de auditoria;
a vida do cadastro não deve prolongar a conservação desses eventos sem impedimento.
**Independent Test**: produzir eventos reais das doze combinações,atingir o aniversário,
executar o retentor existente e conservar integralmente os dados de negócio.

**Acceptance Scenarios**:

1. **Given** auditoria canônica de tipo de recurso,recurso,serviço ou mídia comercial
   em criação,alteração ou arquivamento, **When** vence seu próprio prazo de doze meses,
   **Then** remove somente o evento selecionado e registra a evidência mínima existente.
2. **Given** aniversário ainda não alcançado ou impedimento vigente,
   **When** processa, **Then** preserva o evento;revisão vencida não libera impedimento,
   e liberação explícita permite nova avaliação.
3. **Given** formatos conhecidos de alteração de recurso ou edição posterior do cadastro,
   **When** classifica a auditoria antiga, **Then** considera seus fatos históricos,
   sem exigir status,arquivo ou dimensões antigos iguais aos valores atuais.
4. **Given** empresa,autoria,objeto,formato,versão ou cronologia incoerentes ou desconhecidos,
   **When** avalia, **Then** conserva o evento sem converter entrada arbitrária em falha
   do lote ou emprestar prova de outra categoria com identificador coincidente.
5. **Given** falha de confirmação,concorrência,retry ou tentativa de reinserção,
   **When** retoma, **Then** conserva atomicidade,evidência e identidade aposentada,
   conta somente remoção confirmada e impede restauração sob outra categoria.
6. **Given** categorias anteriores e dados de catálogo,preços,políticas,reservas e arquivos,
   **When** amplia ou mantém o executor, **Then** preserva contratos e dados alheios,
   inclusive na manutenção;nenhum novo retentor,Filepurge ou prazo jurídico é criado.

### User Story 31 — Reter auditoria de preços e políticas sem alterar o negócio (Priority: P1)

Como responsável operacional, quero retirar a auditoria antiga de criação, alteração e
arquivamento de regras de preço e políticas, cumprindo os doze meses já aprovados e
preservando preços, textos de políticas e condições das reservas.

**Why this priority**: completa os produtores de auditoria do catálogo que ainda não
participam do executor, sem prolongar retenção pelo tempo de vida dos cadastros.
**Independent Test**: produzir os seis pares reais, atingir o prazo e retirar somente
seus eventos, conservando integralmente regras, políticas e reservas.

**Acceptance Scenarios**:

1. **Given** fato canônico de regra de preço ou política em criação, alteração ou
   arquivamento, **When** atinge doze meses desde a ocorrência, **Then** retira apenas
   o evento com recibo mínimo, inclusive se o cadastro continua ativo.
2. **Given** fato ainda no prazo ou com impedimento vigente, **When** processa,
   **Then** preserva; revisão vencida não libera o impedimento e liberação explícita
   permite nova avaliação, sem contar remoção antes da confirmação.
3. **Given** edição posterior de alvo, unidade, moeda, código ou status do cadastro,
   **When** avalia fato anterior conhecido, **Then** reconhece seus valores históricos
   sem exigir igualdade com o estado atual ou reconstruir todo o histórico.
4. **Given** autoria, empresa, origem, formato, alvo ou cronologia incoerentes ou
   desconhecidos, **When** classifica, **Then** preserva o fato, sem falhar o lote
   nem usar identificador coincidente de outra categoria como prova.
5. **Given** concorrência, falha de confirmação, retry ou reinserção entre categorias,
   **When** retoma, **Then** mantém atomicidade, identidade aposentada e contagem
   confirmada com as proteções já existentes.
6. **Given** auditorias anteriores, dados de negócio e manutenção,
   **When** amplia ou reverte o escopo, **Then** preserva contratos e evidências,
   sem apagar regras, políticas, reservas ou arquivos nem inventar conservação fiscal.

### User Story 32 — Descartar conteúdo de conversas elegíveis sem reconstruí-lo em retries (Priority: P1)

Como responsável operacional, quero eliminar mensagens recebidas e notas antigas de
conversas sem vínculos incompatíveis após180 dias, incluindo sua cópia no recebimento,
sem perder a capacidade de atender uma nova mensagem legítima da mesma pessoa.

**Why this priority**: a política já aprova o prazo; a consulta preparatóriaUS18 ainda
não elimina conteúdo. Um subconjunto comprovadamente livre de reservas, anexos e efeitos
em trânsito permite descarte efetivo sem escolher regras fiscais ou depender de fornecedor.
**Independent Test**: fechar uma conversa somente de textos recebidos/notas, sem vínculos
excluídos, atingir180 dias e remover mensagens e payloads locais; replays não restauram
conteúdo e uma mensagem nova reabre a mesma conversa com sequência preservada.

**Acceptance Scenarios**:

1. **Given** conversa fechada, somente textos recebidos/notas e atividade comprovada
   há pelo menos180 dias, sem vínculo excluído, **When** o executor confirma descarte,
   **Then** elimina mensagens/notas e seus payloads e hashes de conteúdo no inbox,
   conservando apenas identidades e evidência técnica mínima, sem cópia do texto.
2. **Given** atividade mais recente, fato futuro, fonte ausente ou cronologia incoerente,
   **When** avalia individualmente a conversa, **Then** preserva o conteúdo;
   cache ou sinal agregado por empresa não autorizam descarte individual.
3. **Given** qualquer reserva/solicitação/vínculo de agente, anexo, saída, handoff,
   captura de IA, notificação ou exportação/trabalho pendente relacionado, **When** seleciona,
   **Then** mantém a conversa fora deste recorte, sem presumir término de reserva.
4. **Given** impedimento com motivo, responsável, escopo e revisão,
   **When** a revisão vence, **Then** conserva a proteção até liberação explícita;
   após liberação, a elegibilidade é novamente comprovada antes de eliminar.
5. **Given** replay autenticado de evento ou chave de nota retirados, evento antigo já
   carregado em memória ou tentativa de reinserir identidade descartada,
   **When** reprocessa, **Then** não restaura conteúdo, nem repete uso/automação/efeito,
   e informa indisponibilidade quando a operação exige o conteúdo que foi eliminado.
6. **Given** conteúdo antigo retirado e uma nova mensagem legítima com nova identidade,
   **When** recebe, **Then** reabre a mesma conversa, preserva avanço da sequência
   e trata a atividade nova normalmente, sem tombstone terminal da conversa inteira.
7. **Given** recebimento, nota, captura, impedimento ou dois ciclos concorrentes e falha
   de confirmação, **When** disputam o descarte, **Then** revalida fatos atuais sob
   coordenação, preserva atomicidade e conta só a remoção confirmada; retry recupera.
8. **Given** leitores de histórico/suporte/exportação e dados fora do recorte,
   **When** consulta após o descarte, **Then** não recebe o conteúdo eliminado;
   conserva contatos compartilhados, arquivos, reservas e cópias com ciclo próprio,
   sem declarar backups, fornecedores ou o IMP-017 integralmente concluídos.

### User Story 33 — Eliminar anexos recebidos elegíveis e seus originais locais (Priority: P1)

Como responsável operacional, quero que os anexos recebidos antigos de conversas
comprovadamente elegíveis também sejam retirados, com limpeza recuperável dos originais,
sem apagar arquivos compartilhados nem voltar a expor conteúdo durante uma falha.

**Why this priority**: os180dias para anexos já foram aprovados. O recorte anterior
conserva conversas com anexos e ainda não remove seus originais; completar esse percurso
entrega descarte local efetivo sem escolher prazo fiscal ou provedor.
**Independent Test**: receber mídia, concluir seu download local, fechar a conversa sem
contexto excluído, atingir180dias e retirar mensagem, associação e cópia de recebimento;
limpar o original e seus metadados, provar retomada após falha e preservar outras fontes.

**Acceptance Scenarios**:

1. **Given** conversa fechada há180dias de atividade comprovada, somente textos/notas e
   mídias recebidas com todos os downloads concluídos, originais exclusivos e nenhum
   vínculo excluído, **When** confirma retirada, **Then** retira conteúdo, associações e
   cópia de recebimento com intenção durável de limpar cada original exato.
2. **Given** recebimento com um a dez anexos de posições comprovadas, **When** retira o
   conjunto elegível, **Then** abrange todos os anexos comprovados, sem sobrar texto,
   referência remota, nome original ou hash de conteúdo nas evidências finais.
3. **Given** atividade recente/futura/desconhecida, download incompleto/incerto, fonte
   divergente, reserva inclusive pelo contato, captura, saída, handoff, notificação,
   exportação ativa, uso compartilhado ou impedimento ativo, **When** avalia,
   **Then** preserva o candidato integralmente; conclusão de reserva não é presumida.
4. **Given** retirada local confirmada e limpeza de original pendente,
   **When** limpa, **Then** impede novos acessos, aguarda I/O admitido, elimina o original
   e temporários locais identificáveis da mesma origem, e só registra conclusão após
   efetiva limpeza. Outras origens e cópias com ciclo próprio permanecem.
5. **Given** falha/cancelamento antes ou depois de remover bytes ou antes de confirmar
   a conclusão, **When** retoma, **Then** recupera pela intenção durável sem recriar
   conteúdo e sem contar conclusão inexistente; nenhum caminho fica abandonado em memória.
6. **Given** download privado ou exportação capturados antes da retirada,
   **When** concluem leitura ou capturam nova cópia após a confirmação,
   **Then** revalidam elegibilidade atual e não divulgam conteúdo/metadados retirados;
   exportação já pronta conserva seu prazo e bytes já transmitidos não são recuperados.
7. **Given** reentrega, worker antigo, escrita atrasada, identidade de arquivo/mensagem
   retirada ou manutenção destrutiva, **When** tenta restaurar/reutilizar,
   **Then** preserva evidência e não restaura conteúdo; mensagem nova segue permitida.
8. **Given** impedimento criado antes da retirada ou após uma intenção já confirmada,
   **When** disputa a operação, **Then** o primeiro preserva o conteúdo e o segundo
   não desfaz retirada nem cancela limpeza já autorizada; protege conteúdo futuro.
   Operação continua limitada/auditável, sem ampliar autoridade ou certificar todo017.

### User Story 34 — Eliminar auditoria administrativa de canais após o prazo aprovado (Priority: P1)

Como responsável operacional, quero eliminar fatos antigos de criação, configuração
ou desconexão de canais após 12 meses, conservando evidência mínima e os próprios canais.

**Why this priority**: o prazo de auditoria está aprovado e o executor já elimina outras
famílias comprovadas; esta família completa três ações administrativas sem decidir
conservação fiscal nem depender da conexão real com um fornecedor.
**Independent Test**: produzir os três fatos administrativos, alcançar o aniversário de
12 meses e retirar cada fato elegível com recibo mínimo, mantendo canais e conexões.

**Acceptance Scenarios**:

1. **Given** fato comprovado de criação, configuração ou desconexão de um canal da
   empresa, autoria coerente e 12 meses completos, **When** confirma retenção,
   **Then** elimina somente a auditoria e registra evidência mínima sem seus detalhes.
2. **Given** aniversário ainda não atingido, fato futuro ou hold ativo, inclusive com
   revisão vencida, **When** avalia, **Then** preserva o fato; a liberação exige nova prova.
3. **Given** alvo, empresa, autoria, formato, origem ou cronologia incoerente ou
   desconhecida, **When** classifica, **Then** preserva como desconhecido sem abortar o lote
   nem aceitar identidade coincidente de outra categoria como prova.
4. **Given** canal ainda ativo ou reconfigurado depois do fato, **When** vence a auditoria
   histórica comprovada, **Then** permite retirar o fato sem exigir igualdade com o estado
   atual nem modificar canal, credenciais ou conexão.
5. **Given** concorrência, falha de confirmação, dois ciclos ou tentativa de reinserção
   de identidade aposentada em outra categoria ou empresa, **When** disputa ou retoma,
   **Then** preserva atomicidade, conta apenas confirmação e impede restauração do fato.
6. **Given** auditorias anteriores, dados de negócio e manutenção,
   **When** amplia ou reverte o escopo, **Then** preserva contratos e evidências existentes,
   sem descartar mensagens, diagnósticos, reservas ou arquivos nem concluir o IMP-017.

### User Story 35 — Retirar textos humanos enviados com entrega comprovada (Priority: P1)

Como responsável operacional, quero eliminar também os textos enviados pela equipe nas
conversas antigas elegíveis, sem permitir reenvio por retry nem reconstrução em callbacks.

**Why this priority**: o prazo de 180 dias para conversas já está aprovado. Existe um
fluxo real de atendimento assumido diretamente, sem handoff ou notificação persistidos;
completar a retirada desse histórico entrega valor sem decidir conservação de outros fluxos.
**Independent Test**: receber uma mensagem, assumir diretamente, enviar texto com entrega
ou leitura comprovada e fechar; após 180 dias da atividade individual mais recente, retirar
o conteúdo e sua impressão de conteúdo, negar reenvio e reconhecer callback autenticado.

**Acceptance Scenarios**:

1. **Given** conversa fechada contendo recebimentos/notas/anexos já elegíveis e textos
   humanos com entrega ou leitura comprovada, sem contexto excluído,
   **When** atinge 180 dias da última atividade comprovada e confirma retirada,
   **Then** elimina o conteúdo do conjunto, inclusive texto enviado e sua impressão,
   conservando somente vínculos técnicos mínimos para impedir reenvio e tratar retries.
2. **Given** saída aceita ou enviada sem entrega, rejeitada, incerta, automática, de
   handoff, com mídia, fonte divergente ou trabalho pendente,
   **When** avalia a conversa, **Then** preserva todo o conjunto; não presume sucesso
   pelo cache, nem usa o prazo para autorizar a retirada de outro fluxo.
3. **Given** atividade recente ou futura, reserva inclusive pelo contato, captura,
   handoff, notificação, exportação incompatível ou hold ativo,
   **When** disputa retirada, **Then** mantém as proteções anteriores, mesmo após revisão
   vencida; só uma liberação explícita seguida de nova prova permite retirar.
4. **Given** chave de envio já retirada, **When** tenta reutilizá-la por texto, upload,
   mídia comercial, automação ou nota, **Then** nega a operação sem novo arquivo, mensagem,
   outbox ou efeito; identidade nova legítima continua podendo atender na mesma conversa.
5. **Given** callback autenticado ou resultado de envio atrasado para saída retirada,
   **When** confere o vínculo técnico exato, **Then** reconhece o resultado sem reconstruir
   mensagem, inserir novo recebimento, contabilizar uso ou repetir prova/efeito; vínculo
   errado continua negado e não ganha autoridade pelo fato de o conteúdo ter sido retirado.
6. **Given** worker, callback, envio, leitor, hold ou dois ciclos concorrentes e falha
   de confirmação, **When** disputam retirada, **Then** revalidam fatos atuais, confirmam
   todo o conjunto atomicamente, contam só o commit e permitem retomada sem duplicidade.
7. **Given** tentativa de reinserir mensagem ou despacho retirado em outra empresa,
   conversa ou estado antigo, **When** processa, **Then** preserva identidades aposentadas;
   leitores e novas exportações não retornam texto ou impressão de conteúdo eliminados.
8. **Given** recibos e callbacks técnicos canônicos sem conteúdo pessoal, auditorias,
   arquivos e fontes fora do subconjunto, **When** conclui,
   **Then** conserva seus contratos e ciclos próprios, distingue retenção técnica de
   conteúdo e mantém o IMP-017 parcial, sem declarar eliminação em provedor ou backup.

### User Story 36 — Retirar contatos elegíveis sem conservar identidades deriváveis do telefone (Priority: P1)

Como responsável operacional, quero eliminar o cadastro e o telefone de contatos antigos
cujo atendimento já foi retirado, conservando apenas a evidência técnica necessária,
sem permitir que um retry ou uma nova mensagem religue o histórico eliminado.

**Why this priority**: o prazo de contatos já está aprovado. Retirar somente o texto deixa
telefone, nome e identidades previsíveis. Um contato com uma identidade e uma conversa já
vazia permite completar a retirada cadastral sem decidir conservação de reservas ou saídas.
**Independent Test**: atender um contato, retirar o conteúdo elegível aos 180 dias e remover
os três cadastros e referências identificadoras comprovadas na mesma confirmação; auditoria
conserva seus fatos e uma mensagem nova do mesmo telefone inicia contexto sem o histórico.

**Acceptance Scenarios**:

1. **Given** contato da empresa com uma identidade e uma conversa fechada, conteúdo
   integralmente retirado e última atividade comprovada há pelo menos180dias,
   **When** confirma a retirada cadastral, **Then** elimina contato, identidade e conversa,
   incluindo telefone/nome e identificadores derivados do telefone nas fontes abrangidas.
2. **Given** conteúdo retirado recentemente por operação técnica, mas atividade de negócio
   já vencida, **When** avalia, **Then** não acrescenta outros180dias por causa do expurgo
   ou de sua auditoria; atividade cadastral recente/futura ou prova incerta preserva.
3. **Given** reserva inclusive pelo contato, captura, impedimento ativo, exportação em
   andamento, handoff, notificação, recibo de despacho/arquivo, mais de uma identidade ou
   conversa, recebimento pendente ou fonte desconhecida, **When** seleciona,
   **Then** preserva o conjunto; revisão vencida não libera hold e outra empresa não é afetada.
4. **Given** fatos auditados ou evidências técnicas com referência identificadora comprovada
   ao sujeito, **When** retira, **Then** conserva ator, ação, instante, motivo e prazo de
   auditoria, com referência opaca consistente; não mantém mapa, hash de telefone ou ID
   previsível para religar o sujeito, nem concede atualização arbitrária de fatos auditados.
5. **Given** reentrega autenticada de evento antigo e mensagem genuinamente nova do mesmo
   remetente, **When** chegam após retirada, **Then** o evento antigo não recria cadastro,
   conteúdo, uso ou efeito e o novo inicia contexto com identidades opacas sem histórico
   ou nome retirados; antes da retirada cadastral, continua o reuso normal da raiz viva.
6. **Given** tentativa de restaurar identidade previsível antiga ou identidade opaca
   retirada, inclusive em outra empresa ou estado antigo, **When** grava ou reprocessa,
   **Then** nega restauração sem precisar conservar identificador derivável do telefone;
   migração e manutenção não apagam cadastro nem enfraquecem identidades de fontes vivas.
7. **Given** recebimento, atualização cadastral, hold, exportação, leitor ou dois ciclos
   concorrentes e falha de confirmação, **When** disputam,
   **Then** revalida fontes atuais sob coordenação e confirma retirada/referências/evidência
   atomicamente, sem estado parcial durável; retry conta só uma retirada confirmada.
8. **Given** evidências mínimas, dados de outra empresa, cadastros fora do subconjunto e
   cópias com ciclo próprio, **When** opera ou consulta,
   **Then** mantém isolamento e limites explícitos, sem novos privilégios, descarte fiscal,
   varredura de texto arbitrário ou declaração de anonimização integral de cópias externas.

### User Story 37 — Retirar auditorias operacionais de conversas com origem comprovada (Priority: P1)

Como responsável pela empresa, quero que as auditorias operacionais de conversas sejam
retiradas no prazo já aprovado de 12 meses, preservando os dados de atendimento e os
impedimentos de conservação, sem tratar metadados incertos como prova de descarte.

**Why this priority**: a política de auditoria já está definida. Os registros de controle,
retirada de conteúdo, impedimentos e política de conversa têm produtores e testemunhas
que permitem entregar um subconjunto útil, sem decidir a conservação de reservas ou fiscal.
**Independent Test**: produzir as nove origens conhecidas, atingir os 12 meses de calendário
com fontes e vínculos comprovados e confirmar a retirada apenas das auditorias elegíveis,
com evidência mínima e zero alteração das fontes de negócio.

**Acceptance Scenarios**:

1. **Given** fatos comprovados de início, assunção, liberação, fechamento e reabertura,
   retirada de conteúdo, criação/liberação de impedimento e atualização de política,
   **When** atingem 12 meses de calendário, **Then** as auditorias elegíveis são retiradas
   atomicamente com evidência técnica mínima, sem conservar seus detalhes por conveniência.
2. **Given** limites de mês, ano bissexto, instante ainda anterior ao vencimento ou futuro,
   **When** calcula a elegibilidade, **Then** usa o instante original do fato em UTC e
   preserva os não vencidos, sem substituir o prazo por uma quantidade fixa de dias.
3. **Given** fato humano ou sistêmico com autoria, revisão e testemunha de origem coerentes,
   **When** o estado atual da conversa mudou depois, **Then** conserva a validade do fato
   histórico comprovado; autoria incompatível ou ausência da testemunha preserva a auditoria.
4. **Given** política atual coincidente com o fato ou política histórica sem testemunha,
   referência opaca sem prova suficiente, JSON ambíguo, duplicado ou de forma desconhecida,
   **When** avalia, **Then** retira somente os fatos comprovados e preserva os demais.
5. **Given** impedimento ativo da auditoria, revisão vencida ou auditoria de impedimento
   cujo pai não foi liberado, **When** tenta retirar, **Then** preserva; liberação expressa
   permite avaliar o prazo desde o fato original, sem reiniciar outros 12 meses.
6. **Given** auditoria elegível associada a conversa, política, conteúdo ou impedimento,
   **When** confirma a retirada, **Then** não altera essas fontes, cadastros, reservas,
   arquivos, filas ou efeitos externos, nem afeta os registros de outra empresa.
7. **Given** ciclos concorrentes, fonte ou impedimento em mudança, estado antigo e falha
   de confirmação, **When** disputam, **Then** observa o estado atual, confirma uma única
   retirada e não conta ou persiste sucesso parcial; reentrega não restaura a identidade.
8. **Given** operação, manutenção, auditorias fora das nove origens e cópias com ciclo próprio,
   **When** administra a retenção, **Then** preserva evidências anteriores e os limites do
   executor, sem novos privilégios, agendamento, descarte fiscal ou conclusão integral do IMP-017.

### User Story 38 — Retirar cadastros após a limpeza confirmada dos originais recebidos (Priority: P1)

Como responsável pela empresa, quero que um contato elegível não permaneça conservado
apenas porque o atendimento teve um anexo cujo original já foi comprovadamente eliminado,
preservando os recibos técnicos necessários e os impedimentos de conservação.

**Why this priority**: completa um fluxo comum de atendimento com mídia já retirada,
aplicando os 180 dias aprovados ao cadastro, sem novo prazo ou limpeza física adicional.
**Independent Test**: receber anexo, concluir retirada do conteúdo e limpeza do original,
atingir a elegibilidade cadastral e retirar contato/identidade/conversa mantendo evidência
opaca, auditoria e deduplicação, sem acessar ou recriar o original.

**Acceptance Scenarios**:

1. **Given** um contato com uma identidade e conversa fechada, conteúdo retirado e todos
   os originais recebidos com limpeza confirmada, **When** atinge 180 dias desde a última
   atividade individual comprovada, **Then** retira os três cadastros sem nova carência
   desde o expurgo técnico, preservando recibos mínimos com referência opaca.
2. **Given** original ainda pendente, estado incerto, metadado remanescente ou evidência
   incoerente, **When** avalia retirada cadastral, **Then** preserva o conjunto inteiro;
   ausência do arquivo por si só não comprova a limpeza.
3. **Given** recibos de originais confirmados e auditoria comprovada de sua limpeza,
   **When** retira os cadastros, **Then** conserva identidades, fatos, datas e prazo de
   auditoria, alterando somente a referência identificadora do sujeito e sem mapa antigo.
4. **Given** impedimento ativo, revisão vencida, reserva ou demais exclusões vigentes,
   **When** avalia, **Then** preserva o conjunto; liberação expressa permite avaliar o
   prazo original sem reiniciar outro período de 180 dias.
5. **Given** worker ou evento carregado antes da retirada, reentrega autenticada ou
   tentativa de restaurar identidade, **When** retoma, **Then** não recria cadastro,
   conteúdo, metadado ou efeito; ao reler a confirmação encerra sem novo trabalho físico.
   Operação física admitida antes dessa confirmação conserva a conclusão idempotente vigente.
6. **Given** novo recebimento legítimo após retirada ou atendimento vivo ainda existente,
   **When** processa, **Then** cria contexto novo sem história retirada ou reutiliza
   o vínculo vivo, respectivamente, preservando a outra empresa.
7. **Given** ciclos concorrentes, alteração de fontes, estado antigo ou falha de confirmação,
   **When** disputa, **Then** confirma todo o conjunto ou nenhum, sem contagem duplicada,
   referência órfã, restauração ou sucesso parcial.
8. **Given** operação e manutenção, **When** administra o recorte, **Then** conserva
   evidências e contratos anteriores, sem efeitos físicos novos, mudança de autoridade,
   descarte fiscal ou declaração de conclusão integral do IMP-017.

### User Story 39 — Retirar auditorias comprovadas de limpeza de originais (Priority: P1)

Como responsável pela empresa, quero que os registros de auditoria da limpeza de
originais recebidos cumpram os 12 meses já aprovados, inclusive quando o cadastro
já foi retirado, preservando a prova técnica e os impedimentos de conservação.

**Why this priority**: a limpeza de original já tem confirmação durável. Seu fato de
auditoria pode cumprir o prazo sem manter o atendimento vivo ou conservar detalhes
indefinidamente por causa da mudança legítima para uma referência opaca.
**Independent Test**: concluir a limpeza de um original recebido, atingir o aniversário
de 12 meses e retirar somente a auditoria comprovada, antes ou depois da retirada
cadastral, com fonte técnica, deduplicação e dados de negócio preservados.

**Acceptance Scenarios**:

1. **Given** auditoria comprovada de limpeza confirmada de original recebido,
   **When** atinge 12 meses de calendário em UTC desde o fato, **Then** retira o evento
   e os detalhes com evidência mínima, preservando o recibo do original.
2. **Given** fronteira de mês, ano bissexto, fato futuro ou instante anterior ao prazo,
   **When** avalia, **Then** usa o aniversário original sem converter em prazo fixo de dias.
3. **Given** sujeito ainda vivo ou legitimamente retirado com evidência opaca completa,
   **When** avalia o mesmo fato, **Then** aceita somente a origem comprovada e não
   reinicia os 12 meses na mudança de referência.
4. **Given** testemunha ausente, limpeza incompleta, vínculos incompatíveis, ator indevido,
   metadados duplicados ou desconhecidos ou mais de um fato ambíguo,
   **When** avalia, **Then** preserva a auditoria e não oculta falha operacional.
5. **Given** impedimento ativo da auditoria, inclusive com revisão vencida,
   **When** tenta retirar, **Then** preserva; a liberação permite avaliar o prazo original.
6. **Given** evidência de auditoria registrada antes da retirada cadastral e impedimento
   posteriormente liberado, **When** retoma a retirada após a mudança para sujeito opaco,
   **Then** reconhece a história legítima sem exigir nova evidência ou prazo de espera.
7. **Given** dois ciclos, mudança de fonte, estado antigo ou falha na confirmação,
   **When** disputam a retirada, **Then** confirma uma única operação ou nenhuma, sem
   restauração de identidade, sucesso parcial ou alteração de outra empresa.
8. **Given** operação e manutenção, **When** administra o recorte, **Then** preserva
   originais já limpos, seus recibos, fontes de negócio e contratos anteriores, sem
   novo trabalho físico, privilégio, agendamento ou conclusão integral do IMP-017.

### User Story 40 — Eliminar conteúdo e original de conhecimento carregado retirado (Priority: P1)

Como responsável pela empresa, quero que um documento de conhecimento carregado e
inteiramente retirado perca seu conteúdo e original local no prazo de 30 dias aprovado,
com impedimentos respeitados e comprovação distinta da limpeza física.

**Why this priority**: a retirada de conhecimento manual já funciona. Documentos carregados
conservam texto extraído e arquivo original; este recorte entrega a eliminação comprovada
no fluxo comum de uma versão pronta com um original exclusivo.
**Independent Test**: carregar e processar um documento, retirar sua publicação e confirmar
a limpeza vetorial, atingir 30 dias e eliminar título, versões, texto, chunks, manifestos,
trabalho exclusivo e original local, sem cópia de conteúdo nas evidências mínimas.

**Acceptance Scenarios**:

1. **Given** documento carregado inteiro arquivado ou excluído, com uma versão pronta e
   um original exclusivo comprovado, **When** atinge 30 dias desde a retirada durável,
   **Then** elimina o conteúdo local e conclui a limpeza do original com recibos mínimos.
2. **Given** instante anterior ao prazo, data futura ou ausência de marco durável,
   **When** avalia, **Then** preserva o conjunto; idade do arquivo e execução técnica
   posterior não substituem nem reiniciam o prazo da retirada.
3. **Given** documento vigente, múltiplas versões fora dos conjuntos estritos da US41/US42, original compartilhado ou fonte incerta,
   **When** avalia, **Then** preserva o conjunto; ausência de bytes não comprova elegibilidade.
4. **Given** extração, indexação, limpeza vetorial ou trabalho ainda incertos, captura de IA,
   impedimento ativo mesmo com revisão vencida ou proteção de exportação,
   **When** tenta retirar, **Then** preserva; liberação permite avaliar o prazo original.
5. **Given** retirada lógica confirmada e limpeza física ainda pendente,
   **When** solicita nova leitura, metadados ou exportação do original,
   **Then** não divulga o conteúdo retirado e informa a pendência sem alegar purga concluída.
6. **Given** falha ou cancelamento antes ou depois da remoção física ou da confirmação,
   **When** retoma, **Then** conclui de modo idempotente, sem contar sucesso parcial nem
   conservar conteúdo em staging atribuível; operações já admitidas seguem suas garantias.
7. **Given** dois ciclos, estado antigo, reentrega ou escritor carregado antes da retirada,
   **When** disputam, **Then** não restauram documento, arquivo ou identidades retiradas,
   nem repetem efeitos ou confirmação.
8. **Given** leitura ou exportação previamente admitida,
   **When** disputa com a retirada, **Then** respeita a proteção e a revalidação vigentes,
   sem divulgar conteúdo por uma nova admissão com estado obsoleto.
9. **Given** conhecimento manual, anexo de conversa ou outra empresa,
   **When** executa o recorte, **Then** conserva os respectivos contratos e dados fora
   do conjunto elegível, com isolamento de conteúdo e chaves técnicas.
10. **Given** operação e manutenção, **When** administra o recorte, **Then** distingue
    retirada lógica, limpeza pendente e purga confirmada, preserva histórico e autoridade,
    sem automatismo novo, fornecedor real ou declaração de conclusão integral do IMP-017.

### User Story 41 — Retirar revisões de metadados do mesmo original de conhecimento (Priority: P1)

Como responsável pela empresa, quero que um documento carregado e retirado também seja
eliminado quando suas revisões de metadados prontas reutilizam o mesmo original exclusivo,
respeitando o prazo existente e preservando versões ou fontes cuja prova esteja incompleta.

**Why this priority**: editar os metadados de um documento é um fluxo existente. Essas
revisões conservam o mesmo original; não devem impedir indefinidamente a retirada de todo
o conjunto quando sua história e a limpeza de todas as versões estão comprovadas.
**Independent Test**: carregar documento, produzir revisões prontas de metadados sobre o
mesmo original, publicar e substituir versões, retirar o documento inteiro, confirmar a
limpeza de todas as versões e atingir 30 dias; retirar o conjunto e purgar um único original.

**Acceptance Scenarios**:

1. **Given** documento carregado inteiro arquivado ou excluído com duas ou mais revisões
   prontas e consecutivas de metadados sobre um original exclusivo do mesmo documento,
   **When** todas as fontes e a limpeza de todas as versões estão comprovadas e o documento
   atinge 30 dias desde sua retirada durável, **Then** retira todo o conteúdo e um só original.
2. **Given** versões publicadas e depois substituídas legitimamente antes da retirada,
   **When** avalia o conjunto, **Then** aceita essa história comprovada; nenhuma versão
   ainda vigente ou história de substituição incerta é tomada por conteúdo já retirado.
3. **Given** versão ausente, incompleta, duplicada, não consecutiva, original distinto fora da US42,
   compartilhamento com outro documento ou fonte divergente ou futura,
   **When** avalia, **Then** preserva todo o conjunto sem retirada parcial.
4. **Given** prazo anterior, captura de IA, impedimento ativo mesmo com revisão vencida,
   proteção de exportação ou trabalho ainda incerto, **When** tenta retirar,
   **Then** preserva; liberação permite avaliar o prazo original do documento inteiro.
5. **Given** retirada lógica iniciada, **When** confirma, **Then** elimina todas as versões
   e cópias exclusivas atomicamente com evidência mínima do conjunto exato, sem conservar
   título, texto, metadados privados, nome ou hash de conteúdo na evidência.
6. **Given** falha, cancelamento ou concorrência antes ou depois da limpeza física,
   **When** retoma, **Then** distingue pendência de confirmação, conclui de modo idempotente
   e não conta retirada ou expurgo parcial; o original comum é purgado uma única vez.
7. **Given** leitura, exportação, reentrega ou escritor com estado antigo,
   **When** disputa com a retirada, **Then** respeita as admissões e proteções vigentes,
   não divulga conteúdo retirado nem restaura qualquer versão ou identidade do conjunto.
8. **Given** operação, manutenção ou dados fora do recorte,
   **When** executa a ampliação, **Then** preserva os contratos singulares e manuais,
   anexos, auditoria e outra empresa; demonstra limites sem nova autoridade ou política,
   fornecedor certificado, conservação fiscal ou conclusão integral do IMP-017.

### User Story 42 — Retirar todos os originais exclusivos de um documento carregado (Priority: P1)

Como responsável pela empresa, quero que um documento inteiro retirado perca também todos
os seus originais locais exclusivos quando novos carregamentos criaram arquivos diferentes,
com comprovação integral e retomada independente de cada limpeza física.

**Why this priority**: carregar uma nova versão já cria outro original, e revisões de
metadados podem reutilizar o último arquivo carregado. Esse fluxo comum deve poder cumprir
os mesmos 30 dias quando todas as versões, originais e efeitos estão comprovados.
**Independent Test**: carregar duas versões com originais diferentes, produzir revisões
prontas de metadados, publicar e retirar o documento inteiro, concluir a limpeza vetorial
e atingir 30 dias; retirar o conjunto atomicamente e confirmar cada original sem saltos.

**Acceptance Scenarios**:

1. **Given** documento carregado inteiro arquivado ou excluído com versões prontas e
   consecutivas, dois ou mais originais exclusivos do documento e revisões de metadados
   que reutilizam o último carregamento, **When** comprova todas as fontes e limpezas e
   atinge 30 dias desde a retirada durável, **Then** retira todo o conteúdo e todos os originais.
2. **Given** instante anterior ao prazo, impedimento ativo mesmo com revisão vencida,
   captura ou proteção de exportação sobre qualquer original, **When** avalia,
   **Then** preserva o conjunto inteiro; liberação não reinicia o prazo do documento.
3. **Given** versão ou original ausente, divergente, futuro, de história incompleta,
   compartilhado com outro documento ou reutilizado fora do fluxo comprovado,
   **When** avalia, **Then** preserva todos os dados sem retirar apenas a parte conhecida.
4. **Given** falha ou cancelamento antes da confirmação lógica,
   **When** confirma a operação, **Then** mantém ou retira todas as versões e desativa
   todos os originais atomicamente, com evidência mínima do conjunto exato.
5. **Given** retirada lógica confirmada e originais físicos pendentes,
   **When** solicita nova leitura, metadados ou exportação de qualquer um deles,
   **Then** não divulga o conteúdo retirado e respeita as admissões previamente protegidas.
6. **Given** um original purgado e outro cuja limpeza ou confirmação falhou,
   **When** consulta e retoma, **Then** demonstra os estados individuais, conclui só o
   necessário e não declara o documento fisicamente concluído enquanto houver pendência.
7. **Given** dois ciclos, cancelamento ou lote interrompido no meio dos originais de um
   documento, **When** retoma da posição registrada, **Then** não pula originais irmãos,
   não restaura fontes e conta somente confirmações, com conclusão idempotente.
8. **Given** manutenção, operação ou dados fora do recorte,
   **When** executa, **Then** preserva evidências anteriores, outra empresa e os contratos
   singulares, manuais, de anexos e auditoria, sem nova autoridade ou política presumida.

### User Story 43 — Retirar cópias de encaminhamento humano já encerrado (Priority: P1)

Como responsável pela empresa, quero que conversas elegíveis também possam perder o
motivo e o resumo de um encaminhamento manual resolvido e sua notificação interna já
lida, cumprindo o prazo aprovado sem apagar a história técnica do controle humano.

**Why this priority**: o atendimento manual normal cria cópias de conteúdo no
encaminhamento e no histórico. Essas cópias ainda impedem a retirada da conversa,
mesmo quando o destinatário leu a notificação e o atendimento foi encerrado.
**Independent Test**: receber texto, encaminhar manualmente a um destinatário, ler a
notificação interna e encerrar o atendimento; após180dias da última atividade comprovada,
retirar as cópias elegíveis juntas e impedir sua restauração por operações antigas.

**Acceptance Scenarios**:

1. **Given** conversa iniciada em modo automático com texto ou notas, um único
   encaminhamento manual dirigido seguido de fechamento direto ou de uma assunção pelo
   próprio destinatário e fechamento, sem outras mudanças de controle, e sua única
   notificação interna lida até esse fechamento, **When** comprova a história e completa180dias,
   **Then** retira conteúdo da conversa, motivo/resumo do encaminhamento, sua cópia do
   motivo no evento e a notificação vinculada, preservando os fatos técnicos de controle.
2. **Given** prazo ainda não cumprido, impedimento ativo mesmo com revisão vencida,
   reserva, captura, exportação ou trabalho incompatível, **When** avalia a retirada,
   **Then** preserva o conjunto e não transforma liberação ou leitura em novo prazo.
3. **Given** encaminhamento pendente, automático, sem destinatário, múltiplo, transferido,
   história incerta ou notificação ausente, não lida, divergente ou lida após o fechamento,
   **When** avalia, **Then** mantém todas as fontes sem remover somente a parte conhecida.
4. **Given** falha antes da confirmação ou duas execuções concorrentes, **When** retira,
   **Then** confirma exatamente um resultado completo ou preserva todas as cópias e
   evidências, sem contagem antecipada nem comprovante de uma retirada parcial.
5. **Given** retirada confirmada, **When** consulta histórico, encaminhamentos ou
   notificações, **Then** não revela motivo/resumo retirados, preserva revisão, modos,
   autoria e instantes técnicos e respeita a autoridade atual da empresa e do destinatário.
6. **Given** escrita antiga, repetição de leitura ou tentativa de reinserção,
   **When** retoma após a retirada, **Then** não restaura cópias ou identidade retirada;
   trabalho novo legítimo não invalida evidência de uma retirada anterior.
7. **Given** fonte faltante, divergência em uma das cópias ou execução direta incompleta,
   **When** tenta confirmar conclusão, **Then** não aceita omissão do comprovante nem
   ausência isolada como prova e não permite retirar somente motivo ou notificação.
8. **Given** manutenção ou dados fora do recorte, **When** opera,
   **Then** preserva outra empresa, auditoria/cadastro, novos atendimentos, anexos,
   conhecimento e contratos anteriores, sem definir conservação específica ou encerrar017.

### User Story 44 — Retirar cadastro após conteúdo do encaminhamento manual já eliminado (Priority: P1)

Como responsável pela empresa, quero retirar os cadastros elegíveis de um contato após
a limpeza comprovada de seu encaminhamento manual, conservando somente os fatos técnicos
necessários sem manter um vínculo reversível com o cadastro retirado.

**Why this priority**: a US43 elimina as cópias do encaminhamento, mas seus comprovantes
e eventos técnicos ainda impedem o descarte cadastral já autorizado pela política.
Esses fatos devem sobreviver sem exigir a conservação do telefone e das três raízes.
**Independent Test**: concluir o fluxo manual e a limpezaUS43, atingir os180dias já
comprovados e executar a retirada cadastral existente; retirar contato, identidade no
canal e cadastro da conversa, mantendo comprovantes válidos, replay antigo inofensivo e
um novo atendimento legítimo com identidade nova.

**Acceptance Scenarios**:

1. **Given** conjunto cadastral elegível cujo único impedimento é um encaminhamento
   manual terminal integralmente retirado pelaUS43, direto ou após assunção, **When**
   comprova todas as fontes e completa180dias da última atividade de negócio,
   **Then** retira os três cadastros sem nova espera desde a limpeza do encaminhamento.
2. **Given** prazo anterior, impedimento ativo mesmo com revisão vencida, reserva,
   captura, exportação, despacho ou história de encaminhamento incompleta/incerta,
   **When** avalia, **Then** preserva todo o conjunto e as evidências anteriores.
3. **Given** retirada elegível, **When** confirma,
   **Then** mantém somente comprovantes mínimos e testemunhos técnicos sem telefone,
   motivo, resumo, hash pessoal ou mapa dos identificadores anteriores para o novo sujeito.
4. **Given** falha, cancelamento ou duas execuções concorrentes, **When** processa,
   **Then** confirma exatamente um resultado completo ou preserva cadastros, evidências
   e associações anteriores, sem contagem antecipada ou exclusão parcial.
5. **Given** cadastro retirado, **When** reconstitui os comprovantes e consulta ou exporta
   dados operacionais, **Then** comprova a limpeza anterior sem inventar uma conversa
   viva, sem expor eventos técnicos opacos como histórico operacional nem requerer papel
   atual ou auditoria que tenha sido legitimamente retirada depois da primeira prova.
6. **Given** reentrega antiga autenticada, escrita com estado antigo ou tentativa de
   reatribuição, **When** retoma, **Then** não restaura o cadastro nem as cópias ou seus
   vínculos; mantém a autenticação exigida e permite novo atendimento com identidade nova.
7. **Given** auditoria manual presente, **When** retira o cadastro,
   **Then** comprova sua origem e move somente a referência do sujeito, preservando os
   demais fatos, o prazo próprio e impedimentos; duplicatas ou origem automática/incerta
   não são normalizadas para permitir a exclusão.
8. **Given** manutenção ou dados fora do recorte, **When** opera,
   **Then** preserva outra empresa, identidades globais da equipe, reservas, conhecimento,
   anexos, notificações desconhecidas e provas anteriores; não inventa conservação
   específica, eliminações externas ou conclusão integral do IMP-017.

### User Story 45 — Retirar auditorias comprovadas do encaminhamento após o cadastro (Priority: P1)

Como responsável pela empresa, quero retirar a auditoria elegível do encaminhamento
manual e de sua conclusão, mesmo depois da limpeza cadastral, conservando os mínimos
que provam a retirada e os impedimentos históricos.

**Why this priority**: os testemunhos da US44 permitem comprovar o fato sem manter o
cadastro; a auditoria manual ainda não é abrangida pelo executor de12meses, e os fatos
de assunção e fechamento perdem a prova quando a conversa deixa de estar disponível.
**Independent Test**: executar encaminhamento manual, leitura e fechamento, direto ou
após assunção; concluir US43 e US44 e atingir12meses desde cada fato. Executar o
retentor existente, retirar somente as auditorias elegíveis e manter válidos os
comprovantes do conteúdo e do cadastro, sem recriar atendimento ou detalhes pessoais.

**Acceptance Scenarios**:

1. **Given** um dos dois fluxos US43/44 comprovados e cadastro retirado, **When**
   atinge12meses de calendário UTC desde o fato e executa a retenção,
   **Then** retira auditorias elegíveis de encaminhar, assumir quando houver e fechar,
   conservando os comprovantes e testemunhos mínimos do atendimento e da retirada.
2. **Given** prazo ainda não vencido ou cadastro ainda vivo, **When** avalia a auditoria
   manual, **Then** preserva-a; depois de retirado o cadastro, usa o prazo original do
   fato, sem outra espera desde a limpeza ou desde a criação de impedimentos.
3. **Given** fato manual canônico vivo ou sua prova opaca e impedimento ativo, mesmo
   com revisão vencida, **When** avalia, **Then** mantém a auditoria; após liberação
   efetiva conserva o histórico e permite a retirada elegível sem reiniciar o prazo.
4. **Given** origem automática, autoria/instante/revisão/destinatário divergentes,
   detalhes ambíguos ou ausência de prova, **When** avalia, **Then** preserva a fonte e
   não a normaliza para permitir descarte; outros formatos continuam suas regras.
5. **Given** falha, cancelamento ou execuções concorrentes, **When** processa,
   **Then** confirma exatamente uma retirada completa ou mantém a auditoria e os
   comprovantes anteriores, sem contagem antecipada ou aposentadoria parcial.
6. **Given** impedimento ou observação criado antes da retirada cadastral, **When**
   reconstitui após a mudança e retira outra auditoria do mesmo fluxo,
   **Then** preserva a validade dos fatos históricos sem depender da presença das
   demais auditorias ou do papel atual de seus autores.
7. **Given** estado antigo, reatribuição ou outra empresa, **When** tenta restaurar
   auditoria já retirada, **Then** mantém sua identidade aposentada e o isolamento,
   sem recuperar detalhes, novas cópias ou vínculos privados.
8. **Given** manutenção ou dados fora do recorte, **When** opera,
   **Then** conserva história e demais43origens, conteúdo, cadastro, reservas e
   identidades globais; documenta limites sem certificar cópias externas ou IMP017.

### User Story 46 — Retirar cópias após leitura tardia da notificação manual (Priority: P1)

Como responsável pela empresa, quero retirar cópias elegíveis do atendimento quando
o destinatário abre sua notificação depois do fechamento, conservando a prova da
leitura e o prazo já aprovado da conversa.

**Why this priority**: fechar a conversa antes de abrir a notificação é um fluxo real
já permitido. A história conhecida ainda fica protegida pela restrição conservadora
de leitura até o fechamento, embora não exista outra atividade de negócio ou impedimento.
**Independent Test**: encaminhar manualmente a um destinatário, encerrar diretamente
ou depois de ele assumir e só então ler a notificação; completar180dias desde a última
atividade de negócio e executar a retenção existente. Retirar as mesmas cópiasUS43 e
manter comprovantes válidos para retirada cadastralUS44 e auditoriaUS45.

**Acceptance Scenarios**:

1. **Given** um dos dois fluxos simples US43 e sua única notificação dirigida lida
   depois do fechamento, com leitura comprovada até a avaliação, **When** completa
   os180dias desde a última atividade de negócio, **Then** retira conjuntamente as
   cópias elegíveis, preservando os fatos técnicos e comprovantes existentes.
2. **Given** prazo já vencido e notificação ainda não lida, **When** o destinatário
   autorizado faz a primeira leitura e o operador avalia depois dela,
   **Then** a leitura comprovada permite a retirada sem outra espera180dias; antes
   de ser lida a notificação mantém a proteção do conjunto.
3. **Given** prazo anterior, leitura futura, datas ou destinatário divergentes,
   múltiplas notificações, origem automática ou história incerta, **When** avalia,
   **Then** preserva todo o conjunto sem transformar ausência ou parte conhecida em prova.
4. **Given** impedimento ativo mesmo com revisão vencida, reserva, captura, exportação
   ou despacho incompatível, **When** lê ou avalia, **Then** a leitura não libera a
   proteção; a liberação efetiva mantém o prazo original de negócio.
5. **Given** falha, cancelamento, disputa ou retomada, **When** retira,
   **Then** confirma exatamente um conjunto completo ou preserva fontes e provas,
   sem contagem antecipada, retirada parcial ou atualização indevida da leitura.
6. **Given** outra empresa, destinatário incorreto ou autoridade revogada/expirada,
   **When** consulta ou tenta marcar a notificação, inclusive após espera,
   **Then** mantém o isolamento, nega a operação e não cria leitura válida; a
   repetição autorizada continua idempotente e não reinicia o prazo da conversa.
7. **Given** conteúdo retirado após leitura tardia, **When** retira cadastro ou
   auditoria elegíveis e reconstitui depois, **Then** conserva os comprovantes mínimos
   e seus prazos originais, sem depender da notificação removida nem recriar conteúdo.
8. **Given** escrita antiga, manutenção ou dado fora do recorte, **When** retoma,
   **Then** não restaura identidades ou cópias e preserva história, contratos e
   retenções específicas, sem declarar eliminação externa ou conclusão integral017.

### User Story 47 — Retirar atendimento encerrado após devolução à IA (Priority: P1)

Como responsável pela empresa, quero retirar as cópias elegíveis de um atendimento
encaminhado, assumido pelo destinatário, devolvido à IA e depois encerrado, conservando
os comprovantes de cada etapa e os prazos já aprovados.

**Why this priority**: a devolução explícita já existe no atendimento e resolve o
encaminhamento antes do encerramento. Esse histórico conhecido ainda é preservado
pela restrição aos dois fluxos simples, mesmo sem outros impedimentos.
**Independent Test**: encaminhar a uma pessoa, ela assumir, devolver à IA e encerrar,
ler a única notificação e completar180dias de atividade de negócio. Retirar conteúdo,
depois cadastro e auditorias nos prazos próprios, mantendo provas mínimas válidas.

**Acceptance Scenarios**:

1. **Given** o fluxo manual dirigido encaminhar→assumir pelo destinatário→devolver à
   IA→encerrar, sem outras mudanças de controle, com leitura comprovada até a avaliação,
   **When** completa180dias da última atividade de negócio, **Then** retira todas as
   cópias elegíveis conjuntamente e conserva a sequência técnica exata.
2. **Given** devolução e encerramento por pessoas autorizadas distintas, **When**
   comprova autoria e cronologia de cada fato, **Then** aceita o fluxo legítimo sem
   exigir que a pessoa que encerra seja quem resolveu o encaminhamento na devolução.
3. **Given** notificação não lida, prazo anterior, fonte automática, transferência,
   revisão extra ou cronologia/autoria/destinatário divergentes, **When** avalia,
   **Then** preserva todo o conjunto e não completa uma história incerta por suposição.
4. **Given** impedimento ativo, mesmo com revisão vencida, reserva, captura, exportação
   ou despacho incompatível, **When** devolve ou avalia, **Then** conserva a proteção;
   liberação efetiva mantém o prazo original, sem outra espera técnica.
5. **Given** conteúdo e cadastro retirados, **When** reconstitui ou retira auditorias
   elegíveis após12meses de cada fato, **Then** comprova encaminhar, assumir, devolver
   e encerrar sem depender das demais auditorias ou recriar dados pessoais.
6. **Given** falha, cancelamento, disputa ou retomada, **When** retira conteúdo ou
   cadastro, **Then** confirma exatamente um conjunto completo ou mantém as fontes e
   provas anteriores, sem estado parcial ou contagem anterior à confirmação.
7. **Given** estado antigo, outra empresa ou autoridade revogada, **When** tenta
   restaurar identidades ou acessar conteúdo retirado, **Then** mantém o isolamento,
   autoridade atual e aposentadoria das identidades, sem expor testemunhos opacos.
8. **Given** manutenção ou fonte fora do recorte, **When** opera, **Then** conserva
   história e contratos anteriores e distingue capacidade local de retenção específica,
   fornecedor, cópias externas e aceite integral ainda pendentes.

### User Story 48 — Retirar atendimento assumido por outro membro autorizado (Priority: P1)

Como responsável pela empresa, quero retirar as cópias elegíveis de um atendimento
que outro membro autorizado assumiu, preservando o destinatário original da
notificação e a autoria real de cada etapa.

**Why this priority**: assumir o atendimento já é permitido a outro membro autorizado.
A prova de retenção ainda exige que ele seja o destinatário da notificação, embora
estes sejam papéis distintos no histórico real.
**Independent Test**: encaminhar a uma pessoa, outro membro autorizado assumir e
encerrar diretamente ou devolver à IA e depois encerrar. O destinatário original lê
a única notificação. Após180dias, retirar conteúdo e cadastro; após12meses de cada
fato, retirar auditorias elegíveis, conservando comprovantes mínimos válidos.

**Acceptance Scenarios**:

1. **Given** único encaminhamento manual dirigido e outro membro autorizado assume,
   seguido de fechamento humano ou devolução à IA e fechamento, sem outras mudanças
   de controle, **When** a notificação original está lida até a avaliação e completa
   o prazo180dias da atividade de negócio, **Then** retira todas as cópias elegíveis
   e conserva fatos reais e comprovantes dos respectivos históricos.
2. **Given** responsável atual diferente do destinatário original, **When** consulta
   ou marca a notificação, **Then** continua exigindo seu destinatário e autoridade
   atual; assumir não transfere a notificação nem cria leitura em nome de outra pessoa.
3. **Given** prazo anterior, leitura ausente/futura, divergência de autoria, estado,
   cronologia ou destinatário, origem automática, transferência ou controle extra,
   **When** avalia, **Then** preserva todo o conjunto; holds, reservas, capturas,
   exportações e efeitos incompatíveis continuam impedindo a retirada.
4. **Given** conteúdo retirado, **When** retira cadastro e auditorias elegíveis,
   **Then** mantém três testemunhos no fechamento humano ou quatro após devolução,
   com autoria própria e prazos originais, sem presença obrigatória de auditorias
   irmãs ou papel atual dos autores históricos e sem copiar dados pessoais.
5. **Given** falha, cancelamento, disputa, repetição ou estado antigo, **When** retira
   ou tenta restaurar fontes, **Then** confirma exatamente um conjunto completo ou
   conserva o estado anterior, com isolamento e identidades aposentadas preservados.
6. **Given** manutenção ou fonte fora do recorte, **When** opera, **Then** preserva
   história, contratos anteriores e limites de prova local, sem ampliar retenções
   específicas, fornecedor, cópias externas ou aceite integral ainda pendentes.

### User Story 49 — Retirar encaminhamento à equipe com única notificação comprovada (Priority: P1)

Como responsável pela empresa, quero retirar as cópias elegíveis de um atendimento
encaminhado à equipe sem escolher uma pessoa, quando houve uma única notificação
real e seu destinatário já a leu, mantendo provas e impedimentos históricos válidos.

**Why this priority**: o encaminhamento sem alvo explícito já existe e pode notificar
uma única pessoa. A ausência de alvo não deve impedir indefinidamente a retirada
quando a origem completa e o destinatário efetivamente notificado são comprovados.
**Independent Test**: encaminhar manualmente à equipe com uma única notificação
criada junto do encaminhamento; ler e fechar diretamente, depois de assumir, ou
após assumir e devolver à IA. Aos180dias, retirar conteúdo e cadastro; aos12meses
de cada fato, retirar auditorias elegíveis, preservando os mínimos existentes.

**Acceptance Scenarios**:

1. **Given** encaminhamento manual sem alvo explícito e única notificação interna
   desde sua criação, em um dos três históricos conhecidos, **When** o destinatário
   a leu até a avaliação e completa180dias da atividade de negócio, **Then** retira
   conjuntamente as mesmas cópias elegíveis, com provas mínimas exatas.
2. **Given** destinatário real distinto de quem assume ou encerra, **When** consulta
   ou marca a notificação, **Then** mantém destinatário e autoridade atuais, sem
   criar leitura por suposição, lista atual da equipe ou atribuição de controle;
   leitura válida após180dias permite a próxima avaliação sem espera adicional.
3. **Given** segunda notificação, inclusive criada por nova entrada após mudança da
   equipe, leitura ausente/futura, prazo anterior ou origem incerta, **When** avalia,
   **Then** preserva todo o conteúdo e cadastro; holds, reservas, capturas, exportações
   e efeitos incompatíveis mantêm as proteções anteriores.
4. **Given** auditoria manual sem alvo comprovada e conversa ainda viva, **When**
   registra impedimento antes da leitura ou fechamento e depois surgem notificações
   adicionais, **Then** conserva o fato e o impedimento histórico válidos; a auditoria
   não é retirada enquanto o cadastro permanecer vivo, mesmo após12meses.
5. **Given** conteúdo e cadastro retirados pelo fluxo comprovado, **When** reconstitui
   ou retira as auditorias elegíveis, **Then** preserva os dois, três ou quatro fatos
   opacos correspondentes, contagem original e autoria histórica, sem raiz removida,
   presença obrigatória de auditorias irmãs ou novos dados pessoais nos comprovantes.
6. **Given** falha, cancelamento, disputa, repetição, estado antigo ou manutenção,
   **When** opera, **Then** confirma exatamente um conjunto completo ou preserva
   fontes e história, sem restauração, exposição entre empresas, descarte parcial
   ou contagem antecipada/duplicada; limites externos permanecem explícitos.

### User Story 50 — Retirar cópias elegíveis de aviso interno ainda não lido (Priority: P1)

Como responsável pela empresa, quero aplicar o prazo de retenção a um atendimento
manual já encerrado mesmo que seu único aviso interno original continue não lido,
sem registrar uma leitura que não ocorreu ou manter as cópias indefinidamente.

**Why this priority**: o controle humano já resolveu o encaminhamento e encerrou o
atendimento. Não ler o aviso interno é um estado de apresentação e não prova uma
entrega externa ainda em curso. A mesma política180dias abrange as cópias da conversa.
**Independent Test**: encaminhar manualmente a uma pessoa ou à equipe com uma única
notificação original, fechar diretamente, após assumir ou após assumir e devolver
à IA, deixando o aviso não lido. Aos180dias da atividade de negócio, retirar todas
as cópias elegíveis sem marcar leitura, mantendo provas válidas para cadastro e auditoria.

**Acceptance Scenarios**:

1. **Given** um dos três históricos manuais conhecidos, encaminhamento resolvido e
   conversa fechada, com único aviso interno original não lido e origem íntegra,
   **When** completa180dias da última atividade de negócio e avalia,
   **Then** retira conjuntamente as cópias elegíveis e conserva os mesmos mínimos,
   sem criar leitura, autoria de leitura ou nova espera.
2. **Given** prazo anterior, aviso adicional, estado ou datas divergentes, fonte
   automática/desconhecida ou efeito ainda em curso, **When** avalia,
   **Then** preserva todo o conjunto; holds, reservas, capturas, exportações e demais
   impedimentos anteriores continuam prevalecendo sobre a ausência de leitura.
3. **Given** aviso ainda disponível e destinatário autorizado, **When** lê ou tenta
   ler durante uma disputa com retenção, **Then** conserva autoridade atual e visão
   confirmada; outra pessoa não recebe o aviso por assumir o atendimento, e um aviso
   já retirado não reaparece nem é apresentado como leitura realizada.
4. **Given** notificação já lida antes ou depois do fechamento, **When** avalia,
   **Then** mantém a prova e os prazos das US43–49; a nova elegibilidade não normaliza
   leituras futuras ou divergentes e não muda a data de atividade de negócio.
5. **Given** conteúdo retirado sem leitura, **When** retira cadastro e auditorias
   elegíveis ou reconstitui seus comprovantes, **Then** mantém fatos e prazos próprios,
   sem depender do aviso eliminado, acrescentar dados pessoais ou presumir leitura.
6. **Given** falha, cancelamento, disputa, repetição, estado antigo ou manutenção,
   **When** opera, **Then** confirma exatamente um conjunto completo ou preserva
   fontes e história, sem restauração, exposição entre empresas ou contagem antecipada/
   duplicada; a reversão não presume fatos ausentes dos comprovantes mínimos.

### User Story 51 — Retirar todos os avisos originais de um encaminhamento à equipe (Priority: P1)

Como responsável pela empresa, quero que o prazo de retenção de um atendimento
manual encerrado alcance todos os avisos internos originais enviados à equipe,
sem preservar cópias só porque várias pessoas receberam o mesmo encaminhamento.

**Why this priority**: encaminhar à equipe já pode gerar vários avisos. A retenção
precisa comprovar e retirar o conjunto inteiro, preservando fatos, destinatários e
impedimentos de cada aviso, sem acrescentar dados pessoais aos comprovantes.
**Independent Test**: encaminhar à equipe com pelo menos dois destinatários reais,
fechar diretamente, após assumir ou após assumir e devolver à IA, deixando avisos
lidos, não lidos ou mistos. Aos180dias, retirar todas as cópias comprovadas, depois
cadastro e auditorias elegíveis, contando cada fato de controle uma só vez.

**Acceptance Scenarios**:

1. **Given** um dos três históricos manuais conhecidos e terminais, sem alvo explícito,
   com2a100avisos originais íntegros para destinatários distintos da mesma empresa,
   **When** completa180dias da atividade de negócio e avalia,
   **Then** retira todo o conjunto comprovado, lido, não lido ou misto, sem marcar leitura.
2. **Given** conjunto com aviso posterior, repetido, destinatário ou vínculo divergente,
   datas/estado incertos, outra origem ou mais de100avisos, **When** avalia,
   **Then** preserva o conjunto inteiro, sem selecionar uma parte conveniente.
3. **Given** retirada em andamento, **When** existem comprovantes apenas para parte
   dos avisos, **Then** nenhuma identidade é aposentada e nenhum aviso pode ser
   confirmado como removido antes da prova completa do conjunto original.
4. **Given** comprovantes de todos os avisos, **When** retira conteúdo e depois cadastro,
   **Then** mantém um comprovante mínimo próprio por aviso e uma única prova de cada
   fato real de encaminhamento, assunção, devolução ou fechamento, sem duplicar contagens.
5. **Given** auditorias ou impedimentos anteriores e comprovantes plurais,
   **When** retira cadastro ou auditoria, **Then** mantém observações anteriores válidas,
   prazos próprios e ambiguidade entre fatos distintos; referências a qualquer aviso
   do conjunto continuam impedindo uma retirada incompatível.
6. **Given** leitura concorrente, outra pessoa ou autoridade revogada durante espera,
   **When** consulta ou marca um aviso, **Then** observa o destinatário e autoridade
   atuais e o estado confirmado, sem transferir avisos por assunção ou revelar outra empresa.
7. **Given** falha, cancelamento, repetição, estado antigo, fonte adicional ou impedimento,
   **When** opera, **Then** confirma exatamente um conjunto integral ou preserva toda
   a origem, sem chaves parciais, restauração, cópias esquecidas ou contagem antecipada.
8. **Given** manutenção e histórias anteriores singulares ou plurais,
   **When** muda a versão, **Then** preserva dados e comprovantes; uma reversão incompatível
   é recusada antes de alterar a estrutura e não apaga história para se tornar possível.

### User Story 52 — Retirar avisos posteriores de origem recebida comprovada (Priority: P1)

Como responsável pela empresa, quero aplicar a retenção ao conjunto de avisos de um
mesmo atendimento manual, incluindo avisos enviados a novos membros após uma nova
mensagem recebida, sem conservar as cópias desse atendimento indefinidamente.

**Why this priority**: uma nova entrada durante o atendimento já pode avisar membros
que ainda não receberam o encaminhamento. A origem desses avisos precisa ser
comprovada para que o mesmo prazo alcance todas as cópias de forma integral.
**Independent Test**: encaminhar à equipe, incluir um membro e receber nova mensagem
durante a espera ou atendimento humano. Fechar diretamente, após assumir ou após
assumir e devolver à IA. Aos180dias de atividade de negócio, retirar todos os avisos
originais e posteriores de origem comprovada, depois cadastro e auditoria elegíveis.

**Acceptance Scenarios**:

1. **Given** um dos três históricos terminais conhecidos de um único encaminhamento
   manual à equipe, com aviso original e posterior para destinatários distintos,
   **When** cada aviso posterior corresponde a uma mensagem recebida comprovada
   processada no instante de criação desse aviso, antes de resolver o encaminhamento,
   e completa180dias de atividade de negócio, **Then** retira o conjunto integral.
2. **Given** aviso sem entrada comprovada, vínculo ou instante divergente, após a
   resolução, no futuro, de origem incerta ou conjunto fora do limite existente,
   **When** avalia, **Then** preserva todas as cópias, sem aceitar só o intervalo de datas.
3. **Given** entrada recebida antes e processada depois, ainda durante o mesmo
   encaminhamento, **When** produz um novo aviso e encerra o fluxo conhecido,
   **Then** pode provar a origem pelos instantes distintos, sem exigir que recebimento
   e processamento coincidam nem alterar a atividade de negócio.
4. **Given** avisos lidos, não lidos ou mistos, originais ou posteriores,
   **When** retira conteúdo, cadastro e auditoria elegíveis, **Then** conserva os mesmos
   mínimos, prazos, fatos únicos e observações anteriores, sem fabricar leitura.
5. **Given** impedimento, fonte adicional, leitura concorrente, falha, cancelamento,
   repetição ou escrita antiga, **When** opera, **Then** conserva a prova integral antes
   de aposentar qualquer identidade, autoridade atual e atomicidade, sem contagem duplicada.
6. **Given** manutenção e recibos singulares ou plurais anteriores,
   **When** muda a versão, **Then** preserva a história compatível e recusa reversão que
   exigiria distinguir a origem ausente dos mínimos, antes de alterar a estrutura.

### User Story 53 — Executar continuamente a sequência de descarte já elegível (Priority: P1)

Como responsável pela operação local, quero iniciar uma execução que acompanhe
continuamente os ciclos já disponíveis de conteúdo, cadastro e auditoria, para
que a retirada de conteúdo libere a avaliação cadastral e de auditoria sem precisar
acionar cada etapa manualmente a cada rodada.

**Why this priority**: a política aprovada exige descarte automático recuperável.
Os executores atuais já provam elegibilidade e confirmação individual; coordená-los
com progresso independente permite operar o ciclo existente sem criar novas regras.
**Independent Test**: iniciar explicitamente a sequência sobre dados locais elegíveis,
observar retirada de conteúdo, cadastro e auditorias nos próprios prazos, interromper,
reiniciar e repetir com outro executor concorrente sem remoção ou contagem duplicada.

**Acceptance Scenarios**:

1. **Given** dados locais elegíveis pelas provas existentes, **When** inicia uma rodada,
   **Then** avalia conteúdo, depois cadastro e depois auditoria, com resultados próprios;
   uma etapa posterior pode aproveitar a confirmação da anterior na mesma rodada,
   sem exigir que as três etapas sejam uma única transação indivisível.
2. **Given** conjuntos maiores que uma página, impedimentos ou dados que ainda não
   venceram, **When** permanece em execução, **Then** progride independentemente em
   cada etapa, volta a avaliar após completar a varredura e respeita o limite por etapa,
   sem descartar o que continua protegido ou prometer uma varredura global exclusiva.
3. **Given** parada solicitada ou cancelamento, **When** interrompe e reinicia,
   **Then** deixa somente confirmações individuais válidas e retoma pelo estado atual,
   sem repetir efeitos, perder história ou expor as identidades que percorreu.
4. **Given** falha de uma etapa, disputa ou dois executores simultâneos,
   **When** continua ou tenta novamente, **Then** conserva confirmações anteriores,
   impede estados parciais e duplicação de contagem e permite progresso das etapas
   independentes; falha não é apresentada como conclusão bem-sucedida.
5. **Given** apenas consulta de situação ou entrada/configuração inválida,
   **When** solicita a operação, **Then** a consulta não altera dados, a entrada inválida
   não inicia remoção e a saída contém somente contagens por etapa ou erro genérico,
   sem conteúdo, credenciais ou identificadores percorridos.
6. **Given** aplicação iniciada normalmente ou fontes ainda fora do recorte,
   **When** opera, **Then** a execução coordenada só começa por ação explícita do
   operador autorizado local, mantém as operações individuais e não ativa deploy,
   descarte físico, provedor, novos prazos ou retirada de dados ainda protegidos.

### User Story 54 — Retirar o histórico manual inteiro de um atendimento encerrado (Priority: P1)

Como responsável pela empresa, quero aplicar o prazo de retenção a todo o histórico
manual comprovado de um atendimento que passou por vários encaminhamentos,
transferências e reaberturas, sem conservar suas cópias só porque o controle teve
mais etapas que os fluxos curtos já conhecidos.

**Why this priority**: os controles atuais já produzem esses históricos e os avisos
de cada origem. Comprovar a sequência inteira permite retirar conteúdo, cadastro e
auditorias elegíveis com os mesmos prazos e sem ampliar autoridade de atendimento.
**Independent Test**: iniciar com abertura e primeiro encaminhamento manual, assumir,
transferir com encaminhamento ativo, devolver ou fechar, reabrir manualmente em IA,
encaminhar novamente e fechar. Aos180dias da atividade de negócio, comprovar o
conjunto inteiro, retirar suas cópias e depois cadastro e auditorias nos prazos próprios.

**Acceptance Scenarios**:

1. **Given** histórico que começa com abertura e encaminhamento manual inicial,
   contém apenas controles conhecidos e termina fechado, sem limpeza anterior dos
   encaminhamentos, **When** comprova toda a sequência e completa180dias da atividade
   de negócio, **Then** retira todos os encaminhamentos e avisos comprovados numa única
   retirada lógica, mesmo com várias assunções, transferências, devoluções e fechamentos.
2. **Given** conversa fechada em atendimento humano ou espera, **When** o operador
   a reabre explicitamente com novo modo IA, continua o controle conhecido e fecha,
   **Then** pode comprovar o histórico; reabertura em espera que cria encaminhamento
   automático ou transferência sem encaminhamento ativo permanecem protegidas.
3. **Given** transferência com encaminhamento ativo, **When** produz o aviso,
   **Then** ele pertence à mesma conversa e instante do fato, ao novo destinatário e
   à sua origem própria, sem mudar o destinatário original do encaminhamento nem
   conceder a ele leitura do aviso da outra pessoa.
4. **Given** avisos originais, posteriores de entrada recebida comprovada e de
   transferência, lidos, não lidos ou mistos, **When** avalia,
   **Then** comprova cada origem e destinatário e todo o conjunto relacionado; um
   comprovante parcial de um encaminhamento não permite retirar suas cópias antes
   de comprovar os avisos de todos os encaminhamentos dessa retirada.
5. **Given** encaminhamento resolvido antes de mensagens posteriores ou de outro
   encaminhamento, **When** comprova sua última entrada e resolução,
   **Then** usa a sequência e os instantes próprios; lacuna, vínculo ambíguo, empate
   temporal que altere a origem ou conjunto acima dos limites preserva tudo.
6. **Given** conteúdo retirado de todos os encaminhamentos, **When** retira o cadastro,
   **Then** mantém fatos únicos de controle e a contagem original, sem duplicar
   eventos que vários comprovantes referem nem reter as antigas raízes por conveniência.
7. **Given** fato de transferência ou encaminhamento com auditoria e impedimento
   anteriores, **When** continua o histórico, retira conteúdo e cadastro e depois
   avalia auditoria, **Then** o fato continua comprovável com observação original
   preservada, sem depender de avisos mutáveis ou papel atual e com12meses por fato.
8. **Given** reserva, captura, exportação, efeito, hold não liberado, fonte automática,
   desconhecida ou fora do recorte, **When** avalia,
   **Then** mantém todas as proteções e preserva o conjunto, sem remover só a parte fácil.
9. **Given** falha, cancelamento, disputa, repetição ou escrita antiga,
   **When** opera, **Then** confirma um único conjunto integral ou preserva a origem,
   impedindo restauração de qualquer testemunha ou identidade, exposição entre empresas
   e contagem anterior ao commit ou duplicada.
10. **Given** manutenção, histórias antigas compatíveis ou novo fato com observação
    anterior à retirada, **When** muda a versão, **Then** conserva o que é compatível e
    recusa reversão incompatível antes das mudanças, mesmo quando o histórico novo
    tem a mesma quantidade de etapas de um fluxo curto anterior.

### User Story 55 — Concluir retirada de conhecimento e limpeza local dos originais (Priority: P1)

Como operador local com acesso administrativo ao ambiente, quero iniciar uma única
operação que retire o conhecimento já elegível e conclua a limpeza dos originais
locais já autorizados, com resultado separado por etapa e retomada segura de falhas.

**Why this priority**: hoje as duas etapas precisam de comandos separados. Executar a
retirada lógica não comprova a remoção dos bytes, e uma falha precisa ser visível ao
operador mesmo quando outras retiradas avançam.
**Independent Test**: preparar um documento retirado com dois originais locais exclusivos,
completar o prazo atual e iniciar a operação. Confirmar retirada do conteúdo e limpeza
dos dois originais, com contagens próprias; repetir e reiniciar sem novo efeito.

**Acceptance Scenarios**:

1. **Given** conhecimento retirado que cumpre o prazo atual e tem dois originais
   exclusivos elegíveis, **When** o operador inicia uma rodada coordenada,
   **Then** confirma a retirada lógica antes de limpar os originais, informa cada
   resultado separadamente e conclui a limpeza comprovada sem uma segunda operação.
2. **Given** lotes pequenos e quantidades diferentes por etapa, **When** continua
   páginas ou reinicia, **Then** cada etapa avança por seu próprio progresso, volta
   ao início após seu fim e alcança todas as pendências sem repetir confirmação.
3. **Given** impedimento, prazo incompleto, captura, referência compartilhada ou
   retirada ainda não estabilizada, **When** executa, **Then** mantém as proteções e
   não autoriza a limpeza daquele original; pendências independentes antes autorizadas
   podem progredir pelos critérios existentes.
4. **Given** falha ao confirmar a retirada lógica de um documento, **When** continua
   a rodada, **Then** não limpa originais ainda sem autorização confirmada desse
   documento, preserva o progresso independente e encerra com falha informada.
5. **Given** bytes removidos mas confirmação da limpeza falha ou é cancelada,
   **When** retoma, **Then** o recibo continua pendente até confirmação válida, não há
   contagem falsa, os bytes não são regenerados e a confirmação pode ser recuperada.
6. **Given** dois operadores ou repetição da mesma pendência, **When** disputam a
   retirada, **Then** contam uma única confirmação por etapa e original, preservando
   as proteções atuais de leitura, isolamento e impossibilidade de restauração.
7. **Given** parada antes ou entre etapas, ou cancelamento durante uma delas,
   **When** encerra e reinicia, **Then** preserva confirmações anteriores e pendências
   recuperáveis, sem iniciar nova etapa após a parada nem confirmar trabalho cancelado.
8. **Given** consulta de estado, entrada inválida ou falha observada no processamento,
   **When** opera, **Then** a consulta não acessa nem modifica arquivos, o uso inválido
   não inicia retirada, a saída de resultados contém somente contagens e o encerramento
   distingue sucesso, falha e erro de uso sem expor conteúdo, caminhos ou credenciais.

### User Story 56 — Compor retiradas manuais sucessivas da mesma conversa (Priority: P1)

Como responsável pela empresa, quero que uma conversa reaberta em IA, encaminhada
manualmente outra vez e encerrada possa ter o novo conteúdo retirado no prazo próprio,
sem perder os comprovantes da retirada anterior nem conservar todo o cadastro por isso.

**Why this priority**: os produtores já permitem retomar atendimento após uma retirada.
Hoje esse segundo lote fica protegido porque a prova só abrange o primeiro corte.
Compor as provas permite concluir o ciclo sem recriar as cópias anteriormente apagadas.
**Independent Test**: retirar um primeiro histórico manual fechado, reabrir em IA,
adicionar conteúdo e novo encaminhamento, fechar e completar o prazo do novo trecho.
Retirar o segundo lote, comprovar os dois e concluir cadastro e auditorias nos prazos.

**Acceptance Scenarios**:

1. **Given** primeiro corte manual completo e nova reabertura em IA com ao menos
   uma mensagem ou nota nova, encaminhamento manual e fechamento, **When** o novo trecho completa180dias da própria atividade,
   **Then** retira suas cópias e preserva integralmente os comprovantes anteriores,
   mesmo sem nova entrada recebida antes do novo encaminhamento.
2. **Given** dois ou três cortes com novas entradas, avisos posteriores e transferências
   comprovadas em cada trecho, **When** avalia a sequência inteira conhecida,
   **Then** compõe os cortes completos e o trecho atual sem atribuir avisos, autores,
   resolução ou horários de um corte a outro nem refazer uma retirada anterior.
3. **Given** notas retiradas em cortes intermediários sem novos controles,
   **When** depois há novo encaminhamento manual e retirada completa,
   **Then** conserva essas provas e a atividade própria, sem duplicar testemunhas
   ou exigir que cada retirada de nota contenha um novo encaminhamento.
4. **Given** horário de entrada anterior já retirado mas comprovado pelo próprio
   histórico, **When** o novo encaminhamento ainda o usa como última entrada,
   **Then** aceita somente a prova íntegra e imutável correspondente; prova ausente,
   ambígua, de outro sujeito ou relógio incerto preserva todo o lote atual.
5. **Given** todos os cortes e conteúdos atuais completos, **When** retira o cadastro,
   **Then** mantém um único dono para cada fato de controle e a contagem original,
   sem depender de mensagens, encaminhamentos ou avisos já eliminados nem duplicar
   fatos relacionados por vários comprovantes.
6. **Given** auditoria e impedimento observados antes de um corte antigo,
   **When** há novos cortes, retirada cadastral e avaliação posterior de auditoria,
   **Then** conserva a observação original e o prazo de12meses de cada fato, sem
   reiniciar prazos pela composição, mesmo se o último corte é posterior ao aniversário.
7. **Given** proteção vigente, conjunto parcial, escrita antiga, falha, cancelamento
   ou dois operadores, **When** tenta retirar ou restaurar dados,
   **Then** preserva isolamento, autoridade atual e provas antigas, confirma somente
   o lote integral próprio e não permite restauração, contagem dupla ou retirada indevida.
8. **Given** forma anterior compatível, prova nova com vários cortes ou manutenção,
   **When** muda a versão, **Then** preserva o compatível e recusa reversão incapaz de
   representar os novos comprovantes antes de modificar história ou estrutura.

### User Story 57 — Retirar encaminhamento e avisos sem criar conteúdo (Priority: P1)

Como responsável pela empresa, quero que novos encaminhamentos e avisos de uma
conversa reaberta após retirada comprovada sejam retirados no prazo, mesmo sem
nova mensagem ou nota, sem ter que produzir conteúdo artificial para limpar dados.

**Why this priority**: o atendimento permite novo encaminhamento mesmo quando não
chegou outra mensagem. Esses dados não precisam ficar conservados só porque o lote
novo não tem texto de conversa; sua atividade e suas provas continuam obrigatórias.
**Independent Test**: retirar um primeiro corte manual com conteúdo; reabrir em IA,
encaminhar manualmente e fechar sem nova mensagem/nota; completar180dias do novo
fechamento, retirar somente as cópias novas e comprovar cadastro e auditoria.

**Acceptance Scenarios**:

1. **Given** corte manual anterior completo e nova reabertura em IA, encaminhamento
   manual e fechamento sem mensagem nem nota nova, **When** o novo lote completa
   180dias da própria atividade, **Then** retira todos os seus encaminhamentos e
   avisos comprovados sem criar ou reconstruir conteúdo e preserva os recibos antigos.
2. **Given** dois novos lotes sucessivos sem mensagem após o corte inicial,
   **When** cada lote completa seu prazo, **Then** comprova cada retirada própria,
   mesmo sem avanço no total de mensagens, sem confundir revisões de atendimento.
3. **Given** retirada sem mensagem, notas posteriores e depois novo corte com
   mensagem, **When** executa a retenção, **Then** admite a sequência conhecida
   preservando cada fronteira e mantém notas sem atribuir testemunhas duplicadas.
4. **Given** ausência de conteúdo mas encaminhamento/avisos incompletos, atividade
   incerta, vínculo indevido, história desconhecida ou falta de corte anterior,
   **When** avalia a retirada, **Then** ausência de mensagem não basta para autorizar
   exclusão e não confirma recibo vazio nem reutiliza o anterior para fontes novas.
5. **Given** cortes com e sem mensagem concluídos, **When** retira o cadastro e
   avalia auditoria, **Then** preserva um único dono por fato, contagens verdadeiras,
   observação histórica e12meses próprios, sem reiniciar prazo ou conservar texto.
6. **Given** lote sem mensagem elegível, **When** o processo atual procura trabalho
   e consulta contagens, **Then** reconhece o lote, confirma somente após a transação
   e repete sem novo recibo ou contagem dupla, sem expor conteúdo ou referências.
7. **Given** hold, reserva, captura, exportação, efeito pendente, escrita antiga,
   falha, cancelamento ou dois operadores, **When** tenta retirar o lote ou cadastro,
   **Then** mantém as proteções e provas anteriores, sem confirmação parcial,
   restauração, exposição entre empresas ou autorização baseada em sessão vencida.
8. **Given** histórias anteriores compatíveis ou comprovantes sem mensagem novos,
   **When** aplica manutenção, **Then** preserva o compatível e recusa reversão que
   não representa as novas fronteiras antes de alterar estrutura ou evidência.

### User Story 58 — Retirar conversa após cancelamento de IA comprovado (Priority: P1)

Como responsável pela empresa, quero que textos de uma conversa encerrada possam
ser retirados no prazo mesmo quando houve uma tentativa de IA cancelada por mudança
do atendimento, desde que suas cópias já tenham sido minimizadas e nenhum efeito
tenha sido gerado, preservando o recibo que impede repetir o processamento.

**Why this priority**: assumir uma conversa durante a geração pode cancelar a
resposta. As cópias internas têm seus próprios prazos de30dias, mas a tentativa
cancelada ainda impede retirar a conversa aos180dias. Provar esse caso sem efeitos
permite cumprir o prazo sem apagar evidência nem liberar turnos incertos.
**Independent Test**: receber entrada, iniciar tentativa, assumir durante a geração
e fechar; comprovar cancelamento por mudança do contexto e nenhum envio/encaminhamento/
pedido. Minimizar entrada e resultado nos marcos próprios, completar180dias da
atividade e retirar texto/inbox, conservando recibo, replay e cadastro protegido.

**Acceptance Scenarios**:

1. **Given** conversa encerrada e todas as tentativas pertinentes canceladas por
   mudança do atendimento, sem efeitos e com entrada/resultado minimizados nos seus
   marcos30dias, **When** completa180dias da atividade comprovada, **Then** retira
   somente as cópias de conversa elegíveis, preservando recibos e demais dados.
2. **Given** falta de uma das minimizações, marco futuro, prova incompleta ou prazo
   da conversa não vencido, **When** tenta retirar conteúdo, **Then** não antecipa
   exclusão; minimização tardia permite retirar depois, sem teto artificial no180ºdia.
3. **Given** outro estado de tentativa, causa de cancelamento, efeito, origem
   ambígua ou vínculo indevido, **When** avalia a conversa, **Then** continua protegida,
   mesmo que outro turno no mesmo atendimento já seja elegível.
4. **Given** impedimento individual, reserva, exportação ou trabalho pendente,
   **When** avalia a retirada, **Then** mantém a proteção e o conteúdo necessário;
   revisão vencida de impedimento não o libera automaticamente.
5. **Given** conversa com texto retirado e recibo preservado, **When** repete o
   gatilho original ou consulta o turno com autorização atual, **Then** reconhece
   a tentativa anterior sem recriar entrada, texto, geração ou efeito eliminado,
   sem divulgar conteúdo minimizado nem dados de outra empresa.
6. **Given** tentativa de nova captura sobre mensagem já retirada, operação parcial,
   escrita antiga, falha, cancelamento ou dois operadores, **When** tenta criar,
   retirar ou restaurar dados, **Then** mantém as provas, confirma só o conjunto
   integral e impede restauração, perda de recibo ou contagem dupla.
7. **Given** versões de armazenamento compatíveis ou mensagem original já retirada,
   **When** realiza manutenção, **Then** preserva o compatível e recusa reversão que
   perderia o vínculo de evidência antes de modificar estrutura ou história.
8. **Given** conteúdo retirado no novo caso, **When** avalia cadastro e auditoria,
   **Then** mantém suas proteções e contratos atuais; o ganho não declara eliminação
   cadastral, de efeitos de IA/despacho, cópias externas ou validação de fornecedor.

### User Story 59 — Retirar cadastro após cancelamento comprovado sem perder evidência (Priority: P1)

Como responsável pela empresa, quero retirar os dados cadastrais de contatos cuja
conversa já teve o conteúdo eliminado e cujas tentativas canceladas estão comprovadas,
sem perder a prova técnica que impede repetir o processamento ou recuperar conteúdo.

**Why this priority**: o conteúdo já pode sair após cancelamento sem efeitos, mas os
vínculos restantes da tentativa ainda conservam o cadastro. Comprovar a coorte inteira
permite cumprir a política aprovada sem apagar os recibos nem preservar vínculo
reversível com os cadastros por conveniência.
**Independent Test**: produzir cancelamento sem efeitos, minimizar entrada e resultado,
retirar conteúdo no prazo e executar retirada cadastral elegível; comprovar ausência
dos três cadastros e de seus vínculos no recibo, identidade técnica preservada e evento
antigo sem novo efeito. Nova entrada genuína segue um atendimento independente.

**Acceptance Scenarios**:

1. **Given** conteúdo retirado e todos os turnos pertinentes cancelados por mudança
   de contexto, sem efeitos e com as duas minimizações comprovadas, **When** o cadastro
   vence o prazo aprovado e não há outro impedimento, **Then** retira contato,
   identidade de canal e conversa, preservando a mesma evidência técnica desvinculada.
2. **Given** vários turnos ou cortes completos do mesmo sujeito, **When** avalia a
   retirada, **Then** exige prova de todos e não reutiliza um turno elegível para
   liberar tentativa incerta, fonte indevida ou conteúdo ainda presente.
3. **Given** falta de minimização, marco futuro, prazo não vencido, efeito, trabalho
   pendente, reserva, exportação ou impedimento ativo, **When** avalia a retirada,
   **Then** conserva o conjunto; revisão vencida de impedimento não o encerra e
   minimização tardia comprovada não reinicia nem limita o prazo cadastral.
4. **Given** cadastro retirado com sua prova técnica preservada, **When** repete a
   entrada antiga ou sua execução, **Then** não recria cadastro, conteúdo, geração ou
   efeito. Uma entrada genuinamente nova pode iniciar atendimento independente sem
   recuperar os antigos vínculos ou usar conteúdo já eliminado.
5. **Given** tentativa desvinculada, **When** consulta atendimentos com autorização
   atual ou tenta alterar sua retenção pelo cadastro antigo, **Then** não devolve
   cadastro fictício nem conteúdo minimizado e não admite novo impedimento sobre
   sujeito apagado; provas e impedimentos já liberados continuam preservados.
6. **Given** falha, cancelamento, operação parcial, escrita antiga ou dois operadores,
   **When** retira ou tenta restaurar o conjunto, **Then** confirma somente o estado
   integral, conserva a evidência e permite recuperação sem contagem dupla.
7. **Given** operação local independente ou manutenção compatível, **When** inicializa
   sem processo web ou troca versão de armazenamento, **Then** as dependências reais
   das operações atuais estão completas e as provas compatíveis permanecem; uma
   reversão incapaz de representar recibo desvinculado é recusada antes de mudanças.
8. **Given** o novo caso elegível, **When** registra o resultado, **Then** distingue
   retirada cadastral local de validação de fornecedor, auditoria ou cópia externa,
   mantendo política, autoridade e demais exclusões já aprovadas.

### User Story 60 — Retirar conteúdo de respostas automáticas com entrega comprovada (Priority: P1)

Como responsável pela empresa, quero retirar no prazo os textos de atendimentos com
respostas automáticas entregues ou lidas, preservando a prova da tentativa e da entrega
sem conservar o conteúdo nem atribuir autoria humana a uma resposta automática.

**Why this priority**: o caso cancelado já permite retirar conteúdo, mas a resposta
automática entregue ainda conserva textos depois das minimizações internas. Respostas
fundamentadas, textos de política e consultas de disponibilidade somente de leitura
compartilham transporte e podem ser tratados juntos quando não geraram pedido ou
encaminhamento e toda a origem está comprovada.
**Independent Test**: produzir cada família de resposta, confirmar entrega ou leitura,
fechar o atendimento, minimizar entrada e resultado nos marcos de30dias e completar
180dias da atividade pertinente; retirar os originais e preservar recibos, replay,
estado registrado da entrega e cadastro necessário à validação dos callbacks.

**Acceptance Scenarios**:

1. **Given** resposta fundamentada, texto autorizado de política ou consulta de
   disponibilidade somente de leitura, sem pedido ou encaminhamento, com entrega ou
   leitura comprovada e duas minimizações concluídas, **When** vence180dias da
   atividade pertinente e a conversa está elegível, **Then** retira conjuntamente
   os originais de entrada e resposta e conserva as provas técnicas de origem e entrega.
2. **Given** entrega apenas aceita, incerta, pendente, falha, callback ausente ou
   contraditório, outro estado ou origem não comprovada, **When** avalia a retirada,
   **Then** protege o conjunto, sem inferir entrega nem transformar origem automática
   em autoria humana para aproveitar uma prova diferente.
3. **Given** marcos futuros, prazo não vencido ou minimização tardia, **When** avalia
   a elegibilidade com o instante explícito da operação, **Then** não antecipa retirada
   nem reinicia o prazo por limpeza; observações de transporte mantêm seus tempos reais.
4. **Given** mais de uma tentativa ou conteúdo misto já admitido no atendimento,
   **When** prepara a retirada, **Then** exige cobertura integral antes da primeira
   alteração; um recibo elegível não libera outra captura, efeito ou vínculo incerto.
5. **Given** textos retirados e recibos preservados, **When** repete tentativa, envio
   ou callback, ou tenta atribuir nova saída sobre original retirado, **Then** não
   recria conteúdo, geração ou efeito e continua validando destinatário e origem
   pelos contratos existentes, com cadastro preservado.
6. **Given** consulta autorizada atual após a retirada, **When** lê a tentativa,
   **Then** recebe o estado de entrega ou leitura registrado e comprovado, sem corpo,
   cópia de fonte ou mensagem fictícia, respeitando revogação e isolamento entre empresas.
7. **Given** impedimento, reserva, exportação, disputa, escrita antiga, falha,
   cancelamento ou dois operadores, **When** avalia ou executa a retirada, **Then**
   mantém as proteções, confirma só o conjunto completo e recupera sem contagem dupla;
   mudanças posteriores não apagam uma prova histórica já concluída.
8. **Given** versões e atendimentos anteriores compatíveis ou novo recibo de saída
   já sem original, **When** realiza manutenção e documenta o resultado, **Then**
   conserva o compatível e recusa reversão incapaz de representar a evidência antes
   de mudanças, sem declarar retirada cadastral, fornecedor real ou cópia externa.

### User Story 61 — Retirar conteúdo de respostas automáticas com falha ou cancelamento comprovado (Priority: P1)

Como responsável pela empresa, quero retirar os textos de respostas automáticas
que terminaram em cancelamento ou rejeição/falha definitiva, sem confundir falha
com entrega nem apagar a prova de um envio cujo resultado continua incerto.

**Why this priority**: o mesmo atendimento pode terminar antes do envio, receber
rejeição definitiva ou ter falha/cancelamento confirmado pelo transporte. Os três
caminhos têm produtores identificados e compartilham os prazos aprovados; tratá-los
juntos evita conservar conteúdo sem necessidade e preserva as diferenças de prova.
**Independent Test**: produzir cada desfecho nas famílias já admitidas de resposta,
comprovar tentativa e resultado, fechar, minimizar entrada/resultado nos dois marcos
30dias e completar180dias da atividade pertinente; retirar entrada e saída sem
repetir envio ou converter ausência legítima de confirmação em entrega comprovada.

**Acceptance Scenarios**:

1. **Given** resposta de modelo, política ou disponibilidade somente de leitura,
   sem pedido nem encaminhamento, cancelada definitivamente antes do envio, **When**
   comprova a origem, a conclusão do trabalho e os prazos, **Then** retira entrada e
   resposta e preserva o cancelamento sem criar identificador de envio inexistente.
2. **Given** a mesma origem com rejeição síncrona definitiva ou falha/cancelamento
   confirmado pelo transporte, **When** vence o prazo com todas as provas próprias,
   **Then** retira os textos e conserva o resultado efetivo e a presença ou ausência
   real de confirmação, sem apresentá-lo como entrega ou leitura.
3. **Given** timeout, resultado incerto, trabalho ainda pendente, causa desconhecida,
   confirmação conflitante ou vínculo ausente/ambíguo, **When** avalia a retirada,
   **Then** protege o atendimento inteiro sem presumir que uma falha impediu o envio.
4. **Given** marcos futuros, atividade de transporte posterior, prazo não vencido ou
   limpeza tardia, **When** avalia com o instante explícito da operação, **Then**
   respeita os tempos reais, não antecipa retirada nem reinicia prazo por limpeza.
5. **Given** vários desfechos ou conteúdo misto admitido no mesmo atendimento,
   **When** prepara a retirada, **Then** exige cobertura integral antes da primeira
   alteração e confirma o conjunto uma só vez sob disputa, falha ou cancelamento.
6. **Given** conteúdo retirado e prova terminal preservada, **When** repete a
   tentativa, o envio, o callback ou uma escrita antiga, **Then** não recria texto
   nem efeito; callbacks continuam verificando origem e destinatário pelos contratos
   atuais, sem aceitar confirmação nova para tentativa sem envio confirmado.
7. **Given** consulta atualmente autorizada após retirada, **When** lê a tentativa,
   **Then** recebe o desfecho registrado sem corpo ou mensagem fictícia, respeitando
   isolamento, revogação e impedimentos novos sem apagar fatos históricos concluídos.
8. **Given** dados anteriores compatíveis ou histórico novo já sem originais,
   **When** realiza manutenção, **Then** conserva o compatível e recusa reversão
   incapaz de representar a prova antes de mudar estrutura ou história; documenta
   os limites sem declarar retirada cadastral, provedor real ou cópia externa.

### User Story 62 — Retirar auditorias comprovadas de turnos desvinculados (Priority: P1)

Como responsável pela empresa, quero cumprir o prazo das auditorias de minimização
e de criação e liberação dos impedimentos de turnos já desvinculados, preservando
os recibos técnicos e recusando registros cuja origem ou término não estejam provados.

**Why this priority**: os registros dos turnos cancelados e de seus impedimentos
continuam guardados depois da retirada comprovada do cadastro. Os produtores já
identificados permitem tratar as três famílias juntas, aplicando os12meses aprovados
sem conservar dados indefinidamente nem perder a prova técnica de retirada.
**Independent Test**: produzir as auditorias reais de minimização e de impedimento,
comprovar o turno cancelado sem efeitos e sua desvinculação concluída, atingir o
aniversário de12meses de cada fato e retirar só as auditorias vencidas, preservando
turno, impedimento liberado, recibos e replays.

**Acceptance Scenarios**:

1. **Given** auditoria própria de minimização da entrada, do resultado ou de ambos,
   de turno cancelado por mudança de contexto e já desvinculado sem efeitos, **When**
   completa12meses do próprio fato com toda a origem e o término provados, **Then**
   retira a auditoria e mantém os marcadores, recibos e a prova técnica do turno.
2. **Given** auditorias próprias de criação e liberação do impedimento desse turno,
   **When** cada uma vence seu prazo e o conjunto tem término comprovado, **Then**
   retira cada fato elegível sem inventar uma identidade de pessoa para o operador
   nem exigir que o responsável continue ativo para provar a operação passada.
3. **Given** fato já identificável antes da liberação ou desvinculação final,
   **When** precisa protegê-lo por impedimento de auditoria, **Then** reconhece a
   origem sem confundi-la com término, e mantém a retirada bloqueada até as condições
   de encerramento e os prazos estarem efetivamente cumpridos.
4. **Given** etapas de minimização em momentos diferentes, auditorias irmãs já
   retiradas ou mais de um turno na coorte, **When** comprova um fato elegível,
   **Then** usa sua própria origem e mantém as provas independentes sem exigir que
   os registros irmãos continuem guardados nem reiniciar prazo pela desvinculação.
5. **Given** outro estado ou causa, origem ambígua, dado extra, relógio futuro,
   impedimento ativo ou conjunto ainda incompleto, **When** avalia a auditoria,
   **Then** preserva tudo sem inferir validade de ausência de dados ou de expiração.
6. **Given** prazo vencido e retirada elegível, **When** ocorre disputa, erro,
   cancelamento ou repetição, **Then** mantém a operação atômica, registra só a
   confirmação e conserva o replay e as proteções contra restauração de auditoria.
7. **Given** auditoria retirada, **When** consulta ou repete a administração dos
   recibos e impedimentos já liberados, **Then** preserva o fato original e a
   autoridade atual exigida, sem recriar cadastro, texto, auditoria ou nova associação.
8. **Given** trilhas anteriores compatíveis ou histórico novo já retirado, **When**
   realiza manutenção e registra a entrega, **Then** conserva o compatível e recusa
   reversão incapaz de representar a prova antes de mudanças, sem declarar término
   de dados fiscais, cópias externas, provedor real ou produção.

### User Story 63 — Retirar cadastro após resposta sem identificador de envio (Priority: P1)

Como responsável pela empresa, quero retirar o cadastro vencido quando todas as
respostas automáticas têm cancelamento antes do envio ou rejeição definitiva
comprovados, conservando os recibos técnicos e impedindo reenvio ou restauração.

**Why this priority**: o conteúdo dessas respostas já pode ter sido retirado. A prova
própria de que não existe mensagem aceita pelo provedor permite completar a retirada
cadastral aprovada sem conservar contatos indefinidamente ou ampliar permissões.
**Independent Test**: produzir respostas automáticas sem efeitos comerciais, cancelar
antes do envio ou obter rejeição definitiva sem identificador de mensagem, minimizar
entrada e resultado nos prazos, retirar conteúdo vencido e depois cadastro. Confirmar
que os mesmos recibos permanecem válidos e nenhum replay envia ou restaura dados.

**Acceptance Scenarios**:

1. **Given** resposta automática de modelo, política ou disponibilidade somente para
   consulta, cancelada antes do envio ou rejeitada definitivamente sem identificador
   de mensagem, **When** ambas as minimizações e a retirada de conteúdo vencido estão
   comprovadas e a coorte inteira é elegível, **Then** retira o cadastro no executor
   existente mantendo os mesmos recibos técnicos e seus fatos originais.
2. **Given** turnos e tentativas com prova própria preservada, **When** o cadastro é
   retirado, **Then** remove as associações ao contato e à conversa sem criar cópia,
   mapa, telefone, hash ou nova identidade para permitir consultas futuras.
3. **Given** recibos já desvinculados, **When** repete o processamento técnico ou tenta
   consultar, executar ou restaurar um turno antigo, **Then** não envia mensagem,
   recria cadastro ou fabrica contexto válido; consultas protegidas continuam a
   exigir a autoridade atual e respeitar os estados de retirada.
4. **Given** tentativa com identificador de mensagem, resultado incerto, motivo não
   admitido, efeito comercial, coorte mista, relógio futuro ou prova incompleta,
   **When** avalia a retirada cadastral, **Then** preserva o conjunto sem inferir
   ausência de aceitação pelo provedor de uma simples ausência de dados.
5. **Given** impedimento vigente ou já liberado de um turno da coorte, **When** avalia
   retirada ou repete sua liberação após a desvinculação, **Then** o vigente continua
   bloqueando e o liberado conserva o primeiro responsável e instante sem fato novo.
6. **Given** retirada elegível, **When** ocorre erro, cancelamento, disputa ou escrita
   baseada em estado antigo, **Then** a operação é atômica, recusa restauração e
   conta somente a confirmação, permitindo repetição segura depois da falha.
7. **Given** auditorias e recibos existentes, **When** conclui retirada e seus replays,
   **Then** preserva a prova técnica sem depender da permanência de auditoria irmã,
   de configuração atual ou de recálculo que invalide um fato concluído.
8. **Given** histórico anterior compatível ou novo histórico desvinculado, **When**
   realiza manutenção e documenta o resultado, **Then** preserva o compatível e
   recusa reversão incapaz de representar o novo histórico antes de alterar dados,
   mantendo as decisões externas pendentes explícitas.

### Edge Cases

- US63: ausência de identificador por si só não prova que não houve aceitação.
  Cancelamento antes do envio e rejeição definitiva tipada têm provas diferentes;
  incerteza continua protegida. Uma única tentativa com identificador ou origem
  desconhecida impede liberar a coorte cadastral. Revisão vencida não expira impedimento.


- US62: comprovar a origem não significa que o responsável ou o turno já terminou.
  Cada auditoria tem o próprio aniversário de12meses UTC; liberação, desvinculação ou
  retirada tardia de registro irmão não alteram esse prazo. Minimizações em etapas
  geram fatos distintos. Ausência de outra auditoria não invalida prova técnica própria.


- US61: ausência de confirmação só é legítima quando o próprio produtor comprova
  cancelamento antes do envio ou rejeição definitiva. Não inventar identificador
  para preencher recibo, inferir entrega de erro HTTP nem liberar timeout/5xx/resultado
  incerto. Um desfecho válido não libera outra captura. Impedimento posterior protege
  nova retirada, sem reescrever o fato histórico; cadastro e callbackTo permanecem.


- US60: aceitação do envio não comprova entrega. Entrada e saída pertencem ao próprio
  corte; ausência de uma não prova a outra. Consulta de disponibilidade só de leitura
  não se confunde com coleta ou criação de pedido. Recibo já concluído não perde o
  fato de entrega por configuração ou impedimento posterior, que protege nova retirada.
  O cadastro permanece para validar destinatário de callback; retirada cadastral de
  despachos e cópias externas continuam fora deste recorte.

- US59: recibo desvinculado não é um cadastro vazio e não autoriza nova captura,
  novo impedimento ou restauração. Um turno incerto protege a coorte inteira; conteúdo
  retirado depois do prazo original só permite retirada cadastral quando sua prova
  existe no instante da avaliação. Entrada antiga e entrada genuinamente nova têm
  resultados distintos sem preservar novo mapa dos cadastros anteriores.

- US58: minimização pode acontecer depois do180ºdia e habilitar retirada posterior.
  Um turno elegível não libera outro incerto na mesma conversa. Falta de original
  não permite criar nova captura ou apagar o recibo. Retirada do conteúdo não remove
  os vínculos cadastrais restantes nem autoriza turnos com resposta ou efeito gerado.

- US57: dois lotes sem mensagem compartilham a posição de conteúdo mas têm novos
  controles próprios. Nota posterior pode avançar conteúdo sem mudar o último controle.
  Primeiro lote sem corte anterior, controles sem novo encaminhamento, origem automática,
  vínculo incerto ou ausência de avisos não ganham autorização pela falta de mensagens.

- US56: um novo encaminhamento pode nascer sem nova mensagem e usar horário antigo
  já comprovado. Retiradas somente de notas podem compartilhar a mesma revisão de
  controle sem ganhar testemunhas duplicadas. Controle posterior sem novo corte manual
  completo, fonte automática, orçamento excedido ou prova incompleta continuam protegidos.
  Um fato antigo pode completar12meses enquanto o cadastro ainda precisa permanecer.

- US55: a etapa lógica pode chegar ao fim antes da física; uma falha de documento não
  invalida uma autorização antiga independente. Ausência do arquivo depois de uma
  limpeza interrompida não equivale a recibo confirmado nem autoriza regeneração.
  Uma falha observada continua refletida no encerramento, mesmo após rodada posterior
  bem-sucedida. Importar a aplicação não inicia essa operação administrativa.

- US54: dois encaminhamentos podem parecer iguais por data, motivo ou destinatário;
  a ligação precisa ser única. O responsável da conversa após transferência não
  substitui o alvo original do encaminhamento. Um aviso de transferência tem origem
  própria. Reabertura é admitida pelo novo modo IA, mesmo se o modo fechado era humano.
  Impedimento de auditoria pode preceder a retirada e continuar válido após mais controles.

- US53: uma etapa pode terminar a página antes das demais, falhar na busca de candidatos
  ou parar durante um candidato. Reinício não recupera um cursor global exclusivo;
  reavalia dados atuais e os comprovantes impedem repetir retiradas. A consulta de
  situação e a inicialização normal da aplicação não iniciam o trabalho de remoção.

- US52: recebimento e processamento são fatos distintos; uma entrada anterior pode
  ser processada durante o encaminhamento. Um aviso após sua resolução não pertence
  à mesma janela só porque a conversa fechou depois. Origem ausente ou instante
  semelhante sem correspondência comprovada protege todo o conjunto.

- US51: o conjunto inclui todo aviso ligado à conversa ou ao encaminhamento, inclusive
  vínculo divergente; um comprovante parcial não pode diminuir o conjunto a provar.
  Avisos lidos/não lidos mistos não alteram atividade de negócio; vários comprovantes
  do mesmo fato não criam vários fatos; dois fatos reais semelhantes continuam ambíguos.

- US50: aviso original não lido não é entrega externa pendente; primeira leitura disputa
  com retirada; timestamp de leitura ausente deve continuar ausente até a remoção;
  estado não lido com datas alteradas é incerto; o comprovante mínimo posterior não
  permite distinguir se houve leitura para autorizar uma reversão da manutenção.

- US49: alvo ausente não significa destinatário desconhecido; única notificação deve
  existir desde a criação. Nova entrada pode notificar membro incluído depois e
  bloquear conteúdo, mantendo válido o impedimento de auditoria anterior; manutenção
  deve reconhecer essa história antes e depois da retirada de conteúdo/cadastro.

- US48: responsável atual e destinatário diferentes; leitura por quem assumiu negada;
  resolução por gestor distinto; história opaca com autores desativados; manutenção
  distingue assunção diferente da antiga igualdade, sem dados adicionais no comprovante.

- US47: encaminhamento resolvido na devolução antes do encerramento; autores distintos;
  leitura antes/depois do fechamento; auditoria de devolução já retirada legitimamente;
  cronologia divergente, revisão extra, escrita antiga e manutenção com história v5.

- US46: primeira leitura depois do fechamento ou do dia180; leitura futura; repetição
  sem novo prazo; avaliação que começou antes da leitura; impede ou libera durante
  espera; retirada cadastral/auditoria posterior e manutenção sem informação de timing.

- US45: aniversário e ano bissexto; manual vivo ainda necessário para retirada do
  cadastro; impedimento anterior à opacificação; revisão vencida; outra auditoria já
  retirada; autoria histórica desativada; detalhe duplicado/escapado; sujeito ambíguo.

- US44: limpeza terminal ainda ligada ao cadastro; comprovante próprio em história
  opaca; evento técnico confundido com conversa viva; reentrega e escrita antiga; papel
  histórico alterado; auditoria já retirada; referência ambígua; falha ao mover testemunhos.

- US43: razão livre duplicada no evento; notificação lida após fechamento; múltiplos
  destinatários; handoff automático/reabertura; fonte omitida; snapshot antigo; revisão
  futura de controle após um epoch anterior; falha na confirmação e retry concorrente.

- US42: metadados entre dois carregamentos; datas diferentes na primeira utilização e
  na reutilização de cada original; proteção em apenas um arquivo; confirmação parcial
  física; fonte não registrada; cursor no meio do documento; história anterior preservada.

- US41: revisão de metadados depois da criação do original; versão anterior publicada e
  substituída; versão pronta sem história completa; lacuna de versão; duas fontes físicas;
  arquivo compartilhado com outro documento; prova parcial do conjunto e retomada de expurgo.

- US40: alteração de metadados que compartilha original; versão incompleta; limpeza vetorial
  incerta; original ausente sem prova; lease admitido; escritor com estado antigo; falha
  após unlink ou antes do commit; staging atribuível; status lógico confundido com purga.

- US39: aniversário bissexto; recibo de auditoria anterior à retirada cadastral; prova
  opaca incompleta; duplicata de fato ou chave JSON; revisão vencida; estado antigo e
  falha de confirmação após aposentar a chave técnica.

- US38: original pendente ou ausente sem confirmação; múltiplos recibos com um incerto;
  auditoria duplicada/desconhecida; worker antigo; vínculos parcialmente remapeados;
  hold liberado sem reset; falha no commit após mudança das referências.

- US37: fim de mês/ano bissexto; autoria humana e sistêmica; conversa alterada após o fato;
  política histórica sem testemunha; referência opaca sem prova; impedimento pai não liberado;
  revisão vencida; JSON duplicado/escapado e falha de confirmação durante concorrência.

- US36: identificação antiga derivável do telefone; contato que volta após retirada;
  evento antigo já em memória; cadastro ou inbox que muda durante lock; auditoria sujeita
  a hold; duas identidades, duas conversas, mesmo telefone em outra empresa; tentativa de
  guardar mapa reversível em recibo, log, outbox ou campo desconhecido.

- US35: entrega sem testemunha terminal, callback antigo ou duplicado, texto com Unicode,
  chave retirada reutilizada em outro tipo de envio, callback de SID/conta/conexão errados,
  mensagem em memória, falha no commit e nova mensagem legítima após a retirada.

- US34: aniversário em ano bissexto; canal ativo ou reconfigurado, ator com outro vínculo,
  alvo homônimo de outra categoria, detalhes inválidos ou extras, futuro, hold em revisão
  vencida, lock concorrente, rollback e reversão após criação de evidência de retirada.

- US33: múltiplos anexos, File compartilhado/lease ativo, download pronto com evento ainda
  emtrânsito, descritor divergente, leitura antiga, staging hardlinked, ausência de bytes
  emretry e falha de confirmação depois do unlink. Preservar desconhecido; não adotarTTL
  de cadastro deFile nem ampliar política de arquivos sem origem temporal comprovada.

- US30: dois formatos de resource/updated,arquivo antigo de mídia já trocado,objeto ainda
  ativo,autoria atualmente desativada,mesmo UUID em outra categoria e casts malformados.

- US29: papel alterado ainda permitido,logo para membro ativo,arquivo sem referências
  alterado durante a leitura,erro na segunda consulta e isolamento padrão diferente.

- US28: referência arquivada/terminal ainda presente, referência confirmada durante espera,
  mudança sem efeito, arquivo distinto e histórico já indisponível antes da instalação.

- US27: associação antiga sem troca de ponteiro,desvinculação opcional,estado alterado
  durante espera,finalidade incompatível e cancelamento antes de confirmar novo vínculo.

- US26: conexão do coletor perdida após observar ausência;retry do mesmo inode;conexão
  do escritor perdida com I/O ativo;objeto recriado fresco;ordem de lote entre coletores;
  autoridade alterada enquanto espera;contexto com observação antiga;objeto jáausente.

- US25: fluxo contínuo de leitores após intenção de revogação;mais waiters quetrabalhadores;
  processos distintos;cancel antes de receber descritor;escrita antiga após revogação;
  delete/retry determinístico;temporário legado sem origem;symlink em controleprivado.

- US24: cancelamento repetido/timeout;erro tardio da operação;consumidor aguardando bytes;
  leitura normal e arquivos ausentes/symlinks;nenhum reconhecimento prematuro do término.

- US23: espera por arquivo alterado;falha após captura ou confirmação;proteção repetida
  e concorrente por cópia;outra cópia/empresa;limpeza anterior à admissão;limpeza física
  sem confirmação;proteções de código antigo não presumidas;manutenção com referências ativas.

- US22: cancelamento repetido; encerramento com leitura em andamento; erro durante
  aquisição de recursos; fila de limpezas maior que o número de trabalhadores; processo
  atrasado após selagem; erro de leitura sem ZIP parcial; proteção por cópia independente.

- US21: cópia nunca publicada; limpeza após I/O sem COMMIT; claim perdido; watchdog
  pendente; tentativa antiga; recibo anterior a PURGED; UUID coincidente entre categorias.

- US20:parentativo/revisãovencida;release tardio;recibo anterioraorelease;fonte original
  ausente;holdsobre audit deoutrohold;autorreferência;Clockavançandoentre mutação eaudit.

- US19: aniversário bissexto;±1µs;evento anterior à concessão/futuro;concessão expirada
  mas não revogada;hold vencido/sobreposto;replay entre empresas;falha no COMMIT e
  restauração por transação antiga;auditoria de suporte sem concessão canônica.

- US18: nota interna posterior à última mensagem externa; conversa criada ao processar
  recebimento anterior; fatos futuros/ausentes; estado corrente sem marco de controle;
  cache atualizado sem atividade; reserva cancelada ou com estadia prevista já passada;
  vínculos indiretos/ambíguos; fontes indisponíveis; autoridade alterada durante espera.

- Repetição depois de perda da resposta não pode duplicar intenção ou auditoria.
- Exportação e encerramento não se anulam nem implicam a execução um do outro.
- Pedido de outra empresa e identidade sem vínculo não revelam sua existência.
- Campos tentando informar autoria, estado, prazo, destinatário ou empresa não são aceitos.
- Pedidos não contêm motivo livre, documentos, mensagens, credenciais ou anexos.
- A corrida com transferência de proprietário usa a autorização vigente ao confirmar
  a operação; não pode criar pedido depois de a transferência já ter sido confirmada.
- Item inativo ou futuro pode ser investigado quando pertence à pousada ativa concedida;
  sua consulta não altera estado, preço, capacidade ou agenda.
- A referência de item não permite selecionar campos, ampliar categoria ou trocar a pousada.
- Consultar uma reserva não expande contato, conversa, solicitação de origem, catálogo,
  comunicações ou histórico de revisões; referências permanecem identificadores.

- A versão deve pertencer ao documento indicado e ter pousada explícita; não inferir
  escopo por título, arquivo compartilhado, recurso citado ou documento publicado global.
- O documento pode ter versões em pousadas diferentes; autorizar uma versão não autoriza
  consultar as demais nem expandir seu arquivo ou histórico de publicação.

- Canal sem pousada não herda o consentimento de uma unidade da empresa.
- Conexão desconectada mais recente substitui a anterior no diagnóstico; a consulta não
  seleciona a conexão antiga para simular que o canal continua conectado.
- O estado registrado e as datas de verificação não prometem funcionamento atual no
  fornecedor, coexistência de aplicativo ou importação de histórico.

- A conversa não declara pousada diretamente; a origem no canal deve ser comprovada
  pelo módulo dono. Canal global não herda consentimento de uma pousada.
- Uma mensagem indicada deve pertencer à conversa autorizada e, quando trouxer canal,
  manter a mesma origem; o identificador isolado não seleciona outra conversa.
- Texto de nota interna ou legenda é dado de negócio da mensagem concedida. Referência
  privada de mídia não é texto de negócio e nunca vira link ou autorização de download.

## Requirements

### Functional Requirements

- **FR-001**: Permitir somente ao proprietário atual, ativo e verificado, solicitar
  exportação ou encerramento no escopo da empresa habilitada pelas regras atuais.
- **FR-002**: Persistir comprovante com identificador, empresa, tipo, vínculo solicitante,
  data e situação explícita de espera da política D-06/DP-015.
- **FR-003**: Manter no máximo um pedido pendente de cada tipo por empresa; repetição e
  disputa devolvem o original, sem alterar autoria/data nem duplicar auditoria.
- **FR-004**: Registrar pedido e auditoria de criação atomicamente, com autoria obtida
  no servidor e sem conteúdo de negócio ou credenciais nos registros operacionais.
- **FR-005**: Consultar os comprovantes somente com autorização atual de proprietário;
  limitar a consulta aos dois tipos pendentes previstos neste recorte.
- **FR-006**: Transferir propriedade não apaga nem reatribui a autoria histórica; o novo
  proprietário pode consultar/repetir os pedidos e o anterior perde a permissão.
- **FR-007**: Validar autorização ao confirmar a escrita, inclusive em disputa com
  transferência, suspensão ou revogação; não inferir acesso pelo perfil global de admin.
- **FR-008**: Aceitar somente o tipo da solicitação como informação do cliente; empresa
  e autoria vêm do contexto autorizado. Rejeitar campos desconhecidos e tipos inválidos.
- **FR-009**: Solicitar/consultar não produz pacote de exportação, link de download,
  encerramento efetivo, cancelamento comercial, revogação de acesso, limpeza ou mensagens.
- **FR-010**: Manter suporte, exportação efetiva, encerramento, retenção, anonimização e
  exclusão dependentes de política explícita; inventariar cópias e limites antes de planejar
  sua execução. Não apresentar este recorte como IMP-017 completo ou uso real liberado.

- **FR-011**: Permitir proprietário e gestor atuais,ativos/verificados,conceder,listar
  e revogar suporte da própria empresa habilitada;atendente/financeiro não podem fazê-lo.
- **FR-012**: Destinatário deve ser pessoa identificada da equipe de suporte,previamente
  habilitada por administração confiável,com identidade ativa/verificada e autenticação
  própria. Nenhuma rota da empresa permite cadastrar a si mesmo como operador da plataforma.
- **FR-013**: Concessão identifica uma pousada,operador,dados permitidos,autor e validade
  até2horas a partir da criação;expiração e revogação impedem novas consultas.
- **FR-014**: Repetição da mesma intenção não renova acesso ou duplica criação/auditoria;
  mesma referência com dados diferentes conflita. Renovação requer nova autorização.
- **FR-015**: Proprietário ou gestor pode revogar concessão do tenant,mesmo criada por
  outro autorizador;repetir revogação preserva o fato original e não reativa acesso.
- **FR-016**: Cada consulta exige identidade do operador,elegibilidade atual da empresa/
  pousada,concessão válida e categoria correspondente;não usar identidade fictícia de membro.
- **FR-017**: Auditar concessão,revogação e consulta do perfil pelo suporte atomicamente
  com o fato/resultado;
  falha de auditoria impede sucesso/liberação. Registrar IDs/autor/momento,sem texto do perfil,
  mensagens,credenciais ou segredo nos eventos/logs.
- **FR-018**: Desabilitar operador invalida concessões anteriores;reabilitar não as
  restaura. Leitura e revogação/desabilitação coordenam autorização para que novas leituras
  iniciadas depois da confirmação não ultrapassem o bloqueio.
- **FR-019**: O recorteUS3 habilita somente leitura do perfil comercial selecionado;
  concessão não permite alterar dados,exportar em massa,ler credenciais,usar rotas normais
  como funcionário nem acessar outros módulos/categorias. Ampliação exige novo contrato
  de leitura por seu módulo,sem substituir a política aprovada por acesso geral.

- **FR-020**: Restringir exportação executável ao proprietário atual,ativo/verificado,
  com nova confirmação de identidade para solicitação e para emissão de acesso ao arquivo.
- **FR-021**: Confirmações são válidas por até5min,usadas uma única vez e vinculadas ao
  tenant,usuário,vínculo,versão da conta e finalidade;download também vincula o pedido.
  Guardar somente representação protegida do segredo e negar replay/uso cruzado.
- **FR-022**: Persistir pedido executável e trabalho recuperável atomicamente com auditoria;
  repetição da mesma referência preserva o pedido original,sem segunda exportação lógica.
- **FR-023**: Cada módulo fornece somente dados de negócio de sua propriedade,com escopo
  autorizado:cadastros/equipe/perfis,catálogo,canais sem configuração secreta,contatos/
  conversas,documentos,solicitações/reservas/agenda e configurações de atendimento previstas
  nos contratos. Manifesto explicita cobertura/exclusões;filas técnicas,credenciais e
  representações internas brutas da IA não constituem pacote de negócio.
- **FR-024**: GerarZIPcomCSV/JSON e originais disponíveis,nomes de entrada seguros,contagens
  e integridade;preservar valores emJSON e protegerCSVcontra fórmulas vindas de texto.
- **FR-025**: Contexto vem do servidor e é revalidado antes de captura,publicação e entrega;
  gestor/suporte não herdam exportação. Não incluir dados de outro tenant,senhas,tokens,
  hashes de autenticação,references de segredos ou configuração privada de fornecedores.
- **FR-026**: Disponibilizar em até7dias,com estado consultável e falha/atraso explícitos;
  alterações de propriedade/versão de conta ou impedimento invalidam trabalho/acesso antigo.
- **FR-027**: Download exige autenticação/autorização atual e acesso emitido após confirmação
  específica,válido até24h e limitado à disponibilidade7dias;segredo não vai em URL pública,
  logs ou eventos,permanece vinculado ao proprietário e ao arquivo correspondente.
- **FR-028**: Depois de7dias da disponibilização,negar acesso e limpar automaticamente
  a cópia privada,com recuperação de falhas,incluindo resíduos de tentativas/temporários.
  Reprocessamento tardio não pode recriar cópia já eliminada nem reativar acesso antigo.
- **FR-029**: Processamento é durável,limitado e recuperável;efeito de armazenamento não
  equivale a pedido concluído. Revalidar posse do trabalho antes de publicar,sem chamada
  a modelos,canais,envio de mensagens ou busca de mídia em fornecedores.
- **FR-030**: Preservar exportação do proprietário em suspensão comercial explicitamente
  classificada,sem leitura humana geral;impedimento de segurança/legal documentado nega
  mesmo com conta operacional. Suspensão administrativa sem classificação não vira
  concessão comercial por suposição. Somente administração confiável registra a exceção.
- **FR-031**: Auditar confirmação,solicitação,publicação,emissão de acesso,entrega e limpeza
  com autoria/instante/IDs e atomicidade pertinente;falha de auditoria impede confirmação
  de ação/liberação de bytes. Não armazenar conteúdo de negócio/senha/tokens na auditoria.
- **FR-032**: Arquivo esperado ausente ou divergente,limite excedido e falha não se convertem
  em sucesso parcial. Manifesto diferencia original indisponível por estado de dado de
  falha de integridade;erro seguro e estado do pedido permanecem consultáveis.
- **FR-033**: Pacotes ficam em armazenamento privado separado dos downloads de arquivos
  comuns,acessíveis exclusivamente pelo fluxo autorizado;rotas de gestão de arquivos,
  suporte ou referências do cliente não podem contornar propriedade/validade.
- **FR-034**: Limpeza deste recorte elimina somente cópias de exportação e seus temporários,
  não encerra conta,não cancela reservas/assinatura e não descarta originais ou históricos
  sujeitos a retenção específica ainda pendente. Não declararIMP017/produção concluídos.

- **FR-035**: Permitir categoria explícita de suporte aos cadastros de catálogo de uma
  pousada, somente por nova concessão do proprietário/gestor às identidades elegíveis;
  preservar duração máxima2h, deduplicação, autoria, epochs e revogação existentes.
- **FR-036**: Autorizar leitura individual de tipo de recurso, recurso ou serviço por
  referência, com dados comerciais já cadastrados: identificação, descrição, estado,
  comodidades quando aplicáveis, capacidade e regras de funcionamento/configuração.
  Incluir versão/datas para diagnóstico; não expandir referências para outros cadastros.
- **FR-037**: A concessão identifica empresa/pousada/categoria; grant de perfil não
  autoriza catálogo nem o inverso. Item ausente ou fora do escopo é negado sem conteúdo.
- **FR-038**: Revalidar identidade/versão da conta, operador/revision, validade do grant
  e elegibilidade atual da empresa/pousada antes da entrega, inclusive após espera;
  revogação/desabilitação confirmadas impedem novas leituras.
- **FR-039**: Auditar cada leitura autorizada com operador, concessão, pousada, tipo e
  referência do item, sem copiar conteúdo; falha da auditoria impede entrega e deixa
  zero efeitos parciais confirmados.
- **FR-040**: Não conceder listagem/exportação em massa, escrita, acesso a perfil,
  identidade de funcionário, reservas/agenda operacional, preços/políticas adicionais,
  mídia/arquivos, mensagens ou segredos pela categoria de catálogo deste recorte.
- **FR-041**: Preservar grants históricos de perfil e todos os fluxosUS1–4 sem
  ampliação automática ou perda de recibos; nova categoria não altera fatos passados.
- **FR-042**: Cada módulo conserva suas regras e dados; suporte consulta o catálogo
  pelo contrato próprio desse módulo. US5 não encerra017 nem resolve retenções,
  encerramento/descarte de negócio, frontend ou operação real de fornecedores.

- **FR-043**: Permitir nova categoria explícita de suporte a solicitações/reservas da
  pousada, concedida pelo proprietário/gestor a operador elegível por até2h; preservar
  autoria, repetição, epochs e revogação, sem ampliar grants anteriores.
- **FR-044**: Consultar uma solicitação ou reserva por referência, incluindo estado,
  versão, datas e dados de negócio atuais: proposta/notas da solicitação e itens,
  valores, condições e autoria da reserva. Estados encerrado/cancelado não impedem
  diagnóstico; a consulta não os modifica.
- **FR-045**: Derivar empresa/pousada/categoria do consentimento atual; grant de perfil
  ou catálogo não autoriza reservas e grant de reservas não autoriza essas categorias.
  Referência ausente ou fora do escopo é negada sem exposição.
- **FR-046**: Revalidar usuário/versão da conta, operador/epoch, grant/categoria/validade
  e elegibilidade da empresa/pousada antes e depois da leitura, coordenando revogação
  confirmada e desabilitação; reabilitar não ressuscita autorização.
- **FR-047**: Auditar cada consulta com IDs de operador, concessão, pousada e registro,
  tipo e instante, sem conteúdo do registro. A entrega depende da confirmação da auditoria;
  falha deixa zero conteúdo entregue e zero efeito parcial confirmado.
- **FR-048**: Resposta é explícita e limitada ao registro atual; excluir fonte bruta dos
  termos, comandos/payloads técnicos, dados de provedor/credenciais e expansão de relações.
  Não conceder escrita, confirmação/cancelamento, listagem/exportação, histórico de revisões,
  mensagens/comunicações, arquivos ou identidade de funcionário.
- **FR-049**: Leitura de reservas pertence ao contrato de seu próprio módulo, conservando
  seus dados/regras e os fluxos anteriores. Não usar exportador, SQL livre ou acesso
  irrestrito da plataforma para realizar a consulta.
- **FR-050**: Este recorte não encerra017, não executa encerramento/descarte nem define
  retenções específicas fiscais/financeiras/documentais. Frontend,018/G1 e fornecedores
  reais continuam sujeitos aos gates existentes.

- **FR-051**: O leitor de perfil de suporte deve receber a versão da identidade
  autenticada obtida pelo servidor e revalidá-la com a identidade atual antes e depois
  da leitura, da mesma forma que catálogo e reservas.
- **FR-052**: Substituição confirmada da versão de identidade enquanto uma consulta
  aguarda impede entrega pela sessão antiga; nenhum conteúdo ou auditoria de leitura
  autorizada pode ser confirmado por essa sessão após a espera.
- **FR-053**: Preservar formatos e dados dos leitores, categorias/TTL/revogação/epochs,
  autenticação própria e auditoria antes de conteúdo. Não criar novas permissões, senha
  adicional, token, dado exportado ou concessão pelo ajuste.
- **FR-054**: Provar a garantia com consultas autenticadas e espera concorrente real
  para perfil, catálogo e reservas, mantendo todos os fluxos anteriores. US7 não resolve
  encerramento/descarte, retenções específicas ou gates de operação externa.

- **FR-055**: Permitir nova categoria de suporte ao conhecimento da pousada, concedida
  pelo proprietário/gestor a operador elegível por até2h, com autoria, repetição, epochs
  e revogação atuais; nenhuma concessão anterior ganha essa categoria automaticamente.
- **FR-056**: Consultar somente uma versão conhecida de documento, com título, origem,
  estado e autoria/datas do documento, número/estado/datas/autoria da versão, escopo,
  categoria, idioma, vigência, hash de conteúdo e texto manual cadastrado quando houver.
  Arquivo, recurso e serviço são somente referências; situação de processamento/publicação
  e código seguro de falha permitem diagnóstico sem expandir outros dados.
- **FR-057**: Exigir vínculo explícito da versão à pousada concedida e ao documento
  indicado. Negar versão global, fora da empresa/pousada/documento, ausente ou documento
  excluído sem expor existência. Permitir diagnóstico de documento arquivado e versão
  anterior por referência individual, sem restaurar conteúdo excluído.
- **FR-058**: Revalidar identidade/versão da conta, operador/epoch, grant/categoria/validade
  e elegibilidade da empresa/pousada antes e depois da leitura, inclusive após espera;
  revogação e desabilitação confirmadas impedem novas consultas.
- **FR-059**: Auditar cada consulta com operador, grant, pousada, documento, versão e
  instante, sem texto ou metadados de conteúdo. Falha de confirmação impede entrega e
  mantém zero efeitos parciais confirmados.
- **FR-060**: Excluir metadados livres, detalhes internos de erro, fontes técnicas,
  conteúdo extraído, chunks, vetores e configuração privada. Não conceder download de
  original, lista/busca/exportação, publicação/reprocessamento/alteração ou identidade de
  funcionário. Texto manual faz parte somente da versão individual concedida.
- **FR-061**: O módulo de conhecimento fornece a leitura por contrato próprio, com
  projeção explícita. Preservar grants, dados e operações anteriores; consulta não muda
  documentos/versões/arquivos nem agenda trabalho ou chama fornecedores.
- **FR-062**: US8 não conclui017, não executa encerramento/descarte e não define retenções
  específicas fiscais/financeiras/documentais; demais leitores e gates externos permanecem
  sujeitos aos próprios contratos e dependências.

- **FR-063**: Permitir categoria própria de suporte a canais da pousada, concedida por
  proprietário/gestor a operador elegível por até2h, com autoria, repetição, epochs e
  revogação atuais; grants anteriores não ganham essa categoria automaticamente.
- **FR-064**: Consultar um canal por referência, incluindo identificação, pousada, nome,
  endereço, estado e datas, com dados de diagnóstico da última conexão registrada no
  ambiente da aplicação: identificação, fornecedor, ambiente, versão, estado e datas de
  criação, verificação, conexão e desconexão. Sem conexão nesse ambiente, indicar ausência.
- **FR-065**: Exigir vínculo explícito do canal à pousada concedida. Negar canal global,
  de outra empresa/pousada, ausente ou categoria diferente sem expor existência. Permitir
  diagnóstico de estados desconectado/falha sem modificar o registro; ambiente é definido
  pela aplicação e não por escolha do solicitante.
- **FR-066**: Revalidar identidade/versão da conta, operador/epoch, grant/categoria/validade
  e elegibilidade atual da empresa/pousada antes e depois da leitura, inclusive após espera;
  revogação/desabilitação confirmadas impedem novas consultas.
- **FR-067**: Auditar cada leitura com operador, grant, pousada, canal e conexão quando
  houver, sem endereço, conteúdo ou configuração privada. Falha de confirmação impede
  entrega e mantém zero efeitos parciais confirmados.
- **FR-068**: Excluir credenciais, referências de segredos, identificadores privados de
  conta do fornecedor, configuração técnica e endereços de webhook. Não conceder lista,
  histórico de conexões, exportação, mensagens, escrita/configuração/desconexão, testes
  de envio ou acesso como funcionário. Consulta não chama fornecedor nem agenda trabalho.
- **FR-069**: O módulo de canais fornece a leitura e uma projeção própria que exclui
  referências privadas antes de cruzar a fronteira do módulo. Preservar cadastros,
  conexões, grants e operações anteriores; diagnóstico é somente do estado registrado.
- **FR-070**: US9 não conclui017, não executa encerramento/descarte ou define retenções
  específicas; demais leitores, frontend e gates de operação real continuam pendentes.

- **FR-071**: Permitir categoria própria de suporte a conversas da pousada, por nova
  concessão do proprietário/gestor a operador elegível por até2h, com autoria, repetição,
  epochs e revogação atuais; nenhuma das cinco categorias anteriores se amplia.
- **FR-072**: Consultar uma conversa conhecida com identificação, canal/contato por
  referência, modo, estado, responsável, versão de controle, sequência e datas, inclusive
  encerrada, sem abrir contato, canal, notificações ou histórico.
- **FR-073**: Consultar uma mensagem indicada de conversa autorizada, com texto de
  negócio/nota interna/legenda, sequência, direção, tipo de autoria, referência de autor,
  tipo/estado/data, canal por referência e código seguro de falha quando houver. Mídia
  informa somente índice e tipo; não inclui conteúdo, referência privada ou download.
- **FR-074**: Comprovar empresa/pousada pelo contrato do dono do canal de origem antes
  de ler texto de mensagem. Negar canal global, vínculo ausente/foraescopo, conversa de
  outra empresa ou mensagem fora da conversa/origem, sem expor existência. O contexto
  vem do consentimento atual; o cliente não declara a autoridade da pousada.
- **FR-075**: Revalidar identidade/versão da conta, operador/epoch, grant/categoria/validade
  e elegibilidade da empresa/pousada antes e depois da leitura, inclusive após espera;
  revogação/desabilitação confirmadas impedem novas consultas.
- **FR-076**: Auditar consulta de conversa ou mensagem com operador, grant, pousada,
  conversa e mensagem quando houver, sem texto, contato ou conteúdo de mídia. Falha de
  confirmação impede entrega e mantém zero efeitos parciais confirmados.
- **FR-077**: Excluir referências privadas de mídia, identificadores de mensagem do
  fornecedor, credenciais, configuração técnica, comandos, filas e snapshots internos.
  Não conceder lista/histórico/busca/exportação, download, intervenção/nota/envio ou
  identidade de funcionário. A consulta não chama modelo/fornecedor nem agenda trabalho.
- **FR-078**: conversations fornece leitura e projeção próprias; campos privados de
  mensagem são excluídos antes de cruzar o módulo. A pousada é comprovada por port de
  channels com dados de origem estáveis, sem obter diagnóstico/configuração da conexão
  nem reaproveitar o grant de canais como autorização de mensagens. Preservar demais
  dados, grants e operações existentes, inclusive controle humano.
- **FR-079**: US10 não conclui017, não executa encerramento/descarte ou define retenções
  específicas; demais leitores, frontend e gates de operação externa seguem pendentes.

- **FR-080**: Permitir somente ao proprietário atual, ativo e verificado de empresa
  habilitada consultar os sinais de pendências para preparação do encerramento, com
  identidade/autorização revalidadas antes e depois da leitura, inclusive após espera.
- **FR-081**: Informar somente empresa, instante da avaliação e nove indicadores de
  presença, abrangendo as pousadas da empresa; não listar referências ou conteúdo dos
  registros, contatos, mensagens, configurações privadas ou dados de outra empresa.
- **FR-082**: Distinguir solicitações abertas, reservas pendentes e reservas confirmadas.
  Não deduzir conclusão de reserva confirmada pela data nem confundir cancelada com ativa.
- **FR-083**: Distinguir mensagens de saída aguardando envio/em envio, com resultado
  incerto e aceitas aguardando entrega. Preservar o significado dos estados existentes;
  nenhuma consulta retenta envio ou muda fato já aceito pelo fornecedor.
- **FR-084**: Distinguir simulações em execução, turnos preparados/em geração e turnos
  incertos; vencimento de prazo isolado não apaga o sinal nem retenta modelo/processamento.
- **FR-085**: Cada módulo fornece seus próprios indicadores por contrato de leitura
  específico; falha não vira resultado parcial ou indicação falsa de ausência. O relatório
  não usa afirmação do solicitante para escolher a autoridade ou alterar os indicadores.
- **FR-086**: Consulta é somente leitura, sem novos comprovantes, auditoria de ação,
  tarefas ou efeito operacional/externo. Não exige nem executa comprovante legado;
  preservar todas as operações, concessões e dados dos recortes anteriores.
- **FR-087**: Relatório não autoriza confirmação de encerramento nem certifica quitação
  de obrigações; a futura confirmação precisa revalidar suas próprias pré-condições.
  US11 não inicia carência, não bloqueia automações nem cancela compromissos ou executa descarte;
  retenções específicas, confirmação/desistência e operação externa seguem pendentes.

- **FR-088**: Permitir somente ao proprietário atual,ativo/verificado de empresa ativa
  e habilitada confirmar encerramento, com nova verificação de identidade, referência
  idempotente e declaração explícita de tratamento humano das reservas e pendências.
- **FR-089**: Registrar comprovante com empresa,autor,vínculo,identidade autenticada,
  referência,instante e fim da carência exatamente30dias depois. Comprovante legado e
  relatório preparatório não confirmam encerramento nem fixam pré-condições futuras.
- **FR-090**: Manter no máximo um encerramento não desistido por empresa. Repetição de
  mesma intenção/autoria preserva comprovante/prazo/auditoria; referência de outro autor
  ou outra intenção durante encerramento ativo conflita. Não ressuscitar intenção desistida.
- **FR-091**: Revalidar ausência de solicitações abertas,reservas pendentes e compromissos
  confirmados futuros/em curso/sem término determinável antes da confirmação. Usar período
  atual e fuso da pousada,conservando fronteiras de forma prudente;não alterar estados de
  reserva nem confundir histórico confirmado inteiramente passado com compromisso futuro.
- **FR-092**: Negar confirmação enquanto houver mensagens de saída pendentes/em envio/
  aceitas aguardando entrega/incertas,simulações ativas,turnos ativos/incertos ou trabalho
  de integração em processamento. Prazo vencido não é prova de conclusão ou conciliação.
- **FR-093**: Confirmar comprovante,estado de encerramento e auditoria atomicamente;
  iniciar carência30dias e impedir novas operações normais e automações após confirmação.
- **FR-094**: Distinguir encerramento de suspensão comercial,desativação do piloto,
  cancelamento de assinatura e exclusão. Durante encerramento,proprietário atual pode
  consultar comprovante e usar somente as vias específicas de exportação e desistência.
- **FR-095**: Preservar exportação do proprietário durante a carência,com reautenticação,
  autorização atual,validade/cópia e impedimentos existentes. Exceção da carência não
  concede acesso normal,suporte ou exportação depois do fim da carência.
- **FR-096**: Proprietário atual pode desistir antes do fim da carência,com nova verificação
  da identidade;restaurar empresa ativa e registrar autoria/data uma única vez. No instante
  final ou depois,negar nova desistência;replay já concluído não altera outro encerramento.
- **FR-097**: Desistência não retoma atendimento automático antigo. Requerer nova intenção
  recebida depois da restauração;trabalho/entrada/resposta antiga não gera novo envio,
  coleta/reserva ou modelo por mera reentrega. Preservar provas de deduplicação/resultado.
- **FR-098**: Conservar efeitos externos aceitos e resultados incertos;encerramento não
  desfaz chamada já aceita nem legitima repetição de envio/modelo. Limpezas técnicas
  recuperáveis continuam respeitando suas autoridades e não são descarte de negócio.
- **FR-099**: Proprietário atual consulta comprovante por referência,com estado derivado
  de carência,desistência ou espera de execução posterior. Não expor conteúdo,credenciais,
  relatórios gerais nem confirmar existência de comprovante de outra empresa.
- **FR-100**: Revalidar identidade atual,versão de sessão,propriedade e elegibilidade após
  espera e antes da confirmação;pré-condições vêm dos donos dos dados,sem confiar em
  seletores do solicitante. Tratamento humano não substitui verificações de pendências.
- **FR-101**: Auditar confirmação e desistência com IDs/autoria/instantes/prazo,sem senha,
  texto ou dados privados;falha de confirmação não entrega sucesso ou estado parcial.
- **FR-102**: Não cancelar reservas,assinatura,canal externo ou apagar dados. Manter
  permissão administrativa de piloto,identidade global e retenções específicas preservadas;
  proprietário não ganha poder de levantar impedimento de segurança/legal pela desistência.
- **FR-103**: Preservar comprovantes e limite de retomada mesmo após desistência;redução
  de versão ou reprocessamento não pode apagar esse fato ou ressuscitar trabalho antigo.
- **FR-104**: US12 não executa exclusão ao vencer carência nem conclui017;prazo de execução
  posterior,retenções específicas,backup/fornecedores e gates018/G1 exigem seus próprios
  contratos e validações. Comprovante aguardando execução não certifica descarte concluído.

- **FR-105**: Restringir consulta preparatória de prazos de IA ao proprietário atual,
  ativo/verificado, da empresa ativa com piloto habilitado e identidade autenticada vigente.
- **FR-106**: Retornar somente empresa, instante de avaliação, prazo aprovado de30dias e
  seis indicadores booleanos, agrupados em simulações e atendimentos: entradas no prazo
  atingido, resultados no prazo atingido e registros antigos ainda não resolvidos.
- **FR-107**: Idade das entradas começa no registro da execução; idade dos resultados no
  registro do término, quando existente. Considerar antigo a partir do instante exato
  de30dias decorridos, avaliando ambos os marcos independentemente em horário universal.
- **FR-108**: Indicar separadamente simulações antigas ainda em execução e atendimentos
  antigos preparados/em geração/incertos. Não converter prazo ou timeout em conclusão;
  término inexistente não produz indicador de resultado antigo.
- **FR-109**: Incluir todas as pousadas/histórico da empresa autorizada e isolar empresas;
  selecionar empresa no pedido não concede autoridade sobre ela nem restringe artificialmente
  o indicador a uma pousada. Cliente não escolhe prazo,instante,autoria ou elegibilidade.
- **FR-110**: O dono dos registros fornece os indicadores por contrato mínimo de leitura,
  usando somente estados e instantes, sem devolver IDs de execução, textos, snapshots,
  fontes,conteúdo de mensagens,configuração privada ou cópias desses dados.
- **FR-111**: Revalidar identidade vigente/propriedade/acesso após espera e após leitura.
  Papéis de suporte,gestor ou administrador global não substituem propriedade atual.
- **FR-112**: Consulta privada e somente leitura,sem gravação de auditoria de ação,
  pedido,trabalho ou snapshot de diagnóstico;falha não entrega resultado parcial nem
  indicadores presumidos. Repetição não altera dados ou chama modelo/fornecedor.
- **FR-113**: Indicadores descrevem idade/estado dos registros, não existência de todo
  conteúdo, autorização de descarte ou conformidade do ciclo completo. Não executar retenção,
  apagar dados, renovar prazos ou ampliar exceções de acesso/encerramento/exportação.
  Demais retenções,recibos mínimos,impedimentos de descarte e integração operacional
  exigem contratos próprios;017/018/G1 continuam pendentes.

- **FR-114**: Executar automaticamente retenção de conteúdo de simulações terminais,
  em lotes limitados e recuperáveis,sem depender de requisição do proprietário ou navegador.
- **FR-115**: Aplicar30dias decorridos desde registro da entrada e do resultado,separadamente,
  em horário universal e com fronteira inclusiva. Processamento atrasado não renova prazo.
- **FR-116**: Remover pergunta,histórico e prova derivada da entrada vencida;remover resposta,
  detalhes capturados de modelo/resultado e cópias de título,localizador,texto e referências
  das fontes do resultado vencido. Não simular remoção com flag mantendo o mesmo conteúdo.
- **FR-117**: Preservar recibo mínimo de identificação,empresa,pousada,versão,chave,autoria,
  estado original e instantes,sem texto,hash derivado da entrada ou cópia de fonte removida.
  O recibo impede reexecução e não é anonimização nem aprovação de retenção jurídica.
- **FR-118**: Não remover conteúdo de simulação em aberto ou considerar timeout,lease ou
  calendário como conciliação. Este recorte não decide resultado incerto em trânsito.
- **FR-119**: Permitir somente operação administrativa confiável registrar impedimento
  individual de remoção,com referência própria,empresa/simulação,motivo controlado,
  responsável identificado ativo/verificado e data futura de revisão;sem conteúdo livre.
- **FR-120**: Impedimento ativo continua protegendo após a data de revisão;somente liberação
  explícita encerra sua proteção. Registro/replay conserva fatos,referência divergente
  conflita e liberação é única/irreversível. Múltiplos impedimentos podem proteger o mesmo
  registro;revisão pode criar nova proteção antes de liberar a anterior,sem janela desprotegida.
- **FR-121**: Encontrar trabalho por estado persistido e revalidar elegibilidade/impedimentos
  antes de cada alteração. Reinício,reentrega e concorrência não duplicam etapa ou auditoria;
  falha deve permanecer visível e recuperável,sem relatar remoção não confirmada.
- **FR-122**: Isolar empresa/simulação e serializar remoção com finalização,impedimento e
  leitura autorizada. Limpeza técnica pode atuar em empresa suspensa/encerrando/desabilitada,
  sem conceder uso normal nem chamar modelo,canal,arquivo ou fornecedor.
- **FR-123**: Confirmar remoção de conteúdo/fontes,marcadores do recibo e auditoria como
  unidade atômica. Falha de escrita,fonte,auditoria ou confirmação conserva estado anterior;
  entrada e resultado que venceram na mesma operação não ficam parcialmente removidos.
- **FR-124**: Proibir restauração/redatação dos conteúdos removidos por atualização antiga,
  repetição de finalização ou nova cópia de fonte. Preservar identidade/estado original
  e marcadores irreversíveis de cada etapa,com proteção também na persistência.
- **FR-125**: Cessar divulgação do resultado e das cópias de fontes no instante do próprio
  vencimento,mesmo com impedimento ou processamento pendente. Consulta/lista autorizadas
  mostram vencimento/remoção e estado original sem falsificar falha ou conciliação.
- **FR-126**: Repetição de chave de entrada vencida/removida conflita sem modelo ou novo
  recibo. Chaves ainda válidas mantêm comportamento;nova chave/intenção continua sujeita
  às permissões existentes. Resultado tardio não restaura conteúdo nem uso já contabilizado.
- **FR-127**: Preservar registros de uso existentes,sem duplicar contagem ou converter
  custo/consumo desconhecido em zero. Remoção de conteúdo não cancela compromisso financeiro.
- **FR-128**: Exportação conserva exclusões de simulações,execuções e snapshots técnicos;
  impedimentos não criam uma nova via de exportação/suporte,permissão de escrita ou descarte.
- **FR-129**: Operação administrativa e processamento expõem somente metadados/contagens
  e erros sanitizados,sem pergunta,resposta,hash,fonte ou segredos em saída/auditoria/logs.
- **FR-130**: Preservar marcadores de remoção e fatos de impedimento contra redução de
  versão destrutiva. Atualização de armazenamento não pode ressuscitar conteúdo ou apagar
  a prova mínima necessária à segurança/repetição.
- **FR-131**: Não remover atendimentos automáticos,mensagens,reservas,configuração vigente,
  conhecimento publicado,arquivos,vetores ou identidade global por este recorte. Retenções
  fiscais/financeiras/documentos de reserva ainda não validadas continuam protegidas.
- **FR-132**: Não declarar eliminação de backups,cópias externas ou saneamento integral
  do ciclo017 pela remoção operacional. RelatóriosUS11/US13 continuam observacionais;
  demais retenções,fornecedores/backup/018G1 exigem seus contratos e provas próprios.

- **FR-133**: Executar retenção operacional das cópias internas de atendimentos automáticos
  concluídos,somente com elegibilidade atual,sem impedimento ou efeito técnico em trânsito.
- **FR-134**: Aplicar30dias decorridos desde registro da entrada e do resultado,separadamente,
  inclusivos no limite;prazo não transforma estado aberto/incerto em resultado conhecido.
- **FR-135**: Remover cópias internas vencidas de pergunta,histórico,contexto,política e
  proposta coletada,sem conservar texto/hash derivado como substituto do conteúdo removido.
- **FR-136**: Remover resultado bruto/resposta,argumentos de decisão,identidade/consumo
  capturados do modelo e todas as cópias de fontes vencidas;preservar uso já contabilizado.
- **FR-137**: Preservar recibo mínimo de empresa/pousada/conversa/canal/conexão,gatilho/evento,
  versões/controle,marcador de geração,estado/motivo/datas e referências dos efeitos;
  marcadores indicam conteúdo removido sem recriá-lo para reconstituir o recibo.
- **FR-138**: Conferir efeitos por contratos de seus donos;envio,retry,confirmação pendente,
  incerteza ou comprovação ausente/divergente impedem remoção. Pendência comercial de
  reserva não é,por si só,execução técnica pendente se a criação já estiver comprovada.
- **FR-139**: Preservar atendimentos preparados,em geração e incertos,mesmo antigos ou com
  término;não reconciliar,nem mudar seu resultado,pelo processo de retenção.
- **FR-140**: Permitir apenas operação administrativa confiável criar impedimento individual
  por empresa/atendimento,com motivo controlado,responsável ativo/verificado,revisão futura
  e autoria;revisão vencida ou responsável desabilitado não liberam proteção. Liberação
  explícita/idempotente/irreversível,múltiplos ativos e replay de fatos originais.
- **FR-141**: Encontrar trabalho por estado persistido,revalidar por item,limitar lotes a100
  e expor bloqueios/falhas/contagens verdadeiros;reinício e dois processadores não duplicam
  etapas,auditoria ou remoções confirmadas.
- **FR-142**: Confirmar remoção,fontes,marcadores e auditoria atomicamente;falha de qualquer
  escrita ou confirmação preserva estado anterior,e contagem só reconhece ação confirmada.
- **FR-143**: Serializar remoção com finalização,impedimentos,estado técnico dos efeitos e
  leitura;após espera,usar estado atual ou falhar sem sucesso parcial/conteúdo antigo.
- **FR-144**: Impedir restauração por recibo capturado,atualização/reconstituição antiga,
  reinserção de fonte ou redução destrutiva de versão;preservar prova de remoção/impedimento.
- **FR-145**: Repetição de gatilho/evento e trabalho atrasado não reconstroem conteúdo nem
  geram outro modelo,envio,solicitação ou uso;conservar comprovação e atualizações legítimas
  dos efeitos existentes. Novas mensagens seguem as autorizações atuais do atendimento.
- **FR-146**: Cessar divulgação do resultado no próprio prazo,mesmo impedido ou processo
  parado;expor content_expired/content_removed,recorded_status e marcadores,sem reconstruir
  texto a partir de mensagens/solicitações/fontes originais. Efeitos podem expor sómetadados.
- **FR-147**: Administração/processamento usam comandos estritos e saídas/erros sanitizados
  de metadados;nenhuma nova permissão de cliente,suporte,exportação em massa ou administrador
  global é concedida para consultar conteúdo do atendimento ou sobrepor impedimentos.
- **FR-148**: Preservar mensagens/anexos,solicitações/reservas/termos,vínculos e comprovações
  de negócio,uso,configuração vigente,conhecimento/vetores/arquivos e identidade global;
  exportação mantém exclusões técnicas,incluindo impedimentos do atendimento.
- **FR-149**: Limitar a garantia ao armazenamento operacional dessas cópias deIA;nenhuma
  declaração de eliminação de backup/fornecedor/disco,descarte fiscal ou conclusão integral
  de017/018/G1 decorre deste recorte.
- **FR-150**: Preservar semântica observacional dos indicadores de idade e situação do
  atendimento;idade ou marcador não certificam eliminação externa,quitação de efeitos ou
  autoridade para apagar outras categorias.

- **FR-151**: Oferecer consulta preparatória do conhecimento retirado exclusivamente ao
  proprietário atual ativo/verificado, com identidade vigente e empresa ativa/habilitada.
- **FR-152**: Informar somente empresa, instante do servidor, prazo30dias e seis sinais:
  documento retirado, prazo atingido, tempo desconhecido, limpeza vetorial pendente,
  limpeza vetorial falha e material de origem registrado; sem conteúdo ou IDs de registros.
- **FR-153**: Contar30dias inclusivos desde prova durável inequívoca da retirada inteira;
  não deduzir início por atualização, término de limpeza ou idade da criação do documento.
- **FR-154**: Expor ausência/divergência de prova temporal sem adivinhar data e distinguir
  pendência/falha técnica de limpeza de eliminação externa confirmada.
- **FR-155**: Ler existência de origem/arquivo/chunks por metadados e somente da empresa;
  documentos ativos e versões substituídas de documento ativo não pertencem a este recorte.
- **FR-156**: Usar autorização/dados atuais após espera e revalidar antes da resposta;
  falha de leitura ou autoridade não entrega resultado parcial ou dados de outra empresa.
- **FR-157**: Repetição não altera estado, cria cópias/auditoria/trabalho, lê conteúdo ou
  chama armazenamento/fornecedor; tempo e seletores não podem ser escolhidos pelo cliente.
- **FR-158**: Preservar os contratos US1–15 e limites de017; sinais não autorizam descarte,
  não certificam bytes existentes/eliminados e não fecham backup/fiscal/fornecedor/018G1.

- **FR-159**: Executar retenção operacional de documento inteiro manual retirado por30dias
  inclusivos desde prova durável inequívoca, com elegibilidade atual e sem impedimento.
- **FR-160**: Eliminar conteúdo e metadados livres do documento/versões/chunks e dados técnicos
  exclusivos elegíveis; conservar recibos mínimos de identidade, datas e chaves, sem texto ou hash substituto.
  Comprovantes internos de escritas já cobertas pela retirada comprovada podem ser removidos
  com a origem; sua mera presença não equivale a uma escrita externa pendente.
- **FR-161**: Negar origem por arquivo, documento ativo, prova ausente/ambígua ou complexidade
  não suportada, com situação explícita e sem inventar prazo ou autorizar descarte abrangente.
- **FR-162**: Conferir fontes conservadas e capturas emtrânsito por contrato público do dono
  deIA sob coordenação transacional; prova ausente ou bloqueio protege todo o candidato.
- **FR-163**: Exigir evidência suficiente dos escritores e da limpeza; trabalho incerto,
  cancelado, reprocessado ou não confirmado não constitui prova suficiente neste primeiro executor.
- **FR-164**: Preservar campanhas,recibos de reindexação e operações compartilhadas; referências
  ainda não suportadas bloqueiam,sem mudar integridade para excluir emcascata.
- **FR-165**: Permitir impedimentos individuais por administração confiável,com motivo controlado,
  responsável ativo/verificado,revisão futura/autoria e liberação explícita irreversível/idempotente.
- **FR-166**: Revisão atrasada,responsável desabilitado e liberação de um entre vários impedimentos
  não autorizam remoção;repetição conserva os fatos originais e não concede acesso a conteúdo.
- **FR-167**: Confirmar remoção,recibos,chaves e auditoria atomicamente;falha ou concorrência
  não deixa estado parcial nem contagem de sucesso sem confirmação.
- **FR-168**: Impedir restauração por registro/versão repetidos,chaves antigas,escrita tardia
  ou redução destrutiva de versão;conservar deduplicação sem manter conteúdo por conveniência.
- **FR-169**: Descobrir por estado persistido,revalidar cada candidato,limitar trabalho e
  recuperar após reinício,sem repetir efeitos ou ficar preso nos primeiros itens bloqueados.
- **FR-170**: Administração e processamento expõem sómetadados,razões e contagens reais;
  cliente,suporte e administrador global não ganham leitura ou override de proteção.
- **FR-171**: Serializar remoção com leitores,registro e finalização de capturas;após espera,
  observar estado atual ou falhar sem divulgação antiga/restauração/sucesso parcial.
- **FR-172**: Preservar contratosUS1–16,uso,auditoria,outbox,mensagens,reservas,configuração,
  identidade e operações compartilhadas;projeção de conhecimento não recria conteúdo removido.
- **FR-173**: Não eliminar originais físicos ou cópias de exportação por este executor;seus
  consumidores,compartilhamento,proteções e prazos próprios precisam de protocolos específicos.
- **FR-174**: Limitar evidência ao armazenamento operacional tratado;não certificar eliminação
  externa,WAL,backup,fornecedor,retençãofiscal ou conclusão integral017/018G1.

- **FR-175**: Restringir a observação preparatória de conversas ao proprietário atual da
  empresa operacional, com identidade ativa/verificada e versão autenticada atual.
- **FR-176**: Entregar somente empresa, instante confiável de avaliação, prazo180dias e
  nove sinais independentes:conversas registradas,idade da atividade vencida,tempo da
  atividade desconhecido,mensagens pendentes,mensagens incertas,mensagens aceitas,
  origem registrada,contexto de reserva associado e conclusão de reserva desconhecida.
- **FR-177**: Derivar a atividade observada de mensagens/notas e fatos de controle duráveis
  e coerentes com o estado corrente;180dias são inclusivos. Ausência/incoerência/futuro
  produz desconhecido;cache ou atualização genérica não substitui prova de atividade.
- **FR-178**: Observar associações de solicitações/reservas por contrato do dono, incluindo
  caminhos diretos/indiretos e vínculos de execução;ausência de prova de conclusão,
  associação incompleta ou divergente não é conciliada por cancelamento ou data prevista.
- **FR-179**: Observar separadamente estados de mensagens pendentes/incertas/aceitas e
  existência de origem ou referência registrada,sem ler conteúdo nem afirmar bytes presentes
  ou término universal de efeitos. Sinais agregados não certificam elegibilidade individual.
- **FR-180**: A consulta não pode escrever,expurgar,anonimizar,criar auditoria/fila,abrir arquivo,
  chamar fornecedor,modificar reserva ou autorizar execução da retenção de outra categoria.
- **FR-181**: Após espera e leitura,revalidar autoridade atual;falha ou revogação não entrega
  relatório parcial ou de estado anterior. Respostas são privadas/não armazenáveis.
- **FR-182**: Preservar os contratosUS1–17 e distinguir idade observada de prazo completo
  dependente de reserva;sem novo prazo jurídico,descarte,frontend,fornecedor ou fechamento017/018G1.

- **FR-183**: Limitar a execução a eventos canônicos tenant-scoped de concessão,revogação
  e leitura autorizada de suporte,com associação e autoria coerentes com a concessão.
- **FR-184**: Aplicar12meses de calendário desde o registro do fato,limite inclusivo e
  ajuste de29fevereiro;exigir concessão terminada e prova temporal coerente,nunca cache.
- **FR-185**: Eliminar somente o evento elegível,atomicamente com comprovante mínimo de
  identidade,empresa,instante original e registro/remoção,sem detalhes,autores ou hash.
- **FR-186**: Administrar impedimentos individuais com motivo,responsável,escopo e revisão;
  revisão não libera proteção,liberação é explícita/irreversível e replay respeita empresa.
- **FR-187**: Seleção e execução devem ser limitadas,recuperáveis,isoladas por empresa e
  seguras sob concorrência;contagens de sucesso exigem confirmação efetiva da transação.
- **FR-188**: Negar restauração da identidade removida e regressão/apagamento de comprovantes
  ou impedimentos;falha ou tentativa por contexto antigo não pode desfazer a retenção.
- **FR-189**: Preservar concessões e deduplicação,identidade,negócio,demais auditorias/outbox,
  arquivos/exportações e registros incoerentes;nenhum descarte genérico de auditoria.
- **FR-190**: Expor execução/status e administração somente em ferramenta local confiável,
  sem conteúdo dos eventos ou erro bruto;interrupção e reinício preservam o protocolo.
- **FR-191**: Não chamar fornecedor,ler arquivos,alterar reservas ou criar efeito externo;
  o comprovante de remoção não cria nova cópia do payload eliminado.
- **FR-192**: Preservar US1–18 e política aprovada;backup/restauração operacional,fiscal,
  demais retentores e gates017/018G1 continuam sem certificação neste recorte.

- **FR-193**: Incluir somente os fatos canônicos de criação/liberação de impedimentos
  de suporte da própriaempresa,com autoria administrativa e vínculo durável coerentes.
- **FR-194**: Aplicar12meses de calendário desde o própriofato,inclusivos/clamped;remoção
  exige parentexplicitamenteliberado,e sualiberação não reinicia o prazo do audit.
- **FR-195**: Canonicalidade do auditdecriação independe do estado atual do parent;
  recibo/holdpróprio registrado antes da liberação permanece válido após ela.
- **FR-196**: Respeitar impedimentos próprios/sobrepostos e nunca expirar proteção por
  revisão;fonteoriginalausente não invalida metadados duráveis nem cria leitura recursiva.
- **FR-197**: Preservar parentholds/recibos/identidades e demais dados;remover só audit
  elegível,sem copiar seu payload ou percorrer/apagar uma cadeia de proteções.
- **FR-198**: Prova ausente/futura/incoerente,ouparentprotegendo o próprioevento auditado,
  bloqueia descarte;isolamento deempresa e barreiras contra restauração permanecem.
- **FR-199**: Reusar executor/CLI/lotes/status/recibos/holds egarantias de concorrência,
  rollback/COMMIT/recuperação;sucesso só após confirmação,sem efeitos externos.
- **FR-200**: Preservar US1–19 e política aprovada;demais auditorias,retentores,fiscal,
  backup/fornecedor e conclusão017/018G1 permanecem escopos próprios.

- **FR-201**: Incluir somente os dois fatos canônicos de início/fim de limpeza de cópia
  exportada, com Artifact/Job/empresa, atores e metadados duráveis coerentes.
- **FR-202**: Aplicar12meses de calendário inclusivos/clamped desde cada fato de auditoria;
  prontidão exige confirmação PURGED até a avaliação, não ausência de arquivo/outbox ACK.
- **FR-203**: Canonicalidade do início permite PURGING; recibo/impedimento anterior à
  confirmação permanece válido após ela, sem reiniciar prazo por confirmação tardia.
- **FR-204**: Preservar Artifact/Job/tokens/outbox/impedimentos e demais dados; tentativa
  posterior ou watchdog pendente não invalida a prova terminal do Artifact original.
- **FR-205**: Prova ausente/futura/incoerente, vínculo ou categoria divergente bloqueia;
  não compartilhar conclusão entre UUIDs coincidentes de categorias/empresas diferentes.
- **FR-206**: Reusar recibos mínimos, impedimentos próprios, lotes e garantias de isolamento,
  concorrência, rollback/COMMIT e antirrestauro, contando êxito só após confirmação.
- **FR-207**: O retentor não acessa arquivos/fornecedores nem repete I/O/publicação/limpeza;
  usa somente confirmação operacional durável, preservando efeitos em trânsito.
- **FR-208**: Preservar os dez pares US19–20, demais contratos e política aprovada, sem
  novo prazo jurídico, permissão, eliminação de outras cópias ou conclusão017/018G1.

- **FR-209**: Admitir a construção sob a mesma proteção exclusiva da cópia antes de
  qualquer leitura original; selagem ou cópia já existente impede novas leituras.
- **FR-210**: Conservar a proteção por toda leitura real e gravação/publicação local;
  limpeza e download respeitam a mesma exclusão, sem adquirir proteção aninhada.
- **FR-211**: Cancelamento/timeout não comprova término do I/O; aguardar sua conclusão
  efetiva antes de liberar proteção e não admitir originais adicionais ou sucesso cancelado.
- **FR-212**: Tratar cancelamento durante admissão e entrega de recursos sem vazar
  descritores ou proteção, inclusive quando a operação já os adquiriu em segundo plano.
- **FR-213**: Espera por proteção não bloqueia a execução assíncrona nem esgota os
  trabalhadores necessários ao I/O protegido; processos diferentes compartilham a barreira.
- **FR-214**: Erro de leitura/gravação preserva integridade, remove temporários próprios
  e permite limpeza após conclusão real, sem substituir cópia existente ou seguir symlinks.
- **FR-215**: Preservar formato/limites/autorizações, transações e prazos de exportação,
  watchdogs e recuperação existentes; não apagar originais nem criar lease ou prazo novo.
- **FR-216**: Distinguir proteção local do I/O de leases duráveis e da autorização para
  descarte de arquivos, backup/fornecedor ou conclusão integral017/018G1.

- **FR-217**: Confirmar proteção durável dos originais disponíveis de uma cópia após
  captura e antes da primeira leitura, sem abrir leitura quando a confirmação falha.
- **FR-218**: Revalidar autoridade, posse, tentativa, cópia, empresa e descritores atuais
  após esperas;qualquer divergência recusa a admissão inteira, sem proteção parcial.
- **FR-219**: Vincular cada proteção à empresa, arquivo e tentativa/cópia corretos;
  repetir admissão preserva referências existentes e não substitui vínculos divergentes.
- **FR-220**: Manter proteção até confirmação da limpeza daquela cópia;retorno de leitura,
  falha, cancelamento, prazo, estado do pedido ou confirmação de fila não a liberam.
- **FR-221**: Remover referências da cópia somente na mesma confirmação de sua limpeza;
  falha de confirmação conserva todas, repetição é idempotente e não admite cópia encerrada.
- **FR-222**: Impedir remoção e alteração dos descritores de leitura de arquivos protegidos,
  inclusive durante concorrência ou manutenção, sem bloquear arquivos alheios desnecessariamente.
- **FR-223**: Preservar atomicidade, isolamento e referências sob falhas/reinícios,
  impedindo liberação antecipada, vínculos incompatíveis e restauração da proteção encerrada.
- **FR-224**: Preservar contratos US1–22, prazos e originais;distinguir a proteção de novas
  admissões da cobertura de versões antigas, demais leitores e autorização de descarte.

- **FR-225**: Leitura comum cancelada ou com prazo excedido só reconhece conclusão
  após o trabalho físico efetivamente terminar,inclusive sob cancelamento repetido.
- **FR-226**: Cancelamento solicitado prevalece sobre resultado ou erro tardio,sem
  entregar conteúdo ou iniciar a próxima etapa do consumidor a partir dessa chamada.
- **FR-227**: Preservar resultados/erros normais,proteções de arquivos,autorizações e
  contratos públicos dos consumidores atuais,sem alterar gravação ou remoção.
- **FR-228**: Distinguir evidência de término da leitura de autorização/exclusão de
  descarte ou cobertura de outros leitores/versões;preservar políticas e escopo017parcial.

- **FR-229**: Coordenar operações físicas por origem,permitindo leitores simultâneos e
  exigindo exclusão para gravação/remoção,sem serializar origens independentes desnecessariamente.
- **FR-230**: Revogação explícita fecha novas leituras/gravações antes de drenar anteriores;
  confirmar exige término real,é idempotente,permanece após falha e não apaga o original.
- **FR-231**: Esperas não bloqueiam execução assíncrona ou esgotam trabalhadores;
  cancelamento/timeout/encerramento conservam ownership até fim real,sem vazamento de recursos.
- **FR-232**: Exclusão comum continua distinta de revogação,com recriação legítima da
  chave não revogada em compensação/retry;preservar imutabilidade de objeto existente.
- **FR-233**: Temporários novos identificam sua origem e coleta respeita a mesma
  coordenação;registrar limite de temporários legados sem associação comprovável.
- **FR-234**: Manter controle privado estável,recuperável e protegido contra symlinks ou
  substituição acidental de identidade da proteção,sem conteúdo de negócio nesse controle.
- **FR-235**: Preservar interfaces/formatos/limites/autorizações atuais;capacidade explícita
  de revogação permanece interna,sem montar rota/worker ou mudar política/schema/descarte.
- **FR-236**: Distinguir barreira física de reautorização de conteúdo copiado,coordenação
  SQL de escritores/antirrestauro e cobertura de versões antigas;não concluir017/018G1.

- **FR-237**: Coordenar escritores suportados e coleta por origem até confirmação ou
  rollback do cadastro,sem alterar contrato de upload e sem dependência opcional que ignore a proteção.
- **FR-238**: Reavaliar autoridade e fatos humanos após espera;anexos recebidos relêem
  cadastro atual e conservam identidade/integridade e confirmações do chamador.
- **FR-239**: Nova tentativa de gravação invalida observação antiga de coleta mesmo
  quando reaproveita objeto existente e os mesmos bytes;sem depender só da identidade física.
- **FR-240**: Capturar observação física antes da consulta decisiva de cadastro e só
  remover se sua evidência continua válida na exclusão,inclusive após perder conexão.
- **FR-241**: Revalidar identidade e idade na mesma exclusão física;objeto fresco ou
  divergente/ausente não é removido nem contado como remoção bem-sucedida.
- **FR-242**: Recusar contexto com visão anterior à espera ou coordenação inválida;
  ordenar aquisições de lote e conservar conclusão física/atomicidade sob falhas/reinícios.
- **FR-243**: Preservar prazo técnico/limites de órfãos,compensação,staging e dados
  cadastrados;sem novo estado de upload,prazo,política,descarte de File ou rota/worker adicional.
- **FR-244**: Limitar a garantia aos escritores e coletores participantes;registro SQL
  arbitrário,versões antigas,conteúdo copiado e antirrestauro completo continuam fora de017/018G1.

- **FR-245**: Admitir novos vínculos de logo,mídia comercial,versão de documento e
  anexo somente a arquivo disponível,da mesma empresa e finalidade compatível.
- **FR-246**: Coordenar admissão e estado do arquivo até confirmação/rollback,considerando
  o estado atual após espera e recusando contexto com visão anterior à espera.
- **FR-247**: Aplicar a proteção no registro de novos vínculos ou mudança real do ponteiro,
  sem depender somente da leitura de validação anterior ou da existência referencial.
- **FR-248**: Preservar vínculos históricos sem alteração e desvinculação opcional,
  inclusive após indisponibilidade do arquivo;nenhuma limpeza retroativa implícita.
- **FR-249**: Falha,cancelamento ou rejeição conservadora não confirma associação parcial;
  preservar contratos e finalidade de cada consumidor sem novo privilégio.
- **FR-250**: Distinguir admissão de novos vínculos de elegibilidade ou autorização de
  descarte;nenhum Filepurge,revogação,prazo/política ou certificação de restore/versões antigas.

- **FR-251**: Recusar mudança de disponibilidade ou descritor protegido de arquivo que
  ainda mantém referência de logo,mídia,versão de documento ou anexo.
- **FR-252**: Considerar referências atuais depois da espera pela coordenação do arquivo,
  até confirmação/rollback,sem usar visão anterior ou depender somente da validação do chamador.
- **FR-253**: Tratar referência existente como proteção independentemente do estado
  comercial da origem;remoção da referência e elegibilidade de descarte são decisões separadas.
- **FR-254**: Preservar alterações legítimas de arquivos não referenciados e operações
  sem mudança,sem bloqueio por referências de outro arquivo ou empresa.
- **FR-255**: Instalar a proteção sem corrigir ou apagar histórico anterior e manter
  atualizações que não alteram vínculos sujeitas às regras já existentes.
- **FR-256**: Preservar proteção de exportação,atomicidade e manutenção recuperável;
  não executar Filepurge,revogação física,nova política/prazo ou certificar restauração externa.

- **FR-257**: Reavaliar empresa,usuário ativo/verificado,vínculo e permissão depois da
  leitura física do download privado e antes de devolver conteúdo.
- **FR-258**: Reler o File atual após a leitura e recusa indisponibilidade ou divergência
  do descritor observado;sem refetch automático ou entrega de conteúdo antigo como fallback.
- **FR-259**: Estabelecer uma visão atual no download HTTP antes de autenticar,para que
  mudanças confirmadas durante a leitura sejam observadas independentemente do padrão do ambiente.
- **FR-260**: Preservar sucesso legítimo,exceção vigente para logos,integridade,erros,
  headers e comportamento de cancelamento/conclusão real existentes.
- **FR-261**: Falha da revalidação ou contexto revogado não pode produzir resposta de
  sucesso com bytes;operar depois de concluir o acesso físico,sem consulta de negócio sob sua proteção.
- **FR-262**: Limitar a mudança ao download privado e às verificações que seu contexto
  já fornece;sem nova política,Filepurge,revogação contínua de transmissão ou certificação de cópias.

- **FR-263**: Incluir somente auditorias canônicas dos doze pares de tipo de recurso,
  recurso,serviço e mídia comercial em criação,alteração e arquivamento,com formatos dos produtores atuais.
- **FR-264**: Aplicar doze meses de calendário desde o próprio fato,com aniversário
  inclusivo e prontidão por ocorrência canônica,sem aguardar arquivamento do cadastro.
- **FR-265**: Validar empresa,autoria,objeto,formato e cronologia históricos sem comparar
  valores mutáveis antigos aos atuais;incoerência ou formato desconhecido permanece preservado.
- **FR-266**: Reusar recibos mínimos,impedimentos,coordenação,atomicidade,contagem após
  confirmação e proteção global contra replay/restauração,inclusive entre categorias.
- **FR-267**: Preservar preços,políticas,reservas,alocações,cadastros,arquivos e demais
  eventos fora da seleção;sem exposição nova de conteúdo ou ampliação de autoridade.
- **FR-268**: Manter compatibilidade e reversão conservadora das provas anteriores,
  sem apagar evidências ou criar política,prazo,retentor público ou Filepurge novos.

- **FR-269**: Incluir os seis pares explícitos de auditoria de regra de preço e
  política em criação, alteração e arquivamento, sem seleção genérica de auditorias.
- **FR-270**: Aplicar doze meses calendário desde o fato canônico, aniversário inclusivo,
  sem depender do arquivamento atual, reutilizando impedimentos e recibos existentes.
- **FR-271**: Reconhecer autoria, escopo e formatos históricos conhecidos, com origem
  própria e valores plausíveis; edições posteriores não invalidam fatos antigos válidos.
- **FR-272**: Preservar fatos desconhecidos ou incoerentes sem interromper o lote,
  impedir empréstimo de prova entre categorias e conservar proteção contra reinserção.
- **FR-273**: Preservar preços, conteúdos de políticas, reservas, alocações, arquivos,
  cadastros e demais auditorias; reutilizar executor, atomicidade e contagem confirmada.
- **FR-274**: Conservar compatibilidade e reversão sem perda de evidências, sem novo
  prazo, autoridade, retentor público, Filepurge ou conclusão integral do IMP-017.

- **FR-275**: Executar descarte somente de mensagens inbound/text/received e notas
  internal/text/recorded de conversa fechada comprovadamente elegível neste recorte.
- **FR-276**: Calcular individualmente180 dias desde a última atividade comprovada,
  com limite inclusivo; atividade futura, desconhecida ou incoerente impede descarte.
- **FR-277**: Excluir conversas com qualquer contexto de reserva/solicitação/vínculo de
  agente, anexo, saída, handoff, captura de IA, notificação ou exportação/trabalho pendente;
  comprovar por conversa e não converter cancelamento/checkout em conclusão real.
- **FR-278**: Eliminar atomicamente o conteúdo selecionado e a cópia/hash do inbox,
  preservando somente recibos/identidades técnicas mínimos sem texto ou dados de
  remetente/destinatário em claro nas novas evidências, sem regravar conteúdo no log.
- **FR-279**: Preservar identidade reutilizável e sequência da conversa, impedir replay
  de inbox/chave de nota no seu escopo e reinserção dos IDs de mensagem retirados, inclusive em outra empresa;
  nova mensagem legítima com nova identidade continua permitida.
- **FR-280**: Oferecer impedimento limitado com motivo, responsável e revisão,
  sem expiração automática; liberação explícita requer nova avaliação de elegibilidade.
- **FR-281**: Coordenar descarte com recebimento, notas, capturas, impedimentos e ciclos,
  revalidar fontes atuais, manter atomicidade e recuperar falhas com contagem pós-confirmação.
- **FR-282**: Impedir que leitura futura ou evento antigo já capturado reconstitua o
  conteúdo eliminado, incluindo histórico, suporte, exportação e materialização do inbox.
- **FR-283**: Disponibilizar execução operacional restrita, limitada e recuperável,
  com resultado mínimo auditável e erros sem conteúdo, sem ampliar autoridade humana.
- **FR-284**: Preservar contatos, arquivos, dados de reserva e demais categorias; cópias
  ZIP já produzidas conservam seu ciclo próprio. Não criar prazo fiscal ou afirmar
  eliminação de cópias externas, backups ou conclusão integral do IMP-017.

- **FR-285**: Ampliar a retirada180dias somente a anexos recebidos de conversas fechadas
  comprovadas, com downloads concluídos e originais exclusivos de finalidade de anexo.
- **FR-286**: Comprovar um a dez anexos por recebimento, suas posições, identidade, cópias
  e descritores; fonte incompleta, divergente ou desconhecida conserva o conjunto.
- **FR-287**: Preservar todos os impedimentos e contextos excluídos anteriores, além de
  uso compartilhado de arquivo, lease de exportação e trabalho de download não concluído.
- **FR-288**: Retirar conteúdo/associações/cópias de recebimento atomicamente com intenção
  durável e individual de limpeza dos originais, sem confirmar conjunto parcial.
- **FR-289**: Impedir acesso novo ao original retirado, aguardar I/O admitido e limpar
  bytes e temporários locais identificáveis da mesma origem, com retomada idempotente.
- **FR-290**: Remover metadados de conteúdo do arquivo após limpeza confirmada, incluindo
  nome original e hash; conservar só identidade técnica/evidência mínima sem esses dados.
- **FR-291**: Revalidar downloads privados após I/O e excluir originais/metadados retirados
  de novas exportações, preservando os contratos de ZIPs já prontos e cópias externas.
- **FR-292**: Impedir restauração/reuso de identidade de arquivo ou mensagem retirada,
  inclusive em snapshots antigos e outra empresa, sem impedir novos recebimentos legítimos.
- **FR-293**: Oferecer execução operacional limitada/recuperável, etapas lógicas/físicas
  distinguíveis, contagem pós-confirmação e erros sem conteúdo; holds tardios não desfazem
  intenção já confirmada, nem concedem autoridade adicional.
- **FR-294**: Preservar arquivos sem origem elegível comprovada, uploads de saída, mídia
  comercial, logos, conhecimento, contatos e reservas; não criarTTL genérico, prazo fiscal
  ou certificação de backup/fornecedor/conclusão integral017.

- **FR-295**: Abranger somente os fatos administrativos comprovados de criação,
  configuração de conexão e desconexão de canais, após 12 meses de calendário do fato.
- **FR-296**: Comprovar autoria, empresa, identidade e origem histórica do canal,
  formato e cronologia; fonte incoerente, ausente ou desconhecida permanece preservada.
- **FR-297**: Preservar auditoria ainda no prazo ou sob hold, mesmo com revisão vencida;
  estado ou configuração atual diferente não invalida por si só um fato histórico comprovado.
- **FR-298**: Reutilizar retirada e recibo mínimos atômicos, identidade global aposentada,
  revalidação concorrente, execução limitada e contagem só após confirmação.
- **FR-299**: Preservar canais, conexões, segredos, mensagens, diagnósticos e demais
  famílias de auditoria; erros de formato legado não devem abortar o lote de classificação.
- **FR-300**: Manutenção preserva contratos e evidências; não cria prazo, permissão,
  acesso a fornecedor, descarte fiscal, automação ou declaração de conclusão integral017.

- **FR-301**: Ampliar a retirada de 180 dias a textos humanos enviados com entrega ou
  leitura comprovada de conversas fechadas, considerando a última atividade individual
  relevante, inclusive a prova de entrega, e preservando subconjuntos elegíveis anteriores.
- **FR-302**: Comprovar autoria, empresa, mensagem, despacho, conexão, envio concluído
  e testemunha terminal; fonte incompleta, divergente, futura ou desconhecida preserva.
- **FR-303**: Preservar saídas sem entrega comprovada, automáticas, de handoff ou com
  mídia, e todos os impedimentos anteriores, sem alterar prazos ou conservação de outros fluxos.
- **FR-304**: Retirar corpo enviado e impressão de conteúdo do despacho na mesma
  confirmação da retirada da conversa, com evidência técnica mínima sem texto, impressão,
  destinatário ou nome de pessoa, sem permitir estado parcial confirmado.
- **FR-305**: Impedir reuso de chave retirada em todos os caminhos de criação de
  mensagem, inclusive envio de arquivo, antes de I/O ou novo efeito; chaves novas seguem válidas.
- **FR-306**: Reconhecer callback autenticado e resultado atrasado apenas mediante
  vínculo técnico exato retirado, sem reconstrução de conteúdo ou novo uso, recebimento,
  prova de conexão, auditoria de aceitação ou despacho; negar vínculo incompatível.
- **FR-307**: Impedir restauração ou reutilização das identidades de mensagem/despacho
  retiradas, inclusive em outra empresa e estado antigo, mantendo retries idempotentes.
- **FR-308**: Revalidar concorrência com workers, envio, callbacks, leitores e holds;
  retirada e evidência são atômicas, falhas recuperáveis e contagem posterior à confirmação.
- **FR-309**: Preservar somente callbacks existentes comprovadamente técnicos e
  canônicos, sem texto ou impressão de conteúdo; dados extras, cópias pessoais ou formatos
  desconhecidos impedem retirada, sem alterar os ciclos próprios de auditoria e arquivos.
- **FR-310**: Operação e manutenção preservam contratos e evidências anteriores,
  sem nova autoridade, execução automática, política fiscal, provedor, backup ou conclusão017.

- **FR-311**: Abranger contatos com uma identidade e uma conversa fechada cujo conteúdo
  foi integralmente retirado, após180dias da última atividade individual comprovada;
  gravação técnica do expurgo ou auditoria não reinicia esse prazo.
- **FR-312**: Comprovar cardinalidade, tenant, vínculos e ausência de contexto excluído;
  preservar reserva/solicitação, captura, holds, exportação ativa, handoff/notificação,
  recibos de saída/arquivo, trabalho pendente e qualquer fonte incerta ou recente.
- **FR-313**: Eliminar cadastros de contato, identidade e conversa, telefone/nome e
  identificadores previsíveis do sujeito nas referências operacionais comprovadas,
  mantendo somente referências técnicas opacas sem mapa ou hash de telefone.
- **FR-314**: Preservar fatos e prazo12meses da auditoria e seus impedimentos; modificar
  somente referências de sujeito comprovadas, de forma única, coordenada e rastreável,
  sem alterar autoria, ação, datas ou motivo e sem autorizar edição genérica da auditoria.
- **FR-315**: Usar identidades opacas independentes de telefone para cadastros novos;
  fontes legadas vivas permanecem consultáveis e reutilizáveis pelo vínculo autorizado.
- **FR-316**: Reentregas autenticadas antigas não restauram cadastro, conteúdo, uso ou
  automação, inclusive de evento em memória; preservam deduplicação técnica mínima.
- **FR-317**: Mensagem nova legítima após a retirada cria contexto novo sem ligar
  histórico/nome retirados; antes da retirada preserva o reuso da raiz viva e o isolamento.
- **FR-318**: Impedir restauração de identidades previsíveis ou opacas retiradas,
  inclusive sob estado antigo e outra empresa, sem conservar chave derivada do telefone;
  manutenção conserva fontes vivas e evidências anteriores.
- **FR-319**: Coordenar recebimento, cadastro, impedimentos, exportações, leitores e
  ciclos, com revalidação atual, retirada atômica, retomada e contagem pós-confirmação;
  recibos e erros não conservam telefone, nome, IDs previsíveis ou mapa reversível.
- **FR-320**: Oferecer operação limitada e escopada sem nova autoridade, interface pública,
  agendamento ou provedor; preservar fiscal, reservas e ciclos próprios, com limites
  honestos da retirada local e do restante do IMP-017.

- **FR-321**: Abranger somente nove origens operacionais comprovadas: início, assunção,
  liberação, fechamento e reabertura de conversa; retirada de conteúdo; criação e liberação
  de impedimento de conteúdo; e atualização da política de conversa.
- **FR-322**: Aplicar os 12 meses de calendário UTC desde o instante original do fato,
  respeitando fronteiras, datas futuras e o prazo existente, sem carência adicional.
- **FR-323**: Comprovar origem, empresa, autoria, revisão, cronologia e vínculo pelas fontes
  existentes; fatos históricos de controle continuam válidos quando o estado atual mudou,
  enquanto política sem testemunha histórica suficiente permanece preservada.
- **FR-324**: Preservar referências opacas sem prova, vínculos incompatíveis, formas e valores
  desconhecidos, JSON duplicado ou ambíguo e fontes ausentes, sem ocultar falhas de infraestrutura.
- **FR-325**: Respeitar impedimentos ativos da auditoria e exigir liberação real do pai para
  auditorias de impedimentos; revisão vencida não libera e a liberação não reinicia o prazo.
- **FR-326**: Retirar evento e detalhes atomicamente com evidência mínima, preservando a
  identidade técnica contra restauração e sem fabricar fontes vazias ou sucesso parcial.
- **FR-327**: Preservar integralmente fontes de conversa, política, conteúdo e impedimentos,
  demais cadastros, reservas, arquivos, filas e efeitos; não ampliar o descarte para esses dados.
- **FR-328**: Revalidar fontes e autoridade atuais durante disputas, impedir restauração sob
  estado antigo ou outra empresa e contar somente retiradas confirmadas, com retomada idempotente.
- **FR-329**: Fazer manutenção sem retirar dados de negócio ou perder evidência de retenção;
  conservar identidades e contratos existentes e recusar mudança destrutiva incompatível com história.
- **FR-330**: Usar a operação limitada já existente, com evidência e documentação dos limites,
  sem nova autoridade, interface pública, agendamento ou fornecedor, preservando as decisões
  fiscais, reservas e cópias externas e o caráter parcial do IMP-017.

- **FR-331**: Ampliar a retirada cadastral vigente somente para o conjunto de um contato,
  uma identidade e uma conversa fechada cujos originais recebidos estejam integralmente
  comprovados como limpos e cujo restante das condições de elegibilidade esteja satisfeito.
- **FR-332**: Usar 180 dias desde a última atividade individual de negócio comprovada;
  retirada de conteúdo, limpeza de original e emissão de evidência não reiniciam o prazo.
- **FR-333**: Exigir vínculo exato entre empresa, recibo, original, conteúdo retirado e
  limpeza confirmada, preservando o conjunto diante de pendência, incoerência ou incerteza.
- **FR-334**: Eliminar os três cadastros e referências previsíveis do sujeito nos recibos
  elegíveis, preservando identidades técnicas opacas, fatos e datas sem mapa, telefone ou hash.
- **FR-335**: Preservar autoria, ação, instante, demais detalhes e prazo de auditoria;
  permitir somente a mudança comprovada da referência de sujeito, sem edição arbitrária.
- **FR-336**: Respeitar todos os impedimentos e contextos excluídos já vigentes, inclusive
  revisão vencida, reservas, capturas e evidência de despacho; liberação não reinicia o prazo.
- **FR-337**: Ao reler uma limpeza já confirmada, encerrar a retomada antes de admitir
  novo trabalho físico ou efeito. Operação física admitida antes da confirmação pode
  concluir de modo idempotente, sem reconstituir fonte removida nem restaurar identidade.
- **FR-338**: Conservar reentrega autenticada sem efeitos, novo atendimento com identidade
  independente e reuso de fonte viva, mantendo isolamento entre empresas.
- **FR-339**: Coordenar fontes e ciclos com revalidação atual, confirmação atômica e
  contagem após sucesso; falha, estado antigo ou disputa não permitem retirada parcial.
- **FR-340**: Preservar operação limitada, contratos e manutenção conservadora existentes,
  sem limpeza física adicional, nova autoridade, prazo fiscal, fornecedor ou certificação integral.

- **FR-341**: Abranger somente auditorias comprovadas de limpeza confirmada de originais
  recebidos, aplicando 12 meses de calendário UTC desde o fato original.
- **FR-342**: Comprovar empresa, identidade técnica, autoria sistêmica, instante e vínculos
  do original, conteúdo e limpeza pelas fontes existentes e metadados originais inequívocos.
- **FR-343**: Aceitar sujeito vivo ou referência opaca legítima com retirada cadastral
  completa, preservando a validade de evidência registrada antes da mudança de referência.
- **FR-344**: Preservar fontes incompletas, futuras, divergentes, duplicadas ou de formato
  desconhecido, inclusive metadados ambíguos; falhas operacionais não viram prova inconclusiva.
- **FR-345**: Respeitar impedimento ativo da auditoria, mesmo com revisão vencida;
  liberação expressa e mudança de referência não reiniciam o prazo original.
- **FR-346**: Retirar evento e detalhes atomicamente com evidência mínima e identidade
  irreversível, revalidando disputas e contando somente confirmações, sem restauração
  em estado antigo, retomada ou outra empresa.
- **FR-347**: Preservar recibos de originais e retirada cadastral, conteúdo técnico de
  deduplicação, arquivos, cadastros, reservas, filas e demais fontes de negócio.
- **FR-348**: Usar operação e manutenção conservadora existentes, com documentação e
  limites explícitos, sem novo trabalho físico, privilégio, agendamento, prazo fiscal,
  fornecedor ou conclusão do IMP-017.

- **FR-349**: Abranger documento carregado inteiro arquivado ou excluído com exatamente
  uma versão pronta e um original de conhecimento exclusivo comprovado, preservando formas
  vigentes, compartilhadas, múltiplas fora da US41/US42 ou desconhecidas.
- **FR-350**: Aplicar 30 dias desde a retirada durável do documento, sem usar idade do
  arquivo, cache agregado ou expurgo técnico como marco alternativo ou nova carência.
- **FR-351**: Comprovar empresa, original, versão, extração, indexação, retirada, limpeza
  vetorial e trabalho assíncrono exclusivo pelas fontes atuais, preservando prova incompleta,
  divergente ou futura e propagando falhas operacionais.
- **FR-352**: Respeitar impedimentos ativos, inclusive com revisão vencida, capturas de IA,
  vínculos de negócio e proteções de exportação; liberação não reinicia o prazo original.
- **FR-353**: Retirar atomicamente título, versões, texto, chunks, manifestos e trabalho
  exclusivo e vedar novas leituras, metadados e exportações do original desativado,
  preservando os contratos de operações previamente admitidas.
- **FR-354**: Registrar origem e identidade técnica mínima durável do original retirado,
  sem copiar título, nome, texto, checksum ou hash de conteúdo em recibos, status ou logs.
- **FR-355**: Limpar o original local exato e staging atribuível com a coordenação física
  vigente, fora da transação de negócio, confirmando purga somente após término efetivo
  da limpeza e retirada atômica dos metadados do arquivo.
- **FR-356**: Distinguir retirada lógica, limpeza física pendente e purga confirmada;
  falhas, cancelamentos e retentativas preservam evidência e só contam sucessos confirmados.
- **FR-357**: Impedir restauração por reentrega, identidades aposentadas ou escritor com
  estado antigo, sem repetir efeitos; novo conteúdo legítimo usa identidades próprias.
- **FR-358**: Revalidar fontes e impedimentos durante disputas, com isolamento por empresa,
  confirmação atômica e coordenação das leituras, exportações e escritores, sem manter
  transação de negócio aberta durante a limpeza física.
- **FR-359**: Preservar contratos de conhecimento manual, anexos, auditoria e arquivos fora
  do recorte; manutenção conserva fontes vivas e recusa perda de evidências de retirada.
- **FR-360**: Oferecer operação explícita, limitada e observável, sem nova autoridade,
  interface pública, agendamento ou fornecedor, distinguindo a prova local das cópias ZIP,
  dados externos, backups, conservação fiscal e restante do IMP-017.

- **FR-361**: Abranger documento carregado inteiro retirado com duas ou mais revisões
  prontas e consecutivas de metadados que reutilizam um único original exclusivo do documento.
- **FR-362**: Aplicar os 30 dias desde a retirada durável do documento inteiro, sem contar
  nova carência por versão, edição, limpeza técnica ou confirmação física.
- **FR-363**: Comprovar o conjunto exato de versões, seu original comum, processamento,
  publicação e substituição quando existentes, retirada e limpeza integral de cada origem.
- **FR-364**: Preservar o conjunto diante de versão ausente, duplicada, não consecutiva,
  incompleta, vigente, divergente ou futura, arquivo distinto fora da US42 ou compartilhado com outro
  documento, captura, impedimento ativo, proteção de exportação ou efeitos incertos.
- **FR-365**: Retirar todas as versões, títulos, textos, metadados privados, cópias e
  trabalho exclusivo atomicamente, sem aceitar comprovação válida apenas para parte delas.
- **FR-366**: Conservar evidência mínima do conjunto exato retirado e da origem comum,
  sem nova cópia de título, nome, texto, metadados privados ou hash de conteúdo.
- **FR-367**: Reutilizar a limpeza recuperável do único original, distinguindo retirada
  lógica, pendência e purga confirmada; falha, cancelamento e disputa não contam sucesso parcial.
- **FR-368**: Revalidar identidade, escopo e proteções em leituras, exportações, replays
  e escritores antigos, impedindo divulgação ou restauração de qualquer versão retirada.
- **FR-369**: Preservar os contratos de uma versão, conhecimento manual, anexos e auditoria,
  os dados de outra empresa e as garantias conservadoras de operação e manutenção.
- **FR-370**: Documentar a ampliação e seus limites com prova do fluxo real, sem criar
  autoridade, agendamento, prazo fiscal, fornecedor ou certificação integral do IMP-017.

- **FR-371**: Abranger documento carregado inteiro retirado com versões prontas e
  consecutivas e dois ou mais originais exclusivos, incluindo revisões de metadados que
  reutilizam o último original carregado, dentro do conjunto integralmente comprovado.
- **FR-372**: Aplicar os mesmos 30 dias desde a retirada durável do documento inteiro,
  sem novas carências por versão, arquivo ou conclusão técnica posterior.
- **FR-373**: Comprovar todos os originais e suas versões, processamento, publicação,
  substituição, retirada e limpeza, preservando lacunas, divergências e histórias incertas.
- **FR-374**: Preservar o conjunto inteiro quando qualquer origem tiver impedimento ativo,
  captura, proteção de exportação, compartilhamento externo ou efeito incompatível pendente.
- **FR-375**: Retirar o conteúdo e desativar todos os originais atomicamente com evidência
  mínima do conjunto exato de versões e arquivos, sem copiar conteúdo, nome ou hash privado.
- **FR-376**: Limpar cada original exato de modo recuperável fora da transação de negócio,
  confirmando seus metadados e estado individual somente após a conclusão efetiva.
- **FR-377**: Retomar falhas, cancelamentos, disputas e lotes parciais sem saltar originais,
  restaurar dados ou contar sucesso parcial; não alegar purga integral com pendências.
- **FR-378**: Revalidar leituras, exportações, replays e escritores antigos para todos os
  arquivos e versões, preservando isolamento e identidade irreversível em cada origem.
- **FR-379**: Conservar os contratos anteriores e a manutenção sem perda de história,
  permitindo ao operador retomar após um documento inteiro ou entre seus originais.
- **FR-380**: Demonstrar a capacidade e os limites reais sem nova autoridade, agendamento,
  prazo fiscal, fornecedor, backup certificado ou conclusão integral do IMP-017.

- **FR-381**: Abranger conversa iniciada em modo automático com texto recebido ou notas,
  único encaminhamento manual dirigido, fechamento direto ou após uma assunção pelo
  destinatário, sem outras mudanças de controle, e sua única notificação interna lida
  pelo destinatário até o fechamento, com toda a história comprovada.
- **FR-382**: Aplicar os180dias aprovados desde a última atividade de negócio comprovada,
  mantendo reservas e conclusão desconhecida protegidas; não criar prazo de notificação,
  estender prazo pela limpeza técnica ou deduzir conclusão de reserva por cancelamento.
- **FR-383**: Retirar conjuntamente as fontes elegíveis da conversa, motivo/resumo do
  encaminhamento, motivo duplicado no evento e notificação exata, preservando fatos técnicos.
- **FR-384**: Conservar somente referências opacas mínimas que comprovem o conjunto retirado
  e impeçam restauração; não copiar motivo, resumo, contato, destinatário, chave livre ou hash.
- **FR-385**: Proteger o conjunto inteiro diante de impedimentos, capturas, exportações,
  reservas, efeitos incompatíveis, origem automática, transferência, multiplicidade,
  leitura tardia ou fonte ausente/divergente/desconhecida; não liberar outros bloqueios.
- **FR-386**: Revalidar autoridade e visão atual antes de listar ou marcar notificações,
  inclusive após espera; impedir acesso de outra empresa ou destinatário e divulgação
  de conteúdo retirado por leitura antiga sem ampliar permissões de suporte.
- **FR-387**: Confirmar retirada e evidência exatas atomicamente; falha, cancelamento ou
  disputa não deixam cópias parcialmente retiradas ou contagem anterior à confirmação.
- **FR-388**: Tornar retomada idempotente e impedir reinserção do encaminhamento/notificação
  e restauração do motivo no evento; nova atividade legítima posterior não invalida
  prova completa anterior nem reaproveita identidades retiradas.
- **FR-389**: Exigir prova de todas as cópias e da origem manual enquanto estão presentes;
  omissão de comprovante ou ausência isolada não comprovam descarte. Preservar controle,
  cadastro e auditoria, sem alegar anonimização de contato ou apagar seu histórico técnico.
- **FR-390**: Preservar contratos anteriores e manutenção sem perda de evidência; demonstrar
  somente capacidade local, sem novo prazo fiscal, fornecedor, backup, privilégio,
  agendamento ou conclusão integral do IMP-017 e sem antecipar IMP-018/G1.

- **FR-391**: Abranger o conjunto cadastral anteriormente elegível, com encaminhamento
  manual terminal e todas as suas cópias retiradas pelaUS43, cujo único impedimento
  restante são os comprovantes e testemunhos técnicos desse mesmo fluxo.
- **FR-392**: Usar os180dias desde a última atividade de negócio já comprovada, sem nova
  espera a partir da limpeza técnica ou da retirada cadastral; reservas e conclusão
  desconhecida permanecem protegidas, sem presumir conservação específica.
- **FR-393**: Retirar contato, identidade no canal e cadastro da conversa integralmente,
  mantendo somente evidências mínimas sem telefone, motivo, resumo, hash ou mapa entre
  identificadores antigos e o sujeito opaco; não criar identidades fictícias para leitores.
- **FR-394**: Preservar os comprovantes do conteúdo e da retirada cadastral e os testemunhos
  técnicos exatos de encaminhamento, fechamento e assunção quando houver, validando
  escopo, revisão, autoria, modos e tempos sem depender da raiz retirada.
- **FR-395**: Comprovar auditoria manual presente e mover somente a referência do sujeito,
  mantendo seus fatos, prazo e impedimentos; origem automática, duplicada ou desconhecida
  preserva o conjunto. Auditoria legitimamente retirada depois da prova não é recriada.
- **FR-396**: Manter todos os impedimentos anteriores, inclusive holds vencidos sem
  liberação, reservas, capturas, exportações, despachos e fontes incompletas/divergentes;
  nenhuma fonte isolada ou ausência de conteúdo comprova descarte cadastral.
- **FR-397**: Confirmar as mudanças de associação, exclusões e conclusão atomicamente;
  falha, cancelamento, disputa ou retomada não deixam testemunhos órfãos, cadastro
  parcialmente removido ou contagens duplicadas/anteriormente confirmadas por engano.
- **FR-398**: Impedir restauração por estado antigo e reatribuição de testemunhos,
  mantendo replay antigo autenticado inofensivo e novo atendimento legítimo com identidade
  nova; preservar a validade de comprovantes anteriores em consultas posteriores.
- **FR-399**: Distinguir fatos técnicos opacos de histórico de conversa viva em leitores,
  reconstituição e exportação, mantendo autoridade atual, isolamento e os contratos
  de negócio; não expor eventos opacos por identificadores inventados ou novas permissões.
- **FR-400**: Preservar manutenção sem perda de história e demonstrar os limites locais;
  não ampliar descarte para outras notificações, obrigações fiscais, reservas específicas,
  fornecedores, backups ou certificação integral do IMP-017/IMP-018/G1.

- **FR-401**: Abranger auditoria comprovada de encaminhamento manual dos dois fluxos
  US43/44 e fatos de assunção e fechamento de seus testemunhos opacos; preservar as
  regras existentes para fatos ainda ligados a conversas vivas e demais origens.
- **FR-402**: Aplicar12meses de calendário UTC desde cada fato, inclusive o aniversário
  e ajuste ao último dia válido do mês; limpeza cadastral, impedimentos e retentativas
  não reiniciam esse prazo nem criam outra espera.
- **FR-403**: Comprovar origem única, empresa, sujeito, autoria histórica, instante,
  revisão, destinatário e detalhes exatos e não ambíguos; a prova opaca deve continuar
  válida sem o cadastro ou presença das outras auditorias do fluxo.
- **FR-404**: Reconhecer fato manual canônico vivo para proteção e reconstituição,
  preservando sua auditoria até a conclusão cadastral daUS44; não retirar a fonte que
  ainda é necessária para comprovar a elegibilidade do cadastro.
- **FR-405**: Manter impedimentos ativos mesmo com revisão vencida, exigindo liberação
  efetiva; histórico criado antes da retirada cadastral continua válido depois dela,
  sem exigir autorização atual do autor histórico ou mudar a autoridade do operador.
- **FR-406**: Confirmar retirada, comprovante mínimo e aposentadoria da identidade de
  cada auditoria atomicamente; falha, cancelamento, disputa ou retry não deixam estado
  parcial nem contam resultado antes da confirmação.
- **FR-407**: Retirar somente a auditoria elegível, sem modificar os testemunhos,
  comprovantes de conteúdo/cadastro, impedimentos, originais ou identidades globais,
  e sem recriar auditorias já retiradas ou copiar seus detalhes para a evidência mínima.
- **FR-408**: Impedir restauração ou reatribuição por estado antigo, inclusive em outra
  empresa, mantendo o isolamento e a validade dos comprovantes depois da retirada.
- **FR-409**: Preservar fontes automáticas, divergentes, duplicadas ou sem prova e
  demais43origens; manutenção não pode descartar história ou enfraquecer seus contratos.
- **FR-410**: Reutilizar a operação limitada existente e demonstrar resultado e limites
  locais sem ampliar prazo, permissão, conservação fiscal/reservas específicas,
  fornecedor, backup, cópia externa ou aceite integral doIMP017/IMP018/G1.

- **FR-411**: Abranger a única notificação interna dirigida dos mesmos dois fluxos
  manuais simples US43, quando a primeira leitura ocorre depois do fechamento e é
  comprovada até a avaliação; conservar os demais critérios de elegibilidade.
- **FR-412**: Manter180dias desde a última atividade de negócio comprovada, sem incluir
  a simples leitura da notificação como novo gatilho ou reiniciar prazo; leitura
  posterior ao vencimento permite a próxima avaliação sem espera adicional.
- **FR-413**: Exigir leitura com origem, destinatário e cronologia coerentes, entre a
  criação da notificação e a avaliação; leitura futura ou divergente protege todo o
  conjunto, inclusive quando o prazo de negócio já venceu.
- **FR-414**: Retirar mensagens, notas, cópias de entrada, motivo/resumo do encaminhamento,
  cópia do motivo no evento e notificação elegíveis conjuntamente, com comprovantes
  mínimos exatos; não retirar apenas a parte reconhecida da história.
- **FR-415**: Preservar fatos e comprovantes US43 e sua validade nas retiradas cadastral
  US44 e de auditoria US45, mantendo os prazos originais e sem copiar conteúdo pessoal,
  instante de leitura ou outro vínculo privado para a evidência mínima.
- **FR-416**: Manter os impedimentos anteriores e fontes fora do recorte, inclusive
  holds vencidos sem liberação, reservas, capturas, exportações, despachos, notificações
  adicionais e histórias automáticas, transferidas ou desconhecidas.
- **FR-417**: Conservar autoridade atual, destinatário e empresa em consulta/marcação,
  inclusive após espera, e leitura autorizada idempotente; estado ou token antigo não
  pode criar a prova que habilita o descarte.
- **FR-418**: Confirmar fontes e evidências atomicamente; falha, cancelamento, disputa,
  retomada ou escrita antiga não deixam estado parcial, identidade restaurada ou
  contagem duplicada/anterior à confirmação.
- **FR-419**: Preservar história e contratos na manutenção, sem fabricar cronologia
  que já não está disponível, apagar comprovantes ou ampliar descarte para dados incertos.
- **FR-420**: Usar o executor limitado existente e demonstrar capacidade e limites
  locais, sem novo prazo de notificações, permissão, conservação fiscal/reservas
  específicas, fornecedor, backup, efeito externo ou aceite integral017/018/G1.

- **FR-421**: Abranger estritamente o fluxo dirigido de iniciar em IA, encaminhar
  manualmente, assumir pelo mesmo destinatário, devolver à IA e encerrar, sem outras
  mudanças de controle, com única notificação lida até a avaliação.
- **FR-422**: Manter180dias desde a última atividade de negócio comprovada e12meses
  de calendário UTC para cada auditoria; leitura, retirada e impedimentos não reiniciam
  esses prazos nem criam outra espera após a devolução.
- **FR-423**: Comprovar empresa, sequência, autoria, destinatário, modos e cronologia
  de cada fato; o encaminhamento é resolvido por quem devolve e no instante da devolução,
  permitindo pessoa autorizada distinta no encerramento posterior.
- **FR-424**: Retirar conjuntamente as mesmas cópias de mensagens, notas, entradas,
  encaminhamento, motivo duplicado e notificação, conservando os comprovantes mínimos
  existentes, sem copiar conteúdo pessoal, leitura ou mapa de cadastros anteriores.
- **FR-425**: Permitir retirada cadastral elegível após a limpeza e conservar os quatro
  testemunhos de encaminhar, assumir, devolver e encerrar; distinguir esses fatos opacos
  de histórico operacional vivo e manter provas válidas sem as três raízes removidas.
- **FR-426**: Comprovar a auditoria própria de cada testemunho opaco, inclusive devolução,
  sem exigir presença das demais auditorias; a auditoria manual continua preservada até
  a retirada cadastral, e fatos/impedimentos históricos conservam validade e prazos.
- **FR-427**: Preservar fontes automáticas, transferidas, adicionais, divergentes ou
  desconhecidas e impedimentos anteriores, incluindo reserva, captura, exportação,
  despacho e hold vencido sem liberação efetiva.
- **FR-428**: Confirmar mudanças e evidências atomicamente e impedir restauração por
  estado antigo, reatribuição ou outra empresa; falha, cancelamento, disputa e repetição
  não deixam exclusão parcial nem contagem duplicada ou anterior à confirmação.
- **FR-429**: Preservar manutenção sem perda de história e contratos dos dois fluxos
  anteriores; não fazer a prova depender de auditoria legitimamente retirada nem
  enfraquecer isolamento, autoridade atual, leitores ou projeções públicas.
- **FR-430**: Reutilizar operações limitadas existentes e documentar resultado e limites
  sem ampliar autoridade, prazo, retenção fiscal/reserva específica, fornecedor,
  backup, efeito externo ou aceite integral doIMP017/018/G1.

- **FR-431**: Abranger os dois históricos exatos encaminhar→assumir→fechar e
  encaminhar→assumir→devolver à IA→fechar, permitindo assunção por outro membro
  autorizado e mantendo única notificação dirigida, sem outras mudanças de controle.
- **FR-432**: Distinguir o destinatário original do responsável que assumiu; manter
  destinatário, origem e leitura comprovada da notificação original, sem transferi-la
  ou conceder acesso a quem assumiu apenas por esse fato.
- **FR-433**: Comprovar autoria, empresa, sequência, modos e cronologia de cada etapa;
  fechamento humano mantém o responsável da assunção e resolve o encaminhamento no
  fechamento; após devolução, a resolução pertence à devolução e o fechamento é distinto.
- **FR-434**: Conservar180dias desde a atividade de negócio e12meses de calendário UTC
  por auditoria, sem novo prazo pela leitura, assunção diferente ou retirada; preservar
  fontes automáticas, adicionais, desconhecidas e todos os impedimentos anteriores.
- **FR-435**: Retirar conjuntamente as mesmas cópias e permitir retirada cadastral
  posterior, conservando os mesmos comprovantes mínimos e três ou quatro testemunhos
  exatos, com contagem original de quatro ou cinco eventos e sem novos dados pessoais.
- **FR-436**: Manter auditorias e impedimentos históricos verificáveis pelo próprio
  fato, sem depender de auditorias irmãs, raiz removida ou papel atual de autoria;
  auditoria manual permanece protegida até a retirada cadastral completa.
- **FR-437**: Confirmar exclusões e evidências atomicamente, impedindo restauração,
  reatribuição ou exposição em outra empresa por estado antigo; falha, disputa,
  cancelamento e repetição não geram estado parcial ou contagem antecipada/duplicada.
- **FR-438**: Preservar manutenção e contratos anteriores sem perder história; usar
  operações limitadas existentes e documentar limites locais, mantendo pendências de
  conservação específica, fornecedor, backups, frontend e aceite integral do pacote.

- **FR-439**: Abranger somente encaminhamento manual sem alvo explícito, com única
  notificação interna real desde sua criação, nos três históricos conhecidos: fechar
  diretamente, assumir e fechar, ou assumir, devolver à IA e fechar, sem controle extra.
- **FR-440**: Comprovar o destinatário da notificação própria, origem, leitura e
  cronologia, conservando autoridade atual e isolamento; não reconstruir destinatários
  pela equipe atual ou atribuir leitura a quem assumiu ou encerrou.
- **FR-441**: Aplicar180dias desde a atividade de negócio e12meses de calendário UTC
  por auditoria, sem novo prazo pela leitura, pela ausência de alvo ou por retirada;
  conservar todos os impedimentos e contratos anteriores.
- **FR-442**: Retirar conjuntamente as mesmas cópias e permitir retirada cadastral
  posterior, preservando comprovantes mínimos e dois, três ou quatro testemunhos exatos,
  com contagem original de três, quatro ou cinco eventos, sem novos dados pessoais.
- **FR-443**: Reconhecer a auditoria manual comprovada sem alvo para proteção enquanto
  viva, antes da leitura ou fechamento, independentemente de notificações posteriores;
  conservar impedimentos e observações históricos e retirar a auditoria somente após
  a retirada cadastral comprovada, pelo próprio fato e prazo, sem auditorias irmãs.
- **FR-444**: Preservar todo o conjunto quando houver notificações adicionais,
  cronologia/autoria/destinatário divergentes, origem automática, controle adicional,
  fonte desconhecida, reserva, captura, exportação, efeito ou hold sem liberação efetiva.
- **FR-445**: Confirmar exclusões e evidências atomicamente, impedindo restauração ou
  reatribuição por estado antigo e entre empresas; falha, cancelamento, disputa e retry
  não deixam estado parcial nem contagem antecipada/duplicada.
- **FR-446**: Preservar manutenção sem perder comprovantes ou impedimentos anteriores,
  inclusive criados com cadastro vivo; manter contratos e operações limitadas existentes
  e documentar limites locais e pendências de conservação específica, fornecedor,
  backups, frontend e aceite integral.

- **FR-447**: Abranger a única notificação interna original ainda não lida nos três
  históricos manuais conhecidos e terminais, com ou sem alvo explícito, encaminhamento
  resolvido e conversa fechada, sem mudanças adicionais de controle.
- **FR-448**: Exigir origem, empresa, destinatário e cronologia íntegros da notificação
  não lida, sem instante de leitura ou atualização posterior à criação; estado ou datas
  divergentes preservam o conjunto e não são normalizados para permitir descarte.
- **FR-449**: Aplicar180dias desde a última atividade de negócio comprovada, sem novo
  prazo de notificação ou reinício por ausência de leitura, leitura posterior ou limpeza;
  os fluxos já lidos conservam as regras e prazos existentes.
- **FR-450**: Retirar conjuntamente as mesmas cópias e criar os mesmos comprovantes
  mínimos, sem marcar leitura, inventar seu instante/autor, gerar novo fato de leitura
  ou acrescentar informação pessoal para distinguir o estado anterior.
- **FR-451**: Conservar destinatário, autoridade atual, isolamento e revalidação após
  espera em consultas e marcação; assumir não transfere o aviso, e estado antigo não
  expõe nem restaura conteúdo ou notificação já retirados.
- **FR-452**: Manter válidos os mínimos, testemunhos, retirada cadastral posterior e
  auditorias nos seus próprios12meses de calendário UTC, incluindo impedimentos e
  observações anteriores, sem dependência do aviso removido ou presunção de leitura.
- **FR-453**: Preservar holds sem liberação efetiva, reservas, capturas, exportações,
  despachos, avisos adicionais, fontes automáticas/indeterminadas e demais impedimentos;
  falha, cancelamento, disputa ou retry não deixam estado parcial ou contagem indevida.
- **FR-454**: Preservar manutenção e contratos anteriores sem fabricar leitura para
  comprovantes que não a registram, recusando reversão incompatível; reutilizar as
  operações limitadas existentes e documentar limites locais e pendências externas,
  sem nova autoridade, prazo específico ou aceite integral do pacote.

- **FR-455**: Abranger2a100avisos internos originais de um único encaminhamento manual
  sem alvo explícito, nos três históricos terminais conhecidos, para destinatários
  distintos da mesma empresa; manter os casos singulares anteriores.
- **FR-456**: Provar o conjunto completo ligado à conversa ou ao encaminhamento, com
  origem, destinatários, vínculos, identidade e datas íntegros em cada aviso. Aviso
  adicional, posterior, incerto, duplicado ou conjunto acima do limite protege tudo.
- **FR-457**: Aceitar avisos lidos, não lidos e mistos somente segundo as provas anteriores
  de cada estado, sem leitura fictícia ou reinício dos180dias de atividade de negócio.
- **FR-458**: Exigir comprovantes mínimos de todo o conjunto antes de aposentar qualquer
  identidade ou confirmar remoção de suas fontes, inclusive em operações parciais;
  não permitir que a retirada de um aviso reduza o conjunto ainda pendente de prova.
- **FR-459**: Manter um comprovante mínimo próprio por aviso, sem conteúdo, estado de
  leitura ou novos dados pessoais; remover todas as cópias antes de finalizar o
  encaminhamento e preservar a mesma época e fatos únicos de controle.
- **FR-460**: Permitir retirada cadastral posterior com testemunhos únicos por fato real,
  mantendo a contagem original de eventos, mesmo quando vários comprovantes o referem.
- **FR-461**: Manter auditoria e impedimentos anteriores válidos, contando cada fato uma
  só vez e conservando ambiguidade entre fatos distintos, prazos próprios e referências
  a qualquer aviso do grupo, sem depender de avisos já eliminados.
- **FR-462**: Preservar destinatário e autoridade atuais, isolamento e visão confirmada
  após espera nas leituras; assunção não transfere avisos e estado antigo não expõe,
  modifica ou restaura identidade já retirada.
- **FR-463**: Conservar todos os impedimentos anteriores, inclusive holds não liberados,
  reservas, capturas, exportações, efeitos, fontes automáticas ou desconhecidas. Falha,
  cancelamento e repetição preservam atomicidade e contagem somente após confirmação.
- **FR-464**: Preservar manutenção segura e história singular compatível, recusando antes
  de mudanças uma reversão incompatível com grupos plurais, sem descarte de comprovantes;
  documentar limites e pendências sem novo prazo, autoridade ou aceite integral do pacote.

- **FR-465**: Abranger o conjunto de2a100avisos de um único encaminhamento manual
  sem alvo nos três históricos terminais conhecidos, com ao menos um aviso original
  e avisos posteriores íntegros para destinatários distintos; manter os casos anteriores.
- **FR-466**: Exigir para cada aviso posterior uma mensagem recebida comprovada da
  mesma empresa e conversa, processada no instante de sua criação, dentro da janela
  entre criação e resolução do mesmo encaminhamento, sem aceitar apenas proximidade temporal.
- **FR-467**: Distinguir recebimento de processamento; uma entrada recebida antes
  pode ser processada durante o encaminhamento, desde que sua origem seja íntegra.
  Não exigir igualdade entre esses dois instantes nem inventar atividade de negócio.
- **FR-468**: Aplicar os mesmos180dias e provas individuais dos estados lido/não lido,
  sem leitura fictícia, reinício de prazo ou normalização de relógios divergentes.
- **FR-469**: Preservar comprovação integral antes de qualquer aposentadoria e remoção,
  mesmos mínimos por aviso, fatos e contagens únicos de cadastro/auditoria, com prazos
  próprios e observações anteriores válidas após eliminar as fontes de origem.
- **FR-470**: Preservar autoridade atual, destinatário, isolamento e todas as proteções
  anteriores. Entrada ausente ou não comprovada, aviso fora da janela, estado incerto,
  efeito ou impedimento protegem o conjunto inteiro, sem selecionar só avisos válidos.
- **FR-471**: Confirmar somente conjuntos completos em falha, cancelamento, disputa,
  repetição ou escrita antiga; impedir exposição, restauração, chave parcial e contagem
  anterior ao commit ou duplicada, mantendo as operações limitadas existentes.
- **FR-472**: Preservar manutenção e história compatível, recusando reversão que exige
  informação ausente dos mínimos, sem apagá-los ou acrescentar dados pessoais para
  facilitá-la; registrar limites e pendências sem declarar todo o pacote concluído.

- **FR-473**: Disponibilizar execução local coordenada, iniciada explicitamente, de
  conteúdo, cadastro e auditoria já elegíveis, nessa ordem, com uma rodada limitada
  ou repetição contínua até parada, mantendo os executores individuais existentes.
- **FR-474**: Manter progresso independente e limite de1a100candidatos por etapa por
  rodada, retomando a avaliação após o fim de cada varredura; reinício reavalia o
  estado atual sem prometer cursor persistente ou exclusividade global de varredura.
- **FR-475**: Reutilizar integralmente elegibilidade, prazos, impedimentos, isolamento,
  ordem de locks, comprovantes e autorização operacional das etapas existentes;
  coordenação não concede permissão nem torna uma fonte protegida elegível.
- **FR-476**: Contar resultados de remoção somente após a confirmação individual,
  preservando confirmações anteriores quando uma etapa posterior falha. Repetição e
  execução concorrente não duplicam efeitos nem contagens de retirada confirmada.
- **FR-477**: Respeitar parada e cancelamento entre etapas e candidatos, sem iniciar
  trabalho posterior após observar parada; operação interrompida confirma por inteiro
  ou volta ao estado anterior segundo as garantias existentes e reinicia com segurança.
- **FR-478**: Relatar falha por etapa sem interromper progresso independente seguro,
  conservar seu progresso anterior quando a busca de candidatos falha e sinalizar
  falhas no resultado final, sem expor detalhes internos ou apresentar falha como sucesso.
- **FR-479**: Oferecer consulta de situação somente leitura e saída limitada a contagens
  por etapa ou erro genérico, rejeitando limites e configuração inválidos antes da
  remoção; não emitir conteúdo, credenciais, identificadores ou cursores percorridos.
- **FR-480**: Manter início explícito e compatibilidade com os comandos existentes,
  sem inicialização automática pela aplicação, deploy, novo prazo, permissão, descarte
  físico ou efeitos de provedor. Registrar limites operacionais e pendências do pacote.

- **FR-481**: Abranger a primeira retirada de encaminhamentos de um histórico manual
  que começa com abertura e encaminhamento inicial e termina fechado, com sequência
  íntegra de até100fatos de controle incluindo a abertura e de1a100avisos ao todo.
  Conjunto acima do limite é preservado integralmente, sem truncar a prova.
- **FR-482**: Comprovar a sequência inteira de estados, responsável e encaminhamento
  ativo segundo os controles existentes: novos encaminhamentos em IA, assunção e
  reassunção permitidas, transferência humana com encaminhamento ativo, devolução,
  fechamento e reabertura manual cujo novo modo seja IA, sem conceder nova autoridade.
- **FR-483**: Ligar unicamente cada encaminhamento ao seu fato original, destinatário
  original, último recebimento comprovado e primeira resolução pertinente, com autor
  e relógios próprios; mensagem posterior de outro trecho não reescreve sua atividade.
- **FR-484**: Comprovar todos os avisos relacionados e suas origens individuais de
  encaminhamento, entrada recebida ou transferência, inclusive destinatário, vínculo,
  estado e relógios. Transferência preserva o alvo original do encaminhamento e o
  aviso próprio do novo destinatário; dados incertos ou ligação ambígua protegem tudo.
- **FR-485**: Exigir os comprovantes de todo o conjunto antes da primeira aposentadoria
  de identidade ou remoção, inclusive em operações parciais; comprovar um encaminhamento
  não pode reduzir o conjunto ainda pendente dos demais.
- **FR-486**: Aplicar os mesmos180dias da última atividade de negócio comprovada,
  sem leitura fictícia, normalização de relógio ou reinício por limpeza; manter os
  mínimos por aviso, sem novos dados pessoais persistidos ou mapa das antigas raízes.
- **FR-487**: Permitir retirada cadastral posterior com testemunhos únicos de todos os
  controles conhecidos e contagem original dos fatos, independentemente do número de
  comprovantes por fato, sem depender das fontes já eliminadas.
- **FR-488**: Abranger auditoria de transferência comprovada e dos encaminhamentos
  deste histórico, com origem e observações anteriores válidas antes e depois da
  retirada, sem depender de avisos atuais ou papel posterior. Aplicar12meses por fato
  e permitir retirada somente depois do cadastro correspondente e demais proteções.
- **FR-489**: Preservar destinatário, autoridade atual, isolamento e visão confirmada
  após espera nas leituras; assunção ou transferência não transfere avisos antigos e
  escrita antiga não altera, revela ou restaura identidade ou testemunha retirada.
- **FR-490**: Manter todas as proteções anteriores e preservar história com lacunas,
  ambiguidade, fonte automática, transferência sem encaminhamento ativo, reabertura
  que cria encaminhamento automático ou limpeza anterior que impeça reconstrução;
  não ampliar retenção fiscal, financeira ou de reserva específica sem definição.
- **FR-491**: Confirmar somente conjuntos completos em falha, cancelamento, disputa
  ou repetição, com recuperação e contagem apenas após commit, sem contagem duplicada
  e sem permitir que estado antigo ou operação parcial contorne a prova integral.
- **FR-492**: Preservar histórias e contratos antigos compatíveis, recusando manutenção
  incompatível por seu conteúdo e não apenas pelo número de etapas, incluindo
  observação de transferência anterior à retirada; documentar prova, limites e
  pendências sem novo prazo, autoridade ou declaração de conclusão de todo o pacote.

- **FR-493**: Oferecer operação local explicitamente iniciada que coordena retirada
  lógica de conhecimento e limpeza dos originais locais já autorizados, em rodada
  única, contínua ou consulta de estado, sem início automático na aplicação.
- **FR-494**: Reusar a elegibilidade, prazo atual de30dias e impedimentos de cada
  etapa, sem ampliar origens, eliminar provas pendentes, arquivos compartilhados ou
  dados protegidos, nem transformar suporte temporário em autorização de descarte.
- **FR-495**: Manter progresso independente por etapa, com lotes de1a100por etapa,
  retomada depois da parada e retorno ao início após seu próprio fim, sem depender
  de um cursor global exclusivo ou de persistir novos identificadores pessoais.
- **FR-496**: Separar contagens de retirada lógica e de limpeza física confirmada;
  contar sucesso somente após a confirmação durável pertinente. Arquivo ausente após
  falha não conta confirmação e a retentativa não regenera os bytes retirados.
- **FR-497**: Isolar falhas entre pendências independentes, preservar confirmações
  anteriores, respeitar parada entre etapas e cancelamento durante operações, mantendo
  recuperáveis as pendências e refletindo qualquer falha observada no encerramento.
- **FR-498**: Preservar isolamento, proteção de leituras, vedação de restauração e
  os critérios atuais de confirmação e recuperação de cada original, inclusive com
  dois operadores, sem escolher arquivos pelo caminho fornecido ou efeitos remotos.
- **FR-499**: Consultar contagens sem acessar arquivos, rejeitar uso inválido antes
  de efeitos e distinguir sucesso, falha e uso inválido no encerramento; saída de
  resultados apenas com contagens, erros sem conteúdo, caminhos, cursores ou credenciais.
- **FR-500**: Preservar operações individuais e contratos existentes, documentar
  operação e recuperação com evidência proporcional real, sem novo prazo, origem,
  autoridade, cópia pessoal ou declaração de produção ou conclusão integral do pacote.

- **FR-501**: Compor dois ou mais cortes completos de encaminhamento manual na mesma
  conversa, com reabertura em IA e novo encaminhamento nos trechos posteriores,
  preservando o limite atual de100controles do histórico e1a100avisos por retirada.
- **FR-502**: Comprovar a sequência conhecida inteira, os cortes anteriores concluídos
  e o trecho atual, incluindo retiradas de notas sem novo controle; manter autoria,
  origem de cada aviso, responsável, encaminhamento e resolução próprios de cada trecho.
- **FR-503**: Admitir atividade anterior já retirada somente por sua prova histórica
  íntegra, imutável e do mesmo sujeito, sem reconstruir mensagens ou copiar novo dado
  pessoal; empate, lacuna ou vínculo incerto protege todo o conjunto atual.
- **FR-504**: Exigir cobertura integral do corte atual antes de aposentar identidade
  ou remover suas cópias, sem reabrir, alterar ou reutilizar comprovante antigo como
  autorização suficiente para o conteúdo novo; manter180dias da atividade pertinente.
- **FR-505**: Permitir retirada cadastral somente com todos os cortes e conteúdos
  atuais comprovados, preservando fatos de controle únicos e contagem original, com
  cada testemunha atribuída a um único corte e sem depender das cópias eliminadas.
- **FR-506**: Preservar fatos e observações de auditoria antes e depois da composição,
  com12meses próprios por fato e proteções vigentes, sem reiniciar prazo por retirada
  posterior ou exigir novamente auditoria que podia ter sido retirada legitimamente.
- **FR-507**: Preservar autoridade atual, isolamento, holds, reservas, capturas,
  exportação e efeitos pendentes, atomicidade, recuperação e vedação de restauração,
  inclusive sob operação parcial, disputa, cancelamento, falha e escrita antiga.
- **FR-508**: Conservar contratos e histórias anteriores compatíveis e recusar
  manutenção incompatível antes de alterar provas, documentando limites sem nova
  política, autoridade, dado pessoal, prazo, produção ou conclusão integral do pacote.

- **FR-509**: Retirar o lote manual posterior a corte completo comprovado mesmo
  quando não há nova mensagem nem nota, após180dias da própria atividade e com
  sequência conhecida inteira; manter100controles e1a100avisos por retirada.
- **FR-510**: Distinguir cortes sucessivos pelo avanço do atendimento e do conteúdo,
  aceitando total de mensagens inalterado somente com novo corte manual completo;
  notas e cortes com conteúdo continuam a avançar suas próprias fronteiras.
- **FR-511**: Exigir prova integral do lote atual e dos cortes anteriores antes
  de retirar fontes ou concluir comprovante sem mensagem; ausência de conteúdo não
  é autorização, e recibos anteriores não substituem a comprovação das novas fontes.
- **FR-512**: Preservar atividade histórica imutável do próprio sujeito e tomar
  a atividade atual pertinente para o prazo, sem criar nota artificial, recuperar
  texto ou conservar novo dado pessoal para provar ausência de mensagem.
- **FR-513**: Incluir esses lotes nos processos e contagens existentes, confirmar
  resultados somente após persistência e retomar/repetir sem duplicar comprovante,
  confundir lote pendente com conversa vazia ou exigir novo comando do operador.
- **FR-514**: Compor cortes com e sem mensagem na retirada cadastral e auditoria,
  preservando dono único por fato, contagens verdadeiras, observações históricas e
  12meses por fato, sem reset por corte posterior ou dependência de cópia eliminada.
- **FR-515**: Preservar tenant, autoridade atual, holds, reservas, capturas,
  exportação e efeitos pendentes, atomicidade, recuperação, anti-replay e vedação
  de restauração, inclusive sob falha, disputa, cancelamento e operação parcial.
- **FR-516**: Preservar contratos e histórias anteriores compatíveis e recusar
  manutenção incapaz de representar cortes novos antes de alterar história ou
  estrutura; documentar limites sem nova política, autoridade, prazo ou fase.

- **FR-517**: Admitir retirada de conteúdo de conversa encerrada aos180dias quando
  todas as tentativas pertinentes estão canceladas por mudança do atendimento, sem
  envio, encaminhamento ou pedido gerado e com cópias de entrada/resultado minimizadas
  nos dois marcos30dias, preservando o restante do ciclo e seus critérios atuais.
- **FR-518**: Exigir prova completa do próprio sujeito, gatilho, cancelamento,
  ausência de efeitos, conclusão do trabalho e minimizações; outros estados, causas,
  referências, ambiguidades ou tentativas incertas continuam protegendo a conversa.
- **FR-519**: Avaliar os marcos de minimização e conclusão com o relógio explícito
  da operação, sem aceitar prova futura ou antecipar180dias; minimização tardia não
  cria teto adicional nem reinicia os prazos aprovados.
- **FR-520**: Preservar identidade e recibo técnico do turno após retirar texto e
  inbox, reconhecendo o mesmo gatilho sem repetir geração ou efeito; novas capturas
  exigem origem viva própria, sem reaproveitar mensagem retirada ou relógio forjado.
- **FR-521**: Preservar autoridade atual, isolamento entre empresas, impedimentos
  individuais, reservas, exportações e trabalhos pendentes, inclusive após espera;
  consultas não divulgam cópias minimizadas e revisão vencida não libera impedimento.
- **FR-522**: Retirar o conjunto elegível de forma atômica e recuperável, confirmar
  somente após persistência e impedir restauração ou perda de evidência sob falha,
  cancelamento, concorrência, operação parcial e escrita antiga.
- **FR-523**: Preservar casos e versões anteriores compatíveis e recusar manutenção
  incapaz de representar os vínculos após retirada antes de modificar história ou
  estrutura, mantendo evidência e documentação proporcionais reais.
- **FR-524**: Limitar o ganho a conteúdo de conversa, conservando cadastro, recibos,
  auditoria e contratos de efeitos já existentes; não escolher provedor, nova política,
  prazo, autoridade, dado pessoal, integração externa ou fase comercial.

- **FR-525**: Permitir retirada dos três cadastros já abrangidos pelo ciclo de
  dados quando o conteúdo pertinente está comprovadamente retirado e todos os turnos
  associados são cancelamentos por mudança de contexto, sem efeitos, com entrada e
  resultado minimizados, respeitando180dias da atividade pertinente e demais proteções.
- **FR-526**: Exigir prova integral e própria de cada tentativa, origem e corte,
  incluindo conclusão dos trabalhos e marcos de minimização, antes de desvincular
  qualquer recibo; fonte incerta, outro estado ou causa e prova futura protegem tudo.
- **FR-527**: Preservar a mesma identidade técnica e classificação do turno, seus
  marcos e evidência de processamento, retirando seus vínculos com contato e conversa
  apagados sem criar novo dado pessoal, cópia, hash ou mapa reversível desses cadastros.
- **FR-528**: Conservar a prevenção de repetição após retirada cadastral: entrada ou
  execução antiga não recria dados nem efeito; entrada genuinamente nova admite
  atendimento independente com contexto atual e sem conteúdo ou vínculo recuperado.
- **FR-529**: Manter autoridade atual, isolamento, reservas, exportações, trabalho
  pendente e impedimentos individuais como bloqueios; revisão vencida não libera
  impedimento, recibo desvinculado não recebe novo impedimento e consulta operacional
  não fabrica cadastro nem revela conteúdo eliminado. Impedimentos liberados permanecem.
- **FR-530**: Desvincular e retirar de modo atômico e recuperável, confirmando somente
  após persistência integral, sem perda de recibo, restauração ou contagem dupla sob
  concorrência, cancelamento, falha, operação parcial ou visão antiga dos dados.
- **FR-531**: Manter inicialização independente das operações locais atuais com
  dependências completas, preservar versões e histórias compatíveis e recusar antes
  de mudanças qualquer manutenção incapaz de representar as evidências desvinculadas.
- **FR-532**: Documentar prova, operação, recuperação e limites com evidência real
  proporcional; não ampliar turnos com efeitos, retirar auditoria sem prova própria,
  inventar retenção específica, provedor, prazo, autoridade ou declarar cópia externa,
  produção, pacote inteiro ou fase comercial concluídos.

- **FR-533**: Admitir retirada de conteúdo de respostas automáticas textuais
  fundamentadas, de política ou de disponibilidade somente de leitura, com entrega ou
  leitura comprovada, entrada e resultado minimizados, sem pedido nem encaminhamento,
  mantendo180dias da atividade pertinente e os critérios atuais da conversa.
- **FR-534**: Comprovar a própria tentativa, entrada, saída, despacho, confirmação e
  conclusão dos trabalhos, com origem automática identificada sem autoria humana
  inventada; aceitação, incerteza, pendência, erro ou vínculo ambíguo protegem tudo.
- **FR-535**: Usar o instante explícito da avaliação e tempos próprios de transporte
  e minimização, recusando prova futura ou retirada antecipada; minimização tardia não
  reinicia prazo nem introduz teto adicional e nenhuma atividade é fabricada pela limpeza.
- **FR-536**: Preservar identidade técnica, vínculos e prova mínima da tentativa e da
  entrega depois de retirar os originais, sem reexecução, novo conteúdo ou atribuição
  sobre mensagem retirada; não conservar nova cópia, dado pessoal, hash ou mapa derivado.
- **FR-537**: Preservar consulta com autoridade atual, isolamento e estado terminal
  registrado da saída sem reconstruir mensagem; impedimentos, reservas, exportações e
  trabalho pendente continuam bloqueando nova retirada, sem apagar fatos já concluídos.
- **FR-538**: Exigir cobertura integral do atendimento admitido antes de alterar
  identidades ou remover cópias, com retirada atômica, recuperação e contagem só após
  confirmação, sem restauração ou perda de prova sob falha, disputa ou escrita antiga.
- **FR-539**: Manter contratos e provas humanas e automáticas anteriores compatíveis,
  inclusive finalização e validação de callbacks, e recusar manutenção incompatível
  antes de alterar estrutura ou história quando originais já não existem.
- **FR-540**: Documentar operação, recuperação e limites com evidência real proporcional;
  manter cadastro e validação de destinatário, demais efeitos, retenções específicas,
  auditoria e cópias externas protegidos, sem escolher provedor, nova política, prazo,
  autoridade, execução comercial ou declarar produção ou pacote inteiro concluídos.

- **FR-541**: Aplicar os prazos atuais de30dias para entrada/resultado e180dias para
  conteúdo às respostas automáticas de modelo, política ou disponibilidade somente
  de leitura, sem pedido/encaminhamento, com cancelamento anterior ao envio, rejeição
  síncrona definitiva ou falha/cancelamento confirmado e origem próprios comprovados.
- **FR-542**: Distinguir ausência legítima de confirmação, confirmação de transporte
  e entrega efetiva, preservando o desfecho sem fabricar identificador, autoria humana,
  nova cópia, dado pessoal, hash ou mapa derivado para permitir a retirada.
- **FR-543**: Proteger integralmente resultados incertos, pendentes, desconhecidos,
  contraditórios ou incompletos; erro, timeout ou ausência de identificador por si só
  não provam que o envio não ocorreu nem autorizam repetição ou eliminação.
- **FR-544**: Usar o instante explícito da avaliação e a atividade pertinente real,
  incluindo transporte, recusando prova futura ou retirada antecipada e preservando
  prazo original quando a minimização ocorrer depois do vencimento.
- **FR-545**: Retirar conjuntamente entrada e resposta do próprio conjunto elegível,
  preservando identidade, recibo mínimo e resultado; exigir cobertura integral antes
  de alterações e confirmação atômica, recuperação e contagem sem duplicidade.
- **FR-546**: Preservar consulta com autorização atual, isolamento e desfecho técnico
  comprovado sem reconstruir mensagem; impedimentos, reservas, exportações e trabalho
  pendente protegem nova retirada sem invalidar fatos históricos já concluídos.
- **FR-547**: Preservar replay sem geração, envio ou conteúdo novo, impedir atribuição
  sobre original retirado e manter validação de origem/destinatário de callbacks e
  compatibilidade anterior; recusar manutenção incompatível antes de alterar história.
- **FR-548**: Documentar operação e limites com evidência proporcional, mantendo
  cadastro, demais efeitos, políticas fiscais/financeiras/reservas específicas,
  auditoria sem prova e cópias externas protegidos, sem escolher provedor, novo prazo,
  permissão, execução comercial ou declarar produção e IMP017 inteiro concluídos.

- **FR-549**: Admitir no executor existente as auditorias comprovadas de minimização
  e de criação/liberação de impedimento de turno cancelado por mudança de contexto,
  sem efeitos e já desvinculado conforme as condições vigentes, mantendo12meses UTC
  contados de cada ocorrência.
- **FR-550**: Comprovar identidade, escopo, instante e detalhes próprios de cada fato,
  distinguindo entrada, resultado ou ambos e criação de liberação; recusar vínculos,
  tipos, duplicidades ou dados extras sem atribuir ao operador uma pessoa fictícia.
- **FR-551**: Distinguir prova da origem de prova do término, permitindo proteger fato
  identificável antes do encerramento sem permitir retirada antecipada; exigir turno
  desvinculado e retirada cadastral concluída para liberar a auditoria vencida.
- **FR-552**: Preservar provas e recibos de turno, impedimento, entrada e retirada após
  apagar a auditoria, sem depender de registro irmão, papel/configuração atual, novo
  dado pessoal, hash, mapa ou contagem recalculada que desfaça um fato já concluído.
- **FR-553**: Recusar prova futura, origem desconhecida, estado ou causa não admitidos,
  impedimento ativo e término incompleto, preservando prazos próprios sem reiniciá-los
  por liberação, desvinculação ou limpeza tardia.
- **FR-554**: Preservar atomicidade, isolamento, recuperação, contagem após confirmação
  e replay sem restauração ou fato novo sob erro, cancelamento, disputa ou escrita antiga.
- **FR-555**: Manter contratos administrativos, acesso atual, categorias anteriores e
  recibos compatíveis, inclusive replay de impedimento liberado após retirar a auditoria;
  recusar manutenção incompatível antes de alterar estrutura ou história.
- **FR-556**: Documentar operação e limites com evidência proporcional, mantendo as
  demais auditorias sem prova, conservação específica, cópias externas e demais fases
  protegidas, sem escolher provedor, novo prazo, permissão ou declarar IMP017 e produção
  inteiramente concluídos.

- **FR-557**: Permitir retirada cadastral após conteúdo vencido de respostas automáticas
  das três famílias já admitidas, sem encaminhamento, pedido ou efeito comercial,
  somente com cancelamento antes do envio ou rejeição definitiva comprovados e sem
  identificador de mensagem aceito, mantendo os prazos e a coorte inteira vigentes.
- **FR-558**: Preservar os mesmos recibos técnicos e fatos de turno, tentativa, entrada
  e retirada, removendo apenas associações cadastrais previstas, sem acrescentar dado
  pessoal, telefone, hash, mapa reversível, cópia ou nova identidade de contexto.
- **FR-559**: Impedir novo envio, execução, consulta indevida e restauração por replay
  ou escrita antiga após desvinculação, sem fabricar conversa ou pessoa e sem relaxar
  a autoridade atual das operações administrativas.
- **FR-560**: Manter protegidos identificadores de envio existentes, incerteza, outras
  causas, efeitos, origens desconhecidas, relógios futuros, coortes mistas e provas
  incompletas; ausência de informação não comprova ausência de efeito externo.
- **FR-561**: Preservar impedimentos vigentes sem expiração automática e o replay
  dos liberados com os fatos originais, sem nova auditoria, responsável ou associação.
- **FR-562**: Garantir atomicidade, isolamento, disputa e recuperação, recusando
  restauração antiga e contando apenas retirada confirmada em erro ou cancelamento.
- **FR-563**: Manter prova independente de auditoria irmã e configuração atual, sem
  recontagem que invalide retirada concluída; conservar contratos e históricos
  anteriores compatíveis e recusar reversão incompatível antes de mudanças.
- **FR-564**: Documentar evidências proporcionais e limitações, preservando retenção
  específica, cópias externas e demais fases sem escolher provedor, prazo, permissão
  ou validação de destinatário de tentativa identificada após retirada cadastral.

### Key Entities

- **Tentativa automática desvinculada sem identificador de envio**: o mesmo recibo
  técnico de tentativa cujo cancelamento prévio ou rejeição definitiva e vínculo à
  retirada cadastral são comprováveis sem conservar a associação ao cadastro antigo.

- **Auditoria própria de turno desvinculado**: registro de uma etapa de minimização
  ou de criação/liberação de impedimento cuja origem se comprova pelos fatos duráveis;
  mantém prazo e condições de término independentes de outras auditorias.

- **Resposta automática com desfecho terminal sem entrega**: tentativa conhecida cuja
  prova distingue cancelamento anterior ao envio, rejeição definitiva e confirmação
  de falha/cancelamento; não presume identificador externo nem equivale a entrega.

- **Resposta automática com transporte comprovado**: saída textual de uma tentativa
  conhecida, com origem e confirmação próprias, sem pedido ou encaminhamento gerado.
  A prova mínima descreve o transporte efetivo, independentemente de autoria humana.

- **Recibo de tentativa desvinculado**: a mesma evidência técnica de cancelamento e
  minimização já existente, preservada sem contato ou conversa apagados. Não representa
  um novo atendimento, não guarda conteúdo e não oferece mapa dos antigos cadastros.

- **Histórico manual comprovado**: sequência íntegra dos controles de um atendimento,
  com os encaminhamentos e avisos de cada origem ligados de forma inequívoca. Sua
  retirada comprova o conjunto inteiro e conserva cada fato uma só vez, sem guardar
  conteúdo ou ligação reversível com as antigas raízes nos mínimos técnicos.

- **Rodada coordenada de retenção**: avaliação local ordenada das três etapas existentes,
  com contagens e progresso independentes. Cada confirmação pertence à sua etapa e
  candidato; a rodada não substitui comprovantes nem cria um novo dado pessoal persistido.

- **Aviso posterior de entrada comprovada**: aviso enviado a novo destinatário durante
  o mesmo encaminhamento, com a criação ligada ao processamento de uma mensagem recebida
  íntegra, sem confundir recebimento, processamento, leitura ou resolução do atendimento.

- **Conjunto original de avisos à equipe**: todos os avisos internos produzidos no
  mesmo encaminhamento manual sem alvo, cada um com seu destinatário original.
  Sua prova integral permite a retirada conjunta sem multiplicar o fato de controle.

- **Aviso interno original não lido de atendimento encerrado**: notificação de origem
  conhecida cujo encaminhamento já foi resolvido; sua retirada por retenção não é
  uma leitura e não se confunde com entrega externa ou trabalho ainda em trânsito.

- **Encaminhamento à equipe com destinatário comprovado**: encaminhamento sem pessoa
  escolhida que gerou uma única notificação própria; sua origem e leitura são fatos,
  enquanto a composição atual da equipe não reconstrói o histórico.

- **Assunção por outro membro autorizado**: tomada de responsabilidade pelo atendimento
  sem alterar o destinatário original da notificação; cada papel conserva sua prova.

- **Atendimento devolvido e encerrado**: histórico manual dirigido em que o destinatário
  assume, a devolução explícita resolve o encaminhamento e um encerramento posterior
  termina o atendimento; cada fato conserva sua própria autoria e instante.

- **Leitura tardia de notificação interna**: leitura do destinatário após o fechamento,
  comprovada no atendimento já conhecido; habilita sua prova sem ser nova atividade de
  negócio ou criar outra cópia pessoal na evidência de retirada.

- **Auditoria de encaminhamento comprovado**: fato manual e conclusão do atendimento,
  com autoria, instante, revisão e destinatário históricos; prova viva para proteção
  e prova opaca após retirada cadastral, sem conteúdo pessoal adicional.

- **Testemunho técnico opaco de encaminhamento retirado**: fato mínimo de controle
  associado à evidência de retirada, sem representar um cadastro ou conversa ainda vivos.

- **Comprovante de retirada de encaminhamento**: referências mínimas do encaminhamento,
  sua notificação e evento vinculadas à retirada da conversa; sem cópias de conteúdo pessoal.

- **Origem de limpeza de conhecimento**: vínculo técnico mínimo entre a retirada lógica
  comprovada e seu original exclusivo, com confirmação de purga sem conservar conteúdo.

- **Intenção de limpeza de original de anexo**: evidência técnica vinculada à retirada
  confirmada, à empresa, ao anexo e ao original exato; permite recuperar limpeza pendente
  sem conservar nome original, texto, referência remota ou hash de conteúdo após conclusão.

- **Observação descartável de órfão**: evidência técnica de origem,versão e identidade/
  idade física,sem conteúdo,usada para recusar coleta que perdeu atualidade.

- **Proteção de original por cópia**: referência técnica durável do arquivo e empresa
  à tentativa/cópia que pode lê-lo, conservada até confirmação de limpeza da cópia.

- **Comprovante de retenção de auditoria de suporte**: identidade original do evento,
  empresa e instantes mínimos,sem identidade do autor ou recurso lido.
- **Impedimento de auditoria de suporte**: proteção individual,razão,responsável e revisão,
  liberada expressamente pela administração confiável.

- **Resumo preparatório de conversas**: empresa, instante do servidor, prazo180dias e nove
  indicadores;sem conteúdo,identificadores privados ou novo estado/autorização de descarte.

- **Pedido de ciclo de dados**: intenção de exportação ou encerramento, empresa, autoria,
  data e situação de espera. É comprovante, não autorização para executar o pedido.
- **Proprietário atual**: vínculo ativo cuja autorização é reavaliada em cada operação.
- **Registro de auditoria**: evidência mínima de criação, atômica com o comprovante.

- **Operador de suporte**: identidade da plataforma explicitamente habilitada,não um
  membro/administrador com acesso implícito a dados de empresas.
- **Concessão de suporte**: operador,pousada,categoria,autor,criação/validade e revogação.
  Prova de consentimento,sem credenciais ou conteúdo do cliente.

- **Confirmação de identidade para exportação**: prova temporária,finalidade,tenant,
  proprietário/versão da conta,consumo e vínculo ao pedido quando aplicável.
- **Pedido executável de exportação**: referência idempotente,autor,prazo,estado e cópia privada.
- **Artefato/manifesto de exportação**: cobertura,contagens,integridade,validade e descarte.
- **Regra de acesso a dados**: classificação comercial ou impedimento legal/de segurança,
  motivo e autoria administrativos;não é permissão automática do administrador para ler.
- **Cadastro de catálogo para suporte**: um tipo de recurso, recurso ou serviço da pousada
  concedida, com referência e informações comerciais, sem conteúdo operacional de reservas.
- **Registro de reserva para suporte**: solicitação ou reserva individual da pousada
  concedida, com dados de negócio atuais e relações somente por referência.

- **Versão de conhecimento para suporte**: versão individual de documento com vínculo
  explícito à pousada concedida, incluindo seu texto manual e referências sem expansão.

- **Canal para suporte**: cadastro individual vinculado explicitamente à pousada,
  acompanhado somente da projeção de diagnóstico da conexão do ambiente da aplicação.

- **Conversa/mensagem para suporte**: consulta individual cuja pousada é comprovada
  pelo canal de origem, com projeção de negócio e sem referências privadas ou expansão.

- **Relatório preparatório de encerramento**: presença de sinais observados de reservas,
  mensagens e execuções da empresa em um instante; não constitui autorização ou fato de
  encerramento e não substitui tratamento humano de reservas e outras obrigações.

- **Encerramento confirmado**: intenção própria do proprietário com autoria imutável e
  fim de carência;desistência é fato posterior,sem desfazer a autoria ou renovar prazos.
- **Limite de retomada do atendimento**: impede intenções antigas de voltarem a executar
  depois da desistência;não substitui deduplicação ou conciliação de efeitos externos.

- **Recibo mínimo do atendimento**: gatilho,escopo,versões/controle,geração,estado/datas,
  referências dos efeitos e marcadores de remoção,sem cópias internas de conteúdo.
- **Impedimento individual do atendimento**: motivo,responsável,revisão/autoria/liberação;
  proteção própria,distinta de concessão de suporte ou classificação de exportação.
- **Comprovação dos efeitos**: fatos atuais dos donos que distinguem aplicação confirmada,
  execução técnica pendente e pendência comercial,sem buscar estado em fornecedor.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Os dois tipos geram comprovantes distintos e consultáveis após nova sessão.
- **SC-002**: Repetição sequencial e simultânea deixa exatamente um pedido e uma auditoria
  de criação por tipo/empresa, com identificador, autoria e data originais preservados.
- **SC-003**: Todas as provas de outra empresa, papel insuficiente e permissão revogada
  negam leitura/escrita; transferência libera o proprietário atual e bloqueia o anterior.
- **SC-004**: Falha de auditoria deixa zero pedidos confirmados; solicitar e consultar
  produzem zero mudanças em reservas, conteúdo, acesso, assinatura ou efeitos externos.
- **SC-005**: Todos os comprovantes indicam espera de política, sem prazo ou resultado
  prometido; inventário inclui cópias relacionais, arquivos, vetores e snapshots.

- **SC-006**: Proprietário e gestor concedem/revogam nas provas;os demais papéis não.
- **SC-007**: Até o instante de vencimento/revogação,operador autorizado lê somente o
  perfil concedido;após esse instante,zero novas leituras autorizadas nas provas.
- **SC-008**: Repetições preservam concessão/validade/auditoria originais;desabilitar e
  reabilitar operador não ressuscita nenhuma concessão anterior.
- **SC-009**: Toda consulta de perfil autorizada ao suporte tem autoria/auditoria;falha
  na auditoria libera
  zero dados e desfaz criação/revogação. Duas empresas/pousadas/operadores permanecem isolados.

- **SC-010**: Proprietário reautenticado recebe pacote verificável da própria empresa;
  provas com duas empresas/duas pousadas mostram zero dados ou segredos cruzados.
- **SC-011**: Repetição/reentrega/crash produzem um pedido lógico;nenhuma tentativa antiga
  publica resultado sobre autorização substituída ou ressuscita arquivo descartado.
- **SC-012**: Gestor,suporte,antigo proprietário e confirmações/tickets inválidos obtêm
  zero bytes e não iniciam nova exportação em todas as provas.
- **SC-013**: Links/tickets cessam em até24h,confirmações em5min e arquivos em7dias;
  testes nos limites e recuperação de limpeza comprovam negação e eliminação da cópia.
- **SC-014**: ZIPCSV/JSON/originais e manifesto concordam em contagem/integridade/cobertura;
  falhas/limites/ausências inesperadas nunca aparecem como sucesso completo.
- **SC-015**: Suspensão comercial permite somente a via do proprietário;segurança/legal
  e classificação ausente negam acesso nas provas,sem conceder leitura geral ou suporte.
- **SC-016**: Falha de auditoria libera zero bytes/efeitos sensíveis confirmados;limpeza
  altera zero registros originais de conversa,documento,reserva ou financeiro.

- **SC-017**: Operador autorizado lê cada um dos três tipos de cadastro individualmente;
  as provas de duas empresas e duas pousadas mostram zero conteúdo fora da concessão.
- **SC-018**: Concessões de perfil e catálogo permanecem independentes em todas as provas;
  grant histórico conserva exatamente finalidade, validade e estado anteriores.
- **SC-019**: Expiração, revogação, desabilitação e versão de conta inválida permitem
  zero novas leituras nas provas, inclusive durante disputa e depois de reabilitar operador.
- **SC-020**: Toda leitura bem-sucedida tem auditoria mínima persistida; falha ao confirmar
  auditoria entrega zero conteúdo e não muda cadastro, reserva, arquivo ou outra operação.
- **SC-021**: Concessão de catálogo concede zero capacidade de escrita, exportação,
  listagem em massa ou acesso normal como membro nas provas de regressão.

- **SC-022**: Operador autorizado consulta os dois tipos de registro; provas com duas
  empresas e duas pousadas retornam zero dados fora do consentimento.
- **SC-023**: Nas provas, perfil, catálogo e reservas permanecem categorias independentes,
  e grants anteriores conservam integralmente finalidade, prazo e estado.
- **SC-024**: Expiração, revogação, desabilitação e versão de identidade alterada impedem
  novas leituras, inclusive após espera concorrente ou expiração durante a consulta.
- **SC-025**: Toda consulta bem-sucedida tem auditoria mínima confirmada; falha de
  confirmação entrega zero conteúdo e mantém inalterados registros, reservas, agenda e filas.
- **SC-026**: Respostas de suporte não incluem fonte bruta de termos, payloads técnicos
  ou segredos nas provas; concessão permite zero escrita, listagem/exportação ou uso
  dos caminhos normais de funcionário.

- **SC-027**: Nas três categorias, sessão substituída durante espera entrega zero
  conteúdo e deixa zero auditoria de leitura autorizada pela sessão antiga.
- **SC-028**: Sessões e grants atuais preservam integralmente contratos de leitura e
  negações anteriores nas provas, inclusive expiração durante a leitura do perfil.

- **SC-029**: Operador autorizado consulta versões individuais com texto manual ou
  referência de arquivo; duas empresas/pousadas, versão global e documento excluído
  produzem zero conteúdo fora do consentimento nas provas.
- **SC-030**: As quatro categorias de suporte permanecem independentes; todos os grants
  anteriores conservam finalidade, validade e estado, sem ampliação automática.
- **SC-031**: Expiração, revogação, desabilitação e sessão substituída permitem zero
  novas leituras, inclusive após espera e expiração durante a consulta nas provas.
- **SC-032**: Toda leitura bem-sucedida tem auditoria mínima confirmada; falha de
  confirmação entrega zero conteúdo e mantém documentos/arquivos/filas inalterados.
- **SC-033**: Respostas contêm somente os dados previstos da versão; sentinelas de
  metadados e detalhes internos ficam excluídas, e a concessão concede zero download,
  escrita, busca/listagem/exportação ou acesso de funcionário nas provas.

- **SC-034**: Operador autorizado consulta canal com conexão e canal sem conexão; provas
  com duas empresas/pousadas e canal global retornam zero conteúdo fora da concessão.
- **SC-035**: As cinco categorias ficam independentes; grants anteriores preservam
  integralmente finalidade, validade e estado, sem ampliação automática.
- **SC-036**: Expiração, revogação, desabilitação e sessão substituída permitem zero
  novas leituras, inclusive após espera e expiração durante a consulta nas provas.
- **SC-037**: Toda consulta bem-sucedida tem auditoria mínima confirmada; falha de
  confirmação entrega zero conteúdo e mantém canais/conexões/mensagens/filas inalterados.
- **SC-038**: Provas de múltiplos ambientes retornam somente a última conexão do ambiente
  da aplicação; sentinelas privadas ficam fora da projeção entre módulos e da resposta.
  A concessão permite zero lista/histórico/exportação/escrita/envio ou acesso de funcionário.

- **SC-039**: Operador autorizado consulta conversa e mensagem por referência; provas
  com duas empresas/pousadas, canal global e origem incompatível entregam zero conteúdo
  fora do consentimento, inclusive mensagem de outra conversa.
- **SC-040**: As seis categorias permanecem independentes; grants anteriores conservam
  integralmente finalidade, validade e estado, sem ampliação automática.
- **SC-041**: Expiração, revogação, desabilitação e sessão substituída permitem zero
  novas leituras, inclusive após espera e expiração durante a consulta nas provas.
- **SC-042**: Toda consulta bem-sucedida de conversa/mensagem tem auditoria mínima
  confirmada; falha de confirmação entrega zero conteúdo e deixa negócios/filas intactos.
- **SC-043**: Texto/nota interna/legenda e situação da conversa são consultáveis nas
  provas; sentinelas de referência privada/fornecedor ficam fora da projeção e resposta,
  com zero download, lista, exportação, intervenção ou envio autorizado.
- **SC-044**: O vínculo da pousada é comprovado pelo dono do canal antes da leitura de
  mensagem; nenhum seletor do cliente ou grant anterior contorna essa verificação e a
  consulta causa zero processamento ou chamada externa nas provas.

- **SC-045**: Proprietário obtém os nove indicadores e instante nas provas; duas empresas
  e várias pousadas mostram zero sinal cruzado, zero conteúdo privado e zero registros listados.
- **SC-046**: Todas as combinações de estados previstos acionam somente seus indicadores;
  canceladas/terminadas não aparentam trabalho pendente, e prazo vencido não esconde incerteza.
- **SC-047**: Papéis insuficientes, identidade substituída e propriedade/acesso revogados
  obtêm zero relatório nas provas, inclusive após espera concorrente observada.
- **SC-048**: Falha de qualquer dono entrega zero relatório parcial; consultas/repetições
  deixam zero alterações em pedidos, auditoria, reservas, mensagens, execuções e filas.
- **SC-049**: Nas provas, relatório vazio e comprovante legado concedem zero execução de
  encerramento, carência, cancelamento, descarte ou chamada externa; contratos anteriores
  permanecem operantes sem ampliação de autoridade.

- **SC-050**: Nas provas,confirmação válida produz um comprovante e carência30dias;
  replays/concorrência não duplicam fatos,auditoria ou prorrogam prazo.
- **SC-051**: Todas as provas de reservas/pendências atuais impedem confirmação;histórico
  confirmado passado permanece intacto. Outra empresa não interfere nos indicadores.
- **SC-052**: Depois de confirmar,zero operação normal ou nova automação comercial é
  autorizada;proprietário exporta pela via restrita durantecarência,sem furar impedimentos.
- **SC-053**: Desistência válida restaura acesso uma vez e mantém prazo/histórico;no fim
  exato da carência,zero nova desistência ou acesso concedido pela exceção de carência.
- **SC-054**: Reentrega de intenções anteriores ao restabelecimento permite zero novo
  envio/modelo/solicitação automática;intenção nova pode usar os fluxos preservados.
- **SC-055**: Papéis insuficientes,credenciais/versão revogadas e outro tenant permitem
  zero confirmação/leitura/desistência,inclusive após espera concorrente observada.
- **SC-056**: Falhas de persistência/auditoria entregam zero sucesso e zero efeito parcial;
  comprovantes,estado e auditoria conservam atomicidade nas provas.
- **SC-057**: Recorte altera zero reserva,assinatura,identidade global ou original por
  encerramento/desistência;nenhum comprovante atesta exclusão ou operação real concluída.

- **SC-058**: Nas provas,proprietário obtém os seis indicadores e os marcos fixos de30dias;
  empresa vazia devolve todosfalse,sem dados de execução ou conteúdo privado.
- **SC-059**: Entrada e resultado cruzam o limite independentemente;as fronteiras de
 30dias±um instante e estados previstos acionam somente os indicadores correspondentes.
- **SC-060**: Registros de duas empresas/várias pousadas ficam isolados;prazo vencido
  não esconde execução em voo/incerta nem inventa término.
- **SC-061**: Papéis insuficientes,empresa em encerramento e identidade/propriedade/acesso
  revogados produzem zero relatório,inclusive após espera concorrente real e após leitura.
- **SC-062**: Falhas produzem zero resultado parcial;consultas/repetições deixam todas
  as tabelas/arquivos/filas intactas e efetuam zero chamada a modelo ou fornecedor.
- **SC-063**: O relatório concede zero descarte,novo prazo,acesso geral ou prova de eliminação;
  fluxosUS1–12 conservam seus comportamentos e encerramento continua distinto de exclusão.

- **SC-064**: Nas provas,entrada e resultado perdem conteúdo nos próprios marcos30dias,
  com fronteiras±um instante,sem afetar conteúdo ainda válido ou empresas diferentes.
- **SC-065**: Depois da remoção operacional,consultas ao armazenamento atual não encontram
  pergunta/histórico/hash/resposta/cópia de fonte removidos;recibo mínimo continua reconstruível.
- **SC-066**: Simulações abertas e impedidas preservam conteúdo,sem timeout tratado como
  conclusão;revisão vencida não libera proteção. Liberação/replay são auditados uma vez.
- **SC-067**: Falhas e reinícios permitem recuperação;duas disputas e impedimento concorrente
  produzem zero remoção duplicada ou sucesso parcial,com confirmação real da persistência.
- **SC-068**: Finalização/escrita/fonte antigas produzem zero restauração ou novo efeito;
  referências,estado original e instantes de remoção permanecem protegidos.
- **SC-069**: Após vencimento do resultado,zero resposta/trecho/título/localizador é entregue
  pela consulta,mesmo sob proteção. Estados de vencido/removido são explícitos.
- **SC-070**: Replay de entrada vencida/removida produz zero modelo/uso/recibo novo;intenção
  nova autorizada funciona. Permissões/encerramento e chave válida conservam seus contratos.
- **SC-071**: Registros de uso,negócios,arquivos,identidades e demais execuções permanecem
  intactos;exportação continua excluindo dados técnicos e não revela impedimentos.
- **SC-072**: Processamento limitado/consulta administrativa não revelam conteúdo/segredo
  em resposta,erro,log ou audit;falha de confirmação não incrementa contagem de sucesso.
- **SC-073**: Downgrade com prova de remoção/impedimento falha antes de desfazer proteção;
  conclusão do recorte não certifica backup/fornecedor/descarte de todo017/018G1.

- **SC-074**: Nos limites30dias±1µs,entrada e resultado perdem suas cópias internas nos
  próprios marcos;recibo/datas/referências permanecem e nenhuma fonte capturada fica após
  remoção do resultado.
- **SC-075**: Abertos/em geração/incertos e efeitos tecnicamente pendentes preservam
  armazenamento nas provas,sem reclassificação por prazo;prova ausente bloqueia remoção.
- **SC-076**: Duas empresas/pousadas e impedimentos independentes não se cruzam;revisão
  vencida,desabilitação,replay e liberação não restauram proteção encerrada ou conteúdo.
- **SC-077**: Evento/geração/finish/despacho antigos produzem zero novo modelo,envio,
  solicitação,uso ou snapshot após minimização;efeitos existentes mantêm identidade.
- **SC-078**: Consultas vencidas/removidas entregam zero resposta/trecho/título/localizador
  ou reconstrução de conteúdo,mesmo sobhold ou atraso do processo;e estado original persiste.
- **SC-079**: Dois processadores,restart,esperas observadas e falhas de confirmação
  deixam zero estado/auditoria parcial ou contagem falsa,sem restauração por corrida.
- **SC-080**: Comandos limitados1..100,rejeições e logs/auditoria expõem sómetadados;
  downgrade com prova de remoção/impedimento é rejeitado antes de desfazer proteção.
- **SC-081**: Registros de uso e demais negócios/cópias originais ficam iguais nas provas;
  exportação/indicadores conservam seus limites e nenhuma eliminação externa é afirmada.

- **SC-082**: Nos limites30dias±1µs, a prova inequívoca produz a idade correta e mudanças
  posteriores de processamento não deslocam a fronteira; prova ausente/divergente é explícita.
- **SC-083**: Os seis indicadores são isolados por empresa e excluem documentos ativos;
  vazio retorna seisfalse, sem omitir falha de consulta nem pressupor eliminação.
- **SC-084**: Todos os caminhos retornam zero conteúdo/IDs privados e produzem zero escrita,
  auditoria, chamada externa, cópia persistente ou alteração dos registros originais.
- **SC-085**: Identidade/permissão antigas, empresa não operacional e espera concorrente
  não liberam relatório com autoridade ou estado anteriores à confirmação concorrente.
- **SC-086**: Consulta, documentação e exportações anteriores permanecem funcionais;
  nenhuma observação presume execução de retenção física ou encerra017/018G1.

- **SC-087**: Nos limites30dias±1µs,documentos manuais elegíveis perdem conteúdo e chunks
  somente no marco correto,com recibos/chaves preservados e sem conteúdo/hash substituto.
- **SC-088**: Capturas/fontes conservadas,impedimentos,origens por arquivo e dependências
  técnicas não comprovadas preservam dados,sem ultrapassar contratos dos donos.
- **SC-089**: Repetição e restauração tardia criam zero novo documento,modelo,vetor,fila
  ou consumo a partir de chave/recibo removido;novas intenções seguem autorização atual.
- **SC-090**: Dois processos e falhas reais de confirmação deixam zero conteúdo/recibo/
  auditoria parcial ou sucesso falso;reinício retoma e limites não impedem progresso posterior.
- **SC-091**: Duas empresas e múltiplos impedimentos não se cruzam;revisão vencida continua
  protegendo,liberação explícita não restaura conteúdo e saídas não expõem dados privados.
- **SC-092**: Leitura/captura/registro concorrentes observam o estado confirmado ou falham
  seguramente;nenhuma ausência de referência é usada isoladamente como prova de término.
- **SC-093**: ConsultasUS16,suporte,exportação e registros de uso mantêm seus contratos após
  remover conteúdo operacional;nenhum original/arquivo/negócio compartilhado é eliminado.
- **SC-094**: Comandos e documentação distinguem removido,bloqueado,falha e cópias fora do
  recorte;nenhuma contagem local certifica eliminação de fornecedor/backup ou fecha017/018G1.

- **SC-095**: Aos180dias±1µs,o sinal de idade usa o último fato consistente, incluindo
  nota interna e controle;cache/atualização genérica não o renova e prova ausente/futura
  não produz falso vencimento da conversa correspondente.
- **SC-096**: Vínculos diretos/indiretos de reserva e solicitações são observados pelo dono,
  isolados por empresa;nenhum cancelamento ou período contratado substitui conclusão comprovada.
- **SC-097**: Relatório contém exatamente os nove sinais e metadados declarados,sem conteúdo,
  identificadores privados,escrita ou efeitos;referência de origem não certifica bytes externos.
- **SC-098**: Propriedade/identidade antigas,gestor,empresa não operacional e espera concorrente
  não liberam metadados com autoridade ou estado anteriores à confirmação concorrente.
- **SC-099**: Falha de dependência/revogação não entrega parcial;evidências e contratosUS1–17
  continuam válidos sem nova rotina de exclusão ou certificação de término017/018G1.

- **SC-100**: Em12meses de calendário±1µs e no aniversário de29fevereiro,o descarte ocorre
  somente no limite inclusivo;fatos incoerentes ou categoria não reconhecida permanecem.
- **SC-101**: Cada evento removido tem exatamente um comprovante sem payload;nenhum outro
  dado de negócio,consentimento,auditoria global/reserva/outbox ou arquivo é eliminado.
- **SC-102**: Impedimentos sobrepostos ou com revisão vencida bloqueiam até liberação;
  consultas e operações cruzadas entre empresas não alteram nem divulgam conteúdo.
- **SC-103**: Falha de confirmação,reinício e dois processos concorrentes não produzem
  remoção sem recibo,contagem falsa ou restauração pela identidade antiga.
- **SC-104**: Lotes de1a100itens,status,interrupção e administração local usam somente
  metadados e erros sanitizados;ausência de efeitos externos é verificável.
- **SC-105**: ContratosUS1–18 permanecem verificados e documentação diferencia remoção
  operacional desta categoria de eliminação de todas as cópias ou conclusão do pacote017.

- **SC-106**: Para criação/liberação,12meses±1µs/bissexto são inclusivos eparentativo
  semprebloqueia;liberação tardia não adiciona12meses ao prazo do fato original.
- **SC-107**: Holdpróprio e recibo anteriores ao release do parent continuam válidos;
  fonteoriginalausente não impede retenção administrativa nem removehold/receipt.
- **SC-108**: Atores/shape/tenant/tempo/autor referência inválidos permanecemarmazenados,
  sem resultado parcial ou conteúdo na aplicação/CLI.
- **SC-109**: Disputa deproteção/liberação/remoção e falha de confirmação não produzem
  apagamento indevido,contagem falsa ou reinserção poridentidade removida.
- **SC-110**: Oito produtoresUS19 eCLI/status/recuperação mantêm seus contratos emlotes
  mistos,semnova cópia dos eventos eliminados ou certificação integral017/018G1.

- **SC-111**: Início/fim canônicos são removíveis em12meses±1µs/bissexto somente após
  PURGED; PURGING sempre bloqueia e confirmação tardia não adiciona12meses ao fato antigo.
- **SC-112**: Recibo/impedimento registrado durante PURGING permanece válido após PURGED;
  revisão vencida bloqueia e liberação explícita não apaga estruturas operacionais.
- **SC-113**: Divergência de ação/ator/JSON/Tenant/JobID/tempo ou UUID entre categorias não
  produz remoção; tentativa posterior/watchdog preserva a prova do Artifact original.
- **SC-114**: Falha de confirmação, reinício e disputas com finish/hold não geram remoção
  sem recibo, contagem falsa, reinserção ou chamada externa pelo retentor.
- **SC-115**: Os dez pares e CLI anteriores permanecem verificados em lotes mistos; snapshot
  operacional confirma preservação de Artifact/Job/token/outbox/negócio e arquivos.

- **SC-116**: Selagem ou cópia existente anterior à admissão resulta em zero leituras
  originais; construção admitida antes bloqueia limpeza até terminar efetivamente.
- **SC-117**: Cancelar durante leitura/gravação, inclusive repetidamente, conserva proteção
  até o fim real, não lê o próximo original e não retorna sucesso ou ZIP após a selagem.
- **SC-118**: Cancelamento durante aquisição, falhas e processos concorrentes não deixam
  descritores/proteções órfãos, ZIP parcial ou quebra de exclusão entre processos.
- **SC-119**: Sob contenção maior que a capacidade dos trabalhadores, a leitura protegida
  conclui e a aplicação permanece responsiva; cópias independentes não se bloqueiam.
- **SC-120**: Contratos US1–21 e provas de ZIP/download/limpeza permanecem válidos;
  arquivos originais e estruturas operacionais ficam intactos, sem nova política de descarte.

- **SC-121**: Toda leitura admitida neste recorte possui proteção confirmada previamente;
  divergência de autoridade/descritor ou falha na confirmação resulta em zero leituras.
- **SC-122**: Disputas após espera usam estado atual, sem proteção parcial;admissões
  repetidas e duas cópias do mesmo arquivo preservam todos os vínculos independentes.
- **SC-123**: Falha/reinício/cancelamento/tempo ou estado terminal do pedido não liberam
  proteção;somente limpeza confirmada da cópia permite retirar suas referências.
- **SC-124**: Alteração/remoção/manutenção de arquivo protegido e vínculos incoerentes
  são recusados;falha de confirmação não produz liberação, restauração ou êxito falso.
- **SC-125**: Exportação/download/limpeza US1–22 seguem válidos;nenhum original é removido,
  sem cobertura retroativa ou universal presumida nem nova política ou017/018G1 concluídos.

- **SC-126**: Em leitura real bloqueada,cancelamento repetido e timeout conservam
  chamada pendente até o fim efetivo;depois não retornam sucesso ou conteúdo.
- **SC-127**: Consumidor real cancelado enquanto aguarda leitura não devolve conteúdo;
  leituras normais e proteções existentes permanecem verificadas.
- **SC-128**: Nenhum original é alterado,sem novo prazo,admissão,schema,descarte ou
  certificação universal/produção;contratos US1–23 são preservados.

- **SC-129**: Provas entre tarefas/processos mostram leituras coexistindo,mutação
  aguardando e origem independente progredindo,mesmo com capacidade mínima de trabalhadores.
- **SC-130**: Intenção de revogação persistida impede novos leitores/escritores durante
  drenagem;e confirmação/repetição só após término real,com bytes originais preservados.
- **SC-131**: Cancelamentos/timeout/shutdown e falhas não deixam recursos órfãos ou
  falso término;revogação persistida não reabre e espera não impede o I/O pendente progredir.
- **SC-132**: Coleta de temporário novo aguarda operação da mesma origem;exclusão comum
  permite retry não revogado,com limites legados explícitos eproteções de filesystem mantidas.
- **SC-133**: Contratos US1–24/consumidores permanecem válidos,sem revogação/descarte
  expostos ao usuário,alteração de política ou certificação universal/017concluído.

- **SC-134**: Disputas reais nas duas ordens preservam cadastro confirmado e permitem
  recuperação após rollback,sem substituir ou duplicar registro de anexo recebido.
- **SC-135**: Coletor com conexão perdida não remove objeto registrado depois por retry
  do mesmo inode/bytes;tentativa de gravação torna a observação anterior inválida.
- **SC-136**: Recriação fresca e divergência/ausência conservam o prazo vigente e não
  produzem remoção/contagem falsa;comparação final ocorre junto da exclusão física.
- **SC-137**: Esperas usam autoridade/cadastro atuais;contexto antigo,cancelamento ou
  falha de confirmação não liberam exclusão indevida nem cadastro parcial.
- **SC-138**: Três caminhos de registro e reconciliação preservam contratos US1–25,
  sem Filepurge,novo prazo/esquema/política,ou certificação de versões antigas/017concluído.

- **SC-139**: Quatro categorias admitem somente arquivo atual disponível/compatível da
  mesma empresa e recusam ausência/outroescopo/estado ou finalidade inválidos.
- **SC-140**: Disputas reais nas duas ordens observam estado confirmado após espera e
  mantêm coordenação até confirmação ourollback;contexto antigo falha conservadoramente.
- **SC-141**: Atualizações sem troca de vínculo e remoção opcional preservam referências
  históricas;falha/cancelamento não produz associação parcialmente confirmada.
- **SC-142**: Contratos anteriores permanecem válidos,sem estado de descarte/Filepurge,
  limpeza retroativa ou políticas jurídicas presumidas.

- **SC-143**: Quatro categorias de referência preservam disponibilidade e descritor
  protegido do arquivo;origem arquivada ou terminal não dispensa a proteção.
- **SC-144**: Disputas reais nas duas ordens usam estado confirmado após espera;
  associação revertida não deixa proteção ou alteração parcialmente confirmada.
- **SC-145**: Arquivos distintos,não referenciados,operações sem mudança e histórico
  prévio preservam os contratos;instalação e reversão não alteram dados existentes.
- **SC-146**: Regressões de vínculos/exportação passam,sem novo descarte,revogação,
  política ou certificação de produção/restore/versões antigas.

- **SC-147**: Revogação real de contexto durante espera ou leitura impede entrega;
  estado estável,papel ainda permitido e logo legítimo conservam o resultado existente.
- **SC-148**: Indisponibilidade ou mudança de descritor após leitura inicial recusa o
  retorno,sem buscar outra origem;e a decisão observa estado confirmado após esperar.
- **SC-149**: HTTP usa visão atual mesmo sob padrão de ambiente diferente;falha na
  revalidação/cancelamento não gera sucesso,com headers e erros legados preservados.
- **SC-150**: Regressões dos demais fluxos permanecem válidas,sem novo Filepurge,
  promessa de revalidação JWT contínua ou certificação de conteúdo já copiado.

- **SC-151**: Produtores reais dos doze pares e dos dois formatos de recurso produzem
  fatos reconhecidos;aniversário inclusivo permite remoção isolada sem alterar negócio.
- **SC-152**: Edição posterior e troca de arquivo não invalidam fatos históricos válidos;
  incoerências,formatos desconhecidos,impedimentos e fatos futuros conservam o evento.
- **SC-153**: Concorrência,rollback,retry e reinserção entre categorias preservam evidência
  mínima e contagem confirmada,com isolamento de empresa e prova própria de cada categoria.
- **SC-154**: Categorias anteriores,CLI e manutenção preservam contratos,dados e identidade
  das provas;sem novo Filepurge ou certificação fiscal/fornecedor/017completo.

- **SC-155**: Os seis pares produzidos pelos casos reais são reconhecidos e retirados
  no aniversário, sem modificar nenhum registro de negócio ou conteúdo de arquivo.
- **SC-156**: Edições posteriores preservam elegibilidade histórica; desconhecidos,
  autoria/escopo incoerentes, fatos futuros e impedimentos conservam o evento.
- **SC-157**: Concorrência, falha de confirmação e retry mantêm resultado atômico,
  contagem confirmada e impossibilidade de restaurar identidade aposentada entre categorias.
- **SC-158**: Categorias anteriores e manutenção preservam contratos e provas,
  com reversão conservadora e sem ampliar descarte de negócio ou certificar produção.

- **SC-159**: Em PostgreSQL real, o candidato elegível perde mensagens/notas e payloads
  e hashes de conteúdo do inbox, sem cópia desses dados nos recibos de descarte.
- **SC-160**: Limite de180 dias, atividade recente/futura/desconhecida, impedimentos e
  cada vínculo excluído preservam o conteúdo, mesmo quando caches indicam elegibilidade.
- **SC-161**: Disputas observadas com recebimento, notas, capturas e holds não permitem
  descarte com prova obsoleta; duas execuções e falha de confirmação não contam em duplicidade.
- **SC-162**: Replays de inbox/nota, eventos carregados antes e IDs retirados não recriam
  conteúdo; nova mensagem legítima reutiliza a conversa com sequência crescente.
- **SC-163**: Leitores posteriores não retornam conteúdo retirado; rollback preserva
  estado íntegro e retry recupera sem conservar hash/texto para comparar conteúdo antigo.
- **SC-164**: Contratos e dados fora do recorte permanecem, manutenção preserva evidências
  e resultados não certificam fornecedores, backups, fiscal ou conclusão integral do pacote.

- **SC-165**: O cenário elegível com um a dez anexos conclui retirada de mensagem,
  associação, cópia de recebimento, bytes originais e metadados de conteúdo sem cópia
  desses dados nas evidências finais.
- **SC-166**: Todos os impedimentos/contextos excluídos, fontes divergentes e trabalho
  incompleto preservam o conjunto; nenhuma outra origem ou arquivo compartilhado é limpo.
- **SC-167**: Disputas com download, leitura, exportação, holds e escrita atrasada não
  divulgam ou restauram conteúdo após a confirmação correspondente, com coordenação real.
- **SC-168**: Falhas/cancelamentos antes/depois da remoção física e da confirmação são
  recuperáveis; etapas concluídas só são contadas após confirmação e duas execuções não
  finalizam em duplicidade.
- **SC-169**: Identidades retiradas não são reutilizáveis, inclusive em estado antigo ou
  outra empresa; conteúdo novo continua atendido e manutenção preserva evidências.
- **SC-170**: Operação e documentação distinguem retirada, limpeza pendente/concluída e
  limites externos, sem prazo inventado ou mudança de autoridade e dos contratos fora do
  subconjunto; IMP017 permanece parcial.

- **SC-171**: Os três tipos de fato são retirados no aniversário correto, com recibo
  mínimo e sem alteração das linhas de canal e conexão, inclusive após reconfiguração.
- **SC-172**: Prazo não vencido, holds e todas as fontes incoerentes/desconhecidas
  preservam o fato, inclusive alvos de outra empresa ou categoria e formatos inválidos.
- **SC-173**: Disputa, falha de confirmação e dois ciclos conservam retirada atômica,
  contagem confirmada e proteção contra reinserção, com retomada recuperável.
- **SC-174**: Auditorias previamente abrangidas e evidências de manutenção são
  preservadas; operação e documentação distinguem este incremento do restante do IMP-017.

- **SC-175**: O fluxo real de atendimento direto com texto entregue ou lido é retirado
  após 180 dias da atividade mais recente; texto e impressão desaparecem sem cópia no recibo.
- **SC-176**: Fontes incertas, saídas excluídas e todos os impedimentos preservam o
  conjunto; prova de envio ou cache sem testemunha terminal não autoriza retirada.
- **SC-177**: Retentativas por todos os tipos de envio não criam conteúdo, arquivo ou
  efeito com chave retirada; novo recebimento legítimo continua atendido na mesma conversa.
- **SC-178**: Callback autenticado e resultado atrasado com vínculo exato são reconhecidos
  sem reconstrução ou efeitos; vínculo errado e assinatura inválida continuam negados.
- **SC-179**: Concorrência, estado antigo e falha de commit preservam atomicidade,
  identidade e contagem confirmada; retomada e dois ciclos não duplicam a retirada.
- **SC-180**: Leitores, exportação, operação e manutenção respeitam conteúdo eliminado
  e evidência técnica mínima; callbacks canônicos e ciclos anteriores permanecem válidos,
  sem declarar o restante do IMP-017 ou integrações externas concluídos.

- **SC-181**: O contato elegível perde os três cadastros e suas referências identificadoras
  locais comprovadas no prazo aprovado, sem carência adicional causada pelo próprio expurgo.
- **SC-182**: Todos os impedimentos, multiplicidade, fontes incertas e atividade recente
  preservam o conjunto; mesmo telefone em outra empresa mantém seus dados intactos.
- **SC-183**: Auditoria conserva fatos e prazo12meses com referências opacas consistentes;
  hold ativo impede a mudança, e nenhuma edição arbitrária ou mapa antigo é confirmado.
- **SC-184**: Evento antigo não restaura; mensagem nova usa identidades opacas sem história
  retirada; fonte viva mantém reuso, e restauração sob estado antigo/outra empresa é negada.
- **SC-185**: Disputa e falha de commit mantêm atomicidade, evidência mínima e contagem;
  dois ciclos e retomada não duplicam a retirada nem expõem identificadores pessoais nos recibos.
- **SC-186**: Operação, leitores, exportação, manutenção e documentação respeitam fontes
  eliminadas, autoridade e ciclos externos; a prova não é apresentada como anonimização
  integral, descarte fiscal ou conclusão de todo o IMP-017.

- **SC-187**: As nove origens comprovadas entram na retenção existente de 12 meses e,
  quando elegíveis, perdem evento e detalhes com evidência mínima confirmada.
- **SC-188**: Limites de calendário, datas futuras, impedimentos ativos e pai não liberado
  preservam a auditoria; liberação não acrescenta outro prazo ao fato original.
- **SC-189**: A retirada altera zero fontes de negócio, cadastros, reservas, arquivos,
  filas ou efeitos externos, com isolamento entre empresas.
- **SC-190**: Disputa, falha de confirmação, retomada e estado antigo preservam atomicidade,
  identidade e contagem; duas execuções não confirmam duas retiradas do mesmo fato.
- **SC-191**: Fatos históricos comprovados continuam válidos após mudança da conversa;
  política sem testemunha, referência opaca e metadado incerto permanecem preservados.
- **SC-192**: Operação, manutenção e documentação respeitam o escopo e as evidências
  anteriores, sem descarte fiscal, novo privilégio ou declaração de conclusão integral.

- **SC-193**: O cenário elegível com um ou vários originais já limpos perde os três
  cadastros e suas referências identificadoras comprovadas, sem nova espera técnica.
- **SC-194**: Cada pendência, prova incompatível, impedimento e contexto excluído conserva
  o conjunto inteiro; os dados de outra empresa permanecem iguais.
- **SC-195**: Recibos e auditorias mantêm fatos e prazos com referência opaca consistente,
  sem mapa do sujeito antigo ou atualização arbitrária confirmada.
- **SC-196**: Retomadas que releem a confirmação encerram sem novo trabalho físico;
  operações já admitidas concluem idempotentemente e reentregas não recriam conteúdo.
  Novo recebimento legítimo inicia contexto sem recuperar a história retirada.
- **SC-197**: Disputa, estado antigo e falha de confirmação preservam atomicidade e contagem;
  duas execuções confirmam uma única retirada cadastral e nenhuma evidência órfã.
- **SC-198**: Operação, manutenção e documentação distinguem a prova local e seus limites,
  preservando contratos anteriores e as pendências do restante do IMP-017.

- **SC-199**: O fato comprovado perde evento e detalhes no aniversário de 12 meses
  correto, com evidência mínima confirmada e sem carência adicional.
- **SC-200**: Fronteiras, datas futuras, fontes incertas e impedimentos preservam o
  evento; a liberação mantém o aniversário original.
- **SC-201**: A retirada altera zero fontes de negócio, recibos de originais, evidência
  cadastral, arquivos ou efeitos e preserva os dados da outra empresa.
- **SC-202**: Concorrência, estado antigo, falha e retomada conservam atomicidade,
  contagem única e impossibilidade de restaurar a identidade técnica retirada.
- **SC-203**: O fato mantém validade comprovada com sujeito vivo ou opaco, inclusive
  quando a evidência da auditoria antecede a retirada cadastral.
- **SC-204**: Operação, manutenção e documentação preservam contratos anteriores e
  os limites do pacote, sem novo trabalho físico ou declaração de validação integral.

- **SC-205**: O fluxo elegível de documento carregado com uma versão pronta elimina
  título, conteúdo, manifestos locais e original, sem cópia desses dados nos recibos.
- **SC-206**: Prazo anterior, prova incerta, trabalho incompleto, vínculo excluído e
  impedimento preservam o conjunto inteiro; liberação mantém o prazo original.
- **SC-207**: Novas leituras, metadados e exportações não divulgam o original retirado,
  inclusive após espera com estado antigo; admissões anteriores mantêm suas garantias.
- **SC-208**: Falhas e cancelamentos em qualquer etapa são recuperáveis, e duas execuções
  não confirmam ou contam a mesma retirada ou purga duas vezes.
- **SC-209**: Replays e escritores antigos não recriam documento, arquivo, conteúdo ou
  identidades retiradas; novo conteúdo legítimo continua sendo atendido.
- **SC-210**: Os dados da outra empresa e os contratos de conhecimento manual, anexos,
  auditoria e demais arquivos permanecem preservados.
- **SC-211**: Evidências, status e erros contêm somente os mínimos técnicos necessários,
  sem nome, título, texto ou hash e sem apresentar retirada lógica como purga física.
- **SC-212**: Operação, manutenção e documentação demonstram os limites reais da entrega,
  sem perda de histórico, fornecedor certificado ou conclusão integral do pacote.

- **SC-213**: O fluxo real de revisões de metadados elegíveis retira todas as versões
  e suas cópias e confirma a purga de um único original, com evidência mínima do conjunto.
- **SC-214**: O prazo é o mesmo do documento inteiro; edição, liberação e limpeza posterior
  não o reiniciam, e o instante anterior ao limite preserva todo o conjunto.
- **SC-215**: Versão ou história incompleta, outra origem, compartilhamento, impedimento,
  captura ou trabalho incerto conservam integralmente o conjunto.
- **SC-216**: Falhas, cancelamentos, estados antigos e dois ciclos não retiram ou contam
  apenas parte das versões, não restauram conteúdo e mantêm as proteções de leitura/exportação.
- **SC-217**: Evidência e manutenção comprovam o conjunto exato sem conteúdo adicional,
  preservando identidade irreversível, outras empresas e contratos anteriores.
- **SC-218**: A operação e a documentação apresentam somente a capacidade local validada,
  sem fornecedor, backup, conservação fiscal ou conclusão integral do pacote presumidos.

- **SC-219**: O fluxo real de carregamentos e metadados elegíveis retira todas as versões
  e comprova a limpeza de cada original exclusivo, sem criar cópias privadas na evidência.
- **SC-220**: Prazo anterior ou impedimento em qualquer arquivo preserva o conjunto inteiro;
  liberação e conclusão técnica não alteram o marco original do documento.
- **SC-221**: Falha na retirada lógica não deixa parte das versões ou originais desativada;
  os recibos mínimos comprovam exatamente todas as fontes retiradas.
- **SC-222**: Falhas e disputas físicas mantêm estados individuais recuperáveis; paginação
  interrompida no meio do documento não perde originais nem conta confirmações duplicadas.
- **SC-223**: Nenhuma nova leitura, exportação, reentrega ou escrita antiga restaura ou
  divulga fonte retirada; outras empresas e contratos anteriores continuam preservados.
- **SC-224**: Operação, manutenção e documentação distinguem cada pendência e o conjunto
  concluído, sem extrapolar a prova local ou declarar o pacote inteiro finalizado.

- **SC-225**: O fluxo real de encaminhar, ler e encerrar retira100% das cópias elegíveis
  após180dias e conserva a sequência técnica do controle humano sem nova cópia privada.
- **SC-226**: Todos os casos de prazo anterior, proteção ou história incerta preservam o
  conjunto inteiro; a notificação é abrangida pelo atendimento, sem prazo autônomo presumido.
- **SC-227**: Falha de confirmação e execução concorrente produzem zero retiradas parciais,
  zero contagens duplicadas e evidência exata recuperável após repetição.
- **SC-228**: Leituras e escritas antigas não expõem nem restauram cópias retiradas; nova
  atividade legítima preserva a validade dos comprovantes anteriores e o isolamento atual.
- **SC-229**: Comprovantes não conservam conteúdo ou identidade do destinatário; eventos
  técnicos e auditoria mantêm seus fatos, e cadastro protegido não é declarado anonimizado.
- **SC-230**: Contratos anteriores e manutenção conservam evidências; documentação distingue
  a capacidade entregue de fornecedor, backup, retenção específica e aceite integral pendentes.

- **SC-231**: O fluxo realUS43 seguido de retirada cadastral elimina100% das três raízes
  elegíveis no prazo existente, sem espera técnica adicional e mantendo comprovantes válidos.
- **SC-232**: Todo caso de prazo anterior, impedimento ou história incerta preserva o
  conjunto e a capacidade de comprovar a limpeza anterior, sem exclusão parcial.
- **SC-233**: Comprovantes e testemunhos não conservam conteúdo pessoal ou vínculo
  reversível das três raízes; eventos opacos não reaparecem como histórico operacional.
- **SC-234**: Falha, cancelamento, execução concorrente e retry produzem zero estados
  parciais confirmados, zero contagens duplicadas e evidências técnicas sem órfãos.
- **SC-235**: Estado antigo e replay autenticado não restauram fontes, vínculos ou
  identidade; novo atendimento legítimo e consultas históricas preservam isolamento.
- **SC-236**: Auditoria e manutenção conservam fatos, prazos e evidências; documentação
  distingue a capacidade local entregue das obrigações específicas e cópias externas pendentes.

- **SC-237**: O fluxo real retira100% das auditorias elegíveis de encaminhar, assumir
  quando houver e fechar a partir de seu aniversário12meses, conservando provas válidas.
- **SC-238**: Prazo anterior, cadastro ainda vivo para a auditoria manual, impedimento
  ou história incerta resultam em zero exclusões indevidas no conjunto avaliado.
- **SC-239**: Falha, cancelamento, disputa e retry produzem zero estados parciais
  confirmados e zero contagens duplicadas, com recuperação pelo operador existente.
- **SC-240**: Retirada de outra auditoria, mudança de papel e retirada cadastral não
  invalidam fatos e impedimentos históricos legítimos nem restauram detalhes eliminados.
- **SC-241**: Estado antigo e outra empresa não restauram identidades aposentadas;
  conteúdo, testemunhos, comprovantes, reservas e demais43origens mantêm seus contratos.
- **SC-242**: Manutenção e documentação distinguem fatos retirados e protegidos, sem
  perda de história ou extrapolação da prova local para obrigações e cópias externas.

- **SC-243**: Os dois fluxos reais com leitura tardia retiram100% das cópias elegíveis
  ao completar180dias desde a atividade de negócio, sem acrescentar espera pela leitura.
- **SC-244**: Notificação não lida, futura ou divergente, prazo anterior ou impedimento
  resultam em zero exclusões indevidas e preservação de todo o conjunto avaliado.
- **SC-245**: Falha, cancelamento, disputa e retry produzem zero retiradas parciais
  confirmadas, zero identidades restauradas e zero contagens duplicadas.
- **SC-246**: Outra empresa, destinatário incorreto ou autoridade inválida não consulta
  nem marca a fonte; repetição autorizada mantém leitura e prazo originais.
- **SC-247**: Depois da retirada por leitura tardia,100% dos comprovantes legítimos
  continuam válidos para cadastro e auditoria sem recriar fonte nem adicionar dados pessoais.
- **SC-248**: Contratos anteriores, história e manutenção permanecem preservados;
  documentação distingue prova local de conservação específica e cópias externas pendentes.

- **SC-249**: O fluxo real com devolução retira100% das cópias elegíveis no prazo
  existente e conserva provas mínimas válidas até depois da retirada cadastral.
- **SC-250**: Todos os casos de prazo anterior, fonte incerta ou impedimento preservam
  o conjunto inteiro, sem exclusões indevidas por mera existência da devolução.
- **SC-251**: Autores legítimos distintos na devolução e encerramento e auditorias
  irmãs já retiradas não invalidam fatos comprovados ou seus prazos originais.
- **SC-252**: Falha, cancelamento, disputa e retry produzem zero estados parciais
  confirmados, zero restaurações e zero contagens duplicadas ou antecipadas.
- **SC-253**: Os quatro fatos opacos permanecem verificáveis sem conteúdo pessoal ou
  mapa privado e não reaparecem como histórico operacional de uma conversa viva.
- **SC-254**: Contratos anteriores e manutenção preservam história; documentação
  distingue prova local dos provedores, retenções específicas e cópias externas pendentes.

- **SC-255**: Os dois fluxos reais retiram100% das cópias elegíveis no prazo existente,
  com três ou quatro testemunhos válidos após o cadastro e auditorias nos prazos próprios.
- **SC-256**: Prazo anterior, história incerta, leitura inválida ou impedimento produzem
  zero exclusões indevidas; assumir não permite ler ou marcar a notificação de outra pessoa.
- **SC-257**: Falha, cancelamento, disputa e retry produzem zero estados parciais
  confirmados, zero restaurações e zero contagens duplicadas ou anteriores à confirmação.
- **SC-258**: Manutenção, leitores e contratos anteriores preservam história e isolamento,
  sem novos dados pessoais ou extrapolação da prova local para pendências externas.

- **SC-259**: Os três fluxos reais retiram100% das cópias elegíveis no prazo existente
  e conservam comprovantes, testemunhos e auditorias válidos após retirada cadastral.
- **SC-260**: Segunda notificação, fonte incerta, leitura inválida, prazo anterior ou
  impedimento produzem zero exclusões indevidas e preservam autoridade do destinatário.
- **SC-261**: Notificações posteriores ou retirada cadastral não invalidam observações
  e impedimentos legítimos de auditoria, sem reiniciar seu prazo ou recriar conteúdo.
- **SC-262**: Falha, cancelamento, disputa, estado antigo e manutenção produzem zero
  estados parciais confirmados, restaurações, exposições entre empresas ou contagens
  duplicadas; a documentação preserva os limites da prova local e pendências externas.

- **SC-263**: Os três históricos reais, dirigidos ou sem alvo, retiram100% das cópias
  elegíveis não lidas aos180dias, mantendo prazos e comprovantes válidos posteriores.
- **SC-264**: Prazo anterior, estado incerto, fonte adicional, efeito em curso ou
  impedimento produzem zero exclusões indevidas e preservam a autoridade do destinatário.
- **SC-265**: O fluxo produz zero leituras fictícias, zero novos dados pessoais nos
  mínimos e zero reinícios de prazo; cadastro e auditorias conservam seus fatos próprios.
- **SC-266**: Falha, cancelamento, disputa, estado antigo e manutenção produzem zero
  estados parciais confirmados, restaurações, exposições ou contagens duplicadas;
  a documentação distingue prova local de pendências externas e aceite integral.

- **SC-267**: Os três históricos reais retiram100% das cópias comprovadas de grupos
  originais de avisos lidos, não lidos ou mistos aos180dias, com casos singulares preservados.
- **SC-268**: Aviso fora de origem, incompleto, incerto, repetido ou acima do limite e
  qualquer impedimento produzem zero retiradas parciais ou indevidas do conjunto.
- **SC-269**: Comprovantes parciais produzem zero identidades aposentadas, zero avisos
  removidos confirmados e zero redução artificial do conjunto ainda sem prova integral.
- **SC-270**: Cadastro e auditorias conservam100% dos fatos únicos, prazos próprios e
  observações anteriores, sem duplicar evento ou confundir fatos diferentes.
- **SC-271**: Operações concorrentes, falhas, cancelamentos e repetição produzem zero
  exposição entre empresas, restauração de identidade, confirmação parcial ou contagem duplicada.
- **SC-272**: Manutenção preserva100% da história compatível e recusa reversão incompatível
  antes de modificá-la; zero leituras fictícias, novos dados pessoais ou prazos inventados.

- **SC-273**: Os três históricos reais retiram100% das cópias dos conjuntos de origem
  comprovada aos180dias, mantendo válidos os casos de avisos apenas originais e singulares.
- **SC-274**: Origem ausente, vínculo ou data divergente, aviso fora da janela e qualquer
  impedimento produzem zero retiradas parciais ou indevidas, incluindo entradas tardias.
- **SC-275**: Conteúdo, cadastro e auditoria produzem zero leituras fictícias, novos dados
  pessoais nos mínimos, reinícios de prazo ou duplicações de fatos e contagens.
- **SC-276**: Falhas, cancelamentos, concorrência, repetição, escrita antiga e manutenção
  produzem zero confirmação parcial, exposição, restauração ou perda de história compatível.

- **SC-277**: Uma rodada sobre dados comprovadamente elegíveis confirma a retirada
  nas três etapas e preserva100% dos dados ainda protegidos por seus próprios critérios.
- **SC-278**: Paginação, repetição, reinício e concorrência produzem zero retiradas
  ou contagens de confirmação duplicadas, sem deixar etapas independentes sem progresso.
- **SC-279**: Parada, cancelamento e falha produzem zero confirmações parciais e zero
  novas etapas iniciadas depois de observar parada; falhas permanecem identificáveis.
- **SC-280**: Consulta de situação e inicialização comum produzem zero remoções; entrada
  inválida é rejeitada antes de remover e a saída expõe zero conteúdo, credencial ou ID.

- **SC-281**: Históricos reais com vários encaminhamentos, transferências com
  encaminhamento ativo e reaberturas em IA retiram100% das cópias comprovadas aos
  prazos existentes, com fluxos curtos antigos preservados.
- **SC-282**: Lacuna, origem ambígua, conjunto acima dos limites e qualquer impedimento
  produzem zero retiradas indevidas ou parciais, sem escolher só um trecho do histórico.
- **SC-283**: Comprovantes parciais produzem zero identidades aposentadas e zero redução
  do conjunto ainda sem prova integral, mesmo quando um encaminhamento já foi comprovado.
- **SC-284**: Cadastro e auditoria preservam100% dos fatos únicos, prazos e observações
  anteriores, sem duplicação, leitura fictícia, novo dado pessoal ou reinício de prazo.
- **SC-285**: Disputa, cancelamento, falha, repetição e escrita antiga produzem zero
  confirmação parcial, restauração, exposição entre empresas ou contagem duplicada.
- **SC-286**: Manutenção conserva100% da história compatível e recusa reversão incompatível
  antes de modificá-la, incluindo histórias novas com número de etapas já conhecido.

- **SC-287**: Uma operação com dois originais elegíveis confirma100% das retiradas
  lógicas e físicas pertinentes, com resultados separados e sem segundo comando.
- **SC-288**: Falha ou cancelamento produz zero confirmação prematura e zero limpeza
  de originais sem autorização confirmada, com recuperação sem regeneração de conteúdo.
- **SC-289**: Repetição, reinício e dois operadores produzem uma única confirmação
  por documento e original, preservando o progresso confirmado e as proteções vigentes.
- **SC-290**: Lotes de1a100alcançam as pendências de ambas as etapas com progresso
  independente, inclusive quando uma termina antes da outra, sem saltar o restante.
- **SC-291**: Consulta de estado e entrada inválida produzem zero mutações ou acesso
  a arquivos; resultados não expõem conteúdo, caminhos, credenciais ou cursores e
  qualquer falha observada permanece distinta de sucesso no encerramento.
- **SC-292**: Impedimentos conservam100% das cópias protegidas, e contratos individuais,
  prazos e limites mantêm seu comportamento, com evidência e documentação consistentes.

- **SC-293**: Dois ou três cortes reais retiram100% das cópias comprovadas de cada
  trecho no prazo próprio e permitem cadastro completo sem refazer cortes anteriores.
- **SC-294**: Prova histórica ausente, ambígua, de outro sujeito ou relógio incerto
  produz zero retiradas indevidas ou parciais do lote atual.
- **SC-295**: Cadastro preserva100% dos fatos únicos com dono correto e contagem
  original; auditorias mantêm prazo e observação anteriores sem duplicação ou reinício.
- **SC-296**: Falha, cancelamento, disputa, repetição e escrita antiga produzem zero
  confirmação parcial, restauração, exposição entre sujeitos ou contagem duplicada.
- **SC-297**: Limites ou impedimentos excedidos preservam100% do conjunto afetado,
  sem truncar a prova, ultrapassar proteção vigente ou reaproveitar autorização antiga.
- **SC-298**: Manutenção conserva100% da história compatível e recusa reversão
  incompatível antes de modificá-la, com evidência e documentação consistentes.

- **SC-299**: Um ou dois lotes reais sem nova mensagem após retirada anterior
  têm100% das cópias comprovadas retiradas no prazo próprio, sem produzir texto novo.
- **SC-300**: Sequências mistas de cortes com/sem mensagem e notas mantêm100% dos
  comprovantes antigos e das fronteiras próprias, sem perda, colisão ou dupla atribuição.
- **SC-301**: Falta de prova, vínculo/relógio incerto ou impedimento produz zero
  retirada indevida, confirmação vazia ou conservação adicional por conveniência.
- **SC-302**: Cadastro e auditoria preservam100% dos fatos únicos, contagens e
  observações próprias, sem reinício dos prazos ou exposição de conteúdo removido.
- **SC-303**: Processo, contagens, retentativa, falha, cancelamento e dois operadores
  produzem zero resultado parcial confirmado, restauração ou contagem duplicada.
- **SC-304**: Histórias compatíveis mantêm seu comportamento e manutenção incompatível
  é recusada antes de modificar estrutura ou provas, com evidência proporcional real.

- **SC-305**: Conversa real do caso cancelado comprovado tem100% das cópias de
  conteúdo elegíveis retiradas no prazo, sem novo efeito e sem apagar recibos.
- **SC-306**: Prova incompleta, marcador futuro, origem indevida ou tentativa fora
  do caso admitido produz zero retirada indevida, parcial ou antecipada.
- **SC-307**: Retentativa e consulta conservam100% da identidade técnica pertinente,
  sem recriar texto, geração, envio ou acesso a dados minimizados ou de outra empresa.
- **SC-308**: Impedimentos, falha, cancelamento, disputa e escrita antiga produzem
  zero perda de evidência, restauração ou confirmação/contagem duplicada.
- **SC-309**: Histórias e manutenção compatíveis conservam seu comportamento;
  reversão incompatível é recusada antes de alterar estrutura ou evidência.
- **SC-310**: Cadastro, demais turnos, auditoria, efeitos e integrações preservam100%
  dos contratos fora do recorte, com evidência que distingue modelo sintético de
  fornecedor real e conteúdo retirado de eliminação cadastral ou externa.

- **SC-311**: Caso elegível retira100% dos três cadastros e de seus vínculos nos
  recibos pertinentes, mantendo100% das identidades técnicas e provas necessárias.
- **SC-312**: Coorte incompleta, marco futuro, impedimento ou origem indevida produz
  zero retirada ou desvinculação parcial e zero exposição entre empresas.
- **SC-313**: Repetição antiga produz zero novos cadastros, conteúdos ou efeitos;
  entrada genuinamente nova não recupera conteúdo nem vínculo eliminado.
- **SC-314**: Falha, cancelamento, concorrência e escrita antiga deixam zero estados
  parcialmente confirmados, restaurações ou confirmações duplicadas, com recuperação.
- **SC-315**: Operações locais atuais iniciam independentemente com suas dependências
  completas;100% das provas compatíveis são preservadas e manutenção incompatível
  altera zero estrutura ou história antes da recusa.
- **SC-316**: Contratos fora do caso admitido mantêm100% de suas proteções e os
  resultados distinguem retirada local de fornecedor, auditoria ou cópias externas.

- **SC-317**:100% dos originais elegíveis de entrada e resposta são retirados no
  prazo comprovado, preservando100% das identidades técnicas e provas de entrega.
- **SC-318**: Prova incompleta, origem indevida, estado incerto, marco futuro ou
  impedimento produz zero retirada indevida, parcial ou antecipada.
- **SC-319**: Repetição ou consulta produz zero conteúdo recriado ou efeito duplicado
  e conserva o estado terminal registrado e a validação do destinatário existente.
- **SC-320**: Falha, cancelamento, concorrência e escrita antiga deixam zero estados
  parcialmente confirmados, restaurações ou confirmações contadas duas vezes.
- **SC-321**:100% das provas anteriores compatíveis permanecem válidas e manutenção
  incompatível altera zero estrutura ou história antes da recusa.
- **SC-322**: Cadastro, permissões, auditoria, efeitos fora do caso e limites externos
  preservam100% de seus contratos; evidências distinguem transporte local simulado de
  fornecedor real e conteúdo retirado de eliminação cadastral ou externa.

- **SC-323**:100% dos originais de entrada e resposta elegíveis dos três desfechos
  são retirados no conjunto correto após os prazos; nenhum resultado incerto é retirado.
- **SC-324**:100% das provas preservam desfecho e presença/ausência real de confirmação,
  sem identificador fabricado, entrega inferida ou atribuição humana fictícia.
- **SC-325**:0 retiradas antecipadas sob marco/prova futura e0 reinícios de prazo por
  minimização tardia; atividade posterior conta no tempo efetivamente registrado.
- **SC-326**:0 reexecuções, restaurações de conteúdo ou atribuições sobre original
  retirado em replay, disputa ou escrita antiga; callbacks preservam suas validações.
- **SC-327**:100% dos conjuntos incompletos ou impedidos ficam preservados; operações
  confirmadas são atômicas e contadas uma vez, com consulta sujeita à autoridade atual.
- **SC-328**:100% das versões anteriores compatíveis preservam seus fatos; manutenção
  incompatível é recusada antes de mudanças e os limites permanecem documentados.

- **SC-329**:100% dos fatos elegíveis das três famílias são retirados após seu próprio
  aniversário de12meses;0 retiradas por aniversário de outro fato ou da desvinculação.
- **SC-330**:100% das provas distinguem origem e término e as etapas efetivamente
  realizadas;0 origens, pessoas ou efeitos inferidos de dados ausentes ou ambíguos.
- **SC-331**:0 perdas ou invalidações dos recibos técnicos e impedimentos liberados
  quando auditorias próprias ou irmãs são retiradas em qualquer ordem admitida.
- **SC-332**:0 retiradas antecipadas com prova futura, impedimento ativo ou conjunto
  incompleto, e0 reinícios do prazo pela liberação, desvinculação ou limpeza tardia.
- **SC-333**:100% das retiradas confirmadas são atômicas e contadas uma vez, sem
  restauração ou novo fato em replay, cancelamento, disputa ou escrita antiga.
- **SC-334**:100% dos históricos anteriores compatíveis são preservados; manutenção
  incompatível é recusada antes de mudanças e limites operacionais ficam explícitos.

- **SC-335**:100% das coortes elegíveis das três famílias e dois desfechos comprovados
  completam retirada cadastral mantendo os recibos técnicos e prazos originais.
- **SC-336**:0 novos dados pessoais, contextos fictícios, associações ao cadastro
  retirado ou efeitos externos resultantes da desvinculação e seus replays.
- **SC-337**:0 retiradas em coorte com identificador de envio, incerteza, efeito,
  origem desconhecida, relógio futuro, impedimento ativo ou prova incompleta.
- **SC-338**:100% das operações falhas ou canceladas revertem integralmente; somente
  confirmações são contadas e nenhuma escrita antiga restaura associação retirada.
- **SC-339**:100% dos impedimentos liberados e recibos preservam os fatos originais
  em replay sem depender de auditoria irmã ou configuração atual.
- **SC-340**:100% dos históricos compatíveis são conservados; reversão incompatível
  é recusada antes de mudanças e evidência e limites ficam explícitos.

## Assumptions

- US63 aplica somente cancelamento prévio e rejeição definitiva sem identificador
  das famílias e prazos já aprovados nas US60/61. Tentativas identificadas continuam
  protegidas pela decisão pendente de validação do destinatário após retirada.
  D04, conservação fiscal/financeira/reservas específica, backups/cópias externas,
  frontend e IMP018/G1 permanecem fora deste bloco; não há nova política de produto.

- US62 aplica os12meses de auditoria aprovados e o término de turnos cancelados já
  definido naUS59, sem ampliar outras causas, resultados com efeitos ou operadores.
  Configuração ou situação atual do responsável não reescreve fatos históricos;
  autoridade exigida para consulta/administração continua atual. D04, conservação
  específica, backups/cópias externas, frontend e018G1 permanecem fora deste bloco.

- US61 aplica políticaBASE147 já aprovada e preserva todos os limites daUS60. Só os
  produtores reais identificados fundamentam ausência legítima de confirmação ou
  falha definitiva; erro genérico não concede autorização. Nenhuma decisão deD04,
  conservação específica, backup externo oucallbackTo após retirada cadastral é
  necessária para este bloco de conteúdo, que mantém o cadastro e a identidade.

- US60 agrupa respostas de modelo, textos de política e disponibilidade só de leitura
  porque a consulta não cria reserva, pedido, operação ou snapshot próprio persistido
  e utiliza o mesmo transporte. Coleta, solicitação e encaminhamento ficam fora;
  vínculos de reservas existentes continuam protegendo o sujeito.
- A origem automática não se torna humana pelo reuso de formato técnico de comprovante.
  Consulta de estado não recria uma mensagem. Cadastro e identidade de canal permanecem
  para validar callbacks; a retirada desses cadastros não é autorizada pelo novo caso.
- Fonte e configuração atuais não reescrevem fatos históricos de entrega; a consulta
  continua exigindo autorização atual. Geração e gateway sintéticos em testes não
  resolvem a decisão D04 nem comprovam fornecedor, backup ou lançamento.

- US59 amplia somente a retirada cadastral após o caso de conteúdo US58 já comprovado;
  não admite turnos com resposta, encaminhamento automático, solicitação, incerteza ou
  outro motivo. Sujeitos já elegíveis por outros recortes mantêm seus próprios contratos.
- A prova técnica retida e seus prazos existentes não se tornam uma consulta pública
  nova de recibos sem cadastro. Auditoria e impedimentos liberados preservam seus fatos.
- Inicialização independente cobre as operações locais existentes; não cria execução
  automática, novo serviço, provedor real ou obrigação operacional fora do pacote017.

- US58 limita-se à tentativa cancelada por mudança do contexto, sem efeito gerado,
  em conversa fechada e com ambas as minimizações comprovadas. Outros cancelamentos,
  respostas, encaminhamentos automáticos e pedidos permanecem fora, assim como
  retirada cadastral ou de auditoria que ainda não tenha prova própria.
- Sem provedor definido emD04, testes podem usar geração sintética identificada;
  o fluxo de entrada/controle/cancelamento/persistência é exercitado pelos donos
  atuais. Isso não comprova fornecedor, restauração de backup ou lançamento.

- US57 limita ausência de mensagem a novo corte manual completo depois de retirada
  anterior já comprovada com conteúdo. Primeiro corte sem mensagens permanece fora;
  não criar conteúdo para obter elegibilidade. Preservar formas manuais e limites já
  admitidos; origem automática/efeitos de IA ou despacho requerem prova própria.

- Cada nova retirada US56 inclui ao menos uma mensagem recebida ou nota interna nova.
  Não exige novo inbound: nota basta. Lote só de encaminhamento/aviso sem mensagem ou
  nota nova fica preservado fora deste recorte, sem forçar criação de conteúdo.
- US56 compõe provas manuais já admitidas, mantendo limites por retirada e100controles
  no histórico. Cada novo trecho de controle deve chegar a um corte manual completo;
  não há autorização implícita para controles posteriores sem novo corte, automação
  ou efeitos de IA/despacho. Notas retiradas sem novo controle mantêm a prova própria.

- US55 usa a operação administrativa local confiável já existente. Não concede escrita
  a suporte, não executa rotinas de provedor nem muda prazos. A retirada lógica e a
  limpeza local recuperável existentes conservam suas provas e proteções próprias.

- BASE147 já aprova180dias para as cópias da conversa e12meses por fato relevante de
  auditoria. A transferência é um fato relevante já produzido e não ganha prazo próprio.
- Os limites100controles/100avisos são operacionais, não prazos de descarte. A prova
  considera toda a sequência e preserva o conjunto acima do orçamento ou com empate
  temporal que mude a ligação da origem; não deduz ordem ausente dos fatos registrados.
- O produtor atual já vincula o aviso de transferência à conversa e ao relógio do
  evento; ele não muda o destinatário original do encaminhamento. Nenhuma mudança
  de produtor, normalização de registros ou permissão de controle é necessária.
- O recorte começa com abertura seguida do primeiro encaminhamento manual. Ficam
  protegidas transferências sem encaminhamento, reabertura com novo modo de espera,
  fontes automáticas e histórias cujo encaminhamento já foi cortado em limpeza anterior.
- Mudanças posteriores no papel ou estado do autor não invalidam o fato histórico
  comprovado. A leitura atual continua sujeita à autoridade e ao destinatário atuais.
- Não se escolhe provedor, retenção fiscal/financeira ou documento de reserva específico,
  cópia externa, frontend ou gateIMP018/G1; essas pendências permanecem explícitas.

- BASE147 autoriza os prazos e descarte automático recuperável. O novo executor apenas
  coordena as operações locais já implementadas e mantém seus limites de elegibilidade.
  Conteúdo e auditoria já têm execução contínua; cadastro é limitado a situação ou rodada.
- O operador local usa a mesma autorização confiável dos comandos atuais. Não há nova
  permissão pública ou acesso de cliente; nada é implantado ou iniciado automaticamente.
- O progresso da varredura é local ao processo. Reiniciar recomeça a busca e revalida o
  banco atual; os comprovantes e locks atuais garantem idempotência e confirmação.
  Intervalo operacional de espera não é novo prazo de conservação nem prova de conclusão.
- Exclusão física de arquivos, cópias externas, fornecedor, fiscais/financeiros e
  documentos de reserva específicos, frontend e IMP018/G1 permanecem fora do recorte.

- US52 é exceção estrita à preservação de avisos posteriores naUS51: somente novos
  destinatários de um mesmo manualbroadcast com mensagens recebidas comprovadas durante
  sua janela ativa, nos três históricos já conhecidos. Ao menos um aviso original,
  limite operacional100, estadosREADUNREAD e completude anteriores permanecem.
- BASE147 jádefine180dias para as cópias da conversa. Recebimento, processamento,
  leitura e encerramento não são intercambiáveis. A devolução resolve o encaminhamento
  antes do fechamento posterior e encerra a janela para novos avisos desse encaminhamento.
- Mínimos por aviso não registram o instante ou tipo de origem da notificação eliminada;
  manutenção não o infere nem acrescenta informação para facilitar reversão.
- Nenhuma nova decisão essencial: D04/fiscal/reservas específicas/backups/FE/018G1
  continuam pendentes. Só o recorteIMP017 elegível é especificado, sem produção ou fase nova.

- US51 é exceção estrita à preservação de notificações múltiplas nas US43–50: apenas
 2a100avisos originais de um mesmo encaminhamento manual sem alvo, nos três históricos
  terminais já conhecidos. Avisos posteriores, outros encaminhamentos e fontes incertas
  continuam protegidos. O limite100 é operacional, não um prazo ou regra de descarte.
- Aplicam-se os mesmos180dias BASE147 e12meses por fato de auditoria. Leituras reais
  não são atividade nova de negócio. Misturar estados válidos não fabrica leitura.
- Comprovantes podem compartilhar a mesma época, encaminhamento e evento, identificando
  individualmente cada aviso sem acrescentar conteúdo ou dados pessoais. A prova completa
  precede qualquer aposentadoria de identidade, independentemente da ordem de gravação.
- Nenhuma decisão essencial nova: D04, retenções fiscais/financeiras e documentos de
  reserva específicos, cópias externas, frontend e IMP018/G1 permanecem pendentes.

- US50 é exceção estrita à preservação de aviso não lido nas US43/46/47/49: somente
  notificação interna original íntegra, única, dos mesmos três históricos manuais
  fechados e com encaminhamento resolvido. Estado não lido não amplia a retirada de
  avisos externos, conversas abertas, fontes múltiplas ou efeitos em curso.
- BASE147 já define180dias para as cópias de conversa. O aviso é parte desse domínio,
  sem prazo próprio ou obrigação separada de conservar até leitura. A resolução do
  encaminhamento decorre de controle humano autorizado e não consulta a leitura.
- O estado real de criação do aviso é não lido e sem leitura registrada; nenhuma
  operação de marcar leitura será usada para habilitar a retenção. As leituras reais
  continuam autorizadas e idempotentes, respeitando a visão confirmada após espera.
- Mínimos existentes não registram leitura e não receberão um novo dado só para
  permitir downgrade. Fiscal, reservas específicas, fornecedor, backups e gates do
  roadmap continuam pendentes; nenhuma decisão essencial nova foi presumida.

- US49 é exceção estrita à exigência de alvo explícito nas US43–48: somente origem
  manual e uma notificação real própria desde a criação, nos mesmos três históricos.
  Quem assume pode diferir do destinatário, mas não recebe sua notificação por isso.
- Nova entrada pode notificar membros incluídos depois. Múltiplas notificações mantêm
  conteúdo e cadastro protegidos. A auditoria de encaminhar prova seu fato original
  e pode receber proteção sem depender da quantidade posterior de notificações; isso
  não libera sua retirada com cadastro vivo nem amplia o descarte de conteúdo.
- Prazos BASE147, autoridade atual, mínimos e fases do roadmap permanecem. Não há nova
  decisão essencial, escopo automático, provedor ou conservação específica presumidos.

- US48 é exceção estrita à igualdade entre destinatário e autor da assunção nas US43/47;
  permite outro membro autorizado nos mesmos dois históricos assumidos. A notificação
  permanece dirigida ao destinatário original, com autoridade atual já aprovada.
- O produtor já permite esta assunção e preserva o destinatário do encaminhamento.
  As autorias históricas não dependem de papel atual; a operação atual mantém suas
  permissões. Não há transferência, nova notificação, nova política ou decisão essencial.

- US47 é exceção estrita à delimitação dos dois fluxos US43/44/46: acrescenta somente
  encaminhamento→assunção pelo destinatário→devolução à IA→encerramento. A devolução
  exige modo humano; não existe fluxo válido que pule a assunção. Outras histórias
  continuam protegidas. Cronologia coerente não presume ausência categórica de novas
  entradas; todas as provas e proteções de fontes e efeitos continuam obrigatórias.
- A resolução do encaminhamento ocorre na devolução; o encerramento posterior não
  altera essa autoria/instante. A leitura continua abrangida pela regra US46. O prazo
  BASE147 e a autoridade atual já aprovada permanecem; nenhuma decisão essencial nova.

- US46 é exceção estrita à negativa US43 para leitura após o fechamento: somente a
  notificação única dirigida e a mesma história direta/assumida, lida até a avaliação.
  Outros formatos e impedimentos continuam protegidos.
- A leitura não cria evento de controle, mensagem ou atividade de negócio nova no
  fluxo atual. A política180dias/BASE147 permanece, sem prazo autônomo da notificação.
- Revalidação de autoridade após espera já foi corrigida emT431/FR386; preservar esse
  contrato. US46 não introduz autorização, endpoint ou decisão de fornecedor.

- US45 acrescenta somente a auditoria manual comprovada e a prova opaca de assunção/
  fechamento dos dois fluxos US44. É exceção explícita à necessidade de conversa viva
  daUS37 para esses testemunhos; outros formatos mantêm suas regras e proteções.
- A auditoria manual viva é necessária para US44, portanto não é elegível só por ter
  completado12meses ou pela limpezaUS43. O cadastro precisa estar efetivamente retirado.
- Prazo12meses/BASE147 e executor/impedimentos existentes são preservados. Autoria é
  fato histórico, não concessão atual; nenhum provedor ou decisão jurídica é inventado.

- US44 é exceção estrita à proteção cadastral remanescente naUS43 e à exclusão de
  história de encaminhamento naUS36: somente o conjunto já comprovado, com limpeza
  terminal completa e ausência dos demais impedimentos. Não alcança handoff automático,
  notificações pendentes ou novos formatos e não remove identidades globais da equipe.
- A âncora opaca de retirada já existe; conservar testemunhos técnicos não autoriza
  copiar telefone/hash ou manter um mapa dos três cadastros anteriores. O prazo existente
  não é reiniciado. Fonte ausente ou história incerta preserva, sem política inventada.

- A história simples daUS43 é início automático→encaminhamento manual→fechamento,
  ou início automático→encaminhamento manual→assunção pelo destinatário→fechamento.
  Outros históricos permanecem preservados; essa delimitação não altera prazo ou poder.
- US43 é exceção estrita à preservação de handoffs/notificações naUS32: somente o conjunto
  manual individual, resolvido e lido até o fechamento comprovado. São cópias do domínio
  Conversation no inventário e aplicam a políticaBASE147 de180dias; não há TTL novo para
  notificações em geral. Campos livres repetidos no evento integram o conteúdo a retirar.
- US43 não libera cadastro de contato com história de handoff nem remove fatos técnicos
  ou auditoria. Encaminhamentos automáticos, de reabertura, transferências, múltiplos,
  não lidos e demais fontes incertas continuam protegidos. Contexto017/main preservados.

- US42 é a exceção estrita à preservação de originais distintos na US41: somente arquivos
  exclusivos do mesmo documento, com todas as fontes prontas e comprovadas, reutilizados
  em blocos de revisões de metadados após cada carregamento. Demais formas continuam
  protegidas. Autoridade, 30 dias, admissões existentes e limites externos não mudam.

- US41 amplia apenas o conjunto de revisões prontas e consecutivas que usam o mesmo
  original exclusivo do documento. A preservação conservadora de múltiplas versões da
  US40 continua para todas as formas fora desse conjunto comprovado. Prazo BASE147,
  autoridade, operações físicas e proteção de cópias já admitidas permanecem os existentes.

- US40 aplica os 30 dias BASE147 ao documento carregado inteiro já retirado, no subconjunto
  de uma versão pronta e um original exclusivo. Não é um prazo genérico para arquivos.
  Limpeza vetorial incerta, capturas, vínculos ou proteção ativa impedem retirada. ZIPs
  prontos, provedor e backups seguem seus ciclos próprios, sem alegar anonimização global.

- US39 aplica BASE147 aos fatos de limpeza já confirmada. A mudança cadastral conserva
  o fato e seu prazo; datas técnicas não criam nova carência. Fontes de negócio e ciclos
  próprios permanecem, sem decidir conservação fiscal ou fornecedor.

- US38 aplica BASE147 após a limpeza confirmada de originais recebidos. Não amplia o
  prazo nem executa nova remoção física. Despachos continuam fora do conjunto cadastral;
  fiscal, reservas e cópias externas preservam seus contratos e decisões pendentes.

- US37 usa a política BASE147/DATA_POLICY de 12 meses e o executor existente. Não depende
  de escolher provedor de LLM nem de definir conservação fiscal. Referências remapeadas
  pela US36 sem testemunha suficiente continuam preservadas; isso não amplia a prova local.

- US33 aplica os180dias já aprovados à origem recebida/pronta/exclusiva. Ausência de
  associação não basta para limpar File cadastrado; idade do cadastro não é novoTTL.
- Impedimento posterior à retirada não recupera conteúdo nem revoga intenção confirmada
  de limpeza; protege conteúdo futuro. Outros formatos/cópias continuam conservados.

- Fontes: RF-003/061–063, CA-001, DESIGN §§7/11/15, schemas §§12–14, roadmap IMP-017 e
  BASE-139. Dependências IMP-006/011/014 e IMP-016 integradas em main4ab4126.
- US1/US2 são o primeiro recorte do mesmo pacote017. Cada conclusão técnica parcial não conclui017.
  A ausência inicial de política foi respondida emBASE139 e superada operacionalmente por
  BASE147;reter somente a pendência específica,não presumir prazos jurídicos.
- Reutilizar identidade, propriedade única e concessão do piloto atuais. Acesso após
  encerramento efetivo não é exercitado neste recorte;seguirBASE147na futura execução.
- Receber intenção não resolve formato/conteúdo/destinatário da exportação, prazos por
  classe de dado, base de retenção financeira, anonimização, backup, autorização/duração
  de suporte ou acesso após encerramento. Esses assuntos são regidos pela aprovação posteriorBASE147 e pela validação das retenções
  específicas;nenhuma rotina de execução será montada neste primeiro recorte.
- Frontend FE-005 continua em outro repositório. Não há deploy, dados reais ou efeitos pagos.

## Refinamento de escopo — US3,aprovação BASE147

Primeiro recorteUS1/US2permanece concluído,sem alterar seus IDs/contratos. US3aplica a política
aprovada emDATA_POLICY.md:inclui gestor no suporte,somente leitura,até2h. Primeiro leitor é
perfil comercial da pousada,cujo módulo já possui contrato próprio;conversas,reservas,
conhecimento e demais leitores ainda não são montados. Cadastro administrativo de operador
é ação confiável da plataforma,não permissão de empresa ou serviço externo novo.
Exportação/encerramento/retentores não entram nesta ampliação. Não há decisão operacional
nova a pedir;retenções específicas continuam pendentes antes de descarte. Plano/modelo/contratos/tasks foram refinados antes deUS3e as provasPG/JWT/CLIestão emverification.md. Um agente,main,publicação por marco.

Clarificação de auditoriaUS3:consulta de conteúdo pelo operador é auditada antes da
resposta. Listagem de metadados de concessões pelo proprietário/gestor não é esse leitor,
conforme contracts/support.md. Não altera eventos/contratos/aceites implementados nem
introduz auditoria de todas as leituras normais dos demais módulos.

## Refinamento de escopo — US4,exportação aprovada

US1–3/IDs históricos preservados. BASE147/DATA_POLICYjá aprovam proprietário reautenticado,
CSV/JSON/originais,até7dias para preparar,acesso24h/arquivo7dias e exceção comercial com
impedimentos. Confirmação5min é parâmetro técnico de segurança,não novo prazo de retenção.
Modelos/projeções/limites técnicos são definidos no plano antes dos consumidores.
Exclusões de representações técnicas constam do manifesto;nenhuma tabela é despejada por
nome escolhido pelo cliente. Retenções específicas seguem pendentes antes de descarte de
originais,sem bloquear construção da cópia autorizada. Encerramento e acesso durante sua
carência serão exercitados no recorte próprio;tenant encerrado sem esse fluxo não recebe
permissão por suposição. Não há nova decisão operacional a pedir ao responsável nesta etapa.

## Refinamento de escopo — US5, suporte a cadastro individual do catálogo

US1–4 e seus IDs/aceites permanecem concluídos. A políticaBASE147 permite autorizar os
dados necessários por pousada, somente leitura e até2h. US5 adiciona uma categoria
específica para três cadastros comerciais existentes, com referência conhecida pelo
solicitante. Não cria busca/lista global, exportação, leitura de preços/políticas/mídia
adicionais ou acesso aos demais módulos. Estados futuro/inativo do item são úteis para
diagnóstico; a pousada e a empresa continuam exigidas como ativas/habilitadas.

A autorização é por categoria dentro da pousada, como no perfil, não por item escolhido
no ato da concessão; cada consulta é individual e auditada. Referências cruzadas não são
expandidas. Não há nova escolha operacional a perguntar: duração, atores e limites já
aprovados; retenções específicas continuam fora deste recorte. Planejar contratos próprios
antes dos consumidores, no mesmo contexto017/main, com um agente em sequência.

## Refinamento de escopo — US6, suporte a solicitação/reserva individual

BASE147 autoriza leitura necessária por pousada/categoria até2h. US6 usa consentimento
próprio para os dois registros operacionais conhecidos por referência. Notas, itens e
condições atuais são necessários ao diagnóstico; fonte bruta de termos e histórico de
comandos/revisões ficam excluídos. Não resolve contatos/conversas ou dados externos pelas
referências contidas no registro. A leitura não confirma/cancela reserva nem produz efeito.

Categorias de perfil/catálogo permanecem separadas e exportação continua exclusiva do
proprietário reautenticado. Os registros já têm vínculo à pousada no módulo reservations;
o contrato de leitura pertence a esse dono. Retenções específicas não impedem esta leitura
autorizada, mas continuam bloqueando o respectivo descarte. Sem nova escolha operacional
essencial a perguntar;seguir spec→plan→tasks→implement→converge,um agente/main.

## Refinamento de escopo — US7, garantia uniforme de identidade no suporte

US1–6 permanecem concluídas. Esta ampliação explicita a revalidação da versão da
identidade no leitor de perfil após espera, alinhando-o às categorias novas. A aprovação
de suporteBASE147 permanece igual: nenhuma categoria, conteúdo, prazo ou exigência de
senha adicional é criada. Mudança da sessão não revoga o grant em si; uma sessão atual
da mesma pessoa pode usá-lo enquanto a concessão e o operador continuarem válidos.

## Refinamento de escopo — US8, versão individual de conhecimento

BASE147 permite dados necessários por pousada/categoria, sem leitura geral. A versão do
 documento já declara seu vínculo à pousada; o documento em si pertence à empresa e pode
 ter versões com escopos diferentes. Por isso, o consentimento cobre somente o par
 documento/versão indicado cuja pousada seja explícita. Versões globais ficam fora deste
 recorte, inclusive quando normalmente servem ao atendimento da pousada. Referências não
 concedem acesso a arquivo, recurso, serviço ou outra versão.

Diagnóstico inclui versões anteriores/rascunhos/falhas e documentos arquivados, preservando
 a exclusão: documento excluído não é legível. Texto manual cadastrado é dado de negócio;
 originais, extração, metadados livres e detalhes internos exigiriam outro recorte.
A escolha conserva a política aprovada, não inventa retenção nem autoriza operação externa.

## Refinamento de escopo — US9, canal individual e diagnóstico registrado

BASE147/RF014/RF062 autorizam dados necessários por pousada/categoria, sem leitura geral.
Canal já possui pousada explícita e identidade imutável no repositório. Canais globais
ficam fora deste recorte. A última conexão do ambiente da aplicação pode estar falha ou
 desconectada e não é substituída por uma versão antiga aparentemente saudável. A projeção
 do próprio módulo exclui referências privadas antes de ser entregue ao coordenador de
 suporte. Registros locais não comprovam conta habilitada ou funcionamento no fornecedor.

## Refinamento de escopo — US10, origem de conversa e mensagem individual

BASE147/RF034/RF062 permitem dados necessários por pousada/categoria. A conversa possui
canal de origem, não pousada direta. Os repositórios preservam identidade e vínculo de
conversa/canal; a futura leitura comprovará esse vínculo por contrato público do dono,
sem inferir pelo nome do contato, endereço, mensagem ou afirmação do cliente. Canal global
continua fora deste recorte. Consentimento de canais permite diagnóstico de canal, não
texto de mensagens; a nova categoria permanece independente.

Mensagem individual pode conter texto recebido, resposta enviada/preparada, legenda ou
nota interna de negócio. Isso não concede mídia original, outras mensagens, histórico de
controle, dados expandidos de contato, execução de ferramenta ou intervenções no atendimento.


## Refinamento de escopo — US11, preparação do encerramento

Fonte DATA_POLICY§3/BASE147 e RF063: tratar reservas e pendências antes da confirmação.
US11 fornece observação mínima ao proprietário; não cria status de elegibilidade nem
certifica ausência de toda obrigação fiscal/comercial/legal. Nove sinais são deliberadamente
explícitos e limitados aos estados já existentes; outros trabalhos como ingestão de
conhecimento, obrigações externas e pagamentos não são inferidos desse relatório.
Reserva confirmada não tem estado de conclusão: informar presença, sem inventar um.
Próximas etapas de confirmação/parada de automações/carência/desistência têm seus próprios
contratos e garantias. Nenhuma pendência de retenção específica é resolvida neste recorte.


## Refinamento US12 — confirmação reversível e barreira operacional

BASE147/DATA_POLICY§3 já aprova titularidade,parada e carência30dias. Reautenticação e
declaração humana explícita confirmam ação sensível;nenhum booleano/relatório dispensa
as verificações atuais. Por prudência,compromisso de hospedagem terminando hoje ainda
exige tratamento humano;fim de horário é exclusivo. Sem término/má formação do cadastro,
exigir tratamento. Não atribuir status concluído inexistente a reservas históricas.
A carência preserva somente vias específicas do proprietário,sem reabrir operação comum.
Desistência exige intenção nova de atendimento;trabalhos técnicos previamente autorizados
continuam seus próprios protocolos,sem repetir efeito externo. A exclusão posterior e
suas retenções não fazem parte desta confirmação reversível.


## Refinamento US13 — preparação dos prazos de IA

A política BASE147/DATA_POLICY§4 já aprova30dias pelo registro do fato. Este recorte
observa marcos existentes de simulações e atendimentos,sem apagar ou alterar fatos.
Entrada e resultado são fatos distintos;registro terminal antigo pode não ter texto,
e indicador de idade não certifica cópias existentes ou elegibilidade para descarte.
Execuções ainda não resolvidas continuam explícitas. Somente dono dos registros calcula
os fatos por contrato próprio e nenhum conteúdo cruza a fronteira. US12 permanece fechada;
empresa closing não recebe esta nova via normal. Retenção executável/recibos mínimos/holds,
backup/fornecedores,outras categorias e retenções específicas fiscais continuam separados.


## Refinamento US14 — retenção operacional das simulações

BASE147/DATA_POLICY§§4–5 aprova30dias e exceções com motivo/responsável/revisão. O desenho
preserva o registro mínimo da simulação para impedir repetição,suprimindo conteúdo e seu
hash;não apaga a identidade global nem declara anonimização. Entrada e resultado são
fatos distintos como observado emUS13. Em aberto permanece pendente,sem expurgo por timeout.
Impedimentos administrativos são individuais e próprios,não inferidos do modo de exportação;
revisão não é validade automática. Consulta operacional cessa resultado vencido,sem usar
retenção excepcional como nova permissão de divulgar. As exclusões atuais de exportação
já abrangem simulações/snapshots. Este recorte elimina conteúdo consultável na base
operacional;backups,contas externas e outras categorias permanecem em contratos separados.


## Refinamento US15 — retenção operacional do atendimento automático

Aplica BASE147/DATA_POLICY aos textos/snapshots deIA por30dias,com a experiênciaUS14,
sem assumir que seu modelo de simulação resolve os efeitos do atendimento. Reconstituir
recibo mínimo não fabrica contexto/resposta ou reconcilia incerteza. Cópias internas de
propostas/políticas são distintas dos originais de negócio e configurações vigentes.
Pendência de reserva aberta não apaga sua comprovação nem torna efeito incerto por si só.
Provas do estado técnico pertencem aos donos;semconsulta a fornecedor ou prazo jurídico
inventado. Sem decisão operacional nova a pedir dentro deste recorte. Usar mesmo contexto
017/main,um agente,SpecKit e publicação por marco;spec precede plano/tasks/analyze/código.


## Refinamento de escopo — US18,observação de conversas

US1–17 permanecem concluídas/convergidas. US18 aplica os180dias jáaprovados naBASE147,
sem nova escolha jurídica. A idade de atividade e os sinais de vínculo são agregados
independentes,não uma declaração de prazo final vencido. Ainda não há marco operacional
comprovado de conclusão de reserva na base;estadia prevista ou statuscancelled não o
substituem. O dono declara a insuficiência explicitamente até existir contrato adequado.
Consultas,cache e atualização técnica não são atividade de negócio. Fatos de recebimento
podem preceder a criação persistida da conversa;isso não é descartado por conveniência.
A observação não limpa contatos,notas,anexos,arquivos ou originais de outros donos.


## Refinamento de escopo — US19,auditoria de suporte

PolíticaBASE147/DATA_POLICY§4 jáaprova12meses de calendário desde o fato. Aplicação
limitada aos produtores de suporte que separam concessão operacional de auditoria.
Auditoria operacional de reservas/outbox e operador global são categorias diferentes.
Não expurgar consentimentos para forçar eliminação;holds e recibos mínimos têm protocolo
próprio,sem garantir retenção universal ou certificação de restauração externa. Decisões
técnicas e classificação exata pertencem ao plano antes da implementação.


## Refinamento de escopo — US20,auditoria de impedimentos liberados

BASE147aprova12mesesdesde fato deauditoria. A extensão inclui sóosdois produtores
administrativos introduzidos porUS19;parenthold éevidência durável,sem prazo deexpurgo
novo. Prova deparentliberado é distinta da canonicalidade para aceitar proteção antes
release. Não exige fonte originalpresente nem implica finalizar cadeia recursiva.


## Refinamento de escopo — US21, auditoria de limpeza de exportações

A política BASE147 mantém12meses desde o fato de auditoria e7dias para cópias ZIP.
Este recorte não muda esses prazos: elimina somente auditoria após confirmação operacional
PURGED. Fluxo de limpeza mantém transação prepare → I/O → transação finish; incerteza
entre fases conserva PURGING. Não confundir esse comprovante com prova de backups ou
fornecedor. A extensão acrescenta dois pares à seleção US19–20, sem liberar outras classes.


## Refinamento de escopo — US22, proteção efetiva da leitura original

US21 confirmou apenas limpeza/selagem ZIP: a leitura original podia preceder a proteção.
Este recorte coloca a leitura sob a mesma exclusão e torna seu término observável mesmo
após cancelamento. A proteção não substitui revalidação futura de descritores/autoridade
ou leases duráveis; o retentor de Files continua sem autorização de execução. O timeout
solicita cancelamento, mas não permite declarar I/O concluído enquanto ele ainda ocorre.


Estado US22: comportamento implementado;aceites e limites estão em verification.md.
A proteção continua restrita à cópia individual,sem declarar concluído IMP-017.


## Refinamento de escopo — US23, proteção durável de originais por cópia

BASE147 não muda. A retenção conservadora da referência até limpeza confirmada é uma
barreira técnica, sem prazo de descarte novo. Este recorte cobre novas admissões feitas
pelo fluxo atualizado. Outras versões em execução/consumidores exigem protocolo próprio
antes de qualquer autorização futura de descarte. Não executa purge de File.


Estado US23: proteção durável implementada para novas admissões do fluxo atualizado;
aceites/limites em verification.md. Nenhum original descartado ou cobertura universal presumida.


## Refinamento de escopo — US24, término real das leituras comuns

Somente reconhecer conclusão física de leituras comuns. Os protocolos de admissão,
negação de novas leituras e coordenação entre consumidores continuam separados. Sem
alterar gravação/remoção ou prazos BASE147,sem autorização de Filepurge.


Estado US24: leitura comum implementada conforme cancelamento/término especificados;
aceites emverification.md. Demais barreiras eIMP-017 seguem parciais.


## Refinamento de escopo — US25, barreira física por origem

Revogação local não é autorização de descarte nem prova de limpeza física. Este recorte
não remove o payload ao revogar,não monta esse comando para usuários e não altera estado
SQL de File. Registro lógico tardio,conteúdo jácarregado/subprocessos,reconciler is_tracked
não atômico,temporários legados e versões antigas continuam exigindo protocolos próprios.


Estado US25: coordenação/revogação local implementadas conforme escopo,comaceites em
verification.md. Revogação preserva payload e não é ação pública ouautorizaçãoFilepurge.


## Refinamento de escopo — US26, coordenação e observação condicional de órfãos

Somente objetos físicos antigos sem cadastro,conforme reconciliação jáexistente. Não é
política de apagar File cadastrado. Uma observação inválida deve conservar o objeto;
coordenação perdida não pode ser tratada como autorização permanente. Não cobre escritores
arbitrários fora dos casos participantes,restore privilegiado ou versões antigas.


Estado US26: protocolo de cadastro/coleta condicional implementado;aceites em
verification.md. Novasoperações dos3writers usamPGcoordRC eversãoFS;observação precede
is_tracked eunlink sóocorre sobEX seversão/dev/inode/mtime/idade continuamválidos.
Protegeinclusive retrymesmoinode apósperda deconexão docoletor. SemFilepurge/DDL/política
nova;registroarbitrário/restore/versõesantigas/copiasemRAM continuamfora.


## Refinamento de escopo — US27, admissão atual de vínculos a arquivos

US1–26 fechadas;BASE147 preservada. O recorte protege somente admissão de novos vínculos
ou troca de ponteiro dos quatro consumidores atuais. Não nega alterações independentes
em histórico nem remove referências. A proteção não torna lícito marcar/apagar File já
referenciado:um futuro retentor ainda precisa verificar referências e demais barreiras.
Não certifica SQL privilegiado com proteções desabilitadas,restauração,versões antigas,
conteúdo jácopiado,conservação fiscal específica ou conclusão017/018G1.


EstadoUS27:admissãoatualimplementada0042 nosquatrovínculos;aceites emverification.md.
Dadoshistóricos e0017/0037/0041preservados;admissãonãoautorizaFilepurgeoumudançade
estadoFilejáreferenciado. SemnovoacessoHTTP/claim/TTL/política.


## Refinamento de escopo — US28, proteção das referências existentes

Complementa US23/US27: a admissão de novos vínculos permanece, e uma mudança posterior
no File passa a respeitar as referências existentes. Não remove vínculos nem determina
sua elegibilidade. Dados legados anteriores são preservados, inclusive vínculos já
incoerentes; isso não autoriza novas incoerências. Nenhum File é revogado ou descartado,
nem se presume proteção de bytes copiados, versões antigas ou SQL privilegiado desabilitado.


EstadoUS28:guardFileUPDATE implementado em0043,com2índices e quatro referências atuais;
aceites emverification.md. Referência histórica anterior preservada,nenhumFile removido
ourevogado. Guarda0041/0042/imutabilidade0017 continuam,semFilepurge/017concluído.


## Refinamento de escopo — US29, download privado após I/O

Somente Files.get_content/rota privada de conteúdo. O contexto relê empresa,estado e
verificação do usuário,vínculo/permissão e File. A autenticação JWT existente continua
na entrada;este recorte não compara novamente auth_version/expiração do token depois
do I/O,pois o caso recebe apenas UUID do ator. Também não controla o último byte já
em transmissão,cópias do cliente ou outros leitores. Upload/metadados/retentores mantêm
seus contratos;nenhum comando de revogação ou descarte é montado.


EstadoUS29:download privado revalidadoapósget/hash,descritor8fatosestável eRCantesJWT
na rota deconteúdo;aceites emverification.md. Demaisleitores/claimsJWT/transmissão e
cópiasjáfeitas mantêm os limites explícitos,semFilepurge/políticanova.


## Refinamento de escopo — US30, auditoria de catálogo

Somente os doze pares explícitos,sem incluir preço,política,alocação,solicitação,reserva
ou auditoria global. O prazo BASE147 já se conta do registro do fato;esses eventos não
são recibos de operação em trânsito e nenhum consumidor produtivo depende de sua retenção
após o prazo. A canonicalidade reconhece formato e vínculos históricos disponíveis,não
reconstrói nem certifica todo o histórico a partir do cadastro atual. Dados desconhecidos
permanecem preservados. Nenhum cadastro ou arquivo é apagado por este recorte.


## Refinamento de escopo — US31, auditoria de preços e políticas

Apenas catalog_rate_rule/catalog_policy × created/updated/archived. O catálogo e os
snapshots de reserva são as fontes de negócio; seus consumidores não dependem desses
AuditEvents como recibo em trânsito. O prazo geral de auditoriaBASE147 já está aprovado.
Canonicalidade reconhece formatos e vínculos disponíveis, sem certificar uma reconstrução
histórica completa. Fatos desconhecidos permanecem. A pendência de conservação específica
não autoriza apagar cadastros, valores, textos ou documentos de reservas.


## Refinamento de escopo — US32, conteúdo de conversas estritamente elegíveis

Não é purge da conversa inteira: sua identidade é reutilizada no recebimento e a
sequência não pode voltar. O recorte elimina efetivamente o conteúdo local de um
subconjunto de conversas fechadas, incluindo a cópia em integration_events. Recibos
opacos de mensagens/inbox/chaves retiradas impedem recriação sem conservar texto/hash
do conteúdo por conveniência. Contatos compartilhados e arquivos permanecem pendentes
em recortes próprios. Cópias ZIP já produzidas seguem seu prazo aprovado de7 dias.

A políticaBASE147 autoriza180 dias e impedimentos; a falta de marco real de conclusão
não bloqueia o subconjunto que comprovadamente não tem contexto de reserva. Sem nova
premissa jurídica, fornecedor real ou descarte de registros fiscais/documentos de reserva.


PrecisãoUS32/FR277: contexto indireto inclui solicitação/reserva associada ao contato
canônico da conversa, ainda que conversation_id esteja vazio. Ausência desse campo não
comprova ausência de contexto; estados fechados/cancelados não provam conclusão real.


## Refinamento de escopo — US33, anexos recebidos e originais recuperáveis

BASE209 especifica entrega vertical sobre os180diasBASE147: receber mídia, concluir
armazenamento, retirar fontes/cópias e limpar original local exato com recuperação.
Somente origens recebidas, prontas, comprovadas e exclusivas. Notas não recebem anexos
no produto atual e uploads pertencem ao envio de saída, fora deste subconjunto. Preservar
reserva inclusive por contato, conteúdos capturados, efeitos incertos e compartilhamento.
O encerramento lógico não certifica a limpeza física; intenção confirmada continua até
conclusão, sem reexposição em downloads/exportações ou restauração de identidades.
Sem nova decisão essencial de política dentro desse subconjunto; detalhes de protocolos,
tabelas, participantes e provas serão definidos no plano antes de código.


## Refinamento de escopo — US34, auditoria administrativa de canais

Inclui apenas channel × created/connection_configured/disconnected comprovados pelos
produtores administrativos existentes. Prazo BASE147/DATA_POLICY: 12 meses de calendário
UTC a partir do fato. Não inclui diagnóstico de conexão, webhook, recebimento, status de
mensagem, credenciais ou conteúdo de conversa. Estado atual ativo e reconfigurações não
impedem por si só retirada da auditoria histórica. Falta de prova preserva como unknown;
holds/recibos mínimos e identidade global seguem o executor existente. Não modifica dados
de negócio, autoridade, política, fornecedor, backup ou condições de aceite017/018G1.
US1–33 fechadas; convergênciaUS33 fcf3b44 e gate235 confirmados antes desta especificação.
Nenhum códigoUS34 presumido; plano/tarefas/análise precederão a implementação.


## Refinamento de escopo — US35, textos humanos enviados e comprovados

Aplica os 180 dias aprovados ao fluxo real inbound→assunção direta→resposta humana de
texto→entrega/leitura comprovada→fechamento, sem handoff/notificação persistidos. Conserva
reservas, capturas, saídas incertas, mídia de saída e demais exclusões US32/33. O conjunto
é retirado por conversa, não por TTL genérico de despacho ou uso do cache agregado.
Callbacks atuais contêm sete campos técnicos de IDs/status/código, sem telefone ou corpo;
seu hash é desses campos, não da mensagem enviada. Cópias canônicas estritamente técnicas
podem permanecer sob desenho próprio de dedupe; cópia desconhecida/pessoal impede retirada.
Não altera a retenção da auditoria ou promete apagar memória, provedor, transmissão e backup.
US1–34 fechadas após convergência US34 d00dbc1 confirmada, gate173 preservado.748 obrigações;
plano/tarefas/análise precederão código US35. Nenhuma decisão essencial nova presumida.


## Refinamento de escopo — US36, retirada cadastral de contatos estritamente elegíveis

Aplica os180dias BASE147 ao cadastro com1identidade/1conversa fechada, conteúdo retirado e
sem contexto excluído. Data de expurgo/auditoria não soma outro prazo. O primeiro conjunto
fica fora de recibos de Dispatch/File, reservas/capturas/handoffs/notificações e fontes sem
prova; não muda ACK de saídaUS35 que ainda usa identidade de contato viva. Somente mínimos
técnicos opacos permanecem para dedupe/evidência; não conservar IDs deriváveis de telefone
ou mapa antigo. Fatos de auditoria e12meses são preservados, com mudança restrita de referência
de sujeito. Fonte desconhecida impede a operação, sem alegar varredura de texto arbitrário.
Cadastros vivos mantêm reuso; novo evento após remoção pode iniciar contexto novo. Cópias
ZIP/provedor/backups continuam nos contratos próprios, sem declarar anonimização integral.
US1–35 fechadas após convergência df4cbe2 confirmada; gate195 preservado.772 obrigações.
Spec, plano, tarefas e análise precederam o core6b2400f e o gate388b498 publicados.
Retirada implementada e verificada no subconjunto US36; convergência1940ce0 confirmada.
Nenhuma decisão essencial nova presumida; os limites do restante do IMP017 permanecem.


## Refinamento de escopo — US37, auditorias operacionais de conversas

Nove pares: conversation × started/assumed/released/closed/reopened;
conversation_content_retention × content_removed/content_hold_created/content_hold_released;
conversation_policy × updated. Complementam as 33 origens já reconhecidas, sem retirar
fontes de negócio. Para fatos sistêmicos, a testemunha existente inclui o recebimento técnico
já retirado; controle humano usa o evento correspondente. Política cobre a versão atual
comprovável, não inventa história para versões anteriores. Auditoria opaca sem testemunha
suficiente e demais formas incertas permanecem fora da retirada. Holds de auditoria e pai
respeitados sem reiniciar o prazo. Não modifica os 180 dias, os cadastros ou a prova da US36.
US1–36 fechadas após convergência1940ce0 confirmada; gate293 preservado.796 obrigações.
Spec/plano/tarefas/análise precederam core1d1ec52 e gate4c41b05 confirmados.192provas
distintas/zero skips; documentaçãoBASE218 atualizada. Convergência pendente; sem nova
decisão essencial de política.


## Refinamento de escopo — US38, cadastro após original recebido já limpo

US1–37 fechadas após convergência4803095 e gateUS37 de192provas confirmados. Ampliar o
fluxo cadastral para originais recebidos com limpeza final comprovada, conservando recibos
opacos e fatos de auditoria. Pendência/incerteza conserva todos os cadastros; não adicionar
prazo desde o expurgo, novas operações físicas ou mudança dos contratos de despacho.
820obrigações. Spec→plan→tasks→análise precederam core3918af2/gatee58af0c confirmados.
Gate165distintos/zero skips; documentaçãoBASE220 atualizada, convergênciaUS38 pendente.


## Refinamento de escopo — US39, auditoria de limpeza confirmada de original

US1–38 fechadas após convergênciac335701 e gateUS38 de165distintos. Novaorigem cumpre
12meses desdeofato comsujeitovivo ouevidênciaopaca completa, conservando história legítima
de impedimentos/recibos anteriores à retirada cadastral. Formasincertas preservadas,
semnovaIO/fiscal/fornecedor.842obrigações; spec/plano/tarefas/análise precederam
core64b9153/gate05e2eea confirmados.113distintosPASS/zero skips; docsBASE222 atualizadas;
convergência pendente. Nenhuma decisão essencial adicional presumida.


## Refinamento de escopo — US40, conhecimento carregado retirado

US1–39 fechadas apósconvergência0814b6b/gateUS39 de113distintos. Entrega vertical de
conteúdo/original local de documento retirado com uma versão pronta e arquivo exclusivo,
30dias desde marco durável. Conhecimento manual e anexos conservam contratos. Limpeza
vetorial/capturas/holds/leases/fontes desconhecidas preservam; estado lógico e físico
distintos.872obrigações, spec/plano/tarefas/análise antescódigo. Semdecisão essencial nova.


US40 executada no core3aa7008 e gate59107c8, ambos confirmados emmain. 222 distintos PASS,
zero skips; migration0054, parser/Chroma/PG/HTTP/localFS reais, embeddings sintéticos.
DocumentaçãoBASE224 alinhada; convergência específica pendente. Não equivale à conclusão
integral do IMP-017, validação externa, reserva/fiscal, fornecedor, backup ou IMP-018/G1.


## Refinamento de escopo — US41, revisões prontas do mesmo original

US1–40 fechadas após convergência bba9c70 e gateUS40 de222distintos. Próximo fluxo útil
é a revisão de metadados que conserva um original exclusivo do documento. Reutilizar os
30dias, sem novo prazo ou autoridade, aceitando história publicada/substituída comprovada
e preservando múltiplos originais, compartilhamento externo e conjunto incompleto.
896obrigações; spec/plano/tarefas/análise antescódigo. Nenhuma decisão essencial nova.


## Refinamento de escopo — US42, originais exclusivos de novos carregamentos

US1–41 fechadas após convergênciae953e3e e gateUS41 de89distintos. Produtor existente de
nova versão por carregamento cria outro original, com metadados subsequentes sobre o
último arquivo. Ampliar o recorte30dias para todo o conjunto comprovado, sem perda de
história ou confirmação física indevida de irmãos ainda pendentes.920obrigações;
SpecKitplano/tarefas/análise antescódigo. Nenhuma decisão essencial ou política nova.


## Refinamento de escopo — US43, encaminhamento manual terminal e notificação lida

US1–42 fechadas após convergência c041a70 e gateUS42 de110distintos. O produtor manual
já grava encaminhamento, evento, auditoria e notificação; o fechamento resolve o filho.
O próximo recorte é retirar esse conteúdo quando toda a origem e leitura anterior ao
fechamento forem comprovadas, sem alterar os180dias ou criar autoridade. Cadastro com
handoff, IA, reservas, efeitos e fontes desconhecidas permanecem protegidos.944obrigações;
SpecKit plano/tarefas/análise antes de código. Sem decisão essencial nova ou entregaUS43.


## Refinamento de escopo — US44, cadastro após encaminhamento manual já limpo

US1–43 fechadas após convergência1fba59a e gateUS43 de85distintos. Os testemunhos e
comprovantes manuais terminais precisam permanecer verificáveis sem reter os três
cadastros. A política180dias e a âncora cadastral jáestão aprovadas; o próximo recorte
é compatibilizar as provas mínimas e leitores, sem ampliar autoridade ou criar uma
nova espera.968obrigações; spec/plan/tasks/análise concluídos antes do corefe669da.
Gate93 aprovado; convergênciaef5899d e fechoT422 concluídos, sem conclusão do IMP017.


## Refinamento de escopo — US45, auditoria após encaminhamento e cadastro retirados

US1–44 fechadas após convergênciaef5899d e fechamento50b2709; gate93 aprovado. A
auditoria manual precisa ser preservada até a prova cadastral e só depois pode seguir
os12meses existentes. Testemunhos opacos permitem retirar esse fato e comprovar assunção/
fechamento sem dependência das demais auditorias.992obrigações; specBASE233, próxima
etapa de especificação do próximo recorte. Spec/plan/tasks/análise precederam core2d8a889;
correçãoFR3865fa9189 e gate88/convergência150b939 aprovados, US45 fechada/IMP017parcial.


## Refinamento de escopo — US46, leitura posterior ao fechamento manual

US1–45 fechadas após2fc6157/reconvergência150b939/gate88. O fluxo atual jápermite
lernotificação apósclose, semnovoEvent/mensagem ouRoot.updatedAt; o prazo de negócio
continua180dias. A prova conservadora podeabranger a leitura conhecida atéavaliação,
semnovo prazo, fonte extra oudados persistidos.1016obrigações/BASE235; próximo plano/
especificação do próximo recorte. Spec/plan/tasks/análise precederam core5d6264a;
gate41/convergênciad5084a5 e fechoT439 aprovados, sem conclusão integral do IMP017.

## Refinamento de escopo — US47, atendimento devolvido à IA e encerrado

US1–46 fechadas apósconvergênciad5084a5/fechoT439/gate41. O produtor existente exige
assunção antes da devolução e resolve o encaminhamento na devolução. Especificada a
terceira sequência exata, com autoria própria de cada fato, conteúdo/cadastro/auditoria
nos prazos existentes e fontes incertas protegidas.1040obrigações/BASE237; próximo
plano/tarefas/análise, nenhuma implementaçãoUS47 presumida ou política nova.


US47 implementada no core `060d8a0`, com gate `bf563e0` publicado e confirmado.
Foram aprovadas58provas distintas,48PG/HTTP e10de arquitetura, sem skips. O fluxo
comprova resolução na devolução, encerramento por outro autor legítimo, retirada
cadastral com quatro testemunhos e auditorias nos seus prazos próprios. Documentação
BASE238 atualizada; convergência5267dd6 e fechamentoT447 concluídos. IMP017 parcial.


US47 fechada apósconvergência5267dd6 confirmada. Próximo fluxo elegível pesquisado:
assunção por outro membro autorizado, preservando o destinatário original da única
notificação, com fechamento humano ou devolução e fechamento. Ainda depende de sua
própria spec/plan/tasks/análise antescódigo0062. Nenhum novo prazo ou decisão essencial.


## Refinamento de escopo — US48, assunção por outro membro autorizado

US1–47 fechadas após2fa445d/convergência5267dd6/gate58. control.assume permite outro
membro autorizado quando a conversa espera atendimento, mantendo o destinatário
original do encaminhamento e notificação. Especificados os dois históricos assumidos,
com mesmos prazos, provas mínimas e proteções.1058obrigações/BASE239; próximo plano/
tarefas/análise antes0062. Nenhuma nova decisão essencial ou capacidade presumida.


US48 implementada no core `6607c89`, gate `328d1bf` publicado e confirmado:
43PG/HTTP distintos aprovados, sem skips. Dois históricos reais com outro membro
assumindo preservam o destinatário da notificação, prazos, comprovantes e testemunhos.
O papel posterior do autor não invalida o fato histórico. Documentação BASE240
atualizada; convergência1720f9e/fechoT455 concluídos, IMP017 parcial e pendências externas mantidas.


US48 fechada apósconvergência1720f9e confirmada. Próximo recorte pesquisado: handoff
manual sem alvo explícito, exatamente uma notificação real desde a criação, nos três
históricos já conhecidos. Múltiplas notificações permanecem protegidas; auditoria viva
prova seu fato sem depender de notificações mutáveis. Própria spec/plan/tasks/análise
antes0063, sem nova política ou decisão essencial.


## Refinamento de escopo — US49, encaminhamento sem alvo com uma notificação

US1–48 fechadas após551f50f/coerência29ff5b0/convergência1720f9e/gate43. Produtor
manual sem alvo já notifica a equipe elegível, podendo gerar uma única notificação.
Entradas posteriores podem gerar outras e mantêm o conjunto protegido. Auditoria
viva prova o próprio fato, preservando impedimentos sem depender de notificações
mutáveis.1076obrigações/BASE241; próximo plano/tarefas/análise antes0063, sem nova política.


US49 implementada no core `5e7c1ca`, gate `889c7c0` publicado e confirmado:
58PG/HTTP distintos com resultado final aprovado, sem skips. Três históricos reais,
leitura antecipada/tardia e assunção por outra pessoa preservam o destinatário efetivo,
prazos e mínimos. Um impedimento de auditoria anterior à retirada continua válido
após nova notificação; conteúdo e cadastro permanecem protegidos nesse caso.
Documentação BASE242 atualizada; convergência8ac49de/fechoT463 concluídos, IMP017 parcial.


US49 fechada apósconvergência8ac49de confirmada. Próximo recorte elegível pesquisado:
mesmos três históricos manuais/únicaNoriginal, ainda unread, depois180dias de negócio,
sem forjar leitura ou criar TTL. Exceção à proteção unread anterior precisa de própria
spec/plan/tasks/análise antes0064. Mesmo180diasBASE147, semnova decisão essencial.


## Refinamento de escopo — US50, aviso original não lido após180dias

US1–49 fechadas após3d5dd93/convergência8ac49de/gate58. Notification.create produz
unread/readAtNULL/updated=created; close/release resolveH sem consultarN. Política
BASE147 jácobre180dias das cópias da conversa. Especificada exceção estrita para
mesmos3históricos/1Nin_apporiginal/terminal, semforjarread ouTTL.1094obrigações/BASE243;
próximo plano/tarefas/análise antes0064, sem nova política ou capacidade presumida.


US50 implementada no core `6f1b539`, gate `edf154b` publicado e confirmado:
62PG/HTTP distintos aprovados, sem skips. Seis variantes retiram a notificação original
ainda não lida sem atualização de leitura, novos campos ou alteração do relógio de
negócio; os comprovantes continuam válidos para cadastro e auditoria. A primeira
leitura concorrente observa a retirada confirmada e recebe aviso ausente, com
verificação atual de autoridade. BASE244 atualizada; convergência29e0811/fechoT471 concluídos.


US50 fechada apósconvergência29e0811 confirmada. Próximo recorte elegível pesquisado:
grupo de2..100notificações internas originais de um mesmo encaminhamento manual sem
alvo, nos três históricos terminais conhecidos. Estados READ/UNREAD íntegros e mistura,
mesmos180dias, prova de conjunto inteiro antes de qualquer chave/remoção. Nenhuma0065
antes de própria spec/plan/tasks/análise; não inclui avisos posteriores ou política nova.


## Refinamento de escopo — US51, grupo original de avisos à equipe

US1–50 fechadas após614889f/resumo5e7fadb/convergência29e0811/gate62. Encaminhamento manual
sem alvo já produz um aviso por membro elegível. Próximo recorte cobre o conjunto original
inteiro, sem avisos posteriores, nos três históricos terminais e estados já conhecidos.
464FR/382AC/272SC=1118obrigações/BASE245;24novas/checklist16PASS. Próximo plano/tarefas/
análise antes0065, nenhum aceiteUS51 ou política nova presumidos.


US51 implementada no core `5a515f8`, gate `da76bd1` publicado e confirmado:
59testesdistintosfinalPASS/zeroskips,49PG/HTTP e10arquitetura. Três históricos com grupos
originais mistos retiram todas as cópias, mantendo comprovantes por aviso e fatos únicos
para cadastro/auditoria. Prova completa precede qualquer identidade aposentada, inclusive
emSQLdireto;100avisosretira/101protegewhole. BASE246atualizada;convergênciad3a146d/fechoUS51concluídos.


US51fechada apósconvergênciad3a146dconfirmada. Próximo recorte elegível pesquisado:
avisos tardios no mesmo manualbroadcast, com origem em mensagem recebida canônica
processada no instante da criação do aviso, antes da resoluçãoH, semnovoTTL/campo.
Somente pesquisa, própria spec/plan/tasks/análise antes0066; nenhumavançodefasepresumido.


## Refinamento de escopo — US52, avisos posteriores vinculados a entrada comprovada

US1–51fechadas apóse6eab76/convergênciad3a146d/gate59. Produtor existente avisa novos
membros apósinboundduranteWAITING/HUMAN; dedup evita aviso repetido ao mesmo membro.
Especificada prova de origem e processamento dentroda janelaH, além do intervalo,
semexigirrecebimento=processamento.1136obrigações/BASE247;18novas/checklist16PASS.
Próximo plano/tarefas/análise antes0066; sem política nova ou aceiteUS52 presumidos.


US52implementada no core `b17660b`, gate `e0b7f9f` publicado/confirmado:
42PG/HTTPdistintosPASS/zeroskips. Origem de cada aviso posterior comprovada porentrada
recebida eprocessada, com relógios distintos ejanela atéresoluçãoH, inclusive recebido
antesdoH. Conjuntointegral→conteúdo/cadastro/auditoria, mesmosmínimos/contagens/prazos.
BASE248atualizada;convergência4347fb7/fechoUS52concluídos/IMP017parcial.


US52fechada apósconvergência4347fb7confirmada. Próximo recorte elegível pesquisado:
executorlocalcontínuo iniciado explicitamente que coordena conteúdo→cadastro→auditoria
jáelegíveis, com paginação, parada e recuperação existentes, semnovoTTL/autoridade/
purgafísica/deploy. PrópriaSpecKitantescódigoUS53, nenhumavanço de fase presumido.


## Refinamento de escopo — US53, coordenação contínua explícita de retenção

US1–52fechadas após3ad5e7c/convergência4347fb7/gate42. Pesquisa de fontes aprovada identifica
lacuna operacional: cadastro sóonce/status, enquantoconteúdo/auditjáloops. Coordenartrês
ciclos existentes, semampliarorigensretiráveis, favorecedescarteautomáticorecuperávelBASE147.
480FR/394AC/280SC=1154obrigações/BASE249;18novas/checklist16PASS. Próximo plano/tarefas/
análise antescódigoUS53; nenhumdeploy/fornecedor/aceiteintegral017ouG1presumidos.


US53implementada no core `e2e7f30`, gate `8d65ad4` publicado/confirmado:
40distintosPASS/zeroskips(9PG/21unitcontrole/10arquitetura). Três etapas atuais coordenadas
apósinício explícito, progressoindependente/parada/cancelamento/contagenspósconfirmação,
falha posterior preservaconfirmaçãoanterior epermiteretomadasemduploefeito. Nenhum
novo prazo oufonteelegível/autoridade/inícioautomático/deploy. BASE250atualizada;
convergênciaf8c8322/fechoUS53concluídos/IMP017parcial.


US53fechada apósconvergênciaf8c8322confirmada. Próximo recorte elegível pesquisado:
primeira retirada do histórico manual inteiro iniciadoS1/H2, com múltiplosH/assunções/
transferênciasHativo/reabertura manual emAI/fecho final, prova algorítmica da cadeia
contígua e cobertura de todoEpochantesqualquerkey, incluindo cadastro/auditoria dos
fatos únicos. Somente pesquisa/SpecKitantescódigo, semnova política ou fasepresumida.


## Refinamento de escopo — US54, histórico manual inteiro na primeira retirada

US1–53fechadas após007c435/convergênciaf8c8322/gate40. Produtores atuais eprovasexistentes
permitemumblocoalgorítmico de cadeia manual contígua emvezdenovavarianteporrevisão.
PrimeirocorteH/aberturaHmanualinicial/até100controles-100avisos/allHresolved/transferHativo/
reopenNOVOmodoAI/coverageEpochinteira, comcadastro-auditfimafim e45ºfato de transferência.
492FR/404AC/286SC=1182obrigações/BASE251;28novas/checklist16PASS. Próximo plano/tarefas/
análise antescódigo, nenhumaceiteUS54/policy ouphaseadvancepresumidos.


US54 implementada no core `031b782`, gate `1dbb47d` publicado e confirmado:
88 testes distintos PASS, zero skips (65 críticos + 23 complementares). O primeiro
corte do histórico manual inteiro cobre múltiplos encaminhamentos, transferências com
H ativa e reaberturas em IA, com cobertura do Epoch antes de retirar qualquer cópia,
CER com fatos únicos e 45º par de auditoria. Quatorze testes verificam entradas virtuais
tipadas de funções PG, separados das provas com produtores reais. DOWN preserva as
formas 0066 compatíveis e recusa as novas evidências antes do DDL. Mesmos prazos e
impedimentos, sem alteração de produtores ou novos dados pessoais. BASE252 documenta
o resultado; T504/convergência `2c015fa` e T505/fecho concluídos. IMP-017 continua parcial.


US54 fechada após convergência `2c015fa` publicada e confirmada. Gate de 88 testes e
checagens locais reutilizados para documentos/fecho; 505 tarefas concluídas.
Próximo recorte elegível pesquisado: operação explícita que coordena retirada lógica
de conhecimento e purga local recuperável dos originais já autorizados, reusando os
ciclos públicos, mesmos 30 dias e impedimentos. Contagens por etapa e cursores RAM
independentes, sem transação SQL atravessar I/O. Apenas pesquisa neste checkpoint;
própria spec/plan/tasks/análise antes do código, sem liberar produção ou nova política.


## Refinamento de escopo — US55, operação coordenada de conhecimento e originais

US1–54 fechadas após `4af952e`, convergência `2c015fa` e gate de88. Pesquisa de fontes
identificou ciclos públicos já elegíveis e lacuna operacional entre retirada lógica e
purga local confirmada. Próximo recorte coordena as duas etapas com início explícito,
progresso independente, resultado separado e recuperação. Mesmos30dias e impedimentos.
500FR/412AC/292SC=1204 obrigações/BASE253;22 novas. Plano, tarefas e análise antes do
código. D04, conservação específica, backups, frontend, IMP-018/G1 e IMP-017 parcial
mantidos; nenhuma decisão essencial pendente para este recorte local.


US55 implementada no core `2b488f2`, gate `5da645a` publicado e confirmado:
47 testes distintos com resultado final PASS/zero skips (24 controle,13 integrações,
10 arquitetura). Uma operação explícita agora coordena retirada lógica de conhecimento
e purga local dos originais já autorizados, com progresso e resultados independentes,
recuperação física e status sem acessar arquivos. Nenhuma mudança de prazo, origem,
Domain/port/recibo ou autoridade; CLIs individuais preservadas. BASE254 documenta o
resultado. Convergência `23fd76b` e fecho US55 concluídos; IMP-017 permanece parcial.


US55 fechada após convergência `23fd76b` publicada e confirmada. Gate47 e checagens
locais reutilizados para documentos/fecho; 513 tarefas concluídas. Próximo recorte
funcional elegível pesquisado: compor dois ou mais cortes completos de encaminhamento
manual na mesma conversa após reabertura em IA e novo encaminhamento, com cadastro e
auditoria quando todos os conteúdos/cortes estiverem completos. Preservar testemunha
com dono único, atividade própria e mesmos180dias/12meses, usando provas existentes.
Apenas pesquisa; própria spec/plan/tasks/análise antes de código. Não relaxar contratos
de destinatário/replay de despacho, efeitos de IA, conservação específica ou fase.


## Refinamento de escopo — US56, múltiplos cortes manuais completos

US1–55 fechadas após `6250cf2`, convergência `23fd76b` e gate47. Pesquisa de produtores
e testes reais confirmou reabertura em IA/nota/novo encaminhamento/fecho após retirada
inicial. Especificada composição de cortes completos com dono único de testemunha,
atividade própria e cadastro/auditoria integrais, mesmos180dias/12meses e impedimentos.
508FR/420AC/298SC=1226obrigações/BASE255;22novas/checklist16PASS. Plano/tarefas/análise
antescódigo; nenhum0068 ouaceiteUS56. D04, conservação específica, backups/FE/018G1 e
contratos de replay/destinatário de despacho permanecem, IMP-017 parcial.


## US56 — implementação e documentação BASE256

Core `3ee2d40` e gate `593fb28` publicados e confirmados. Dois/três cortes manuais
com nova Message ou nota por retirada são comprovados em0068; períodos e entidades
atuais preservados. Apenas Source/Terminal/Witness trocam corpo com mesmoOID, um helper
membership tipado, zero tabelaDDL/DML/novo campo ou mapa pessoal. Source só emite
fontes atuais, preserva prefixos concluídos e usa relógio histórico por K/I/epoch;
CER atribui cada controle2..N a um único epoch e mantém event_count original.
Auditoria conserva oldrecorded e aniversário próprio; hold vencido requer release.

39 testes executados distintos PASS/zero skips, dez de arquitetura US55 reutilizados,
Ruff/formato1105/mypy1036/deps131/devteste0068/checkzero/API3x200/5CLIreadonly/cold472e398.
DOWN recusa múltiplos cortes e permite singles0067 compatíveis antes de qualquer DDL.
[Contrato R103](contracts/manual-handoff-history-cuts.md) e [evidências](verification.md).
T520 registrou documentação; T521–522 concluíram convergência `b50150d` e fecho US56. IMP017 parcial; H/N-only sem nova
Message exige próximo recorte próprio. D04/conservação específica/backups/cópias
externas/frontend/018G1 preservados, sem produção certificada ou nova política.


US56 fechada após convergência `b50150d` publicada e confirmada.522tarefas concluídas,
gate39executadosPASS e10arquiteturaUS55reutilizados; sem repetir suítes para docs/fecho.
Próximo recorte elegível: H/N-only sem nova Message após corte H-bearing comprovado.
Precisará de própria spec/plan/tasks/análise antes de admitir epoch com zeroMessage e
fronteira por sequência+revisão, preservando180dias/12meses/provas/owner/anti-replay.
Não forçar nota, inventar política ou enfraquecer replay/destinatário de despacho,
conservação específica, efeitos de IA, backups/cópias externas, frontend ou018G1.


## Refinamento de escopo — US57, encaminhamentos sem novo conteúdo

US56 fechada após4b2d880/convergênciab50150d/gate39. Pesquisa read-only confirmou
novos encaminhamentos possíveis sem Message/nota e barreiras técnicas de domínio,
seleção e fronteiras; não há escolha essencial de política para aplicar os prazos já
aprovados. Spec57 adiciona8FR509–516/oitoAC/6SC299–304=22obrigações, total1248.
Plano/tarefas/análise próprios antes código; nenhuma0069/implementação/DB/teste neste
novo recorte. BASE257, D04/conservação específica/backups/FE/018G1/dispatchreplay
preservados; IMP017 parcial. Histórico US56>=1Message permanece no próprio escopo.


## US57 — implementação e documentação BASE258

Core `89d5c2d` e gate `d2a91af` publicados e confirmados.0069 admite cortes manuais
sem Message/nota após retirada anterior comprovada com conteúdo, seqigual/Ctrl↑,
com Source inteira e R5 terminal do próprioepoch. AusênciaM não autoriza recibo vazio.
Notas epositivo apószero mantêm seus limites; oldKeys/Inbox/R5 ficam imutáveis, CER
conserva owner único porEvent/epoch_countinclzero/semkeysinventadas e AuditownTTL.

4OIDsReadyCompleteSourceMember/backups68,duasUQsboundary+Ctrl eCHECKmessage>=0; quatro
runtimefiles/flagSnapshotpuraRAM defaultFalse/retryseqctrl/seleção-contagens. Nenhum
campo/tabela/helperSQL/portmethod/producer/CLI/HTTP novo. DOWNrecusazero/seqduplicada
antesDDL e permite múltiplos positivos68/legacy67compat usando provas exatas antigas.
57testes distintos executadosPASS0skip=19unit+28PGHTTP/mig+10arquitetura; Ruffformato1109/
mypy1039/deps131/devteste69/checkzero/API3x200/5CLIreadonly/cold472-398 PASS.
[Contrato R104](contracts/manual-handoff-zero-message-cuts.md) e [evidências](verification.md).
T530 documentou; convergência `3329844` e fecho US57 concluídos. D04/conservaçãoespecífica/backups/
cópiasexternas/FE/018G1/dispatchreplay/IAefeitos/IMP017parcial preservados.


US57 fechada após convergência `3329844` publicada e confirmada.532tarefas/1248obrigações,
gate57executadosPASS0skip/BASE258/head0069 preservados, sem repetir testespara texto.
Próximo recorte técnico elegível: conteúdo180dias de conversa fechada com turno
cancelled/context_changed, sem efeito gerado e entrada/resultado minimizados nos
dois marcos30dias. Retenção cadastral/receiptScope/replay de IA e destinatário de
despacho preservados, própria Spec Kit antes código. Não depende de escolher D04,
nem autoriza novo prazo, dadoPII, produção, backup/cópiaexterna oufase018G1.


## Refinamento de escopo — US58, conteúdo após cancelamento minimizado

US57fechada apósaf1fe6a/convergência3329844/gate57. Pesquisa read-only de produtor,
guardas e vínculos confirmou escopo técnico elegível sem escolha de provedor ou
política nova. Sóconteúdo180dias apósduasminimizações30dias/turnocancelled-context_changed
sem efeitos; cadastro/receiptScope/replay e demais estados protegidos.8FR517–524/
oitoAC/6SC305–310=22novasobrigações, total1270/BASE259. Próprio plano/tarefas/análise
antescódigo; nenhuma0070/implementação/DB/teste do novo recorte. D04/conservação
específica/backups/cópiasexternas/FE/018G1/dispatchTo preservados; IMP017parcial.


US58/T540 documentada em BASE260 após corebbed6eb e gate43 executadosPASS/zero skips.
Conteúdo180dias após cancelcontext_changed/2marcos30; coorte universal e proofsclock
explícito/canonicalMKIO/zeroefeitos. FKtriggerK/guardRCnovacaptura/finishRRpreservado;
receiptScope/cadastro/replay mantidos e CERprotegido. Dev/test0070/check0/API3x200/
5CLIreadonly/coldpilotworkerturn aprovados; D04/conservaçãoespecífica/backups/cópias
externas/FE/018G1/dispatchTo mantidos. T541convergência/T542fecho pendentes.


US58 fechada após convergência `258d98f` publicada/confirmada.542/542tarefas,
1270obrigações/gate43executadosPASSzero skips/BASE260/headdevteste0070. Sem repetir
suítespara texto. Próximo recorte: cadastro após coorte de turnos cancelcontext_changed
jáminimizada e conteúdo retirado, preservando mesmoT/id/prova/replay semScopecadastro.
Registros frios globais das composiçõesisoladas também exigem desenho e verificação
próprios. Própria spec→plan→tasks→analyze antes código; nãoédecisãoessencial de produto.
D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/dispatchTo permanecem.


US59/T550 documentada BASE262 após corec273ce2/gatec111846 confirmados.42testes
DISTINTOSexecutadosPASSzero skips;dev-test0071/check0/API3x200/cincoCLIreadonly/cold
474-400-3x570FKs/87tabelas e registrysemSettingsconstruction-network-main PASS.
MesmoT/id/Scope8semRootContact/3cadastrosretirados comcoorteinteira jáminimizada e
conteúdoretirado; releasedHoldreplayFR140semnovofato/fallbackDeniedreadonly, Source
DAGclocks/OOreanchor0050/CERP14preservados. T551convergência/T552fecho pendentes;
D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/dispatchTo mantidos.


US59fechada apósconvergência `f62ebb2` publicada/confirmada.552/552tarefas/1292obrigações,
gate42executadosPASSzero skips/BASE262/head0071 e registryfull570/87tablespreservados,
semrepetirgatepor texto. Próximo técnico: conteúdo de respostas automáticas entregues/lidas, sem pedido ou encaminhamento,
minimização30/conteúdo180 eprova de transporte própria, Root/CI/callbackTo preservados.
Própria spec→plan→tasks→analyze antescódigo; nenhuma ABI nova congelada. D04/conservação
específica/backups/cópiasexternas/FE/018G1/dispatchTo mantidos, IMP017parcial.


US60/T560: corefb97501/gate87be706 publicados/confirmados,41distintosPASS0skip,
BASE264. Trêsfamíliasmodel_reply/policy_reply/model_availabilityread-only comdelivered/
read, 2marcos30 e180lastbusiness/transporte; input+output/Dretirados/Isealed. MesmoT/
Scope/Root/Contact/CI/R/K/E/outputstatus preservados. FKoutput→K/guardNOWAIT efinishRR/
4OIDs3helpers/DAGownpending-completed/readerClock confirmados; CER/To mantidos.
Ruff1136/mypy1046/deps131/devtest72UPcheck0/API3x200/5CLIreadonly/cold474400570x3PASS.
Model/embeddings/gatewayFAKES; callbacksautomáticosNormalizedUpdateport, JWTHTTP/PG/
Chroma/worker reaislocais, nãoHTTPsigned/provedorreal nessespositivos.560/562tarefas/
1314obrigações; convergênciaT561/fechoT562 ainda pendentes, IMP017parcial e decisões
D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/ToapósCER preservadas.


US60 fechada apósconvergência `e935d46` publicada/remotoconfirmada.562/562tarefas/
1314obrigações/gate41executadosPASS0skip/BASE264/headdevtest0072; semrepetirtestepara
texto. Próximoelegível: agrupar respostasautomáticascanceladas antesPOST/rejeitadas
sincronamente/falha-cancel porcallbackcanônico, mesmas3famílias sempedido/H, incerteza
protegida. Produtoresreaisidentificados; própria spec→plan→tasks→analyze antescódigo,
semABI0073congelada. D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/ToapósCER
preservados. Auditorias12meses deTcancelopaq são outra frenteelegívelposterior, não
uma autorizaçãoimplícita deexpurgarprovas. IMP017permaneceparcial; continuarautorizado.


US61/T570: core98b2e0e/gate51e4268confirmados/BASE266/36distintosPASS0skip, devtest73.
3desfechosterminais nasfamíliasmodel-policy-availabilityreadonly semH/request,2marcos30/
180lastbusiness-transporte; retiram2M/D e selamI, preservamT-RootCI-Scope-RK-E/status.
SIDausentelegítimo/NãoEntrega/nullableR10semnovoPII, DKretiredSIDimmutable/8OIDs1helper/
3CK2nullables/provaNULLsafe-DAG/readerClockreal/callbackTo/CERprotegidos. Ruff1139/
mypy1048/deps131/devUPcheck0/API3x200/5CLIreadonly/cold474400570x3PASS. Model/embed/
gatewayFAKES;NormalizedUpdateportnãoHMACpositivosauto; PG-Chroma-worker-controle-JWT
reaislocais.570/572tarefas/1336obrigações; T571converge/T572fecho pendentes, IMP017
parcial/D04-fiscalfinanceiroreservas-backups-cópiasexternas-FE-018G1-ToapósCER mantidos.


US61fechada apósconvergência `6570248` publicada/remotoconfirmada.572/572tarefas/
1336obrigações/gate36PASS0skip/BASE266/devtest0073. Semrepetirtestesparadocs. Próximo
bloco próprio: auditoriasde minimização/criação-liberaçãoHoldTcancelopaqUS59/CERcomplete,
12mesesUTCdeCadaFato;3formascomprováveisjuntas, semalterarT/CER/H/I/O/K/E nemcronômetro.
CanonicalfatoédistintodeParentEnded/semCurrentRole/auditirmã oucontagensCERrecalculadas.
Próprias spec→plan→tasks→analyze antes0074/código. SemABI nova congelada; D04/fiscal/
financeiro/reservasespecíficas/backups/cópiasexternas/FE/018G1/ToapósCER mantidos. IMP017
parcial; continuidadeautorizada semnovaaprovação ouparadapormarco.


US62/T579: coref5a708c/gate3da426fconfirmados/BASE268,18DISTINTOSexecutadosPASS0skip+
10arquiteturaUS61reutilizados(0src/testarchdelta).3familiasAuditOwnminT/Hcreate-release
45→48/12UTCcalmoCadaFato/Canonical≠ParentEnded-CERclockfixo/siblingsindependência,
T-H-CER-I-O-K-Eidem/releasedHoldFR140semnovofato/Downconservador.3OIDs1helper0runtime-
port-schema-novaPII, RootHistoryFactsomente. Ruff1142/mypy1050/deps131/devtest74check0/
API3x200/5CLIreadonly/cold474400570x3PASS.579/581tasks/1358obrigações;T580conveT581fecho
pendentes. Model/embed/gatewayfakes/PGChroma-worker-controlesreaislocais/InboxRepository
nãoHTTPsigned, D04-fiscalfinanceiroreservas-backups-cópiasexternas-FE-018G1-ToapósCER
mantidos; IMP017parcial/semproduçãovalidada.


US62fechadaapósconvergência `a23f38f` publicada/remotoconfirmada.581/581tarefas/1358
obrigações/18executadosPASS0skip+10archUS61reusados/BASE268/devtest74. Nenhumtesterepetido
paradocs. Próximorecortepróprio: cadastroapósrespostasNoSIDcomcancelpréPOST/rejecttipado,
3famíliassemH-request/2marcos30/conteúdojáretirado180; CERPexistente/Scope8/recibosmesmos
semPIIextra, SIDNNcontinuaprotegidoparaTo. PesquisaidentificoubarreirastécnicasnoSENDOO,
ordemEpoch→OO→K→R/guardsGettersReplay; própria spec→plan→tasks→analyze antes0075/código,
semABI congelada. D04/fiscalfinanceiroreservasespecíficas/backups-cópiasexternas/FE/
018G1/ToapósCERcomSID mantidos, IMP017parcial/continuarautorizado.

## Aceite original — reservas durante a suspensão

Ao suspender o acesso à pousada, a mesma reserva confirmada, seus itens e suas alocações devem continuar persistidos com o estado anterior. O caminho administrativo auditado pertence à IMP-024.

## Descarte após a carência — conteúdo local de simulações

Critério da IMP-017: o descarte deixa de fornecer conteúdo e cobre as cópias relevantes. Para um recibo de encerramento vigente, a operação de ciclo de dados precisa retirar a entrada, a resposta e as fontes copiadas pelas simulações terminais. A varredura global existente respeita os 30 dias, mas não identifica o trabalho de cada encerramento nem permite verificar o prazo de sete dias da política.

1. Desde o fim exato da carência, processar apenas simulações terminais da própria empresa concluídas até a confirmação, com conteúdo por retirar. Exigir a empresa em encerramento, recibo vigente e o mesmo instante de corte. Preservar impedimentos ativos e o recibo técnico.
2. A consulta operacional distingue execuções elegíveis, protegidas ou fora do escopo seguro e quantas ainda têm conteúdo no limite dos sete dias ou depois. Sucesso e remoções contam após commit. Repetir e disputar a operação deve preservar o resultado.
3. A operação local deve atender recibos existentes e novos. A retirada de conteúdo desta classe mantém o encerramento em `awaiting_disposal` para as demais classes.

## Encerramento e cópia ZIP

O critério de cobertura de cópias relevantes inclui o arquivo ZIP mantido pela pousada. A cópia criada na carência pode durar sete dias desde sua disponibilização. O instante registrado para preparar ou publicar o arquivo precisa estar dentro da carência vigente. Se ela terminar durante a tentativa, o worker conserva a limpeza recuperável do arquivo privado e impede que a tentativa ganhe uma nova janela de sete dias. A prova do último ZIP permitido deve incluir a remoção física local e a preservação dos originais.

## Snapshots dos turnos de atendimento

O critério de descarte de conteúdo também abrange o atendimento real do backend. A retirada autorizada dos snapshots de resposta e de encaminhamento deve preservar registros de negócio, consumo e auditorias alheias à própria retirada. Um impedimento continua vigente quando a pousada entra em encerramento.

## Prazo do conteúdo de conversas depois da carência

A IMP-017 exige que o encerramento prevaleça sobre a retenção ordinária de 180 dias. Para uma conversa fechada que já satisfaz todas as demais condições de descarte, o fim dos 30 dias de carência autoriza retirar mensagens e notas, inclusive uma resposta entregue e conciliada no piloto. Antes do limite, durante uma desistência ou com escopo divergente, continua valendo o prazo ordinário. A retirada antecipada deve indicar o consentimento que a autorizou e manter os horários de atividade e retirada verdadeiros.

Reservas, impedimentos, capturas, trabalho pendente e dados de outras empresas conservam suas proteções. A retirada do corpo de uma resposta identificada preserva o cadastro e o vínculo usado na validação do destinatário. O mesmo executor deve processar o histórico anterior e novos encerramentos e permitir repetição sem novo efeito.

## Encaminhamento resolvido no piloto

O item 4 do roteiro G1 encaminha o hóspede para a equipe quando falta fonte confiável. Nesse atendimento, retirar somente os snapshots de IA deixa a pergunta e as cópias do encaminhamento em armazenamento operacional. A entrega se vincula ao aceite de descarte de conteúdo e cópias da IMP-017.

Após vencer a carência, o operador deve conseguir retirar o conteúdo de um atendimento já fechado pela equipe, com encaminhamento resolvido, aviso entregue, cópia de IA já retirada e sem reserva, exportação pendente ou impedimento. A prova deve partir do fluxo de atendimento usado pelo piloto, identificar quais cópias contêm a pergunta e verificar o resultado de uma repetição. Devem continuar válidos o registro técnico da entrega e a conferência do destinatário enquanto o cadastro estiver presente. Um atendimento ainda em curso ou sujeito a conservação continua protegido.

## Decisões de aceite para o piloto em 27/11/2026

- **Descarte do cadastro.** Depois da retirada do telefone, um aviso tardio com assinatura válida e SID correspondente ao recibo do envio encerrado na mesma conta e conexão deve receber confirmação e terminar sem alterar o histórico, reconstruir o contato ou repetir o envio. Um aviso inválido ou referente a outro envio fica fora dessa autorização.
- **Descarte das cópias de conhecimento.** Usar a [FAQ de regras da casa, v1](faq-regras-da-casa-v1.txt). Identificar a versão publicada e verificar no encerramento a indisponibilidade para leitura e IA e a retirada de original, texto e vetores.
- **Conservação.** Os registros e documentos fiscais, financeiros e de reservas devem permanecer íntegros após o encerramento. A definição dos prazos e marcos de conservação fica para decisão futura.

### Telefone no encaminhamento resolvido

O encaminhamento por falta de fonte do roteiro G1 já tem prova de retirada das mensagens. A mesma prova ainda encontra a identidade telefônica após o prazo e usa o número para conferir o aviso entregue. Para cumprir o aceite de descarte, o encerramento deve permitir retirar o telefone e os vínculos cadastrais desse atendimento resolvido, com os mesmos impedimentos e proteção de reservas. O aviso tardio deve seguir a regra já aprovada para o SID conhecido. A prova termina quando o cadastro deixa de fornecer o telefone e o replay autenticado não gera efeitos.

### Acionamento da FAQ no vencimento

A política D-06 determina descarte automático no vencimento e retomada após falha. A versão aprovada já pode ser retirada quando o operador executa o comando depois da carência. O operador deve poder identificar a FAQ da pousada antes desse prazo. O executor habitual deve reconhecer o encerramento vigente e iniciar a mesma retirada quando chegar a hora. A perda ou repetição de uma rodada deve preservar os impedimentos e permitir a conclusão pelas etapas existentes.
