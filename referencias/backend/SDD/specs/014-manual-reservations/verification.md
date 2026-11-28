# Verification — IMP-014

## Especificação inicial — 2026-11-14

Pedido: avançar para o módulo 14 após o fechamento de 13. A main local/remota foi conferida
em 80d3f6437c8015d30a6468a6e68e78a3c2e663a1, sem alterações locais anteriores.
IMP-010 e IMP-013 estão concluídos; a fase Entrega 1 e as dependências liberam IMP-014.

Aplicadas pousada-implementation, speckit-specify e constitution 3.0.0. Fontes lidas:
roadmap IMP-014; REQUIREMENTS RF-044–048/058, FL-004, RN e CA pertinentes; DESIGN §9;
schemas §10; contratos integrados de catálogo/preços, conversas/envio e alocações.
O template ativo foi resolvido por resolve-template.sh spec-template --json e consumido
antes de preencher spec.md. Contexto local selecionado em .specify/feature.json.
Sem extensions.yml: nenhum hook before/after_specify registrado. A branch permanece main.

Produzidos 21 FR, 22 cenários em quatro jornadas P1 e 8 SC, com checklist 16/16. Revisão
reforçou a notificação/pendência de análise de FL-004. Preço/condições precisam ter origem
operacional verificável ou orçamento humano aprovado; pagamento não é presumido. Solicitação
não ocupa; confirmação/alteração disputam a agenda única; cancelamento não reembolsa;
falha ou incerteza de envio não apaga a reserva. DP-009/010/011 não foram encerradas.

A perda transitória de transporte do executor durante a leitura foi diagnosticada como
conexão de execução indisponível; leitura retomada após o serviço voltar. Nenhuma alteração
no ambiente, credencial ou arquivo do projeto foi necessária para essa recuperação.

Verificações documentais: estrutura/template, IDs únicos/sequenciais, links locais,
conformidade das 16 entradas do checklist, ausência de placeholders e contexto correto
com check-prerequisites.sh --json --paths-only. Sem mudança de aplicação, não foi repetida
a suíte de 1.257 testes do módulo 13; essa evidência não é teste de IMP-014.

A ficha detalhada de IMP-013 no roadmap ainda continha um texto antigo de planejamento,
embora a tabela e as evidências já registrassem seu fechamento. Esse trecho foi
sincronizado com as 40 tarefas e 1.257 testes realmente concluídos, sem mudar código.

Próximo passo: plano técnico de 014-manual-reservations; tarefas e implementação ainda
pendentes. Trabalho de 15/16/22/23/25 e frontend não foi iniciado.

## Conferência de IMP-012 e plano técnico014 — 2026-11-14

Confirmado código/main local/remota em43f9047. IMP012-A tem52/52 tarefas e012-B69/69,
sem pendência. O fechamento8813967 é ancestral da main, e o registro final de B confirma
1182 testes reais, convergência limpa e publicação; a regressão posterior de13 passou1257.
Rotas/handlers de publicação/reindexação/limpeza permanecem registrados. Não foi reaberto12.

Aplicada speckit-plan no contexto014; setup-plan.sh --json resolveu spec/plano corretos e
o template ativo. Constitution3.0.0 e fontes/código de10/13/catálogo/conversas/worker lidos.
Versões conferidas diretamente no uv.lock. Sem extensions.yml: não há hooks de plano.

Produzidos plan.md, research.md(R1–R10), data-model.md, quatro contratos e quickstart.
O desenho mantém a agenda única, estados operacionais protegidos, operação durável202,
preço/condições aprovados pelo gestor e comunicação posterior via fila humana existente.
A pesquisa encontrou limite real de1600 no sender e a exigência de mutex de conversa antes
do tenant; o plano respeita ambos. DP009/010/011 permanecem abertos, sem política de pagamento
inventada. Gate constitucional do desenho aprovado, sem exceções.

O responsável autorizou prosseguir até fechamento de14 e iniciar15 somente depois, se houver
margem na janela de cinco horas. Referência de tempo desta ampliação:14:42UTC de2026-11-14.
Sem subagentes/paralelismo. Próximo marco após revisar/publicar este plano: gerar tasks e
implementar sequencialmente. Ainda não há migration 0021, código ou teste de reserva 14.
Não repetir suíte da aplicação por esta alteração exclusivamente documental.

## Tarefas geradas — 2026-11-14

