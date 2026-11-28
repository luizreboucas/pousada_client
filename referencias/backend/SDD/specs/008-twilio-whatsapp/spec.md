# Feature Specification: WhatsApp pela Twilio — IMP-008

**Feature Branch**: `work` (contexto independente `008-twilio-whatsapp`)
**Created**: 2026-10-28
**Status**: Ready for planning
**Input**: roadmap IMP-008, RF-013–018, CA-001/017, RN-001; IMP-004/005 publicados. Provedor definido pelo responsável em BASE-047. Frontend separado.

## User Scenarios & Testing

### User Story 1 — Configurar e consultar um canal (Priority: P1)

Como proprietário/gestor, preciso cadastrar meu número WhatsApp e acompanhar o que está configurado e o que falta verificar.

**Why this priority**: recebimento precisa de conexão pertencente a uma única empresa.
**Independent Test**: configurar número com credencial disponibilizada pelo operador; consultar estado e negar configuração por outra empresa.

**Acceptance Scenarios**:
1. **Given** gestor verificado de empresa ativa, **When** configura número e credencial autorizada para sua empresa, **Then** vê provedor, identidade, endereço de recebimento e estado de verificação, sem segredo exposto.
2. **Given** atendente ou usuário de outra empresa, **When** tenta alterar conexão, **Then** não altera estado ou credencial.
3. **Given** identidade externa já reivindicada por conexão ativa, **When** tenta configurá-la novamente, **Then** recebe conflito sem roubar o vínculo.
4. **Given** apenas configuração ou recebimento validado, **When** consulta estado, **Then** não anuncia conexão completamente testada sem comprovar envio.

### User Story 2 — Receber mensagem autêntica de forma durável (Priority: P1)

Como operador, preciso que a mensagem recebida permaneça guardada para atendimento, mesmo após reinício.

**Why this priority**: mensagem não pode ser perdida após confirmar recebimento.
**Independent Test**: receber evento autenticado de teste e comprovar vínculo/persistência antes da confirmação.

**Acceptance Scenarios**:
1. **Given** evento autêntico do número configurado, **When** recebido, **Then** persiste mensagem normalizada com origem verificável antes de confirmar recebimento.
2. **Given** autenticação inválida ou conta/destinatário incompatíveis, **When** recebido, **Then** não cria atendimento nem valida a conexão.
3. **Given** falha de persistência ou confirmação, **When** termina recebimento, **Then** não responde sucesso.
4. **Given** mensagem com mídias, **When** recebida, **Then** preserva referências/tipos ordenados, sem buscar anexos externos.

### User Story 3 — Repetição segura e estados atuais (Priority: P2)

Como operador, preciso evitar duplicação e impedir que conexão desconectada ou empresa suspensa continuem gerando atendimento novo.

**Why this priority**: provedores repetem eventos e conexões mudam.
**Independent Test**: repetir evento, desconectar e repetir; conferir um só recebimento lógico e histórico preservado.

**Acceptance Scenarios**:
1. **Given** mesmo evento repetido ou concorrente, **When** recebido novamente, **Then** confirmação repetível não duplica mensagem, consumo ou auditoria lógica.
2. **Given** identificador repetido com outro conteúdo, **When** recebido, **Then** não sobrescreve mensagem nem atribui a outra empresa.
3. **Given** mensagem nova autêntica de conexão desconectada ou empresa inativa, **When** recebida, **Then** fica em quarentena exclusiva do backend sem atendimento; repetição já guardada continua idempotente.
4. **Given** reconexão com nova configuração, **When** confirmada, **Then** preserva canal lógico e conexões/eventos anteriores sem reenviar histórico.

### Edge Cases

- Conta do fornecedor com vários números/empresas; autenticar origem antes do roteamento.
- Host/proxy adulterados, assinatura de outro endereço, parâmetros repetidos, formulário inválido/excessivo.
- Concorrência entre recepção, suspensão, desconexão, configuração e reivindicação por empresas distintas.
- Mensagem vazia/Unicode, mídia sem conteúdo local, reinício e rotação de credencial.
- Conta/número ainda não habilitados; não prometer coexistência com aplicativo, migração ou histórico anterior.

