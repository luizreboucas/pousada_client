# Feature Specification: IMP-012-B — Reindexação e troca de perfil

**Feature Branch**: `codex/imp012-reindex-plan`

**Created**: 2026-11-08

**Status**: Specified; planning reviewed, domain/port checkpoint authorized

**Input**: IMP-012-B handoff; RF-021–025; CA-001, CA-005–006, CA-018; DESIGN §11; schemas §9; BASE-098–124.

## User Scenarios & Testing

### User Story 1 — Trocar o perfil sem interromper o conhecimento publicado (Priority: P1)

Como responsável pela gestão de arquivos, quero reprocessar o conhecimento publicado com um perfil de embeddings existente e explicitamente escolhido, para que a busca passe a usar o novo espaço vetorial sem perder a versão que está disponível durante o processamento.

**Why this priority**: A publicação e a busca dependem do perfil persistido no índice ativo. Sem uma troca segura, atualizar o modelo de embeddings deixa o conteúdo preso ao perfil anterior ou cria uma janela sem resultados.

**Independent Test**: Com um índice ativo e ao menos duas versões publicadas, solicitar a troca para outro perfil habilitado. Confirmar que a busca continua usando o índice antigo enquanto o destino é preparado; após a prova de todas as versões correntes e a troca final, confirmar que a busca usa o novo índice e encontra as mesmas fontes atuais.

**Acceptance Scenarios**:

1. **Given** um índice ativo e um perfil de destino persistido e habilitado, **When** a gerente inicia a reindexação, **Then** o perfil e o índice ativos não mudam enquanto o destino é preparado e a operação fica visível.
2. **Given** uma substituição publicada durante a reindexação, **When** o sistema avalia a troca, **Then** inclui a nova versão corrente no destino antes de trocar o índice ativo.
3. **Given** uma retirada durante a reindexação, **When** o sistema avalia a troca, **Then** não exige a versão retirada como fonte corrente e impede que ela volte a ser usada.
4. **Given** todas as versões publicadas correntes verificadas no destino, **When** a operação faz o corte, **Then** busca passa a usar o destino em uma única mudança e não existe intervalo sem índice ativo.
5. **Given** falha, expiração de lease ou divergência de manifesto antes do corte, **When** a equipe consulta a operação, **Then** o índice anterior permanece ativo e o destino mostra um estado seguro de falha ou retentativa.
6. **Given** o código de perfil selecionado não coincide com a configuração completa provisionada pelo servidor e ainda não existe no registro global, **When** a gerente solicita a operação, **Then** a solicitação é rejeitada sem criar destino nem alterar configuração global.

### User Story 2 — Reindexar uma versão pronta antes de publicá-la (Priority: P2)

Como responsável pela gestão de arquivos, quero reindexar uma versão com origem integralmente materializada que ainda usa um perfil anterior, para que ela possa ser publicada no índice ativo sem trocar implicitamente o perfil nem criar uma nova versão de conteúdo.

**Why this priority**: Uma troca de perfil afeta primeiro as versões que já estão publicadas. Rascunhos prontos e fontes que falharam depois de materializar toda a origem precisam de um caminho claro para recuperação/publicação após a troca.

**Independent Test**: Após um corte para outro perfil, escolher um rascunho pronto no perfil antigo, solicitar sua reindexação e confirmar que a versão e seu conteúdo permanecem os mesmos. Depois da prova física no índice ativo, publicar pela operação normal e confirmar que a busca só passa a retorná-la após a publicação.

**Acceptance Scenarios**:

