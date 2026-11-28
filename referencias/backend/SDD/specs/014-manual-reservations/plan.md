# Implementation Plan: Solicitações e reservas manuais — IMP-014

**Branch**: `main` | **Date**: 2026-11-14 | **Spec**: [spec.md](spec.md)

**Input**: spec publicada em `43f9047`, 21 FR, 22 cenários e oito SC.
**Status**: desenho implementado; verificação final e convergência registradas em [verification.md](verification.md).

## Summary

Evoluir reservations com solicitação, reserva/itens, operações identificáveis e intenção
de comunicação. Reutilizar a agenda única do13, catálogo/preços e envio seguro do10.
Ações de escrita são aceitas como operações duráveis; o worker existente executa cada
comando revalidando contexto, condições e capacidade. A reserva, seus itens/alocações,
a auditoria, o resultado e a intenção de comunicação concluem juntos. Preparar a mensagem
ocorre depois, em outra transação, pela fila humana existente e sua ordem de locks.

Preço/condições são dados operacionais revisados pelo humano; não se cria motor de tarifas,
parser de políticas, integração de pagamento ou confirmação autônoma. Contratação que
exija pagamento sem comprovação suportada fica bloqueada, sem campo paid=true artificial.
Pesquisa e escolhas estão em [research.md](research.md); contratos detalham execução,
preços e comunicação. As evidências executadas ficam em verification.md; decisões comerciais pendentes permanecem abertas.

## Technical Context

**Language/Version**: Python 3.12, conforme pyproject e .python-version.

**Primary Dependencies**: lock existente: FastAPI 0.162.0, Pydantic 2.14.1, SQLAlchemy 2.1.6,
asyncpg 0.32.0 e Alembic 1.20.1. Reusar pytest/Ruff/mypy; nenhuma dependência nova.

**Storage**: PostgreSQL 17; migrations 0021_manual_reservations, 0022_reservation_integrity e
0023_booking_acceptance após 0020_inventory_agenda.
Cinco tabelas de reservations: reservation_requests, bookings, booking_items,
reservation_operations e reservation_communications; extensão das alocações e notificações
existentes. Sem tabela de pagamento, execução de tool ou cache autoritativo paralelo.

**Testing**: domínio puro e fakes tipados; PostgreSQL real para integridade/disputas/worker;
HTTP/JWT e composição reais; provedor de mensagem falso e determinístico. Chroma local
reservado 58000 só participa da regressão dos módulos anteriores. Nenhum envio real.

**Target Platform**: backend Linux, API e worker de outbox existentes; frontend em outro repo.

**Project Type**: monólito modular existente; não criar serviço, container ou framework novo.

**Performance Goals**: sem SLO inventado. Comandos com até 32 itens, até 128 partes de preço
por reserva e payload canônico até 256KiB; snapshot comercial até 1MiB, com erro explícito
antes de persistir quando excedido. Listagens/histórico default 50/max 100 com cursores.
Não herdar o teto de 31 dias/1000 alocações da leitura de agenda nas escritas de reserva;
ler todas ocupações em páginas e consultar vigências por intervalos, sem loop por diária.

**Constraints**: isolamento de tenant/pousada; transação na borda; factories/restauração
tipadas; valores monetários inteiros, soma e produto limitados a 2^63-1; uma moeda por
reserva; confirmação humana e condições explícitas; reserva cancelada não reativa.
Uma operação aceita202 não é uma reserva confirmada. Uma entrega incerta não autoriza retry.

**Scale/Scope**: quatro jornadas da spec, somente IMP-014. Quatro agregados principais
novos (Request, Booking, Operation, Communication), BookingItem como filho tipado e
ResourceAllocation evoluído. Usar o worker existente, sem agendador genérico. Um agente,
comandos/testes sequenciais e commit/push normal em main de cada marco verificado.

## Constitution Check

Gate avaliado antes da pesquisa e reavaliado após o desenho, constitution 3.0.0.

