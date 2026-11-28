# Verificação — IMP-012-A

## Estado em 2026-11-08 (Fortaleza)

Implementação autorizada pelo responsável após conferir spec, plan e tasks aprovados.
Checklist funcional: 16 itens aprovados, nenhum pendente. Domínio/ports e fundação de
persistência foram implementados por Luna/max, revisados e verificados pelo principal.
Os fluxos HTTP de publicação, edição de metadados e retirada, seus workers e o
coordinator/rota de busca foram integrados e verificados por marcos. Restam os aceites
cruzados finais, logging e convergência; nenhuma história foi declarada encerrada.
A promoção por manifesto T015 está verificada no worker.
IMP-012-A não está concluído e IMP-012-B permanece obrigatório.

A skill `SDD/.agents/skills/pousada-implementation/SKILL.md`, o AGENTS.md e a constitution
2.2.0 registram delegação da implementação, revisão/correção pelo principal e autorização
de commit/push dos marcos verificados. Governança publicada em `530afc3`.

## Regressão de partida (antes do código IMP-012-A)

Executada na raiz `/Users/luizreboucas/projects/agentes_pousada`, em Python 3.12.13:

| Comando | Resultado |
| --- | --- |
| `uv run python /Users/luizreboucas/.codex/skills/.system/skill-creator/scripts/quick_validate.py SDD/.agents/skills/pousada-implementation` | Skill válida. O Python do sistema não tinha PyYAML; a verificação foi executada no ambiente do projeto. |
| `uv run pytest -q tests/unit tests/architecture` | 468 passaram. |
| `uv run ruff check --no-cache src tests` | Passou. |
| `uv run ruff format --check src tests` | 422 arquivos formatados. |
| `uv run mypy src tests` | Falha preexistente no macOS: `document_parser_process.py:74`, código Linux considerado inalcançável. |
| `uv run mypy --platform linux src tests` | Passou, 422 arquivos; Linux é o alvo de execução aprovado. |
| `POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000 uv run pytest -q` | 739 passaram, zero skips, 43,43s. |

Docker Desktop local iniciado. Serviços descartáveis exclusivos desta verificação:
`pousada-imp012-postgres` (PostgreSQL 17, banco `pousada_test`, loopback 55432) e
`pousada-imp012-chroma` (Chroma HTTP 1.5.9, loopback 58000). A porta 5432 já era usada
por outro projeto e não foi alterada. A suíte real aplica migrations e limpa somente o
banco dedicado. Embeddings determinísticos; nenhuma chamada paga, conta real Twilio,
mensagem externa ou dado de cliente. Avisos de depreciação BasicAuth/aiohttp/Twilio
preexistentes não são prova de validação operacional externa.

## Correção da verificação entre plataformas

Luna/max implementou em worktree isolado a correção mínima da guarda Linux do parser:
`sys.platform == "linux"`, reconhecida pelo mypy. O principal revisou o diff e integrou
`3b512bb`; não mudou os limites de CPU/memória nem os formatos de ingestão. No checkout
principal, `uv run mypy src tests` e `uv run mypy --platform linux src tests` passaram
nos 422 arquivos; Ruff e formatação passaram; os seis testes de extração passaram.
A falha nativa registrada na regressão de partida está resolvida.

## Checkpoint A — domínio e ports revisados

Implementação em dois worktrees Luna/max, com revisão independente Sol/high e revisão
final do principal. Commits integrados na branch `codex/imp012-domain`: `e2e4b44`,
`070af11`, `232b6ce` e `2a5ff9b`. Nenhum consumidor SQL/HTTP/worker foi delegado antes
da aprovação dos tipos e ports. Novos agregados têm factories explícitas e foram incluídos
no teste de arquitetura. Hash de ingestão e seus valores originais não foram alterados.

Correções da revisão: ACK exige geração atual e `processed`; cancelamento antes do início
não fabrica `started_at`; documento terminal não mantém ponteiro; verificação exige lote
completo; projeção publicada reproduz o hash base e inclui esse hash na assinatura própria;
datas anteriores a 1970 continuam aceitas; metadados livres existentes não ganham novas
chaves proibidas; fontes usam `ChunkLocator`; conflitos são detectados antes do limite,
preservando múltiplos trechos da mesma versão e sem textos quando testemunhas não cabem.

| Verificação | Resultado |
| --- | --- |
| `pytest -q tests/unit/test_knowledge_*.py tests/architecture/test_lifecycle.py` | 90 passaram no worktree implementador. |
| `ruff check --no-cache src tests` e `ruff format --check src tests` | Principal confirmou aprovação e 430 arquivos formatados. |
| Mypy estrito Linux com `MYPYPATH=src`, domínio knowledge completo, quatro testes de domínio e lifecycle (configuração isolada para o foco) | Principal confirmou aprovação em 31 arquivos. |
| `uv run mypy src tests` no worktree com `PYTHONPATH`/`MYPYPATH` locais | Principal confirmou 41 erros de instanciação em cinco arquivos, todos por adapters/fakes sem `save_document` ou `get_active`. São implementações reais previstas em T014; não foram contornados com stubs ou suppressions. |
| Suíte completa com PostgreSQL/Chroma locais reais e código do checkpoint | 762 passaram e um falhou, zero skips, 38,72s. |

A falha da suíte completa é `tests/api/test_knowledge_documents.py::test_http_registers_replays_and_versions_text_and_uploads`:
o teste antigo marca uma versão como publicada diretamente em SQL, sem `published_at`.
O domínio agora exige o fato de publicação; coluna/mapping e fixture coerente pertencem
a T011/T012. Não foi inventado um horário durante reconstituição para fazer o teste passar.
Essa dependência e os adapters de T014 impedem integrar o checkpoint isolado em `main`.
O checkpoint é publicado na branch de trabalho; domínio e fundação entrarão juntos na
principal somente após aprovação da regressão e tipagem completas.

Comandos do principal usam `UV_PROJECT_ENVIRONMENT=/Users/luizreboucas/projects/agentes_pousada/.venv`
e `PYTHONPATH`/`MYPYPATH` do worktree para garantir que verificam o código dessa branch.
Integrações continuam no banco dedicado `pousada_test` em 55432 e Chroma HTTP em 58000.
O checkpoint não executa publicação/retirada/busca completas nem prova o aceite das histórias.

### Revisão da projeção histórica

