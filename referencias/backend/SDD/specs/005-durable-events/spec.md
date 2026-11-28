# Feature Specification: Processamento durável — IMP-005

**Feature Branch**: `005-durable-events` (contexto Spec Kit; implementação na raiz do repositório)
**Created**: 2026-10-28
**Status**: Ready for implementation
**Input**: IMP-005 de docs/roadmap.md; RF-002/003/058/060/061. Continuação autônoma autorizada pelo responsável.

## User Scenarios & Testing

### User Story 1 — Trabalho confirmado sobrevive a reinício (Priority: P1)

Como operador, preciso que trabalho confirmado seja recuperado depois de uma queda, sem perder a mudança que o originou nem produzir efeito antes de sua confirmação.

**Why this priority**: fecha a base necessária ao piloto e elimina a dependência da memória da API.
**Independent Test**: confirmar uma operação, encerrar seu processo e processar o trabalho em outro; abortar outra operação e comprovar ausência tanto de mudança quanto de trabalho.

**Acceptance Scenarios**:
1. **Given** operação confirmada, **When** o processo reinicia, **Then** o trabalho continua pendente e pode concluir.
2. **Given** operação abortada, **When** o processamento é executado, **Then** nenhum efeito dessa operação acontece.
3. **Given** dois consumidores, **When** disputam o mesmo trabalho, **Then** somente o dono atual da tentativa pode concluir ou renovar sua posse.

### User Story 2 — Falhas, retomadas e incerteza ficam identificáveis (Priority: P1)

Como operador, preciso recuperar trabalhos abandonados, limitar novas tentativas e identificar falha ou resultado incerto sem repetir cegamente efeitos.

**Why this priority**: recuperar trabalho sem controle pode duplicar mensagens e operações comerciais futuras.
**Independent Test**: abandonar uma tentativa, avançar o relógio, retomar com nova posse e recusar a conclusão antiga; simular efeito sem idempotência e comprovar estado incerto sem novo disparo.

**Acceptance Scenarios**:
1. **Given** posse vencida de trabalho repetível com segurança, **When** outro consumidor assume, **Then** recebe uma identidade de tentativa nova.
2. **Given** falhas conhecidas repetíveis, **When** o limite é atingido, **Then** o trabalho fica em falha terminal visível.
3. **Given** envio de resultado desconhecido, **When** há timeout ou perda do consumidor, **Then** exige revisão e não é reenviado automaticamente.
4. **Given** evento externo repetido, **When** é aceito novamente com o mesmo conteúdo, **Then** sua identidade lógica e seus efeitos não se duplicam; conteúdo divergente é conflito.

### User Story 3 — Links de acesso são entregues com estado atual (Priority: P1)

Como destinatário, preciso receber links de acesso/convite somente depois de sua confirmação, com entrega recuperável e sem enviar links já revogados ou expirados.

**Why this priority**: aplica o processamento durável a um fluxo real existente.
**Independent Test**: solicitar um link, reiniciar a API, executar o processador e verificar a mensagem privada; revogar/expirar outro link antes do processamento e verificar supressão.

**Acceptance Scenarios**:
1. **Given** pedido válido, **When** o processador trabalha depois da confirmação, **Then** envia a mensagem uma vez logicamente e mantém seu conteúdo privado.
2. **Given** novo pedido que revoga link anterior, **When** a fila é drenada, **Then** o link antigo é cancelado.
3. **Given** convite de tenant suspenso ou revogado, **When** é processado, **Then** não é enviado.
4. **Given** contato desconhecido, **When** pede ativação ou recuperação, **Then** recebe a mesma resposta genérica, sem criar conta ou expor existência.

### User Story 4 — Uso e histórico não inflam em retentativas (Priority: P2)

Como operador, preciso de histórico e medidas de efeitos lógicos corretos, distintos da contagem técnica de tentativas.

**Why this priority**: prepara indicadores confiáveis e diagnóstico sem antecipar relatórios futuros.
**Independent Test**: registrar o mesmo fato e medida repetidamente e verificar uma medida lógica; concluir com token vencido e verificar ausência de medidas novas.

**Acceptance Scenarios**:
1. **Given** mesma identidade de consumo, **When** é registrada novamente, **Then** não soma duas vezes e não aceita quantidade divergente.
2. **Given** falha terminal, **When** é observada novamente, **Then** o histórico sanitizado não se duplica.
3. **Given** tenant desconhecido em evento externo, **When** é recebido, **Then** permanece em quarentena e não dispara trabalho de negócio.

