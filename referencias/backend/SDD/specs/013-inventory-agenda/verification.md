# Verification — IMP-013

## Tarefas geradas — 2026-11-14

Plano/spec/contratos/fontes e constitution 3.0.0 lidos; execução sequencial por agente único.
`setup-tasks.sh --json` com SPECIFY_FEATURE_DIRECTORY=specs/013-inventory-agenda e
SPECIFY_FEATURE_NO_PERSIST=1 resolveu a feature correta e o template instalado.
Sem extensions.yml: nenhum hook before/after_tasks registrado.
36 tarefas em sete fases; IDs únicos/sequenciais, caminhos explícitos e nenhum marcador
de paralelismo. Checklist de requisitos permanece 16/16; revisão de qualidade não é aceite.
Implementação não iniciada; próximo passo T001 e domínio/ports. Nenhuma suíte de aplicação
executada por esta alteração exclusivamente documental.

## Domínio e contratos — 2026-11-14

Publicado em 173fb66, T001–T005 concluídas. uv sync --frozen preparou Python 3.12.14
a partir do lock, sem alterar dependências. Ignores existentes cobrem venv/cache/segredos.
Teste antes do código: test_reservations_domain falhou em coleta pela ausência do módulo.
Após implementação/revisão: `uv run --no-sync pytest -q tests/unit/test_reservations_domain.py
tests/architecture`: **19 passed**. Ruff check/format focais e mypy dos cinco arquivos
novos passaram. Factories explícitas, restauração sem efeitos, transições terminais,
inteiros estritos, `[)` e pico segmentado/expiração lógica revisados. Nenhuma prova de
persistência/HTTP/CLI está sendo declarada neste marco.

Compose iniciou Chroma 1.5.9 em 8001. O PostgreSQL 17 inicializou o volume dedicado,
mas o bind do script de init foi recusado por permissão no host Docker. Reiniciar o
serviço e criar explicitamente pousada_test no volume local resolveu a preparação;
nenhuma configuração do repositório ou banco externo foi alterada. Próximo: T006–T009,
migration e adapters reais.

## Persistência operacional — 2026-11-14

T006–T009 concluídas. Migration 0020 com btree_gist, ranges e exclusão real stay/time,
FK de escopo/dimensões, CHECKs e índices; adapters/mappers/histórico registrados e
paginação pública de catálogo adicionada. Testes foram escritos antes do adapter e
falharam por import ausente. PostgreSQL passou então 25 testes de persistência/metadata/
catálogo; um primeiro teste esperava IntegrityError para varchar acima do limite, mas
o driver corretamente retorna DBAPIError de truncamento: expectativa foi especificada
para esse caso. As demais constraints continuam exigindo IntegrityError.

Gate: POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test
`uv run --no-sync pytest -q tests/integration/test_migrations.py
tests/integration/test_reservations_persistence.py tests/integration/test_metadata.py
--tb=short`: **23 passed**, 13.85s, zero skips. Inclui vazio→head, downgrade/base/re-upgrade
e extensão compartilhada preservada; SQL inválido é recusado e contiguidade é aceita.
`alembic check`: sem novas operações. Ruff/formato focais e `mypy src tests`: PASS,
527 arquivos. Sem HTTP/rotina/ajuste de catálogo habilitados. Próximo: US1 leitura.

## US1 — Agenda e disponibilidade — 2026-11-14

T010–T015 concluídas. GET agenda/availability com JWT real, autorização por contexto
vigente e pousada separada, locks de recurso, projeção sem escrita, paginação por UUID
e recusa integral de janela densa. Datas não aceitam descarte silencioso de horário;
slots validam offset pelo fuso e DST; meias-noites indeterminadas são recusadas.
read_agenda para quatro perfis, manage_agenda só owner/manager.

Teste de tempo escrito antes do DTO falhou por módulo ausente. Gate final com URL local
5432: `uv run --no-sync pytest -q tests/unit/test_reservations.py
tests/unit/test_reservations_domain.py tests/integration/test_reservations_http_flow.py
tests/api/test_reservations.py tests/architecture --tb=short`: **28 passed**, zero skips,
11.45s. HTTP real prova segmentação, diferença hóspedes/inventário, outra unidade, tenant
inexistente, JWT ausente, janela inválida, quatro perfis, unidade inativa, cursor completo,
1001 alocações recusadas e membership desabilitado sem trocar o JWT. Ruff/formato e
mypy focal de17 arquivos passaram. O marco habilita somente leitura; próximo US2.