Em `aadf19a`, Luna/max acrescentou `PublicationOperation.document_revision`: revisão
capturada do job, independente da revisão atual do documento. O contrato e a regressão
preservam cleanup na revisão 7 quando o documento já está na revisão 9, fornecendo o fato
necessário para retry histórico. A projeção também valida a coerência de kind/status.
O implementador passou 91 testes de conhecimento/lifecycle, Ruff/formato e mypy focado;
o principal revisou o diff e confirmou nove testes de publicação/lifecycle antes do push
na branch de trabalho. Não houve coluna nova nem ampliação de workflow.

## Fundação SQL e repositórios — gate aprovado

Integrados na branch `codex/imp012-foundation`: schema/migration/mappers de `6009f54`
como `e2af985`, e repositórios de `d82d424` como `32e72c3`, sobre o domínio revisado.
Implementação em dois worktrees Luna/max com bancos separados; revisão estática adicional
Sol/high e revisão final do principal. O principal integrou e repetiu os checks abaixo.

| Comando no checkout integrado, com ambiente/PYTHONPATH do worktree | Resultado |
| --- | --- |
| `uv run --no-sync pytest -q tests/integration/test_knowledge_publication_persistence.py tests/integration/test_migrations.py tests/api/test_knowledge_documents.py::test_http_registers_replays_and_versions_text_and_uploads tests/architecture/test_lifecycle.py` | 9 passaram, 2,40s. |
| `uv run --no-sync ruff check --no-cache .` | Passou, incluindo migrations. |
| `uv run --no-sync ruff format --check .` | 470 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 435 arquivos, configuração oficial do projeto. |
| `uv run --no-sync mypy --platform linux src tests` | Passou, 435 arquivos; alvo de produção também verificado. |
| Suíte completa com `POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test` e `POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000` | **780 passaram, zero skips**, 40,81s. |

Os 41 erros de instanciação do checkpoint isolado foram resolvidos com métodos reais nos
adapters e fakes. O teste antigo de publicação sintética agora informa `published_at` e
`updated_at` coerentes e limpa o fato ao restaurar a fixture; reconstituição/migration não
inventam datas. A fixture não comprova o fluxo de publicação do IMP-012-A.

A migration real comprova upgrade/downgrade/reupgrade, preflights, unicidade concorrente,
FKs de escopo, cursores e CHECKs temporais/ponteiro. Projeções de operação leem somente
`current_event_id`, mostram falha efetiva após crash e preservam SQL `succeeded` após
ACK perdido; status de publicação não é mascarado por cleanup posterior. GETs não escrevem.
Cursores selecionam IDs exatos de um par versão/índice, inclusive records não liquidados;
claims físicos incluem gerações antigas via joins relacionais, sem varrer payloads.

T009–T014, T016 e o repositório de T031 foram concluídos. A parte de T015 que exige
promoção condicionada ao manifesto externo continua pendente de US1. Schema/API design
receberam a descrição da fundação; rotas, workers, promoção e pesquisa ainda não foram
implementados/aceitos. Nenhum provedor pago, cliente real ou atendimento externo foi usado.

## Contratos de eventos e erros — primeira entrega de US1

O commit Luna/max `6959bbd` foi revisado e integrado como `7c0b51b`. Acrescenta erros
tipados de comando/índice em application e builders de publicação/limpeza com UUID5,
geração, revisão e horários explícitos. Retry usa identidade estável de job/chave, com
hash da intenção persistido; payloads não contêm texto, vetor ou namespace. Nenhum fluxo
HTTP/worker novo foi declarado concluído por essa entrega.

O principal confirmou 100 testes unitários de knowledge/lifecycle, `mypy src tests`
oficial sem erros em 437 arquivos, Ruff e 472 arquivos formatados. A última suíte completa
permanece a de 780 testes da fundação; esta entrega pura recebeu verificação focada e
não foi apresentada como novo aceite de publicação/retirada.

As três frentes seguintes foram reenviadas aos mesmos agentes Luna/max após uma
interrupção por limite de uso na execução anterior: publicação/metadados e wiring comum
em `codex/imp012-publication`, retirada/ingestão obsoleta em `codex/imp012-retirement`,
e adapter externo em `codex/imp012-chroma`. Os worktrees e bancos de teste são separados.
A disponibilidade foi conferida novamente e o trabalho retomou sem trocar o modelo.

## Adaptador Chroma de publicação e limpeza — gate aprovado

Luna/max entregou `d533f40`, revisado e integrado pelo principal como `5a515c3`.
O adaptador recebe índice/perfil puros, abre a coleção existente em cada operação e
atualiza somente metadados de IDs existentes, com readback exato e manifesto completo.
Publicação e exclusão têm lotes de até 32 IDs; abertura tem limite de 2 segundos e a
operação inteira de até 8 segundos. Não cria coleções, recebe texto nem modifica embeddings.

A revisão corrigiu o encerramento do cliente: Chroma 1.5.9 não oferece close público e
sua limpeza privada drena um pool compartilhado. Nesse SDK, `aclose` libera o handle do
adaptador sem encerrar esse pool. A integração real confirmou transporte ainda aberto,
ingestão utilizável após o fechamento, embeddings idênticos após publicação, replay,
manifesto, exclusão de somente um ID e falha recuperável para coleção ausente. Coleções
sintéticas têm nomes UUID e somente as criadas pelo teste são removidas; não há reset.

| Verificação do principal no checkout integrado | Resultado |
| --- | --- |
| `uv run --no-sync pytest -q`, com PostgreSQL `pousada_test` em 55432 e Chroma HTTP em 58000 | **808 passaram, zero skips**, 40,79s; inclui os 19 testes novos do adaptador. |
| `uv run --no-sync ruff check --no-cache .` | Passou. |
| `uv run --no-sync ruff format --check .` | 475 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 440 arquivos, configuração oficial nativa. |

Usados os mesmos `UV_PROJECT_ENVIRONMENT`, `PYTHONPATH` e `MYPYPATH` explícitos do
worktree integrado. Testes de 429/503, timeout, cancelamento e respostas inconsistentes
usam doubles e não representam falha induzida no serviço real. Indisponibilidade,
timeout e readback inconsistente permitem retentativa; erros de binding/configuração,
rejeição e lote inválido são terminais. Os avisos Twilio preexistentes continuam sem
relação com validação operacional externa.

