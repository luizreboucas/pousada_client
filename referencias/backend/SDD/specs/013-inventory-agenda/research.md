# Research — IMP-013

Data: 2026-11-13. Pesquisa e revisão pelo mesmo agente, em sequência. Base Git: `6337bf4`.
Nenhum teste de agenda, migration ou spike de banco foi executado nesta etapa.

## R1. Reutilização e stack

**Decision**: usar Python 3.12 e as dependências do `uv.lock`, sem instalar bibliotecas:
FastAPI 0.162.0, Pydantic 2.14.1, SQLAlchemy 2.1.6, asyncpg 0.32.0 e Alembic 1.20.1.
PostgreSQL 17 é a base de compose/CI. Chroma, LLM e canais não participam da agenda.

**Rationale**: `CatalogInventory.get_resource(..., lock=True)` já devolve domínio puro e
usa `FOR UPDATE` com `populate_existing=True`; `get_session` já delimita a transação HTTP.
`TenantRepository.lock` já é a disciplina das escritas de catálogo/equipe.

**Alternatives considered**: novo catálogo, ORM compartilhado entre módulos, UoW genérica
ou troca de banco aumentariam acoplamento sem resolver uma necessidade deste pacote.

## R2. Períodos e exclusão

**Decision**: domínio com `StayPeriod(date, date)` e `TimePeriod(datetime, datetime)`;
adapters usam `DATERANGE`/`TSTZRANGE`, sempre `[)`. Exclusão GiST para exclusivos por
recurso/período ativo, com `btree_gist`. Não usar data/hora do servidor como data local.

