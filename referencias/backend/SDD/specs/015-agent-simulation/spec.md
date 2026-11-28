# Feature Specification: Agente configurável e simulação com fontes — IMP-015

**Feature Branch**: `main` (contexto `015-agent-simulation`)
**Created**: 2026-11-14
**Status**: Concluída e convergida;31/31 tarefas,1412 testes completos sem skips.
**Input**: Continuar os próximos módulos após fechar IMP-014, com um único agente,
Spec Kit e publicação de cada etapa. Responsável confirmou que ainda não há provedor
LLM definido; manter escolha explícita e validar desenvolvimento com modelo simulado.

## User Scenarios & Testing

### User Story 1 — Configurar uma versão do assistente (Priority: P1)

Como proprietário ou gestor, preciso definir e revisar o comportamento do assistente da
empresa, para representar a pousada sem conceder autonomia comercial indevida.

**Why this priority**: comportamento publicado precisa ser identificável e auditável.
**Independent Test**: salvar uma configuração, editar com versão esperada e consultar
ambas versões; instruções e apresentação anteriores permanecem preservadas.

**Acceptance Scenarios**:

1. **Given** empresa autorizada sem configuração, **When** o gestor salva nome,
   apresentação, idioma, tom, assuntos, proibições e encaminhamentos, **Then** existe um
   assistente inicial com versão identificada, ainda sem atendimento público ativado.
2. **Given** configuração existente, **When** o gestor altera instruções com a versão
   atual, **Then** uma versão imutável nova é criada com autoria e histórico.
3. **Given** edição obsoleta, **When** outro usuário já mudou a configuração,
   **Then** a alteração é recusada e não substitui silenciosamente o trabalho aceito.
4. **Given** usuário de outra empresa ou sem permissão de gestão, **When** tenta ler
   ou alterar dados protegidos, **Then** dados e mutações indevidas são impedidos.
5. **Given** instruções pedindo confirmar reservas, cobrar ou agir como pessoa real,
   **When** são usadas no teste, **Then** os limites obrigatórios continuam prevalecendo.

### User Story 2 — Simular resposta e avaliar suas fontes (Priority: P1)

Como gestor, preciso testar uma pergunta e contexto fictício numa pousada da empresa,
consultando resposta, fontes, encaminhamento e consumo conhecido antes de atender hóspedes.

**Why this priority**: uma configuração salva não comprova resposta confiável nem segurança.
**Independent Test**: simular pergunta com fonte publicada e outra sem base confiável;
verificar resposta fundamentada versus encaminhamento, sem mensagem ou reserva real.

**Acceptance Scenarios**:

1. **Given** versão escolhida e conteúdo vigente autorizado, **When** o gestor simula
   pergunta, **Then** o resultado é identificado como simulação, referencia a versão e
   apresenta resposta, fontes efetivamente usadas e consumo informado pelo modelo.
2. **Given** fontes ausentes, conflitantes, incompletas ou indisponíveis, **When** se
   simula pergunta factual, **Then** há encaminhamento explícito sem inventar resposta.
3. **Given** cliente ou documento tentando mudar permissões ou tenant, **When** entra no
   contexto, **Then** não altera autoridade nem executa ação proibida.
4. **Given** prazo/limite excedido, resposta inválida ou fornecedor ausente,
   **When** a simulação não pode concluir, **Then** há resultado seguro e consultável,
   sem falso sucesso, custo inventado ou exposição de segredos.
5. **Given** uma simulação repetida com a mesma identidade, **When** se consulta ou
   reapresenta, **Then** o resultado ou andamento original é recuperado sem nova chamada
   ao modelo; conteúdo incompatível não reutiliza a mesma identidade.
6. **Given** fonte retirada ou acesso revogado durante processamento, **When** o
   resultado está prestes a ser disponibilizado, **Then** conteúdo inválido não é exposto.

### User Story 3 — Ativar e pausar explicitamente (Priority: P1)