T021 concluída. A parte externa de exclusão de T032 está disponível, mas T032 continua
pendente do worker e de suas proteções SQL. Busca Chroma T041 foi liberada para Luna/max
no mesmo adaptador, sem antecipar reindexação B. Nenhuma rota/worker de publicação ou
retirada, história completa ou pacote IMP-012 inteiro foi declarado concluído.

## Comandos de retirada — checkpoint de aplicação

Luna/max entregou `aa9c24f` e a correção `0461dda`, revisados e integrados pelo principal
como `280bebd`/`e1cbb14`. O caso de uso de retirada exige autorização atual, trava tenant
antes do documento e retira o ponteiro na mesma operação que cria o job/evento de limpeza
e auditoria. Cancela publicação pendente sem alterar a fila existente. Retry usa a revisão
salva do cleanup, preserva cursor e início, e distingue a geração aceita pela chave antiga
da geração atual do job. O histórico é autorizado e não escreve.

DTOs de resposta ainda sem projeção efetiva foram retirados deste checkpoint. Permanecem
os comandos estritos e o cursor opaco, com limites e rejeição de base64/JSON malformados.
Nenhuma rota, factory ou worker consome esses comandos ainda; os testes são unitários
com doubles e não comprovam a transação PostgreSQL nem a limpeza externa completa.

O principal confirmou `pytest -q tests/unit/test_knowledge_*.py tests/architecture`:
**131 passaram**, 2,93s; Ruff sem cache em `.` aprovado, 478 arquivos formatados e
`mypy src tests` oficial aprovado em 443 arquivos. Usou o ambiente e os caminhos explícitos
do worktree integrado. A última regressão completa continua a de **808 testes** do
adaptador; não foi somada uma suíte completa sem executá-la. T027–T030/T032–T034 seguem
abertas para os fluxos, API, worker, proteções de ingestão obsoleta e integração real.

## Consulta Chroma e identidade de limpeza — gate aprovado

Consulta Luna/max `8536a49` revisada pelo principal e integrada como `af9422b`.
Usa somente `query_embeddings`, metadados/distâncias e coleção existente, com índice
ativo, perfil persistido, até 200 candidatos e filtros obrigatórios do servidor. O escopo
geral usa um predicado direto; dois ou três ramos distintos usam OR sem ramo unitário.
Respostas malformadas, hashes/bindings inválidos e distâncias não finitas falham de modo
seguro. A consulta externa ainda não é o endpoint de pesquisa autorizado/revalidado em SQL.

O helper específico de intenção de limpeza `d97e51b`/`35f7b42` foi revisado e integrado
como `0c21720`/`c2167ef`. O caller deve segurar os locks e provar que o alvo não pode
voltar a ser corrente. A identidade canônica versionada inclui o efeito físico/claim e
o fence; replay mantém o job/cursor concluído, enquanto outro claim cria uma nova limpeza
com cursor inicial. Teste golden fixa a chave durável. Retry de cleanup agora também
valida tipo, revisão, geração e ordinal do evento corrente.

| Verificação do principal sobre `af9422b` e dependências | Resultado |
| --- | --- |
| Suíte completa `uv run --no-sync pytest -q`, PostgreSQL `pousada_test` em 55432 e Chroma HTTP em 58000 | **839 passaram, zero skips**, 40,13s. |
| `uv run --no-sync ruff check --no-cache .` | Passou. |
| `uv run --no-sync ruff format --check .` | 479 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 444 arquivos. |

Ambiente/PYTHONPATH/MYPYPATH explícitos do worktree integrado, como nos gates anteriores.
A suíte inclui 42 testes do adaptador e oito de retirada; a integração de query comprova
coexistência geral/pousada/recurso e exclusão de alvos diferentes no Chroma HTTP real.
Casos de falha e payloads malformados continuam testes com doubles. Foram observados
26 warnings: depreciações Twilio e um aviso Pydantic de alias no teste concorrente já
existente de documentos; nenhum skip ou falha. Nenhuma chamada paga ou dado de cliente.

T041 concluída. T042 foi delegada a Luna/max para revalidação knowledge em PostgreSQL,
com banco isolado `pousada_search_test`. Aplicação/coordenador/rota de busca e seus
aceites finais continuam pendentes. O gate separado de request/retry de publicação ainda
não foi integrado: revisão Sol/high encontrou replay quebrado no retry de verify e
precedência do handler 404; correções e regressões foram devolvidas a Luna/max.

## Solicitação e retry de publicação — checkpoint revisado

Gate Luna/max `0adc9b5` e correção `74dd745` integrados pelo principal como
`0f551d8`/`54e4764`. Solicitação valida autorização atual, revisão/ponteiro, fonte READY
com ACK, perfil/índice persistidos, vigência e escopo; replay vem antes das verificações
que o progresso já tornou antigas. Retry preserva a intenção lógica/cursor e informa
separadamente a geração aceita pela chave. Uma intenção falha anterior só é superada
quando o evento corrente é efetivamente terminal; efeitos já iniciados ganham limpeza
exata na nova revisão, preservando a publicação em uso.

Revisão independente Sol/high reproduziu duas falhas apesar dos testes focados verdes:
retry de verificação mantinha `verify_event_id` antigo e quebrava o replay; handler
numérico 404 impedia o código declarado de chegar ao handler comum. Luna/max corrigiu
ambos com regressões. O principal revisou o diff e confirmou a integração abaixo.
Strings, dicts e enums desconhecidos conservam o fallback HTTP anterior; somente códigos
StrEnum declarados têm mensagens estáticas próprias. Shared não importa knowledge.

| Verificação do principal sobre `54e4764` e dependências | Resultado |
| --- | --- |
| Suíte completa `uv run --no-sync pytest -q`, PostgreSQL `pousada_test` em 55432 e Chroma HTTP em 58000 | **860 passaram, zero skips**, 57,59s. |
| `uv run --no-sync ruff check --no-cache .` | Passou. |
| `uv run --no-sync ruff format --check .` | 482 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 447 arquivos. |

Mesmo ambiente/PYTHONPATH/MYPYPATH explícitos dos gates anteriores. Os novos testes de
comando usam doubles; a API testada neste checkpoint é a tradução HTTP comum de erros,
não as futuras rotas de publicação. A regressão real de PostgreSQL/Chroma existente
continua verde, sem representar aceite do novo worker ainda ausente. Avisos Twilio:
25 nesta execução. Nenhuma chamada paga, mensagem externa ou dado real de cliente.

