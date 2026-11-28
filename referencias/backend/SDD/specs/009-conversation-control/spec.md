# Feature Specification: IMP-009 — Histórico e controle humano

**Feature Branch**: `work` (diretório de feature independente da branch).
**Created**: 2026-10-28. **Status**: Especificado para implementação.
**Input**: Executar IMP-009 do roadmap após IMP-008 integrado, conforme autorização do responsável para o loop Spec Kit com agentes Luna/max e revisão do orquestrador.
**Fontes**: ../docs/roadmap.md IMP-009; REQUIREMENTS RF-019, RF-034–036, RF-038–040 e CA-001/007/008; DESIGN §10; schemas §§6–7/13. O backend continua na raiz acima de SDD/.

## User Scenarios & Testing

### User Story 1 — Histórico confiável de entrada (Priority: P1)

A equipe consulta contatos e mensagens efetivamente recebidas no WhatsApp, preservando a origem, a ordem e o isolamento da empresa.

**Why this priority**: disponibilizar o backlog durável do IMP-008 sem duplicar ou perder mensagens.
**Independent Test**: receber um webhook autenticado, consumir a entrada e consultar o histórico com login real; repetir entrada e consumo sem duplicação.

**Acceptance Scenarios**:

1. **Given** evento de WhatsApp recebido e autenticado, **When** consumido, **Then** cria ou encontra contato/identidade/conversa e grava mensagem junto da conclusão da entrada.
2. **Given** repetição ou dois consumidores, **When** processam, **Then** somente uma mensagem lógica e uma sequência são produzidas.
3. **Given** falha após gravar mensagem, **When** a operação falha, **Then** o histórico e a conclusão da entrada revertem juntos e podem ser retomados.
4. **Given** mensagens de identidades/canais diferentes com nomes semelhantes, **When** recebidas, **Then** não mescla contatos por semelhança.
5. **Given** contato/canal/período/responsável/situação selecionados, **When** um membro autorizado lista a caixa e o histórico, **Then** pagina em ordem estável apenas dados do tenant autorizado.

### User Story 2 — Controle humano concorrente (Priority: P1)

Um atendente assume, transfere, devolve ou encerra o atendimento com responsável visível e sem sobrescrever outro atendente.

**Why this priority**: dar à equipe controle efetivo antes de implementar envios ou agentes.
**Independent Test**: dois atendentes disputam a mesma versão; uma operação vence e a outra recebe conflito; a devolução mantém todo o histórico.

**Acceptance Scenarios**:

1. **Given** conversa aberta sem responsável humano, **When** um atendente assume, **Then** modo humano, responsável, versão e evento/auditoria são confirmados juntos.
2. **Given** duas tentativas concorrentes ou versão antiga, **When** assumem/alteram, **Then** não há tomada silenciosa do controle.
3. **Given** conversa humana, **When** o responsável ou gestor transfere a membro autorizado, **Then** preserva histórico e registra origem/destino; destinatário alheio/inativo é recusado.
4. **Given** conversa humana, **When** devolvida explicitamente, **Then** fica em modo IA com nova versão e histórico atualizado; isso não envia resposta nem executa agente por si só.
5. **Given** despacho anterior mantendo a exclusão compartilhada, **When** alguém tenta assumir, **Then** a confirmação só pode ocorrer depois de obter exclusão e commit; versão antiga não autoriza despacho posterior.

### User Story 3 — Pendências e notas privadas (Priority: P2)

A equipe encaminha situações que exigem humano, vê a pendência e registra notas internas sem enviar seu conteúdo ao hóspede.

**Why this priority**: oferecer continuidade e rastreabilidade durante o trabalho humano.
**Independent Test**: abrir pendência com motivo, receber nova mensagem, assumir e resolver; consultar notificação interna e provar que nota não pode ser saída externa.

**Acceptance Scenarios**:

1. **Given** encaminhamento autorizado, **When** registrado, **Then** conversa aguarda humano e mostra motivo, destinatário quando indicado e notificação interna aos responsáveis elegíveis.
2. **Given** pendência ativa, **When** chega mensagem nova, **Then** atualiza a mesma pendência, sem retomar negociação automática ou duplicar notificações lógicas.
3. **Given** uma nota interna com chave do cliente, **When** repetida, **Then** existe uma única nota; reutilizar a chave com conteúdo diferente produz conflito.
4. **Given** nota interna, **When** consultado seu contrato, **Then** tem origem interna e nenhuma elegibilidade para despacho ao provedor.
5. **Given** encerramento/devolução, **When** concluído, **Then** resolve a pendência de forma auditada, preservando histórico.

### User Story 4 — Reabertura explícita e operação recuperável (Priority: P2)

A empresa define a política de reabertura e a operação consegue diagnosticar entradas adiadas ou inválidas.

**Why this priority**: evitar retomada automática imprevista e backlog preso em uma entrada problemática.
**Independent Test**: encerrar conversa, receber nova mensagem sob cada política e verificar modo/versão; uma entrada inelegível não bloqueia outra elegível.

**Acceptance Scenarios**:

1. **Given** conversa encerrada, **When** chega mensagem nova, **Then** reabre o mesmo histórico conforme política explícita do tenant e incrementa controle.
2. **Given** política não configurada, **When** reabre, **Then** aguarda humano pelo padrão provisório documentado; gestor pode escolher retomada IA explicitamente.
3. **Given** tenant temporariamente inelegível, **When** o consumidor executa, **Then** adia a entrada de forma visível e recuperável, sem ativar atendimento ou impedir outros tenants.
4. **Given** entrada inválida ou falhas repetidas, **When** tratada, **Then** há estado/código seguro para inspeção, sem expor mensagem/telefone/segredo em logs ou saída administrativa.