1. **Given** um rascunho pronto no perfil anterior e um índice ativo compatível, **When** a gerente solicita sua reindexação, **Then** o sistema gera uma prova para a mesma versão no índice ativo sem copiar embeddings antigos nem alterar seu conteúdo.
2. **Given** que já existe uma prova pronta para a versão no índice ativo, **When** a solicitação equivalente é repetida, **Then** o sistema retorna a operação existente e não cria vetores duplicados.
3. **Given** que a versão ainda não está pronta e não há prova integral de origem recuperável, **When** a reindexação é solicitada, **Then** nenhum trabalho de destino é criado e a operação informa que a origem precisa estar pronta ou corrigida.
4. **Given** uma edição de metadados depois do corte, **When** a gerente cria uma nova versão a partir da origem imutável mais recente, **Then** a origem continua sendo a versão-fonte original e o processamento novo usa o perfil persistido do índice ativo; uma fonte histórica com falha só é elegível quando seu conteúdo foi integralmente materializado e comprovado no índice ativo.
5. **Given** um upload ou cadastro de texto já aceito antes da mudança de configuração, **When** a mesma solicitação idempotente é repetida, **Then** o sistema recupera a versão e o trabalho originais antes de validar perfil novo e não grava outro arquivo nem cria outro consumo.
6. **Given** uma publicação antiga ficou efetivamente falha e a versão agora tem prova pronta no índice ativo, **When** a gerente pede retry válido, **Then** a mesma intenção lógica continua no índice atual, sem duplicar a publicação ou aceitar progresso do trabalho antigo.
7. **Given** um SOURCE antigo falhou depois de materializar toda a origem e o índice ativo é outro, **When** a gerente solicita recuperação, **Then** o sistema gera uma prova REINDEX para a mesma versão, mantém o SOURCE histórico como falho, torna a versão fisicamente pronta no índice ativo e não altera conteúdo, metadados ou publicação. Se o SOURCE já pertence ao índice ativo, a tentativa continua pelo retry explícito desse SOURCE, sem criar outro trabalho para o mesmo par.
8. **Given** um SOURCE queued nunca iniciado, **When** o corte o alcança, **Then** a operação não o apresenta como execução iniciada e deixa caminho explícito de retry no índice ativo; um trabalho com efeito físico em andamento impede o corte até o fencing ser seguro.

### User Story 3 — Acompanhar a retirada do índice anterior (Priority: P3)

Como responsável pela gestão de arquivos, quero acompanhar a retirada do índice substituído e recuperar uma limpeza interrompida, para que dados vetoriais antigos sejam removidos sem afetar as versões que agora estão ativas.

**Why this priority**: A troca lógica deve ser imediata quando comprovada; a remoção física pode continuar em segundo plano, mas precisa ter progresso e recuperação seguros.

**Independent Test**: Após uma troca concluída, interromper a limpeza do índice anterior, repetir sua entrega e executar retentativa. Confirmar por leitura externa que todos os vetores do índice anterior foram removidos, enquanto os vetores da mesma versão no novo índice permanecem intactos.

**Acceptance Scenarios**:

1. **Given** uma troca concluída, **When** a limpeza do índice anterior começa, **Then** ela aguarda trabalhos físicos que ainda poderiam gravar nesse índice e remove apenas IDs vinculados a ele.
2. **Given** uma falha de limpeza, **When** a equipe solicita retentativa válida, **Then** o progresso confirmado é preservado e a remoção continua com limites por lote.
3. **Given** uma escrita iniciada antes da retirada termina depois dela, **When** seu resultado chega, **Then** o sistema agenda limpeza compensatória somente para o índice antigo e não altera o índice ativo nem o estado lógico da publicação.
4. **Given** que a versão publicada permanece corrente no novo índice, **When** a limpeza observa vazio o escopo persistido do índice anterior, **Then** a busca continua retornando a versão e os vetores do novo índice permanecem presentes; um efeito remoto tardio gera outra compensação visível.

### Edge Cases