T024 concluída. Request/retry e status já têm aplicação/DTOs, mas T017–T020/T022–T023 e
T025–T026 continuam abertas para os testes restantes, metadata, rotas, settlement e wiring.
Próximo gate delegado a Luna/max: worker de publicação e prova do manifesto externo.
Retirada/limpeza e revalidação SQL de busca continuam em frentes isoladas. T015, aceites
completos das histórias, convergência e reindexação B continuam pendentes.

## Projeção SQL da busca — gate aprovado

Luna/max entregou `b9b4919`, revisado e integrado pelo principal como `f8a5539`.
O repo implementa o port explícito, lê somente models de knowledge e aplica filtros
vinculados de escopo, categoria/idioma, vigência e metadados JSONB no PostgreSQL.
Confere ponteiro atual, versão pronta/publicada e job de publicação bem-sucedido com
sua revisão lógica; não exige igualdade com a revisão de intenção atual do documento.
Recompõe hashes e bindings por chunk e mantém fingerprints estáveis da versão.

Prepare/validate não selecionam source_text nem texto de chunks; a fase final recebe
somente os IDs selecionados e revalida os vínculos antes de ler os textos. Tipo da origem
vem da versão, não do campo inicial do documento. O repo não autoriza identidade/catalogo
e não cria transações: o coordinator futuro fornecerá os ports públicos na mesma
transação final READ ONLY REPEATABLE READ antes da primeira leitura.

O principal corrigiu os testes em `988ae46`: normalizou a inspeção do SQL para detectar
texto com ou sem aspas nos identificadores e isolou expiração, superseded e falha do job
em dados independentes. A primeira tentativa de corrigir o teste alterava valid_until
e foi rejeitada pelo trigger de imutabilidade; o teste foi corrigido sem mudar schema ou
relaxar invariantes. O código do repositório não precisou mudar nessa revisão.

| Verificação do principal no checkout integrado | Resultado |
| --- | --- |
| `uv run --no-sync pytest -q tests/integration/test_knowledge_search_repositories.py tests/unit/test_knowledge_retrieval_domain.py`, PostgreSQL `pousada_test` em 55432 | **21 passaram**, 1,08s: oito casos PostgreSQL e 13 do domínio. |
| `uv run --no-sync ruff check --no-cache .` | Passou. |
| `uv run --no-sync ruff format --check .` | 484 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 449 arquivos. |

Mesmo ambiente/PYTHONPATH/MYPYPATH explícitos dos gates anteriores. Dados SQL são
sintéticos: esse aceite verifica queries reais, incluindo tipo JSONB, referência,
projeções e invalidação após validate; não é publicação end-to-end ou revalidação de
identidade real durante HTTP. A última suíte completa continua em **860 testes**.
T042 concluída. T035/T040 de aplicação pura foram delegadas ao mesmo Luna/max; endpoint,
coordinator, sessão curta de auth e aceites T037/T038 continuam pendentes.

## Ingestão obsoleta e composição — checkpoint verificado

Luna/max entregou os commits reais `9951035befeb5f2e8cc215c094f83d4c5364e31b`,
`33c7b32` e o wiring `65aeb3a`; integrados pelo principal como
`7624b1e`/`36788c8`/`8159cd8`. Ingestion exige os repositórios de publicação e
limpeza, recebidos pelo factory existente com a mesma sessão/outbox; não há fallback
opcional ou implementação vazia para satisfazer tipagem.

Preflight/settlement de fonte retirada viram no-op sem gravar falha na versão antiga.
O callback após upsert verifica a retirada antes de retornar por lease/geração antiga e
agenda intenção exata de limpeza. O guard preserva a versão corrente e Draft ainda
publicável/com retry válido; inclui Draft cujo job de publicação foi cancelado ou ficou
obsoleto pelo fence. Essa lacuna foi identificada pelo principal e corrigida por Luna/max
antes da integração. Falhas recuperáveis retornam ao worker quando o trabalho permanece
válido, sem impedir a retomada automática.

| Verificação do principal sobre `8159cd8` e dependências | Resultado |
| --- | --- |
| Suíte completa `uv run --no-sync pytest -q`, PostgreSQL `pousada_test` em 55432 e Chroma HTTP em 58000 | **871 passaram, zero skips**, 41,82s. |
| `uv run --no-sync ruff check --no-cache .` | Passou. |
| `uv run --no-sync ruff format --check .` | 484 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 449 arquivos. |

Mesmo ambiente/PYTHONPATH/MYPYPATH explícitos dos gates anteriores. O novo cenário de
callback perdido/retirada e sua idempotência é unitário com doubles. A regressão completa
inclui o pipeline PostgreSQL/Chroma já existente, mas a corrida específica de late write
com Chroma HTTP real e a prova concorrente dos locks de cleanup ainda não foram entregues.
T029/T032 e o aceite completo de US2 continuam abertos. Nenhuma nova rota de retirada ou
worker de cleanup foi integrado neste checkpoint; 25 warnings Twilio nesta execução.

## Aplicação pura da busca — gate aprovado em 2026-11-07

Luna/max entregou `d1bbfe34`, revisado e integrado pelo principal como `4ad7330`.
Prepare, Query e Resolve coordenam apenas ports e valores puros: autorização inicial e
final, perfil persistido, embeddings/candidatos limitados, conflitos antes do corte e
leitura de texto somente após seleção. O cap bruto de 200 continua incompleto mesmo
quando SQL elimina candidatos. Perfil RETIRED compatível é legível; DISABLED não é.

A revisão do principal preservou a regra de catálogo: FUTURE e UNAVAILABLE são alvos
correntes, sem inferir disponibilidade comercial; ARCHIVED bloqueia o escopo.
Revisão independente Sol/high não encontrou finding bloqueante e executou 30 testes
focados mais nove cenários suplementares de revogação final, todos sem leitura de texto.
Os nove cenários foram reproduções da revisão, não novos testes versionados somados à suíte.

| Verificação do principal sobre `4ad7330` | Resultado |
| --- | --- |
| `uv run --no-sync pytest -q tests/unit/test_knowledge_retrieval.py tests/unit/test_knowledge_retrieval_domain.py tests/architecture` | **39 passaram**, 1,13s. |
| `uv run --no-sync ruff check --no-cache .` | Passou. |
| `uv run --no-sync ruff format --check .` | 486 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 451 arquivos. |