## Requirements

### Functional Requirements

- **FR-001**: Configurar/consultar canais WhatsApp pela Twilio por empresa, com pousada opcional e contexto atual validado.
- **FR-002**: Gestão somente por owner/manager; outros membros ativos verificados consultam estado sem credenciais. Isolar todas as operações por empresa.
- **FR-003**: Usar referências protegidas a credenciais disponibilizadas pelo operador e vinculadas à empresa; não aceitar/expor tokens na configuração HTTP, respostas, logs ou auditoria.
- **FR-004**: Uma identidade externa ativa no escopo fornecedor/ambiente/conta/número resolve uma única empresa, inclusive sob concorrência.
- **FR-005**: Autenticar origem e vincular conta/número/conexão antes de persistir evento elegível; roteamento vem da configuração do servidor.
- **FR-006**: Guardar evento normalizado/estável antes da confirmação, com remetente/destinatário/conteúdo e mídias ordenadas sem download.
- **FR-007**: Repetição equivalente não duplica evento, consumo ou auditoria lógica; mesmo identificador com conteúdo diferente é conflito.
- **FR-008**: Quarentenar mensagem nova autenticada sem elegibilidade atual, sem usuários/agentes ou transferência automática de eventos anteriores.
- **FR-009**: Desconectar/substituir configuração preservando histórico e impedindo novo trabalho elegível da conexão anterior.
- **FR-010**: Expor estado/última comprovação de recebimento; distinguir configuração/verificação parcial/conexão completamente testada e não prometer envio/entrega sem prova.
- **FR-011**: Disponibilizar contrato estável e backlog durável para conversas; não executar agentes ou criar conversas neste incremento.
- **FR-012**: Recusar solicitações inválidas/excessivas com erro seguro/correlação e confirmar sucesso após a persistência concluída.
- **FR-013**: Auditar configuração/desconexão/recebimento elegível com autoria/empresa aplicáveis e consumo lógico idempotente.

### Key Entities

- **Canal lógico**: empresa, pousada opcional, nome/número, estado e identidade estável.
- **Conexão**: histórico, fornecedor/ambiente/conta/número, referência protegida e datas de comprovação/desconexão.
- **Mensagem recebida**: identidade externa, origem/conexão, conteúdo normalizado e referências de mídias duráveis.
- **Quarentena**: evento autenticado inelegível, restrito ao backend sem execução automática.

## Success Criteria

- **SC-001**: Zero configurações/mensagens expostas entre empresas nos cenários de identidade conhecida.
- **SC-002**: Repetições verificadas geram um recebimento e um consumo lógico.
- **SC-003**: Toda confirmação positiva de mensagem nova corresponde a evento persistido; falha de confirmação nunca retorna sucesso.
- **SC-004**: Todos os eventos inválidos verificados não iniciam atendimento nem validam conexão.
- **SC-005**: Desconexão/reconfiguração preservam eventos anteriores; mensagem nova inelegível fica em quarentena.

## Assumptions and scope

- Twilio foi escolhida explicitamente. Operador disponibiliza credenciais/número habilitado; não contratar, conectar conta externa ou enviar mensagens reais nesta execução.
- Owner/manager gerem canais como default técnico delegado. Pousada opcional; seleção operacional em canal compartilhado continua DP-006, sem inferência pelo número.
- Configuração/recepção pertencem a008; conversas a009 e envio/despacho/verificação de envio a010. Até comprovar envio, recebimento é verificação parcial; o teste completo de RF-013 abrange esses pacotes.
- Backlog aguarda consumidor de conversas. Sem handler fictício que descarte mensagens nem IA antecipada.
- Testes contratuais com credenciais sintéticas; PostgreSQL real para integridade/dedup/concorrência/rollback. Doubles não comprovam integração externa.
- Coexistência com aplicativo/migração/histórico anterior são capacidades não verificadas e devem ser apresentadas assim.