| Princípio | Antes da pesquisa | Após desenho |
| --- | --- | --- |
| I — Simplicidade | Reusar agenda/catálogo/outbox/envio. | PASS: somente conceitos específicos de reserva; operação durável justificada por FR016/058, comunicação por FR017/018. |
| II — Camadas/contratos | Domínio puro e integrações públicas. | PASS: ports tipados; DTOs compartilhados; composição une sessões/adapters, sem ORM entre módulos. |
| III — Fontes/escopo | IMP010/013 integrados; spec revisada. | PASS: DP009/010/011 continuam abertos; preço e condições explícitos, sem fórmula comercial presumida. |
| IV — Tenant/humano | Contexto atual em execução adiada. | PASS: FKs compostas, permissões específicas e revalidação do ator; envio só em controle humano válido. |
| V — Transações/durabilidade | Resultado e intenção atômicos. | PASS: comando→outbox; worker fecha efeito/resultado/intenção em uma transação; envio posterior segue sua própria exclusão. |
| VI — Evidência | Planejamento não é aceite. | PASS: roteiro exige PG/worker/HTTP reais, distingue provedor fake e não atribui testes antigos ao14. |
| Fluxo — agente único | Sem delegação nem simultaneidade. | PASS: etapas sequenciais, revisão pelo mesmo agente e publicação conferida em main. |

Nenhuma exceção constitucional. PASS avalia o desenho, não a implementação futura.

## Project Structure

### Documentation (this feature)

```text
SDD/specs/014-manual-reservations/
  spec.md, plan.md, research.md, data-model.md, quickstart.md, verification.md
  contracts/domain.md, contracts/http.md, contracts/pricing.md, contracts/communication.md
  checklists/requirements.md
```

Tasks.md contém as tarefas sequenciais e correções da convergência.

### Source Code (repository root)

Raiz real de implementação: `/workspace/agente_pousada`, pai de SDD/.
Caminhos abaixo são relativos à raiz do backend; os componentes estão implementados:

```text
src/pousada/modules/reservations/
  domain/requests.py, bookings.py, operations.py, communications.py, pricing.py
  domain/ports/reservations.py, communications.py
  application/use_cases/requests.py, bookings.py, operation_intake.py
    operation_execution.py, operation_queries.py, pricing.py, communications.py
  infrastructure/persistence/reservation_models.py, reservation_mappers.py
    requests.py, bookings.py, operations.py, communications.py
  infrastructure/operation_handler.py, communication_handler.py
  presentation/reservation_router.py, dto/requests.py, dto/bookings.py
    dto/operations.py, dto/communications.py
migrations/versions/0021_manual_reservations.py
tests/unit/test_reservation_requests.py, test_manual_bookings.py
  test_reservation_operations.py, test_reservation_communications.py
tests/api/test_manual_reservations.py
tests/integration/test_manual_reservation_persistence.py
  test_manual_reservation_flow.py, test_booking_concurrency.py
  test_booking_operation_recovery.py, test_booking_communication.py
```

**Structure Decision**: evoluir o módulo existente. Alterações adjacentes explícitas:

- reservations/domain/allocations e disponibilidade/repos/DTOs do13: kind booking,
  estado reserved, vínculo ao item e proteção das rotas de bloqueio operacional.
- catalog: port público de leitura comercial, consulta de tarifas por intervalo e
  políticas; dados, validação e ORM continuam do catálogo.
- conversations: get_message scoped no reader; referência opcional de notificação à
  solicitação; port/factory da fila humana existente, sem novo remetente externo.
- composition/reservations.py, composition/catalog.py, composition/conversations.py e
  composition/worker.py: mesma sessão por fase e dois handlers novos registrados;
  main.py registra router, sem alterar contrato do worker compartilhado.
- tenancy/permissions, migrations/env, fixtures de models, lifecycle e testes/fakes
  das assinaturas públicas afetadas. Não alterar shared para conhecer reservations.

## Phase 0 — Pesquisa concluída

[research.md](research.md) registra R1–R10 e as interfaces realmente encontradas no código.
Dúvidas técnicas de integração foram resolvidas no desenho; políticas de negócio ainda
abertas permanecem dados/pendências explícitos, não escolhas fictícias. Nenhum spike,
migration, teste de reserva ou chamada externa foi executado durante este planejamento.

## Phase 1 — Desenho e contratos concluídos