Mesmo ambiente/PYTHONPATH/MYPYPATH explícitos dos gates anteriores. Testes de aplicação
usam doubles; não comprovam transação RR, auth HTTP ou fornecedor real. Última suíte
completa continua em **871 testes**. T035/T040 concluídas; a história US3 não está aceita.
Auth específica/coordinator/DTO/rota e provas de sessão/snapshot foram delegados a Luna/max
em arquivos novos, incluindo `composition/knowledge_search.py`, para isolar a edição do
wiring de publicação. O coordinator continua específico e na camada de composition,
conforme o plano; nenhum UOW genérico ou negócio no Container foi introduzido.


## Busca HTTP e snapshot final — gate aprovado

Luna/max entregou `8657677`, integrado pelo principal como `d4e7134`. Auth específica
fecha sua transação antes do coordinator; preparação fecha SQL antes de embeddings e
Chroma. A fase final inicia com `SET TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY`
e revalida identidade, tenancy, catálogo e candidatos na mesma snapshot antes do texto.
O coordinator específico fica em `composition/knowledge_search.py`, refinamento de
organização documentado no gate anterior, preservando a arquitetura do plano.

A revisão independente Sol/high confirmou 45 testes focados com PostgreSQL dedicado e
sem findings funcionais. O principal encontrou dois erros nas verificações de arquitetura:
provider de knowledge importava adapter de identity e composition declarava um Protocol.
Corrigidos em `f5b110c`: factory de autenticação em composition e contrato gerenciado em
`domain/ports/search.py`. Revisão Sol/high aprovou o diff corretor; testes de arquitetura
permaneceram inalterados. A primeira execução do principal teve 39 passes e essas duas
falhas; a repetição abaixo passou integralmente.

| Verificação do principal sobre `f5b110c` | Resultado |
| --- | --- |
| `uv run --no-sync pytest -q tests/api/test_knowledge_search.py tests/integration/test_knowledge_search_revalidation.py tests/unit/test_knowledge_retrieval.py tests/architecture`, PostgreSQL `pousada_test` em 55432 | **41 passaram**, zero skips, 3,81s. |
| `uv run --no-sync ruff check --no-cache .` | Passou. |
| `uv run --no-sync ruff format --check .` | 492 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 457 arquivos. |

Mesmo ambiente/PYTHONPATH/MYPYPATH explícitos dos gates anteriores. Pool de uma conexão
comprova liberação de auth/preparação durante I/O; sete mutações anteriores à snapshot
impedem leitura de texto. Revogação posterior à snapshot tem limite explicitamente testado.
Os testes usam publicação SQL sintética e probes determinísticos de embedding/vetor,
sem alegar publicação pelo worker ou consulta Chroma HTTP nesse fluxo.

T036/T038/T039/T044 concluídas. DTO/router estão implementados, mas T043 conserva a
integração em `main.py`, reservada ao Luna de publicação. Endpoint não está registrado
no app principal neste checkpoint. T037, workers/rotas restantes, metadata, aceites
completos, convergência e IMP-012-B continuam pendentes. Última suíte completa: **871**.


## Worker de publicação — gate aprovado

Luna/max entregou `7168551` e `c3085c8`, integrados pelo principal como `21dec0c` e
`13500fc`. O handler prepara e liquida em transações curtas, sem SQL durante update/
readback/manifesto Chroma. Somente a verificação integral permite promover o índice
BUILDING por READY para ACTIVE e trocar o ponteiro; a substituição mantém a publicação
anterior até esse ponto e agenda cleanup exato da versão substituída.

Revisão Sol/high encontrou e Luna corrigiu: rejeição indevida de lotes UPSERTED/INDEXED
preservados de geração anterior à verificação READY atual; tempo/lease capturados antes
de esperar locks; retry de perfil RETIRED já pinado. A revisão também confirmou o caso
de crash entre falha SQL e ACK da outbox: redelivery FAILED agora conserva falha terminal,
sem repetir Chroma, permitindo retry posterior. O principal restringiu a correção do repo
aos estados históricos UPSERTED/INDEXED, preservando a exclusão de PENDING/FAILED antigos
e gerações futuras. Não foi alterado o hash base ou a prova de ACK da geração atual.

Sol/high aprovou a correção após 76 testes e uma reprodução adicional de lease expirada
enquanto aguardava lock, sem renovação. As fontes READY da integração são sintéticas;
o worker de publicação e a substituição usam PostgreSQL/outbox e Chroma HTTP reais.
Isso não é a execução integral do pipeline de ingestão anterior.

| Verificação do principal sobre `13500fc` | Resultado |
| --- | --- |
| Suíte completa `uv run --no-sync pytest -q`, PostgreSQL `pousada_test` em 55432 e Chroma HTTP em 58000 | **920 passaram**, zero skips, 45,67s; 25 warnings Twilio preexistentes. |
| `uv run --no-sync ruff check --no-cache .` | Passou. |
| `uv run --no-sync ruff format --check .` | 494 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 459 arquivos. |

Mesmo ambiente/PYTHONPATH/MYPYPATH explícitos dos gates anteriores. Antes de integrar este
worker, o principal também rodou toda a revisão `a60d854`: **903 passaram**, zero skips,
45,06s, com os mesmos serviços reais.

T015/T017/T020/T022 concluídas. T019 conserva replay e redelivery após sucesso no aceite
PG/Chroma. T018/T023/T025/T026 seguem abertos: factories/registro do worker e rotas de
publicação ainda não estão integrados. Cleanup/API recebem correções de revisão; busca
real T037 e metadata seguem delegadas em worktrees isolados. Nenhuma história nem o
pacote pai foram declarados concluídos; convergência e IMP-012-B continuam obrigatórios.


## Retirada HTTP e limpeza durável — gate aprovado

Integrados os commits Luna/max `082dbb7`/`dc9121b`/`8fdefeb`/`c3f1f9`/`9c8fa67`,
com correções `9f15094` e `36340ff`. O checkpoint integrado anterior à correção de teste
do principal é `42ac9d5`. Arquivar/excluir revoga SQL e enfileira cleanup; rotas, provider
e handler estão registrados no app/worker principal. O worker compartilha seu cliente
vetorial lazy e faz delete/readback por IDs exatos, até32, sem sessão SQL durante I/O.
Não há remoção de collection nem expansão genérica do ciclo de recursos do worker.

