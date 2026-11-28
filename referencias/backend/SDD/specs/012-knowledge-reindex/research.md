# Research — IMP-012-B Reindexação e troca de perfil

**Date**: 2026-11-08
**Feature**: [spec.md](spec.md)
**Status**: decisões de planejamento consolidadas; domínio/ports ainda dependem de gate formal antes do código.

## Contexto consultado

- [REQUIREMENTS.md](../../../docs/REQUIREMENTS.md), RF-021–025.
- [DESIGN.md](../../../docs/DESIGN.md), §11 e §11.2; estado e limites de IMP-012-A.
- [schemas.md](../../../docs/schemas.md), §§9.3–9.5, em especial os campos atuais de `vector_indexes`, `indexing_jobs`, `vector_records` e `document_publication_jobs`.
- [roadmap.md](../../../docs/roadmap.md), IMP-012 e suas dependências.
- [DECISIONS.md](../../../docs/DECISIONS.md), BASE-098–124.
- [Constitution](../../../SDD/.specify/memory/constitution.md), versão 2.2.0.
- [IMP-012-A spec](../012-knowledge-publication/spec.md), [plan](../012-knowledge-publication/plan.md), [research](../012-knowledge-publication/research.md), [data model](../012-knowledge-publication/data-model.md) e contratos de publicação, busca e HTTP.
- Código de leitura da revisão de IMP-012-A em `src/pousada/modules/knowledge/domain/`, `application/use_cases/`, `domain/ports/` e `infrastructure/persistence/`; apenas para mapear compatibilidade, sem alteração.

## Decisões

### 1. Perfil de destino explícito e índice ativo como identidade física

**Decision:** A operação B recebe um `profile_code` explícito e a identidade esperada do índice ativo. Se o código corresponder exatamente ao perfil completo da configuração do servidor, a composição pode assegurar/criar esse registro global imutável quando ausente; se o código não corresponder à configuração, só pode usar um perfil completo já persistido e `ENABLED`. Um registro existente com o mesmo código e conteúdo diferente causa conflito; nunca é atualizado ou reativado. A operação cria um `VectorIndex` de nova geração e namespace gerado pelo servidor. O HTTP não aceita modelo, dimensão, provedor, credenciais, namespace ou settings globais. Reindexar usando o mesmo perfil também é permitido quando explicitamente solicitado, pois cria uma geração física nova.

**Rationale:** `EmbeddingProfile` é configuração global e imutável; os vetores só são compatíveis quando usam o perfil completo. A decisão separa uma migração física por tenant da administração do registro global e evita misturar modelos/dimensões.

**Alternatives considered:** inferir o destino sem uma escolha explícita foi rejeitado; receber modelo/dimensão no HTTP foi rejeitado porque permitiria criar configurações incompletas e não governadas; alterar o profile do índice existente foi rejeitado porque alteraria a interpretação de vetores já gravados; exigir provisionamento manual do profile configurado antes da primeira troca foi rejeitado porque não há caminho de administração de profiles no escopo atual.

### 2. Ingestão nova, replay idempotente e metadata-only após o corte

**Decision:** Para uma nova entrada de texto ou upload, resolver primeiro uma intenção idempotente já aceita. Replay equivalente recupera o resultado original antes das novas verificações de perfil e não grava arquivo nem uso novamente. Para uma intenção nova, resolver o perfil configurado explicitamente: se ele coincidir com o perfil do índice `ACTIVE`, usar exatamente esse índice, inclusive geração maior que um; se divergir, responder `reindex_required` antes dos efeitos persistidos. Não escolher silenciosamente o ativo, um índice `BUILDING` ou um fallback. Sem índice ativo, conservar o bootstrap explícito de A. Metadata-only conserva BASE-106: origem SOURCE original, novo processamento com perfil habilitado/índice `ACTIVE` persistidos e sem settings atuais. Pela extensão B BASE-124, SOURCE FAILED pode ser origem somente com extraction ACK e manifesto imutável integral, mais prova física READY/ACK separada para a versão no índice ativo; seu histórico não muda.

**Rationale:** O perfil selecionado por configuração continua determinando o modelo e custo do processamento novo; o índice ativo define qual geração física atende o tenant. Exigir correspondência evita produzir vetores no modelo errado. A ordem de replay conserva a idempotência de uploads históricos. Metadata-only reutiliza a origem imutável e não depende do profile antigo para produzir embeddings novos.

