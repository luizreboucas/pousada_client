# Guia de validação — IMP-013

As rotas, migration 0020 e inventory_worker estão implementadas. Os comandos abaixo
compõem o roteiro de validação, com resultados efetivamente executados em
[verification.md](verification.md); o gate final passou com1.257 testes, zero skips, em PostgreSQL/Chroma reais.
[HTTP/CLI](contracts/http.md), [ports](contracts/domain.md), [modelo](data-model.md).

## Ambiente

Executar a partir da raiz da aplicação (pai de SDD/), em PostgreSQL 17 dedicado, com banco
cujo nome termina em `_test`. Não usar banco de cliente: fixtures limpam dados de negócio.
Chroma HTTP local é necessário somente para a regressão completa dos módulos existentes.

Usar o lock existente; em checkout novo, `uv sync --frozen`. No ambiente compartilhado já
preparado, usar `uv run --no-sync`, sem alterar dependências. Definir as URLs de teste local
e os segredos sintéticos indicados no README. Não colocar credenciais reais no histórico.

```sh
export POUSADA_TEST_DATABASE_URL='postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test'
export POUSADA_TEST_CHROMA_URL='http://127.0.0.1:58000'
export POUSADA_DATABASE_URL="$POUSADA_TEST_DATABASE_URL"
export PYTHONPATH="$PWD/src"
export MYPYPATH="$PWD/src"
```

PostgreSQL 5432 é o default do Compose; Chroma 58000 é a instância reservada dos testes,
separada da de desenvolvimento 8001. Iniciá-la conforme README. Se outra porta de banco
estiver em uso, indicar a URL do banco descartável apropriado. Executar um comando por vez.

## Schema e checks básicos

Verificar a cadeia e os models registrados:

```sh
uv run --no-sync alembic heads
uv run --no-sync alembic upgrade head
uv run --no-sync alembic check
uv run --no-sync ruff check .
uv run --no-sync ruff format --check .
uv run --no-sync mypy src tests
```

Esperado: um head, migration aplicada, sem diferença de metadata, lint/formato/tipos limpos.
Em banco descartável separado, testar upgrade desde 0019 e desde vazio. Exercitar downgrade
somente nesse banco e confirmar que btree_gist compartilhada não é removida.

## Cenários e arquivos de teste previstos

| Grupo | Arquivos planejados e prova necessária |
| --- | --- |
| Domínio | tests/unit/test_reservations_domain.py: factories/restauração, estados, `[)`, quantidade, segmentos e pico, datas/horários e UTC. |
| Aplicação | tests/unit/test_reservations.py: autorização, versão, expiração, rollback propagado, replay release, catálogo e relógio após waits com fakes tipados. |
| Persistência/migration | tests/integration/test_reservations_persistence.py: FKs, cópias de modo/base, exclusão em stay/time inclusive SQL direto, escopo e roundtrip sem novos IDs/datas. |
| Disputa | tests/integration/test_inventory_concurrency.py: sessões separadas, lock observado/barreira, última vaga, shared, mudança de capacidade, rollback e expiração. |
| Aceite HTTP | tests/integration/test_reservations_http_flow.py e tests/api/test_reservations.py: JWT/factories reais, duas empresas/unidades, agenda, paginação, bloqueio/edição/liberação/histórico, janela densa e unidade inativa. |
| Vencimento/CLI | tests/integration/test_inventory_expiration.py: processo real --once/--status/contínuo+SIGTERM, falha/retomada e expiração no limite sem duplicar audit. |
| Regressão | tests/unit/test_catalog.py, tests/api/test_catalog.py, tests/integration/test_catalog*.py, tenancy/permissions e tests/architecture: mudança de guarda sem bypass e sem perda dos contratos antigos. |

As suites de concorrência criam concorrência interna de produto deliberadamente; o agente
continua único e só existe um processo de pytest de cada vez. Não usar sleeps como prova
de lock: observar pg_locks ou barreiras de aquisição com timeouts limitados. Verificar
explicitamente o lock real de recurso, além do mutex de tenant já existente: uma sessão
mantém CatalogInventory lock=True e outra tenta a operação até a primeira liberar.

Executar as suítes implementadas:

```sh
uv run --no-sync pytest tests/unit/test_reservations_domain.py tests/unit/test_reservations.py tests/architecture
uv run --no-sync pytest tests/integration/test_reservations_persistence.py tests/integration/test_inventory_concurrency.py tests/integration/test_reservations_http_flow.py tests/integration/test_inventory_expiration.py tests/api/test_reservations.py
uv run --no-sync pytest
```

A última execução exige os serviços locais dos testes anteriores de conhecimento; registrar
pass/fail/skip com as variáveis efetivamente usadas. Skip de PostgreSQL não prova concorrência.
Não repetir toda a regressão após alterações puramente documentais sem motivo novo.

## Roteiro de aceite funcional

1. Provisionar tenant A com duas pousadas e tenant B, usando fixtures/caminhos reais
   existentes. Criar chalé exclusive 1/guest_capacity 4, pool shared 5 e recurso time_slot.
2. Consultar sete dias, período customizado e recurso filtrado. Conferir segmentos livres,
   períodos contíguos e nenhuma leitura de outro escopo; leitura não cria ocupação.
3. Criar manutenção/internal, editar versão correta, rejeitar versão antiga, liberar duas
   vezes e ler histórico. Falha real na persistência/auditoria reverte tudo.
4. Disputar última vaga em duas sessões; conferir uma vencedora e 409 da outra. Para shared,
   testar 3 vagas 10–11 + 3 vagas 11–12; pedido 2 em 10–12 cabe, pedido 3 não cabe.
5. Disputar redução de capacidade com nova ocupação; confirmar resultado consolidado
   válido. Modo/base com histórico ou serviço incompatível não muda; código nunca muda.
6. Criar held com prazo explícito, parar rotina periódica e avançar relógio controlado.
   No instante do prazo, leitura exclui held da capacidade e escrita válida trata vencido.
   Ao retomar worker, nada ressuscita e não há nova auditoria para a mesma transição.
7. Testar datas/fuso da unidade, DST com offsets válidos e recusa de local inexistente;
   datas não mudam pelo fuso da máquina. Recurso/pousada inativo não recebe nova ocupação,
   mas conserva leitura histórica/liberação autorizada com tenant ainda válido.
8. Exceder limites de paginação/janela: retorno tem continuação ou erro explícito, jamais
   vagas calculadas de lista incompleta. Em falha do commit HTTP, nenhum 201 de sucesso.

Não habilitar envios, pagamentos, tools, reservas comerciais ou integrações externas.
CA-009 comercial só poderá ser fechado com IMP-014.

## Registro e encerramento da implementação

Guardar comandos/resultados/limitações em verification.md da feature, atualizar tasks e
roadmap somente pelo trabalho realmente concluído, executar speckit-converge e corrigir
lacunas até convergir. Commit/push normal para main a cada marco verificado, confirmando
SHA remoto; preservar checkpoint claro de próximo passo se a sessão for interrompida.