## US2 — Bloqueios e histórico — 2026-11-14

T016–T021 concluídas. POST/GET/PUT blocks, release e histórico tipados, autorização,
versão esperada, locks tenant→resource→allocation, pico sobre todas páginas, auditoria
atômica com antes/depois e origem. Expiração sob lock é compartilhada pelas escritas;
rotina e aceite abrangente pertencem à US3. Uma revisão corrigiu a autoria/action no
caso de vencimento exato durante release e reforçou contexto/relógio na decisão final.

Gate final: URL PostgreSQL5432; `uv run --no-sync pytest -q
tests/integration/test_reservations_http_flow.py tests/api/test_reservations.py
tests/unit/test_reservations.py tests/unit/test_reservations_domain.py tests/architecture
--tb=short`: **30 passed**, zero skips,6.98s. HTTP real prova conflito exclusive/shared,
edição obsoleta, rollback de edição conflitante, histórico/cursor, release terminal
sem nova versão/audit, permissões e unidade inativa. Trigger de constraint diferida
no audit_events provoca falha no commit: HTTP500 e nenhuma nova alocação persistida.
Trigger/função sintéticos são removidos em finally. Ruff/formato e mypy19 arquivos PASS.
Próximo: concorrência real e rotina recuperável US3.

## US3 — Concorrência e rotina durável — 2026-11-14

T022–T026 concluídas. inventory_worker específico, status sem escrita, uma transação
por recurso, 32 recursos/ciclo e 128 vencimentos/recurso, retomada e sinais. Sessões
independentes observam wait_event_type=Lock no PostgreSQL, inclusive lock só de recurso
sem tenant; relógio avança durante espera e prazo já vencido é recusado após o lock.

`pytest -q tests/integration/test_inventory_concurrency.py
tests/integration/test_inventory_expiration.py tests/integration/test_reservations_http_flow.py
tests/architecture --tb=short` com banco local5432: **19 passed**, zero skips,35.26s.
Disputa exclusive/shared com commit/rollback deixa exatamente uma ocupação; shared 3
em10–11 e3 em11–12 recusa3 e aceita2 em10–12. No prazo exato, GET projeta vencimento
sem alterar estado e nova escrita reutiliza capacidade sem rodar CLI. Processo real
prova status/once, 129 vencimentos em128+1, rollback por trigger de auditoria e retomada,
tenant suspenso, nenhuma auditoria duplicada, SIGTERM e erros sem URL/segredos.
Ruff/formato e mypy focais passaram. Próximo: US4, guarda obrigatória no catálogo.

## US4 — Edição protegida de inventário — 2026-11-14

T027–T030 concluídas. Guard obrigatória no construtor/composição do Catalog, na mesma
sessão; capacidade revalida pico de todas páginas após expiração e modo/base recusam
qualquer histórico. Catálogo mantém ownership, código imutável e valida vínculos de
serviços inclusive arquivados. Mudança exige motivo e audit antes/depois; edição comum
preserva contrato. DTO de capacidade/versão deixa de aceitar bool/fração silenciosamente.

`pytest -q tests/integration/test_inventory_concurrency.py tests/unit/test_catalog.py
tests/integration/test_catalog.py tests/integration/test_reservations_http_flow.py
tests/api/test_catalog.py tests/architecture --tb=short`: **32 passed**, zero skips,26.32s
com PostgreSQL5432. Disputa real de redução contra ocupação em ambas ordens; HTTP da
rota existente aceita aumento/redução válida e rejeita pico/motivo ausente/histórico;
modo/base sem histórico mudam corretamente. Guard recusa redução com1001 ocupações
(não herda teto de leitura) e modo exclusivo com serviço arquivado. Fakes/configurações
diretas adaptados sem default permissivo. Ruff/formato e mypy globais544 arquivos PASS
antes dos últimos testes; tipos focais dos novos testes PASS. Próximo: gate transversal,
regressão completa, documentação e convergência.