**Alternatives considered:** ignorar silenciosamente settings em favor do índice ativo foi rejeitado pelo risco de custo/modelo diferente do selecionado; aplicar a checagem nova antes do replay foi rejeitado porque bloquearia uma intenção válida já aceita; exigir que metadata-only use o profile da origem foi rejeitado porque criaria um beco sem saída depois da troca.

### 3. Processamento original e reindexação são trabalhos distintos

**Decision:** O registro de processamento distingue `kind=source` e `kind=reindex`. Uma versão tem um único trabalho de origem, protegido por unicidade parcial; cada prova reindexada pertence ao par exato `(version, target_index)` e não cria outro trabalho para o mesmo par. A seleção da origem usa `get_source_for_version`; nenhum consumidor escolhe `list_for_version(...)[0]`. Um retry preserva o agregado, IDs externos e progresso confirmados, avançando apenas sua geração de tentativa.

**Rationale:** A origem histórica prova de onde veio a versão; os trabalhos de reindexação provam presença física em espaços novos. Esses papéis não podem ser confundidos quando uma versão ganha múltiplas provas por versão/índice.

**Alternatives considered:** continuar supondo um único trabalho por versão foi rejeitado porque não permite manter a origem ao lado de cópias reindexadas; substituir o trabalho de origem foi rejeitado porque destruiria a proveniência; criar novos registros em uma repetição pronta foi rejeitado por violar unicidade e produzir vetores concorrentes.

**Typed event start:** O tipo de trabalho decide qual evento inicial existe: `source` exige o evento de extração e conserva a projeção A, em que extração e vários lotes independentes podem estar ativos ao mesmo tempo; `reindex` exige um evento de lote de reindexação e não declara nem fabrica evento de extração. A representação de início será uma união tipada e a persistência terá um CHECK XOR por `kind`. O cursor/evento corrente sequencial é obrigatório somente para `reindex`. SOURCE mantém a geração e as referências de extração/verificação/lotes de A; migração não escolhe nem backfilla um único evento atual. A definição final dos campos, repos e payloads é um freeze de domínio/ports obrigatório antes dos consumidores.

### 4. A operação de troca é durável e alcança o conjunto corrente

**Decision:** Uma operação de troca representa o alvo e o índice ativo esperado, idempotência/hash, estado efetivo, geração, evento atual, sequência de wake e cursores separados de publicação/source. Ela cria trabalhos de reindexação por versão em páginas limitadas para cada versão publicada atualmente corrente e quiesce SOURCE velho também em páginas limitadas. Antes do corte, trava tenant e usa anti-join relacional para provar cobertura exata; não carrega/itera todas as versões/manifests em Python. Mudanças de publication/retirement/child incrementam a sequência e coalescem wake mantendo fase/cursor e fanout. Se cobertura ou quiescência faltou, mantém o índice velho ativo. Só uma transação final troca `old ACTIVE -> RETIRING` e `target READY -> ACTIVE`. Não se mantém sessão SQL durante I/O externo.

**Rationale:** Snapshot inicial sozinho ficaria obsoleto durante o processamento. Bloquear o tenant durante a cópia externa causaria bloqueio excessivo e violaria os limites do projeto. Um cursor e eventos duráveis permitem catch-up sem uma lista não limitada nem nova tabela de lotes vetoriais.

**Alternatives considered:** trocar o ativo ao terminar apenas o snapshot inicial foi rejeitado porque pode deixar um ponteiro recém-publicado sem prova no alvo; segurar lock/sessão durante chamadas externas foi rejeitado por custo, timeout e contenção; tratar a reindexação como simples flag em settings foi rejeitado por falta de cursor, retry e prova de conclusão.

### 5. Reindexação preserva publicação lógica e a fonte imutável

**Decision:** Reindexar uma versão já publicada cria novos registros vetoriais e embeddings para o índice/perfil alvo, usando os trechos textuais imutáveis existentes; não cria nova versão, não muda origem, não reescreve registros/hash-base do índice anterior e não cria outra `DocumentPublicationJob`. O único trabalho de publicação `SUCCEEDED` conserva sua revisão e `published_at`. Novos registros recebem hash-base calculado com o índice/perfil alvo; a projeção publicada no alvo recalcula `publication_hash` com esse novo hash-base e a revisão lógica existente.

**Rationale:** Busca requer compatibilidade física com o índice ativo enquanto a versão lógica e sua data histórica não mudam. Preservar os manifests antigos mantém a prova anterior; calcular hashes do destino impede reaproveitar metadados que identificam outro espaço vetorial.