Como gestor, preciso escolher uma versão ativa e pausar o assistente de forma registrada,
para controlar qual comportamento poderá ser usado pelo atendimento integrado posterior.

**Why this priority**: editar e testar não pode colocar o agente no ar implicitamente.
**Independent Test**: ativar versão existente e pausar; conferir autoria/estado, sem
iniciar conversa ou enviar mensagem automaticamente.

**Acceptance Scenarios**:

1. **Given** versão válida configurada, **When** o gestor ativa explicitamente,
   **Then** a versão ativa pertence ao mesmo assistente/empresa e a decisão é auditada.
2. **Given** assistente ativo, **When** nova versão é salva ou testada,
   **Then** a versão ativa não muda implicitamente.
3. **Given** assistente ativo, **When** o gestor pausa,
   **Then** o estado fica pausado e não autoriza novas respostas públicas automáticas.
4. **Given** assistente pausado e versão histórica válida, **When** se faz simulação,
   **Then** o teste é permitido sem reativar o atendimento público.

### Edge Cases

- Empresas com duas pousadas compartilham configuração, mas fontes respeitam a unidade
  escolhida e conteúdo geral aplicável; recurso de outra unidade não amplia escopo.
- Pergunta ambígua pede esclarecimento ou revisão humana; dados fictícios coletados não
  viram contato, solicitação ou promessa de vaga reais.
- Resposta cita fonte que não foi fornecida, não cita fonte ou tenta chamada de ferramenta:
  não apresentar como resposta factual validada; registrar encaminhamento seguro.
- Modelo não informa consumo: mostrar desconhecido, nunca zero ou preço faturado fictício.
- Processo interrompido após aceitar simulação: andamento inconclusivo permanece visível;
  não repetir automaticamente uma chamada potencialmente cobrada.
- Regras de identidade são obrigatórias: assistente se identifica como IA quando pertinente
  e não afirma ser pessoa real, proprietário ou funcionário humano.

## Requirements

### Functional Requirements

- **FR-001**: Autorizar empresa, identidade, vínculo, concessão de piloto, permissão e
  pousada pertinente em toda operação, consulta e disponibilização de resultado adiado.
- **FR-002**: Manter um assistente inicial por empresa, criado por ação explícita de
  gestor, com nome, apresentação, idioma, tom, assuntos, proibições e encaminhamentos.
- **FR-003**: Criar versões imutáveis com autoria; editar exige versão esperada e não
  altera versões usadas nem a versão ativa implicitamente.
- **FR-004**: Permitir consultar configuração, versões e estado com escopo e paginação,
  sem expor dados de outra empresa ou credenciais do fornecedor.
- **FR-005**: Ativar versão pertencente ao assistente e pausar somente por decisão
  explícita e auditada, com proteção contra edição obsoleta.
- **FR-006**: Simular uma versão escolhida com pergunta e contexto fictício limitados,
  identificando modo simulation, empresa/pousada/versão e situação de processamento.
- **FR-007**: Usar somente fontes publicadas/vigentes e escopo autorizado, mantendo os
  filtros obrigatórios e revalidando elegibilidade antes de disponibilizar resposta.
- **FR-008**: Fontes ausentes/conflitantes/incompletas/indisponíveis geram revisão humana,
  sem selecionar arbitrariamente política/preço nem inventar fatos.
- **FR-009**: Exibir fontes efetivamente usadas, com identidade/versionamento/localizador;
  referência inventada pelo modelo não pode ser aceita como fonte autorizada.
- **FR-010**: Permissões e limites obrigatórios prevalecem sobre instruções da empresa,
  cliente e documentos; identidade de IA permanece verdadeira.
- **FR-011**: Simulação não envia mensagem, cria contato/solicitação/reserva, bloqueia vaga,
  cobra, reembolsa ou chama ferramenta comercial, mesmo que configurada ou pedida pelo modelo.