- O pacote A ainda não foi integrado ou convergido: B não inicia código nem muda contratos aprovados de A.
- O tenant não possui índice ativo: a troca B não inicia; o primeiro índice segue o fluxo de publicação já definido em A.
- A configuração escolhida para um novo upload ou texto diverge do perfil ativo: a nova entrada é rejeitada antes de gravar arquivo, versão, trabalho ou consumo; um replay idempotente anterior é resolvido primeiro. A edição somente de metadados usa sua regra própria e não consulta as settings atuais.
- O perfil alvo passa a retirado durante a operação: trabalhos já aceitos podem terminar, mas não são criadas novas reindexações; o corte só prossegue se toda a cobertura atual já estiver pronta. Se passar a desabilitado, novos inícios, liquidação e corte param; o destino BUILDING e seu progresso confirmado permanecem disponíveis para retry após reabilitação, sem limpeza automática.
- Uma publicação ou retirada muda o conjunto de versões correntes durante a cópia: a troca é adiada até a prova do conjunto corrente.
- Um processamento original ainda está em andamento no índice antigo: a troca só avança após cercar o trabalho com segurança; efeitos físicos ainda em curso adiam a troca. SOURCE histórico concluído ou falho continua com seu estado original. Origem integral permite recuperar a prova física quando o destino é outro; material parcial não é declarado pronto. Um callback externo que terminar tardiamente só pode compensar no índice físico antigo.
- Um rascunho pronto usa perfil antigo após o corte: a publicação continua recusada até uma reindexação explícita dessa versão para o índice ativo.
- A mesma versão já está pronta no índice novo por seu processamento original ou por reindexação: a repetição retorna a prova existente, sem duplicar o trabalho para esse índice.
- Um trabalho externo antigo termina depois da limpeza: a compensação aceita o índice já retirado somente após confirmar que ele não é ativo; ela nunca reabre esse índice nem remove dados do índice novo.
- A confirmação de uma operação se perde depois de seu efeito externo: a repetição reconhece o resultado confirmado e não cria outro efeito.

## Requirements

### Functional Requirements