**Alternatives considered:** copiar vetores/embeddings entre modelos foi rejeitado por incompatibilidade de espaço; criar uma segunda publicação lógica foi rejeitado porque uma versão só tem um fato lógico de publicação; reescrever o registro antigo ou `published_at` foi rejeitado porque apagaria histórico e o comportamento de busca do índice anterior.

### 6. Busca exige publicação lógica e presença física no índice ativo

**Decision:** A projeção de busca seleciona o sucesso lógico único da publicação pela versão atualmente nomeada no documento, independentemente do `vector_index_id` histórico daquela publicação. Ela também exige trabalho de origem/reindexação `READY` e verify ACK processado exatamente no índice/perfil ativos, com records e manifesto correspondentes. O hash por índice é calculado usando a revisão de publicação lógica e o profile/index ativos. Um `publication_job` antigo sozinho não é prova física para o índice novo.

**Rationale:** O campo de índice de A registra onde o job de publicação foi aceito; B não cria outra publicação lógica para a mesma versão. A prova de presença no novo espaço é separada.

**Alternatives considered:** exigir `publication_job.vector_index_id == active_index.id` foi rejeitado porque tornaria a versão reindexada invisível; aceitar só `publication_job.status == succeeded` foi rejeitado porque o vetor pode não existir no ativo; escolher qualquer job da versão foi rejeitado por não provar perfil/índice exatos.

### 7. Rascunhos antigos têm reindexação explícita por versão

**Decision:** A troca global exige todas as versões publicadas correntes, mas não reprocessa todos os rascunhos. Após o corte, um rascunho `READY` no perfil antigo pode solicitar reindexação explícita para o índice ativo; até a prova pronta, publicar retorna `reindex_required` sem criar trabalho de publicação implicitamente. Metadata-only usa a origem original ready/ACK como proveniência e o perfil/índice atual enabled/active para o pipeline normal.

**Rationale:** A operação principal preserva a disponibilidade do conteúdo já publicado e limita o volume inicial; a ação por versão não deixa drafts sem caminho de publicação. Metadata-only pode reprocessar a fonte original sob o perfil corrente sem depender de vetores do índice que será retirado.

**Alternatives considered:** obrigar a reindexação de todos os drafts foi rejeitado por ampliar o custo/escopo do corte; deixar drafts antigos sem operação explícita foi rejeitado porque cria um beco sem saída; publicar automaticamente durante a reindexação foi rejeitado por misturar disponibilidade física e autorização lógica.

### 8. Limpeza do índice não reutiliza a limpeza por versão de A

**Decision:** B possui um agregado/port `IndexVectorCleanup` com alvo obrigatório `vector_index_id` e escopo discriminado, de índice inteiro ou de uma versão naquele índice. O corte bem-sucedido agenda limpeza do índice anterior inteiro; escrita tardia no ACTIVE pode limpar apenas versão terminalmente inelegível e sem retry/claim aceito; escrita tardia em RETIRED agenda nova compensação sem transicionar estado. Escopo whole-index é proibido no ACTIVE. Claims físicos conhecidos são aguardados. Intenções diferentes coexistem (sem unique não-terminal por índice), pois uma escrita pode chegar depois do cursor; deletes exatos são idempotentes. Depois dos IDs SQL conhecidos, um probe externo limitado `get(where, limit=1, include=[])` confirma/descobre somente um ID no namespace persistido; cada sucesso prova ausência somente no instante observado e late effects posteriores geram nova intenção. A limpeza A permanece por versão. Destino BUILDING retryable não é limpo automaticamente; higiene de destino abandonado fica fora de B.

**Rationale:** A limpeza de A tem alvo lógico versão/documento. Durante o corte, a mesma versão continua publicada no índice novo; excluir a versão sem limitar o índice apagaria a cópia que precisa continuar pesquisável.

**Alternatives considered:** reusar `DocumentVectorCleanupJob` por versão foi rejeitado para aposentadoria física do índice; remover coleção por nome foi rejeitado porque nomes vêm do servidor e devem ficar vinculados ao índice persistido; reabrir índice `RETIRED` foi rejeitado por permitir nova escrita.

### 9. Estados de perfil e falha conservadora

**Decision:** O profile code alvo precisa resolver para configuração completa ENABLED na aceitação: o código configurado no servidor pode ser assegurado/criado idempotentemente se estiver ausente; outro código deve estar persistido. Se passar a RETIRED, trabalho já pinado pode terminar, mas não inicia novo catch-up; cutover requer cobertura pronta. DISABLED impede novos inícios, liquidação e cutover; a operação mantém destino BUILDING e progresso confirmado visíveis para retry revalidado após reabilitação, sem limpeza automática. A origem READY antiga continua evidência histórica, mesmo se seu profile estiver disabled; somente target precisa estar habilitado para novo processamento.