## Primeira regressão e convergência — 2026-11-14

Primeiro gate completo em Chroma8001: **1217 passed,6 skipped,11 errors**,331.42s.
Todos os erros/skips foram gates preexistentes que exigem a porta reservada58000;
nenhuma assertiva de negócio falhou. Mantidas essas proteções, o Chroma de compose foi
parado e uma instância descartável1.5.9 foi iniciada em127.0.0.1:58000 para o gate final.
Não apresentar essa execução incompleta como regressão aprovada.

Convergência avaliou17 FR,8 SC,20 cenários,7 decisões de implementação e6 princípios.
Dois achados partial (provas de disputas e limite/tipos de consulta), um contradicts
(ordem de vencimentos); zero missing/unrequested, uma prioridade HIGH e duas MEDIUM.
T037–T039 acrescentadas sem reescrever tarefas/spec/plano. Sem extensions.yml, não há
hooks before/after implement/converge. T037 concluída: `pytest -q
tests/integration/test_inventory_concurrency.py --tb=short`: **12 passed**,7.72s;
Ruff/formato/mypy focal PASS. Novas disputas reais provam edição obsoleta, release
concorrente sem audit duplicado e expiração concorrente com reaproveitamento de vaga.
Próximo: T038 e T039 antes de repetir o gate completo.

T038 concluída: quatro regressões reproduziram DID NOT RAISE antes da correção. Consulta
por horário passa a limitar31 dias de relógio local incluindo hora/segundo finais e DST,
e quantity aceita inteiro ou sua representação decimal de query, recusando bool/fração/
coerção de float. Estados observados usam enums explícitos no DTO/OpenAPI. `pytest -q
tests/unit/test_reservations.py tests/api/test_reservations.py
tests/integration/test_reservations_http_flow.py --tb=short`: **17 passed**,11.93s,
zero skips; Ruff/formato/mypy focal PASS. Próximo T039.

T039 concluída: teste real reproduziu seleção incorreta por UUID antes da correção.
Agora subconsulta escolhe expires_at/id antes do limite e consulta externa adquire
locks por UUID; a projeção devolve ordem de vencimento. `pytest -q
tests/integration/test_inventory_expiration.py tests/integration/test_inventory_concurrency.py
--tb=short`: **15 passed**,26.03s, zero skips. Ruff/formato/mypy focal PASS.
Os três achados foram resolvidos; próximo T031–T034 e segunda avaliação de convergência.

T031 concluída: SQL direto recusa sobreposição exclusive stay/time sem chamar o adapter
ou obter lock de aplicação; limites explícitos infinity, unbounded, empty e bounds
incorretos em TSTZRANGE também são recusados. Status terminal não contorna prazo válido.
Downgrade até base preserva btree_gist explicitamente verificado; head/re-upgrade e
metadata continuam válidos. Gate migrations/reservations_persistence/metadata: **33 passed**,
24.76s, zero skips, PostgreSQL5432; mypy focal PASS.

T032/T034: Ruff global PASS; format --check global **581 arquivos**; mypy src tests PASS,
**544 arquivos**. Fontes DESIGN/schema/README/roadmap e quickstart sincronizadas com
a agenda implementada e fronteira comercial futura; links locais, IDs39 e diff documental
validados. Documentação de testes agora exige Chroma dedicado58000, preservando a porta
de desenvolvimento8001. Gate completo final e segunda convergência ainda pendentes.

## Gate completo e último limite de entrada — 2026-11-14

No código publicado em2700610, `POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test
POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000 uv run --no-sync pytest -q --tb=short`:
**1254 passed**, zero skips/falhas,26 warnings preexistentes,353.28s. Inclui todos os
aceites de conhecimento com Chroma real; a configuração reservada resolveu os gates.