- **FR-001**: A operação de troca MUST exigir o contexto de tenant e a permissão de gestão de arquivos já aplicados às mutações de conhecimento.
- **FR-002**: A equipe MUST escolher explicitamente um código de perfil. Se ele coincidir com o código da configuração completa do servidor, o sistema pode assegurar essa configuração global imutável se ainda não estiver persistida; qualquer outro código exige perfil completo já persistido e habilitado. A solicitação MUST NOT aceitar modelo, dimensão, provedor, credencial ou namespace do cliente, nem editar ou reativar um perfil existente.
- **FR-003**: O sistema MUST manter o índice atual disponível para busca e publicação enquanto prepara um destino distinto com uma nova geração e o perfil escolhido.
- **FR-004**: O sistema MUST reprocessar o conteúdo imutável com o perfil de destino e confirmar sua presença e correspondência exatas antes de considerar uma versão reindexada pronta.
- **FR-005**: A troca MUST exigir verificação completa de cada versão atualmente publicada no tenant e ambiente. Uma verificação de outra versão ou perfil não satisfaz esse requisito.
- **FR-006**: O sistema MUST reavaliar as versões publicadas correntes sob o bloqueio de escrita do tenant antes da troca. Se publicações ou retiradas alterarem a cobertura, MUST manter o índice anterior ativo e preparar a cobertura faltante antes de tentar novamente.
- **FR-007**: A mudança do índice ativo MUST ser atômica; o anterior permanece ativo até o destino estar pronto e todas as versões correntes estarem comprovadas.
- **FR-008**: Reindexar uma versão publicada MUST preservar seu único registro lógico de publicação, sua revisão, a data original da publicação e a fonte imutável; MUST NOT criar uma segunda publicação lógica.
- **FR-009**: A busca MUST validar tanto a publicação lógica da versão corrente quanto sua prova física pronta no índice ativo. Um sucesso de publicação associado ao índice antigo, sozinho, MUST NOT autorizar leitura no novo índice.
- **FR-010**: Uma versão pronta em perfil antigo MUST ter uma ação idempotente de reindexação explícita para o índice ativo antes de aceitar publicação; a solicitação de publicação não dispara reindexação implicitamente.
- **FR-011**: Edição de metadados após o corte MUST usar a origem server-owned da versão-fonte original e o perfil habilitado persistido no índice ativo; esta operação não consulta as settings atuais. Uma origem concluída pode ser usada normalmente; uma origem histórica com falha só é elegível quando o conteúdo foi integralmente materializado e a versão tem prova física pronta no índice ativo. Essa recuperação não altera o estado histórico da origem.
- **FR-012**: Processamento original, reindexação e publicação MUST permanecer identificáveis e consultáveis separadamente. Uma versão MUST ter no máximo um processamento original, e uma nova prova física MUST identificar a versão e o índice correspondentes.
- **FR-013**: O sistema MUST preservar a versão publicada anterior durante falha da reindexação e reconhecer o estado efetivo após repetição, confirmação perdida ou conclusão tardia.
- **FR-014**: Após o corte, o índice anterior MUST deixar de aceitar novo trabalho e ter limpeza durável limitada ao seu escopo físico. A limpeza MUST aguardar claims físicos, remover por lotes confirmados e nunca remover vetores da versão no novo índice.
- **FR-015**: Falha ou retentativa de limpeza MUST ser observável e segura; uma escrita tardia pode agendar compensação para o índice retirado apenas após confirmar que ele não é o ativo.
- **FR-016**: Para novo upload ou cadastro de texto, o perfil selecionado explicitamente pela configuração MUST corresponder ao perfil do índice ativo; se corresponder, o sistema MUST usar aquele índice exato, inclusive quando sua geração for maior que um. Se divergir, MUST rejeitar a nova entrada antes dos efeitos persistidos e orientar uma troca explícita; MUST NOT escolher o índice ativo, um índice em preparação ou um perfil alternativo silenciosamente. Um replay idempotente aceito antes da mudança de configuração MUST ser resolvido antes dessa checagem. A edição somente de metadados segue FR-011.
- **FR-017**: Se o perfil do índice ativo estiver retirado ou desabilitado, novo processamento MUST falhar de modo seguro sem selecionar fallback. Um perfil desabilitado durante a reindexação impede novos inícios, liquidação e corte; trabalhos já aceitos com perfil retirado podem terminar, mas não podem criar a cobertura de catch-up que exija novo processamento. O corte com perfil retirado só é permitido quando toda a cobertura necessária já estiver pronta.
- **FR-018**: O processamento externo e a limpeza MUST ter limites finitos e permitir que consultas e outras operações do tenant continuem enquanto o trabalho estiver em andamento.
- **FR-019**: Identificadores de usuário, tenant e operação MUST ser autorizados pelo servidor; dados e respostas da feature MUST NOT revelar tokens, texto-fonte, credenciais, namespace ou erros brutos do provedor.
- **FR-020**: Um retry de publicação efetivamente falha MUST continuar a mesma intenção lógica no índice ativo somente quando sua revisão, ponteiro e geração ainda forem atuais e a versão tiver prova reindexada pronta; o sistema MUST NOT reaproveitar progresso físico do índice anterior.
- **FR-021**: A troca MUST impedir que novo trabalho ou liquidação válida continue gravando no índice anterior depois do corte. Uma chamada externa que já tenha começado pode terminar no índice físico antigo; seu efeito MUST ser cercado pelo índice/generation capturados e compensado sem alterar a tentativa atual. SOURCE concluído/falho permanece como fato histórico.
- **FR-022**: Uma recuperação baseada na origem MUST exigir prova de que a origem inteira foi materializada. A existência de apenas parte do conteúdo persistido não é suficiente. SOURCE original permanece `FAILED` se falhou; somente a prova física atual pode adquirir `READY`.
- **FR-023**: Consultas de documento e operação MUST distinguir o estado histórico do SOURCE do estado físico no índice ativo e do estado lógico de publicação. Se mais de um job existir para uma versão, respostas MUST identificar `kind` e índice e MUST NOT selecionar arbitrariamente um job.

### Key Entities