**Rationale:** `RETIRED` permite leitura e conclusão de trabalho já aceito, enquanto `DISABLED` bloqueia processamento. Aplicar o estado antigo ao proof de origem não deve impedir embeddings novos sob outro target; a revalidação do target mantém a troca explícita e segura.

**Alternatives considered:** cair para outro perfil automaticamente foi rejeitado por misturar dimensões/custo; cancelar toda execução `RETIRED` foi rejeitado por contrariar a semântica de trabalho pinado; concluir uma troca incompleta após `DISABLED` foi rejeitado por aceitar manifesto sem processamento autorizado; apagar o destino `BUILDING` no primeiro erro foi rejeitado porque a operação pode ser retomada sem repetir progresso confirmado.

### 10. Efeitos externos, retries e limites

**Decision:** Cada reindexação de versão usa trechos persistidos e processa lotes de no máximo32; uma versão continua limitada ao manifesto existente de até2048 chunks. Embedding, provisionamento explícito do índice, upsert, publicação de metadados e readback usam chamadas limitadas a8s sem SQL aberto. A operação global enumera versões publicadas e SOURCE legado por cursores em páginas de no máximo32; limpeza também é limitada a32 IDs e8s por chamada. Operação/campanha e REINDEX têm current event sequencial; SOURCE mantém eventos extraction/batch concorrentes de A e não recebe current-event pointer arbitrário. Claims, geração, ordinal e idempotência cercam os efeitos e retry explícito após falha efetiva.

**Rationale:** O fluxo reutiliza os limites e a disciplina de sessão curta estabelecidos por A/011, estendidos à nova operação concreta. Reprocessar as mesmas IDs permite recuperar write incerto sem duplicar linhas ou avançar sem confirmação externa.

**Alternatives considered:** um job global sem paginação foi rejeitado por escala de memória/timeout; transação longa em torno de I/O foi rejeitada pela constituição; retry que pula cursor ou cria outra intenção após erro incerto foi rejeitado por apagar a prova de efeitos externos.

### 11. Migração e compatibilidade com A

**Decision:** B só implementa depois de A integrado e convergido. A migration nova marca todos os jobs existentes como `source`, introduz a distinção de kind, constraints de origem única e estado `RETIRED`, e adiciona as tabelas/índices das operações B. SOURCE mantém o conjunto de eventos A e não recebe `current_event_id` fabricado ou inferido; somente REINDEX usa evento corrente sequencial. Qualquer backfill deve usar fatos persistidos e event types próprios; se algum registro legado não puder ser classificado sem ambiguidade, a migration falha antes de alterar o schema e apresenta correção operacional. Nenhuma publicação, data ou estado `BUILDING` é inventado.

**Rationale:** A já possui efeitos duráveis e hashes aceitos. Uma migration deve preservar esses fatos e não reescrever o checkpoint aprovado.

**Alternatives considered:** assumir o primeiro registro retornado em uma lista foi rejeitado por não ser uma regra determinística; inventar evento ou timestamp para satisfazer uma constraint foi rejeitado pela lifecycle policy; iniciar consumer B em paralelo à integração de A foi rejeitado por sobrepor contratos, jobs e composição.

### 12. Retry de publicação falha pode mudar somente o destino físico

**Decision:** Uma `DocumentPublicationJob` efetivamente `FAILED`/`UNCERTAIN` pode ser retargeted no retry explícito apenas quando sua revisão, ponteiro esperado e geração ainda são correntes e a mesma versão tem REINDEX `READY` + verify ACK `processed` no índice `ACTIVE`. O retry mantém job ID, client request key/hash e `publication_revision`, registra auditoria `from_index`/`to_index`, incrementa `attempt_generation`, limpa ordinal físico e `verify_event_id`, e reexecuta a atualização/readback completos no destino novo. Replay da chave de retry continua retornando a geração originalmente aceita; não muda o destino outra vez. Job `SUCCEEDED` nunca é retargeted. Callbacks de tentativas antigas usam o índice físico do prepared event, nunca o campo atual mutável do job; eles não falham nem avançam a geração atual e só podem enfileirar compensação segura para o índice antigo.