Segunda revisão encontrou um único partial/MEDIUM em FR-005/SC-007: conversão de ano1
com offset pode ultrapassar o intervalo UTC do Python, gerando OverflowError em vez de
input inválido. T040 acrescentada em nova fase append-only, sem alterar spec/plano.
Três regressões reproduziram OverflowError (UTC inferior/superior e fuso da unidade).
A normalização traduz somente esse erro conhecido para AllocationInvalid, já mapeado422.
`pytest -q tests/unit/test_reservations_domain.py tests/unit/test_reservations.py
tests/api/test_reservations.py tests/integration/test_reservations_http_flow.py
tests/architecture --tb=short`: **39 passed**,10.55s, zero skips. Ruff global, formato581
arquivos e mypy544 arquivos PASS após a correção. Próximo: repetir gate completo sobre
essa correção e encerrar as40 tarefas após a convergência limpa.

## Aceite final e convergência limpa — 2026-11-14

Código/testes finais publicados e remoto confirmado em **753ace35ca243c58d76bbf03461593e8bc4f2078**.
A regressão completa foi repetida sobre esse código após a última correção:

```sh
POUSADA_TEST_DATABASE_URL='postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test' POUSADA_TEST_CHROMA_URL='http://127.0.0.1:58000' uv run --no-sync pytest -q --tb=short
```

**1257 passed**, **zero skips/falhas**, 325.80s;25 deprecation warnings preexistentes da
Twilio/aiohttp. PostgreSQL17 real e ChromaHTTP1.5.9 dedicado foram usados; embeddings
determinísticos dos testes, sem provedor pago. Ruff global PASS; format --check global
581 arquivos; mypy src tests PASS,544 arquivos, executados após a última alteração de código.
A regressão inclui metadata/alembic check em processo novo, migrações completas, CLI em
processos reais e as disputas em sessões distintas; concorrência de produto não foi
substituída por simulação.

Terceira avaliação de speckit-converge, após executar as tarefas corretivas, reavaliou
17FR,8SC,20 cenários,7 decisões do plano,6 princípios e40 tarefas. **Convergido: zero
missing/partial/contradicts/unrequested remanescentes.** Spec/plano não foram reescritos,
nem se criou fase vazia: tasks.md ficou byte a byte igual durante a avaliação (SHA256
2dbff2a21d6c792cffc59f2e994f3700685b127d37453d01a2ce6e2eb4eb86ab). A atualização posterior
dos marcadores é o encerramento do implement, não uma alteração do resultado da revisão.
Prerequisites --require-spec --require-tasks --include-tasks resolveu a feature correta.
Sem extensions.yml: nenhum hook before/after tasks/implement/converge registrado.

| Aceite | Evidência atual |
| --- | --- |
| FR001–005/015, SC001/003/007/008 | DTOs/datas/DST, segmentos completos, SQL scoped e HTTP real em test_reservations*, com quatro perfis, revogação, unidade inativa, cursores/densidade e quantidade estrita. |
| FR006–010/016/017, SC002/005/006/008 | Bloqueios/histórico, edição/release e rollback no commit HTTP; schema operacional único, sem itens/reservas/cobranças fictícios. |
| FR008/011/012, SC002/004 | Lock observado em PostgreSQL, criação/edição/liberação/expiração/capacidade em disputa; CLI real, lote128+1, falha/retomada, tenant suspenso e SIGTERM. |
| FR013/014, SC002/006 | Guarda obrigatória na rota do catálogo,1001 ocupações, modo/base com histórico e serviço arquivado, código imutável e auditoria de dimensões. |
| Constitution I–VI | Um agregado/uma tabela, ports puros, lifecycle/arquitetura, transação na borda, FK/EXCLUDE reais e evidências sem skips. |

As40 tarefas estão concluídas. IMP-013 pode ser fechado; IMP-014/023, confirmação
comercial completa de CA-009, pagamentos, frontend e políticas DP-009/010/011 permanecem
no recorte futuro já registrado. Não houve deploy de produção nem mensagens externas.
Execução inteira por um único agente, sem delegação ou comandos/testes simultâneos.
Todos os marcos foram commitados e enviados normalmente à main com SHA remoto conferido.
Este fechamento altera somente documentação e marcadores; não requer repetir a regressão.
Próximo passo: selecionar o próximo pacote autorizado; nenhum trabalho de IMP-014 iniciado.