**Rationale**: PostgreSQL fornece ranges, sobreposição e exclusão; `daterange` tem forma
canônica `[)`. A garantia do banco complementa a transação.
[Documentação PostgreSQL 17](https://www.postgresql.org/docs/17/rangetypes.html#RANGETYPES-CONSTRAINT).
SQLAlchemy oferece os tipos Range e ExcludeConstraint; eles ficam na infraestrutura.
[Dialect SQLAlchemy 2.1](https://docs.sqlalchemy.org/en/21/dialects/postgresql.html#range-and-multirange-types).

**Alternatives considered**: intervalos inclusivos nas duas pontas impedem contiguidade;
strings no domínio e verificação apenas antes de inserir não protegem concorrência.

## R3. Ordem de locks e capacidade

**Decision**: escritas: tenant → recursos em UUID crescente → alocações em UUID crescente.
Revalidar contexto e relógio depois das esperas; usar a mesma sessão para todos os ports.
Calcular o pico em cada segmento, agrupando entradas/saídas no mesmo limite e excluindo a
versão antiga da própria alocação durante edição. Ajuste de capacidade avalia todas as
alocações ainda consumidoras, não somente a semana exibida.

**Rationale**: o lock impede outra escrita de aceitar a mesma vaga enquanto a transação
revalida e grava; PostgreSQL mantém o lock até o fim da transação. Ordem consistente reduz
risco de deadlock. [Documentação de locks](https://www.postgresql.org/docs/17/explicit-locking.html#LOCKING-ROWS).
O cálculo segmentado é uma decisão do projeto conforme DESIGN §9.2, não soma de toda
alocação que cruza a janela.

**Alternatives considered**: lock somente nas alocações falha quando não existe nenhuma;
cache de disponibilidade e exclusão para shared não calculam capacidade agregada.

## R4. Expiração sem novo subsistema de jobs

**Decision**: `held` operacional tem prazo explícito; `blocked` não tem prazo. Consulta
projeta `held` vencido como efetivamente expirado, conservando estado persistido/versão.
Antes de escrita, expirar os vencidos aplicáveis sob os mesmos locks. CLI específica
`python -m pousada.inventory_worker` varre rows duráveis, uma transação por recurso,
com `--once`, `--status` e ciclo contínuo com SIGTERM. Não alterar o worker de outbox.

**Rationale**: a própria alocação persiste a intenção de vencimento. A varredura retoma
após falha e não depende de cron ter publicado um evento; o resultado é idempotente.
Processar até 32 recursos por ciclo e 128 vencimentos por recurso/transação; escritas que
precisam ocupar capacidade esgotam todos os vencidos relevantes em páginas de 128.

**Alternatives considered**: tarefa em memória perde trabalho; `now()` no predicado do
índice não muda estado; criar scheduler/outbox recorrente seria infraestrutura adicional.

## R5. Fronteira com o módulo 14

**Decision**: criar apenas `resource_allocations` operacional: kinds `maintenance/internal`
e estados `held/blocked/released/expired`. Não criar `bookings`, `booking_items` ou FK para
tabela inexistente. O módulo 14 adicionará kind `booking`, vínculo composto obrigatório ao
item e estados comerciais na mesma agenda. Sem endpoints de conversão agora.

**Rationale**: schemas §10 descreve o alvo completo; IMP-013 não implementa contratação.
Alocações operacionais não exigem um item fictício. O módulo 14 não pode habilitar suas
escritas antes de acrescentar a FK e usar a proteção comum.

**Alternatives considered**: criar reservas incompletas ou uma segunda tabela de bloqueios
anteciparia o módulo 14 ou fragmentaria o controle de inventário.

## R6. Integração de dimensões no catálogo

**Decision**: `Catalog.update_resource` continua salvando o recurso e mantendo seu código.
Adicionar port `InventoryChangeGuard` no domínio de catalog; `CheckInventoryChange`,
na aplicação de reservations, implementa-o usando alocações e relógio. A composição fornece
a implementação real na mesma sessão, sem default permissivo ou import de ORM alheio.
Remover apenas a rejeição incondicional das dimensões, substituindo-a pela guarda.
Mudança de dimensões exige `inventory_change_reason`; edição comum continua compatível.

**Rationale**: capacidade, base e modo pertencem ao catálogo; ocupação pertence à agenda.
Mudança de modo/base exige ausência de qualquer alocação, inclusive histórica. Mudança
para exclusivo também recusa qualquer serviço vinculado, inclusive arquivado. O catálogo
verifica seus vínculos; a guarda verifica histórico e pico. `manage_catalog` é preservado.

**Alternatives considered**: salvar o ORM do catálogo dentro de reservations viola a
fronteira; manter uma rota alternativa sem proteger a edição existente permite bypass.

## R7. Leituras coerentes e limites

**Decision**: página de recursos por UUID, default 10/max 20. Estender `CatalogInventory`
com listagem por cursor `after_resource_id`, preservando `get_resource` existente. Em
leitura, autorizar escopo, bloquear recursos selecionados em ordem crescente, revalidar
contexto, capturar `evaluated_at` e calcular os segmentos com todas as ocupações aplicáveis.
Nenhuma leitura escreve expiração. A página é uma observação, não reserva de capacidade.

Agenda usa datas locais, default 7 e máximo 31 dias; recursos por horário usam os instantes
das meias-noites locais da janela (não múltiplos fixos de 24h). Disponibilidade de um
recurso aceita um período tipado com o mesmo teto técnico. Acima de 1000 alocações
sobrepostas por recurso, a leitura recusa a janela inteira com 422 e pede um recorte menor;
nunca retorna capacidade parcial. Histórico paginado separado, default 50/max 100.
Escritas/cálculo do pico não herdam o teto de 1000: examinam todos os dados em páginas.

**Rationale**: evita combinar capacidade de uma versão com ocupação de outra e evita
truncamento tratado como vaga. Limites são técnicos revisáveis, não políticas de estadia.

**Alternatives considered**: resumo da primeira página de alocações mente sobre capacidade;
conexão com isolamento global diferente afetaria operações fora do pacote.

## R8. Acesso, unidade inativa e auditoria

**Decision**: `read_agenda` para os quatro perfis existentes; `manage_agenda` apenas para
owner/manager. Reutilizar TenantContext com tenant/usuário e PropertyRepository com escopo
explícito. Pousada inativa permite histórico/consulta sem oferta e liberação, mas não
novo bloqueio ou edição de ocupação; tenant sem acesso vigente continua recusado.
A rotina interna pode expirar alocações existentes mesmo se o tenant perder acesso.

Reutilizar `audit_events`, sem segunda tabela de histórico. Persistir antes/depois de
período/quantidade/estado, versões, motivo e autoria. Oferecer leitura de histórico apenas
após localizar a alocação no tenant/pousada autorizados. Motivos ficam nos dados protegidos,
não em logs/filas. Expiração automática usa ator de sistema, sem inventar usuário.

**Rationale**: TenantContext com property hoje rejeita unidade inativa; chamar esse caminho
sem distinção impediria a liberação prevista na spec. O fluxo com property separado mantém
as checagens de identidade/piloto existentes sem ampliar a política global.

**Alternatives considered**: relaxar o TenantContext para todos os módulos muda segurança
fora do pacote; apagar registros ao liberar perde rastreabilidade.

## R9. Repetição, edição e erros

**Decision**: PUT e release recebem expected_version; edição não muda recurso, kind ou
vencimento. Terminal não volta a ativo. Release de released/expired retorna o estado atual
sem nova transição, inclusive replay com versão antiga. Criar bloqueio é uma criação nova:
nenhum retry cego de POST é prometido; em resultado incerto, consultar agenda/histórico
antes de reenviar. Não introduzir registro genérico de idempotência neste recorte.

**Rationale**: preserva o comportamento explícito e idempotente da liberação. Autorização,
conflitos e input inválido viram erros tipados; apresentação traduz para 404/403/409/422.

**Alternatives considered**: repetir uma escrita incerta pode criar dois bloqueios shared;
transformar release vencido em nova transição mudaria o histórico sem necessidade.

## R10. Verificação e pendências preservadas

**Decision**: testar factories/picos/fuso com objetos puros; migrations, exclusão,
isolamento, rollback e disputa em PostgreSQL 17 real com sessões distintas e barreiras
observáveis. Uma execução de pytest por vez; concorrência interna só nos cenários de
disputa. Gate completo usa também Chroma local pelos testes preexistentes de conhecimento.

**Rationale**: teste sequencial de duas escritas não comprova disputa. Não depender de
sleep para supor que um lock foi obtido, nem declarar integração com mocks.

**Alternatives considered**: SQLite e fake não provam restrições/locks. DP-009/010/011,
confirmação humana de reservas, pagamentos, sync externa e frontend seguem fora do recorte.

## Resultado da pesquisa

Sem dúvida técnica bloqueante remanescente. As escolhas acima são plano, não código
validado. Referências locais conferidas: catálogo/domain/ports, catálogo/application e
persistence, composition/catalog, TenantContext/resolve_context, audit, database,
worker CLI, fixtures, lifecycle, migration 0019, compose, CI e uv.lock.
