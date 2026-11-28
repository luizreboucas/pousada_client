# Implementation Plan: Agenda e proteção do inventário — IMP-013

**Branch**: `main` | **Date**: 2026-11-13 | **Spec**: [spec.md](spec.md)

**Input**: `SDD/specs/013-inventory-agenda/spec.md`, publicada em 6337bf4.
**Status**: desenho revisado, pronto para gerar tarefas. Implementação não iniciada.

## Summary

Criar a agenda operacional de reservations consumindo o catálogo integrado, com consulta
semanal/por período, bloqueios de manutenção/uso interno, expiração e ajuste protegido de
capacidade. Um agregado ResourceAllocation, cálculo puro de segmentos, uma tabela de
alocações, locks comuns e exclusão PostgreSQL para exclusivos. Catálogo continua dono de
Resource; a guarda de ocupação impede bypass de capacidade na edição existente.

IMP-014 implementará reservas/itens/confirmação comercial; IMP-023, contratação autônoma.
Este plano não habilita esses fluxos nem cria dados fictícios para satisfazer suas FKs.

## Technical Context

**Language/Version**: Python 3.12 (pyproject/.python-version).

**Primary Dependencies**: lock atual: FastAPI 0.162.0, Pydantic 2.14.1, SQLAlchemy 2.1.6,
asyncpg 0.32.0, Alembic 1.20.1. Nenhuma dependência nova.

**Storage**: PostgreSQL 17; migration 0020_inventory_agenda após 0019_knowledge_reindex,
resource_allocations, btree_gist e audit_events existente. Sem vetores neste módulo.

**Testing**: pytest/pytest-asyncio, objetos puros, PostgreSQL real e barreiras de disputa;
Ruff, mypy, lifecycle e gates de arquitetura existentes.

**Target Platform**: backend Linux/local com PostgreSQL, HTTP FastAPI e CLI autônoma de
expiração. Frontend pertence ao outro repositório.

**Project Type**: monólito modular, web-service e worker local específico.

**Performance Goals**: resultado completo/correto para semana e período, sem truncamento
silencioso. Sem SLO de latência inventado. Limites técnicos: 31 dias por consulta, página de
recursos 10/max 20, histórico 50/max 100, até 1000 alocações sobrepostas por recurso por resposta.
Leitura densa falha 422; escritas leem todas as ocupações em páginas e não usam esse teto.

**Constraints**: transação na borda; domínio sem ORM/Pydantic; tenant/pousada explícitos;
fuso da unidade; código do recurso imutável; nenhum preço, TTL comercial ou provedor novo.
Não fazer chamada externa nem deploy. Concorrência do produto deve ser testada, enquanto
execução do desenvolvimento permanece sequencial com um único agente.

**Scale/Scope**: quatro jornadas, 17 FR, oito resultados; apenas IMP-013 da Entrega 1,
dependente de IMP-007 integrado. Um agregado novo, um conjunto de endpoints e uma CLI;
sem tabelas de solicitação/reserva/item/pagamento.

## Constitution Check

Gate avaliado antes da pesquisa e reavaliado após desenho conforme constitution 3.0.0.

| Princípio | Antes da pesquisa | Após desenho |
| --- | --- | --- |
| I — Simplicidade | Reusar catálogo, acesso, audit e sessão. | PASS: um agregado/tabela, cálculo específico e varredura sobre rows existentes; sem motor genérico. |
| II — Contratos/camadas | Domínio puro e ports explícitos obrigatórios. | PASS: contratos de catálogo e reservations; composição fornece adapters/sessão, DTOs na apresentação do módulo. |
| III — Fontes/escopo | IMP-007 integrado; recorte 013 autorizado. | PASS: 17 FR/8 SC rastreados; 14/23 e DP-009/010/011 preservados. |
| IV — Tenant/controle | Usar contexto autenticado, sem autonomia comercial. | PASS: FKs compostas, permissão e pousada explícitas, nenhum fluxo de confirmação. |
| V — Transações | get_session/sessions.begin já disponíveis. | PASS: locks ordenados, capacity/audit atômicos, casos de uso sem commit, vencimento durável em row. |
| VI — Evidência | Planejamento não equivale a teste real. | PASS: roteiro exige PG real e separa testes futuros da revisão documental atual. |
| Fluxo — BASE-125 | Agente único, sem delegação. | PASS: todas as frentes ordenadas; marcos verificados publicados em main. |

Sem exceções constitucionais. PASS avalia o desenho; não comprova a implementação futura.

## Project Structure

### Documentation (this feature)

```text
SDD/specs/013-inventory-agenda/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── domain.md
│   └── http.md
└── checklists/requirements.md
```

A skill de tarefas criará tasks.md depois deste marco; não gerado por speckit-plan.

### Source Code (repository root)

A raiz de implementação é `/Users/luizreboucas/projects/agentes_pousada`, pai de SDD/.
Os caminhos abaixo são relativos à raiz da aplicação e ainda serão implementados:

```text
src/pousada/modules/reservations/
  domain/allocations.py, availability.py, errors.py, ports/allocations.py
  application/errors.py, use_cases/access.py, agenda.py, blocks.py, expiration.py, inventory.py
  infrastructure/persistence/models.py, mappers.py, allocations.py, history.py
  presentation/router.py, expiration_cli.py, dto/agenda.py, dto/blocks.py
src/pousada/composition/reservations.py
src/pousada/inventory_worker.py
migrations/versions/0020_inventory_agenda.py
tests/unit/test_reservations_domain.py, test_reservations.py
tests/api/test_reservations.py
tests/integration/test_reservations_persistence.py, test_inventory_concurrency.py
  test_reservations_http_flow.py, test_inventory_expiration.py
```

**Structure Decision**: módulo novo dentro de modules, com apresentação de negócio local.
Alterações existentes: CatalogInventory/InventoryChangeGuard e Catalog.update_resource,
DTO de edição do catálogo, composition/catalog, tenancy/permissions, registro de router
em src/pousada/main.py, migrations/env, fixtures e mapa lifecycle. Não alterar shared/worker ou
composition/worker para acoplar a expiração ao processamento de mensagens/embeddings.
Fakes e construções diretas dos contratos alterados acompanham o novo wiring.

## Phase 0 — Pesquisa concluída

[research.md](research.md) registra R1–R10: ranges/constraints, locks, TTL operacional,
fronteira 14, guarda do catálogo, leituras/limites, autorização, repetição e verificações.
Versões conferidas no uv.lock e ambiente existente; docs primárias PostgreSQL 17 e
SQLAlchemy 2.1 consultadas. Sem atualização de biblioteca ou experimento de integração.
Não há dúvida técnica bloqueante; políticas reais continuam pendentes nas fontes oficiais.

## Phase 1 — Desenho e contratos concluídos

- [data-model.md](data-model.md): factories, invariantes, estados, migração e FKs do recorte.
- [contracts/domain.md](contracts/domain.md): ports, ordem de locks, propriedade de dados,
  composição, rotina de vencimento e compatibilidade com consumidores futuros.
- [contracts/http.md](contracts/http.md): inputs, DTOs, rotas, paginação, erros e CLI.
- [quickstart.md](quickstart.md): comandos e provas previstos, sem simular aceite executado.

### Decisões que orientam a implementação

1. Agenda única: kinds operacionais agora; FK de booking_item e estados comerciais somente 14.
2. Tenant→recursos→alocações, em ordem estável; clock/contexto revalidados após waits.
   Exclusão em exclusivos; shared usa pico segmentado sob lock do recurso.
3. Expiração lógica na leitura e transição na escrita/CLI; held vencido não impede vaga,
   mesmo com a rotina parada. Sem now() no predicado de índice.
4. Guard do catálogo obrigatória e na mesma sessão; base/modo sem histórico; redução não
   pode invalidar pico ativo. Catálogo valida seus serviços e mantém ownership de Resource.
5. Leitura bloqueia página de recursos em ordem e retorna avaliação explícita; cursor por
   UUID, resultados completos ou 422. Nenhuma garantia de capacidade além daquela avaliação.
6. read_agenda para perfis existentes; manage_agenda owner/manager. Unidade inativa permite
   histórico/liberação, mas não nova ocupação; tenant/identidade continuam validados.
7. Mesmo agente implementa e revisa; publicar cada marco, sem subagentes ou tarefas simultâneas.

### Sequência sugerida para gerar tarefas

1. Domínio/ports e testes puros; revisar invariantes/factories antes dos consumidores.
2. Migration/adapters de alocação/histórico e catálogo; validar PG real, exclusão e roundtrip.
3. Casos de uso de leitura/bloqueios/expiração e guarda; cobrir autorização/versão/limites.
4. Wiring HTTP/catálogo/permissões e CLI; validar o fluxo real e disputas, sem mocks no aceite.
5. Gate integrado, documentação, convergência e fechamento. Commit/push normal em main de
   cada marco coerente verificado; registrar próximo passo e confirmar SHA remoto.

Esta sequência não é tasks.md e não marca implementação concluída.

## Rastreabilidade e verificação planejada

| Requisitos/resultados | Prova prevista |
| --- | --- |
| FR-001/015; SC-001/008 | Dois tenants, duas pousadas, perfis/revogação e unidade/recurso inativo no HTTP real. |
| FR-002–005; SC-001/003/007 | Semanal/customizado, cursores/densidade, segmentos, quantidade, contiguidade e fuso/DST. |
| FR-006–010; SC-002/005 | Bloqueios, edição/release/histórico, rollback/commit real e última vaga em sessões distintas. |
| FR-011–012; SC-004 | Vencimento exato, rotina parada, worker retomado e replay sem nova auditoria. |
| FR-013–014; SC-002/006 | Redução versus alocação, alteração sem bypass, histórico e serviço incompatível. |
| FR-016–017; SC-008 | Nenhuma reserva/cobrança/tool habilitada; fronteira de futura FK comercial preservada. |

Verificações desta etapa: estrutura/IDs/links, checklist 16/16 da spec, coerência dos seis
princípios, templates resolvidos e diff documental. Não executar a suíte de 1.182 testes sem mudança
no código; reservar migrations/concorrência/CLI e regressão para a implementação.

## Complexity Tracking

Nenhuma violação exige exceção. A guarda entre catálogo e agenda é necessária para impedir
bypass e usa um port específico; a CLI usa as próprias alocações como trabalho durável.
Não criar container, scheduler genérico, tabela paralela ou módulo comercial antecipado.