Sol/high confirmou dois bugs de recuperação e aprovou suas correções com 17 testes:
redelivery após commit de cleanup FAILED agora preserva falha permanente do evento,
sem nova I/O, permitindo retry; Draft expirado com publicação SQL FAILED e evento ainda
PROCESSING passa pelo binding exato e aguarda claims físicos. Os novos testes desses
crashes usam PostgreSQL/Worker reais e cliente vetorial fake para provocar/contar falhas.
Os guards continuam protegendo Draft vigente e a versão corrente.

O teste já existente de indisponibilidade/retry usa Chroma HTTP real. Uma barreira segura
um upsert preparado/claimado antes da retirada, posterga seu envio HTTP até depois do
cleanup inicial e comprova nova intenção após o callback e a ausência no segundo cleanup.
Ele **não comprova HTTP já aceito pelo servidor antes da retirada**. O teste concorrente
PostgreSQL também confirma a ordem tenant-primeiro entre cleanup e retry.

O principal encontrou uma asserção potencialmente vazia na fixture HTTP: ambos os
documentos iniciais eram drafts sem ponteiro. Corrigiu o teste em `2830933`, mantendo
código de aplicação: archive agora parte de PUBLISHED/READY com ponteiro e revisão1,
confirma revisão2, ponteiro SQL nulo, versão ARCHIVED e published_at preservado antes
de qualquer cleanup. A fixture publicada é sintética; não representa publicação prévia
pelo worker. O DELETE/replay/permissões/histórico continuam no mesmo teste JWT real.

| Verificação do principal | Resultado |
| --- | --- |
| Suíte completa sobre `42ac9d5`, `uv run --no-sync pytest -q`, PostgreSQL `pousada_test` em 55432 e Chroma HTTP em 58000 | **930 passaram**, zero skips, 47,42s; 25 warnings Twilio preexistentes. |
| Após a correção do teste, `uv run --no-sync pytest -q tests/api/test_knowledge_retirement.py tests/integration/test_knowledge_retirement.py tests/unit/test_knowledge_retirement.py tests/architecture` | **27 passaram**, zero skips, 3,17s, com os mesmos serviços reais. |
| `uv run --no-sync ruff check --no-cache .` e `ruff format --check .` sobre `42ac9d5` | Passaram; 498 arquivos formatados. O arquivo de teste corrigido também passou em ambos. |
| `uv run --no-sync mypy src tests`, repetido após `2830933` | Passou, 463 arquivos. |

Mesmo ambiente/PYTHONPATH/MYPYPATH explícitos dos gates anteriores. T027–T030/T032–T034
concluídas. O aceite cruzado final ainda verificará a busca após retirada de conteúdo
publicado no fluxo real. Publicação HTTP/metadata, T037, auditoria/logging, quickstart,
convergência e IMP-012-B continuam pendentes. Nenhum aceite completo do pai012.


## Referências oficiais de arquitetura e armazenamento

T045 concluída: DESIGN §11/§13 e schemas §9 descrevem o contrato012-A sem mudar RF/CA.
Documentam manifesto READY/ACK atual e lotes históricos válidos, revisão lógica separada
do índice físico, cursor/retry/late write e limite do readback, sessão final de busca e
cap/conflitos. A borda HTTP de documentos foi corrigida para `/knowledge/documents`.
A relação dos métodos é o contrato aprovado; metadata/publicação HTTP/busca completa
continuam identificadas como integração pendente. Campos source/reindex e corte de perfil
seguem explicitamente futuros em012-B. Revisão contra os contratos/código e
`git diff --check` passaram; alteração documental, sem nova alegação de execução.


## Publicação HTTP e edição de metadados — publicado em 2026-11-08

Luna/max entregou `76647b8`, `a2c0c56`, `69c2456` e a correção `1f45346`, integrados
como `b5478f7`, `68148fa`, `a306faf` e `74bd16c`. `main` e `origin/main` foram conferidos
no SHA `74bd16cd19a421c8bc593357c9ef9212fba45637` após push normal. O teste T037 continua
isolado no integrador e não foi incluído nesse push, pois recebeu finding de relógio.

Rotas de publish/retry/status e metadata usam DTOs antes de JSONResponse, autorização
JWT/gestão, CAS e erros seguros. A metadata é snapshot completo de uma nova versão da
origem mais recente pronta, com manifesto/ACK atual, arquivo ready quando aplicável e
perfil/índice persistidos. Não copia chunks/vetores/arquivo nem usa settings como fallback.
Replay ocorre antes de CAS e da prova da fonte atual, sem gerar outro pipeline. O factory
Documents exige o repo de publicação; factories, eventos de publicação e busca estão
registrados na composição principal.

Sol/high aprovou core/rotas/wiring e reproduziu quatro rejeições suplementares sem
criação: perfil retired/disabled, fonte efetivamente falha e arquivo excluído. Encontrou
DocInvalidInput sem tradução na nova rota, retornando400 em vez de422; Luna corrigiu
com regressões de escopo inválido/metadado protegido, e Sol aprovou `1f45346`.
T019 também comprova replay após sucesso, divergência de hash e redelivery entre
commit SQL SUCCEEDED e ACK, sem nova chamada Chroma.

| Verificação do principal | Resultado |
| --- | --- |
| Suíte completa sobre `b5478f7`, `uv run --no-sync pytest -q`, PostgreSQL `pousada_test` em55432 e Chroma58000 | **931 passaram**, zero skips, 46,82s. |
| Suíte completa sobre `a306faf`, mesmos serviços e comando | **936 passaram**, zero skips, 47,52s; anterior à correção HTTP422. |
| Após `74bd16c`, `uv run --no-sync pytest -q tests/api/test_knowledge_publication.py tests/unit/test_knowledge_documents.py tests/architecture` | **28 passaram**, zero skips, 2,89s, PostgreSQL real. |
| Ruff sem cache, formatação e `mypy src tests` | Passaram no integrador. A última checagem também inclui o arquivo T037 ainda não publicado; não é aceite funcional desse arquivo. |

Mesmo venv/PYTHONPATH/MYPYPATH explícitos dos gates anteriores. API usa fontes READY
sintéticas; publicação/substituição e replay usam PostgreSQL/outbox e Chroma HTTP reais.
O pipeline inteiro cadastro→ingestão→publicação→busca→retirada está delegado a Luna/max
no novo `tests/integration/test_knowledge_full_flow.py`, junto das provas de logging.
T046 continua aberta: ausência de texto em caplog vazio não seria prova suficiente.
T018/T019/T023/T025/T026/T043 concluídas; T037, aceites finais, convergência e B pendentes.

