# Feature Specification: IMP-011 — Ingestão automática de documentos

**Feature**: `011-document-ingestion`; backend na raiz acima de `SDD/`.
**Created**:29/10/2026. **Status**: implementado, integrado e verificado.
**Input**: roadmap IMP-011; RF-020–023/025; DESIGN§11; schemas§9.
Dependências006/007 concluídas; base atual inclui010 e590 testes passando.

## User Scenarios & Testing

### User Story 1 — Cadastrar e iniciar processamento (P1)

Proprietário ou gerente cadastra arquivo ou texto com título/contexto e o processamento
começa automaticamente, sem outra ação para preparar o conteúdo.

**Independent Test**: cadastrar texto e arquivo permitido; ambos recebem versão e
trabalho recuperável, sem publicar conhecimento.

**Acceptance Scenarios**:
1. Texto válido e chave de cliente criam documento e primeira versão; repetição
   equivalente recupera o mesmo resultado e intenção divergente conflita.
2. Arquivo permitido fica privado e entra no mesmo fluxo automático, com metadados.
3. Nova versão preserva as anteriores e não altera eventual versão publicada.
4. Outro tenant, membro sem gestão ou contexto incompatível não cadastra conteúdo.

### User Story 2 — Acompanhar resultado e repetir falha (P1)

A equipe acompanha estágio e falha conhecida; pronto para revisão significa todo o
conteúdo extraído, dividido e indexado com perfil compatível.

**Independent Test**: processar documento, interromper e repetir; obter exatamente os
trechos esperados sem duplicar conteúdo ou consumo lógico.

**Acceptance Scenarios**:
1. Documento extraível chega a pronto para revisão, permanecendo rascunho.
2. Extração sem texto, falha de serviço ou indexação parcial não aparece como sucesso
   e fornece código/orientação segura.
3. Reinício e repetição usam identidades estáveis; tentativa obsoleta não conclui a atual.
4. Usuário autorizado repete falha explicitamente; consulta nunca inicia trabalho.

### User Story 3 — Conferir versões, trechos e contexto (P2)

A equipe filtra documentos por metadados e confere texto/localizadores antes da
publicação, que pertence ao próximo incremento.

**Independent Test**: consultar versões e trechos do próprio tenant; fonte de outro
tenant permanece inacessível.

**Acceptance Scenarios**:
1. Consulta identifica documento, versão, perfil, metadados, estágio e erro seguro.
2. Trechos ordenados têm localizador da origem e conteúdo estável na repetição.
3. Conteúdo geral e contexto de pousada/recurso/serviço são identificados por vínculo
   validado, sem atribuição a partir de texto livre.
4. Nenhuma consulta oferece rascunho como publicado ou como resposta ao hóspede.

### Edge Cases

Origem vazia, arquivo danificado, PDF sem texto/senha, formato não permitido, limite
de extração, metadados protegidos, perfil/vetor incompatível, índice parcial, duplicata
concorrente e trabalhador com lease expirada.

## Requirements

### Functional Requirements

- **FR-001**: Exigir tenant/piloto e usuário/vínculo atuais, com gestão de arquivos,
  para cadastrar, versionar, repetir ou consultar o conteúdo privado deste recorte.
- **FR-002**: Cadastrar exatamente uma origem, arquivo ou texto, título e chave de
  cliente; repetição equivalente é idempotente e intenção divergente conflita.
- **FR-003**: Aceitar PDF textual, DOCX, TXT e Markdown até25MiB e texto direto
  até100.000 caracteres; limites técnicos provisórios podem ser reduzidos.
- **FR-004**: Registrar original privado, documento, versão e trabalho automático
  atomicamente, sem clique posterior para gerar embeddings.
- **FR-005**: Novas versões preservam fontes/metadados anteriores e ponteiro publicado;
  começam como rascunhos.
- **FR-006**: Aceitar categoria, idioma, metadados simples, vigência e contexto geral
  ou pousada/recurso/serviço compatível; tenant vem do servidor.
- **FR-007**: Metadados livres não substituem identidade, autorização, perfil,
  publicação, processamento ou outro campo controlado pelo sistema.
- **FR-008**: Extrair e processar fora da requisição de cadastro, com limites de
  tempo/páginas/texto/trechos; sem OCR, áudio ou vídeo.
- **FR-009**: Criar trechos ordenados e estáveis, com hash/localizador, e embeddings
  com perfil explícito compatível com modelo e dimensão do índice.
- **FR-010**: Não usar modelo implícito nem misturar perfis; configuração ausente ou
  serviço indisponível não produz sucesso fictício.
- **FR-011**: Conferir todos os registros esperados antes de pronto para revisão;
  contagem isolada não comprova identidade, hashes e integridade.
- **FR-012**: Preservar tenant/versão no índice e nos trabalhos; conteúdo novo fica
  inelegível para respostas até publicação futura.
- **FR-013**: Retomar escrita parcial sem duplicar trechos/registros lógicos; geração
  e lease impedem conclusão por tentativa obsoleta.
- **FR-014**: Expor estágio efetivo, orientação/código seguro e retry autorizado;
  não expor credencial, caminho interno ou erro bruto do fornecedor/parser.
- **FR-015**: Listar/consultar documentos, versões e trechos com filtros/paginação
  limitados; consultas não alteram estado nem criam tarefas.
- **FR-016**: Registrar auditoria e consumo lógico idempotentes; falha não confirma
  conclusão e teste determinístico não significa fornecedor real validado.
- **FR-017**: Preservar arquitetura/factories aprovadas e efeitos recuperáveis;
  publicar, retirar e pesquisar semanticamente pertence ao IMP-012.

### Key Entities

Documento lógico; versão com origem/metadados; trecho com localizador; perfil de
embedding; índice; trabalho de indexação; registro de sincronização por trecho.

## Success Criteria

- **SC-001**: Um cadastro válido inicia exatamente um trabalho lógico, inclusive em
  repetição concorrente.
- **SC-002**: Zero rascunhos/parciais aparecem publicados; pronto exige100% dos
  registros esperados com identidade e hashes conferidos.
- **SC-003**: Repetições preservam identidade/texto/contagem lógica, e tentativa
  obsoleta não conclui geração atual.
- **SC-004**: Zero leitura ou gravação cruzada entre tenants nos aceites.
- **SC-005**: Falhas ficam visíveis sem segredos, preservando original e versão anterior.
- **SC-006**: Quatro formatos e texto direto verificados ponta a ponta, com índice e
  armazenamento reais de teste e embeddings determinísticos, sem custo externo.

## Assumptions and exclusions

Limites e publicação manual são propostas técnicas conservadoras para revisão; DP-012
mantém formatos adicionais/OCR pendentes. Gestão existente pertence a owner/manager.
Um alvo específico é recurso ou serviço, exigindo pousada compatível. Fornecedor/modelo
de embedding requer configuração explícita e não define o futuro LLM. Publicação,
busca/retirada, runtime e frontend seguem pacotes próprios.