- [data-model.md](data-model.md): entidades, invariantes, relações, estados e migração.
- [contracts/domain.md](contracts/domain.md): ports, ordem de locks, operação durável,
  autorização, revisão da agenda e integração dos módulos.
- [contracts/http.md](contracts/http.md): comandos 202, consultas, erros, recuperação e DTOs.
- [contracts/pricing.md](contracts/pricing.md): cobertura do preço/termos, aprovação humana,
  matemática verificável sem inferir tarifação e condições de confirmação.
- [contracts/communication.md](contracts/communication.md): intenção, notificação interna,
  preparação humana, entrega derivada e conciliação sem duplicar mensagem.
- [quickstart.md](quickstart.md): ambiente e roteiro de prova, com comandos futuros.

### Decisões que orientam a implementação

1. Reusar resource_allocations; booking só é habilitado com FK ao item e todas leituras,
   guardas e exclusões adaptadas. /blocks continua estritamente maintenance/internal.
2. Comandos duráveis 202 e uma chave lógica scoped; API confirma aceitação e worker
   confirma o efeito. Consulta mostra resultado aceito, estado atual e falha técnica.
3. Worker de negócio: tenant→recursos ordenados→request/booking→alocações; claim atual
   validado/renovado antes e depois das esperas. Sem I/O externo nessa transação.
4. Preço de catálogo por intervalos e unidades faturáveis declaradas/aprovadas pelo gestor;
   não derivar cobrança de quantidade de inventário. Hash de termos identifica fatos
   revisados; mudança entre proposta e execução bloqueia a ação até novo aceite.
5. Owner/manager gerem contratos; attendant registra/acompanha solicitações e lê reservas;
   finance conserva somente leitura da agenda existente. Detalhes no contrato de domínio.
6. Intenção de comunicação e evento id-only no mesmo commit de negócio. Preparação em
   outra transação, conversation mutex→tenant, reutiliza send_human; entrega fica no10.
7. Sem prova de pagamento suportada não confirmar condição que o exija. Sem emissor/canal
   utilizável, manter pendência de comunicação sem alterar a situação comercial.
8. Sequência única: domínio/ports→schema/adapters→operações/solicitações→reservas/agenda→
   comunicação→aceites completos→convergência. Revisar/publicar cada marco antes do próximo.

### Rastreabilidade e verificação planejada

| Requisitos/resultados | Prova prevista |
| --- | --- |
| FR001–004/019/021; SC001/006/008 | JWT, escopo real, solicitação sem ocupação, atribuição/notificação e operação repetida. |
| FR005–009; SC003/004/008 | Aceite, catálogo/quote, moeda/soma/overflow, políticas e preço alterado sob espera. |
| FR010–015/020; SC002/004/005/008 | Confirmação múltipla, vínculo comercial, última vaga, alteração/cancelamento e bypass de /blocks recusado. |
| FR016; SC006 | Chave/hash, erro/retry, claim substituído, queda antes/depois de commit e ACK perdido. |
| FR017/018; SC007 | Intenção atômica, controle humano/janela do10, entrega incerta, falta de conversa e mensagem única após replay. |

### Ordem sugerida para a etapa de tarefas

1. Congelar domínio/ports e DTOs compartilhados; revisar invariantes e semântica de termos.
2. Migrar/adaptar persistência, validação SQL e o13 sem liberar consumidores incompletos.
3. Implementar intake/executor/status e solicitações, com fencing/recibos reais.
4. Implementar reserva/itens/preview/confirmar/alterar/cancelar com a agenda e guarda reais.
5. Integrar notificações/preparação de comunicação e composição do worker/HTTP.
6. Executar aceites, regressão, documentação factual e speckit-converge até zerar lacunas.

Sem comandos ou testes simultâneos; concorrência interna existe apenas nas provas de disputa.

## Complexity Tracking

Nenhuma violação exige exceção. Operation é o comando durável e seu recibo, não um motor
genérico de workflow. Communication guarda o vínculo de um resultado comercial ao envio
existente, não um segundo dispatcher. BookingItem é filho de Booking. Não criar pagamento,
contrato fictício de tool, Container/UoW, ledger paralelo de capacidade ou nova pilha de mensagens.