- **Perfil de embeddings**: configuração global persistida e imutável que identifica modelo, dimensão e regras do espaço vetorial; somente perfis habilitados podem iniciar nova reindexação.
- **Índice vetorial**: espaço físico versionado por tenant, ambiente e perfil, com no máximo um índice ativo por tenant/ambiente.
- **Versão do documento**: conteúdo e metadados imutáveis que podem ter uma origem de processamento e provas físicas em mais de um índice ao longo do tempo.
- **Processamento original**: prova única de que a origem da versão foi processada, distinta de qualquer reindexação posterior.
- **Reindexação**: prova de processamento da mesma versão em um índice/perfil de destino, sem substituir a origem nem a publicação lógica.
- **Operação de troca**: intenção idempotente de preparar um índice-alvo, alcançar todas as versões correntes necessárias e efetuar o corte.
- **Limpeza de índice**: progresso recuperável que remove somente os vetores de um índice específico, sem remover cópias em outros índices.
- **Publicação lógica**: fato único de que uma versão foi publicada e sua revisão; sua prova física depende do índice ativo correspondente.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Durante toda a preparação, uma busca autorizada encontra a versão publicada corrente pelo índice antigo; após o corte, a mesma busca encontra a versão corrente pelo índice novo sem intervalo sem índice ativo.
- **SC-002**: O corte ocorre somente depois de cada versão publicada corrente ter sido verificada no destino e nenhuma mudança de ponteiro deixar uma versão corrente sem cobertura.
- **SC-003**: Em uma troca com pelo menos dois documentos, todas as fontes publicadas atuais permanecem disponíveis e nenhuma fonte substituída, retirada ou de outro tenant é retornada após a validação final.
- **SC-004**: Em falha antes do corte, 100% das consultas continuam limitadas ao índice antigo; retentativas não duplicam o processamento da mesma versão no mesmo índice nem alteram revisão ou data de publicação.
- **SC-005**: No probe final de limpeza, nenhum ID associado ao manifesto SQL conhecido do índice antigo é observado no escopo externo e os IDs da mesma versão no índice ativo novo continuam presentes. Uma escrita remota tardia posterior cria compensação nova e não altera o índice ativo.
- **SC-006**: Um rascunho pronto no perfil antigo pode chegar a publicado por uma reindexação explícita e pela operação de publicação existente, sem criar nova versão de conteúdo nem reutilizar embeddings de outro perfil.
- **SC-007**: As operações de troca e limpeza podem ser repetidas após falha sem criar trabalhos duplicados nem alterar a versão lógica publicada.
- **SC-008**: Depois do corte, nenhum novo trabalho é autorizado/iniciado no índice antigo; um rascunho interrompido continua com caminho seguro de recuperação sem mudar o estado histórico do trabalho original, e qualquer efeito externo tardio só pode gerar compensação limitada ao índice antigo.
- **SC-009**: Em cenários de fonte antiga queued, em processamento, parcialmente falha ou integralmente materializada, o corte não aceita progresso incompleto nem writer velho como prova do destino. Retry mantém SOURCE histórico e distingue seu estado da prova física atual; efeitos externos tardios só podem ser compensados no índice original.

## Assumptions

- IMP-012-A precisa estar integrado e convergido antes de iniciar qualquer implementação de B; este plano não conclui nem altera A.
- O perfil alvo já está persistido ou seu código coincide com a configuração completa do servidor, que pode ser assegurada sem parâmetros fornecidos pelo cliente. Definir novos modelos ou credenciais não pertence a B.
- Um novo upload ou texto resolve primeiro o replay idempotente de intenções antigas; para uma intenção nova, a seleção configurada deve corresponder ao perfil ativo. Edição somente de metadados usa a origem pronta mais recente e o perfil habilitado do índice ativo, independentemente das settings.
- A permissão existente `manage_files`, o contexto de tenant e o gate de piloto continuam sendo a autorização para gestão de conhecimento.
- A feature não inclui runtime de hóspedes/LLM, respostas automáticas, retenção física geral, faturamento por embedding ou mudanças de frontend.
- Reindexar um rascunho pronto no perfil anterior é uma operação explícita por versão; o corte em massa não precisa reprocessar todos os rascunhos não publicados.
- Perfil `retired` continua legível para o índice ativo e trabalhos aceitos; `disabled` impede processamento. Uma operação que não consiga completar catch-up com o perfil alvo permanece sem corte e visível.