**Rationale:** A versão pode ter uma única publicação lógica por unique constraint e um job de publicação `FAILED` antigo quando o perfil/index é trocado. Criar uma segunda publicação violaria a regra de sucesso único; reutilizar cursor ou verify anterior daria crédito a writes externos que ocorreram no índice errado.

**Alternatives considered:** recusar para sempre o retry do job antigo foi rejeitado porque um draft reindexado ficaria sem caminho; criar outro publication job foi rejeitado por violar unicidade; conservar cursor/readback do índice velho foi rejeitado por não provar qualquer dado no destino atual; permitir que callback antigo falhe o job após retarget foi rejeitado porque o evento representa outra geração física.

### 13. SOURCE em andamento/falha durante o cutover

**Decision:** Antes do corte, uma fase de quiescência pagina SOURCE antigo por `job_id`, até32 por evento; nenhum lock tenant percorre conjunto ilimitado ou cobre I/O. SOURCE queued nunca iniciado pode ser fenced como CANCELLED mantendo `started_at=NULL`; projeção da versão permanece FAILED/`reindex_required`, nunca READY nem status `cancelled` não suportado. SOURCE terminal READY/FAILED não é sobrescrito. Final check usa `EXISTS` global sob Tenant lock para detectar SOURCE/claims elegíveis inseridos atrás do cursor e reinicia uma nova sweep paginada se houver. Espera claims físicos conhecidos de SOURCE, REINDEX e publication writers no índice antigo; se chamada remota já iniciada terminar após lease expirar/corte, callback usa o índice físico capturado, não muta tentativa nova e agenda compensação daquele índice. Um retry explícito pode retargetar SOURCE para ACTIVE apenas sem chunks, VectorRecords ou claims; mantém ID persistido já existente, incrementa generation e troca o evento extração; `_job_identity`/handler não recalculam o ID a partir do target mutável. Se origem está integralmente materializada e ACTIVE é índice diferente, cria REINDEX separado; SOURCE fica FAILED e nenhum FK velho é rebindado. REINDEX verifica a prova física e pode mudar somente `DocumentVersion.processing_status` para READY/limpar erro, preservando conteúdo, metadados, fatos de parser/chunker, pointer/revision/publication/`published_at`. Se SOURCE falhou no mesmo índice ACTIVE, pair unique proíbe REINDEX e se usa retry explícito do SOURCE existente. Prova integral requer extraction ACK `processed`, parser/chunker persistidos, contagem esperada, ordinais contíguos, IDs estáveis e hashes conferidos; fragmentos não bastam. Falha de parser sem materialização continua na recovery A. Limpeza não começa enquanto claim físico conhecido puder gravar.

**Rationale:** A source job é simultaneamente proveniência e trabalho físico em um índice. A troca impede novas autorizações/liquidações no índice antigo e espera claims conhecidos, mas não afirma cancelamento remoto atômico: chamada já iniciada pode completar no índice capturado e callback agenda compensação exata. A separação entre origem materializada e prova física permite recuperar sem falsificar sucesso. A projeção mostra estado histórico SOURCE/erro, prova física atual e publicação lógica separadamente.

**Alternatives considered:** ignorar jobs SOURCE não terminais foi rejeitado porque um worker poderia gravar durante/após limpeza; varrer todos os jobs numa transação sob tenant lock foi rejeitado por lock sem limite; backfill de um `current_event_id` SOURCE foi rejeitado porque A aceita lotes simultâneos; inventar `started_at` para queued foi rejeitado por falsificar execução; chamar SOURCE FAILED de READY ou mudar FKs de records existentes foi rejeitado por apagar fatos. Bloquear troca até cada draft READY foi rejeitado por misturar drafts à cobertura de publicação, mas claims ainda ativos precisam de quiescência bounded.

## Limites e evidência

- Este artefato é plano de pesquisa, não aprovação de implementação B.
- Os status de consulta devem distinguir `source_status` histórico, `active_index_job_status`/manifesto físico e status lógico de publicação; a projeção deve identificar cada kind e índice explicitamente.
- A verificação de B exigirá PostgreSQL e o servidor vetorial locais reais, com perfil determinístico de teste e nenhum provedor de embedding pago.
- O plano inclui migração, concorrência, retry, disponibilidade de busca durante o corte, mudança concorrente de publicação/retirada, metadata-after-cutover, rascunho explícito, claims perdidos e limpeza exata do índice anterior. Destino BUILDING retryable permanece com seu progresso e não recebe cleanup automático.
- Nenhum teste de feature B foi executado durante este planejamento.
- Domínio e ports serão congelados e revisados antes de migrations, worker ou rotas.