Plano publicado e remoto confirmado em224db9a. Setup-tasks resolveu a feature/template
corretos. Criadas44 tarefas em sete fases, IDs únicos/sequenciais, caminhos explícitos e
nenhum marcador de paralelismo. US1 tem7,US2 8,US3 5,US4 7 tarefas;10 de setup/fundação e
7 de fechamento. Checklist16/16 sem item pendente; nenhum hook extensions.yml. Próximo:
T001–T005, revisão de domínio/ports, antes da persistência e consumidores.

## Primeiro domínio — solicitação — 2026-11-14

T001 concluída: Python3.12.14/venv preparados, PostgreSQL5432 e Chroma58000 existentes,
ignores adequados e checklist16/16. RequestProposal/ReservationRequest implementados com
factories/restauração explícitas, limites, versões/atribuição/fechamento e lifecycle.
Teste antes do código falhou em import ausente; após implementar,2 testes de solicitação
passam e a arquitetura passa. Ruff/formato e mypy focal(7 arquivos) PASS. Revisão reforçou
UTC e rejeição de versão bool. Nenhuma rota/reserva/persistência14 habilitada neste marco.
T002/T003 são parciais: próximo domínio Booking/itens/preços e Operation/Communication,
seguido de congelar/revisar os ports antes de iniciar consumidores.

## Domínio comercial — 2026-11-14

T002/T003 concluídas: Booking/BookingItem, partes de preço, condições, aceite explícito,
snapshot canônico/hash e revisões/confirmar/cancelar. Factories tipadas e mapa lifecycle.
Restauração preserva identidade e rejeita estado inválido; dinheiro inteiro/overflow,
pagamento desconhecido/requerido bloqueado e hash sem metadados voláteis cobertos.
Ruff/formato/mypy focal aprovados;16 testes de domínio/arquitetura aprovados. Nenhuma
rota comercial exposta; próximo marco: Operation/Communication e ports revisados.

## Operações, comunicação e ports — 2026-11-14

T004/T005 concluídas: oito comandos puros discriminados, hash canônico scoped, recibos
accepted/succeeded/blocked, retry determinístico e intenção de comunicação sem envio.
Mensagem vinculada impede nova preparação; nova geração conserva autor comercial.
Revisados ports específicos scoped/paginados sem ORM/commit, antes de consumidores.
Ruff/formato e mypy15 arquivos PASS;12 testes focais/arquitetura PASS (19 incluindo os
outros domínios no passe anterior). Próximo: schema0021/repos e extensão protegida da agenda.

## Persistência e agenda única — 2026-11-14

T006–T009 concluídas:0021 com cinco tabelas, FKs scoped, constraints, índices e downgrade
protegido; models registrados em Alembic/fixtures, codecs/mappers explícitos e repositórios
scoped/paginados/histórico. Itens anteriores são retidos como superseded. Reserved integra
consumes/list_consuming e exclusões GiST; booking_item exige recurso/escopo correspondente.
DTO operacional continua restrito a maintenance/internal e ManageBlocks rejeita booking.
Notification aceita referência de solicitação; consumidor será estendido no marco US1.

Gate realPG:66 PASS em persistência14/metadata/migrations/agenda13/HTTP13/domínio/arquitetura.
Inclui upgrade vazio e0020, downgrade recusado sem DDL com dados14, downgrade/upgrade sem
perder bloqueio13, restauração/escopo, exclusão comercial e FK de item, SQL negativo.
Ruff/formato e mypy focal aprovados;19 testes de domínio14/arquitetura aprovados após revisão.
Detectados e corrigidos nomes duplicados de FK e distinção JSON null/SQL NULL antes de publicar.
Próximo: intake202, controle de acesso, solicitações/notificações e execução transacional real.

## US1 — solicitações e execução durável — 2026-11-14

T010–T017 concluídas. Permissões owner/manager/attendant, intake202 com ator capturado,
hash/replay scoped, status puro/recibo separado da situação atual e retry técnico por evento
anterior. Rotas de requests/operations/history montadas e handler registrado no Worker;
ações comerciais ainda sem rota. Fábricas explícitas em composition/manual_reservations.py.
Notificação existente estendida até DTO/mapper/INSERT, sem responsável notifica gestores
ativos; atribuição usa sequência própria e referência scoped. Solicitação não aloca.

Executor SQL renova/valida claim antes/depois do tenant e antes de gravar resultado;
savepoint descarta efeitos de recusas esperadas, recibo é atômico ao negócio. Sem I/O externo.
HTTP/JWT/Worker/PG reais demonstram replay, chave incompatível, atribuição, fechamento,
versão obsoleta, papéis atuais, unidade alheia, histórico e consulta sem ação. Recuperação
prova retry repetido após progresso, ACK ausente, claim vencido/substituído e falha de audit
injetada com rollback real e execução posterior do mesmo comando (não integração de audit
externo). Payload outbox contém somente operation_id. Sem mensagens externas.

