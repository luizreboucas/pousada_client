# Feature Specification: IMP-003 — Provisionamento administrativo do piloto

**Feature Branch**: `implementation/imp-003`
**Created**: 2026-10-26
**Status**: Ready for implementation
**Input**: executar IMP-003 após a persistência revisada, criando empresa, proprietário e uma ou mais pousadas com isolamento e repetição segura.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Preparar uma empresa para o piloto (Priority: P1)

Como administrador do ambiente, quero provisionar empresa, proprietário e pousadas em uma operação para preparar a futura configuração do atendimento.

**Why this priority**: fornece os dados iniciais exigidos pelos próximos incrementos.
**Independent Test**: executar o provisionamento administrativo e consultar os registros e o contexto autorizado correspondente.
**Acceptance Scenarios**:
1. **Given** dados válidos e base preparada, **When** provisiono empresa/proprietário/duas pousadas, **Then** obtenho identificadores estáveis, vínculo de proprietário e acesso de piloto explícito.
2. **Given** falha em uma parte da criação, **When** a operação termina, **Then** nenhuma criação parcial permanece.
3. **Given** a conta provisionada, **When** verifico sua condição comercial, **Then** não há trial ou assinatura fabricados e o e-mail ainda não está verificado.

### User Story 2 - Repetir e ampliar sem duplicação (Priority: P2)

Como administrador, quero repetir o comando ou incluir outra pousada sem duplicar a empresa nem alterar silenciosamente o proprietário.

**Why this priority**: falhas/reexecuções são normais no bootstrap e não podem corromper identidade.
**Independent Test**: executar a mesma entrada duas vezes, depois incluir outra pousada e tentar entrada conflitante.
**Acceptance Scenarios**:
1. **Given** entrada já processada, **When** repito inclusive concorrentemente, **Then** os mesmos objetos são reutilizados sem duplicatas.
2. **Given** uma empresa existente, **When** adiciono uma nova pousada explicitamente, **Then** preservo a empresa, as pousadas anteriores e o proprietário.
3. **Given** o mesmo identificador de empresa com outro proprietário ou dados incompatíveis, **When** repito, **Then** recebo conflito e nenhum dado é sobrescrito.

### User Story 3 - Preservar escopo e suspensão (Priority: P3)

Como mantenedor, quero resolver contextos somente para vínculo e pousada corretos e manter suspensão administrativa efetiva.

**Why this priority**: prepara o isolamento que a autenticação do próximo incremento usará.
**Independent Test**: criar duas empresas e consultar identificadores cruzados; suspender uma empresa e repetir as operações.
**Acceptance Scenarios**:
1. **Given** objeto de outra empresa, **When** consulto com escopo incompatível, **Then** não recebo seus dados nem contexto válido.
2. **Given** empresa suspensa/encerrada ou piloto revogado, **When** resolvo acesso de piloto ou repito o seed, **Then** a operação não reativa acesso.
3. **Given** proprietário existente, **When** verifico os vínculos, **Then** existe exatamente um proprietário ativo por empresa.

### Edge Cases

- Slugs/e-mails duplicados, nome vazio, fuso inválido e lista vazia/duplicada de pousadas são tratados antes de criar dados.
- O mesmo usuário global pode participar de mais de um tenant, sem uma segunda identidade com o mesmo e-mail.
- Conhecer um ID não prova autorização; este pacote não expõe criação pública ou login.
- Mudança de proprietário não é feita pelo seed e fica reservada ao fluxo autorizado de IMP-004.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: uma operação administrativa DEVE criar empresa, usuário/vínculo proprietário e uma ou mais pousadas atomicamente.
- **FR-002**: repetição equivalente DEVE preservar os identificadores e não duplicar registros; inclusão de pousada nova DEVE preservar as anteriores.
- **FR-003**: identidade e vínculo DEVEM ser reutilizados somente quando os dados forem compatíveis; conflito não altera titularidade ou dados existentes.
- **FR-004**: toda consulta de objeto de empresa DEVE respeitar o tenant e o vínculo; uma empresa pode ter várias pousadas.
- **FR-005**: acesso de piloto DEVE ser concessão explícita e rastreável; suspensão/encerramento/revogação prevalecem e o seed não inicia trial ou assinatura.
- **FR-006**: dados de entrada DEVEM ser validados; verificação de e-mail e autenticação não podem ser presumidas pelo provisionamento.
- **FR-007**: testes automatizados DEVEM comprovar atomicidade, repetição/conflitos, múltiplas pousadas, escopo e estados de acesso em armazenamento real.

### Key Entities

Empresa: identidade, nome/slug, estado e concessão de piloto. Usuário: identidade global, nome/e-mail e estado de verificação. Vínculo: usuário/empresa, papel e estado. Pousada: identidade, empresa, nome/slug e fuso. Contexto: IDs consistentes de usuário, vínculo, empresa e pousada opcional.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: a mesma operação executada duas vezes mantém exatamente uma empresa, um vínculo proprietário e o conjunto esperado de pousadas.
- **SC-002**: dois provisionamentos equivalentes concorrentes retornam identidades consistentes sem duplicação.
- **SC-003**: todos os cenários de escopo incompatível e suspensão especificados são recusados sem alterar dados.
- **SC-004**: testes e checks do incremento passam em armazenamento real, sem criar login, trial ou assinatura fictícios.

## Assumptions

Operador da CLI possui acesso administrativo ao ambiente; o comando não é exposto pela API. O usuário delegou decisões e as revisará depois. IMP-004 fornece autenticação, convites e transferência de proprietário; IMP-005 fornecerá o histórico transversal completo de auditoria. A concessão inicial já precisa manter sua autoria e data.