### Edge Cases

- Queda na última tentativa; relógio no limite exato do lease; renovação e conclusão pelo dono antigo.
- Eventos globais de identidade sem tenant; chave repetida com payload ou tenant divergente.
- Chave de cifragem ausente/incorreta; troca de chave com mensagens pendentes; payload trocado entre eventos.
- SMTP sem confirmação de resultado; arquivo local gravado antes de queda; tipo de evento sem handler.
- Encerramento gracioso durante espera ou processamento; evento com contexto revogado antes do envio.

## Requirements

### Functional Requirements

- **FR-001**: Persistir intenção e mudança relacional atomicamente, sem execução antes da confirmação.
- **FR-002**: Reivindicar trabalho com posse temporária e identidade de tentativa exclusiva; concluir/renovar somente enquanto a posse atual estiver válida.
- **FR-003**: Retomar trabalho repetível abandonado, aplicar atraso progressivo, limite de tentativas e estado terminal visível.
- **FR-004**: Distinguir resultado incerto de falha conhecida; não repetir automaticamente efeito sem garantia de idempotência após possível execução.
- **FR-005**: Deduplicar intenção por tenant/chave, inclusive eventos globais; conteúdo divergente para a mesma identidade é conflito.
- **FR-006**: Receber eventos externos somente a partir de chamador autenticado pelo futuro adapter; deduplicar por provedor/ambiente/escopo/ID e manter tenant não resolvido em quarentena. Nenhum webhook público é criado neste pacote.
- **FR-007**: Persistir medidas de uso com quantidade/custo conhecido e chave lógica idempotente, atomicamente com o fato correspondente.
- **FR-008**: Reutilizar a auditoria existente e registrar falhas terminais/certeza desconhecida sem credenciais, endereço, conteúdo de mensagem ou exceção bruta.
- **FR-009**: Executar o processador independentemente da API, com inspeção administrativa sanitizada de fila e falhas.
- **FR-010**: Migrar entregas de ativação/recuperação/convites existentes para trabalho durável e preservar respostas HTTP genéricas e JWT Bearer.
- **FR-011**: Revalidar validade/revogação do link, conta e, para convites, tenant/contexto antes de enviar; cancelar trabalho obsoleto.
- **FR-012**: Proteger conteúdo privado de links persistidos, não registrá-lo em logs/repr/inspeção e autenticar sua associação ao evento.
- **FR-013**: Oferecer execução única, execução contínua e parada limpa com recursos encerrados, sem compartilhar sessão entre tarefas.

### Key Entities

- **Evento de saída**: tenant opcional para identidade global, tipo, agregado, chave lógica, conteúdo privado, correlação, estado, prazos, tentativas e posse.
- **Evento recebido**: identidade do provedor, conteúdo sanitizado/hash, tenant resolvido ou quarentena e estado de consumo.
- **Medida de uso**: tenant, métrica, quantidade, instante, origem e estimativa monetária opcional identificada.
- **Registro de auditoria**: evento imutável já existente; registra fato confirmado ou falha/resultado incerto sem segredos.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Todos os cenários de queda após confirmação recuperam o trabalho; operações abortadas produzem zero trabalhos elegíveis.
- **SC-002**: Duas execuções concorrentes têm zero conclusões ou renovações aceitas pelo dono anterior após retomada.
- **SC-003**: Repetir dez vezes uma medida/evento lógico mantém um registro e a quantidade original.
- **SC-004**: Zero tokens, senhas, destinatários ou corpos privados em logs/erros/inspeção administrativa nos cenários verificados.
- **SC-005**: Links obsoletos e operações incertas sem idempotência produzem zero novos envios automáticos.

## Assumptions

- IMP-001–004 estão integrados. Este pacote habilita G0, sem implementar canais, pagamentos, catálogo ou relatórios futuros.
- A inspeção é comando administrativo local; não concede acesso de suporte nem cria endpoint global público.
- Entrega ao provedor não garante leitura pelo destinatário. SMTP não oferece entrega exatamente uma vez; incerteza permanece explícita para revisão/reenvio consciente por nova solicitação.
- Defaults operacionais e chaves são registrados em DECISIONS.md, sem fixar políticas comerciais ou retenção de produção.
- Verificação obrigatória: unitários de invariantes/worker e integração real PostgreSQL de atomicidade, disputas, retomada, deduplicação e migrations; SMTP somente com doubles neste ambiente.
