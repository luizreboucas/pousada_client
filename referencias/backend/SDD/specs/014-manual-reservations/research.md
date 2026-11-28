# Research — IMP-014

Data: 2026-11-14; base 43f9047. Pesquisa e revisão pelo mesmo agente, sequencialmente.
Fontes: spec/constitution, REQUIREMENTS/roadmap/DESIGN/schemas e código dos módulos 10/13,
catálogo, tenancy e worker. Versões lidas do uv.lock. Não houve spike de banco ou provedor.

## R1 — Continuidade da base

**Decision**: manter Python 3.12/lock atual, PostgreSQL 17 e módulos existentes. Confirmado
fechamento de012-A(52/52) e012-B(69/69), main8813967 ancestral da atual, convergência e
1182 testes reais no fechamento; regressão posterior de13 passou1257 sem skips.
**Rationale**: o12 não apresenta trabalho restante e14 depende diretamente de10/13.
**Alternatives considered**: reabrir12 ou repetir sua suíte sem mudança não melhora o plano.

## R2 — Operações duráveis, resultado e retry

**Decision**: aceitar comandos 202 gravando ReservationOperation e evento id-only na mesma
transação; executar comandos tipados no worker existente, por operação, com resultado
SUCCEEDED/BLOCKED e status técnico derivado da outbox. Uma chave por tenant identifica
pedido canônico imutável. Retry técnico mantém comando/chave; conflito de negócio exige
nova operação com dados revistos. Recibo de sucesso resolve redelivery antes de novo efeito.
**Rationale**: FR016/RF058 exigem distinguir em andamento/concluído/falha/revisão após
resposta perdida. Recibo gravado apenas ao fim da API síncrona não representa operação
aceita que ainda está em execução nem preserva recusa após queda.
**Alternatives considered**: log em memória, deduplicação por semelhança, reexecutar POST
cego ou criar scheduler/framework independente. Reusar OutboxRepository/Worker já integrado.

## R3 — Uma agenda comercial e operacional

**Decision**: ampliar ResourceAllocation com booking/reserved e booking_item_id; reserved
consome capacidade. FK composta liga item/recurso/escopo; um item tem uma alocação reserved
ativa quando requer inventário. Manter histórico released e exclusões GiST incluindo reserved.
**Rationale**: schema e13 exigem a mesma disciplina de disputa; solicitação/pending não ocupam.
**Alternatives considered**: segunda agenda ou item fictício para manutenção. Não habilitar
held comercial/conversão antes do escopo de23.

## R4 — Bloqueios do13 não são uma rota de edição comercial

**Decision**: separar o enum de input operacional da enumeração completa de alocações.
ManageBlocks get/update/release/history rejeitam kind booking; criação também rejeita
booking. Consultas de agenda e guarda de catálogo incluem reserved normalmente.
**Rationale**: ampliar apenas AllocationKind liberaria booking pelo DTO antigo, e o antigo
release permitiria liberar a capacidade de reserva confirmada sem mudar o contrato.
**Alternatives considered**: confiar no frontend ou manter enum novo fora das consultas,
criando bypass ou dupla contagem. A preservação dos testes013 é obrigatória.

## R5 — Preço e políticas sem decisões inventadas

**Decision**: leitura comercial pública do catálogo retorna oferta vigente, cobertura de
preço por intervalo e políticas com identidade/versão. O gestor declara unidades faturáveis
por parte, revisa condições e aceita o total; servidor valida tarifa unitária/cobertura,
moeda, produto/soma e limites. Quantidade de inventário e unidades faturáveis são campos
separados. Sem fórmula automática de noites/horas/pessoas, arredondamento ou descontos
sem política aprovada. Quote só em oferta quote_required, com aprovação humana explícita.
**Rationale**: PriceLookup atual é pontual e não calcula total; DP011 permanece aberto.
Aritmética dos dados aprovados é verificável; inferir uma regra de tarifação não é.
**Alternatives considered**: multiplicar hóspedes por vagas sem decisão, escolher tarifa
só no check-in, interpretar texto por LLM ou aceitar valor arbitrário para tarifa fixa.

## R6 — Confirmação e pagamentos

