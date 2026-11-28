> **Nota de vigência (2026-10-28):** este artefato registra o desenho e a evidência históricos de IMP-002. O contrato Unit of Work foi substituído pelas decisões BASE-029–031 em [DECISIONS.md](../../../docs/DECISIONS.md): transação na dependência HTTP ou `sessions.begin()` por operação CLI/worker, sem Unit of Work/Container. Consulte também [DESIGN.md](../../../docs/DESIGN.md) para a arquitetura atual.

# Feature Specification: IMP-002 — Persistência e transações

**Feature Branch**: `implementation/imp-002`
**Created**: 2026-10-26
**Status**: Ready for implementation
**Input**: implementar IMP-002 depois do IMP-001 integrado; transações explícitas e verificadas em banco real.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Confirmar ou desfazer uma operação inteira (Priority: P1)

Como desenvolvedor de casos de uso, quero delimitar uma unidade de trabalho para confirmar alterações juntas ou desfazê-las em uma falha.

**Why this priority**: operações futuras dependem de atomicidade confiável.
**Independent Test**: gravar dados de prova, confirmar, provocar exceção e sair sem confirmar; verificar visibilidade em outra operação.
**Acceptance Scenarios**:
1. **Given** alterações pendentes, **When** confirmo explicitamente, **Then** todas se tornam visíveis após a conclusão.
2. **Given** alterações pendentes, **When** ocorre falha ou saio sem confirmar, **Then** nenhuma persiste e recursos são liberados.
3. **Given** operações concorrentes, **When** cada uma é executada, **Then** seus recursos transacionais são independentes.

### User Story 2 - Preparar e verificar a persistência (Priority: P2)

Como operador, quero preparar o armazenamento e distinguir processo vivo de serviço pronto para persistir.

**Why this priority**: falhas de infraestrutura precisam ser visíveis sem expor configuração sensível.
**Independent Test**: executar a preparação em base limpa e consultar prontidão com armazenamento disponível e indisponível.
**Acceptance Scenarios**:
1. **Given** uma base limpa configurada, **When** preparo suas versões, **Then** o processo termina de forma reproduzível.
2. **Given** banco configurado e acessível, **When** consulto prontidão, **Then** obtenho sucesso; se faltar ou falhar a conexão, obtenho indisponibilidade segura.
3. **Given** conexão indisponível, **When** consulto saúde do processo, **Then** ela continua independente do banco.

### User Story 3 - Montar e verificar operações fora de requisições (Priority: P3)

Como mantenedor, quero compor dependências explicitamente e executar testes e operações sem depender de uma sessão web.

**Why this priority**: CLI, worker e próximos módulos precisam reutilizar os contratos.
**Independent Test**: montar a factory transacional diretamente e executar os testes de integração e checks de arquitetura.
**Acceptance Scenarios**:
1. **Given** uma factory configurada, **When** crio duas unidades de trabalho, **Then** elas possuem sessões diferentes e seus recursos são encerrados.
2. **Given** o pacote, **When** executo suas verificações, **Then** contratos de domínio continuam livres de frameworks e os checks passam.

### Edge Cases

- Confirmar antes de entrar, confirmar duas vezes ou reutilizar incorretamente a mesma unidade gera erro claro de uso.
- Falha durante commit também exige rollback/encerramento.
- Credenciais e URLs não aparecem em respostas de indisponibilidade ou validação.
- Testes destrutivos usam somente banco explicitamente identificado como teste.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: toda unidade DEVE ter início/fim explícitos, confirmação manual, rollback em falha/ausência de confirmação e liberação garantida.
- **FR-002**: operações DEVEM usar sessões novas e independentes; uma sessão não é compartilhada entre tasks concorrentes.
- **FR-003**: a aplicação DEVE compartilhar recursos de conexão por processo e encerrá-los no shutdown.
- **FR-004**: a preparação e evolução do armazenamento DEVE usar um histórico versionado reproduzível, sem antecipar tabelas de negócio futuras.
- **FR-005**: o operador DEVE consultar prontidão separada da saúde do processo, com falha segura e espera limitada.
- **FR-006**: os contratos DEVEM permanecer puros e permitir composição fora do transporte web.
- **FR-007**: configuração inválida DEVE falhar com mensagem segura; integração e arquitetura DEVEM ter testes automatizados relevantes.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% dos cenários de confirmação/rollback especificados são demonstrados em armazenamento real.
- **SC-002**: nenhuma escrita não confirmada permanece visível em outra operação após a saída.
- **SC-003**: prontidão indisponível é respondida em até cinco segundos no cenário de teste, sem dados de conexão na resposta.
- **SC-004**: preparação de base limpa e todos os checks documentados passam.

## Assumptions

IMP-001 está integrado. O operador fornece a configuração do banco. Este incremento não cria empresas, autenticação, repositórios genéricos ou recursos de IA. Testes usam somente dados sintéticos e base dedicada.
