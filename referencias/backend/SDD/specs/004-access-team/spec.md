> **Nota de vigência (2026-10-28):** esta feature documenta a implementação e evidências históricas sob cookies/sessões. O contrato atual é JWT Bearer stateless, definido pelas decisões BASE-032–036 em [DECISIONS.md](../../../docs/DECISIONS.md) e resumido em [README.md](../../../README.md). Migration 0004 remove sessões e adiciona `auth_version`; não interprete os testes/evidências históricos desta feature como validação do contrato atual.

# Feature Specification: IMP-004 — Acesso autenticado e equipe

**Feature Branch**: `implementation/imp-004`
**Created**: 2026-10-27
**Status**: Implemented and verified
**Input**: completar a base até IMP-004, com decisões autônomas registradas para revisão posterior do responsável.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ativar a conta e acessar com segurança (Priority: P1)

Como proprietário provisionado, quero comprovar acesso ao meu contato, definir uma senha e entrar para operar somente as empresas das quais participo.

**Why this priority**: transforma os dados administrativos em acesso autenticado sem cadastro público antecipado.
**Independent Test**: emitir e consumir a ativação de uma identidade existente, entrar e consultar sua sessão e empresas.
**Acceptance Scenarios**:
1. **Given** proprietário provisionado e contato ainda não confirmado, **When** consome o link válido e define senha, **Then** o contato é confirmado e a conta pode autenticar.
2. **Given** credenciais válidas de usuário ativo/verificado, **When** entra, **Then** recebe sessão temporal e revogável, sem expor sua credencial.
3. **Given** credenciais inválidas, conta desativada ou não verificada, **When** tenta entrar, **Then** recebe uma falha genérica e não ganha acesso.

### User Story 2 - Recuperar e encerrar acesso (Priority: P2)

Como usuário, quero recuperar a senha por meu contato e sair, mantendo as sessões antigas inválidas quando necessário.

**Why this priority**: recuperação e revogação são parte do contrato de acesso, não uma tarefa futura implícita.
**Independent Test**: solicitar recuperação, usar uma vez o token, comprovar expiração/reuso recusado e testar logout e sessões anteriores.
**Acceptance Scenarios**:
1. **Given** contato conhecido ou desconhecido, **When** solicito recuperação, **Then** a resposta pública não revela existência da conta.
2. **Given** token válido, **When** redefino a senha, **Then** o token é consumido uma vez e as sessões anteriores são revogadas.
3. **Given** sessão expirada ou encerrada, **When** tento uma ação protegida, **Then** o acesso é recusado.

### User Story 3 - Convidar e administrar equipe (Priority: P2)

Como proprietário, quero convidar pessoas, acompanhar o aceite e definir papéis ou desativar vínculos sem conceder acesso a outra empresa.

**Why this priority**: permite operação real em equipe preservando isolamento e responsabilidade.
**Independent Test**: convidar, aceitar como destinatário, alterar papel e desativar; testar usuário de outro tenant e token repetido.
**Acceptance Scenarios**:
1. **Given** proprietário autenticado, **When** convida um contato com papel permitido, **Then** só o destinatário que comprovar o contato e aceitar ganha vínculo.
2. **Given** conta já existente, **When** recebe convite, **Then** aceitá-lo não permite substituir sua senha ou assumir sua identidade.
3. **Given** vínculo desativado, **When** a mesma sessão tenta acessar a empresa, **Then** a negação vale imediatamente e os demais vínculos do usuário continuam independentes.

### User Story 4 - Selecionar contexto e transferir responsabilidade (Priority: P3)

Como proprietário, quero selecionar minha empresa/pousada e transferir titularidade para um membro ativo sem deixar a empresa sem responsável.