### Edge Cases

- Reconexão/desconexão após recebimento válido, canais compartilhados sem pousada definida, empresas com mais de uma unidade.
- Novas mensagens em modo humano/aguardando, usuário desativado durante espera de lock e responsável removido.
- Cancelamento/queda de processo enquanto mantém mutex; locks precisam ser liberados e não contaminar o pool.
- Anexos recebidos são referências privadas, não documentos publicados; não baixar URLs externas neste incremento.
- Nenhum agente, mensagem externa, reserva ou cobrança existe por assumir/devolver/encaminhar neste pacote.

## Requirements

### Functional Requirements

- **FR-001**: Consumir somente entradas autenticadas, normalizadas e resolvidas de WhatsApp; quarentena não participa.
- **FR-002**: Gravar contato, identidade verificada pelo evento, conversa, mensagem e conclusão da entrada atomicamente, com deduplicação estável mesmo após reconexão.
- **FR-003**: Manter uma conversa por identidade do canal e reabrir seu histórico, sem unir identidades por nome/telefone fora do vínculo autenticado.
- **FR-004**: Manter sequência crescente e paginação estável do histórico; preservar origem do cliente, membro e nota, preparando distinção de agente/ferramenta para seus incrementos.
- **FR-005**: Autorizar caixa/histórico/ações por tenant e membro ativo/verificado com permissão; listar com filtros por canal, estado, modo, responsável, contato e período.
- **FR-006**: Separar modo IA/aguardando humano/humano de situação aberta/encerrada; manter responsável humano válido e versão de controle positiva.
- **FR-007**: Assumir, transferir, devolver, encaminhar, encerrar e reabrir são operações explícitas, com versão esperada e conflito seguro em disputa.
- **FR-008**: Trocar controle e registrar evento/auditoria na mesma transação, revalidando permissões atuais depois da exclusão concorrente.
- **FR-009**: Serializar mudanças de controle e despacho pelo mesmo mecanismo entre processos; confirmar controle só depois de exclusão e commit, invalidando intenções de versões anteriores.
- **FR-010**: Disponibilizar contratos tipados de leitura de controle/histórico e exclusão para o dispatcher e agente futuros; não implementar envio ou execução de IA agora.
- **FR-011**: Notas internas são idempotentes por chave e nunca elegíveis a envio externo; conteúdo não aparece em auditoria/logs.
- **FR-012**: Encaminhamento mantém uma pendência ativa por conversa, com motivo, destinatário autorizado e atualização por mensagens novas; estado aguardando bloqueia continuidade automática.
- **FR-013**: Notificações deste incremento são internas, restritas a destinatários autorizados e rastreáveis, distintas de envio ao cliente ou aviso externo da equipe.
- **FR-014**: Política de reabertura por tenant é explícita, versionada e gerida por gestor autorizado; padrão provisório é aguardar humano, com retomada IA somente configurada/solicitada explicitamente.
- **FR-015**: Desconectar canal não apaga mensagem já autenticada; preservar histórico sem habilitar resposta automática por uma conexão inelegível.
- **FR-016**: Adiar inelegibilidade transitória e isolar falhas permanentes de forma durável, sem starvation do restante do backlog; falha antes do commit permite retomada segura.
- **FR-017**: Referências de mídia recebidas permanecem privadas e não viram arquivo/documento publicado; a API não expõe URL de provedor nem baixa conteúdo externo neste pacote.
- **FR-018**: Operação administrativa informa contagens/IDs/estados/códigos seguros e encerra corretamente; segredos e conteúdo de cliente não são impressos.

### Key Entities

Contato; identidade no canal; conversa; mensagem/nota; evento de controle; pendência humana; notificação interna; política de reabertura; entrada durável autenticada.

## Success Criteria

- **SC-001**: Zero duplicação lógica no histórico nos testes de repetição, concorrência e rollback.
- **SC-002**: Zero acesso ou atribuição entre tenants e zero transferência a membro inelegível nos cenários verificados.
- **SC-003**: Duas tentativas na mesma versão produzem um único vencedor, com responsável/versão/evento coerentes.
- **SC-004**: Mutex compartilhado entre sessões/processos impede confirmar controle durante despacho protegido; cancelamento/encerramento libera a exclusão para uso posterior.
- **SC-005**: Nota nunca tem contrato de saída externa e retomada/reabertura preservam o histórico completo.
- **SC-006**: Uma entrada adiada/inválida não impede a elegível seguinte e estados administrativos não vazam dados privados.

## Assumptions and scope

- Permissões fixas: owner/manager/attendant leem e atendem; finance não recebe acesso à conversa pelo papel financeiro. Owner/manager gerem a política do tenant. Um atendente só altera atendimento de outro por transferência explícita autorizada; gestores podem administrar responsáveis.
- A identidade autenticada confirma somente a origem no canal. Não comprova identidade civil, titularidade de telefone fora do canal nem autoriza merge entre canais.
- Novas conversas elegíveis começam com intenção de modo IA; nenhum runtime está implementado. Reabertura padrão aguarda humano. Política é provisória para DP-014 e fica registrada para revisão do responsável, sem afirmar escolha comercial do cliente.
- Canal pode atender empresa sem pousada escolhida. O evento v1 não captura a pousada no recebimento; este incremento não cria uma atribuição histórica de pousada na conversa a partir da configuração atual. Não inferir unidade nem decidir reservas por conta própria.
- Notificação externa à equipe e aviso ao cliente precisam de IMP-010/016 e política real de destino. Não criar outbox sem handler nem alegar que foram enviados.
- Testes de casos/domínio, PostgreSQL real para atomicidade/FKs/locks/corridas e um fluxo HTTP/consumidor real são obrigatórios. Sem chamadas externas ou credenciais reais.