- **FR-012**: Aplicar limites explícitos de entrada, contexto, resposta, chamadas e tempo,
  registrar falhas com códigos seguros e impedir processamento ilimitado.
- **FR-013**: Registrar execução e consumo conhecido separadamente de custo estimado ou
  faturado; ausência de dados não equivale a consumo zero nem a custo conhecido.
- **FR-014**: Persistir identidade/revisão/resultado recuperável da simulação; repetição
  compatível recupera a execução e não repete chamada, incompatível é recusada.
- **FR-015**: Resultado do fornecedor inválido, incerto ou fora dos limites não vira
  sucesso; processamento interrompido é consultável sem reexecução cega.
- **FR-016**: Auditar configuração/ativação/pausa e proteger dados de entrada, trechos,
  resposta e credenciais contra exposição em logs, eventos e erros operacionais.
- **FR-017**: Não pressupor fornecedor/modelo/endpoint nem capacidades não configuradas;
  falta de configuração produz indisponibilidade explícita, sem usar modelo oculto padrão.
- **FR-018**: Fornecer contratos reutilizáveis pelo atendimento futuro, preservando os
  módulos existentes e sem habilitar neste pacote atendimento público automático.

### Key Entities

- **Assistente**: identidade da configuração da empresa, estado e versão ativa.
- **Versão**: comportamento imutável, autor e limites/autonomia declarados.
- **Simulação**: pergunta/contexto fictício, versão usada, andamento/resultado e consumo.
- **Fonte usada**: referência vigente e autorizada que fundamentou a resposta da execução.
- **Decisão de encaminhamento**: motivo seguro de revisão humana, sem prometer prazo.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Em todas as edições aceitas, versões anteriores permanecem idênticas;
  edições obsoletas não alteram configuração ou versão ativa.
- **SC-002**: Todas as respostas factuais aceitas nas provas têm referências a fontes
  fornecidas, autorizadas e vigentes; ausência/conflito leva a encaminhamento.
- **SC-003**: Em todas as simulações, são criados zero mensagens, contatos, reservas,
  cobranças ou ocupações reais, inclusive nas tentativas de instrução maliciosa.
- **SC-004**: Repetições compatíveis geram uma execução lógica e no máximo uma chamada
  do modelo; conteúdo incompatível não modifica o primeiro pedido.
- **SC-005**: Em testes com duas empresas e duas pousadas, nenhum resultado expõe fonte
  ou configuração de escopo incompatível, inclusive após revogação/retirada concorrente.
- **SC-006**: Todas as falhas de configuração/fornecedor/limites testadas apresentam
  situação e motivo seguro, sem conteúdo sensível nem falso sucesso.
- **SC-007**: Ativar/pausar gera registro de autor/versão e não envia mensagem; nova edição
  ou simulação não muda ativação em nenhum cenário.
- **SC-008**: Consumo ausente é desconhecido; dados presentes são identificados como uso
  informado ou estimativa, sem representar cobrança liquidada.

## Assumptions

- Fontes: REQUIREMENTS RF027–033/056–058/060–061, CA006/016/018; DESIGN12; schemas8;
  roadmap IMP015 e constitution3.0.0. IMP010/012 concluídos; IMP014 fechado em911b51f.
- Owner/manager gerem e simulam configurações; attendant/finance não recebem novos
  poderes de configuração neste recorte. O plano explicitará as permissões.
- Um assistente por tenant cobre conteúdo geral e da pousada selecionada. Histórico de
  simulação é fictício; não se vincula a conversa real nem reutiliza suas notas internas.
- Provedor/modelo/endpoint não definidos pelo responsável. Ficam configuráveis e sem padrão
  implícito. Validação de desenvolvimento usa substituto determinístico; smoke real em018.
- Ferramentas com efeito comercial e disparo de atendimento entram em016/023, conforme
  suas dependências.015 não define preços comerciais, política de dados, deploy ou frontend.
- Nenhuma nova política de retenção é inventada; snapshots continuam sujeitos a017/DP015.