**Why this priority**: atende operação multiempresa/multiunidade e mudanças de equipe com garantias transacionais.
**Independent Test**: consultar contextos válidos/inválidos e executar transferências concorrentes ou alterações no último proprietário.
**Acceptance Scenarios**:
1. **Given** sessão válida, **When** peço contexto de empresa/pousada sem vínculo compatível, **Then** não recebo dados desse contexto.
2. **Given** proprietário atual e destino elegível, **When** transfere, **Then** existe exatamente um proprietário ativo após o commit.
3. **Given** operações concorrentes ou tentativa de desativar/demover o último proprietário, **When** são executadas, **Then** a política mantém uma responsabilidade válida.

### Edge Cases

- Tokens expirados, consumidos, revogados ou de finalidade diferente são recusados.
- Senha, token, cookie e hash de credencial não aparecem em respostas públicas ou logs.
- Requisições de mutação precisam de proteção contra ação induzida por outro site.
- Mudar papel/vínculo/situação administrativa produz efeito sem depender de claims antigas no navegador.
- Falha na entrega de um link não pode ser apresentada como entrega confirmada; modo local não se apresenta como envio de produção.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: ativação DEVE comprovar contato de identidade já existente antes do acesso; cadastro público de empresas permanece fora do pacote.
- **FR-002**: autenticação DEVE validar senha e estado atual da conta com falha pública genérica, sem expor existência ou credenciais.
- **FR-003**: sessões DEVEM ser temporais, revogáveis, renovadas ao entrar e invalidadas ao sair ou redefinir senha.
- **FR-004**: dados de autenticação e tokens de uso único DEVEM ser protegidos em armazenamento e transporte; mutações protegidas DEVEM impedir CSRF.
- **FR-005**: recuperação DEVE usar prova temporal de contato, ser de uso único e responder genericamente para contatos conhecidos/desconhecidos.
- **FR-006**: proprietário autorizado DEVE convidar, listar/cancelar convites, alterar papéis e desativar membros conforme o catálogo; convite exige aceite do destinatário e não pode sequestrar conta existente.
- **FR-007**: usuário DEVE selecionar somente tenant/pousada de vínculo ativo, com permissões revalidadas em cada ação.
- **FR-008**: desativação/revogação/suspensão DEVE valer na próxima operação, preservando outros vínculos legítimos.
- **FR-009**: transferência DEVE ser atômica, autorizada e concorrente, mantendo exatamente um proprietário ativo; outras ações não podem retirar o último.
- **FR-010**: mudanças relevantes de acesso e equipe DEVEM ser auditadas sem segredos, junto à alteração persistente correspondente.
- **FR-011**: entrega de mensagens de acesso DEVE ter adapters identificados e falha tratável; o modo de desenvolvimento não pode operar como produção.
- **FR-012**: testes automatizados DEVEM comprovar ativação/login/recuperação/logout, tokens, sessões/cookies/CSRF, escopo, permissões, convite e titularidade em armazenamento real.

### Key Entities

Credencial de senha, sessão, token de ação, convite, evento de auditoria e papéis/permissões. Reutilizar usuário, vínculo, empresa e pousada existentes; não criar identidades paralelas.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: todos os fluxos de acesso especificados passam, e conta não verificada/desativada não entra.
- **SC-002**: nenhuma sessão/token inválido ou reutilizado autoriza uma operação nos testes previstos.
- **SC-003**: todas as tentativas de contexto cruzado ou papel insuficiente são recusadas.
- **SC-004**: todos os cenários concorrentes de titularidade terminam com exatamente um proprietário ativo.
- **SC-005**: nenhuma resposta pública ou evidência de logs testada contém segredo; proteção de mutação é comprovada.
- **SC-006**: suíte completa e verificações do incremento passam sem simular integração externa não executada.

## Assumptions

O responsável delegou escolhas técnicas para revisão posterior em DECISIONS.md. Permissões iniciais são por tenant e papel, abrangendo suas pousadas compatíveis; ACL granular por unidade e papéis customizados ficam fora. A instalação local pode capturar links em armazenamento privado de desenvolvimento; a integração de produção exige transporte real configurado. Não enviar mensagens reais nesta implementação/revisão. Assinaturas, frontend e outbox/worker completo continuam em seus pacotes.