## Smoke de migração e CLI em banco vazio dedicado

Banco descartável exclusivo `pousada_imp012_smoke_test`, mesmo PostgreSQL17 em55432.
`alembic upgrade head` aplicou0001–0018 com êxito. A primeira tentativa foi rejeitada
antes da conexão porque faltavam os parâmetros de segurança de Settings; repetida com
JWT/Fernet sintéticos, sem credencial real ou fornecedor externo. Alembic recebeu
`POUSADA_DATABASE_URL` explicitamente, nunca somente a variável de testes.

`python -m pousada.worker --status` retornou seis estados zerados/nenhuma falha e exit0;
`--once` retornou claimed0/exit0. Processo contínuo permaneceu vivo e terminou com exit0
após SIGTERM real, controlado por subprocesso. Usa a composição com handlers de
publicação/cleanup, sem eventos para executar. Smoke confirma inicialização/encerramento,
não processamento fim a fim; este continua no aceite específico.


## Busca real de fontes e teto de candidatos — gate aprovado

Luna/max entregou `a587a218` e a correção `5551268`, integrados como `63ededc` e
`e77a7b2`. Sol/high encontrou um teste que usava relógio ambiente com fontes expirando
sete dias após NOW fixo; reproduziu a falha futura e aprovou a correção para relógio
comum determinístico. Dois testes passaram normalmente e os mesmos dois com o relógio
ambiente simulado um ano à frente; essas reproduções da revisão não são novos testes
versionados somados à suíte.

Fontes READY iniciais são sintéticas. A partir delas, publicação, claims/ACK de outbox,
metadata/readback/manifesto e query usam PublicationHandler/PostgreSQL/Chroma HTTP reais.
A busca confirma escopos company/property/resource/service, estados de catálogo FUTURE/
UNAVAILABLE sem revogação indevida, JSON bool distinto de número, vigência, proveniência
e perfil persistido. Mantém a versão antiga durante preparação/falha, muda após swap e
não devolve texto após retirada SQL, mesmo com vetor residual no Chroma.

O segundo tenant agora tem fonte SQL realmente publicada pelo handler e presente em sua
collection antes da contaminação da collection A com seu vetor. A busca A não devolve
essa fonte. Isso reforça a fixture inicial que tinha apenas um vetor estrangeiro sem
fonte SQL legítima. O isolamento SQL específico também tem testes no gate T042.

O cenário de teto usa320 vetores publicados em duas versões (256 fora do filtro livre
e64 matching), confirma janela real de200 contendo ambos os grupos, filtro livre apenas
no PostgreSQL e20 fontes com retrieval_incomplete. O ensaio inicial com201 vetores variou
recall/tamanho no HNSW e não ficou como dependência de contagem exata por grupo. Não há
alegação de pesquisa semântica exaustiva ou teste de fornecedor pago.

| Verificação do principal sobre `e77a7b2` | Resultado |
| --- | --- |
| Suíte completa `uv run --no-sync pytest -q`, PostgreSQL `pousada_test` em55432 e Chroma HTTP em58000 | **938 passaram**, zero skips, 51,49s; 25 warnings Twilio preexistentes. |
| `uv run --no-sync ruff check --no-cache .` | Passou. |
| `uv run --no-sync ruff format --check .` | 501 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 466 arquivos. |

Mesmo ambiente/PYTHONPATH/MYPYPATH dos gates anteriores. T037 concluída. T046/T047 usam
um novo aceite combinado em `tests/integration/test_knowledge_full_flow.py`, refinamento
de organização para isolar edição e provar cadastro/ingestão completos e logging positivo.
T048–T051, convergência e recorte B continuam pendentes; o módulo12 inteiro permanece aberto.


## Primeira implementação completa de A — jornada HTTP/worker e logging

Luna/max entregou `969d804`, integrado como `cf76586`, no novo
`tests/integration/test_knowledge_full_flow.py`. É o refinamento documental de organização
já registrado para T046/T047: não altera intenção/spec/plan, isola a frente de aceite
e mantém os testes de publicação específicos. Sol/high aprovou e executou o teste real
em banco dedicado, sem achados bloqueantes.

A jornada usa JWT e create_app reais, factories da composição e build_worker reais,
PostgreSQL/outbox/ACK e Chroma HTTP. Não injeta READY ou publicação por SQL: cadastra texto,
processa ingestão completa, publica, busca com proveniência, cria snapshot de metadados,
reprocessa nova versão com novos IDs, mantém/troca ponteiro, arquiva com vetor residual
e termina cleanup/histórico. Somente os providers de embeddings são determinísticos.
Não comprova fornecedor pago nem repete a jornada completa para uploads; uploads e suas
falhas permanecem cobertos pela regressão011 e pelas provas específicas/unitárias.

T046 agora tem prova positiva de registros INFO http.response e outbox_job_settled,
inspeciona record.__dict__, payloads e auditoria e verifica ausência de bearer, pergunta
e textos privados. As fixtures executam Alembic fileConfig no mesmo processo e desabilitam
loggers existentes; o teste reabilita somente os dois emitters e restaura seu estado.
O principal esclareceu esse comentário em `4dcb853` e corrigiu apenas formatação em
`fa8aeab` após o primeiro format-check apontar o novo arquivo. Não mudou aplicação/logging.

| Verificação do principal | Resultado |
| --- | --- |
| Suíte completa `uv run --no-sync pytest -q`, PostgreSQL `pousada_test` em55432 e Chroma58000, código `cf76586`/`4dcb853` | **939 passaram**, zero skips, 51,46s; 25 warnings Twilio preexistentes. A mudança posterior de formato não altera os testes. |
| `uv run --no-sync ruff check --no-cache .` e `ruff format --check .`, após formato | Passaram; 502 arquivos formatados. |
| `uv run --no-sync mypy src tests` | Passou, 467 arquivos. |

Mesmo venv/PYTHONPATH/MYPYPATH dos gates anteriores. A suíte completa inclui arquitetura,
regressão011, migrations reais, todas as histórias012-A e os caminhos do quickstart:

| Quickstart | Evidência executada na suíte completa |
| --- | --- |
| 1 publicação/substituição/replay | Integração publication e novo full_flow; perfil incompatível e fences nos testes de aplicação/API. |
| 2 metadata completa/origem/perfil | Unitários documents, API publication e full_flow manual; arquivo ready/retired/mismatch rejeitados nas provas específicas. |
| 3 vigência atual | Casos de limite de publicação/domínio e recuperação Chroma/SQL com relógio explícito. |
| 4 retirada/falha/late write/retry | Retirement PG/Chroma/outbox e full_flow; limite da barreira HTTP preservado. |
| 5 dois tenants/escopos/conflito/proveniência | Retrieval real com duas fontes publicadas e company/property/resource/service, além dos testes de revalidação. |
| 6 cap/filtros livres |320 vetores, janela200 e20 fontes incompletas; metadados livres só no SQL. |
| 7 auth/snapshot/logs | Pool1, sete revogações antes da snapshot, limite posterior testado e captura positiva full_flow. |
| 8 consultas sem efeitos | Testes de status/histórico/revalidação com contagens/SQL; nenhuma query dispara retry. |

Migrations incluem upgrade0017→0018, downgrade/re-upgrade e preflight de legado ambíguo.
Smoke CLI/migração em banco vazio está registrado acima. T046–T049 concluídas nesta
primeira passagem; faltam a convergência obrigatória T050 e publicação final T051.
A avaliação de convergência ainda pode acrescentar correções; IMP-012-B continua obrigatório.


## Convergência — primeira avaliação, tasks_appended

Após a primeira implementação completa, aplicada a skill speckit-converge em SDD.
Prerequisites confirmou feature e artefatos; não há extensions.yml/hooks. Avaliação
independente Sol/high somente leitura conferiu16FR,6SC,12AC,15 decisões do plano,
6 princípios e51 tarefas existentes. Nenhuma violação MUST; um finding HIGH/partial F1,
ligado a FR-013, SC-004, US2/AC4 e histórico/proveniência do plano.

DocumentQueries rejeita DELETED também para get_version/list_versions; operações
preservam o rastro da retirada, mas o estado de uma referência histórica não fica
disponível diretamente em metadados seguros. Não há perda de rows; falta a leitura
explícita desse estado após exclusão lógica, sem liberar texto/chunks. Reproduções
com ports confirmaram DocNotFound;15 testes existentes de queries/arquitetura passaram.

Resultado tasks_appended: acrescentada apenas Phase7/T052 durante o comando. Todos os
bytes anteriores de tasks foram preservados; SHA256 de spec/plan antes/depois idênticos
(4e75decd… /99c12e1d…). Nenhum código foi alterado pela convergência. A implementação
de T052 será delegada a Luna/max e a avaliação será repetida. T050/T051 continuam abertas.


## Correção da primeira convergência — T052

Luna/max implementou `304f4b8b08fe52bb43211eff6b2ddc874c8a6fa1`, integrado pelo
principal como `4db1583`. Sol/high revisou os quatro arquivos e aprovou sem achados;
executou10 testes de consultas e jornada archive/delete em `pousada_metadata_test`.
get_version/list_versions permitem histórico seguro autorizado após exclusão lógica,
com document_status explícito. Detalhe/listagem correntes, chunks, nova versão e busca
continuam bloqueados para DELETED. A integração verifica antes/depois do cleanup, sem
texto privado e sem mudanças em revisão, ponteiro e contagens de nove tabelas.

Verificação do principal em `4db1583`, usando o venv compartilhado, PYTHONPATH e
MYPYPATH apontando para src do worktree integrador:

- `POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:55432/pousada_test POUSADA_TEST_CHROMA_URL=http://127.0.0.1:58000 uv run --no-sync pytest -q`: **942 passaram**, zero skips,53,60s;25 warnings Twilio preexistentes.
- `uv run --no-sync ruff check --no-cache .`: passou.
- `uv run --no-sync ruff format --check .`:502 arquivos formatados.
- `uv run --no-sync mypy src tests`: passou,467 arquivos.

T052 concluída. A segunda convergência ainda precisa confirmar a intenção completa;
T050/T051 e o módulo pai012 continuam abertos. Nenhum fornecedor pago foi chamado.


## Convergência final e publicação de IMP-012-A

Em2026-11-08, segunda avaliação oficial speckit-converge sobre o código atual:
**converged**, zero findings missing/partial/contradicts/unrequested e nenhuma violação
constitucional. Sol/high conferiu16FR,6SC,12AC,15 decisões agrupadas do plano,
6 princípios e52 tarefas, incluindo o comportamento resultante de T052. T050/T051
são os atos de governança executados aqui; a conclusão é exclusivamente de012-A.

Prerequisites executado uma vez, sem hooks. Durante a convergência, nenhuma escrita:
spec SHA256 `4e75decd6c0fd50b4931cc9f1ac1d570e77d12774be187d2c4b60d283cd8bff3`,
plan `99c12e1d7ecaf9fb0636e889e4f337e25175b3611414f53e59082960646ba1b6`,
tasks `f029419eed41cea5b3887f5a8596649c2f05fabf8e23f0d0e76fb9f2a64497e9`,
iguais antes/depois. Nenhuma Phase8 vazia foi criada. Marcações T050/T051 feitas
somente após encerrar a avaliação, fora do comando append-only.

Revisor executou `pytest -q tests/unit/test_knowledge_document_queries.py
tests/integration/test_knowledge_full_flow.py tests/architecture`: **19 passaram**,
4,71s, PostgreSQL exclusivo `pousada_metadata_test` e Chroma HTTP reais, embeddings
determinísticos. Não repetiu nem atribuiu a si o gate completo942 do principal.

Publicação final do código e evidências verificadas: main local e remota confirmadas
no SHA exato `d7c41a4f0a6bd08e090c265156f95e372498e61b`, via `git rev-parse HEAD`
e `git ls-remote origin refs/heads/main`, após push normal. Esse commit contém
a implementação integral A em `4db1583` e seus gates942/Ruff/formato/mypy. O presente
fechamento é documental, sem alterar código validado. T001–T052 concluídas.

**IMP-012-A concluído. IMP-012 permanece em implementação até o recorte obrigatório
B (reindexação/troca de perfil), seus aceites e sua convergência.** Nenhum deploy,
fornecedor pago, runtime do hóspede ou frontend foi executado.
