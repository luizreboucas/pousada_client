# Feature Specification: IMP-010-A — Texto e despacho seguro

**Feature Branch**: `work`; diretório de feature independente da branch.
**Created**: 2026-10-28. **Status**: Implementado e verificado em29/10/2026; publicado em main no commit f245c49.
**Input**: Continuação autônoma do roadmap com agentes Luna/max e revisão do orquestrador. IMP-009 integrado em18821d4.
**Fontes**: docs/roadmap.md IMP-010; REQUIREMENTS RF-016–018, RF-035, RF-037–040, RF-058; DESIGN §§10/14; schemas §§6–7/12.

Este incremento entrega texto e callbacks. IMP-010-B entrega anexos, publicação temporária para o provedor e acesso autorizado às mídias recebidas. O pacote IMP-010 só conclui depois de ambos; não liberar seu aceite completo por esta subfeature. O backend continua na raiz acima de SDD/.

## User Scenarios & Testing

### User Story 1 — Responder como atendente responsável (Priority: P1)

O atendente envia uma resposta de texto pela conversa que assumiu e acompanha o estado real do envio.

**Why this priority**: completar o atendimento humano de IMP-009.
**Independent Test**: login real, assumir conversa, enfileirar texto e consultar histórico antes/depois de um provedor sintético responder.

**Acceptance Scenarios**:

1. **Given** atendente responsável e conversa humana aberta, **When** envia texto com versão e chave de cliente, **Then** grava mensagem e trabalho de envio juntos, retornando estado na fila.
2. **Given** repetição da mesma chave e conteúdo, **When** tenta novamente, **Then** devolve a mesma mensagem; chave reaproveitada com conteúdo diferente conflita.
3. **Given** outro responsável, conta sem permissão, conversa encerrada ou versão antiga, **When** solicita novo envio, **Then** recusa sem produzir trabalho externo.
4. **Given** conexão atual elegível com recepção comprovada, **When** o provedor aceita o primeiro envio, **Then** registra prova de saída e só então pode considerar o canal conectado nos dois sentidos.

### User Story 2 — Despacho serializado com controle humano (Priority: P1)

A equipe tem garantia de que mudanças de controle impedem iniciar envios automáticos preparados em versões anteriores.

**Why this priority**: controle humano precisa acompanhar o primeiro mecanismo de envio real.
**Independent Test**: disputar uma intenção automática sintética e assumir em sessões independentes; nenhuma chamada nova inicia depois da confirmação humana.

**Acceptance Scenarios**:

1. **Given** intenção preparada com versão observada, **When** o controle muda antes do despacho, **Then** cancela o trabalho sem chamar o provedor.
2. **Given** despacho protegido já iniciado, **When** alguém tenta assumir, **Then** não confirma até obter exclusão e commit, e o envio iniciado permanece rastreável.
3. **Given** permissão, tenant ou conexão revogados depois de enfileirar, **When** o worker despacha, **Then** recusa antes do efeito externo.
4. **Given** resposta de texto, **When** despachada, **Then** não confirma reserva, pagamento ou outra ação comercial.

### User Story 3 — Aceitação, entrega e resultado incerto (Priority: P1)

O atendente distingue fila local, aceitação do provedor, entrega, falha e resultado incerto.

**Why this priority**: impedir exibir entrega falsa ou duplicar uma mensagem após falha.
**Independent Test**: simular aceitação, rejeição conhecida, timeout e crash; consultar histórico e repetir processamento sem repetir efeito possível.

**Acceptance Scenarios**:

1. **Given** provedor retorna identificador válido, **When** registra o resultado, **Then** mostra aceitação, sem declarar entregue antes da prova correspondente.
2. **Given** rejeição conhecida, **When** concluída, **Then** apresenta falha com motivo seguro.
3. **Given** timeout, cancelamento após iniciar o envio ou perda de processo, **When** não há prova de resultado, **Then** mostra incerteza e não reenvia automaticamente.
4. **Given** prova de entrega chega antes da resposta do envio, **When** o worker conclui, **Then** preserva a prova sem regredir o estado.
5. **Given** lease de trabalho com possível efeito externo expira, **When** é recuperada, **Then** o histórico mostra incerteza mesmo sem nova execução do handler.

### User Story 4 — Atualizações autenticadas do provedor (Priority: P2)

Atualizações de entrega são aplicadas à mensagem correta, sem confiar na ordem de chegada nem em parâmetros de tenant fornecidos pelo cliente.

**Why this priority**: conciliar a aceitação com o estado posterior do canal.
**Independent Test**: callbacks assinados sintéticos repetidos, fora de ordem e de outra conta/conexão.

**Acceptance Scenarios**:

1. **Given** callback autenticado e vinculado à mensagem/tentativa/conta, **When** recebido, **Then** grava evento e estado atomicamente antes de confirmar.
2. **Given** callback repetido ou anterior, **When** recebido, **Then** não duplica uso/auditoria lógica nem regride estado comprovado.
3. **Given** assinatura inválida ou vínculo incompatível, **When** recebido, **Then** não altera o atendimento de outra empresa.
4. **Given** provas terminais contraditórias, **When** recebidas, **Then** mantém a contradição visível para conciliação, sem declarar sucesso por ordem de chegada nem reenviar.