Gate US1:32 testes PASS com regressão de notificações/HTTP13/arquitetura e entradas API;
mais4 testes de recuperação PASS após incluir rollback técnico. Ruff/formato/mypy aprovados
(403 arquivos no gate de tipos). Próximo: US2 catálogo/preço/preview/draft/confirmar e disputas.

## US2/US3 — contratos e inventário comercial — 2026-11-14

T018–T030 concluídas. CatalogBookingReader puro no catálogo com tarifas sobrepostas
paginadas por UUID, cobertura integral sem loop de diárias e fontes/versionamento de
políticas/ofertas. Quantidades faturáveis declaradas, partes monetárias exatas, quote só
em oferta quote, ausência/ambiguidade sem fallback, preview/hash estável e revalidação.
Confirmação recebe condições explícitas; exige aprovação humana/participantes e aceite
manual com motivo ou mensagem inbound exata do contato. Nota interna não comprova aceite.
Serviço com pagamento antecipado não aceita dispensa; unknown/required continuam bloqueados.

Draft não ocupa; confirmação converte solicitação vinculada e aloca reserved por item
na agenda única, sem duplicar a revisão. União de recursos é bloqueada ordenadamente sob
tenant antes de request/booking; todos os itens são simulados juntos. Amendment conserva
referência, cria revisão/IDs novos e substitui ocupação atomicamente; conflito preserva o
contrato anterior. Cancelamento libera só suas ocupações, preserva histórico e é terminal/
no-op em repetição, sem pagamento/reembolso. Histórico usa par revisão/linha para não
perder itens quando a página termina no meio de uma revisão; audit retém termos aceitos.

Gate focal realPG/HTTP/JWT/Worker:85 PASS, incluindo última vaga exclusive/shared com dois
workers e esperas de tenant observadas no PostgreSQL, conjunto de itens, alteração/cancelar,
proteção de capacidade por reserved, catálogo, inventário13 e arquitetura. Preços cobrem
tarifas distintas, mudança de tarifa/versão/timezone/política, serviço com/sem inventário,
pagamento e DST local; pending/recibos/termos antigos e fronteira /blocks comprovados.

Revisão SQL encontrou lacunas de NULL em CHECK e discriminadores/recibos sem prova.
Teste negativo reproduziu a falha; nova0022_reservation_integrity reforça as constraints
sem reescrever0021 já publicada. Domínio valida forma/ID/versão/status do recibo. Após
correção,24 testes de recibo/persistência/fluxo/metadata PASS; downgrade/upgrade reais passam.
Ruff/formato globais e mypy588 arquivos PASS. Nenhum provedor externo foi chamado.
Próximo: US4 intenção durável e preparação posterior pela fila humana existente.

## US4 — comunicação durável e fila humana — 2026-11-14

T031–T037 concluídas. Intenção/evento id-only no mesmo commit de recebimento, confirmação,
alteração e cancelamento; dedupe por entidade/versão/tipo. Resumo imutável até1600, sem
truncamento enganoso; excesso ou moeda sem precisão de exibição explícita ficam para
revisão manual. Campos livres comerciais ocultos de repr. Contrato monetário não mudou.

HumanMessageQueue puro implementado como wrapper de send_human existente (não simula fila
automática). Preparação separada adquire mutex da conversa antes do tenant/intent, revalida
claim/contexto/contato/controle/janela e grava Message/Dispatch/outbox/message_id juntos.
GET consulta DeliveryStates do10; mensagem já vinculada, inclusive failed/uncertain, não
produz novo envio. Nova geração exige evento terminal e prova de ausência de mensagem,
ator atual autorizado e conversa do mesmo contato; conserva autor comercial original.
Intenção comercial obsoleta não envia confirmação após cancelamento posterior.

Provas reaisPG/HTTP/Worker:16 testes focais de comunicação/domínio PASS; gate ampliado com
reservas/recuperação/preço/disputas, envio humano10, persistência/HTTP10 e arquitetura:74
PASS, zero skips. Gateway é explicitamente fake, com MessageHandler/SQL/fila reais; nenhuma
mensagem/provedor externo. Inclui entrega aceita/rejeitada/incerta, controle/ator/janela/
canal alterados, no-conversation, preparação por attendant, rollback após enfileirar,
ACK perdido, claim vencido/substituído e replay após progresso. Aviso de depreciação do SDK
Twilio no teste antigo de callback; não é falha nem evidência de chamada externa real.

