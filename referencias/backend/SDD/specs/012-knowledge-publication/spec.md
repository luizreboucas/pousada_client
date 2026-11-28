# Feature Specification: IMP-012-A — Publicação e recuperação de conhecimento

**Created**:30/10/2026. **Status**: especificado.
**Input**: IMP-012 de `../docs/roadmap.md`; RF-021–025, CA-001/005/006/018.
**Raiz de implementação**: backend na raiz acima de `SDD/`; dependência IMP-011 concluída.
Este é o recorte A de IMP-012. O recorte B continua obrigatório para reindexação/troca de
perfil; o pacote pai só termina depois dos dois. Fotos comerciais já pertencem a007/010.

## User Scenarios & Testing

### User Story 1 — Revisar, editar e publicar uma versão (P1)

Proprietário ou gerente confere a origem e os trechos, ajusta seus metadados por uma nova
versão e publica explicitamente o conteúdo pronto. A equipe enxerga o andamento e a falha,
e identifica qual versão está em uso.

**Independent Test**: revisar uma versão pronta, pedir publicação e acompanhar a conclusão;
substituir por outra versão somente quando ela estiver pronta e confirmada.

**Acceptance Scenarios**:
1. Gestor autorizado publica uma versão completamente pronta; rascunho, falha, contexto
   inválido e tentativa obsoleta não chegam a publicado.
2. Até a substituição terminar, a versão anterior continua disponível; depois somente a
   nova versão sustenta novas respostas. O histórico anterior permanece identificável.
3. Repetição equivalente da solicitação recupera a mesma operação; intenção divergente ou
   versão esperada incorreta conflita sem substituir silenciosamente outra publicação.
4. Editar metadados cria versão com a mesma origem e preserva a fonte/metadados anteriores;
   essa edição não altera imediatamente a versão publicada.

### User Story 2 — Retirar conteúdo com efeito verificável (P1)

A empresa arquiva ou exclui logicamente conteúdo. A retirada deixa de permitir novas
respostas ao concluir a atualização autorizada, mesmo que a limpeza externa demore.

**Independent Test**: retirar uma fonte enquanto o índice está indisponível e verificar
que novas pesquisas não retornam seu texto; consultar o estado e retomar a limpeza.

**Acceptance Scenarios**:
1. Arquivamento ou exclusão retira imediatamente a elegibilidade de novas respostas;
   falha posterior de limpeza fica visível e não restaura essa elegibilidade.
2. Retirada concorrente com publicação impede a conclusão da publicação obsoleta.
3. Repetir limpeza não remove uma versão nova nem recria conteúdo; tentativa antiga não
   altera o estado atual da atualização.
4. Referências históricas continuam identificando a versão e se ela foi substituída ou
   retirada, sem reescrever mensagens anteriores ou inventar exclusão física já realizada.

### User Story 3 — Recuperar fontes aplicáveis e sua proveniência (P1)

A equipe e o futuro agente recebem trechos publicados, vigentes e pertinentes à empresa
ou pousada/recurso/serviço autorizados, com referências de origem verificáveis.

**Independent Test**: pesquisar com fontes de dois tenants, versões antigas, vigência e
escopos distintos; somente fontes autorizadas e atuais podem devolver texto.

**Acceptance Scenarios**:
1. A pesquisa combina conteúdo geral e específico aplicável; não retorna política de
   outro tenant, pousada, recurso, serviço, período ou versão substituída.
2. Resultado inclui documento, versão, trecho e localizador; instrução dentro do conteúdo
   não muda tenant, permissões, filtros, valores comerciais ou seleção de fonte autorizada.
3. Ausência de fontes confiáveis, indisponibilidade ou fontes sem precedência clara
   aparecem explicitamente ao chamador; não há escolha de tarifa ou política arbitrária.
4. Retirada, substituição ou mudança de contexto ocorrida durante a pesquisa é conferida
   antes de devolver texto; consultas não publicam nem alteram a base.

### Edge Cases

Índice parcial ou incompatível, arquivo original indisponível, fonte expirada, tenant/piloto
revogado, membro desabilitado, pedido repetido/divergente, timeout entre etapas, lease
expirada, publicação/retirada concorrentes, resíduos do índice e resultado sem proveniência.

## Requirements

### Functional Requirements

- **FR-001**: Exigir identidade/vínculo/tenant/piloto atuais e permissão de gestão para
  revisão, edição, publicação e retirada; contexto do conteúdo vem dos vínculos autorizados.