### Edge Cases

- Callback chega antes da resposta do POST; conexão foi desconectada/reconfigurada durante o I/O.
- Nota interna usa chave semelhante à de envio; nunca vira saída externa.
- Retentativa segura antes de efeito difere de repetição após resultado desconhecido.
- Janela de texto livre termina entre a solicitação e o despacho; últimas mensagens outbound/notas não renovam janela inbound.
- Worker de email existente e worker de envio coexistem sem consumir tipos sem handler ou perder os contratos anteriores.

## Requirements

### Functional Requirements

- **FR-001**: Permitir novo texto manual apenas ao responsável atual autorizado da conversa humana aberta, com versão esperada e contexto verificado.
- **FR-002**: Persistir mensagem e outbox atomicamente, usando chave de cliente idempotente e recusando conteúdo divergente.
- **FR-003**: Manter notas internas separadas e inelegíveis para o provedor.
- **FR-004**: Enviar somente pelo canal original e conexão atual elegível, revalidando tenant, permissões, controle e recepção comprovada no despacho.
- **FR-005**: Reutilizar a mesma exclusão entre processos de IMP-009; confirmar controle humano apenas depois de exclusão e commit.
- **FR-006**: Disponibilizar contrato interno de intenção automática com origem/versão/contexto verificáveis, sem endpoint público de automação nem runtime de IA neste incremento.
- **FR-007**: Validar modo/versão novamente dentro da exclusão; cancelar intenções antigas sem efeito externo.
- **FR-008**: Diferenciar fila, envio em andamento, aceitação, entrega, leitura, falha, cancelamento e incerteza conforme provas existentes.
- **FR-009**: Tratar timeout/crash após possível efeito como incerto e impedir retry cego, inclusive quando o worker apenas recupera lease expirada.
- **FR-010**: Callback exige autenticidade e vínculo de conta/ambiente/conexão/mensagem/tentativa; confirma só após persistência e não duplica uso lógico.
- **FR-011**: Tratar repetição/ordem invertida com transições explícitas; contradição terminal exige conciliação visível.
- **FR-012**: Registrar saída comprovada na conexão histórica correta e conectar globalmente somente se ela continuar atual/elegível e tiver ambas as provas.
- **FR-013**: Guardar motivos seguros sem conteúdo, telefone, credencial ou corpo de provedor em erros/logs/auditoria.
- **FR-014**: Aplicar limite técnico de texto e janela inbound configurada, sem aceitar template arbitrário nem prometer capacidade não verificada da conta.
- **FR-015**: Preservar o worker/email existentes, suas transações, retentativas e métricas idempotentes; não publicar trabalho sem handler integrado.
- **FR-016**: Fornecer leitura efetiva explícita de estado para histórico/API, com incerteza da outbox sem SID e prova autenticada de provedor prevalecendo sobre incerteza técnica antiga.

### Key Entities

Mensagem outbound; registro de despacho/tentativa; evento outbox; recibo de provedor; atualização de entrega autenticada; origem de intenção automática; estado efetivo de envio.

## Success Criteria

- **SC-001**: Uma solicitação lógica produz no máximo uma mensagem e um POST com possível efeito, nos cenários de repetição/concorrência/crash testados.
- **SC-002**: Zero despacho novo de versão automática antiga após confirmação humana nos testes concorrentes.
- **SC-003**: Zero acesso ou atualização entre tenants/contas/conexões incompatíveis nos testes de API/callback.
- **SC-004**: Nenhuma aceitação é exibida como entrega sem prova e nenhum resultado incerto causa retry automático.
- **SC-005**: Callback antes do retorno, repetição e inversão de ordem preservam o estado comprovado e o consumo lógico não se duplica.
- **SC-006**: As garantias de IMP-001–009 e o email durável continuam passando na suíte integrada.

## Assumptions and scope

- Estado e despacho automático são contratos reutilizáveis, exercitados com intenções sintéticas. O agente real continua IMP-015/016; ferramentas comerciais permanecem desabilitadas.
- Texto livre inicialmente limitado a 1.600 caracteres e janela técnica provisória de até 24h do inbound mais recente, revalidada no envio. SDK documenta limite de corpo; política atual de WhatsApp/templates da conta precisa de verificação operacional em IMP-018. Fonte primária tentada retornou403 no ambiente; não apresentar a política atual como confirmada por teste externo.
- Templates aprovados, envio fora da janela, anexos e download/publicação temporária de mídia não entram neste incremento. Os itens de mídia permanecem obrigatórios em IMP-010-B, com o pacote pai aberto.
- Mensagens sem SID após resultado desconhecido ficam bloqueadas para retry; callback autenticado pode fornecer prova. Conciliação desconhecida não autoriza inferir entrega a partir de horário, texto ou reconexão.
- Testes obrigatórios: domínio/casos, adapter Twilio async com SDK real e respostas sintéticas, PostgreSQL para atomicidade/locks/crash/estado efetivo, API real com provedor local controlado e callbacks assinados. Sem conta externa, envio real ou contratação de serviços.