Revisão também corrigiu replay de intake antes de revalidar offset local quando o fuso da
unidade mudou. O comando normalizado original é devolvido; novo comando ainda valida o
fuso vigente. Ruff/formato globais PASS(617 arquivos); mypy594 arquivos PASS.
Próximo: regressão integralPG/Chroma, quickstart, fontes oficiais e speckit-converge.

## Regressão integral inicial e correção da CLI — 2026-11-14

Primeira suíte completaPG/Chroma:1.337 PASS e1 FAIL, zero skips (242,30s).
A falha real foi test_real_cli_status_once_resume_and_sigterm do13: o processo isolado
carregava ResourceAllocationModel sem registrar booking_items, novo alvo de FK.
Diagnóstico em Python fresco confirmou NoReferencedTableError nesse vínculo. A composição
de inventário agora registra reservation_models também para a CLI, sem importar outro caso
de uso ou mudar o ciclo de vencimentos. CLI real/status/rollback/retomada/SIGTERM e metadata:
5 PASS após correção; Ruff/formato/mypy focal PASS. A regressão integral precisa ser repetida;
a primeira execução não é gate aprovado. Próximo: revisão de convergência e fechamento.

## Convergência — ciclo1 — 2026-11-14

Aplicada speckit-converge após a primeira implementação. Pré-requisitos resolveram014;
sem extensions.yml/hooks. Avaliados21 FR,22 AC,8 SC,8 decisões do plano,44 tarefas e seis
princípios constitucionais; sem violação constitucional. Quatro lacunas partial: F1 HIGH
participantes ausentes apesar de limite conhecido; F2 HIGH vínculo/histórico do aceite;
F3 HIGH provas incompletas de empresas reais/múltiplos recursos; F4 MEDIUM documentação/
quickstart ainda de planejamento. Nenhum missing/contradicts/unrequested.
A skill alterou somente tasks.md, acrescentando T045–T048 em Phase8, sem reescrever spec,
plano ou tarefas anteriores. Resultado tasks_appended. A retomada de implementação corrigirá
essas tarefas, repetirá gate completo e depois a convergência. A correção da CLI está
publicada e conferida em15a0b95. Pacote14 permanece aberto; módulo15 não iniciado.

## F1/T045 — participantes verificáveis — 2026-11-14

Teste real reproduziu preview sem pendência quando faltava party_size apesar do limite
conhecido. ReviewBookingPrice agora registra confirmation_requirements_missing nesse caso;
draft continua permitido, confirmação/amendment de compromisso são bloqueados e quantity/
billing_units não viram número de hóspedes. A prova completa informa participantes, confirma
e rejeita alteração incompleta conservando a reserva anterior.12 testes de preço/serviço/
condições em HTTP/worker/PG PASS; Ruff/formato/mypy focal PASS. F1 resolvida.

## F2/T046 — vínculo e histórico do aceite — 2026-11-14

Retomada em main no mesmo HEAD remoto8eb6718, checkout limpo. Spec/plan/tasks e
constitution3.0.0 conferidos por pousada-implementation/speckit-implement; prerequisites
resolveu014 e checklist16/16 PASS, sem extensions.yml/hooks. Continuidade e próximos
módulos autorizados pelo responsável; um agente, etapas e comandos sequenciais.

A regressão de histórico reproduziu KeyError: after_acceptance antes da correção. Audit
agora guarda before_acceptance/after_acceptance por versão, somente no histórico
autorizado. Migration0023 acrescenta customer_acceptance_message_id, backfill da prova
existente, FK RESTRICT(tenant,conversation,message) e CHECK JSON/coluna/tipo coerentes.
O reader público continua validando direção inbound/autor contato; FK não afirma validar
o significado da mensagem. Aceite manual não inventa mensagem. Mapper/save mantêm a
coluna; downgrade conserva JSON e auditoria. Provas reais cobrem IDs inexistentes, mensagem
de outra conversa/tenant, JSON incompatível, exclusão referenciada e upgrade/downgrade com
aceites inbound/manual existentes; mudança de reserva preserva ambos aceites no histórico.

Comando: POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test
.venv/bin/pytest -q tests/integration/test_manual_reservation_flow.py
tests/integration/test_manual_reservation_persistence.py tests/integration/test_metadata.py
tests/integration/test_migrations.py tests/architecture -x:35 PASS, zero skips.
Ruff global/formato634 e mypy594 PASS. Nenhuma chamada externa.
Próximo passo: T047, provas com empresas/pousadas reais e alteração multi-recurso;
depois T048 e gate/convergência/fechamento antes de iniciar15.

## F3/T047 — isolamento existente e alteração multi-recurso — 2026-11-14