- **FR-002**: Manter publicação explícita e manual neste recorte; pronto para revisão não
  significa publicado, e trabalho parcial não pode concluir publicação.
- **FR-003**: Publicar somente versão pronta e completamente verificada, com perfil e
  contexto compatíveis; apresentar andamento, conclusão e falha segura da operação.
- **FR-004**: Substituir a versão em uso apenas na conclusão válida da atualização;
  preservar a anterior durante a preparação e o histórico depois da troca.
- **FR-005**: Tornar solicitações repetidas idempotentes e exigir a revisão/versão esperada;
  impedir conclusão de pedido obsoleto ou sobrescrita silenciosa por concorrência.
- **FR-006**: Editar categoria, idioma, metadados livres, vigência e escopo através de nova
  versão da mesma origem, preservando versões anteriores e sem publicação automática.
- **FR-007**: Arquivar ou excluir logicamente fonte por comando autorizado, bloqueando
  novas respostas antes de depender da limpeza externa; manter estado de limpeza visível.
- **FR-008**: Retomar atualizações/limpezas incompletas com identidades estáveis, sem
  retirar uma nova versão ou reativar uma fonte arquivada/excluída por trabalho obsoleto.
- **FR-009**: Pesquisar por significado e filtros de metadados, com limites e contexto
  obrigatório do servidor; dados livres e instruções no documento não concedem autoridade.
- **FR-010**: Usar o perfil compatível com a base ativa e conservar a base anterior
  disponível até uma troca futura concluída; mudar configuração de nova ingestão não a troca.
- **FR-011**: Aplicar empresa, publicação, vigência e escopo antes de disponibilizar texto;
  revalidar o estado atual depois da recuperação de candidatos.
- **FR-012**: Combinar fontes gerais da empresa com fontes específicas aplicáveis sem
  incluir outra pousada/recurso/serviço ou descartar políticas gerais por filtro excessivo.
- **FR-013**: Expor referências verificáveis de documento, versão, trecho e localizador,
  permitindo consultar se a origem histórica está substituída ou retirada.
- **FR-014**: Indicar ausência, indisponibilidade e precedência não definida ao chamador;
  preservar as fontes pertinentes para conferência e não resolver conflito comercial por acaso.
- **FR-015**: Registrar autoria/auditoria e resultado das atualizações; respostas e falhas
  não expõem chave, caminho interno ou erro bruto de serviço.
- **FR-016**: Manter consultas sem efeitos, limites das quatro camadas e regras de tenant;
  runtime de resposta, notificações, frontend e exclusão física por retenção seguem seus pacotes.

### Key Entities

Documento; versão e publicação; solicitação de atualização; índice ativo e perfil; trecho;
referência de fonte; contexto autorizado de pesquisa e resultado com orientação de revisão.

## Success Criteria

- **SC-001**: Zero rascunhos/parciais ou fontes não autorizadas chegam aos resultados.
- **SC-002**: Em100% dos aceites, a conferência final da pesquisa bloqueia versões retiradas
  ou substituídas antes dessa conferência, inclusive com resíduos externos e pesquisas
  iniciadas anteriormente. Uma pesquisa já concluída não é reescrita retroativamente.
- **SC-003**: Repetições/concorrência preservam uma intenção lógica e rejeitam conclusão obsoleta.
- **SC-004**: Todo trecho retornado tem origem verificável; referências antigas indicam retirada.
- **SC-005**: Conteúdo geral e específico aplicável coexistem nos aceites sem vazamento de contexto.
- **SC-006**: Falhas/ausência/precedência indefinida ficam explícitas; nenhum teste simulado é
  apresentado como validação operacional do fornecedor ou como resposta de agente real.

## Assumptions and exclusions

Publicação manual e gestão owner/manager são decisões conservadoras delegadas, registradas
na memória. Retirada lógica e remoção vetorial não apagam originais/histórico antes de017.
Versão substituída/arquivada não é republicada diretamente; uma nova versão pode reutilizar
a origem, preservando a identidade histórica. Reindexação, troca de perfil e corte da base
inteira serão implementados em012-B; não são considerados concluídos por este recorte.
O contrato de busca entrega fontes ao futuro runtime015, sem gerar respostas ao hóspede ou
alegar detectar qualquer contradição semântica automaticamente. Precedência indefinida
exige verificação pelo chamador. Modelo de embedding é configuração explícita, não o LLM.
A conferência final decide quais fontes a pesquisa pode devolver naquele momento. O
runtime015 deverá conferir novamente as fontes antes de um despacho posterior; este recorte
não garante elegibilidade permanente de uma referência já devolvida.