**Decision**: condições revisadas explícitas, com snapshot e hash. Human_required é sempre
verdadeiro no piloto. Payment_requirement pode ser unknown/none/required; unknown bloqueia,
required sem comprovação suportada também bloqueia. requires_advance_payment de serviço
não pode ser rebaixado por input. Política textual é apresentada para revisão, não executada
como código; gestor registra sua análise, sem padrão comercial global criado pela feature.
**Rationale**: não existe módulo de pagamento de hóspede integrado; RN009 não admite um
booleano ou declaração inventada substituindo confirmação de provedor.
**Alternatives considered**: paid=true, ignorar requisito, implantar cobrança ou inventar
política de sinal/reembolso. DP009 permanece aberto;22 fornecerá verificação financeira.

## R7 — Locks de reserva e de mensagem

**Decision**: executar negócio sob tenant→recursos UUID ordenados→request/booking→alocações.
Comunicação é outra transação: mutex de conversa→tenant, depois fila humana existente.
**Rationale**: send_human adquire ConversationControlLock ANTES de TenantRepository.lock.
Chamá-lo dentro da reserva que já mantém tenant/resource inverteria essa ordem. O sender
existente também exige conversa HUMAN/OPEN atribuída ao ator e control_version atual.
**Alternatives considered**: enviar dentro da confirmação, ignorar controle humano, usar
AutomaticReplyQueue para simular humano, ou criar outro sender Twilio.

## R8 — Comunicação e notificações

**Decision**: ReservationCommunication guarda intenção, versão de negócio, ator, conteúdo
snapshot protegido e ligação ao Message do10. Preparação idempotente só grava mensagem/
dispatch/outbox SQL; chamada externa continua no dispatcher10. Entrega é derivada por
DeliveryStates. Notificação interna usa NotificationRepository existente, com referência
opcional específica à solicitação/pousada para ser acionável, sem tabela genérica nova.
**Rationale**: reserva não depende da entrega. Uma intenção sem canal/ator/controle válido
vira manual_action; FAILED/UNCERTAIN de envio não cria outra intenção ou mensagem cegamente.
**Alternatives considered**: duplicar estados de entrega, notificação sem link para o trabalho,
reenvio após ACK perdido sem verificar mensagem persistida ou duplicar outbox.

## R9 — Acesso, aceite e histórico

**Decision**: owner/manager: read_reservations/manage_reservations/manage_reservation_requests;
attendant: read_reservations/manage_reservation_requests; finance: sem nova permissão.
Aceite aponta mensagem inbound do contato ou registro manual explícito por gestor; sem
fabricar mensagem para contratação por telefone. Histórico usa auditoria existente com
versões/snapshots, não apaga itens/alocações antigos nem modifica o acordo retroativamente.
**Rationale**: permissões de agenda não concedem decisão comercial; pedido e revisão humana
são capacidades distintas. Dados de outro escopo nunca são recuperados por chave lógica.
**Alternatives considered**: liberar confirmação a todo leitor da agenda, exigir conversa
fictícia no registro manual ou inventar CRM/identidade unificada.

## R10 — Verificação e migração

**Decision**: migration 0021 única, cinco tabelas necessárias, escopo composto e evolução
compatível dos campos operacionais/notificações. Testar vazio e0020, rollback/re-upgrade em
banco descartável; constraints e código são provas diferentes. Worker real/pool SQL real,
barreiras observáveis, provedor fake para impedir efeitos externos. Só depois da
implementação executar a regressão completa e convergir, com publicação a cada marco.
**Rationale**: planos, fakes e sucesso202 não comprovam capacidade ou confirmação.
**Alternatives considered**: SQLite, testes apenas sequenciais para provar corrida, skip de
PG/Chroma ou publicação de wiring incompleto.

## Referências técnicas para implementar

- [PostgreSQL 17 — row locks](https://www.postgresql.org/docs/17/explicit-locking.html#LOCKING-ROWS).
- [PostgreSQL 17 — constraints](https://www.postgresql.org/docs/17/ddl-constraints.html).
- [SQLAlchemy2.1 — sessão transacional](https://docs.sqlalchemy.org/en/21/orm/session_transaction.html).
- Código local: shared/domain/ports/outbox.py, shared/infrastructure/worker.py,
  conversations/application/use_cases/outgoing.py, catalog/domain/ports/pricing.py e
  reservations/domain/ports/allocations.py. A inspeção local, não uma simulação, fundamenta
  as decisões de compatibilidade; os links são referências para a implementação.