T046 publicada e remoto confirmado em3f56acf. Novas provas com duas empresas reais, cada
uma com duas pousadas e recursos de mesmo código, autenticam ambos proprietários e
confirmam quatro reservas no mesmo período sem cruzar inventário. Referências existentes
incompatíveis de contato/conversa/responsável/tipo/serviço/recurso são recusadas; consulta
cruzada de reservas/histórico retorna404 e listas/ocupações conservam o escopo correto.

Alteração de dois recursos para um conjunto parcialmente compartilhado prova conflito na
segunda unidade sem modificar a primeira. Outra prova injeta recusa após a primeira escrita
de nova ocupação, já depois da liberação das antigas e gravação dos itens: savepoint restaura
reserva, versões/estados/ranges das alocações, auditoria e intenções de comunicação. Removida
a falha, nova operação efetiva toda a alteração preservando referência e revisões antigas.
Somente as_of da projeção de comunicação foi excluído da comparação; dados persistidos não.

Comando: POUSADA_TEST_DATABASE_URL=postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test
.venv/bin/pytest -q tests/integration/test_manual_reservation_flow.py
tests/integration/test_booking_concurrency.py tests/integration/test_booking_operation_recovery.py
tests/integration/test_booking_communication.py tests/architecture:41 PASS, zero skips.
Ruff/formato globais634 e mypy594 PASS. Não houve mudança de código de aplicação nesta
etapa, chamada externa nem alteração funcional fora de014. Próximo:T048, quickstart/fontes,
regressão completa e convergência de fechamento.

## F4/T048 e gate final — 2026-11-14

T047 publicada e remoto confirmado emc8e890c. Quickstart e contratos finais, spec/plano/modelo,
DESIGN/schemas/DECISIONS/README/roadmap sincronizados com migrations0021–0023, permissões,202,
recuperação e limites reais. Nenhum módulo futuro/DP009/010/011 foi declarado concluído.

Roteiro executado na raiz com UV_CACHE_DIR=/workspace/.cache/uv, Python3.12/uv --no-sync,
POUSADA_TEST_DATABASE_URL apontando pousada_test e POUSADA_TEST_CHROMA_URL na porta58000:
- alembic heads/upgrade head/check:head único0023, sem diff.
- ruff check . / ruff format --check . / mypy src tests:PASS,634/594 arquivos.
- Grupo domínio/arquitetura do quickstart:24 PASS. Grupo focal PG/API/worker/migration:
  74 PASS (46,87s). Regressão completa:1.342 PASS, zero skips (187,97s),25 avisos
  de depreciação BasicAuth do aiohttp/Twilio, sem efeitos externos.

A execução inicial do quickstart revelou chave sintética mal transcrita (substituída por
geração determinística via base64) e variável POUSADA_DATABASE_URL exportada indevidamente
para o teste que espera aplicação sem banco:1 FAIL/1.341 PASS. Roteiro corrigido para unset
essa variável antes dos testes; quatro readiness PASS e toda a regressão repetida passou.
Não foi alterado teste/assertion para mascarar o problema; registros anteriores não são gate.

## Convergência — ciclo2 e fechamento — 2026-11-14

Aplicada speckit-converge ao estado atual:prerequisites resolveu014, sem extensions.yml/hooks.
Conferidos21 FR,22 AC,8 SC,8 decisões técnicas/seis princípios e48 tarefas, incluindo as
corretivas. Resultado converged:zero missing/partial/contradicts/unrequested e zero findings
de qualquer severidade; nenhuma nova tarefa anexada. Status de tasks só foi atualizado no
fechamento de implement após a análise, não pela skill de convergência.

FR001–004/019/021:HTTP/JWT/requests/notificação/consultas scoped; FR005–009:pricing/aceite,
FK0023/SQL negativo e histórico de versões; FR010–015/020:agenda única,disputas/rollback/
cancelamento e regressão013; FR016:recibo/replay/claim/retry/ACK; FR017–018:preparação/fila/
controle/entrega independente com gateway fake. SC001–008 têm as respectivas provas na
suíte. Código e contracts preservam os limites do desenho, sem camada/framework novo.

T038–T048 concluídas;48/48 tarefas. Gate fechado:nenhum restante de014 conhecido. Este
checkpoint e fontes finais são publicados juntos em main; o SHA remoto é conferido antes
de avançar. Próximo módulo autorizado:015, começando por speckit-specify, sem repetir014.
A nova autorização do responsável substitui a antiga janela de cinco horas de T044.
Responsável confirmou que ainda não há provedor de LLM definido:preservar D04 aberta,
configuração explícita e testes com modelo fake, sem chamar provedor real.
