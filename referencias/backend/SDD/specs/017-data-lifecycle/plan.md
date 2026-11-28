# Implementation Plan: Ciclo de dados — IMP-017

**Branch**: `main` (contexto017-data-lifecycle) | **Date**: 2026-11-16 | **Spec**: [spec.md](spec.md)
**Status**: US1–63 fechadas. T592–605 concluídas. O aceite do backend para o roteiro local do piloto foi demonstrado em 27/11/2026. A operação com frontend, VPS e fornecedores reais entra na IMP-018. [Aceite da IMP-017](aceite-roadmap.md).
**Input**: specf38684e/BASE269;564FR476AC340SC=1380/checklist16PASS;US62 fechada b7e5121.

## Summary

US63/R110 completa CER após resposta NoSID cancelada antesPOST ou rejeitada tipada,
3famíliassemH-request/2min30/conteúdo180. Mesmos T/R/K/E/I/CERP14; Scope8/R.RootNULL
sem novoPII.9OIDs3helpers/1nullableR/CK-T-R/2FKR(live3deferred+stable2), ordenação
T→E→OO→K→R acíclica. ReplayPrepare via boolopaq não recria DomainRoot. Raiz ../src,
../migrations,../tests; Python3.12/PG17/Alembic/SQLAlchemy atuais,semnova dependência.
A análise precedeu a implementação. A validação do destinatário em callbacks com SID segue vigente.

### Histórico US58

US58 fechadaf58dd68/corebbed6eb/gate43/convergência258d98f/BASE260/head0070. Conteúdo-only,
Scope/CERpreservados. Registrosfriosisoladosglobais incompletos identificados deforma
explícita;18FKsAgentTurncada/worker557/combined472/knowledge398 eCLIsreadonlypassaram.

### Histórico US57

Plano atual US57 R104: lotes manuais com zero novasMessages depois de corte completo,
quatro funçõesSQL existentes e quatro runtimefiles, duasUQs+umCHECK, nenhumcampo
persistido/portmethod/producer/CLI/HTTP novo. Snapshotcarrega sóflagpura de trabalho,
elegibilidade pela provaSource inteira/Ready/Complete; fronteiras(seq,ctrl)/owner próprio.
0069 implementada e gate57aprovado; docsBASE258alinhados/convergência `3329844` e fecho US57 concluídos.
ResultadosUS1–56abaixo são históricos.

### Histórico US56

Plano atual US56 R103: compor cortes manuais completos, três OIDs e um helper tipado,
sem tabelaDDL/DML/Domain/port/case/model/producer/CLI novo. Cada corte contém mensagem
ou nota, com atividade anterior por prova própria. 0068 implementada e gate proporcional aprovado; documentos BASE256 alinhados, convergência `b50150d` e fecho US56 concluídos.
Resultados US1–55 abaixo são históricos.

US53 coordena3cyclesexistentes conteúdocadastroaudit cominícioCLIexplícito/once-status/
contínuo1s/cursorsRAMindependentes/stopcancel/contagemperCOMMIT/failedStageindependent
progress. R100/BASE249–250,3runtimefiles/0SQL/nenhumDomainPortModelHTTPnovo; coree2e7f30/
gate40-8d65ad4aprovados/head0066semDDL. US52fechada3ad5e7c/convergência4347fb7/gate42,
US51fechadae6eab76/convergênciad3a146d/gate59, demaisresultadoshistóricos preservados.
ConvergênciaUS53/fecho pendentes;semdeploy/autorun/FS/provider/leaseglobal/novoprazo.

US45 concluída2fc6157/core2d8a889/correção5fa9189/convergência150b939, gate88;
dev0059/check/API/CLI/coldvalidados. IMP017 permaneceparcial.

US44 concluída50b2709/corefe669da/gatec5541b7/convergênciaef5899d;93distintos aprovados,
dev0058/checagem/API/CLIsreadonly. IMP017 permanece parcial.

Histórico US42: originais distintos exclusivos do mesmo documento, lógica atômica
integral e limpeza física individual recuperável; concluída em c041a70/gate110.

US41 concluída/convergida e953e3e/core64c2633/gate2924b6d:89distintosPASS/zero skips,
0055/mesmoFile porcoorte, docsBASE226. Todo pacoteIMP017 continua parcial.

US41 implementadaR88: revisões READY consecutivas do mesmo original exclusivo do documento,
com processamento/publicação/substituição/limpeza completos e30dias do wholeJob. Nenhum
model/port/CLI novo; ampliar prova de conjunto e3funções/OIDs em0055, mantendo singular0054
exato. Rootdomínio/snapshot/fixture/PG; auxiliarSQL depoiscontrato/tarefas/análise.

US40 implementada em3aa7008/gate59107c8/convergênciabba9c70: origem4/projeção6/Key5,
SQLlógico→FSforaSQL→finalTenantfirst,222distintosPASS/zero skips, dev0054/API200/3CLIcold.
DocumentaçãoBASE224 alinhada eUS1–40fechadas; IMP017parcial/018G1mantido.

US39 implementadaR86: novo par deauditoria depurgaoriginal,43totais,12mesesUTC dofato.
Core64b9153/gate05e2eea confirmados;113distintosPASS/zero skips,Ruff1050/mypy979/131deps/
dev0053/check/APIfria200/CLIauditreadonly. Prova comsujeitovivo/opaco eassessmenthistórico
de receipt; readinessatualrespeitaerasureconcluída. TrêsOIDs/backups0052 e10públicos0052
intactos, semnovaentidade/port/schema. DocsBASE222atualizadas; convergência0814b6b concluída.

US38 implementadaR85 em0052: retirada cadastral aceitaoriginais recebidos jápurged,
13campos derecibo/FKvivatripla diferida+FKestável eprojeção terminal opaca. Core3918af2/
gatee58af0c confirmados;165distintos/zero skips,Ruff1048/mypy978/131deps/dev0052/check/
APIfria200/CLIsstatusreadonly. SemnovoIO/prazo/tabela. DezOIDs/backups eprotectEpoch/
wrappersUS37 conservados. DocsBASE220 atualizadas; convergênciac335701 concluída. US1–38 fechadas.

US37 implementada conformeR84 em0051: nove origens adicionais,42pares totais com prazo
aprovado de12meses, fontes comprovadas e negócio preservado. Core1d1ec52 e gate4c41b05
confirmados;192provas distintas/zero skips,Ruff1045/mypy976/131deps/dev0051/check/APIfria200
eCLIauditstatusreadonly. Contrato próprio sem entidade/port novo; trêsOIDs/backups e seis
funções0050 preservados. Spec/plano/tarefas/análise precederam código. DocumentaçãoBASE218
atualizada; convergência4803095 concluída. Fiscal/reservas/provedor/backup permanecem pendentes.

US36 implementada em 0050: retira Contact/ContactIdentity/Conversation estritamente
elegíveis após 180 dias da atividade individual, sem conservar UUID5 derivado do telefone.
O recibo é a âncora opaca; o ledger reserva apenas UUID4 e não guarda mapa para essa âncora.
Inbound reutiliza o vínculo vivo ou cria contexto novo, e leitores/exportações coordenam
por tenant. Core 6b2400f e gate 388b498 publicados: 293 provas distintas, sem skips,
Ruff1043/mypy975/131deps/dev0050/check/APIfria200/CLIstatusreadonly. Nenhum retentor mutante
em dev ou fornecedor real. Implementação na raiz ../; US36 convergida em1940ce0.

US35 implementada em0049: retirada atômica de textos humanos delivered/read com prova
terminal, junto ao conteúdo já elegível, após180dias da atividade individual máxima.
Ledger/recibo mínimo protege replay/IDs/SID, callbacks técnicos preservados e participantes
revalidam antes do conteúdo/efeito. Core8b193a9, gate8640253, docsdc86ebd, convergênciadf4cbe2
e fechamento1c5752c confirmados;195 distintos sem skips. US1–35 fechadas.
Os resumos seguintes preservam o histórico; IMP017 continua parcial.

US32 implementada em0046: descarte180dias do subconjunto comprovado de texto inbound e
notas internas, com retirada atômica deMessage+payload/hashInbox, epochs/holds/ledger e
replay autenticado. Gate195 aprovado; documentaçãoBASE208 e convergênciab9d1699/fechamento concluídos.
Contatos,anexos/Files e contexto de reserva permanecem fora do descarteUS32.

US31 implementada em0045: seis novos pares de auditoria de preços/políticas,30 no total,
com classificação conservadora de JSON legado e o executor existente. Gate171 distintos/
zero skips aprovado e convergência1e2db86 concluída. Negócio e cinco OIDs preservados.

US30 implementada em0044: os12 novos pares de auditoria de catálogo usam o executor de
12 meses, com24 pares no total, sem apagar os cadastros. Gate146 distintos/zero skips
aprovado e convergência93b6987 concluída. Os resumos abaixo preservam o contexto dos recortes.

US27 protege admissão atual dos quatro vínculos existentes aFile via0042,semFilepurge,
portouentidade nova. Plano atual detalhado nofinal;seções anteriores mantêm histórico.

### Histórico US15

US15 minimiza cópias internas de AgentTurn por30dias/fato,com recibo mínimo e checagem
pública dos efeitos por dono,sem mudar mensagens/reservas. Persistência0036/holds próprios,
processoSQL separado e cessação de divulgação,sem reconstituir contexto removido.
[Contrato US15](contracts/turn-retention.md). Os recortes anteriores permanecem históricos.

### Histórico US14

US14 remove conteúdo operacional de simulações terminais em etapas de30dias,com recibo
mínimo irreversível,impedimentos próprios e processo automático baseado no estado persistido.
Amplia AgentRun com conteúdo opcional/marcadores,sem apagar sua chave/identidade;DDL0035.
Impedimento individual administrativo tem motivo/responsável/revisão/liberação explícita.
[Contrato implementado](contracts/simulation-retention.md);sem fornecedor/eliminação de backup.

### Histórico US13

US13 observa prazos de entradas/resultados de IA e execuções antigas não resolvidas.
Owner atual/empresa ativa/JWT vigente, seis indicadores por port puro do dono agents,
EXISTS por estados/datas sem conteúdo; leitura sem efeitos ou certificação de descarte.
Nenhuma tabela/migration/entidade principal/dependência nova. Contrato em
[ai-retention-readiness.md](contracts/ai-retention-readiness.md),implementado.
Gate2596/906,15s/zero skips,Ruff/formato865/mypy849/131deps eAlembicdev0034checkPASS.
Convergência limpa:269obrigações/93itensdeplano/6princípios/144tarefas. Nenhuma execução de retenção presumida.

### Histórico US12

US12 confirma encerramento reversível com recibo imutável e tenant closing,carência30dias,
exportação restrita e desistência. Verifica reservas/pendências por ports dos donos e
reautenticação;cutoff impede retomar atendimento antigo. Schema0034 e uma entidade nova.
[Contrato implementado](contracts/closures.md);gate2534/855,05s/zero skips aprovado.
Ruff/formato857/mypy841/131deps e Alembicdev0034/check aprovados;convergência limpa:246obrigações/84itensdeplano/6princípios/133tarefas.

### Histórico US11

US11 fornece relatório preparatório ao proprietário: nove sinais booleanos por três
ports dos donos, consultas EXISTS noSQL, autorização atual antes/depois e resposta privada.
Sem tabela/migration/novo agregado/efeito. Não decide elegibilidade nem executa encerramento.
[Contrato implementado](contracts/closure-readiness.md);gate2368/784,68s aprovado,head0033 preservado/check limpo. Convergência limpa:209obrigações/70decisões/6princípios/116tarefas.

### Histórico US10

US10 acrescenta consentimento independente para conversa e mensagem individuais. Um port
mínimo de channels comprova a pousada pelo vínculo imutável do canal; conversations lê
texto somente depois e exclui referências privadas antes da fronteira. Nenhum diagnóstico
 de conexão,gateway,modelo,arquivo ou controle humano é acionado. Desenho US10/contrato
support-conversations.md implementado;gate2309sem skips/720,81s aprovado,head0033/check limpo. Convergência limpa,189obrigações/62decisões/6princípios/105tarefas.

### Histórico US9

O incremento US9 adiciona categoria independente para diagnosticar um canal com
pousada explícita e sua última conexão no ambiente do servidor. channels exclui referências
privadas antes de retornar ao coordenador de suporte; não chama gateway/fornecedor.
Desenho na seçãoUS9 e contrato support-channels.md; gate2213 aprovado,head0032/check
limpo;convergência limpa eUS9concluída. Projeção privada e ambiente do servidor verificados.

### Histórico US8

O incremento US8 adiciona uma categoria independente para ler versão individual de
 documento explicitamente vinculada à pousada. O contrato pertence a knowledge; texto
 manual e dados de negócio são projetados explicitamente, sem originais ou campos internos.
Desenho na seçãoUS8 e contrato support-knowledge.md; gate2163 aprovado, head0031/check
limpo. Corretiva T086 de montagem fria verificada; convergência limpa e US8 concluída.

### Histórico US7

O incremento US7 uniformiza a verificação de auth_version após espera no suporte,
incluindo perfil. Reusa helper privado e claims do servidor,sem formato/payload/rota,
categoria,migration ou dado novo. Desenho na seçãoUS7/contrato support-identity.md;
gate2111 sem skips aprovado,head0030/check preservados;convergência limpa eUS7concluída.

### Histórico US6

O incremento US6 acrescenta suporte individual a solicitação/reserva da pousada,
com categoria própria e projeção de negócio explícita de reservations. Tenancy mantém
consentimento atual e auditoria antes da resposta. Fonte bruta dos termos,comandos,
expansão de relações e operações de alteração ficam excluídos. Desenho na seçãoUS6 e
contrato support-reservations.md;gate2107 verificado,convergência limpa eUS6concluída.

### Histórico US5

O incremento US5 implementa suporte a um cadastro individual do catálogo da
pousada, por categoria explícita property_catalog. O leitor público pertence a catalog;
tenancy revalida identidade/grant/epochs/tempo e confirma auditoria antes da resposta.
Sem listagem, escrita ou ampliação dos grants de perfil. Desenho na seçãoUS5 e contrato
support-catalog.md;gate2066sem skips,convergência limpa eUS5concluída.

### Histórico dos recortes US1–4

O incremento US4 implementa exportação efetiva pelo proprietário, com confirmação de
senha, pedido durável, projeções públicas dos módulos, ZIP privado, download autenticado
e limpeza somente das cópias. O desenho executável está na seção US4 abaixo e nos
contratos export.md/export-data.md. As seções anteriores preservam o histórico dos
recortes US1–3; a seção US4 descreve a implementação da exportação.

Dois recortes implementados no mesmo módulo tenancy. Pedidos:registrar/consultar intenção
 de exportação/encerramento pelo proprietário,com require_owner/tenantlock,dedup e audit.
Suporte:rosteradministrativo explícito,concessões owner/manageraté2h e leitor de perfil
comercial porJWTdooperador,auditantes da resposta,sem membershipfictícia. Epoch e locks
impedem ressurreição/ultrapassagem de revogação. Não há exportação efetiva,encerramento,
descarte,leitor genérico dos demais módulos ou worker/cron novos nesses recortes.
Inventário/preparação e políticaBASE147orientam próximos fluxos,com retenções específicas
pendentes de validação. As seções de fase preservam o desenho/evidência de cada recorte.

## Technical Context — histórico US1–3

**Language/Version**: Python3.12.
**Primary Dependencies**: FastAPI/Pydantic2,SQLAlchemy2,asyncpg,Alembic; nenhuma dependência nova.
**Storage**: PostgreSQL17real;tenant_data_requests(0026),support_operators/support_grants(0027).
**Testing**: pytest,PostgreSQL,HTTPX ASGI,Ruff,mypy,testes existentes de arquitetura.
**Target Platform**: Linux,backend modular existente.
**Project Type**: API backend;frontend continua em outro repositório.
**Performance Goals**: até2comprovantes e100concessões por página;perfil único por grant.
Consultas scoped sem varrer mensagens,arquivos,vetores ou históricos financeiros.
**Constraints**: single-agent/commands sequenciais;sem dados reais/deploy/efeitos externos;
política indefinida nunca vira default;revalidar autorização antes de deduplicar.
**Scale/Scope**:3agregados,2ports específicos/adapters,casos DataRequests/SetSupportOperator/
SupportAccess,DTOs,2operaçõesHTTPde pedidos+4de suporte eCLIadministrativa. Ports de
identidade/perfil existentes reutilizados;nenhuma dependência nova.

## Constitution Check — histórico US1–3

Gate pré-pesquisa e pós-design:PASS nos seis princípios,sem exceções.

| Princípio | Evidência do desenho |
| --- | --- |
| I simplicidade | Dois recortes específicos;2tipos de pedido euma categoria de leitura de suporte,sem autoridade genérica. |
| II limites | Agregado puro/factories;Protocol em domain/ports;adapter explícito;composição na borda. |
| III fontes/escopo | RF063intenção eRF062/BASE147suporte;exportação/encerramento/descarte e retenções específicas ainda pendentes. |
| IV isolamento | require_owner com lock/revalidação;FK ator/tenant;nenhum bypass admin ou LLM. |
| V transações | get_session function scope;pedido+audit atômicos;sem commit na aplicação. |
| VI evidências | Disputa real PostgreSQL,rollback,API JWT,isolamento,tipos,arquitetura,gate final. |

## Project Structure

### Documentation (this feature)

`SDD/specs/017-data-lifecycle/`:spec/checklists,plan,research,data-model,
contracts/{http,support}.md,quickstart,data-inventory,tasks.md everification.md.

### Source Code (repository root)

Raiz de implementação:`/workspace/agente_pousada`,pai de SDD. Não criar backend dentro deSDD.

- `src/pousada/modules/tenancy/domain/data_requests.py`,errors.py e ports/data_requests.py.
- `src/pousada/modules/tenancy/application/use_cases/data_requests.py`.
- `src/pousada/modules/tenancy/infrastructure/persistence/data_request_models.py` e data_requests.py.
- `src/pousada/modules/tenancy/presentation/dto/data_requests.py` e data_requests_router.py.
- `src/pousada/composition/data_requests.py`,main.py,migrations/env.py,versions/0026_data_requests.py.
- `tests/unit/test_data_requests.py`,`tests/integration/test_data_requests.py`,fixtures,`tests/integration/test_migrations.py`,
  `tests/architecture/test_lifecycle.py`;reutilizar helpers atuais.

AmpliaçãoUS3na mesma raiz:
- tenancy/domain/support.py eports/support.py;application/use_cases/support.py.
- tenancy/infrastructure/persistence/support_models.py e support.py.
- tenancy/presentation/dto/support.py e support_router.py;composition/support.py.
- src/pousada/support.py,migrations/versions/0027_support_access.py.
- tests/unit/test_support_access.py e tests/integration/test_support_access.py;
  registro em Alembic/fixtures/lifecycle e baseline de migrations.

**Structure Decision**: tenancy é dono da intenção;outros módulos não são lidos/escritos
por este caso de uso. Contratos de execução futura serão definidos com cada módulo
conforme a políticaBASE147posteriormente aprovada;nenhum port genérico de exportar/apagar todos é antecipado.

## Sequência do primeiro recorte (concluída)

1. Revisar domínio/port;agregado imutável com factories e data UTC,tipos fixos.
2. Migration/model/mapper/adapter,registro de metadata/fixtures,Fks CHECKs e unicidade.
3. Caso de uso/DTOs:require_owner antes de dedup,save+audit atômicos;read sem novos fatos.
4. Composição/rotasJWT e testes públicos;concorrência real e transferência.
5. Gate proporcional/global,documentos,converge e fechamento somente do recorte.

## Validação e limites

Domínio:datas sem UTC e estados/tipos inválidos falham também na reconstituição.
Persistência:reabertura de sessão preserva autoria/data;FK cruzada/tipo/estado/duplicata
rejeitados no PostgreSQL;downgrade recusa tabela com pedidos antes de DDL.
Caso/API:dois tipos,POST repetido,roles/revogação/troca de proprietário,rollback de audit,
401/404/422,no-store,nenhum efeito de execução;corridas aguardam lock real sem sleep fixo.
Gate final:Ruff/formato,mypy src tests,arquitetura,testes relevantes e suíte completa,
Alembic check. Testes não chamam fornecedores nem mandam email/mensagem.

IMP017 completo permanece bloqueado:concluir o recorte não fecha suporte/exportação/
encerramento/anonimização/exclusão e não libera018/G1. Sem violações a justificar.

## Refinamento R7 — preparação do teste de migrations

Gate completo revelou lista manual de limpeza/expected em test_migrations.py que omitira
0026. Incluir a nova tabela nas duas listas,sem alterar migration do produto nem excluir
verificação. Prova deve reconstruir base descartável desde zero e voltar via downgrade;
focal e full precisam aprovar. T015 precede conclusão deT011. Escopo funcional inalterado.

## Atualização de estado após BASE147

Este plano descreve o primeiro recorte,implementado em0026. Política operacional aprovada
em16/11/2026com proprietário/gestor no suporte;retenções específicas aguardam validação.
Não amplia automaticamente FR001–010,nem monta efeitos por configuração documental.
Próximo recorte deverá passar por spec→plan→tasks antes dos consumidores. Gate1770PASS;
R7resolvida eT015concluída;convergência do recorte inicial limpa.

## Phase 2 design — US3 suporte autorizado,16/11/2026

Mesmo backend na raiz pai deSDD;nenhuma dependência nova. APIJWT/sessãofunction existentes.
Dois agregados tenancy:SupportOperator(identidade global habilitada,revision) eSupportGrant
(tenant/property,operador/revision capturada,scope property_profile,autor,key,validade,revogação).
Publicports próprios em domain/ports/support.py;domínio puro/factories no lifecycle map.

- Migration0027aditiva cria support_operators e support_grants,model/mapper/repository em
  tenancy/infrastructure/persistence/support*.py. FKs tenant/property/autor compostas;
  operador→users por registro explícito;UQtenant/client_request_key;CHECKTTL<=2h e estados.
  Granttem facts imutáveis/uma revogação noSQL;downgrade recusa dados antes deDDL.
  Registrar models em Alembic/fixtures e listas/funções de reset no teste baseline.
- CLI confiável `python -m pousada.support set-operator --user-id UUID --enabled|--disabled
  --actor identificador` registra/desabilita identidade existente. Sem bootstrap de senha,
  conta externa,privilégio JWT geral ou rota tenant para habilitar operadores. CLI monta caso
  em composição e usa sessions.begin;saída apenas id/enabled/revision. AtorCLIé identificador
  sanitizado,não segredo/email. Habilitar exige usuário ativo/verificado.
- APItenancy `GET/POST /api/v1/tenants/{tenant}/support-grants` ePOST/{grant}/revoke:
  proprietário/gestor ativo/verificado/tenant habilitado,locktenant antes da autorização e
  idempotência. Criar com client_request_key UUID,property_id UUID,operator_user_id UUID,
  scope(property_profile),duration_minutes intestrito1..120. 201novo/200replay;mesmakey
  outrosfacts409;não renova nem reativa. ListPage1..100/offset,privada/no-store.
- APIoperador `GET /api/v1/support/tenants/{tenant}/grants/{grant}/profile`:autenticação própria,
  semmembershipfictícia. Tenantlock→users.get(operator,lock=True)→operator/grant→property/profile.
  Userrowlock também serializa alterações de registroCLI(inclui criação semrowoperator).
  Verificar tenant/property ativos,pilot,usuário verificado,operator habilitado/revision
  igual à concessão,grant não revogado ecreated<=now<expires. PropertyIDvem do grant,no
  tenant do perfil nunca é escolhido como autoridade por query/payload. Reusa port do
  próprio módulo para perfil,DTOPropertyProfileResponse explícito. Não importar outro router.
- Habilitação/desabilitação incrementa revision somente em mudança;grant captura revision.
  Reabilitar não ressuscita grants antigos. Registro/grants/audit por transação;GETde suporte
  grava auditoria de leitura antes de liberarDTO. Falha deauditrollback/500sem conteúdo.
  SemI/Oexterno sob locks. Revogar exige mesmo tenantlock;depois de commit,nova leitura
  bloqueada e revalidada não ultrapassa revogação. Consulta já confirmada não é desfeita.
- Novos caminhos:domain/support.py e ports/support.py,application/use_cases/support.py,
  infrastructure/persistence/support_models.py e support.py,presentation/dto/support.py,
  presentation/support_router.py,composition/support.py,src/pousada/support.py,
  migrations/versions/0027_support_access.py,tests/unit/test_support_access.py e
  tests/integration/test_support_access.py. Errors nas camadas próprias;sem envelope.

Gate constitucional pré/pós-designUS3:6/6PASS. Simplicidade:uma categoria de dados,
2agregados/1port;nenhuma autoridade genérica sobre outros módulos. Domínio antes de
consumidores;locks reais/PKs/CHECKs,CLI/JWT/TTL/escopo/rollback/replay/concorrênciaPG em testes.
Repetir suíte completa após montagem real,além de lint/tipos/metadata. Aceite deste recorte
não conclui017;exportação/encerramento/retentores e demais leitores aguardam próximoscontratos.

## Estado após implementaçãoUS3

T016–T023executadas em sequência;R8–R10implementadas em0027/casos/CLI/rotas,com autoridades
 e locks explícitos. Code6370911,aceites4ae8fe3,gate28b3ef1 publicados/remoto confirmado.
Ruff734/mypy689/1814testes PASS,Alembic0027/check sem diferenças. Nenhuma exceção
constitucional;convergênciaUS3limpa. Ainda não há leitores de suporte dos outros módulos,
exportação efetiva,encerramento/descarte ou evidência de contas/produção reais.

## Phase 3 design — US4 exportação pelo proprietário

Raiz de implementação: `/workspace/agente_pousada`, pai de `SDD/`. Mesmo Python3.12,
PostgreSQL17, FastAPI, SQLAlchemy e worker/outbox; sem SDK, fornecedor ou dependência nova.
Biblioteca padrão zipfile/csv/hashlib e filesystem Linux privado. Todos os passos são
sequenciais; publicação normal em main por marco verificado.

### Autoridade e confirmação

Identity expõe caso público de verificação de senha por port puro; tenancy não lê
credenciais nem importa infraestrutura de identity. Ordem de locks: tenant → usuário
→ credencial. Revalidar usuário ativo/verificado, membership atual de proprietário e
auth_version do JWT antes de emitir confirmação. Tokens opacos, hash somente, vinculados
a tenant/usuário/vínculo/auth_version/finalidade; confirmação de download inclui job.
Validade máxima5min e consumo único. Pedido repetido exige autorização atual e recupera
o original; intenção divergente com a mesma client_request_key UUID conflita.

Classificação administrativa `normal|commercial_suspension|security_hold|legal_hold`
por CLI confiável, com motivo sanitizado, ator e auditoria. Default normal exige tenant
ativo e piloto habilitado; commercial_suspension preserva somente exportação com tenant
ativo/suspenso; CLOSED administrativo não ganha carência inexistente. Holds negam inclusive
tenant ativo. Revision incrementa em cada mudança efetiva e invalida autorizações antigas;
limpar hold não ressuscita jobs/tickets. Não alterar as rotas comuns de acesso.

### Persistência e trabalho

Migration0028 aditiva: política de exportação, tokens, pedidos e artefatos. Model/mapper
e repository em tenancy, factories explícitas, CHECKs e FKs compostas, sem CASCADE.
Pedido + consumo de confirmação + outbox + auditoria na mesma transação. Nunca executar
automaticamente os comprovantes legados awaiting_policy. Segredos nunca entram em outbox.

Worker reserva um artefato por tentativa e captura projeções dos módulos em uma transação
REPEATABLE READ curta. Autoridade e posse do claim são verificadas antes da captura e da
publicação; não persistir cópia de conteúdo em JSONB. Fora da transação, ler originais já
armazenados e montar ZIP limitado. Nova transação revalida proprietário/auth_version/
revision/claim/tentativa, persiste resultado e agenda limpeza. Retentativa não permite
que tentativa antiga publique; ready terminal não reconstrói o ZIP. Falha/limites/prazo
de7dias são visíveis, nunca sucesso parcial. O worker padrão registra handlers antes de
as rotas produtoras serem habilitadas. Limites técnicos configuráveis não são franquia SaaS.

### Dados e armazenamento

Ports públicos tipados de contribuição em shared/domain/ports; implementações por módulo
leem somente seus models com allowlists e tenant obtido da autoridade de serviço. Identity
recebe somente IDs dos usuários vinculados obtidos pelo port público de tenancy. Nenhum
exportador recebe SQL/tabela/campo livre do cliente. Projeções e exclusões em
[contracts/export-data.md](contracts/export-data.md); manifesto versionado e inventário.
Arquivos originais são lidos pelo FileStorage existente usando descritores internos,
sem buscar mídia em provedor. Estado indisponível esperado aparece no manifesto;
arquivo ready ausente, checksum divergente ou capacidade excedida falha o pacote.

Raiz privada própria `.private-exports/`, fora de FileModel e rotas de arquivos comuns;
diretório0700/arquivo0600, UUIDs, sem symlink/traversal, gravação atômica e checksum.
Entradas ZIP geradas pelo servidor, JSON preserva valores, CSV neutraliza fórmulas em texto.
Limites de linhas/bytes aplicados antes de alocação irrestrita. Escrita/limpeza usam lock
por artefato e tombstone persistente: apagar sela a chave, impedindo que thread atrasada
recrie cópia descartada. Tombstones contêm somente UUID, sem conteúdo ou credencial.

Confirmação nova emite ticket de download≤24h e≤expiração do artefato(ready+7dias).
JWT e autorização atuais em cada download, ticket secreto em header, jamais na URL.
Carregar bytes e verificar integridade antes de confirmar auditoria; resposta nativa
somente após commit do get_session function. Sem streaming que solte conteúdo antes do
commit. Limpeza de tentativas agendada ao reservar; limpeza de ready agendada atomicamente
ao publicar. Expiração bloqueia imediatamente mesmo com worker parado. Limpeza recupera
após falha, sela/remova ZIP/temporários e audita; não toca originais ou registros fiscais.

### Sequência, contratos e evidência

1. Revisar domínio/ports, factories e invariantes; testar valores puros.
2. Identity: verificação pública de senha com locks e negação segura.
3. Policy/token/job/artifact SQL, migration0028 e repository; fixtures, lifecycle map,
   baseline de migrations e downgrade sem perda de dados, inclusive cabeça dinâmica0028.
4. Autoridade e CLI; confirmações/pedidos/audit/outbox, antes de exposição HTTP.
5. Projeções públicas por módulo; cobertura explícita e exclusão de segredos.
6. ZIP/filesystem privado e tombstones; worker/limpeza e falhas recuperáveis.
7. API/DTO/composição/ticket/download nativo e testes integrados de ponta a ponta.
8. Disputas PostgreSQL, duas empresas/pousadas, transfer/hold/expiry/replays,
   auditoria com rollback, falhas de I/O/ACK e cópias tardias; Ruff/mypy/suíte/Alembic;
   documentação, converge e correções até limpo.

Pré/pós-design constitucional: **6/6 PASS**, sem exceção. I: contratos específicos e
reuso da outbox, sem framework novo. II: domínio puro/ports explícitos por dono.
III: FR020–034/BASE147/150, sem descarte original/fechamento inventado. IV: autoridade
atual em cada fronteira e isolamento do arquivo. V: efeitos atômicos e I/O recuperável
fora de SQL, fencing e selagem. VI: PostgreSQL/filesystem/API reais com fakes apenas
para falhas controladas, nunca integração de fornecedor. Não há decisão operacional
pendente dentro de US4; documentos especiais continuam fora de descarte. Aceite não
conclui017 nem libera018/G1/produção.

### Refinamento de implementação T042

Leitura de originais usa ExportOriginalReader público e BoundedFileReader do dono knowledge.
LocalFileStorage conserva get existente e adiciona get_bounded com fstat e limite durante
a leitura; evita alocação irrestrita se um original ready for corrompido/aumentado.
LocalExportOriginalReader confere tamanho/hash e falha com código sanitizado. Tenancy não
importa infraestrutura alheia: composição liga os adapters posteriormente. FS usa diretório
UUID por storage_key,archive.zip atômico e.lock/.sealed persistentes com flock de processo;
limpeza não remove o lock/tombstone e cancela capacidade de recriação por thread atrasada.
Settings rejeitam sobreposição com file_root;defaults10000linhas/64MiB são limites técnicos
reduzíveis,max100000linhas/256MiB,sem franquia/plano comercial.

### Refinamento de recuperação T044

Prepare da limpeza persiste evento watchdog determinístico por evento pai antes doI/O,
na mesma transação que purging/expiração/audit. Repetições não duplicam o watchdog.
Se tentativas ordinárias se esgotam ou o processo cai após apagar,esse evento retoma
a mesma cópia sem restaurar bytes;ao encontrar purged ele não agenda outro. Intervalo
técnico export_cleanup_retry_seconds(default3600) é recuperabilidade,não retenção nova.
Um timer de reserved não encurta expires_at de artefato que ficou pronto posteriormente.

### Montagem HTTP e touch-points verificados T046–049

`composition/exports.py` monta ports, adapters e casos de uso; `composition/worker.py`
registra build/cleanup na composição padrão. `tenancy/presentation/exports_router.py` e
`dto/exports.py` expõem os cinco contratos, montados em main.py. CORS aceita os dois
headers de ticket e expõe Content-Disposition somente às origens configuradas. O handler
técnico comum `shared/presentation/exception_handlers.py` inclui no-store nas respostas
de erro para preservar privacidade também em401/404/422/500; não muda envelopes/status.
Settings, .env.example, .gitignore e .dockerignore registram/isolem o root privado.
O helper SQL limitado fica em shared/infrastructure/export_projection.py; cada dono
mantém seu domain/ports/export_data.py, aplicação e adapter explícito. O arquivo ZIP e
handlers são infraestrutura de tenancy; leitura bounded de originais pertence a knowledge.

## Phase 4 design — US5 suporte a cadastro individual do catálogo

Raiz de implementação: `/workspace/agente_pousada`, pai deSDD. Mesmo Python3.12/FastAPI/
SQLAlchemy/PostgreSQL17; nenhuma dependência, worker, tabela ou entidade principal nova.
US1–4/52tarefas permanecem históricas;specUS5 publicada em9e913b9/BASE152.

### Phase 0 — decisões e limites

1. Acrescentar `property_catalog` ao SupportScope existente. Uma concessão por categoria
   da pousada, com o mesmo operador/epoch/TTL1..120/replay/revoke; grant de perfil não migra.
2. Migration0029_support_catalog substitui somente CHECK de categoria para permitir
   perfil/catálogo. Preserva triggers/facts/FKs. Downgrade recusa qualquer grant de catálogo,
   mesmo revogado/expirado; sem eles restaura CHECK anterior preservando perfis.
3. catalog publica `CatalogSupportReader` puro em domain/ports/support_catalog.py, com
   enum `CatalogSupportKind` resource_type/resource/service em domain/support_catalog.py.
   `ReadSupportCatalog(CatalogSupportReader)` em application/use_cases/support_catalog.py
   usa somente CatalogRepository scoped por tenant/property/item e retorna entidade pura.
   Sem listar, expandir referências, ler preços/políticas/mídia ou importar infraestrutura alheia.
4. Tenancy conserva o consentimento: `SupportAccess.catalog_grant` recebe tenant/ator/
   auth_version/grant_id, trava tenant→user, valida usuário atual/versão JWT, operador e
   revision, grant scoped/categoria/tempo, tenant ativo/pilot e pousada ativa. Retorna grant
   puro derivado do servidor. Reabilitar operador não restaura grants antigos.
5. `SupportCatalogAccess` em tenancy/application/use_cases/support_catalog.py compõe
   SupportAccess e o port público de catalog. Autoriza antes, lê um item, revalida depois
   da leitura e audita IDs/tipo/ator/instante sem conteúdo. Erros esperados de item/escopo
   viram SupportDenied. DTO comercial existente é construído explicitamente por helper do
   próprio catalog; nenhum commit na aplicação. Locks se conservam até commit HTTP.
6. Uma rota GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/catalog/{kind}/{item_id}`
   em support_router.py, enum e UUID, JWT atual, resposta nativa com union documentada dos
   três DTOs comerciais, no-store e 404 opaco. Nenhuma lista/writer/download. Composição
   get_support_catalog_access liga readers/repos/sessão function scope/clock/audit na borda.
7. Verificar domínio/port antes de consumidores. Provas PostgreSQL/JWT:três tipos e
   estados futuros/arquivados, duas pousadas/empresas, grantperfil vs catálogo, autoridade
   revogada/expirada/epoch/versão, replay/revoke, auditoria sem conteúdo, falha real no
   COMMIT sem bytes, espera real de lock após revoke/disable. RegressãoUS1–4 preservada.
8. Lint/formato/tipos, metadata/migrations/guardas e suíte global PG/Chroma reais; dev
   Alembichead/check, documentos/coerência, converge append-only e correções até clean.
   Gate2024 é anterior àUS5, nunca prova de código ainda não implementado.

Pesquisa e alternativas em research.md:R15–R17. ContratoHTTP e port em
contracts/support-catalog.md; dados em data-model.md; validação planejada em quickstart.md.
Sem escolha operacional essencial aberta, sem necessidade de agente paralelo.

### Constitution Check pré/pós-design — US5

**6/6 PASS, sem exceções**. I:um enum/port/caso específico, reuso de grant/repo/DTO,sem
framework. II:domínio puro, contrato do dono, composição importa adapters; aplicação não.
III:FR035–042/SC017–021/BASE147/152,sem retenção ou permissões presumidas. IV:scope vem
do grant,JWT/locks/epochs revalidados e sem membership fictícia. V:auditoria na sessão
function antes da resposta,sem novos efeitos/commits na aplicação. VI:PG/JWT/concorrência/
commit reais, evidência e regressão proporcionais; publicação por marco emmain.

### Touch-points e sequência

SupportScope/model CHECK; migrations/versions/0029_support_catalog.py; catalog/domain/
support_catalog.py e ports/support_catalog.py; catalog/application/use_cases/support_catalog.py;
tenancy/application/use_cases/{support,support_catalog}.py; composition/support.py;
tenancy/presentation/support_router.py. Reutilizar SqlAlchemyCatalogRepository e DTOs de
catalog sem novos adapters de leitura. Tests unit/test_support_access.py e
integration/test_support_catalog.py, arquitetura/metadata/migrations e regressões existentes.
Não alterar grants históricos, contrato de perfil, exportação ou retenções de negócio.

Sequência:revisão/contratos→domínio+CHECK/migration→readercatalog→autoridade/montagem→
aceitesPG/JWT/disputas→gate/docs→converge/fechamento. Um agente e comandos sequenciais.

## Phase 5 design — US6 suporte individual a solicitação/reserva

Raiz de implementação:`/workspace/agente_pousada`,pai deSDD. Mesmo Python3.12/FastAPI/
SQLAlchemy/PostgreSQL17;sem dependência,worker,tabela ou agregado principal novo.

### Phase 0 — decisões US6

1. SupportScope.PROPERTY_RESERVATIONS=property_reservations,distinto de perfil/catálogo.
   Reusar operador/revision/TTL1..120/replay/revoke e facts imutáveis. Migration0030 troca
   somente CHECK para três categorias;downgrade recusa qualquer grant de reservas,mesmo
   revogado/expirado,antesDDL. Perfil/catálogo preservados e continuam válidos na0029.
2. reservations/domain/support.py define ReservationSupportKind=request|booking.
   domain/ports/support.py publica ReservationSupportReader.read(tenant,property,kind,id)
   retornando ReservationRequest|Booking puro. ReadSupportReservation no próprio módulo
   usa dois repos scoped existentes,confere IDs e nega ausente/foraescopo. Booking.get já
   seleciona somente itens da content_revision atual;sem leitura de revisões/comunicações.
3. presentation/dto/support.py de reservations expõe SupportRequestResponse explícito,
   sem communications_url,e SupportBookingResponse com itens atuais por BookingItemResponse.
   SupportTermsResponse inclui hash/moeda/total/conditions/aprovação,exclui source/source_json.
   Usar classes from_domain e DTOs de negócio existentes para tipos conhecidos;sem JSON
   bruto/campos livres/dump de ORM. Contatos/conversas/fontes/catálogo ficam somente IDs.
4. SupportAccess conserva catalog_grant e acrescenta reservation_grant. Compartilhar
   verificação interna privada _category_grant para essas duas categorias:tenant→user,
   usuário/versãoJWT,operador/revision,grant scoped/scope/tempo e pousada atuais. Wrappers
   fixam a categoria no servidor;cliente não escolhe autoridade. Perfil anterior preservado.
5. SupportReservationAccess em tenancy/application/use_cases/support_reservations.py chama
   reservation_grant antes/depois do port,constrói DTO explícito do dono e registra audit
   support_reservation_read com IDs/tipo/epoch,sem conteúdo. Falhas esperadas viram
   SupportDenied. Sessão function conclui commit antesbytes;sem commit na aplicação.
6. Uma rota GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/reservations/{kind}/{item_id}`
   em support_router.py,kind enum e UUID,JWTatual,native/no-store/404opaco/422. Composição
   support.py liga repos de reservations e reader próprio na mesma sessão function.
   Sem criar rotas list/writer/agenda/communications/history/files ou novo job.
7. Provas PG/JWT para os dois registros e estados terminais,duas pousadas/empresas,
   projeção sem source/segredos sentinela,replay/revoke/categorias,conta/epoch/TTL e versão
   após espera real de lock. Expiração durante leitura e constraint deferred real no
   COMMIT devem negar conteúdo/audit parcial. Preservar tabelas de negócio e legados.
8. Verificar lint/formato/tipos,arquitetura/metadata/migrations/focais e fullPG/Chroma,
   Alembicdev0030/check,docs e converge read/append-only atéclean. Publicar cada marco
   emmain/remoto,um agente/comandos sequenciais,sem dados reais/efeitos externos.

Pesquisa R18–R20 emresearch.md,modelo econtrato support-reservations.md antes dos
consumidores. Não usar exporterUS4 ou infraestrutura alheia na aplicação.

### Constitution Check US6 pré/pós-design

6/6PASS,sem exceções. I:reuso de grants/repos/DTOs tipados,helper privado só para duas
categorias concretas,sem framework genérico. II:domínio/port puros,leitor e projeção do
dono,composição na borda. III:FR043–050/SC022–026/BASE154,sem retenção inventada.
IV:tenant/property derivados do grant,JWT/epochs atuais,isolamento de registros/itens.
V:audit+sessionfunction antesbytes,sem novo efeito/commit na aplicação.
VI:PG/JWT/disputas/commit reais,projeções com sentinelas e regressãoUS1–5.

### Touch-points US6 e sequência

tenancy/domain/support.py,infrastructure/persistence/support_models.py,migration0030;
reservations/domain/support.py eports/support.py,application/use_cases/support.py,
presentation/dto/support.py;tenancy/application/use_cases/{support,support_reservations}.py;
composition/support.py,tenancy/presentation/support_router.py. Tests unit/test_support_access.py
e integration/test_support_reservations.py,arquitetura/metadata/migrations e legados.
Ordem:análise/ports→scope/migration→reader/projeções→autoridadeHTTP→aceites→gate→docs→converge.

## Phase 6 design — US7 identidade atual após espera em suporte

Raiz `/workspace/agente_pousada`,pai deSDD. Stack/ports/modelos/migrationhead0030
inalterados;sem nova dependência,agregado,rota,DTO ou tabela.

1. read_profile recebe auth_version como argumento obrigatório keyword-only;router passa
   claims.auth_version já autenticada no servidor. Nenhum campo cliente/novo desafio.
2. Reusar _category_grant com PROPERTY_PROFILE antes/depois da leitura,substituindo checks
   duplicados. Tenant→user locks,refreshSQL/auth_version/operador/revision/grant/tempo/pousada
   iguais às categorias novas. Preservar nome/timezone/perfil default e DTO exatos.
3. Grant não muda ao trocar sessão;JWTatual da mesma identidade ainda pode ler quando
   grant/operador permanecem válidos. Nenhuma ressurreição de grant revogado/epoch antigo.
4. ProvasHTTP/PG em tests/integration/test_support_identity.py:transação segura userrow e
   incrementa versão sem commit;requisição real autentica contra versão anterior e aguarda
   userlock do leitor. Observar pg_blocking_pids antes decommit;após commit,negado404 sem
   conteúdo/audit. Parametrizar perfil/catálogo/reservas;novo login/JWTatual lê200/mesmo grant.
5. Provar expiry durante getperfil real com clockcontrolado;adaptar único caller interno
   em test_support_access.py para argumento explícito. Regressão dos trêsleitores,HTTP/
   arquitetura/tipos e suíteglobalPG/Chroma;Alembicdevhead/check deve permanecer0030.
6. Atualizar docs/contrato/evidências/estado atual,converge atéclean e publicar marcos.
   Sem mudar limites/escopo/campos ou alegar retenção/encerramento/produção completos.

Pesquisa R21–22,contrato support-identity.md,modelo sem alteração equickstart verificado.
Touchpoints:tenancy/application/use_cases/support.py,presentation/support_router.py,
tests/integration/test_support_identity.py ecaller test_support_access.py. Domínio/ports
revisados antes do ajuste,não modificar UserRepository ou autenticação global.
Constitution pré/pós-design6/6PASS:Ireuso específico,IIcamadas/ports preservados,
IIIpropósitoFR051–054/BASE156,IVversão atual após espera,Vlocks/auditantesbytes,
VIHTTP/PGreal e evidência honesta. Um agente/comandos sequenciais/main.

## Phase 7 design — US8 versão individual de conhecimento

Raiz `/workspace/agente_pousada`, pai deSDD. Python3.12/FastAPI/SQLAlchemy/PostgreSQL,
 sem dependência nova. Não há I/O externo, Chroma, arquivo ou job no leitor.

1. SupportScope.PROPERTY_KNOWLEDGE=property_knowledge. Migration0031_support_knowledge
   substitui somente CHECK para quatro categorias, preservando fatos/FKs/triggers.
   Downgrade recusa qualquer grantknowledge, ativo/revogado/expirado, antes deDDL;
   sem esses recibos, restaura0030 e preserva perfil/catálogo/reservas.
2. knowledge/domain/ports/support.py publica KnowledgeSupportReader.read(tenant_id,
   property_id,document_id,version_id)->tuple[Document,DocumentVersion]. Contrato puro,
   sem novo agregado, DTO ou biblioteca no domínio.
3. ReadSupportDocumentVersion(KnowledgeSupportReader) em knowledge/application/use_cases/
   support.py usa DocumentRepository existente. get_document(tenant,doc,lock=True) atualiza
   identidade e estabiliza status contra exclusão até commit. Negar DELETED; ler versão
   scoped via get_version_by_id e conferir tenant/doc/version/property exatos, propriedade
   não nula. Arquivado/versão anterior/draft/failed permitidos; sem listar/expandir ou jobs.
4. SupportDocumentVersionResponse em knowledge/presentation/dto/support.py usa DocumentView
   e DocumentScopeResponse existentes, mapeamento from_domain explícito. Campos:tenant_id,
   document_id/title/source_type/document_status/document_created_at/document_updated_at/
   document_created_by_membership_id;version_id/version/source_text/file_id/scope/content_hash/
   category/language/valid_from/valid_until/processing_status/publication_status/error_code/
   created_at/updated_at/created_by_membership_id/published_at. source_text comreprFalse.
   Excluir metadata/error_detail/parser/chunker/requesthash/key/ponteiropublicadoglobal/
   jobs/profiles/chunks/vetores/storage e bytes; arquivo/recurso/serviço somenteUUID.
5. SupportAccess.knowledge_grant fixa PROPERTY_KNOWLEDGE e reusa _category_grant atual.
   SupportKnowledgeAccess em tenancy/application/use_cases/support_knowledge.py autoriza
   antes/depois do port, converte DocNotFound em SupportDenied, constrói DTO do dono e
   audita support_knowledge_read com IDs de pousada/grant/epoch/documento/versão,sem texto.
   Tenant→user→document; sem commit em aplicação, sessão HTTP compartilhada function.
6. GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/knowledge/documents/{document_id}/versions/{version_id}`
   em support_router.py, UUIDs/JWTatual/resposta nativa/private,no-store/404opaco/422.
   get_support_knowledge_access em composition/support.py liga reader/DocumentRepository/
   audit na mesma sessão. Nenhuma lista/busca/writer/download/producer novo.
7. Provar PG/JWT manual e upload(metadata apenas), doc arquivado/versão anterior,
   duasempresas/pousadas/versões do mesmo doc com escopos distintos/globais/deleted,
   categorias/replay/revoke, expiry/epoch/conta/version após espera observada. Expiry durante
   leitura e falha real constraintdeferredCOMMIT negam conteúdo/audit parcial. Snapshot
   conhecimento/arquivos/filas intacto; nenhuma rota normal como funcionário liberada.
8. Domínio/ports antes de consumidores. Ruff/formato/mypy/arquitetura/metadata/migrations/
   focais e fullPGChroma, Alembicdev0031/check, docs/inventário/contratos/quickstart e
   converge read/append-only atéclean. Um agente/comandos sequenciais, main/remoto por marco.

R23–R26 emresearch.md, data-model econtrato support-knowledge.md, quickstart verificado.
Touchpoints:tenancy/domain/support.py e persistence/support_models.py,migration0031;
knowledge/domain/ports/support.py,application/use_cases/support.py,presentation/dto/support.py;
tenancy/application/use_cases/{support,support_knowledge}.py;composition/support.py e
support_router.py;tests/unit/test_support_access.py,integration/test_support_knowledge.py.
Nenhum novo agregado/lifecycle, app global de busca ou alteração do contrato do exportador.

Constitution pré/pós-design:6/6 PASS. I reuso de grants/repos/DTOs e tupla específica;
II port/dados/projeção do dono e composição na borda;III FR055–062/BASE158 sem retenção;
IV escopo explícito de versão e autoridade atual;V locks/audit/sessionfunction antesbytes;
VI PG/JWT/COMMIT/disputas reais e evidência honesta. Sem escolha essencial pendente.

### Refinamento de implementação T086 — relógio frio

Aceite negativo com comando válido revelou422 por queryargs/kwargs noSystemClock usado
pelo OutboxRepository,antes da autorização de documents. Herança deProtocol sem__init__
explícito expõe assinatura variável até primeira instância e torna montagem dependente da
ordem de inicialização. Dar construtor explícito sem estado/argumento ao adapterSystemClock;
prova em processo frio cria FastAPI/Depends/SystemClock eGETsemquery,confere OpenAPI.
Não sobrescrever dependência no testeUS8,nem alterar tempo/política/contrato público.
CorretivaT086 precede fechamentoT081/gate;raiz e princípios permanecem os mesmos.

## Phase 8 design — US9 canal individual e diagnóstico registrado

Raiz `/workspace/agente_pousada`, pai deSDD. Mesmo Python3.12/FastAPI/SQLAlchemy/PostgreSQL,
sem dependência nova. Este leitor não monta gateway, resolve segredo nem chama fornecedor.

1. SupportScope.PROPERTY_CHANNELS=property_channels;0032_support_channels troca somente
   CHECK para cinco categorias. Downgrade recusa qualquer grantchannels, inclusive
   revogado/expirado, antesDDL; sem esses recibos, preserva as quatro categorias em0031.
2. channels/domain/support.py define ChannelSupportConnection, dataclassfrozen de projeção
   (não agregado):id/provider/environment/version/status/created_at/inbound_verified_at/
   outbound_verified_at/last_checked_at/connected_at/disconnected_at. Sem secret_ref,
   provider_account_id ou external_channel_id. domain/ports/support.py publica
   ChannelSupportReader.read(tenant_id,property_id,channel_id)->tuple[Channel,ChannelSupportConnection|None].
3. ReadSupportChannel(ChannelSupportReader) em channels/application/use_cases/support.py
   recebe ChannelRepository e environment do servidor validado development|test|production.
   get(tenant,channel,lock=True)/populate_existing, confere IDs eproperty explícita;
   current_connection(tenant,channel,environment) seleciona maior versão desse ambiente,
   inclusive desconectada. Confere associação/ambiente e projeta antes da fronteira.
   Nenhuma conexão neste ambiente retornaNone; sem fallback para outro ambiente/histórico.
4. channels/presentation/dto/support.py define SupportChannelResponse com id/tenant_id/
   property_id obrigatório/kindwhatsapp/display_name/address/status/created_at/updated_at/
   connection nullable. SupportChannelConnectionResponse contém apenas os11campos da
   projeção pública. Métodos from_domain explícitos; DTO não expõe webhook/capabilities/
   config/credenciais/identificadores privados. Não reaproveitar channel_response comum,
   que inclui webhook e opções fora da categoria.
5. SupportAccess.channel_grant fixa PROPERTY_CHANNELS e reusa _category_grant. Novo
   SupportChannelAccess em tenancy/application/use_cases/support_channels.py autoriza
   antes/depois do port, ChannelNotFound→SupportDenied, constrói DTO do dono e audita
   support_channel_read com property_id/scope/operator_revision/channel_id econnection_id
   somente quando houver. Sem nome/endereço/estado/conteúdo no audit. Locks tenant→user→
   channel;sem commit na aplicação, sessãofunction até confirmação da auditoria.
6. GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/channels/{channel_id}` em
   support_router.py usa JWT atual/UUID/nativo/private,no-store/404opaco/422. Composição
   get_support_channel_access em composition/support.py liga repo/reader/audit/clock na
   mesma sessão e settings.environment somente;não chama composição do gateway normal.
   Cliente não escolhe ambiente por query. Sem list/history/writer/download/job novo.
7. Provas PG/JWT:canal com/sem conexão/falha/desconectado,última versão testvsproduction,
   duasempresas/pousadas/global,categorias/replay/revoke,conta/epoch/TTL/versão atuais,
   waitsHTTP observados porrevoke/disable/auth_version eestado da conexão. Expiry durante
   leitura eCOMMITdeferred real negam conteúdo/audit parcial;sentinelas fora do port/DTO/
   logs e snapshot de canais/conexões/mensagens/filas intacto. Rotas normais negadas com
   comandos válidos;nenhum gateway real ou fake de autoridade para passar o aceite.
8. Domínio/port antesconsumidores;Ruff/formato/mypy/arquitetura/metadata/migrations/focais/
   fullPGChroma eAlembicdev0032/check,docs/inventário/contrato/quickstart e converge atéclean.
   Um agente/comandos sequenciais/main/remoto por marco;017segue parcial,sem produção.

Pesquisa R27–R29,modelo/contrato support-channels.md/quickstart implementados/verificados.
Touchpoints:tenancy/domain/support.py,persistence/support_models.py,migration0032;
channels/domain/{support,ports/support}.py,application/use_cases/support.py,
presentation/dto/support.py;tenancy/application/use_cases/{support,support_channels}.py;
composition/support.py,tenancy/presentation/support_router.py;tests/unit/test_support_access.py
 e integration/test_support_channels.py. Projeção não é agregado principal/lifecycle novo.
Constitution pré/pós-design:6/6PASS. I reuso específico;II port/projeção do dono;
III FR063–070/BASE160 sem políticas presumidas;IV escopo explícito/autoridade atual;
V locks/auditantesbytes sem efeito externo;VI PostgreSQL/JWT/COMMIT reais/evidência honesta.

## Phase 9 design — US10 conversa e mensagem individuais

Raiz `/workspace/agente_pousada`,pai deSDD. Mesma stack Python3.12/FastAPI/SQLAlchemy/
PostgreSQL e nenhuma dependência nova. Fonte de vínculo:Conversation.channel_id e
Channel.property_id,identidades preservadas por repos e FKs existentes.

1. SupportScope.PROPERTY_CONVERSATIONS=property_conversations e0033_support_conversations
   trocam somente CHECK para seis categorias. Downgrade recusa qualquer recibo conversations
   antesDDL,inclusive revogado/expirado;sem eles restaura0032 preservando cinco anteriores.
2. channels/domain/ports/property_scope.py publica PropertyChannelScope.belongs_to_property
   (tenant_id,property_id,channel_id)->bool. ReadPropertyChannelScope(PropertyChannelScope)
   em channels/application/use_cases/property_scope.py usa apenas repo.get scoped/refresh,
   confere IDs/property explícita e devolveFalse para global/ausente/foraescopo. Sem lock
   adicional:identidades de origem não mudam no repo;evita inverter locks de controle.
   Sem conexão,ambiente,credencial,diagnóstico ou gateway no contrato.
3. conversations/domain/support.py define projeções puras ConversationSupportMedia(index,
   mime_type) eConversationSupportMessage(id,tenant_id,conversation_id,sequence,direction,
   author_type,author_membership_id,content_type,status,created_at,bodyreprFalse,media,
   channel_id,error_code). Não são agregados. domain/ports/support.py publica
   ConversationSupportReader.read_conversation(tenant,property,conversation_id)->Conversation
   e read_message(tenant,property,conversation_id,message_id)->ConversationSupportMessage.
4. ReadSupportConversation(ConversationSupportReader) recebe ConversationReader existente
   e PropertyChannelScope. Obtém conversa scoped/refresh e confere tenant/id;comprova
   binding porport do dono antes de buscar mensagem. Negar global/foraescopo via
   ConversationNotFound. Mensagem precisa tenant/conversation/id exatos echannel_id nulo
   ou igual ao da conversa. Projeta body/metadados/media(index/MIME) antes da fronteira,
   excluindo private_reference/external_message_id/channel_connection_id/inbox_event_id/
   client_message_key. Sem locks/mutex/escrita de controle ou histórico em massa.
5. conversations/presentation/dto/support.py define SupportConversationResponse explícito
   com os13campos do agregado(sem assigned_membership_active não consultado);novo
   SupportMessageResponse com14campos da projeção eSupportMessageMediaResponse(index/MIME).
   body fora de repr,sem referências privadas/fornecedor ou expansão de contato/canal/
   autor/arquivo. from_domain explícitos,sem reutilizar MessageResponse comum comexternalID.
6. SupportAccess.conversation_grant fixa PROPERTY_CONVERSATIONS/_category_grant. Novo
   SupportConversationAccess em tenancy/application/use_cases/support_conversations.py
   expõe read_conversation/read_message,autoriza antes/depois do port e audita
   support_conversation_read com property_id/scope/operator_revision/conversation_id,
   item_kind conversation|message e message_id somente quando houver. Sem texto/contato.
   ConversationNotFound→SupportDenied,sessãofunction/commit antesJSON,sem commit na aplicação.
7. GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/conversations/{conversation_id}`
   e segundoGET acrescentando `/messages/{message_id}` a esse caminho emsupport_router.py:
   JWTpróprio/UUID/nativo/private,no-store/404opaco/422,doisDTOs de negócio. Composição
   get_support_conversation_access liga ConversationReader,ReadPropertyChannelScope com
   ChannelRepository,reader do dono,audit/clock na mesma sessãofunction;sem gateway/settings
   de fornecedor. Não criar lista/history/writer/download/producer novos.
8. ProvasPG/JWT conversa+mensagens recebidas/internas/enviadas/mídia/encerrada/humana,
   2empresas/pousadas/global e mensagem de outra conversa/origem;binding conferido antes
   de texto,projeção sem privados,referências sem expansão. Seiscategorias/replay/revoke/
   TTL/epoch/conta/versão atuais;waitsHTTP reais nosdoisGETs,revoke/disable/auth_version e
   expiry durante leitura. COMMITdeferred em conversa/mensagem nega conteúdo/audit parcial;
   business/controle/notificações/filas intactos e comandos válidos normais negados.
9. Domínio/ports antesconsumidores,bridge antesreader;lint/formato/tipos/arquitetura/
   metadata/migrations/focais/fullPGChroma,Alembicdev0033/check,docs/contrato/inventário e
   converge read/append-only atéclean. Um agente/comandos sequenciais/main/remoto por marco.
   Sem retenção/encerramento/descarte/fornecedor ou017completo presumidos.

R30–R32,modelo econtrato support-conversations.md/quickstart planejados antes de código.
Touchpoints:tenancy/domain/support.py,persistence/support_models.py,migration0033;
channels/domain/ports/property_scope.py eapplication/use_cases/property_scope.py;
conversations/domain/{support,ports/support}.py,application/use_cases/support.py,
presentation/dto/support.py;tenancy/application/use_cases/{support,support_conversations}.py,
composition/support.py,tenancy/presentation/support_router.py;tests/unit/test_support_access.py,
integration/test_support_conversations.py. Sem nova tabela/agregado/lifecycle principal.
Constitution pré/pós-design6/6PASS:Icontratos específicos/reuso;IIport/projeções do dono;
III FR071–079/BASE162;IVorigem autoritativa egrant atual;Vsessionfunction/auditantesbytes,
sem controle/efeitoexterno;VI PG/JWT/COMMIT/disputas reais e evidência honesta.


## Phase 10 design — US11 relatório preparatório de encerramento

Raiz /workspace/agente_pousada,pai deSDD. Python3.12/FastAPI/SQLAlchemy/PostgreSQL atuais,
sem dependência nova. APIwebJSON,nove indicadores no máximo;consulta de existência evita
materializar listas/conteúdo ou crescimento proporcional do relatório. Sem gate de latência
arbitrário. Fonte DATA_POLICY§3;relatório de fatos limitados,não pré-autorização de confirmação.

1. Definir projeções dataclass frozen/kw_only puras em {reservations,conversations,agents}/
   domain/closure.py,sem agregados/factories/lifecycle map. ReservationClosureFacts:
   open_requests,pending_bookings,confirmed_bookings;ConversationClosureFacts:
   pending_messages,uncertain_messages,accepted_messages;AgentClosureFacts:
   running_simulations,active_turns,uncertain_turns. Todos bool obrigatórios/sem conteúdo.
2. Cada módulo publica {Reservation,Conversation,Agent}ClosureReader.read(tenant_id)->
   sua projeção em domain/ports/closure.py. Infraestrutura implementa explicitamente
   SqlAlchemy...ClosureReader no próprio persistence/closure.py,sessão explícita pelo
   construtor. Cada read executa select com três EXISTS scoped portenant;sem ORM rows,
   SQLlivre em tenancy ou dependência circular/DTO em port.
3. Reservas: ReservationRequestModel.status=open;BookingModel.status=pending|confirmed,
   cada um em seu indicador. Cancelled/closed/converted não acionam sinais. Cobrir todas
   properties,sem filtrar data ou inferir completed inexistente;confirmed histórico é fato.
4. Conversas: MessageModel.direction=outbound e status queued|sending para pending,
   uncertain para uncertain,accepted para accepted. Inbound/internal e delivered/read/
   failed/cancelled não acionam esses sinais. Sem leitura de body/media/dispatch/provider.
   Agents: AgentRunModel.status=running,AgentTurnModel.status=prepared|generating ou
   uncertain em indicadores separados. Não filtrar deadline ou reconstruir snapshot.
5. ClosureReadiness em tenancy/application/use_cases/closure_readiness.py recebe repos
   tenant/membership/user,três ports/clock. require_owner adquire tenantlock;users.get
   actor lock=True/refresh e compara auth_version obrigatório doJWT(typeint exato),
   negando TeamDenied em versão inválida. Repetir autoridade antesDTOdepois dos ports.
   Sem locks de outros usuários/negócios/commit/I/Oexterno;ordem tenant→actoruser. Relatório
   é observação temporária,sem consistência prometida para confirmação futura.
6. GET /api/v1/tenants/{tenant_id}/closure-readiness em tenancy/presentation/
   closure_router.py;ClosureReadinessResponse com tenant_id/assessed_at e DTOs de três
   grupos explícitos,from_domain/frozen/extra forbid. JSONResponse nativo/no-store,
   JWT401/TeamDenied404/UUID422. composition/closure.py monta três adapters/clock/repos
   na mesma sessãofunction;main.py registra router. Não há POST,novo scope ou grant.
7. Provas primeiro:PG para nove estados/terminais/duasempresas/váriaspousadas,old confirmed
   e deadline vencido;HTTP/JWTowner e papéis/contas/tenant negados,esperas observadas por
   transferência/auth_version,relatório renovado após resolver pendência,falha de cada
   port sem parcial. Snapshotalltables+auditoria/pedidos imutáveis;sem providers/modelo.
   Legacyclosure receipt/relatório vazio não executa. Query não confere autoridade/filtra.
8. Sem schema/migration/aggregate/dependency novos,head0033/check preservado. Ruff/
   formato/mypy/arquitetura/metadata/focais/fullPGChroma,docs/contrato/inventário/quickstart,
   converge read/append-only atéclean e fechamento sóUS11,com main/remoto por marco.

R33–35 resolvidos antesconsumidores. Touchpoints:três módulos domain/{closure,ports/closure}
.py e infrastructure/persistence/closure.py;tenancy application/use_cases/closure_readiness.py,
presentation/dto/closure.py,closure_router.py;composition/closure.py,main.py;
tests/integration/test_closure_readiness.py. Um agente/etapas e comandos sequenciais.
Constitution pré/pós-design6/6PASS:Iprojeções/EXISTS mínimos;IIports puros/dono de cada
consulta;III FR080–087/BASE164/sem política inventada;IVowneratual/escopo/JWT;Vsomente
leitura/sessionfunction/sem efeitos;VIPGreal/gateregressão e limites honestos.


## Phase 11 design — US12 confirmação,carência e desistência

Raiz /workspace/agente_pousada,pai deSDD. Python3.12/FastAPI/SQLAlchemy/PostgreSQL atuais;
sem dependência nova. Um agregado/uma tabela nova e um timestamp noTenant. Resposta de
metadados bounded;sem processamento/polling externo no comando de encerramento.

1. TenantStatus.CLOSING distingue encerramento de suspended/closed. Tenant recebe
   automation_not_before:datetime|None=None,UTC quando presente;closing exige cutoff.
   Factories/reconstitute/mappers explícitos. begin_closure(now) ACTIVE→CLOSING e
   withdraw_closure(now) CLOSING→ACTIVE atualizam cutoff monotonicamente. Método puro
   allows_operation(created_at) exige ACTIVE/pilot e created_at>cutoff quando houver.
2. Novo TenantClosure frozen/kw_only em tenancy/domain/closures.py,create/reconstitute:
   id,tenant_id,client_request_key,confirmed_by_user_id,confirmed_by_membership_id,
   auth_version int>=0,human_reviewed bool exatamenteTrue,confirmed_at,grace_until,
   withdrawn_at?,withdrawn_by_membership_id?. DatasUTC,grace_until=confirmed_at+30dias,
   par de desistência completo/created<=withdrawn<grace_until. withdraw idempotente;
   status(now)=grace|withdrawn|awaiting_disposal. Adicionar no lifecycle map;erros próprios.
3. 0034_tenant_closures adiciona tenants.automation_not_before timestamptznullable e
   CHECKclosing exige timestamp;cria tenant_closures,PKid/UQtenant,id/UQtenant,key,
   UQparcial tenant onde withdrawn_atNULL,FKtenant/user/tenant-member/revoker RESTRICT,
   CHECKs de versão/revisão humana/datas30dias/par de desistência. Trigger protege facts
   e desistência irreversível. Downgrade recusa qualquer receipt ou cutoff/statusclosing,
   inclusive desistido;sem dados restaura0033. Registrar models/Alembic/reset fixtures.
4. TenantClosureRepository em domain/ports/closures.py: get(tenant,id),by_key(tenant,key),
   active(tenant),add(receipt),save(receipt) somente desistência. Mapper reconstitute,
   SqlAlchemyTenantClosureRepository(session),scoped/refresh e save não insere/altera facts.
5. Novo ReservationClosureGate.has_pending(tenant_id,now)->bool em reservations/domain/
   ports/closure.py,implementado SqlAlchemyReservationClosureGate em persistence/closure.py.
   Recebe PropertyRepository público do dono,além da sessão. EXISTSopenrequests/pending;
   para confirmed transmite IDs distintos deproperty por stream bounded e lê fuso peloport,
   sem importar PropertyModel de outro módulo. Porproperty,EXISTSitemACTIVE/revisãoatual
   semfim,time_period.upper>now ou stay_period.upper>=now.astimezone(ZoneInfo(fuso)).date().
   Confirmed sem item ativo também bloqueia. Consultas scoped tenant/property e cursor
   fechado emfinally;histórico não muda estado. ReaderUS11 não vira gate. R41detalha ponte.
6. TenantWorkReader.has_processing(tenant_id)->bool em shared/domain/ports/closure.py,
   SqlAlchemyTenantWorkReader em shared/infrastructure/closure.py:EXISTSoutboxprocessing,
   inclusive leasevencida,sem payload/lockadicional. Mensagens/run/turns usam três readers
   US11;confirmar exige pending/uncertain/accepted e running/active/uncertain todosFalse.
   Estados/jobs já iniciados exigem conciliação,sem reinterpretar prazo como sucesso.
7. OwnerClosures em tenancy/application/use_cases/closures.py recebe tenant/member/user/
   receipt repos,PasswordReauthentication,ReservationClosureGate,Conversations/Agents
   ClosureReaders,TenantWorkReader,audit/clock. Ordem tenantlock→actoruserlock/refresh→
   credencial viaConfirmPassword,sem lock em conversa/outbox. Authversionint exata,owner
   active/verified,pilot e statusACTIVE|CLOSING. Reautenticar antes de replay e operações.
   confirm:by_key primeiro,sameauthor retornaoriginal sem renovar;novo exige ACTIVE/sem
   activeclosure e gates atuais,depois add+tenant.begin_closure+auditclosure_confirmed.
8. get porid retorna DTOmetadados apósowneratual,sem novo audit. withdraw:receipt existe,
   replaydesistido retornaoriginal;caso novo exige CLOSING/cutoff==confirmed_at e now<fim,
   salva desistência+TenantACTIVE/cutoffnow+auditclosure_withdrawn. Nenhum commit no caso.
   ClosureDenied404;ClosureConflict409 paraestado/key/pendência,sem indicar conteúdo privado.
9. POST /api/v1/tenants/{tenant_id}/closures (201novo/200replay) recebe UUIDkey,password
   SecretStr1..1024reprFalse e human_reviewed StrictBoolTrue obrigatório. GET/{closure_id};
   POST/{closure_id}/withdraw recebe sópassword. DTOs em tenancy/presentation/dto/closures.py,
   routerclosures_router.py,composition/closures.py com repos/adapters/ConfirmPassword na
   mesma sessãofunction;main registra. JSONResponse nativo/no-store/JWT/404opaco/422.
   Senha não persiste/não vai emrepr/erros/logs,auditIDs/prazo apenas. Sem list/worker.
10. ExportAccess recebe TenantClosureRepository/Clock via build_export_access atual.
    ExceçãoCLOSING exige receipt ativo/cutoffigual/now<grace_until,pilot/owner atuais e
    mode NORMAL|COMMERCIAL_SUSPENSION. SECURITY/LEGALholds negam. Confirmação/build/
    download anteriores revalidam mesma regra;copyTTL24h/7dias eauthversion inalterados.
11. Estadosnormais já exigem ACTIVE e negamCLOSING. Acrescentar cutoff em
    ReadAutomationContext.snapshot antes de retornarcontexto,AutomaticHandoff.handoff,
    QueueOutgoingText.enqueue/enqueue_notice ePrepareDispatch antes de iniciar
    novo despacho. Preservar branches providerproof/SENDING→uncertain antes da barreira.
    ReceiveMessage materializa entrada antiga depois da desistência como histórico,mas
    chama received_attachments/automation_triggers sóse allows_operation(event.received_at).
    Não restabelecer tarefa antiga por cancelamento;novo inbound estritamentepóscutoff passa.
12. Provas primeiro:domínio/factories/mapalifecycle;PGmigration/immutability/FKs/downgrade/
    reconstituição;gates multiempresa/pousadas/timezone/intervalos/leasesvencidas. CasoPG/
    HTTP real com senha/JWT/grace/replay/key/roles/holds/zeroefeitos parciais,esperas de
    propriedade/authversion/reservas eCOMMITdeferred real para confirm/withdraw. Pipelines
    ativas negam Closing;afterwithdraw backlog velho não chama modelo/gateway/coleta,
    novo inbound funciona. Snapshot reservas/filas/identidade/arquivos preservados.
13. Ruff/formato/mypy/arquitetura/metadata/migrations/focais/fullPGChroma,Alembicdev0034
    head/check e montagem fria dos entrypoints disponíveis. Sem fornecedor real/deploy.
    Sincronizar README/docs oficiais/DATA_POLICY/contratos/modelo/inventário/quickstart.
14. Converge read/append-only atéclean,publicar por marco/main/remoto e fechar sóUS12.
    Awaiting_disposal não executa descarte;sem retençãojurídica inventada ou018/G1 liberados.

R36–40 pesquisados sem delegação. Constitution pré/pós-design6/6PASS:Idomínio específico/
sem abstrações genéricas;IIports próprios/DTOsexceção permitida;III BASE166/FR088–104;
IVowneratual/isolaçao/cutoff;Vtenantlock/audit/commit antesbytes/semI/Oexterno;VIPGreal e
resultados honestos. Migração aditiva preserva recibos/fencing. Nenhum gate pendente
interno à execução reversível;descarte específico permanece fora do recorte.


## Phase 12 design — US13 consulta preparatória dos prazos de IA

Technical context:mesmo monólito Python3.12/FastAPI/Pydantic/SQLAlchemy/PostgreSQL,raiz
/workspace/agente_pousada pai deSDD. Nenhuma dependência/migração nova,head0034 preservado.
Backend somente;sem fornecedor/Chroma/modelo/worker no GET. Observação bounded de6EXISTS,
sem materializar snapshots ou listar execuções. R42–44 resolvem sem esclarecimento pendente.

1. agents/domain/retention.py define AI_TEXT_RETENTION_DAYS=30 e AI_TEXT_RETENTION timedelta,
   ExecutionRetentionFacts(input_due:bool,result_due:bool,unresolved_due:bool) e
   AgentRetentionFacts(simulations:ExecutionRetentionFacts,attendance:ExecutionRetentionFacts),
   frozen/kw_only com campos obrigatórios. São projeções,sem factories/mapa de agregados.
   AgentRetentionReader.read(tenant_id:UUID,assessed_at:datetime)->AgentRetentionFacts em
   agents/domain/ports/retention.py,puro sem DTO/ORM/HTTP. Domínio/port antes consumidor.
2. SqlAlchemyAgentRetentionReader(AgentRetentionReader) em agents/infrastructure/persistence/
   retention.py recebe AsyncSession. cutoff=assessed_at-30diasUTC. Uma consulta6EXISTS scoped
   tenant:Run.started_at<=cutoff,Run.finished_at<=cutoff,Run.started_at<=cutoff/statusrunning;
   Turn.created_at<=cutoff,Turn.finished_at<=cutoff,Turn.created_at<=cutoff/status em
   prepared|generating|uncertain. finished_atNULL não cruza prazo;uncertain permanece
   pendente mesmo com finished_at,sem usar deadline/lease. Sem ler input_snapshot,answer,
   context/policy/decision/request snapshots ou sources;sem locks adicionais.
3. AgentRetentionReadiness em tenancy/application/use_cases/ai_retention.py recebe tenant/
   member/user repos,AgentRetentionReader,Clock. _owner usa require_owner(Tenantlock) e
   users.get(lock=True)/refresh,active/verified/auth_versionint exato. read reautoriza antes/
   depois do port;assessed_at do Clockservidor,uma avaliação porconsulta. Closing/suspended/
   pilotdisabled/outrosroles negam TeamDenied,sem senha ou nova exceção. Nenhum audit/write.
4. tenancy/presentation/dto/ai_retention.py expõe RetentionGroupResponse com3bool e
   AiRetentionReadinessResponse(tenant_id,assessed_at,retention_days:Literal[30],simulations,
   attendance). Construtores explícitos a partir das projeções,sem envelope genérico.
   Nenhum input/body/selectordeprazo/pousada/instante ou ID de execução.
5. composition/ai_retention.py monta get_ai_retention_readiness(sessionfunction,Clock) por
   repos de tenancy/identity e reader de agents. tenancy/presentation/ai_retention_router.py
   registra GET /api/v1/tenants/{tenant_id}/ai-retention-readiness emmain.py,JWT/claimsatual,
   JSONResponse nativo/private-no-store/401/404opaco/422UUID. Sem gateway/modelo/worker/list.
6. ProvasPG em tests/integration/test_ai_retention_readiness.py reutilizam fixtures de
   AgentRun/Turn e múltiplas empresas/pousadas. Primeiro domínio/port/reader;fronteiras
  30dias±1µs,started/finished separados,todosestados eNULL,empresa vazia/foreign e origem
   própria. Result_due descreve o marco terminal,sem alegar texto existente em toda linha.
7. AceitesJWT/HTTP:owner positivo,sixboolmetadata/OpenAPI/no body;manager/attendant/finance/
   support/disabled/unverified/staleversion/missingTenant/Closing negam. Snapshotalltables
   e ausência de modelos/gateways/novasfilas/audit. Falha de port impede parcial,4mudanças
   pósleitura negam;3esperasHTTPpg_blocking_pids(transfer/version/pilot) com autoridadeatual.
8. Verificar Ruff/formato/mypy/arquitetura/metadata/focais/fullPGChroma,131deps eAlembicdev
  0034current/check semnovasoperações,entrypointfrioAPI/OpenAPI. Registrar limites:PG/Chroma
   reais na suíte,providers/modelos sintéticos;GET não chama esses componentes. Sincronizar
   fontes oficiais/modelo/inventário/contratos/quickstart/BASE169 de implementação futura.
9. Converge read/append-only atéclean epublicação por marco emmain/remoto. Fechar somente
  US13;consulta não executa política de30dias nem certifica compliance/expurgo. Próximo
  descarte precisa de contratos próprios de recibos mínimos/holds/inflight;fiscal/reserva/
  backup/fornecedores e018/G1 não são liberados. Preservar todas as obrigaçõesUS1–12.

ConstitutionCheck pré/pós-designUS13:6/6PASS. I:uma leitura/6EXISTS/projeçõessemaggregate;
II:portpuro do dono/consumidor seminfra cruzada/composição explícita;III:BASE147/168 e
FR105–113/SC058–063 sem retenção nova;IV:owner/tenant atual antes/depois;V:transaçãofunction
antesJSON/semwrites;VI:PGreal/esperas observadas/falhas/snapshots/gate global comlimites.
Nenhuma exceção constitucional,esclarecimento essencial ou execução paralela.


## Phase 13 design — US14 retenção operacional de simulações

Raizbackend:/workspace/agente_pousada,pai deSDD. Mesma stack Python3.12/PostgreSQL17/
SQLAlchemy/Alembic/FastAPI/Pydantic,sem dependência nova. R45–49 resolvidos. Operação SQL
local;nenhum I/O de modelo/provedor/arquivo. Processo próprio como inventory_worker,
com lotes<=100 e recuperação por predicado durável,sem outbox para efeito já inteiramenteSQL.

1. AgentRun em agents/domain/runs.py mantém IDs/tenant/property/agent/version/key/atores,
   status original/started/deadline/finished. input:SimulationInput|None,request_hash:str|None,
   result:ModelResult|None e novos input_removed_at/result_removed_at UTC opcionais(defaultNone
   nas factoriesreconstitute). Entrada/hash ausentes sse marcador;resultado terminal ausente
   sócom marcador. Marcadores exigem terminal,>=fato+AI_TEXT_RETENTION e result implica input
   removido. remove_expired_content(now) é replace puro/irreversível/idempotente,nega running.
   input_expired(now)/result_expired(now) puros. Métodoscreate/reconstitute explícitos preservados.
   Guards tipados mínimos em generate/mapper/freshfixtures mantêm baseline compilável antes
   de consumidores/persistência suportarem conteúdo removido;sem migração parcial do produto.
2. SimulationRetentionHold em agents/domain/simulation_retention.py,frozen/kw_only/create/
   reconstitute: id/tenant_id/run_id/reason_code/responsible_user_id/created_by/created_at/
   review_at/released_at?/released_by?. IDsUUID,reason ASCII1..80,labelsASCII1..120 sememail/
   texto livre,UTC/review>created/release>=created/par completo. release(actor,now) idempotente
   irreversível;is_active ignora review_at comoexpiry. Incluir lifecyclemap. Múltiplos ativos
   permitidos;revisão segura cria nova proteção antes de liberar anterior.
3. agents/domain/ports/simulation_retention.py publica SimulationRetentionRepository com
   candidates(now,limit)->tuple[SimulationRetentionCandidate(tenant_id,run_id)],counts(now)
   ->SimulationRetentionCounts(due,held,running,review_due),has_active_hold(tenant,run),
   save_removal(run:AgentRun),get_hold(tenant,id),add_hold,save_hold,list_holds(tenant,run,
   limit<=100). Tipos puros/projeções específicas,sem DTO/ORM/HTTP. Domínio/ports antesadapter.
4. 0035_simulation_retention altera agent_runs.input_snapshot/request_hash nullable,
   adiciona input_removed_at/result_removed_at timestamptz eCHECKs de pares/datas/terminal/
   fontes/model/status. JSONB(none_as_null=True) garanteSQLNULL. Preserva CHECKs originais
   quando marcadoresNULL;result removido exige answer/code/tokens/identityNULL e source_ids[].
   Cria agent_simulation_retention_holds,PKid/UQtenant,id/FKs tenant-run e responsibleUser/
   CHECKs text/datas/par,índiceparcialactive(tenant,run),sem limitação de1hold. Índices due
   parciais emstarted/finished para conteúdo presente/terminal. Triggers protegem identidade,
   estado terminal,imutabilidade de conteúdo salvo e marcadores monotônicos;remoção sobhold
   negada. SourceRowINSERT/UPDATE nega parent.result_removed;Rootmarcaresultado sósem sources.
   Holdfactsimutáveis/liberaçãoirreversível. Downgrade recusa QUALQUERhold ou marcador antes
   DDL;sem evidência restaura0034. Registrar models/Alembic/fixtures/reset/migration baseline.
5. Models próprios em agents/infrastructure/persistence/simulation_retention_models.py e
   alterações AgentRunModel/models.py/mappers.py:reconstitute preserva None/marcadores.
   SqlAlchemyAgentRepository.save_run atualiza sótransição running→terminal,factsimutáveis,
   sempre refresh+lock/scoped e nega qualquer flag/content restoration;remoção sópelo port
   próprio. save_sources bloqueia parent removido antes de inserir;FK/trigger complementam.
   Nenhum novo aggregate base/classe genérica. Conteúdo cru nunca é copiado para recibo.
6. SqlAlchemySimulationRetentionRepository em agents/infrastructure/persistence/simulation_
   retention.py implementa port. candidates lê sóIDs/tenant de terminais com etapa vencida
   presente,exclui activehold,ordemUUID/limit1..100,sem lock para não inverterTenant→Run.
   counts metadados,sendo review_due ativo mesmoatrasado. save_removal confere against
   old.remove_expired_content(now=novo marcador máximo),nãoinsere,deleteRunSources scoped
   antes de limparresultado/rootflush;holdget/list scoped/refresh e save sórelease.
7. RetainSimulations em agents/application/use_cases/simulation_retention.py recebe Tenant
   repo,AgentRepository,RetentionRepository,Audit,Clock. remove(tenant,run) faz Tenantlock
   (qualquerestado)→Runlock→gatesstatus/hold/Clock,puro remove;save_removal+auditIDs/stages/time
   semcommit. Retorna SimulationRemovalResult status removed|held|running|not_due|missing,
   bools de etapas novas,sem conteúdo. Ausência não vira sucesso. Serializa hold/finalização.
8. HoldSimulationRetention no mesmo arquivo recebe também UserRepository:Tenant→Run→Userlock
   de responsável,active/verified no registro;UUIDhold/reason/labels/reviewUTC vindos de DTO
   strict em agents/presentation/dto/simulation_retention.py. Replay samefacts retornaoriginal,
   divergentIDconflita. release scoped/idempotente sobTenant→Run;auditsmetadata na mesmatx.
   list bounded metadadosCLI. Usuário desativado/reviewvencido não libera hold existente.
9. composition/simulation_retention.py monta casos/repositórios e run_simulation_retention_
   cycle(sessions,clock,limit<=100):descobre IDs numa txcurta,processa cadaRun emnova begin,
   conta remoção somente APÓScommit,catch/logcode+IDs semexceptionbody/continueoutros. Retorna
   counts removidos/etapas/skips/failed,uma falha não afirma sucesso. Duas instâncias podem
   disputar mesmoID;segundo vê marcadores/hold atuais e não duplicaaudit.
10. agents/presentation/simulation_retention_cli.py e src/pousada/simulation_retention.py:
    run [--once|--status] [--limit1..100],loop automáticocomstop/signals/poll1s;--status sócounts.
    hold --tenant-id --run-id --hold-id --reason --responsible-user-id --review-at --actor;
    release-hold --tenant-id --hold-id --actor;holds --tenant-id --run-id [--limit]. SemHTTP/
    usuário tenant ganhando poder,sem bootstrap/deploy. Parser/erro não imprimeargv oupayload,
    saídasIDs/datas/contagens somente. --once falhas retorna nãozero,dbrecursosfinallyclose.
11. composition/agents.py:get/list usam READ COMMITTED (remover SET REPEATABLE READ nessas
    duas leituras),com Tenantlock no caso para snapshot atual apósespera. Finish mantém seu
    próprio protocolo/isolamento sem restaurar estado;uma falha de serialização não vira
    sucesso. AgentSimulations.prepare nega oldkey se input_expired(now) anteshash/geração;generate
    temguardinputNone semI/O. finish tardio terminal devolve metadata atual semwrites/usage,
    nunca reaplica prepared.input/result. get/list adquirem Tenantlock para serializarcleanup;
    _response não lê sources/knowledge quando result_expired/removido. RunResponse/Summary
    acrescentam input_removed_at/result_removed_at opcionais;effective_status terminal:
    content_removed se resultmarker,content_expired se resultado vence,senãoestado original.
    recorded_status preservado,answer/sources/model/usage privados ausentes no vencimento;
    nenhum fakeZero/handoff fictício para evento original. Running continua uncertain no prazo.
12. Exportação agents mantém exclusões de agent_runs/agent_turns/source_snapshots e acrescenta
    agent_simulation_retention_holds àlista explícita;não capturar impedimentos em massa.
    US13 mantém semântica de idade/estado,sem afirmar existência física ou nova elegibilidade.
    Usojá contabilizado conserva eventos/quantidades;configuração de agente/knowledge/vetores/
    arquivos/canais/conversas/reservas/piloto/identidadeglobal não são apagados ou alterados.
13. Provas primeiro em tests/unit/test_simulation_retention.py e tests/integration/test_simulation_
    retention.py:factories/par/UTC/30dias±1µs,Rootparcial/total/SQLNULL/deleteSources/roundtrip/
    FK/CHECK/imutáveis/downgrade,holds multiple/overdue/responsável/replay/release,scope/estado
    tenant,latewrites/sources/finish/modelspy/freshkey,disclosure dueheld/fila/readlockwait.
    WorkerrealPG restart/2workers/holdwaitpg_blocking_pids eCOMMITdeferred real semparciais/
    counts,audit/logs semPRIVATE. CLI/subprocesso/erros,exportregressão e snapshotsnegócio.
14. Ruff/formato/mypy/arquitetura/metadata/migrations/focais/fullPGChroma,dev0035head/check,
    entrypointsfrios/131deps,docs oficiais/BASE171 futura,converge read/append-only atéclean,
    main/publicação por marco/remoteSHA. Fechar sóUS14;sem execução real/deploy/provider ou
    certificado de limpezaforense/WAL/backups. Próximo017 mantémdemaiscategorias/provas próprias.

ConstitutionCheck pré/pós-designUS14:6/6PASS. I:2etapas noaggregate existente/umhold específico/
worker porpredicadoSQL;II:ports puros/composição/infraprópria/factories;III:BASE147/170/
FR114–132 sem prazo fiscal;IV:tenant-run/responsávelatual/holds;V:umtxporRun/commitantescounts/
audit atômico/semI/Oexterno;VI:PGreal/fronteiras/disputas/commitdeferred/evidênciahonesta.
Nenhuma exceção,esclarecimento pendente ou execução paralela.


## Phase 14 design — US15 retenção de atendimentos automáticos

Raizbackend:/workspace/agente_pousada,pai deSDD. Mesma stack/131deps,sem SDK ou fornecedor
novo. ProcessoSQL próprio,sem I/O de modelo/canal/arquivo e sem outbox para efeitoSQLlocal.
R51–56 resolvidas,6gatesPASS. Execução sequencial/um agente/publicação normalmain por marco.

1. Introduzir valor puro TurnReceiptScope em agents/domain/turn_retention.py:tenant,
   property?,conversation,channel,connection,contact,trigger_message,trigger_sequence,
   control_version,trigger_received_at?. UUIDs/contadores/UTC e factory from_context
   apenas extrai metadados. Nenhum question/history/flags de texto ou contexto fictício.
   AgentTurn mantém scope canônico;context:AutomationContext|None,policy:PilotConfiguration|None,
   request_snapshot opcional e input_removed_at/result_removed_atUTC opcionais.
   create deriva scope do contexto;reconstitute aceita scope explícito para removido,
   podendo derivar apenas quando contexto original existe para compatibilidade legada.
   Domínio valida igualdade scope/context quando ambos presentes;dados de entrada ausentes
   sse inputmarker,resultadoausente sse resultmarker quando originalmente reply,sem apagar
   prepared/generating/uncertain. Markers≥created/finished+30dias e monotônicos;resultado
   implica entrada removida. Binding/effects/status/reason/datas/generationmarker preservados.
2. TurnRetentionHold próprio comcreate/reconstitute/release/active,tenant/turn/responsible,
   reasonASCII1..80,actorASCII1..120,created/review/release UTC,review>created,releasepareada
   irreversível. Review vencida não expira;responsável ativo/verificado somente na criação.
   Projeções Candidate/Counts/RemovalResult/EffectsProof puras;ports próprios antesadapter.
3. Migration0036 aditiva:receipt_scopeJSONB tipado≤3000,backfill por allowlist de metadados
   existentes de context_snapshot,sem inventar IDs/datas;context/policy nullable JSONB
   none_as_null,márkers,CHECKs pares/tempo/estado/scope/efeitos,índicesdue eholdtable própria.
   Atualizar protect_agent_turn_receipt preservando facts imutáveis e exceção exata para
   minimização;SQLguardroot-fontes/holds impede resto/source tardio/markerreverse.
   Downgrade recusa qualquerhold/marcador antesDDL;sem dados devolve0035/guard anterior.
   Registrar Alembic/fixtures/reset/lifecycle;nenhuma coluna ou conteúdo deMessage/Request
   removido. Factory/mapperconservamNone,sem montar AutomationContext em branco.
   DDL e suporte mínimo de leitura/escrita de receipt_scope/markers no mapper devem
   ser publicados juntos:NOTNULL sem escrita na mesma etapa quebraria inserts legados.
   No schema0035,o mapper recusa recibo minimizado;0036 substitui essa guarda pelo shape
   suportado,sem preencher contexto/política fictícios. Guards/roundtrip completosT166.
4. SqlAlchemyPilotTurnRepository get/by_trigger/list refrescam;saveordinário aceita só
   transições existentes e não remove/restaura markers/conteúdo;save_sourcesnega parent
   removido,além deSQLtrigger. Adapter próprio SqlAlchemyTurnRetentionRepository seleciona
   IDs bounded1..100 semlock (não inverte ordem),contagens/holds scoped e save_removal só
   com etapa exata do domínio/EffectsProof no mesmo escopo. DeleteTurnSources antesRoot,
   audit na sessão do chamador;semcommit,sem copiar snapshots para outro JSONB.
5. Conversations publica leitura específica de fatos técnicos de efeitos:escopo servidor
   tenant/turn/conversation/trigger/output/handoff. Adapter do dono lê metadados/estado
   deMessage/Dispatch/Outbox e comprova SourceAUTOMATIC/HANDOFF/source_id/trigger/conv.
   Terminal seguro de mensagem:delivered/read/failed/cancelled,sem contradição/uncertain
   ou dispatch/outbox emvoo. queued/sending/sent/accepted/uncertain/retry e prova faltante
   bloqueiam. Handoff pendente de ação humana não é envio emvoo;validar vínculo atual e
   ausência de operação técnica dependente das cópias. Sem payload/body ou lookup emprovider.
   Locks seguem ordem atual tenant/conversation→message/dispatch;mesma sessão do chamador.
6. Reservations publica leitura específica do vínculo reservation_agent_request_links
   e Request correspondente:tenant/property/turn/conversation/request/version concordam;
   efeito criado/confirmado pode ser seguro mesmo com Request aberto. Vínculo ausente,
   divergente ou operação técnica pendente bloqueia. Nenhuma retenção comercial é criada;
   requests/links/terms/comunicações/allocations/bookings permanecem originais. Composição
   monta bridge TurnRetentionEffects(Protocol emagents/domain/ports/turn_retention.py)
   usando casos/ports públicos dos donos,sem models/adapters alheios no consumidor.
7. RetainTurns obtém locationmetadatasemlock,adquire ConversationControlLock.try(advisory)
   →tenant→conversation/turn (protocolo atual do piloto) antes de recheck
   status/holds/clock/efeitos públicos e remoção+audit. Advisorybusy causa skip/retomada,
   nunca espera segurando Tenantlock,nem sucesso/countremoved. Location é revalidada
   depois doslocks. Caso HoldTurnRetention usa mesma
   ordem e responsávelUserlock por último;CLI confiável comoUS14,sem rota de override.
   Qualquer incerteza/falta de prova retorna effects_pending sem apagar. Descoberta é
   otimista;estado/prova devem ser relidos sob locks. Revalidar após qualquer espera;
   usarREADCOMMITTED,sem snapshot antigo de prova antes lock. Remoção não altera outbox
   de negócio nem estado dos efeitos. Prova vale para a decisão local,sem alegar quitação.
8. composition/turn_retention.py monta casos e run_turn_retention_cycle:descobreIDs em
   txcurta,um novo begin porTurn,countsomenteapósCOMMIT,failedsanitizado/continue/stop,
   skipheld/pending/running/notdue/busy. Statusglobal relata due_candidates/held/running/
   review_due;effects_pending conta sóitens atestados no ciclo bounded,não total global.
   Descoberta aceita after_id opcional (UUID global doTurn);o ciclo devolve contagens
   e posição de continuação separadas. O loop avança pelo último item tentado em lote
   cheio e volta ao início ao esgotar a passagem,sem repetir sempre os100pendentes.
   Cursor sóem memória:reinício começa nova passagem,sem tabela/migration ou promessa
   de uma varredura inteira por--once. Cada ciclo mantém atélimit candidatos no total.
   Sessões de descoberta/item/status fixamREADCOMMITTED antes da primeira consulta.
   Processo `python -m pousada.turn_retention run`
   [--once|--status][--limit1..100],loop1s/SIGINT-SIGTERM/recursosfinally. hold/release-hold/
   holds comDTOstrict/parsersanitizado;countsmetadados/IDs/datas,semcontexto/exceptions.
9. PilotQueries get/list ecoordenador adotam Tenantlock eREADCOMMITTED comoUS14,
   DTOsTurnSummary/Response usam scope/marcadores/recorded_status. Resultado vencido
   retorna metadata sem get_sources/sourceeligibility ou get_message(body);status de
   efeito sópor projeção metadata do dono,ouNone quando não atestado. Resultado ainda
   vigente após inputclear usa scope/decisão/fontes correntes,sem policy/contexto apagado.
   Idade para divulgação segue finished_at inclusive emuncertain;estado registrado e
   proibição de minimizar estados não resolvidos continuam intactos.
10. PilotTurns.prepare retorna terminal mínimo antes snapshot/activepolicy;generate nega
    contexto/política ausentes/expirados antes runtime;finish relê atual sob locks e não
    reaplica PreparedTurnantigo. PilotDispatchValidator e PilotReservationAccess negam
    markers/content ausente antes writers/I/O;receipt/proof existente não é reenfileirado.
    Callbacks podem atualizar efeitos originais segundo seus contratos,sem reconstruir
    AgentTurn. Não criar policydefault/contexto vazio para satisfazer tipos. Ajustar todos
    consumidores por guard explícito/scope,inclusive closure e mappers,sem ampliar autoridade.
    Trabalho não terminal com captura vencida falha antes de reconstrução/I/O,com código
    fixo e estado não resolvido preservado;geração capturada não repete modelo.
11. Exportações mantêm agent_turns/sources/snapshots excluídos e acrescentam holdtable nova;
    US13 continuaEXISTS por idade/estado,sem indicador físico fictício. UsageEventeoriginals
    deMessage/Contact/Handoff/Request/Links/Booking/Knowledge/Files/PilotPolicy/User intactos.
12. Provas primeiro:unitvalores/factories/par/UTC/30dias±1µs e 6estados;PG0036/backfill/
    JSONSQLNULL/scoped/guards/downgrade;originais/usage eholds/review/replay;efeitos delivered/
    read/failed/cancelled/queued/sending/sent/accepted/uncertain/missing/mismatch e Request
    aberto comprovado. APIreal partial/total/expiredheld;oldoutbox/lostACK/PreparedTurn/
    sourceINSERT/dispatch/modelspy/latecallback não repetem efeito. DisputasPG observadas
    hold-vs-removal/finish/read/effecttransition,2workers,COMMITdeferred nas3operações e
    counts póscommit/restart;logssemPRIVATE eCLIfria/subprocessos. Fakes sótransportes/falhas.
13. Ruff/formato/mypy/arquitetura/metadata/migrations/focais/fullPGChroma,dev0036head/check,
    131deps/API-CLIfria,docs oficiais/BASE174,converge read/append-only atéclean.
    Fechar sóUS15 e selecionar próxima categoria017;sem fiscal/backup/fornecedor/018G1.

ConstitutionCheck pré/pós-designUS15:6/6PASS. I:escopo específico/reuso do padrãoSQL,
sem frameworkgenérico. II:scope/holds/ports puros,composição/contratos por dono.
III:BASE147/172/FR133–150,sem mudar originais/prazos legais. IV:tenant/conversation/turn,
provas servidor/holds atuais. V:uma txporitem,locksconsistentes/audit/countapósCOMMIT,
semI/Oexterno. VI:PG/Chroma/HTTP/CLI reais,limites explícitos. Sem exceções oupendência
operacional. Prazos de conservação fiscal permanecem fora do descarte.


## US16 — preparação dos prazos de conhecimento retirado

Raiz de implementação:`/workspace/agente_pousada`,um nível acima desteSDD. Python3.12/
FastAPI/Pydantic2/SQLAlchemyasync/PostgreSQL17 existentes;nenhuma dependência,migration
ou agregado novo. Gate2889 é baselineUS1–15. Alterações existentes continuam históricas.

1. Knowledge define KnowledgeRetentionFacts frozen com seisbools e port público puro
   KnowledgeRetentionReader.read(tenant_id,assessed_at),em domain/retention_readiness.py
   e domain/ports/retention_readiness.py. Sem defaults que escondam falha ou conteúdo.
2. Adapter persistence/retention_readiness.py faz uma consulta SQL de projeções/EXISTS,
   sem carregar entidades/textos. Escopo:documents.status archived|deleted da empresa.
   Prova temporal:exatamente um DocumentVectorCleanupJob do documento inteiro(targetNULL),
   tenant/document/revision atuais e created_at entre criação do documento e updated_at,
   não futura. Created_at é imutável em retries;min só é usado secount=1. Ausência ou
   ambiguidade→unknowntrue/duefalse. Cutoff servidor menos30dias inclusivos.
3. pending_vector_cleanup:prova retirada desconhecida,VectorRecord persistido emversão
   do documento,ouqualquer cleanupjob não succeeded/ACK atual não processed/coerência
   evento ausente oudivergente. failed_vector_cleanup:jobfailed/ACKfailed-uncertain/
   binding ausente-divergente. Validar eventtenant/type/aggregatekind/id sópor colunas,
   sempayload. Origem registrada:qualquerversão com source_text/file_id ouchunkexistente;
   EXISTS não carrega valores. Documento ativo/versão superseded deativo são excluídos.
4. tenancy/application/use_cases/knowledge_retention.py reutiliza require_owner eUser
   lock-refresh/auth_version exatoint(0válido),antes/depois do port,Clock do servidor.
   IdentityACTIVE/verified,memberownerACTIVE,TenantACTIVE/pilotenabled. TeamDenied para
   qualquer negação deescopo;readerfalha não gera relatório parcial. Semaudit/commit.
5. DTO knowledge_retention.py entrega tenant_id/assessed_at/retention_days=30 e seisbools:
   retired_documents,retirement_due,retirement_time_unknown,pending_vector_cleanup,
   failed_vector_cleanup,source_material_recorded. RouterGETknowledge-retention-readiness,
   JSONResponse nativo/private-no-store,DependsJWTatual/mesmasessãofunction. Composição
   específica fixaREADCOMMITTED antesJWT via dependencydecorator de rota,para não herdar
   snapshot anterior a espera deTenant. Factory monta ports,main registra router.
6. Implementar domínio/adapter/caso/DTO/composição/HTTP juntos emum bloco;lint/tipos rápidos
   antespublicar,registrando validaçãoPG/HTTPpendente. Cobertura complementar no fechamento:
   fronteira±1µs,prova ausente/ambígua,mudança updated_at,dois tenants/status/vazio,
   ACKpending/failed/succeeded/vetoresresiduais,origemsemSELECTtexto,auth/tempo não confiável,
   espera realPG e reautorização. Reusar fixtures/publicretirement,sem fake deSQL.
7. Gate proporcional consolidado:unit/arquitetura ePG/HTTP/readiness/retirada/exportknowledge/
   metadata existentes;não repetir2889 por tarefa ou documento. Preservar0036/131deps.
   Atualizar docs/checkpoint,converge read/append-only e fechar sóUS16;selecionar próximo017.

ConstitutionCheck pré/pós-design6/6PASS:Iespecífico/reuso;IIportspuros/infraown/composição;
IIIpolíticaBASE147/175 eFR151–158;IVtenant/owner/JWTatual;Vreadonly/RC/txdo chamador;
VIverificaçãoPGproporcional/evidência honesta. Semexceção/clarificação essencial.


## US17 — executor conservador de conhecimento manual retirado

Raiz de implementação:`/workspace/agente_pousada`,fora deSDD. Python3.12/FastAPI/SQLAlchemy
async/PostgreSQL17 existentes;sem dependência nova. Dois agentes no total:principal
coordena desenho crítico/migrations/testes/Git;auxiliar emport/adapter independente deagents.
Esforço proporcional,contexto mínimo e nenhum teste ouGit executado pelo auxiliar.

1. Introduzir knowledge/domain/retention.py com KnowledgeRetentionReceipt e
   KnowledgeRetentionHold:create/reconstitute explícitos/validadores puros/lifecyclemap.
   Receipt.id é o ID original deDocument;tenant/source_type/document_created_at/recorded_at
   imutáveis. Enquanto protegido,retired_at/revision/cleanup_job_id/removed_at ausentes.
   mark_removed preenche prova e data uma única vez,manual/30dias/UTC;guarda versões como
   valores PurgedVersionKey(id,version,client_request_key,created_at),sem hash/texto.
   HoldFKparaReceipt,reason/responsible/review/actor/release comoUS14/15;review nãoexpiry.
2. Domain/ports/retention.py define descoberta/locationmetadata/snapshot/prova/remoção/
   recibos/holds semcommit. Snapshot não carrega title/source_text/metadata/chunktext.
   Limitar a100versões por documento neste executor;excesso é bloqueio técnico explícito.
   Batches1..100documentos e rotaçãoafter_id em memória,padrãoUS15.
3. Novo contrato público deagents em domain/knowledge_retention.py +
   domain/ports/knowledge_retention.py:KnowledgeRetentionSafety.read(tenant_id,document_id)
   retorna escopo ehas_captured_sources/has_unresolved_captures. Adapterpersistence próprio
   usaEXISTS emRunSource/TurnSource por documento eAgentRun.running/AgentTurnprepared-
   generating-uncertain por tenant. Fontes ausentes não cobrem captura emmemória;bloqueio
   conservador dequalquer captura não resolvida do tenant. Nenhum trecho/provedor/hold
   alheio é lido ou removido. Consumidorusa somenteport;composição montaadapter.
4. Migration0037_knowledge_retention +models/mappers criam3tabelas:
   knowledge_retention_receipts,knowledge_retention_version_keys,knowledge_retention_holds.
   Receipt não temFKparaDocument apagável;trigger de criação confere root vivo/tenant/
   source_type/datas. Hold eVersionKey têmFKcomposta paraReceipt,UserRESTRICT parahold.
   Chaves/recibos/holds preservam fatos;markerremoved só após root/versões sumirem e30dias
   da retirada;versões-chaves inseridas antes de apagar fontes na mesma transação.
   Guards negam reinserção deDocument/Version IDs e reuse tenant/client_request_key após
   remoção;chaves e remoção são irreversíveis. Downgrade recusa qualquer prova/hold antesDDL.
   Não muda a invariantedeuma fonte porDocumentVersion nemnullable nos aggregates antigos.
4a. RefinamentoR61:reserva deUUID global comadvisoryTRY(namespace1737),antes de consulta
    detombstone;contençãofalha40001 sem esperaadvisory comTenantlock. INSERT deRoot/Version
    exigeRC oufalha40001 para não aceitar snapshotRR antigo crossTenant. Identidade de
    Document também é imutável emUPDATE;transiçãoReceiptremoved e downgrade exigemRC.
    RegistroAPI já
    usaRC;exportaçãoRRreadonly não muda. Constraintdeferred emkeyINSERT exige removed
    noCOMMIT;keys→delete→marker continuam na mesmaTx.
5. Adapterretention lê root eversões porcolunas,lockTenant→Document→Receipt/holds. Prova
   temporalR58:um job inteirotargetNULL da revisão atual/datas coerentes,30dias inclusivos.
   Sómanual e versõessemfile. Recusa qualquer referência deIndexVectorCleanupJob,
   DocumentVersionReindexRequest e cursores deVectorIndexReindexOperation que apontem
   paradoc/jobs. Não apaga operações compartilhadas nem modificaFKparaCASCADE.
6. Prova técnica exige SOURCEjobsREADY,publication/cleanupjobsSUCCEEDED e todos escritores encerrados. VectorRecord local
   exige a prova complementar R62 antes de ser considerado manifesto removível. Todos os eventos históricos dos agregados
   indexing_job/publication_job/vector_cleanup_job devem serPROCESSED eattempt_count=1,
   sem claims ativos. Conferir existência/envelope dos IDsstart/current/verify esperados,
   tipos e campos canônicos por projeçãoJSONallowlist;ausência/falha/uncertain/cancelled/
   retries>1 bloqueiam. Checar históricos completos,não sóponteiros atuais. Jobgeneraçãos
   posteriores são conservadoramente bloqueadas. Esta prova é local,não certifica
   retries internos/cópias residuais de fornecedor;nenhumdescarte externo é declarado.
7. RetainKnowledge usaClock eTenantlock antes deknowledge/agentsproof,READCOMMITTED.
   HoldKnowledgeRetention usa a mesmaordem eUserlock porúltimo;responsávelACTIVE/verified
   sóna criação,não no replay/release. Receiptmetadata pode ser criado ao fazerhold de
   documento vivo,inclusiveupload;somente remoção manual suportada. Múltiplosholds/
   revisão atrasada/replay/liberação irreversível. SemHTTPoverride oupermissão nova.
8. Repo remove somente dados exclusivos depois de revalidar snapshot/provas/holds:
   versionkeys→cleanupjobs→publicationjobs→vectorrecords→indexingjobs/chunks→versions→document→
   markerReceipt/audit. Vetores externos exigem limpeza comprovada;manifestosSQL seguemR62.
   agentssources/compartilhados
   nunca são apagados. Outbox/audit/usage/configuração/indexes/profiles preservados.
   Uma transação por documento,semI/Oexterno/commit no caso. Falha deFK/escrita/COMMIT
   reverte tudo. Recibo existente torna replay idempotente sem nova auditoria.
9. Documents._replay consulta tombstone de tenant/client_request_key antes de retornar
   ausência do pedido;oldkey retorna conflito terminal sem criarRoot/fila/uso/arquivo.
   DocRepo guards +SQLguards impedem restauração direta tardia. Fakes existentes recebem
   o novo método puro deconsulta. Handlers antigos diante deRoot/job ausente cancelam ou
   falham antesI/O;provar replay real. GET/support/export não reconstruem conteúdo.
9a. Leitores antigos precisam participar da barreira:DocumentQueries recebeTenantRepository
    explícito e adquireTenantlock antes do contexto/conteúdo;providersHTTP dequeries usam
    READCOMMITTED antesJWT. Suporte já travaTenant;exportação mantémsnapshotRR próprio.
    Novoport público de tenancy TenantRetentionFence.fence(tenant_id)->bool eadapter do
    dono fazem UPDATE de status=status sobTenantlock,sem alterar valores de negócio,na
    mesma txda remoção. É uma barreira MVCC deliberada:RR iniciado antes e esperando
    FORUPDATE precisa falhar40001 depois doCOMMIT;RC vê estado atual. Não usar relógio/
    cutoff deautomação como contador,nem mudar isolamento do exportador. Se snapshot já
    capturou conteúdo antes de remover,exportcópia é categoria própria/TTL7dias,fora da
    alegação deSQLremovido. Provar esperaPG real e falha/retry antes de construir ZIP.
10. ReaderUS16 inclui recibos removidos em retired_documents/retirement_due semorigem
    oupendência inventadas;restante continuaR58/EXISTS. Manifestexport exclui3tabelas
    administrativas. Não muda limpeza das cópias deexport7dias ouoriginais físicos.
11. Composição/CLI própria knowledge_retention:run/--once/--status/--limit1..100/rotação/
    stop;hold/release-hold/holds/receipt metadata-only. DTOstrict antesDB e errosfixos,
    txREADCOMMITTED poritem/contagenspósCOMMIT/failedexitnãozero. O processo exige início
    e supervisão do operador;nenhum deploy oupurga de banco real é implícito.
12. Testescríticos antespush de código destrutivo:PGtombstones/restore/clientkey/
    crossTenant/FKs/30dias/holds/COMMIT ecaptruns. Cobertura complementar consolidada no
    fechamento:snapshotalltablesoriginais,2processos/esperasobservadas,looprestart/CLIfria,
    replayreal/controlando IO eUS16/export/pipeline. Não repetirfull2889 por tarefa.
13. Docs/contrato/schema/BASE178,evidências/limites eSpecKitconverge atéclean;fechar sóUS17.
    Arquivos físicos,campanhas/reindexcomplexo e cópias externas continuam próximos recortes.

ConstitutionCheck pré/pós6/6PASS:Iescopo manual/reuso de padrões;IIports/domínio puros/
composição explícita;IIIBASE147/177/FR159–174;IVtenant/holds/contratosdosdonos;Vtx/locks/
recibos/antirrestauro;VItestes críticosPG antespush e gateproporcional/evidência honesta.
Semexceção jurídica/fornecedor. Arquivos excluídos por falta de prova de exclusividade/
lease de exportação;isso é limite técnico explícito,não nova política de prazo.


### Refinamento R62 — compatibilidade com o pipeline real

T200corrige a premissa dezeroVectorRecord. Em _writers_settled,manter todos guards R58/
histórico/primeira tentativa e permitirR somente após validação metadata-only de manifesto
SOURCE completo/canônico/indexado,hash comparado por booleanSQL,datas atéretirada e cobertura
integral pelo wholecleanup atual(cursorfinal esum(ceil(total_por_versão_índice/32)),incluindoACKfinalvazio).
ExcluirR na ordemFK antesdeI/C/V;checar referênciasIndexCleanup.last_vector_record_id.
Ausência deR permanece caminho suportado;qualquer incerteza continuaeffects_pending.
Não carregarhash/texto nem inventar novo estado/DDL. Estender testes críticosT193 e
aceitepipelineT195;rodar somente o gate crítico afetado antesmain e gateconsolidadoT196.

Na prova R62,SOURCE.attempt_count deve ser1+ceil(chunks/32),pois o produtor incrementa
na extração e emcada batchdeembedding. Todos OutboxEvents continuam emtentativa1.
Não confundir contagem deetapas do agregado comretentativas dos eventos.


## US18 — preparação somenteleitura de conversas

Raiz deimplementação:/workspace/agente_pousada,foraSDD. Python3.12/FastAPI/Pydantic/
SQLAlchemyasync/PostgreSQL17 existentes,semDDL/dependência/provedor novo. Spec8FR175–182,
8AC/5SC095–099;políticaBASE147/179. Dois agentes:principalconversations/tenancy/API/SDD/
checks/Git;auxiliarAlto emreservations/ports/adapter/teste próprio,semDB/testes/Git.

1. Criar conversations/domain/retention_readiness.py com ConversationRetentionFacts:
   conversations_recorded,activity_due,activity_time_unknown,source_material_recorded
   (quatrobools imutáveis). Portpuro domain/ports/retention_readiness.py define
   ConversationRetentionReader.read(tenant_id,assessed_at). Sem entidade persistida/factory.
2. Adapter conversations/infrastructure/persistence/retention_readiness.py projeta somente
   quatroEXISTS/booleans emumaSQL. Mensagens(inbound/outbound/internal) usam created_at;
   controle usa ConversationEvent.occurred_at. Agruparporconversa e usar maior instante.
   Não usar C.updated_at/last_message_at/closed_at como relógio. Message.created_at pode
   preceder C.created_at porfilaInbox;isso é legítimo,sem limite inferior artificial.
3. Prova deestado corrente exige Event da control_version atual,semversão posterior,
   new_mode coerente comC.mode e typeclosed coerente comC.status. Ausência/null/divergência
   ou qualquer marcodeatividade/C.created_at posterior aoassessed_at→unknown porconversa.
   Unknown não produzactivity_due dessa conversa. Idadeinclusiva:last_activity<=now−180dias.
   Bools agregados sãoindependentes;conversa knownold eoutraunknown podem acender ambos.
   Origemregistrada usaEXISTSMessage (incluinota/raiz de anexo),sem body/media/IDs/bytes.
4. Reusar ConversationClosureReader existente para pending_messages(queued/sending),
   uncertain_messages eaccepted_messages. Esses3sinais não comprovam ausência deefeitos.
   Nada é apagado ou conciliado. Estadosdehandoff/arquivo/IA não se tornamautorização de
   descarte por estarem ausentes do relatório;seus retentores terão contratos próprios.
5. Novo reservations/domain/conversation_retention.py eport domain/ports/conversation_retention.py:
   ConversationReservationRetentionFacts(reservation_context_recorded,reservation_completion_unknown),
   ConversationReservationRetentionReader.read(tenant_id). Adapterpróprio persistence/
   conversation_retention.py usaEXISTS de Request.conversation_id,Booking.conversation_id
   eAgentRequestLink.conversation_id;associação porRequest cobre caminhosindiretos.
   ScopeTenant/FKs preservados;semjoin emmodel deoutro módulo,nome/contato/proposalJSON/
   preço/período. Qualquer contexto éunknownquantoaconclusão na baseatual,que não possui
   marcadoroperacional completed. Não usarClosureGate(términoprevisto)nemcancelled.
   Contexto eatividade agregados não são correlacionados para certificarum candidato.
6. Tenancy/application/use_cases/conversation_retention.py:ConversationRetentionReadiness
   recebe TenantRepository/MembershipRepository/UserRepository,ConversationRetentionReader,
   ConversationClosureReader,ConversationReservationRetentionReader eClock. Reusar padrão
   US16:_ownerantes/depois,require_ownerTenantlock→Userlock eauth_versionexatointatual,
   ACTIVE/verified/TenantACTIVEpilot. Clock do servidor apósprimeirocheck. Semcommit/audit.
7. DTO tenancy/presentation/dto/conversation_retention.py strict/frozen/extra forbid:
   tenant_id,assessed_at,retention_daysLiteral180 e9bools. GET /api/v1/tenants/{tenant_id}/
   conversation-retention-readiness,JSONResponse nativo/private-no-store eTeamDenied→404.
   composition/conversation_retention.py montaadapters emmesma sessãofunction eforçaRC
   antesJWT via dependencia de rota. main.py apenasinclui router;semoutro fluxo/CLI/DDL.
8. Verificação em bloco:lint/tipos durante desenvolvimento;SQLmetadata/isolamento/fatos
   canônicos/caches/unknown antes publicarreaders;APIowner/auth_version/esperareal/falha
   semparcialantespush daAPI. Complementares180±1µs/notainterna/recebimentoantescriação/
   reservas direta/indireta/cancelled/períodopassado/projeçõessemconteúdo e snapshots semwrites
   concentrados no fechamento. Reusar fixtures dosdonos e gateUS17semrepetirfullrepo.
9. Documentar BASE180/contrato/prazo observado versuscompleto,gateproporcional e limites;
   converge read/append-only e fechar sóUS18 antes selecionar próximo017.

ConstitutionCheck pré/pós6/6PASS:IreusoClosureReader/portsespecíficos;IIdomínio puro/DTO
exceção/composiçãoexplícita;IIIpolítica jáaprovada/fatosunknown;IVowneratual/escopoTenant;
Vreadonly/RC/transaçãochamador;VIprovasSQL/HTTP/esperaPGproporcionais. Semexceção/clarificação.


## US19 — retenção executável limitada da auditoria de suporte

Raiz:/workspace/agente_pousada,foraSDD. StackPython3.12/SQLAlchemyasync/PostgreSQL17/
Alembic existente,CLIlocal,sessão explícita,sem dependência/provedor/HTTP novo.
Escala operacional:lotes1..100eventos,consulta limitada e uma transação por evento.
PrincipalSDD/domínio/casos/composição/CLI/testes/Git;auxiliarExtraalto somente schema/
adapter/mappers em arquivos atribuídos após contratos. SemDB/testes/Git doauxiliar.

1. tenancy/domain/support_audit_retention.py:SupportAuditReceipt(id,tenant_id,occurred_at,
   recorded_at,removed_at optional),SupportAuditHold(padrão reason_code/responsável/
   created_by/review/release dosretentores). Factoriescreate/reconstitute explícitas,
   UTC/UUID e remoção irreversível,deadline porreplace(year+1,dayclamped),não365dias.
   ProjeçõesCandidate/Snapshot puras,sem payload/autor/grantid ou hash no recibo.
   Portdomain/ports/support_audit_retention.py: candidates/lock_identity/receipt/
   snapshot/save_receipt/holds/save_hold/remove/counts;nenhumcommit ouI/Oexterno.
   Localização individual já écontrato de snapshot(tenant_id,event_id,now)/receipt;
   nãohálookup crossTenant ou método locate separado a implementar.
2. ClassificadorSQL R65 retorna boolean,sem carregar details para aplicação:exactamente
   entity_type=support_grant e8ações support_granted/support_revoked/support_profile_read/
   support_catalog_read/support_reservation_read/support_knowledge_read/support_channel_read/
   support_conversation_read. JOIN textual G.id::text=entity_id eTenant,detailsJSONobjeto
   com chaves exatas,property_id/scope/operator_revision correspondentes e IDs extrasUUID
   canônicos/item_kind válidos;scope da leitura compatível. Grant/revoke com Membership
   atual do autor original,leituras actor=operator e membershipNULL. Fonte ocorreu>=created,
   leitura antesexpires e atérevoked_at,revogação>=revoked_at,grant>=created e<expires.
   Clock é consultado novamente pelos produtores;igualdade de timestamps não é exigida. Exige
   expires_at<=assessment ourevoked_at<=assessment;tempo futuro/incoerente bloqueia.
   Não verificar existência atual do recurso lido,não ler conteúdo/negócio outro módulo.
3. Migration0038_support_audit_retention/modelos adiciona audit_identity_keys(id,retired),
   support_audit_retention_receipts e support_audit_retention_holds. RegistroglobalUUID
   apenas técnico,semtenant/autor/conteúdo,backfill atômico antes trigger. AuditINSERT
   faz UPSERTkey id=id RETURNINGretired e recusa retired;uniqueindex sincronizaRC e RR
   nativo40001,sem exigirRC de produtores antigos. AuditUPDATE imutável. Keysretired
   irreversíveis;recibo só de fonte support_grant permitida/mesmoTenant/time,semFKpara
   fonte apagável;FKparaKey e Tenant. HoldsFKcompostaReceipt eUserRESTRICT,releaseonly.
   Receipt/holds imutáveis excetoremove/release,semDELETE. Deferredcheck exige receipt
   removed+keyretired+fonte ausente noCOMMIT eviceversa;marker valida prazo12meses UTC e
   ausência dehold ativo. Downgrade recusa qualquer recibo/hold/keyretired antesDDL;
   keysfalse podem ser descartadas comdowngrade,sem apagar audit. Registrar metadataem
   migrations/env.py/testfixtures;limpeza destrutiva sóDBtest dedicada,truncandoledger.
4. Ordem de locks comum:Tenant→IdentityKey→Audit→Receipt/holds→User;RC obrigatório para
   executor/admin,não para produtores antigos. Descoberta semlocks e cursorUUIDrotativo.
   Adapter tenancy/infrastructure/persistence/support_audit_retention.py usa ownmodels+
   sharedAuditModel,projeçãoSQL,refreshlocks. Snapshotocorredepois daKeylock;readers de
   auditoria suporte nãoexistem emprodução/export. Históricoreservas lê categoriasoutras.
   Não precisa alterar export/retentionfence ou ler conteúdo dosupport grant.
5. Casos tenancy/application/use_cases/support_audit_retention.py:RetainSupportAudit.remove
   travaTenant/key,detectareplay,carrega snapshotbooleana/holds;not_due/unknown/held não
   modifica. Receipt mínimo→marker/keyretired→DELETEAudit emmesmaTx,deferredguard. Sem
   auditextra de remoção poispróprioReceipté evidência mínima,não recopia categoriaexpirada.
   HoldSupportAuditRetention validaresponsávelACTIVE/verificado nacriação,não replay/
   release;atorlocalASCII/reasoncode/UTC/reviewfutura. Audit mínimo só hold/release na
   categoria support_audit_retention,foradoallowlist,sem razão/usuáriopessoal copiados.
6. composition/support_audit_retention.py montarepos/clock/users/audit e ciclo:discover→
   umaTxRC poritem→counts apósCOMMIT;falha sanitizada,continuação,cursorrotativo,stop.
   tenancy/presentation/support_audit_retention_cli.py e pousada/support_audit_retention.py
   expõemrun--once|--status/limit,hold/release-hold/holds/receipt,metadados/JSON,parser
   semerrosbrutos efinallyclose;SIGTERM/SIGINT encerram entre itens. SemAPI/permissão nova.
7. Gate crítico antespublishschema/código de exclusão:calendário±1µs/bissexto,classificação
   8ações/malformed/2tenants,recibo/holds irreversíveis/COMMITrollback,2execuções/holdvsdelete,
   crosscategoryRRrestoration,produtornormalRRcomaudit e retrygrant/revokes preservados.
   Principal executa testesSQL/CLI reais,lint/tipos/metadata,APIfria;gateproporcional
   reutilizaUS18 e demais evidências inalteradas,semfullrepo repetido.
8. Alinhar schemas/DESIGN/README/roadmap/DATA_POLICY/BASE182/SDD/quickstart;converge
   read/append-only,fechar sóUS19 e selecionar próximo017 semfiscal/fornecedor/018G1.

ConstitutionCheckpré/pós6/6PASS:Iportsespecíficos/ledgerUUIDjustificadoporRR;
IIdomínio puro/adapterproprietário/composição;IIIpolítica12mesesaprovada;IVTenant/holds;
VTxporfato/reciboatomic/semexterno;VIprovascríticasSQLreais proporcionais. Semexceção.


## US20 — audit administrativo de impedimentos liberados

Raiz:/workspace/agente_pousada,foraSDD. Stack/cicloCLIUS19 existentes,semnova tabela,
port,dependência,HTTP ouI/Oexterno. Lotes1..100,TxRCporitem,mesmasguardasdeferred/UUIDs.
PrincipalcoordenaSDD/testes/integração/Git;auxiliarExtraalto somente migration0039 eadapter
SQLemarquivospróprios. Principal escreve testes emarquivoindependente e serializaDB/Git.

1. Migration0039_support_hold_audit_retention preserva funções originais0038 como helpers
   específicos deGrant por cópia controlada de pg_get_functiondef,sem renomearOID da
   funçãopública. CREATEORREPLACE dasfunçõespúblicas existentes mantém suas identidades
   para triggers/planoscacheados. Canonical wrapper OR prova administrativa;readiness
   wrapper OR parentliberado. R67a exige escopo support_grant no ramo de prontidão
   legado:UUIDs deGrant/Hold podem coincidir entre tabelas,sememprestar estado doGrant
   aoAuditadministrativo. Nenhum DML/DELETE duranteupgrade. ScopeSQLnovo explícito
   support_audit_is_target(a) reúne8ações antigas support_grant +2ações administrativas.
2. R67:administrativas entity_type=support_audit_retention eactionexata
   support_audit_hold_created/support_audit_hold_released. JOIN h.id::text=entity_id,
   mesmoTenant,atoresUser/MembershipNULL,detailsJSONobjeto apenasoperatorstring,
   operator igualcreated_by/released_by. Created:occurred>=h.created_at e<=released_at
   seexiste;release:parreleasedpresente eoccurred>=released_at;todooccurred<=assessment.
   h.event_id!=a.id nega autorreferência. Não examinarfonteoriginal nemresponsávelatual,
   não recursar emoutroAudit e não carregarJSON na aplicação.
3. Canonicalcreated independe deparentrelease. Prontidão exigeparent.released_atNOTNULL
   e<=assessment. Prazo édo próprioAuditoccurred_at+12mesesUTCclamped/inclusivos;
   liberação tardia não reinicia. Campo tipado legado Snapshot.grant_ended permanece
   compatível e passa representar fonte operacional encerrada (GrantouparentHold);
   documentar significado semmudarport/casos/CLI. Recibopré-release conserva canonicalidade
   no recorded_at original. Holdpróprio usa protocololocal existente,semexpirarporreview.
4. Atualizar só tenancy/infrastructure/persistence/support_audit_retention.py:_due usa
   scopeSQLexplícito emvezda listaPythonantiga;demais métodos/mappers/shape/locks/casos/
   ciclo/CLI semmudança. Comentário decompatibilidade emdomain Snapshot,pelo principal.
   Statusdue/held/unknown continuaagregado/overlap econtagensdeêxito sóapósCOMMIT.
5. Downgrade0039adquire ACCESS EXCLUSIVE NOWAIT emtabelasAudit/keys/receipt/holds/tenants
   antespreflight;recusa qualquerreceipt/hold/retiredkey,poisrecibo não guarda categoria
   dafonteapagada. Semhistória,restaura corpos públicos originais porCREATEORREPLACE,
   removehelpersde0039/scope,semDML. Fluxo0038downgrade/backfilltestado comhead dinâmico;
   nenhuma inferência da categoria ausente. Preflight semdarDDL antesrefusadeevidência.
6. Provas em tests/integration/test_support_hold_audit_retention.py:produtores reais
   HoldAdmin comClockavançando/created-release,±1µs/bissexto,release tardio,parentativo/
   reviewvencido/usuáriodisabled,fontejáremovida,holdpróprio+receiptantesparentrelease,
   malformas/coerência/2tenants/selfref,PGwaitrelease/holdvsremove eCOMMITfail/count/restart.
   ReusarUS19barreirasRC/RR/CLI e incluirold8producers emregressão depois daDDL;nenhuma
   exclusãoprodução/dev. Tests antigos queassumiamhead0038 usamAlembicget_current_head.
7. Gateproporcional SQLnovo+regressõesUS19/Ruff/mypy/deps/dev0039check/APIfria/status;
   guardar evidências semfullrepo repetido. Docs BASE184/modelo/inventário/quickstart/
   contrato/README/DESIGN/schemas/roadmap/DATA_POLICY econverge antesfechar somenteUS20.

Constitutionpré/pós6/6PASS:Ireusosemnovaentidade;IIports/casosinalterados;III12mesesjá
aprovados;IVtenant/proteções;VmesmaTxporAudit/SQLproof;VItestescríticos reais/assistência2.
Semexceção ou esclarecimento essencial. RecortesUS1–19 históricos permanecem satisfeitos.


## US21 — auditoria da limpeza confirmada de cópias exportadas

Raiz de implementação: /workspace/agente_pousada, fora de SDD. Stack PostgreSQL17/
SQLAlchemy/Python existente, sem tabela/port novo. Reusar executor, CLI e as provas de
retenção já implementadas. Principal mantém SDD/testes/DB/Git; auxiliarExtraalto altera
somente migration0040 e descrição da CLI em arquivo próprio, após análise publicada.

1. Migration0040_export_cleanup_audit_retention.py, revision0040_export_cleanup_audit_ret
   (até32 caracteres), copia corpos públicos0039 para helpers de legado por definição
   controlada. CREATEORREPLACE preserva OIDs de canonicalidade, prontidão e scope; helper
   genérico local aceita assinaturas de1 ou2argumentos, com CASTTEXT em format. Não copiar
   dados. Wrappers adicionam exatamente2pares e preservam os10anteriores.
2. R68: entidade tenant_export_artifact, ações export_purge_started/export_purged,
   Artifact.id::text=entity_id e Tenant, Job.id=Artifact.job_id e mesmoTenant; JSONobjeto
   com única chave job_id string canônica doJob, atoresUser/MembershipNULL. Não ler
   conteúdo,storage_key,checksum ou token. Audit.occurred_at<=assessment. Prazo de limpeza
   existente é COALESCE(expires_at,created_at+7diasUTC), não um purging_at inexistente.
   Started:Artifact PURGING/PURGED,occurred>=prazo e<=purged_at quando presente.
   Purged:Artifact PURGED com purged_at,occurred>=purged_at e purged_at>=prazo.
   Toda confirmação presente deve respeitar purged_at>=prazo. Clock do audit é uma
   consulta posterior à transição; nunca exigir igualdade artificial de instantes.
3. Canonicalstarted aceitaPURGING para proteger/registrarReceipt antesda confirmação;
   prontidão fica separada:Artifact PURGED e purged_at<=assessment. Não exigir Job
   EXPIRED,Artifactatual doJob ou outboxPROCESSED:tentativas antigas/watchdogs são válidos.
   Ramo legado de prontidão deve excluir entity_type=tenant_export_artifact antesdeOR
   novo, para não emprestar conclusão entreGrant/Hold/Artifact com UUIDcoincidente.
   Helpers antigos permanecem intactos. Snapshot.grant_ended conserva port e passa
   representar fonte operacional encerrada (Grant,HoldouArtifact), com comentário claro.
4. Reusar _due por support_audit_is_target existente: scopeSQLagora12pares exatos.
   Nenhuma mudança de contagens/formato/protocolos/casos/CLIargs/locks. Ajustar somente
   descrição do parserCLI para explicitar suporte e limpeza de exportações; manter
   entrada legada pousada.support_audit_retention. Não iniciar processo oupurgeemdev.
   Recibo/holdpróprio usa mesmaTxRC e guardsdeferred;nenhuma cópia audit de remoção.
5. Downgrade0040 adquire ACCESS EXCLUSIVE NOWAIT antespreflight e recusa qualquer
   Receipt/Hold/keyretired, pois recibo não guarda categoria. Semhistória,restaura corpos
   públicos/OIDs0039 e removehelpers0040,semDML;não apagaroutbox/Artifact/Job ou .sealed.
   Upgrade sófunçõesSQL,semfilas/arquivo/chamadaexterna. Metadata de tabelas inalterada.
6. Provas em tests/integration/test_export_cleanup_audit_retention.py: produtores reais
   ExportCleanup/handler com PG e armazenamento ZIP local,READY eRESERVED;Clockavançando,
   aniversário/bissexto/±1µs,incertezaPURGING(falhaI/O,pósdelete/rollback,claimperdido),
   recuperação/recibopré-PURGED/holdoverdue,Jobtentativaposterior/watchdog,malformas e
   colisõesUUID,esperasfinish×retain/hold×retain,COMMITfailure/antirrestauroRC-RR,replay
   semI/O e snapshots operacionais intactos. Não afirmar fornecedor/backupreal.
   SuítesUS19/20 e testes de limpeza/exportação existentes cobrem regressões pertinentes.
7. Gate proporcional antesmain para exclusão: SQLnovo+regressõesaudit/exportcleanup,
   Ruff/formato/mypy/deps/dev0040check/APIfria/CLIstatus;reusar evidências inalteradas,
   semfullrepo repetido. Docs BASE186/README/DESIGN/schemas/roadmap/DATA_POLICY/SDD/
   contratos/inventário/quickstart,converge e fechar sóUS21;demais017 permanecem pendentes.

Constitution pré/pós6/6PASS: I reuso sem entidade nova;IIports/casos preservados;
III12meses/7dias já aprovados;IVTenant/holds;VTxporAudit/recibo/semI/Ono retentor;
VIprovasPG/filesystemlocal proporcionais eassistência2. Semexceção/esclarecimento essencial.


## US22 — proteção efetiva do I/O original da exportação

Raiz: /workspace/agente_pousada, fora de SDD. Python3.12/asyncio/fcntl/filesystem local
existentes; sem migration, tabela, dependência, lease ou nova API. Principal escreve
helper compartilhado/get_bounded/contratos/testes/checks/Git; auxiliarExtraalto trabalha
somente export_archive.py após interfaces e análise publicadas. Dois agentes no total.

1. Criar shared/infrastructure/io_completion.py com complete_io(Future[T])->T e
   run_io(Callable[[],T])->T. run_io usa raw loop.run_in_executor Future e copia contextvars;
   complete_io protege por shield e drena até conclusão efetiva mesmo sob cancelamentos
   repetidos, recolhe resultado/erro e repropaga CancelledError quando solicitado.
   Future.done com exceção CancelledError também termina o laço; sem uncancel ou timeout
   que declare I/O concluído. Helper pequeno justificado por bytes/receipt/FD/None em dois
   adapters concretos, sem framework/container ou domínio dependente deasyncio.
2. LocalFileStorage.get_bounded usa run_io(partial(_get,key,maximum)). Outras operações de
   FileStorage permanecem com seu contrato atual, sem alegar proteção de todosleitores.
   Documentar em knowledge/domain/ports/export_data.py e shared/domain/ports/exports.py:
   retorno/erro/cancelamento de leitura original encerra seu I/O real. LocalExportOriginalReader
   já propaga o contrato sem assinatura nova. Publicar helper/reader com provas antes consumer.
3. R69: export_archive.py usa async guard comum a build/read/seal;_locked sync existente
   adquire flock LOCK_EX|LOCK_NB. Contenção fecha os FDs da tentativa e aguarda sleep curto
   assíncrono, sem worker bloqueado emflock. Um ExitStack externo é dono dos contextos:
   offload executa stack.enter_context(_locked(key)); callback é registrado antes de
   entregar FD. Se cancelamento chega antes do retorno, drenar Future antes de stack.close
   evita FD/lock órfão. Todas operações do guard são sequenciais;sem close concorrente.
4. Após adquirir guard, build verifica .sealed/archive.zip ANTES de original.read;
   validações de metadados semI/O podem preceder guard. Cada leitura original é childTask
   protegida por complete_io. No shutdown, childTask diretamente cancelada ainda drena
   Future real de get_bounded. Cancelamento impede próximooriginal e recibodesucesso.
   ZIPworker/readworker/sealworker recebem directoryFD já protegido, sem lock aninhado;
   run_io espera término efetivo antes do ExitStack sair. Refatorar helpers privados para
   _build_locked/_read_locked/_seal_and_delete_locked, mantendo formato/limites/paths.
5. Timeout do Worker continua cooperativo: solicita cancelamento, mas só emerge após fim
   real do I/O. Não modificar Worker/handlers nem manter SQL aberto durante arquivos.
   Se cleanup cancelado depois de operar mas antes de finish,estado continuaPURGING e
   watchdog recupera. Fence é por storage_key/Artifact, não quiescência de outrosleitores.
   ZIPpode terminar antes da limpeza após cancelamento;depoisde.sealed nunca reaparece.
6. Provas: tests/unit/test_io_completion.py para rawFuture/repeatedcancel/erro/contexto e
   get_bounded real; tests/unit/test_export_original_fence.py para seal-before/exists-zero
   reads,build-before cleanup,pendingOriginal/ZIP/read cancel,admissioncancel eFDs,erro,
   executor1worker+waiters,subprocessos lock/shutdown real. Atualizar somente teste privado
   antigo test_export_archive.py de cancelamento:agora build/cleanup aguardam resume antes
   deconcluir,semZIP apósseal. Integração PG/handler em test_export_original_fence.py de
   integration provaPURGING durante I/O ePURGED só após término/selagem,rollback/replay.
   Principal executa testes eDB serialmente, sem fakes como prova de filesystem real.
7. Gate proporcional antesmain:provas críticas deI/O/processos/contenção,regressões
   archive/FileStorage/exportWorker/cleanup/download pertinentes,Ruff/mypy/deps/APIfria/
   0040check inalterado. Docs BASE188/README/DESIGN/roadmap/DATA_POLICY/SDD/contratos,
   converge e fechamento US22;continuar próximo recorte elegível sem encerrar por marco.

Constitution pré/pós6/6PASS:Ihelper mínimo de duasimplementações,stdlibExitStack;
IIports puros/contratos sem assinatura nova;IIIescopo necessário à política existente;
IVmesmachave/isolamento/symlinks;VSQL separado deI/O e confirmação conservadora;
VIthreads/processos/PG reais/proporcional. Semexceção ou decisão essencial pendente.


US22 implementada conforme sete frentes acima;gate proporcional106testes/checks e
limites registrados em verification.md. Contrato marcado implementado;convergência e
continuidade seguem T238–239. Nenhum novo escopo funcional foi incluído neste registro.


## US23 — leases ativas de originais por Artifact

Raiz /workspace/agente_pousada,foraSDD. Python3.12/SQLAlchemy2/PostgreSQL17 existentes;
revision0041_export_file_leases,sem biblioteca/rota/CLI/prazo novo. Leases são linhas
internas de coordenação,não agregado de negócio ou recibo/histórico pessoal exportável;
sem entidade/framework extra. Mesma sessão explícita e ports puros.

1. Acrescentar shared/domain/ports/exports.py::ExportOriginalUses com
   admit(scope:ExportScope,originals:tuple[ExportOriginal,...],now:datetime)->None e
   release(tenant_id:UUID,artifact_id:UUID)->None. Contrato exige transação RC nova,
   chamador tenancy revalida autoridade e mantém locks;adapter knowledge possui Files.
   ExportRepository expõe lock_job/lock_artifact,sem mudar leituras de captura RR.
2. AuxiliarExtraalto somente migrations/versions/0041_export_file_leases.py e
   knowledge/infrastructure/persistence/export_use_models.py. Tabela export_file_leases:
   tenant_id/job_id/artifact_id/attempt/file_id/created_at NOTNULL,PK(artifact_id,file_id),
   FKscope(tenant_id,job_id,artifact_id,attempt)→Artifact(tenant_id,job_id,id,attempt)
   RESTRICT eFK(tenant_id,file_id)→files(tenant_id,id)RESTRICT,CHECKattempt≥1,
   índice(tenant_id,file_id). Todaslinhas são ativas;sem TTL/released_at/JSON/descritordata.
   Guard INSERT exige RC,lock Tenant→Job→Artifact→File e estado atual BUILDING/RESERVED/
   ponteiro/tentativa/tenant/readyFile/created_at≥Artifactcreated;autoridade/claim completos
   ficam no caso tenancy. UPDATE delease recusa inclusive no-op. DELETE só após próprio
   ArtifactPURGED. Guard de FileUPDATE compara tenant/id/status/deleted_at/storage_key/
   size/checksum/name/mime e exigeRC quando alterar;comlease ativa recusa. Não adquire
   Tenant em Filetrigger:row já está travada,evitando ordem invertida. FK protege DELETE.
   Reusar protect_tenant_export_receipt para monotonicidade/fatos. Novo guard recusa
   DELETE de ArtifactPURGED para preservar âncora contra restauração;FK cobre ativo.
   TRUNCATElease ativa ou Artifact comâncoraPURGED/lease recusa,inclusive CASCADE;
   sem promessa contra DROP/DISABLE TRIGGER de administrador privilegiado. Downgrade
   trava lease/File/Artifact ACCESS EXCLUSIVE NOWAIT e recusa leases/âncorasPURGED antesDDL.
3. Principal registra model em migrations/env.py e fixtures. Reset só de banco dedicado
   _test pode desabilitar transacionalmente os dois guards novos de truncatelease/delete
   âncora,limpar leases e seguir reset existente,reabilitando antesretorno. Produto não
   recebe bypass/configuração de manutenção. tests/integration/test_migrations.py inclui
   tabela/upgrade/metadata/downgrade pertinentes,sem concorrência de comandosDB.
4. Principal implementa knowledge/infrastructure/persistence/export_uses.py:
   SqlAlchemyExportOriginalUses(admit/release) implementa port público,sem ORM alheio.
   RequireREADCOMMITTED inclusive conjunto vazio;somente readyIDs únicos;ordenar UUIDs,
   lock Files com populate_existing em lotes≤500 e comparar todosdescritores de leitura
   (tenant/id/status/storage_key/size/checksum/original_name/mime_type). Ausência/divergência
   gera ExportDataError,sem recaptura/degradação silenciosa. Validar conjunto inteiro antes
   INSERT,ONCONFLICTDONOTHING emlotes≤500 preserva união/created_at anteriores. Nenhum
   commit próprio. release apaga só tenant/artifact apósPURGED;guardSQL impede liberação
   precoce. Nenhum reader de armazenamento físico é chamado pelo adapter.
5. ExportBuilds.admit(prepared,snapshot):Tenantlock→lockJob→lockArtifact→autoridadeatual,
   exigir scope snapshot=prepared ecorrespondência Artifact;portadmit readyoriginals com
   Clock atual;reautorizar após espera/inserts e antesretorno para claim/deadline/política.
   Métodos lockJob/Artifact requeremRC mesmo antesprimeiroSELECT,populate_existing+FORUPDATE.
   Handler acrescenta TXnova explicitamente READCOMMITTED depoisCOMMITcaptureRR eantes
   archive.build. Falha/cancel/COMMIT sem sucesso não inicia I/O;sem SQL aberto no I/O.
   Nenhum caminho de sucesso/fail/finally/ACK/timeout libera leases. Composition injeta
   adapter com mesma sessão em build ecleanup. ExportCleanup.finish:salvarPURGED(flush),
   release próprioArtifact,audit existente,mesmaTx. Falha emqualquer etapa/claim perdido
   mantémleases/PURGING,watchdog atualrecupera,inclusive Artifacthistórico nãoatualdoJob.
6. Provas críticas em tests/integration/test_export_original_uses.py e extensões focais:
   pipeline real/leitura sóapósCOMMIT eTxfechada;RRadmissão negada;descritor/autoridade/
   claim/attempt/terminal diverge;espera File×writer observada emPG e estado atual apóswait,
   claim expira durantewait;duasempresas/duas cópias/união replay/conjunto vazio/falhaCOMMIT;
   reinício/fail/timeout preservalease;cleanuprealrelease+rollbackclaimlost+watchdoghistory;
   SQLUPDATE/DELETE/TRUNCATECASCADE/restore/FKs/checks/clock/downgradeNOWAIT. US22gate106
   reutiliza fence I/O inalterado;complementos só ondecomportamento alterado exige.
7. Gate proporcional:novoscríticosPG antesmain,regressõesexportWorker/cleanup/download e
   migrações/metadados/arquitetura pertinentes,Ruff/mypy/deps;dev upgrade0041 somente após
   provas e Alembiccheck/APIfria. Nenhum retentor mutante emdev/produção. Semfullrepo
   repetido;reutilizar evidência de comportamento inalterado.
8. Docs BASE190/README/DESIGN/schemas/roadmap/DATA_POLICY/checkpoint eSDDmodelo/inventário/
   quickstart/contrato,converge e fechar sóUS23. Continuar próximo017elegível. Ausênciade
   leases não prova cobertura de builder antigo/outros leitores. Nenhum Filepurge/rollout/
   backup/fornecedor/fiscal ou017/018G1 certificado.

Constitution pré/pós6/6PASS:Ilinha técnica mínima/semagregado novo;IIport público/semimport
infra alheia;IIIpolítica147semnovoTTL;IVtenant/descritoresatuais;VcapturaRR/admissãoRC/
IOforaSQL/liberaçãoatômica;VIprovasPG/fenceexistente/gateproporcional/2agentes. Semexceção.


US23 implementada conforme oito frentes:interfaces/schema/adapter/casos/handler/composição
montados eprovas críticas publicadas. Gateproporcional,ambiente e limitação de retroatividade
registrados em verification.md. Nenhuma mudança de intenção funcional neste registro.


## US24 — término efetivo de get comum

Raiz /workspace/agente_pousada,foraSDD. ReusoPython3.12/sharedio_completion,jáprovadoUS22;
sem migration/dependência/novoagregado. Implementação pequena,principal únicoexecutor de
código/testes/Git;auxiliarExtraalto pesquisa protocolo futuro deorigens semalterar arquivos.

1. knowledge/infrastructure/file_storage.py::get usa run_io(partial(self._get,key)),
   substituindo to_thread;mesmo_get/limites/security/erros/bytes. Portfiles.py::FileStorage.get
   documenta que retorno/erro/cancelamento encerra I/O efetivo. Somente leitura comum;
   put/delete/scan/staging mantêm contratos atuais. Nenhuma alteração de consumidores.
2. Ampliar teste de leitura real tests/unit/test_io_completion.py para bounded/comum/
   comumtimeout,reusando threadEvents/finally eprovasrun_io jáexistentes,não duplicarhelper.
   Principal acrescenta caso em tests/integration/test_private_files.py com Files.get_content
   real/autorizaçãoPG/armazenamento local,pausa_get,cancela,repetecancel,aguarda thread,
   semretorno de conteúdo efonte intacta. Conjunto de regressõesnormal/security jáexistente.
3. Gateproporcional:unitio/FileStorage/arquitetura,privateFiles/catalogmedia pertinentes,
   Ruff/mypy/deps eAPIfria/0041check inalterado. Reusar US22/US23 inalteradas;semfullrepo
   repetido. Críticos antespush ecomplementares nofechamento;semretentor mutante ouprodução.
4. Docs BASE192/README/DESIGN/roadmap/DATA_POLICY/checkpoint eSDDcontrato/modelo/inventário/
   quickstart/spec/plan;converge/fechar sóUS24 econtinuar próximo017elegível. Término deget
   nãoé fence/FileReadlease/autoridadeatual ouFilepurge;versõesantigas nãoestãocobertas.

Constitution pré/pós6/6PASS:Ireusohelpersemabstração nova;IIportpuro/adapters;IIIsemnova
política;IVautorizaçõespreservadas;VmesmoSQL,conclusãoIOfísicaobservável;VIgateproporcional.


US24 implementada nasquatrofrentes;gate30/zero skips echecks registrados emverification.md.
Sem mudança de escopo funcional ou de armazenamento0041.


## US25 — coordenação local por origem e revogação sem apagar payload

Raiz /workspace/agente_pousada,foraSDD. Python3.12/stdlibfcntl/asyncio/run_io existentes;
semDDL/deps/leaseHTTP. Doisagentes:principalinterfaces/testes/integrar/DB/Git;auxiliarExtraalto
somente knowledge/infrastructure/file_storage.py apósanálise/interfacespublicadas.

1. Port separado FileAccessRevoker.revoke(storage_key:UUID)->None em knowledge/domain/
   ports/files.py;não aumentar requisitos de fakesFileStorage existentes. Contrato interno
   não montado emcomposition/rotas/workers/CLI:revoga novasget/get_bounded/put,drenaoperações
   anteriores,sem remover payload. Repetição sempre obtém exclusão/drain,não sólêmarker.
2. Storage usa root/{UUID} inalterado econtrole root/.guards/{UUID}/{.lock,.sealed};0700/
   0600,FDsdir-relative/O_NOFOLLOW/owner/regular,nuncaremoverlockouguarddir. _open_private_root
   passa a caminhar pordirFD,sem lstat→pathopen sujeito àtroca deancestral. .lock nlink=1,
   regular eowned anteschmod;mesmocuidado com marker. Guardsdecontrole não contêmbytes/
   Tenant/FileID/metadadosnegócio. Cutoffscanners ignoramcontrole nãoUUID naturalmente.
3. Guardasync _guarded(storage_key,*,shared:bool,revoked_ok:bool=False)->rootFD usa
   ExitStack ownership antesoffload;syncCM _locked com mesmosargs usa flockSH/EX|NB,
   tentativasBusy fechamFDs erepetem asyncio.sleep(.01),sem workerbloqueadoflock. Para
   get/put checar .sealed antesflock eapósadquirir;delete/manutenção/revoke usamrevoked_ok.
   RootFD protegido passado aworkers _get_locked(root,key,maximum=None),
   _put_locked(root,key,content),_delete_locked(root,key),semnestedlocks/close deFDemprestado.
   run_io drena todosessesworkers antesguardexit;metadata-onlyscanners tambémrun_io.
4. revoke:run_io(_mark_revoked(key)) abrecontrole privado,persiste .sealed/fsyncfile+dirs
   ANTES esperarEX. Depois guardEX revoked_ok e operação finalfence/fsync antesretorno;
   payload nãoé removido. Markerrevoga admissões,não confirma drenagem. Cancelapósmarker
   mantémrevogação massemfalseack;retryobtémEXnovamente. Putadmitidoantesmarker podepublicar,
   masrevoke espera sua conclusão;novoput/get nega. FuturoSQLantirrestauro devebarrar
   registro lógico tardio,foraUS25. DeletecomumEX é não terminal e não chama_mark_revoked.
5. Putnovo usa .upload-{storage_key.hex}-{uuid4().hex}.tmp,hardlink imutável/payload igual.
   Coletorstaging:seleção bounded semabrirFDpayload,candidatosnovos identificamUUID;
   adquirirEX revoked_ok antesstat/open/fstat/unlink efsync,drenarworker/FD antesguardexit.
   Não abrirFD novo antesEX. _staging_candidates(cutoff,limit) e _discard_staging_locked
   trabalhamsem waitflock sincrono. Legado .upload-{uuidhex}.tmp mantémlimpeza anterior,
   semassociação/quiescência pororigem presumida. Cutoff/recheck/dev-inode/regular/symlink/
   limites preservados. Nãoexecutar cleanup extra ouFilepurge nofluxopúblico.
6. Principaltests/unit/test_file_access_fence.py e tests/file_fence_process.py:kernelSH
   coexistente/EXwait/origemindependente,writer/delete/cancel/repeated/timeout/revokeantes
   &durante I/O/retrymarker/FDownership/erro/symlinks/nlink/capacidade1/processeeshutdown;
   stagingnovo aguardaput/FDprotegido,legado/cutoff normal/delete-reput permitido. Atualizar
   overrides privados para_get_locked nos testesio/privatefiles/exportfence/processfixture
   e expectativa de layout test_file_storage.py. Nada de alterarprodutoparafacilitarteste.
7. Gate proporcional crítico antesmain e fechamento:novosfocais/thread/process,regressões
   FileStorage/io/privateFiles/catalog/attachments/reconciliação/exportfence pertinentes,
   Ruff/mypy/deps/dev0041check/APIfria;reusarUS23SQL inalterado/semfullrepo repetido.
   Fonte epermissões preservadas,não testar providerreal ouexecutarretentor emdev/produção.
8. Docs BASE194/README/DESIGN/roadmap/DATA_POLICY/checkpoint/SDDcontrato/modelo/inventário/
   quickstart/spec/plan,converge/fechar sóUS25 econtinuar017. Nãoalegar conteúdo jácopiado
   revogado,SQLis_trackedatômico,antirrestauro/cobertura de versões antigas ouFilepurge.

Constitution pré/pós6/6PASS:Ireusohelper/umadaptersemframework;IIportseparadopuro;
IIIpolítica147/payloadpreservado;IVcontroleprivado/isolamentopororigem;VguardatéIOreal/
revogaçãoantesdrain honesta/semSQLnovo;VIthreads/processos/reuso/regressõesproporcionais.


US25 implementada conforme oito frentes,gate126/zero skips echecks registrados em
verification.md. Semmudança deintenção,DDL oumontagem pública da capacidaderevoke.


## US26 — coordenação de mutações e descarte condicional de órfãos

Raiz /workspace/agente_pousada,foraSDD. PostgreSQL17/SQLAlchemy/stdlib existentes;semDDL/
provider/novoestadoFile/prazo. Doisagentes:principaldomínio/PG/casos/composição/testes/DB/Git;
auxiliarExtraalto sófile_storage.py depoisinterfacespublicadas.

1. Valor puro congelado OrphanFileCandidate em knowledge/domain/file_orphans.py com
   storage_key:UUID,mutation:UUID|None,device:int,inode:int,modified_ns:int. Éobservação
   técnica descartável,não agregado/recibo/DTOpúblico. Portseparado FileMutationCoordinator
   lock(UUID)->None eOrphanFileStore older_than/discard_staging_older_than compatíveis+
   inspect_orphan(UUID,cutoff)->OrphanFileCandidate|None/discard_orphan(candidate,cutoff)->bool
   em domain/ports/files.py. FileStorage existente não ganha métodos mandatórios extras.
2. Principaladapter persistence/file_mutations.py::SqlAlchemyFileMutationCoordinator:
   mesmaAsyncSession daoperação,exigirREADCOMMITTED antesesperar,pg_advisory_xact_lock(
   hashtextextended('pousada:knowledge:file-mutation:'+UUIDcanônico,0)). Namespacefixo/keyglobal,
   parâmetroSQLseguro,semcommit/unlock manual/TTL. ContextoRR falhaRuntimeError sanitizado
   antesFSdestrutivo. LockatéCOMMIT/rollback,coletores ordenam candidatosUUID antesacumular.
3. Auxiliar somente infrastructure/file_storage.py:implementar OrphanFileStore econtrole
   .guards/key/.mutation comoUUIDopaco canônico,semPII. Toda tentativa _put_locked sobEX
   avança tokenANTES de os.link/FileExistsError oupublicação. Escritaatômica decontrole
   (tempprivado+fsync+replace+fsyncdir),owner/regular/nlink/NOFOLLOW comoUS25;legado semstamp
   éNone,estadoincoerentefalhafechado. Não refreshmtime do payload nem substitui bytes
   existentes. Guard/workerFD atuais,semSQLsobflock/novoFrameWork.
   inspect_orphan usaSHrevoked_ok,statregular/cutoff e lêmutation,retornaobservação sembytes;
   discard_orphan usaEXrevoked_ok ecompara token/dev/inode/mtime +cutoffatual antesunlink/
   fsync;missing/divergente/fresco=False. GuardatéIOfimreal. Workers exatos
   _inspect_orphan_locked(root:int,key:UUID,cutoff:datetime) e
   _discard_orphan_locked(root:int,candidate:OrphanFileCandidate,cutoff:datetime)->bool.
   _bump_mutation_locked(root:int,key:UUID) auxiliar. Deletecomum/revoke/staging mantêmsemântica.
4. Principal Files.upload eAttachmentFiles.store_uploaded:inspecionarconteúdo,gerarstorageKey,
   lockcoordantesI/O,reauthorizetenant_context/permissões depoisespera;criarFileRecord/
   membership/Clockatuais,put→save/audit/usage mesmaTx/compensação existente. Coordobrigatória
   keyword-only no construtor,semNoop/Noneprodução. store_received computaUUID5,lockantes
   files.get atualizado,existingverifica/retorna;ausente sempre_put_received inclputque
   FileExistsError entãoverificabytesantesregistrar. Clockdepoiswait. Nãoalegarclaimreauth
   noportsemclaim;MediaDownload.record_success járevalidaclaim/generationClockapósretorno.
5. Principal ReconcileFiles troca storage paranarrowOrphanFileStore ecoordobrigatória.
   check_available→older_than subsetbounded→keysUUIDsorted;para cada:keylock→inspect_orphan
   ANTESis_tracked→skipseNone/tracked→discard_orphancondicional. Count sóTrue. ÚltimocheckDB/
   staging seguemoriginais. Cutoff/grace86400default/limit1..1000 nãoalterados. SemSQLsobEX;
   FSsnapshotantesconsulta impedeepochcapturado depois de escritorjáregistrado.
   Composição knowledge.pyget_files usa providercoordenador mesma get_session;build_reconcile
   injetaSQLcoord+LocalFileStorage;media.pybuild_attachment_files injeta mesma sessão.
   Corrigir instâncias reais nos testes paraSQLcoord eunitfakesparaNoop explícito sóteste,
   sembypassprod. Revalidarcampos humanos não modifica envelope/resposta201.
6. Provas principais em tests/integration/test_file_mutation_coordination.py e
   tests/unit/test_orphan_file_store.py:locksRC/RR/mesmasessão/commitrollback/doiscoletores,
   writerwins/collectorwins,UUID5mesmoinode,pg_terminate_backend doCOLETORapósfalsequery+
   writerCOMMITantesdeleteantigo,backenddowriterperdido duranteput,sourcefreshafterwait,
   epochmudaemFileExistsError/candidatoantesmetaQuery econtagensreais. FDownership/symlinks/
   tokeninválido/falha/cancel helpersUS25reusados;novasprovas ondeinteragecontroleextra.
   Regressõesfakes/constructors Files/AttachmentFiles/ReconcileFiles mantêmscope eautorização.
7. Gate proporcional crítico antesmain,regressõesupload/attachment/reconciliation/privateFiles/
   ingestion/exportfence pertinentes,Ruff/mypy/deps/dev0041check/APIfria. Semfullrepo ou
   providerreal/retentormutante. DadosdePG_test/fslocalsintético ecomandosDBserializados.
8. Docs BASE196/README/DESIGN/roadmap/DATA_POLICY/checkpoint/SDDcontrato/modelo/inventário/
   quickstart/spec/plan,converge/fechar sóUS26 econtinuar017. Proteçãosówriterssuportados,
   conexãoLostambossentidos cobertaporPGcoord+FSversionEX;SQLarbitrário/restore/versõesantigas,
   conteúdocopiado/Filepurge/017/018G1 continuamfora. SemnovoActor/Policy/TTL.

Constitution pré/pós6/6PASS:Iportesespecíficos/snapshotmínimo semagregado/DDL;
IIportsvalorespuros/PGinfra ecomposição;IIIgrace/contratos/políticapreservados;
IVautoridadeatualpóswait/keyglobal privada;VPGxactlock→FSsemSQLsobguard/epochcontraRconnlost;
VIprovasPGkernel/realretry/reuso proporcional. Semexceção ou escolha essencial pendente.


US26 implementada nasoitofrentes descritas. AmbosprovidersHTTP (knowledge.get_files e
media.get_attachment_files),workerbuild_attachment_files ebuild_reconcile_files injetam
coordenaçãoobrigatória namesmaAsyncSession. Noop existe somenteemtests/helpers.py.
ErroFileExistsError decontrole énormalizado paraOSError antescaminho deretry existente.
Testescríticos55/zero skips echecks emverification.md;gate/docs/convergência registrados
separadamente. Semmigração ouquebra do contratoHTTP.


## US27 — admissão atual de vínculos a File,sem purger

Raiz /workspace/agente_pousada foraSDD. StackPython3.12/PostgreSQL17/SQLAlchemy/Alembic
existente. Semnovaentidade/port/DTO:asquatroassociações jáexistem,proteção éinvarianteSQL
naadmissão de novo ponteiro. Doisagentes,principaltestes/composiçãoSDD/Git;auxiliarmigration
0042file_reference_admission.py somenteapóstasks/análise publicadas. Seisfrentes:

1. Migration0042_file_reference_admission após0041_export_file_leases. UmafunçãoVOLATILE
   protect_file_reference_admission comTG_ARGV decoluna/purpose;quatrotriggers BEFORE
   INSERT OR UPDATE em tenant_branding.logo_file_id,commercial_media.file_id,
   document_versions.file_id,message_attachments.file_id. Targetlogo optional;outrosNULL
   seguemCHECKsatuais. Extrairkey via to_jsonb(NEW)->>TG_ARGV[0],tenantNEW. SeNULL ou
   UPDATE comtenant/key iguais,RETURNNEW antes exigirRC,semrevalidarhistórico. Anexos
   cujaoriginmuda tambémrevalidam seexistekey,poisalterafinalidade admissível. Origin
   commercial→commercial_media;received/upload→message_attachment. Outrascategorias
   brand_logo/commercial_media/knowledge. Não modificarhandlers/casos/HTTP/permissões.
2. ParaNOVAvinculação,exigircurrent_setting(transaction_isolation)=read committed;
   SELECT status,purpose,deleted_at FROM files WHEREtenant/id FORUPDATE emfunçãoVOLATILE,
   apóswait observar estadoatual eexigirready/deleted_atNULL/finalidadeesperada. Falha
   23514mensagemfixa semIDs/conteúdo. LockFile permaneceatéTxCOMMIT/rollback. Nãoadquirir
   Tenant apósFile,nãoordenarbatchesnovos,nãotocarpayload/exporhook/revogar/deletarFile.
   Admissãoprimeiro fazmudançaFileesperar;futuropurgerprecisarecheckrefs sobFilelock.
3. upgrade/downgradeRC exigemLOCK TABLE files,tenant_branding,commercial_media,
   document_versions,message_attachments IN ACCESS EXCLUSIVE MODE NOWAIT,ordemidêntica.
   Instalar/removersófunçãonova+4triggers,sembackfill/correçãohistórica oualterarOID/DDL
   dosguards0041/0037. Downgrade0042apenasremoveproteção nova,nãodesfaz0041 ouapaga dados.
4. Principaltests/integration/test_file_reference_admission.py:PGrealquatrocategorias/
   propósitoscorretos/anexocommercial eupload/received,NULL/detach/UPDATEsemponteiro,
   RR/Serializablecontranovoslinks,ausência/crossTenant/status/purposeinválidos. DuasTx
   pg_blocking_pids:Filechangeprimeiro→linkrejeita apóswait;linkprimeiro→Filechangeespera
   atécallerCOMMIT/rollback. Cancelwaitsemvínculo. Upgrade/downgrade0042roundtrip isolado
   preservadados/funcionalidade0041 eFKs. Reusarfixtures reaisdomódulo einventáriosmetadados.
5. Antespushcrítico:novosPGtests/migrations+regressõesbranding/catalog/documentregister/
   attachments pertinentes. ContextosRRmessage/pilot/simulation/readscapture nãoinsere
   novovínculocomfile_id;initialreceivedNULL épermitido. Não certificarprovidercanais.
   GatefechamentoRuff/mypy/deps/arquitetura/devupgrade0042check/APIfria. Semfullrepo repetido.
6. DocsBASE198/README/DESIGN/schemas/roadmap/DATA_POLICY/checkpoint/SDDcontrato/modelo/
   inventário/quickstart/spec/plan. Converge read/append-only,fechar sóUS27 econtinuar017.
   Proteçãodeadmissãonão certifica referênciaspréexistentes nemautorizaFilepurge;SQL
   privilegiado/restore/oldversions/copiedRAM/fiscal/backup/provedor/018G1 preservados.

Constitutionpré/pós6/6PASS:Iumafunçãopara4invariantesexistentes/semframework;IIsemORM
no domínio/nova entidade artificial;IIIfontes/escopoBASE147 preservados;IVtenant/purpose
atual semnovoacesso;VRC/Filelock/Txcaller/rollback eNOWAITDDL;VIprovasPGdeesperareal/
reusogateproporcional. Nenhumaexceção oudecisão essencial aberta.


Refinamentoantes tasks:triggers novos chamados zz_file_reference_admission nas4tabelas,
para document_versions executar removed_knowledge_version(0037,Tenantlock) antesFilelock.
Nãoalterar prevent_document_version_content_mutation(0017):file_id imutável continua
imutável;desvinculação somente ondejápermitida,sem enfraquecerCHECKfonteúnica. ErroSQL
novo23514 comcódigofixo;HTTPmantémtratamentogenéricosemtextoSQLexposto,nãoinventa
status/DTO. Guardnão reautorizausuário/claimnemprova Filepode serapagado.


US27 implementada em0042_file_reference_admission comfunçãoVOLATILE e4triggerszz.
Códigos23514fixos file_reference_requires_read_committed/file_reference_admission_denied;
semalterarhandlers/permissões.OIDsdosguards0041/0037preservados,0042roundtrip/NOWAIT e
25novosPGtestes+17regressões antespush;gate/docs/converge têmregistrospróprios.


## US28 — proteção de File com referências existentes

Raiz `/workspace/agente_pousada`, foraSDD. Python3.12/PostgreSQL17/Alembic/SQLAlchemy
existentes; nenhuma entidade, port, DTO ou dependência nova. Dois agentes: principal
modelos/testes/SDD/Git, auxiliar somente migration após tasks/análise publicadas.

1. Nova migration `0043_file_business_references`, após0042. Criar função VOLATILE
   `protect_file_business_reference()` e trigger `zz_file_business_reference_update`
   BEFORE UPDATE ON files, após `export_file_descriptor_update` de0041. Comparar tupla
   tenant_id/id/status/deleted_at/storage_key/size_bytes/checksum/original_name/mime_type/
   purpose. No-op retornaNEW antesRC. Mudança exigeRC; File já está travado pelo UPDATE.
   EXISTS por OLD.tenant_id/OLD.id nas quatro associações, sem filtros de estado:
   tenant_branding.logo_file_id,commercial_media.file_id,document_versions.file_id,
   message_attachments.file_id. Qualquer vínculo nega23514 `file_business_reference_protected`;
   contexto inválido nega23514 `file_business_reference_requires_read_committed`.
   Não adquirir Tenant ou locks das referências. FunçãoVOLATILE observa RC após espera.
2. Criar índices `(tenant_id,file_id)` ix_commercial_media_tenant_file e
   ix_document_versions_tenant_file, também declarados nos respectivos models. Anexos
   já têm índice; branding possui PK tenant e uma linha por empresa. Lookup negativo
   não deve varrer todas as origens sob Filelock. Upgrade/downgrade exigemRC e LOCK
   TABLE files,tenant_branding,commercial_media,document_versions,message_attachments
   IN ACCESS EXCLUSIVE MODE NOWAIT, mesma ordem nos dois sentidos. Sem backfill/DML.
   Downgrade remove apenas trigger/função/2índices novos; guards0041/0042 e dados intactos.
3. Principal adapta fixtures US27 em tests/integration/test_file_reference_admission.py:
   histórico indisponível criado explicitamente antes de0043, com roundtrip somente
   da revisão0043 em contexto AlembicOperations dentro de Tx da base*_test; sem bypass
   de produto. No teste linkprimeiro, COMMIT agora exige rejeição da mudançaFile;
   rollback ainda permite. Caso purpose inválido de anexo comercial usa candidato
   diferente inválido, sem alterar File já vinculado. Head esperado via ScriptDirectory,
   sem congelar revisão0042. Não relaxar assertions de ponteiro/histórico/0017/0037.
4. Novos tests/integration/test_file_business_references.py: quatro origens, todos
   estados de referências, dez campos protegidos, RC/RR/no-op, outrotenant/outroFile,
   ausência e liberação de vínculo, rollback e waitsPG observados nas duas ordens.
   Reusar fixture Binding/seed/admit/wait_for_lock onde serve, sem repetir boilerplate.
   Provar roundtrip0043/dados/OIDs0041–0042 e índices presentes/NOWAIT sem remoção parcial.
   Não executar I/O físico ou Filepurger; todas as mutações em PG_test sintética.
5. Críticos antespush: novos testes+US27 corrigidos+migrations/metadata/exportleases/
   branding/catalog/attachments pertinentes. Gate final proporcional reutiliza resultados
   e acrescenta arquitetura/mídia/ingestão necessários,Ruff/mypy/deps/devupgrade0043check/
   APIfria. Não repetir fullrepo nem simular integração de fornecedor como real.
6. Docs BASE200/README/DESIGN/schemas/roadmap/DATA_POLICY/checkpoint e SDD artefatos;
   converge read/append-only, fechar somenteUS28 e avançar próximo017elegível. Sem
   Filepurge/policy nova/retificaçãohistórica. Exportação mantém seus nove campos0041;
   este recorte acrescenta purpose protegido por referências de negócio, sem ampliar
   o contrato para purpose com lease exclusiva de exportação. Bytescopiados,SQLprivilegiado/
   restore/versõesantigas,fiscal/backups/provedor/017/018G1 continuam limitados.

Constitution pré/pós6/6PASS: I guarda específica/2índices de lookup concreto;
II domínio intacto/infraSQL/composição preservada; III BASE147/escopo/rastreabilidade;
IV escopo tenant/File e finalidade; V RC/rowlock/semTenantinverso/DDLNOWAIT/atomicidade;
VI provasPG reais proporcionais/reuso. Sem exceção ou esclarecimento essencial pendente.


US28 implementada:0043/modelsíndices/21novosPG+25US27adaptados e47regressões críticas,
gate113/zero skips. Histórico anterior0043 criado emfixture*_test sobDDLlocks/Tx;
novo vínculo não permite mais Filechange apósCOMMIT. Filefreshness mantém teste de
refresh comorigemdesvinculada,sem exigir mudança agora proibida. Contrato não ampliado
para propósito comsomenteleaseexport. OIDs0041/0042 intactos,sem novoFilepurger.


## US29 — revalidação do download privado após leitura física

Raiz `/workspace/agente_pousada`,foraSDD. Stack existente;nenhuma migration/entidade/port/
assinatura/DTO nova. Somente Files.get_content e sua rota. Seis frentes:

1. Em knowledge/application/use_cases/files.py,preservar `_read` inicial,storage.get e
   checagem tamanho/hash;após fimreal do get, chamar `_read` novamente. Comparar descritor
   tenant/id/storage_key/size_bytes/checksum/original_name/mime_type/purpose com observação
   inicial. Helper privado tipado de tupla ou comparação explícita,semnovoValue/port.
   Divergência→FileUnavailable;ausente/DELETED→FileNotFound;contexto/role nega pelos erros
   existentes. RetornarFile atual+bytes somente seestável. Semretry/refetch/fallback,
   sem compararMembership por igualdade:owner→manager e logo para membro ativo continuam.
2. Em knowledge/presentation/router.py, somente GET /{file_id}/content ganha dependency
   de rota `knowledge_retention_read_committed` jáexistente em composition/knowledge_retention,
   antes de `get_current_identity`. Compartilha mesma get_session/function;connection
   execution_options READ COMMITTED antes primeiraqueryJWT,como outrosrouters atuais.
   Não alterar upload/metadados/outrosleitores oucriarSQL na aplicação. Testar engine
   padrãoRR para provar independencia eordem,semALTER ROLE/SETglobal oucredencial real.
3. Principaltests/integration/test_private_file_revalidation.py:realPG/LocalFileStorage/
   TestClient ebarreirasthreading.Event no_get_locked real;capturarPID/isolation via
   dependency de storage específica de teste,mesmasessão. Mudar contexto/File enquanto
   readpausado:membershipdisabled/roleattendant/userdisabled/unverified/tenantSuspended,
   FileDELETED/filename/mime/hash/storagekey semreferências;negarbytes/errosexistentes.
   Stable/roleaindapermitido/logo válidos,headers/bodyconservados;onegetsemrefetch.
   EsperaFS EXprimeiro→mudançacontextoantesread;engineRRsimulado somenteDatabasefactory
   doapp→rotaRCobserva revogação. Terminarbackendpróprio*_testduranteI/O prova falha de
   revalidação→500genérico semconteúdo. Reusarfixtures/credential/configuração sintética.
4. Doisagentes:auxiliar sófiles.py/router.py apósanálise publicada;principaltestes/SDD/
   DB/Git. Provascríticas depermissões antespush. Reusar cancellation/drain existingem
   test_private_files/test_io_completion/Filefence,semduplicarcoberturadehelper trivial.
5. GateproporcionalnovosHTTPPG+privateFiles/io/fence/arquitetura/rotasupload-metadata,
   Ruff/mypy/deps/devhead0043check/APIfria. Semfullrepo,provider,Filepurge oubenchmarks.
   Não repetir provas93/113 deSQLUS28 intacto;registrarcomandos/resultados/limites.
6. DocsBASE202/README/DESIGN/roadmap/DATA_POLICY/checkpoint/SDDcontrato/modelo/inventário/
   quickstart/spec/plan,converge efecharsóUS29/avançar017. AutenticaçãoJWT continuauma
   veznaentrada:FilesrecebeActorUUID,nãoauth_version/expclaims. A revalidação cobre o
   contexto queTenantContextjáfornece,sem alegarlogin/JWTcontínuo,deletarRAM,cliente ou
   controlarúltimobyteHTTP. Nenhuma política/prazo/DDL/port novo.

Constitutionpré/pós6/6PASS:Iduasreleituras/helperespecífico semframework;IIports/DTOs
inalterados,SQLficaeminfra/dependency;IIIreusa contratos eBASE147;IVcontexto/tenant/File
atuaispóswait;VmesmasessãoRCantesJWT/semSQLsobFSguard;VIprovasPG/HTTP/filesystemreais e
reusocancel/gatesproporcionais. Semexceçãooudecisão essencial pendente.


US29 implementada nos dois arquivos previstos. Helper_content_descriptor étupla técnica
privada tipada;nenhum domínio/port novo. DependencyRCexistente apenasnoGETcontent,antes
JWT;read/hash/segundo_read fora doFSguard. Gate66/zero skips/checks emverification.md,
semalteração0043oupromessa deauth_version/expJWTpósread.


## US30 — auditoria canônica de catálogo no executor existente

Raiz `/workspace/agente_pousada`,foraSDD. Stack existente/PostgreSQL17;semnovo retentor,
port,entidade,tabela,coluna oudependência. Doisagentes:auxiliarmigration/CLI/comentário,
principaltestes/fixtures/SDD/DB/Git. Seisfrentes:

1. Migration0044_catalog_audit_retention após0043. Copiar definições dos3corpos públicos
   support_audit_is_target(audit_events),support_audit_is_canonical(audit_events,timestamptz),
   support_audit_grant_ended(audit_events,timestamptz) emhelpers0043 via pg_get_functiondef
   eheaderchecado,como0040. CREATEORREPLACE dospúblicos preservaassinaturas/OIDs;delegar
   categoriasanteriores aoshelpers. Novoscatalog_audit_is_target/canonical são contratoSQL
   específico de metadados do dono catálogo,semexpor modelos/campos de negócio à aplicação.
   Targetexpande12→24pares:resource_type/resource/service/commercial_media ×created/updated/
   archived,tenantnãoNULL. Categoria explícita emcada ramo de canonicalidade/prontidão,
   sememprestarprova entre UUIDs coincidentes deoutrasorigens.
2. Canonicalidadecatálogo:a.entity_id UUIDtextualcanônico(guard antescastoujointextual),
   objetoatual da mesmaempresa,Membershipautor.id/tenant/user concordam comaudit,nãoexigir
   atividade/verificaçãopresente. Fonteexistente/occurred_at≥created_at e≤assessment,
   assessmentnãoNULL. Versãostringcanônicapositiva≤2147483647 e≤versãoatual;created=1,
   updated/archived≥2;archived exige statusarchived. Não compararstatus/file_id/dimensões
   históricos aosatuais nemlimitaroccurred_at àupdated_at atual decriação(chamadadeClock
   separada podeocorrerdepois). Formatosexatos via support_audit_details_match:
   a)resource_type/resource/service base={version,status},statusavailable/future/unavailable/
   archived;b)commercial_media={file_id,status,version},FileUUIDcanônico,statusdraft/published/
   archived;c)resource/updated alternativo base+property_id,mode_before/after,basis_before/
   after,capacity_before/after,inventory_change_reason. Propertytextigual àfonte;modeexclusive/
   shared,basisstay_date/time_slot,capacidadesstringspositivas≤2147483647,motivonãobranco≤1000.
   Casts sóemCASE/controlePLpgSQLapóslimites/tipos;JSONarbitrário não devefalharlote.
   Não alegar reconstruçãodoestadohistórico;formato desconhecido/fonteausente preservaunknown.
3. Prontidãocatálogo=ocorrênciacanônica confirmadaatéassessment;cadastroativo não bloqueia.
   Reusar12mesescalendário,5fatosreceipt/holds/ledgerglobal/Tenant→Key→Audit→Receipt/deferred/
   contagemapósCOMMIT. Nenhumcallback/adapter/caso/composição novo. Atualizarapenas descrição
   support_audit_retention_cli.py ecomentárioalias grant_ended emdomain/support_audit_retention.py.
   UpgradeRC+LOCKaudit_events,audit_identity_keys,receipts,holds,tenants,memberships,4tabelas
   catálogo ACCESS EXCLUSIVENOWAIT;mesmaordemdown. SemDML/backfill. Downgraderecusa qualquer
   receipt/hold/keyretiredantesDDL(recibosemcategoria),restaura3definições/OIDs e remove só
   helpers/funçõesnovas;provas0040/0039 permanecemintactas.
4. Principaltests/integration/test_catalog_audit_retention.py:produtoresreais12pares e
   2formatosresourceUpdated,posterioresedições/filetroca,aniversárioinclusivo/ativos/autores
   desativados,incoerências/tipos/castslongos/futuros,crossTenant/categoriaUUID,holdsreview/
   release/receiptantesedição,rollbackCOMMIT,doiscycles/retry/anti-restore entrecategorias.
   Sentinelas e snapshots preservam tabelasnegócio/preços/políticas/booking/alocação/Files.
   Roundtrip/OIDs/NOWAIT e downgradebloqueadoporreceipt/hold/retiredkey. Reusarfixtures/casos/
   ciclos antigos;semllm/provider/retentor mutante emdev.
5. Atualizarfixturede0040roundtrip emtests/integration/test_export_cleanup_audit_retention.py:
   snapshot3definiçõespúblicas dahead e restaurá-las apósroundtrip direto0040,para não
   apagaroverlay0044 deoutrostestes;0041continuaimpedindofulldowngrade comArtifactPURGED.
   Adaptarmatrizes/sentinelasdescopeanteriores seantes usavam catálogocomonãotarget,sem
   relaxarprovas deoutrascategorias. Gatecrítico novosSQL+0038–40/migrations/metadata antespush;
   gatefinalproporcionalRuff/mypy/deps/devupgrade0044check/APIfria,semfullrepo repetido.
6. DocsBASE204/README/DESIGN/schemas/roadmap/DATA_POLICY/checkpoint/SDDcontrato/modelo/
   inventário/quickstart/spec/plan;converge read/append-only,fechar sóUS30 eavançar017.
   NenhumFilepurge/dado fiscal/reserva removido,cadastro/arquivo/preço/política/outroaudit
   preservados;semcertificaçãodefornecedor/backups ou017/018G1 completo.

Constitutionpré/pós6/6PASS:Iexecutor/ledgerreusadossemframework;IIprovasmetadadosSQL/ports
puros existentes,semimportarmodelsdecatálogonoaplicativotenancy;IIIBASE147/12mesespróprio
fato/escopocanônico;IVtenant/autor/objeto próprio;VlocksRC/deferred/restoreOID/rollback e
NOWAITDDL;VIprodutoresPGreais/anti-replay/sentinelas/reusogates. Semexceção essencial.


## US31 — auditoria de regras de preço/políticas e classificação segura

Raiz de implementação: pai deSDD. Stack preservada:Python3.12/FastAPI/SQLAlchemy2/Alembic/
PostgreSQL17/uv. Sem dependência nova, ORM no domínio, port ou executor adicionais.

1. Migration0045_pricing_audit_retention após0044: copiar definições de
   catalog_audit_is_target(audit_events),catalog_audit_is_canonical(audit_events,timestamptz)
   e support_audit_is_canonical(audit_events,timestamptz) para helpers0044, com cabeçalho
   conferido via pg_get_functiondef. CREATE OR REPLACE conserva os cinco OIDs públicos
   (três provas do executor e duas provas de catálogo). Novos pricing_audit_is_target/
   canonical reconhecem só catalog_rate_rule/catalog_policy × created/updated/archived,
   tenant nãoNULL; catálogo passa a30 pares totais, delegando os24 anteriores.
2. Canonicalidade específica: assessment nãoNULL, fato até avaliação, ator Membership/
   tenant/User coerente sem exigir acesso atual, entity_id UUID canônico e origem da
   mesmaempresa em rate_rules/catalog_policies. occurred_at≥source.created_at,
   versão string positiva canônica≤INT32 e≤source.version;created=1,updated/archived≥2.
   Formatos exatosR78 via matcher existente, guards antes de casts. Rate target é
   prefixo resource_type: ou service: +UUID canônico; alvo histórico existe na mesma
   empresa/propriedade da regra, sem igualdade com o alvo atual. price_unit emnight/hour/
   person/booking,currency^[A-Z]{3}$. Policy code1–80 ASCII não branco (octet_length=length),
   statusdraft/published/archived;archived exige status archived no evento. Não comparar
   unidade/moeda/código/status históricos ao cadastro atual. Origem ausente preservaunknown.
3. Reusar prontidão de catálogo do fato já ocorrido,12 meses calendário e executor comum,
   recibos/holds/ledger/locks/deferred/contagem apósCOMMIT. Prova pública canonical passa
   a wrapperPLpgSQL que delega ao helper0044 e retornafalse nas condições específicas
   invalid_text_representation/untranslatable_character/numeric_value_out_of_range.
   A função nova de preço também protege conversões equivalentes. Não capturar exceção
   genérica, alterar conteúdo do Audit ou esconder falhas de infraestrutura. SQLSTATE22P05
   já reproduzido porSELECT real; testar legadoNUL/Unicode/número em todos os ramos relevantes.
4. DDL exige RC, LOCK TABLE audit_events,audit_identity_keys,receipts,holds,tenants,
   memberships,rate_rules,catalog_policies,resource_types,services em ACCESS EXCLUSIVE
   NOWAIT, mesmaordem down. SemDML/backfill. Down recusa qualquer recibo/hold/keyretired
   antes deDDL; restaura os três corpos/OIDs e remove cinco helpers/funções próprios.
   Três proofs de suporte e duas de catálogo conservam assinatura/OID emroundtrip.
5. AuxiliarExtraalto somente migrations/versions/0045_pricing_audit_retention.py, após
   análise publicada. Principal tests/integration/test_pricing_audit_retention.py e
   ajuste esperado head dinâmica em test_catalog_audit_retention.py. Reusar helpers de
   contexto/cases/roundtrip/observação, sem fabricar prova por alteração de Audit imutável.
   Novos testes reais:seis produtores,dois alvos de rate,edições antesarchive,objetosativos,
   aniversário/hold/receiptanterioredição,unknown/crossTenant/UUID,JSONconversões,rollback,
   cycles/replay eOIDs/down/NOWAIT,sentinelasnegócio. Reusar protocolos genéricos aprovados,
   sem duplicar cada disputa por metadado. Críticos+regressões0038–40/0044/migrations/metadata
   antespush; complementar executor/CLI/catálogo/arquitetura apenas ao fechar recorte.
6. Gate proporcional Ruff/mypy/deps/devupgrade0045/head/check/API fria, nenhum retentor
   mutante dev. DocsBASE206/README/DESIGN/schemas/roadmap/DATA_POLICY/checkpoint/SDD;
   converge read/append-only, fechar sóUS31 e iniciar próximo escopo funcional017.

Constitution pré/pós:I cinco helpers/provas específicos justificados sem framework;
II aplicação continua usando ports puros existentes;III prazoBASE147 e limites fiscais;
IV origem/autor/alvo scoped por categoria;V RC/locks/OIDs/rollback/reversão conservadora;
VI PG real e gates reutilizados. Seis princípios PASS, sem exceção essencial pendente.


## US32 — execução funcional de retenção do conteúdo local de conversas

Raiz: pai deSDD. Python3.12/FastAPI/SQLAlchemy2/Alembic/PostgreSQL17/uv existentes;
sem dependências novas, filesystem/provedor ou frontend. R79 resolve o desenho completo.

### Frentes e interfaces fixadas antes da implementação

1. Domínio conversations/content_retention.py: ConversationContentEpoch e
   ConversationContentHold com create/reconstitute e invariantes compartilhadas; snapshots/
   candidatos puros, prazo180dias, resultados tipados. Port emdomain/ports/content_retention.py
   para candidatos/locks/snapshot/epoch/retire/finalize/holds/counts. Estadoepochpending
   não pode confirmar isoladamente; último epoch não é tombstone do Root. Acrescentar
   agregados ao mapaarchitecture/test_lifecycle. Shared/domain/inbox_retirement.py contém
   somente projeçãofrozen InboxRetirement(id,tenant_id,retirement_id), sem conteúdo.
2. Models emconversations/infrastructure/persistence/content_retention_models.py e
   arquivo0046_conversation_content_retention.py, revisionID curto
   0046_conversation_content_ret (≤32), após0045 conformeR79. Três tabelas,
   FKs scoped/UQs/índices deepoch/hold/keys, backfill técnico dekeys e FKMessage.id→Keys.id.
   FieldsKeys:id/tenant_id/conversation_id/sequence/inbox_event_id?/client_message_key?/
   retirement_epoch_id?. Sem FKdeInbox que rejeite legado órfão. InboxModel adiciona
   retirement_epoch_id?/payload_hashnullable eCHECKativo→hashNOTNULL/retirado→processed,
   payload{},hashNULL. MarkerFK scoped paraepoch; SourceHeader/processed_at ficam.
   KeysUPSERT/identidadeimutável, epochescrow/deferred, SourceDELETE eInboxredação/anchor,
   Rootnext_sequence não decrescente eTRUNCATEguards. Defaults não aposentam legado.
3. ProvasSQL de metadados específicas: funções de presença dos donos para reserva,
   capturasIA e exportativo, mais prova local/fullready e canonicalInbox fixoR79. Epoch
   valida origem/conjunto/prova sob locks eRC; não aceitar receiptfake/fora prazo/hold.
   CandidateClass distingueunknown/not_due/protected; só formato/cópia Inbox comprovados
   qualificam. Preservar sourceórfão/JSONmalformado sem erro de lote. Nada de regravar
   história, CPF/telefone/body/hash nos recibos ou retenção fiscal presumida.
4. Ports novos emreservations/agents/tenancy domain/ports/conversation_content_retention.py
   expõem respectivamente has_context(tenant,conversation),has_capture(tenant,conversation),
   has_unsettled_export(tenant). Adapters dos donos eminfra/persistence com mesmo basename
   usam apenas metadados de suas tabelas/helpersSQL. Conversas consulta esses ports com
   mesmaTxRC/Tenantlock. A guardaSQL repete as ausências essenciais ao inserir/finalizar.
5. Repo SqlAlchemyConversationContentRetentionRepository eminfra/persistence/content_retention.py:
   lockRoot/fontes/Keys/Inbox NOWAIT dentroSAVEPOINT, saída busy sem transação abortada;
   consultas scoped, sem corpos no snapshot/log. Guardaescrow consulta freshSnapshot;
   aposentarkeys/deletarmessages/limparInbox/finalizarepoch numa sóTx, contagemreal.
   No-op idempotente após mesmo through_sequence retornaalready_removed; conteúdo novo
   gera outroepoch após novo prazo. CursorUUID/limit≤100 gira porclosedcomconteúdo, sem
   starvation porunknown. Não conservar fontepermanente para comparar texto em retry.
6. Participantes em arquivos existentes: shared/domain/ports/inbox.py adicionaretirement;
   shared/infra/event_{models,repositories}.py implementam marker/readfresh/admissão;
   channels/application/use_cases/receive_whatsapp.py reconhece recibo autenticado;
   conversations/application/use_cases/receive_message.py checa antesparse/apóslocks;
   conversations/application/use_cases/control.py e domain/ports/repositories.py consultam
   client_key_retired(tenant,conversation,key) após autorização. conversations/infra/
   persistence/repositories.py implementa consulta/erros. Fakeports existentes recebem
   somente adaptações necessárias. Não mudar regras de assinatura, role ou dedupe ativo.
   composition/channels.py e channels/presentation/webhook_router.py fixamRC antes lookup; InboxWorker
   fixaRC antesclaim, sem mudar engineglobal. Testes provam frontendRR isolado/ordem.
7. Casos RetainConversationContent/HoldConversationContent emapplication/use_cases/
   content_retention.py recebem ports específicos, TenantRepository,UserRepository,
   ConversationControlLock,AuditRepository eClock. Retain pega controltry→Tenant→Root→
   fontesNOWAIT, lêClock/provas atuais, retorna missing/empty/already_removed/not_due/
   unknown/protected/held/busy/removed. Holds preservam histórico e revisão não libera;
   actor operacional e reasoncode sanitizados, responsável válido, listlimitado. Falhas
   inesperadas propagam e não tornam unknown. Auditoria nova sóIDs/counts/códigos.
8. composition/conversation_content_retention.py monta casos e cycle com umaTxRC por
   conversa e incremento pósCOMMIT; stop/limit/cursor/status/read-only e recuperação.
   CLIconversations/presentation/content_retention_cli.py + entrypoint
   src/pousada/conversation_content_retention.py, padrão run--once/--status/hold/
   release-hold/holds/receipts dos retentores existentes. Operador inicia explicitamente;
   nenhum agendamento/deploy/provedor automático. Receipts não retornam conteúdo.
9. Provas unitárias só invariantes reais; novos testesPG/HTTP em
   test_conversation_content_retention.py, test_conversation_content_retention_replay.py e
   test_conversation_content_retention_migration.py:
   produtores reais de inbox/worker/notas/close; fonte+hash desaparecem, negócio intacto,
   aniversário/notas/cache/futuros/unknown/cada exclusão/holds; epochfake/parcial/fora
   prazo/reuso e deferredCOMMIT; wait/controlbusy/NOWAIT, dois ciclos/retry; HTTPassinado
   autenticado após desconexão, sem novausage/audit; RAMevento antigo e RRstale não
   restauram, keys/scopes/seq conservados, reabertura com nova identidade; leitores de
   histórico/suporte/exportação e próxima captura sem corpo antigo; in-flight export
   bloqueia inclusive jobterminal/artifactreserved, READY7dias permanece. Roundtrip/
   OIDsinvariantesanteriores/downrefusa/NOWAIT/backfillórfãos e metadata reais. Não testar
   toda combinação deEnvelope/shape espelhando implementação nem fullrepo por tarefa.
10. Gate crítico antespush de exclusão: novos focais, intake/inbound/control/worker,
    reservas/piloto/exports relevantes, migrations/metadata. Gate amplo proporcional uma
    vez ao fechar, Ruff/mypy/deps/dev0046/head/check/APIfria, sem retentor mutante dev.
    DocsBASE208/schema/inventário/contrato/quickstart/README/roadmap/checkpoint e converge
    read/append-only; fechar sóUS32 e seguir próximo escopo elegível017.

### Coordenação e constitution

Três frentes independentes justificam excepcionalmente três agentes neste bloco:
principaldomínio/models/casos/repos/foreignports/composição/CLI/testes/integração;
auxiliarExtraalto SOMENTE0046; terceiroAlto/Extraalto SOMENTE participantes/admissão
(frente6, incluindo camposInbox) após contratos publicados. Nenhum arquivo compartilhado;
rootserializaDB/testes/Git. Freezeinterfaces e publicação por marco antes dependentes.
Depois, voltar a dois agentes para docs/rotina; nenhum auxiliar publica/testa/mutaDB.

Constitution pré/pós seis princípios PASS:I três tabelas/escrow específico semframework;
IIports puros/donos explícitos;III180diasBASE147 sem regra fiscal;IVscopes/assinatura/
autoridade preservados;Vlocks reais/RC/escrow/replay/reversão;VIprodutoresPG/HTTP reais e
verificação proporcional. Sem decisão essencial ou exceção não justificada pendente.


RefinamentoR79b dentro do coreUS32: absence de reserva inclui Request/Booking associados
ao contact_id canônico da conversa, mesmo sem vínculo direto porconversation_id. Presença
é conservadora, sem criar conclusão operacional implícita. HelpersSQL/ports guardam a
mesma regra e fonte existente; não alterar contratos preparatórios agregadosUS18.


## US33 — anexos recebidos elegíveis e limpeza recuperável de originais

Raiz da implementação:pai deSDD. Python3.12/FastAPI/SQLAlchemy2/Alembic/PostgreSQL17/uv/
LocalFileStorage atuais, sem nova dependência, frontend, provedor ou deploy. R80 consolida
pesquisa principal+auxiliar e protocolo; sem NEEDSCLARIFICATION ou exceção constitucional.

1. Fundação pura: knowledge/domain/attachment_original_retention.py com agregado
   AttachmentOriginalRetirement (create/reconstitute/deactivate/complete), candidato puro,
   IDs/key/datas sem conteúdo; erros próprios emdomain/errors.py. Port own em
   knowledge/domain/ports/attachment_original_retention.py e port público de integração
   conversation_attachment_originals.py (prepare/deactivate no mesmoSession doepoch).
   RetiredOriginalStorage.purge_retired(UUID) emdomain/ports/files.py é limpeza terminal
   sem concessão de política. Adicionar agregado no lifecyclemap/testes de invariantes.
   Congelar campos, constraints e SQLconsumido no contrato antes das frentes de core.
2. migrations/versions/0047_attachment_original_retention.py, revision
   0047_attachment_original_ret (≤32), down0046_conversation_content_ret: duas tabelas,
   backfillKeys/FKFile, UQs/FKs scoped/guards reais/deferred/RC/NOWAIT/DELETE/TRUNCATE.
   Preservar OIDs dasprovas0046 alteradas, guardar/restaurarcorpos exatos. Ampliar
   canonicalInbox/snapshot/protected/outbox/lock_sources/epochcomplete somente para
   mídia recebida tipada de1–10, conformeR80. Downloads terminalprocessed comprovados;
   AttachmentDELETE sócomintenção válida, FileUPDATE/DELETE guardados, identityUPSERT
   antiRR. Downrefusa qualquer intenção/Keyretired antesDDL. Nenhum expurgo emdev.
3. Principal: knowledge/infrastructure/persistence/attachment_original_retention_models.py
   registraIntent/Key; FileModelFKKey emmodels.py. Registro em migrations/env.py, fixtures
   *_test/metadata/expectedtables. Adapter/mapper no mesmo basename semmodels estrangeiros,
   SQLhelpers retornamapenas fatos técnicos. Implements doisports explícitos; prepare
   cria intenções a partir de fontes reais com factory, deactivate sóapósdetach, completa
   apósI/O confirmado removendoFilemetadata e mantendoKey/Intent. NoCOMMIT emcaso/repo.
4. Integração lógica emconversations/application/use_cases/content_retention.py e
   infra/persistence/content_retention.py: portknowledge.prepare depois deEpochpending,
   DELETEAttachments antesMessages/Inbox, port.deactivate depoisdasfontes; finalizeepoch.
   composition/conversation_content_retention.py monta port real, preserva interfaceCLI
   e subsetUS32. Nenhumfallbackhasattr/Noopproduto. LowerFile/Attachment/keys/lease locks
   NOWAIT dentroSavepoint; sem mutkeylock sobTenant/Root conformeR80a. Tratar busy
   semparcial e conservar errosoperacionais.
5. knowledge/application/use_cases/attachment_original_retention.py: limparreceipt
   desativado através deRetiredOriginalStorage semSession; caso de conclusão revalida
   receiptatual scoped/imutável antes removermetadata e finalizar. Composition nova
   attachment_original_retention.py monta ciclo em três etapas SQLcurto→FSsemSQL→SQLcurto,
   RC/cursor/limit≤100/stop/status/contagem pósCOMMIT/errossóIDs-códigos. CLI própria em
   knowledge/presentation/attachment_original_retention_cli.py+entrypoint
   pousada/attachment_original_retention.py, run--once/--status e reciboslimitados. Holds
   usamCLI deconversa jáexistente; sem novaHTTP/agendamento, mutação sóoperador explícito.
6. Participantes (mesmo vertical): LocalFileStorage implementapurge_retired comselagem/
   drain/EX/limpezastagingatribuívelantespayload/fsync e idempotência. AttachmentFiles
   relêFileapósget/hash e comparadescritor; ConversationMedia.get_content relê autorização,
   Message/Attachment e snapshot apósI/O; privateGET emmedia_router.py forçaRCantesJWT.
   Knowledge export_data.py filtra Fileaposentado tanto tabelaFiles quantoManifestoriginals;
   FileRepository traduz falhas deidentity/retirement; media_download.py mantém cancelamento
   deeventotardio/fontesretiradas. Ajustarfakes estritamente necessárias, sembypassproduto.
   Nenhumaampliação para publiccapability/outbound/commercial/knowledge.
7. Testescríticos reais emtests/integration/test_attachment_original_retention.py e
   test_attachment_original_retention_migration.py e
   test_attachment_original_retention_readers.py; testesFSfocados em
   tests/unit/test_attachment_original_retention_storage.py. Intake/worker/download com
   FileStorage/PGreais e gatewaydedadossintéticos (não é Twilio real),1e10mídias,duascópias/
   descritores/180dias/holds/exclusões/mutkey/refs/leases/RR/replay/etapas/deferred,
   sourceBusy/COMMITfailure/retry/duasciclos/cancelamento/hardlinkedstaging/semoutrokey,
   leitor HTTP pausado duranteretirada+RC/auth e novasprojeçõesexport. Exercitar funções
   públicas/OIDs/roundtrip/backfill/downrefusal/NOWAIT/metadata. NãoespelhartodoShape.
8. Core crítico éum único marco: migration/participantes/repos/casos/composiçãoCLI só
   publicar juntos após críticos deexclusão/concorrência/autoridade. Gate proporcional
   complementar ao fechar reutiliza casos jáaprovados; Ruff/mypy/deps/dev0047check/APIfria,
   sem retentor mutante emdev. Regressões relevantes US32/intake/media/download/Filefence/
   admission/businessrefs/exports/migrations; semfullrepo repetido por tarefa.
9. DocsBASE210/README/DESIGN/schemas/roadmap/DATA_POLICY/DECISIONS/IMPLEMENTATION_LOOP e
   SDDplan/modelo/inventário/contratos/quickstart/verification, converge read/append-only;
   fechar sóUS33 e seguir próximo017 elegível sem novaaprovação. Limites deFileórfãocadastrado
   semorigem, legadostagingnãoatribuível, reservas/fiscal/backup/provedor/018G1 preservados.

Coordenação: padrão principal+auxiliarExtraalto migration apósfundação. Terceiro excepcional
Alto/Extraalto sejustifica por participantes FS/leitores/exportindependentes (frente6),
com arquivos separados e interface congelada; principal domínio/models/repos/casos/core/
testes/Git/DB. Voltaradoispara docs. Nenhum auxiliar executa teste/migration/Git ouedita
arquivo deoutra frente. Publicação normalmain/remotoconfirmado antesetapadependente.

Constitutionpré/pós seisprincípiosPASS: I duasestruturas específicas semframework; II
ports puros/donos/Session explícitos; III180diasBASE147 semTTL/fiscal; IVscopes/auth/replay/
semnovopoder; Vepochatômico/intentdurável/IOfisicoconfirmado/recuperação/contagempósCOMMIT;
VIprovasPG/HTTP/FS proporcionais e fornecedores simulados identificados. Desenho ainda
não é código nem certificação de descarte; tarefas/análise precedem implementação.


## US34 — auditoria administrativa de canais (R81)

Implementação na raiz do backend, pai deSDD. Stack Python3.12/SQLAlchemy2/Alembic/
PostgreSQL17 existente. Sem nova tabela, agregado, port, CLI, endpoint ou dependência.
Reutilizar tenancy/support_audit_retention e seus12 mesesUTC/holds/receipts/ledger,
locksTenant→Audit, ciclos RC limitados e contagem apósCOMMIT. BASE211/spec724 confirmadas.

1. Auxiliar Extraalto: somente migrations/versions/0048_channel_audit_retention.py,
   revision0048_channel_audit_retention≤32/down0047_attachment_original_ret. Helpers
   channel_audit_is_target(audit_events) e channel_audit_is_canonical(audit_events,timestamptz).
   Classificar apenas channel×created/connection_configured/disconnected. Validar UUID
   canônico, tenant/autorMembership.user_id, datas e JSON original sem chaves duplicadas;
   exatamente provider/environment strings, twilio×development/test/production. Converter
   JSONB dentroBEGIN; só22P02/22P05/22003→false, demais falhas propagam. Não usar cargo,
   status atual do ator/canal ou valores runtime como prova histórica.
2. Provas históricas emchannels echannel_connections do mesmoTenant/Channel:
   created=Channel.created_at/event e conexão v1 criada naquele instante;
   configured=uma conexão v>1 criada no fato, predecessor v-1 do mesmoambiente com
   criação não posterior e desconectado atéo fato; disconnected=uma conexão criada até
   o fato e disconnected_at igualaofato, sem versão posterior criada atéaqueleinstante.
   Esta última condição evita aceitar desligamento implícito deconfigure comoação explícita.
   Preservar testemunha ausente/ambígua ou cronologia impossível. Reconfiguração posterior
   e status atual ativo são permitidos; não comparar credenciais/endereço/nome atuais.
3. Preservar OIDs/assinaturas de support_audit_is_target/is_canonical/grant_ended:
   copiar pg_get_functiondef vigentes para helpers support_audit_0047_* antesCREATEORREPLACE.
   Despachar exclusivamente channel para prova nova, demais parahelper antigo (catálogo/
   preços intactos). RC antesDDL; ACCESS EXCLUSIVE NOWAIT na ordem audit_events,
   audit_identity_keys,support_audit_retention_receipts,support_audit_retention_holds,
   tenants,memberships,channels,channel_connections. Down mesmaordem e recusa qualquer
   receipt/hold/identityretired antesDDL, restaura corpos exatos/OIDs e remove sóhelpers0048.
4. Principal: tests/integration/test_channel_audit_retention.py comprodutores reais
   Channels/PG e gateway fake explícito. Trêsações, historygen2+, configureapós
   desconexão, canalativo/configposterior, aniversário/hold, unknown para provas/tipos/
   ambiente/autoria/tenant/categoria/JSON/datas, semapagar negócio. Deferred rollback,
   duascycles/contagens/replay/RR, roundtrip/backups/OIDs/NOWAITnosdoissentidos/downrefusal
   e erroPG não mascarado. Atualizar head dinâmica de0045 se fixtureexigir, semrerodar
   fullrepo. Testes/migrations/banco/Git somenteprincipal, nada mutante emdev.
5. Um único core migration+testes aprovado antespush. Gate proporcional ao fechar:
   suíteUS34 + regressões auditoria0038/39/40/44/45/executor/CLI/arquitetura/migrations,
   Ruff/mypy/deps/devupgrade0048/check/APIfria. Reusar críticos e gatepara docs. Não
   repetirUS33/FS/mídia sem alteração nessasfrentes. Registar evidência e limitações.
6. DocsBASE212/README/DESIGN/schemas/roadmap/DATA_POLICY/DECISIONS/IMPLEMENTATION_LOOP,
   SDDmodelo/inventário/quickstart/contrato/verification, converge read/append-only e
   fechamento exclusivoUS34, seguindo próximofuncional017 sem parar por marco.

Constitution pré/pós: seisprincípiosPASS. I extensão específica semframework; II prova
infra no dono da auditoria, semimports cruzados/produtoresalterados; III prazosBASE147 e
escopoBASE211,017parcial; IV tenant/autor/target verificáveis; V atomicidade/ledger/deferred/
RC+NOWAIT existentes; VI PGreal e fakeshonestos, críticos antespush/gateuma vez. Semexceção.
Duasfrentes: auxiliarSQL e principaltestes/integração; nenhumarquivo sobreposto. Tarefas e
análise precedemcódigo; publicationnormalmain/remoteconfirmado por etapa. Pendências de
fiscal/conclusãoreserva/contatos/backup/fornecedor/018G1 preservadas, semTTLnovo.


## US35 — retirada de textos humanos entregues/lidos (R82)

Raiz de implementação: pai de SDD, backend existente Python3.12/FastAPI/SQLAlchemy2/
PostgreSQL17/Alembic. Spec5726a3b/BASE213 confirmada. Sem nova política, provedor, endpoint,
CLI ou execução automática. Usar180dias desde atividade individual mais recente, incluindo
outbox/callbacks canônicos concluídos, e manter todas as exclusões US32/33 não ampliadas.

1. Fundação pura em conversations/domain/dispatch_retention.py e
   domain/ports/dispatch_retention.py: HumanDispatchRetirement com create/reconstitute,
   dez campos técnicos definidos no contrato, HumanDispatchSource de sete fatos e port
   HumanDispatchRetirementRepository.sources/save. Congelar também as assinaturas de
   client_key_retired/retired_dispatch para OutgoingRepository, mas alterar o port ativo
   somente junto aos adapters na frente5. Sem models estrangeiros. Lifecyclemap e testes
   focais de invariantes. Congelar
   nomes/campos/SQL/guards antes de abrir frentes, sem DDL ou descarte nesta fundação.
2. migrations/versions/0049_human_dispatch_retention.py, revision
   0049_human_dispatch_retention (≤32), down0048_channel_audit_retention. Duas tabelas:
   dispatch_identity_keys (backfill de todos os Dispatch IDs, reserva global id e par
   connection/SID com UPSERT real antiRR; cinco campos/marker epoch) e
   human_dispatch_retirements (PK dispatch_id, dez campos, FKs scoped a epoch/MessageKey/
   Connection/Outbox/Key). Dispatch.id FK Key; marker e SID irreversíveis, SID null→valor
   uma vez. Nenhum body/fingerprint/telefone/nome no ledger ou recibo. Fonte canônica
   humana/texto/delivered|read, mesmo Member/Message/Dispatch/Connection/Outbox, fingerprint
   SHA256UTF8(body), send_text processed sem claim e quatro chaves técnicas exatas.
   Exigir testemunha callback processada do mesmo estado e conjunto integral associado
   por messageID/dispatchID ou provider+environment+account+SID; exatamente sete campos,
   hash canônico/sem extras pessoais, cronologia finita/coerente e sem trabalho pendente.
3. Preservar seis funções públicas/OIDs e corpos exatos em backups0048: outbox_is_settled,
   is_protected,snapshot,lock_sources,epoch_complete e protect_message_identity_key.
   Ampliar somente o ramo humano comprovado, preservando texto/notas/anexos e proteções
   anteriores. Outbox reconhece fonte viva e recibo após retirada, inclusive epochs futuras.
   Snapshot inclui max de atividade/callbacks/outbox; inbox_count continua só inbound,
   callbacks técnicos não são redigidos ou contados como mensagem. Tenant/Root já mantidos;
   adicionar locks Dispatch→DispatchKey→callbacks porUUID NOWAIT dentro do savepoint atual,
   sem espera inferior ou novo advisory sobTenant. Guards de recibo/ledger/Dispatch/epoch
   exigem preparação com fontes vivas, retirada atômica e ausência de originais no COMMIT.
   RC e manutenção ACCESS EXCLUSIVE NOWAIT antesDDL; down recusa qualquer evidência US35
   antesDDL, preserva evidências US32/33, restaura seiscorpos/OIDs e remove só estruturas0049.
4. Principal: persistence/dispatch_retention_models.py e dispatch_retention.py, FK em
   outgoing_models.py, migrations/env.py/fixtures*_test/test_migrations.py. Mapper
   retirement_to_domain usa reconstitute; sources retorna sete fatos, aplicação cria
   agregados. RetainConversationContent recebe repo próprio e prepara recibos após epoch
   pending e antes marcar MessageKeys; removeDispatch antesMessage dentro da mesmaTx,
   junto aos anexos/Inbox/inativaçãoFile existentes. Sem commit no caso/repo ou bypass.
   Guards conferem que receipt e todos os marcadores correspondem ao mesmo epoch.
5. Auxiliar de participantes: OutgoingRepository adapter em persistence/outgoing.py lê
   retired_dispatch e client_key_retired atuais, traduz só constraints esperadas; Queue
   outgoing checa chave antes de admitir texto/upload/commercial/auto/notice (sem criar
   arquivo ou efeito). PrepareDispatch consulta recibo exato antes de corpo, sob advisory
   do MessageHandler que já dura até I/O/SDK. RecordDelivery consulta recibo após Tenant/
   conexão e antes de Message/Dispatch; callback autenticado exige conexão/conta/SID/IDs e
   CI vivo para endereços opcionais. SDK tardio só no-op com vínculo e SID congruentes.
   Retorno Message|None nas duas operações quando retirado, sem Message fictícia nem novo
   Inbox/Usage/Audit/proof. Caminho vivo permanece Message; erros de vínculo propagam.
   RC antes do JWT/primeiroSQL nos POST texto/upload/commercial/notas e callback; reaproveitar
   função RC existente. Ajustar fakes e asserts de tipos afetados, sem Noop no produto.
6. Principal compõe repo em composition/conversation_content_retention.py; composition/
   outgoing.py apenas se assinatura exigir. CLI atual mantém execução/status/holds/recibos
   do epoch, sem nova interface. Exports já omitem Dispatch/rawInbox/providerIDs, manter
   novo ledger/recibo técnico fora de export; conteúdo eliminado deixa de ser consultável.
7. Testes críticos novos em tests/integration/test_human_dispatch_retention.py,
   test_human_dispatch_retention_replay.py e test_human_dispatch_retention_migration.py:
   fluxo HTTP assinado inbound→assume direto→envio/gateway fake identificado→delivered/read
   →close, com PG real; prova terminal/cópias/fingerprint/180dias e última atividade real,
   hold/reservas/saídas excluídas/JSONhash/incertos/claims, mixed inboundmedia e novo epoch.
   Deferred parcial/falso/COMMITrollback/duasciclos/locks/callback e worker emmemória, HTTP
   todas variantes chave retirada sem I/O/efeito e RC sob factoryRR, callbacks/SDK exatos
   pósretirada sem efeitos e negativos de SID/conta/IDs/assinatura, IDs/SID antiRR/crossTenant,
   consultas/exportações e roundtrip/backfill/OIDs/downrefusal/NOWAIT/metadata. Principal
   serializa testes/DB/Git; core só publicar integrado após críticos e regressões relevantes.
8. Gate proporcional uma vez ao fechar, reutilizando críticos: regressões US32/33,
   intake/control/outgoing/delivery/worker/exports pertinentes/migrations/arquitetura,
   Ruff/formato/mypy/deps/dev0049/check/APIfria. Nenhum retentor mutante emdev ou fornecedor
   real presumido. Não repetir fullrepo ou gate para documentação sem mudança funcional.
9. DocsBASE214/README/DESIGN/schemas/roadmap/DATA_POLICY/DECISIONS/IMPLEMENTATION_LOOP,
   SDDmodelo/inventário/contrato/quickstart/verification; converge read/append-only,
   fechamento exclusivo US35 e próximo funcional017 sem parada por marco. Reservas/fiscal/
   contatos/handoffs/notificações/fornecedores/backups/018G1 seguem pendentes ou preservados.

Coordenação: principal domínio/models/repo/core/composição/testes; auxiliarExtraalto somente
0049; terceiro Alto/Extraalto justificado por replay/admissão/worker/callback/RC em arquivos
separados, após fundação congelada. Nenhum auxiliar executa testes, banco ouGit. Retornar a
principal+um auxiliar para docs. Um marco crítico conjunto, sem publicação de core parcial.
Constitution pré/pós seis princípios PASS: I duas estruturas específicas necessárias a
retirada/replay, sem framework; II domínio puro/ports tipados/donos; III BASE147/213 e
escopo parcial; IV vínculo tenant/IDs e autoridade atual; V epoch/ledger/rollback/deferred/
RC/NOWAIT/advisory e efeitos existentes; VI PG/HTTP reais e fakes identificados, evidência
proporcional e publicação por marco. Sem exceção ou decisão essencial nova.


## Plano US36 — entrega vertical de retirada cadastral elegível (R83)

Contexto técnico: Python3.12/FastAPI/SQLAlchemy2/PG17/Alembic/uv jáadotados. Execução na
raiz ../src,../tests,../migrations; governança emSDD. Reusar clocks/locks/ports e CLI bounded;
sem dependência nova, fornecedor, HTTP público ou scheduler. Contrato próprio contact-erasure.md.
US1–35 fechadas; novas24obrigações FR311–320/8AC/SC181–186. Sem NEEDS CLARIFICATION essencial.

1. Publicar plano/modelo/contrato/quickstart/R83; gerar tarefas e analisar read-only antescódigo.
2. Fundação pura não consumida: ContactErasure/create/reconstitute/complete, Candidate,
   Snapshot e próprio port ContactErasureRepository; erro tipado. Congelar contrato exato
   SQL/models/constraints antesfrentes, sem mudar portativo ou produzir identidadesnovas.
3. Migration0050_contact_erasure (down0049_human_dispatch_retention): recibo/ledger4,
   backfillUUID4 e guardINSERT dastrêsraízes, FKs e XORvivo/erased emEpoch/MessageKey/Hold,
   provas de seleção/idade/canonicalrefs/ausência contextual e locksNOWAIT. Guards restringem
   remapeamento canônico e atômico;6OIDs/backups exatos; deferred exige completo/semIDs antigos.
   RecusaDOWN antecipada com história, manutenção sempurge. Nada mutante no banco dev.
4. Participantes inseparáveis: inbound faz lookup→advisory→Tenant→relookup/retry, reuso
   legado vivo e trêsUUID4 para novo vínculo; replayInbox aposentado earlyACK. Queries de
   conversa/contact/events RCantesJWT+Tenant lock; fixtures/fakes ativos integrados. Nenhum
   port ativo quebrado em commit intermediário. GuardINSERT bloqueiaIDv5 inclusiveRR/crossTenant.
5. Principal implementa models/repos/mapper e retentor com os ports públicos de reserva,
   captura/export existentes. Revalida snapshot e maximiza data de Contact.created/updated,
   CI.verified, Root.created/updated/closed/lastmessage, ConversationEvents e Epoch.last_activity.
   recorded_at/removed_at de evidência técnica NÃO contam como novaatividade. Só1CI/1Root,
   closed,nenhumMessage/anexo vivo, todoskeys/epochs completos, nenhum contexto excluído.
   Recibo.pending→remapeamentoexato→EventDELETE→Root/CI/ContactDELETE→completeIDsNULL na mesmaTx.
   Reusar TenantRetentionFence na transação para impedir leituraRR após espera. Marcar sóUUID4
   no ledger, sem guardarUUID5. Logs/erros/recibos finais semPII/IDs antigos/mapa.
6. Composição/CLI própria contact_retention: statusreadonly, once/limit/cursor, receipts scoped
   por tenant e âncora; TxRC porcandidato e contagens somente apósCOMMIT. Sem novoCLIhold:
   holds existentes protegem raiz antes de retirada e continuam liberados na evidência.
7. Críticos PG/HTTP reais antespush do core conjunto: 180dias sem espera adicional; phone/
   name/IDs previsíveis ausentes, audits preservados/refsopacas; fontes incertas/cardinalidade/
   reservasporcontato/ativos/recentefuturo; antigoInbox emmemóriaACK, newSIDnovocontextoUUID4,
   legado vivo reuso; rr/crossTenant/IDrestore; leitores/exports/disputas/rollbackdeferred/
   doiscyc/commitfailure/busy; backfillsembusinessDML/6OIDs/downrefusal/NOWAIT. Testes anteriores
   que supõem UUID5 novo passam a buscar vínculo persistido; preservar prova de reuso legado.
8. Gate complementar uma vez ao fechar, reutilizando críticos, sem fullrepo: inbound/query/
   control/outgoing/replayUS32–35/support/export/migrations/architecture pertinentes, Ruff/
   formato/mypy/deps/dev0050head/check/APIfria/CLIstatusreadonly. Fakes externos identificados.
9. Docs/verification/checkpoint/BASE216 e converge atélimpo; fechar somenteUS36 e continuar
   próximo funcional017 elegível. Não declarar anonimização global, fornecedor/backup/fiscal/
   reservas/018G1 concluídos. Gates anteriores servem apenas a comportamento não alterado.

Coordenação: principal domínio/models/repos/core/composição/checks/testes/Git; auxiliar
Extraalto exclusivamente0050; terceiro Extraalto justificado por inbound/leitores/RC em
arquivos distintos, apósfundação congelada. Sóprincipal executa DB/testes/Git; core3–7 é
marco único integrado, sem publicar retentor sem participantes. Voltar a2agentes apóscore.
Constitution pré/pós: I recibo comoâncora evita espelho;II domínio/ports/donos explícitos;
III BASE147/215/escopo017;IVTenant/autoridade/revalidação;VRC/NOWAIT/advisory/fence/deferred e
contagempósCOMMIT;VI evidênciaPG/HTTP real e limites dosfakes. SeisPASS, nenhuma exceção.


## Plano US37 — nove origens operacionais de auditoria (R84)

Contexto técnico existente: Python3.12, PG17, SQLAlchemy/Alembic e executor de auditoria
em tenancy. Implementação na raiz ../, governança emSDD. Sem dependências, entidades,
ports, campos ou rotas novos. As nove origens somam42pares reconhecidos; forma sem prova
continua unknown. BASE147/217;330FR/274AC/192SC=796obrigações. US1–36 fechadas.

1. Publicar R84/modelo/contrato/quickstart; gerar tarefas e análise read-only antes de código.
2. Migration0051_conversation_audit_ret, down0050_contact_erasure: dois helpers próprios
   conversation_audit_is_target(TEXT,TEXT) e conversation_audit_is_canonical(audit_events,
   TIMESTAMPTZ), mais parent_ended específico se necessário. Não chamar o helper de remap
   US36 como prova do retentor: exige chave viva e chama o canonical genérico em suporte.
   A prova nova é restrita às nove origens e permanece válida após a aposentadoria da
   chave na mesmaTx; o guard estrito e as seis provas da0050 permanecem intactos.
3. Canonicalidade por fontes vivas: Event/revisão/tempo/ator humano e Membership→User,
   ou Inbox retirado/processado para início/reabertura sistêmicos; Epoch concluído para
   content_removed; Hold para criação/liberação, com cronologia real e actor label;
   Policy atual por versão/modo/updated_at/updated_by_membership. Conversa alterada depois
   não invalida Event histórico; versões anteriores dePolicy sem testemunha ficam unknown.
   JSON original objeto/sem duplicatas antesJSONB, chaves/strings exatas; capturar somente
   22P02/22P05/22003 para origem incerta, propagar erro deinfra. Referência US36 semRoot
   fica unknown. Pai de auditHoldContent deve estar liberado, sem reset dos12meses.
4. Preservar três OIDs públicos support_audit_is_target/is_canonical/grant_ended por
   CREATEORREPLACE e backups exatos support_audit_0050_is_target/is_canonical/grant_ended.
   Dispatch só para nova família, demais33 delegam ao corpo0050, sem recursão. Locks de
   Tenant e participantes existentes bastam; nenhum advisory deRoot sobTenant. Manutenção
   RC e ACCESS EXCLUSIVE NOWAIT antesDDL; nenhum DML de negócio/backfill de descarte. DOWN
   recusa qualquerReceipt/Hold/AuditKeyretired antesprimeiroDDL e restaura corpos/OIDs.
5. Principal cria tests/integration/test_conversation_audit_retention.py: nove origens
   por produtores HTTP/JWT/assinatura/control/CLI reais sobrePG, transporte externo
   sintético explícito. Cobrir fronteiras12meses/ano bissexto, negócio intacto, fonte humana/
   sistêmica/história/currentPolicy, estado novo sem testemunha/JSON incerto, parenthold
   eAuditHold/revisãovencida/liberação semreset, falseproof/deferred/COMMIT/retry/duasciclos/
   RR/crossTenant, manutenção3OIDs/6funções0050intactas/NOWAIT/recusaDOWN/erroinfra.
6. Publicar core único SQL+críticos. Gate complementar no fechamento, reutilizando provas:
   auditorias33anteriores, US36/source/replay pertinentes e arquitetura; Ruff/formato/mypy/
   deps/dev0051head/check/APIfria/CLIstatusreadonly. Semfullrepo repetitivo nem retentor
   mutante emdev. DocumentarBASE218, convergir read/append-only atélimpo, fechar sóUS37 e
   continuar próximo funcional017. Fiscal/reservas/provider/backup/018G1 continuam pendentes.

Coordenação: doisagentes; auxiliarExtraalto somente0051, principal SpecKit/testes/integração/
DB/checks/Git. Fronteiras deSQL congeladas no contrato antes da abertura. Nenhum novo port
ativo a publicar pela metade. Constituição pré/pós: I executor reaproveitado semframework;
II domínio/donos preservados;III BASE147/217/escopo rastreável;IVtenant/autoridade histórica;
Vprova atual/atomicidade/ledger/retry/contagempósCOMMIT;VI PG real/limites de simulações e
verificação proporcional. SeisPASS, nenhuma exceção ou decisão essencial aberta.


## Plano US38 — cadastro apósoriginal purgado (R85)

TechnicalContext: Python3.12/SQLAlchemy/PG17/Alembic e stack existente, Linux/localFS.
Raiz daimplementação ../src,../tests,../migrations; governança emSDD. Semnova dependência/
tabela/HTTP/CLI/autoridade/scheduler; limites dos lotes1..100 existentes.820obrigações
340FR/282AC/198SC; spec1f9c8f1/BASE219,US1–37 fechadas. Não adotar TTLFileglobal.

1. Congelar contratoSQL exato e projeção/port antesconsumidores. Em knowledge/domain/
   attachment_original_retention.py criarPurgedAttachmentOriginalReceipt comquatrocampos
   validados/reconstitute; get noporttipa união comvivo/None, semfakeUUID. Adapter.models
   conversation_id nullable sóterminal; manterFKviva3 eadicionarFKestáveltenant/epoch.
2. Migration0052_purged_original_erasure, down0051_conversation_audit_ret. Prova terminal
   estrita deFile independente deepoch, vínculos/chaves/download/status eausências reais;
   nullableRoot sópara purged/deferredanchor legítima, nuncaINSERTNULL/restore. Manter3FK
   viva eadicionar2FKestável para ramoNULL; não criar mapa/novocoluna/count.
3. Ampliar exceção has_external_context sóparareciboscompletos; snapshot recusa datas
   depurga futuras semalterarmaxbusinessactivity. audit_subject_field aceita só
   attachment_original_retirement/purged comactorNULL, entidade/id eJSONoriginal exatos
   root/file/epoch, ocorrido==purged_at, AuditKeyviva. Remapeamento sódetails.root,
   AuditHoldativo preserva. completed_sources conta novoAudit eprova todosoriginais opacos.
4. lock_sources acrescenta recibo eFileKey NOWAIT antespending. remove mantém auditantes
   epochopaco→keys/holds→intencaoNULL, demais fontes→DELETEraízes→complete. GuardEpoch econsistências
   revalidam estadofinal, semrecursão, semdesabilitartriggers. PreservarOIDs/backups exatos
   dos públicos alterados; manutençãoRC/ACCESS EXCLUSIVENOWAIT sobreconjunto transitivo
   antesDDL. DOWN recusa históriaopaca antesDDL; restaurarcorpos exatos/FKs/notnull quando
   permitido, nuncaapagar evidência ou criarfontefictícia. Contratocongela lista final.
5. Principal muda knowledge adapter get para projeção terminal antesmapper; to_domain
   sóvivo, save/deactivate/remove_metadata recusamintenção stale comparandolinhaatual.
   Complete/ciclo narrowunion retornamalready_purged ao relerconfirmação, antesIO/audit/Clock.
   IOjáadmitido antesconfirmação mantém conclusãoidempotenteUS33, semnovo protocoloFS. get/for_epoch/
   receipts isoladosporempresa; candidates sópendentesvivas; counts incluiopacos. Fakes
   tipados econsumidores ajustados nomesmos contratos, seminfraestrangeira naaplicação.
6. Críticos novosPG/HTTP/FS real comprodutoresassinadosUS33:1e váriosoriginaispurged→
   retirada3raízes semcarênciaextra; recibos13imutáveisexcetoRootNULL/auditfactspreservados/
   noIDsderiváveis; pending1divergente/future/JSONdup/holds/overdue/release/reserva/Dispatch
   negativos; Complete/ciclo stale reconsultamsemIO, inboundoldACK/newSIDnovocontexto;
   RR/tenant/guarddireto/rollbackCOMMIT/deferred/2ciclos/busy; manutençãoOIDs/corpos/FKs/
   backfillsembusinesspurge/NOWAIT/recusaDOWN. PublicarSQL+participantes sóconjuntoaprovado.
7. Gatecomplementarproporcional sófechamento:US33original+US36contact/replay/migration+
   US37audit/arquitetura pertinentes; Ruff/formato/mypy/deps/dev0052/check/APIfria/CLI
   statusreadonly. Nenhumretentor mutante emdev/fornecedorreal/fullrepo repetitivo. Docs
   BASE220/verification/converge atélimpo; fechar sóUS38/continuar017 elegível.

Doisagentes: principaldomínio/models/adapter/cases/tests/SpecKit/checks/DB/Git; auxiliar
Extraalto somente0052 depoisfreeze. RetornarfrentedocsMédio apóscore. Fundação/port
congeladospublicados antesruntime. Constitucionalpré/pós: Irecibosemduplicarâncora/framework;
IIprojeção/portpuros/donoknowledge;IIIpolítica/fontes/escopo;IVtenantisolado/revalidação;
VTxRC/NOWAIT/deferred/semIOnaTx/contagempósCOMMIT;VIprovasreaisproporcionais/limites.
SeisPASS, semexceção. Nova projeção nãoéagregadoprincipal, nãoalterarlifecyclemap.


## Plano US39 — auditoria depurgaoriginal (R86)

TechnicalContext:stackPython3.12/PG17/SQLAlchemy/Alembic/Linux eexecutorAuditexistentes.
Implementação na raiz ../src,../tests,../migrations.842obrigações348FR/290AC/204SC;BASE221/
specb5022b4,US1–38 fechadas. Escopo1par, lotes1..100 existentes; semnovadependência/schema/
port/API/CLI/model/autoridade/scheduler. TodoIOoriginal épré-requisito jáconfirmado.

1. PublicarR86/research/model/contrato/quickstart, tarefas/análise antescódigo. Helpers
   próprios0053 original_purge_audit_is_canonical(audit_events,TIMESTAMPTZ)/parent_ended
   comfonteestrita do contrato,1par43total. Nãousarremap0052 cujaAuditKeydeveserviva.
2. ValidarAuditatoresNULL/tenant/idcanônico/occurred==purged eJSONoriginal3stringsúnicas,
   duplicatasdecodificadas/extras/incerto→unknown; sóconversões22P02/22P05/22003capturadas.
   Usarterminal/MatchesEpoch/EpochComplete0052, raizviva ouContactErasurecompleta/oldIDsNULL
   no ramoopaco. Duplicatadomesmoentity/id/tenant preserva. Fontesdenegóciointactas.
3. Cronologiahistorical:canonicalpermiteerased_at>assessmentdereceiptregistradoanteserasure
   desdeque purged≤erasure.recorded≤erased eevento≤assessment. parent_ended atualexige
   erased≤assessment seopaco. Nãoalterarguard0038 ourecibo mínimo/12meses. AuditHoldativo
   incloverdue protege e liberação nãoreiniciaprazo. Fonteindependente deledgeraposentado.
4. Migration0053_original_purge_audit down0052:3wrapperspúblicos/OIDs/backups exatos
   support_audit_0052_*; demais42delegam. Dezpúblicos0052 nãoalterados. RC/ACCESS EXCLUSIVE
   NOWAIT antesDDL cobrindotransitivos; DOWNrecusaqualquerAuditReceipt/Hold/retiredKey antes
   primeiroDDL, restauracorpos/OIDs exatos. NenhumDMLdepurga/novosmodelos.
5. Principal cria tests/integration/test_original_purge_audit_retention.py comprodutores
   PG/HTTP/HMAC/localFSreais etransportesSDKsintéticos:antes/apósUS38,aniversáriobissexto/
   MonthUTC,holdanteserasure→release→receiptanteriorsobrevive/metadataJSONduplo/duplicata/
   ator/futuro/unknown/erroinfra; negóciosnapshotigual, keyretiredproofvalida/RR/foreign/
   2ciclos/falhaCOMMIT/contagem;3OIDs/backups/10funções0052intactas/NOWAIT/DOWNrecusal.
   Duasfrentes SQL/testes sóapóscontratofreeze, críticosantespublicaçãocoreúnico.
6. Gatecomplementarumavezfechamento:42famíliasanteriores eUS38 pertinente/arquitetura;
   Ruff/mypy src tests/deps/dev0053head/check/APIfria/CLIaudithelp/statusreadonly. Semfullrepo
   por tarefa/docs, retentormutantedev/fornecedorreal. DocsBASE222 eSDD,convergeatélimpo,
   fechar sóUS39 econtinuar017elegível. Fiscal/reservas/Dispatch/provider/backup/018G1mantidos.

Constitutionpré/pós: Iexecutor/provasexistentessemframework;IIdonos/portspurosinalterados;
IIIBASE147/221/fontes;IVtenantisolado;VRC/Tenant/atomicidade/ledger/contagempósCOMMIT;
VIcríticosreais/gateproporcional/limites. SeisPASSsemexceção. Doisagentes:principalSpecKit/
integração/testes/DB/checks/Git,auxiliarExtraalto só0053;docsMédioapóscore.


## Plano US40 — documento carregado retirado eoriginal (R87)

TechnicalContext:Python3.12/PG17/SQLAlchemy/Alembic/Chroma/parserisolado/LocalFileStorage,
semnovadependência/fornecedor. Raiz../src,../tests,../migrations;governançaSDD.872obrigações
360FR/300AC/212SC/spec5784487/BASE223;US1–39fechadas.1Docupload/1Readyv1/1Fileexclusive,
30dias720h doWholeCleanupJobdurável; limites1..100,nenhumTTLFilegenéricooufrontend.

1. Fundação: domain/knowledge_original_retention.py comSource4/Candidate2/Retirement6
   factoriescreate/reconstitute/complete,invariantesUTC/UUID/purged≥removed/idempotência;
   errors.py próprios/lifecyclemap/portfísicounconsumed puro. ContratoSQL/ports/fases/cold
   congeladoantesfrentes. Nãoalterarportativo/DDL/behaviornafundação.
2. CoreDomain:retention.pyReceiptpermiteuploadremovedsomente1v1,Snapshot.original_source
   opcional/escopado ebranchsupportedupload,novoLogicalstatusbusy. Portlógico add
   lock_sources antesfence e remove(...,original=...) comaggregatocriadoporAppfactory.
   Preservarmanual. Modelretention_models.py novoOriginal4;FileKeymodel5comsegundaorigem/
   XOR/FKs; importcoldregistraretentionmodelssemHTTP. Migrations/env+resetstestametadata.
3. Migration0054_knowledge_original_ret/down0053:4camposOriginal/colunaKnowledgeMarker/
   CHECKreceiptupload/5OIDsbackups ehelpers/triggers/guards exatos nocontrato. SourceSQL
   Version.created≤File.created≤retired/hashigualsópredicado; intentINSERTassessmentNULL
   estruturalporqueReceiptpendingpodeserholdanterior. CompleteduploadReceiptmarcaantes
   deletarfontesparaSQLprovarwholejobid/data/revision. Manualordemantigapreservada.
4. LogicalRepoSource R62:snapshotlêsourcehelper/v1Fileproof+writers/events/manifest e
   compartilha/capturas/leasesconservadores;appTenant/Doc/Receipt/Holds/Snapshot/safety→
   lock_sources lowerNOWAITsavepointANTESfence; busysemDML/fence. Revalidarde novo e
   PendingReceipt/VersionKey→Intentorigem+Keymarker→ReceiptremovedcomD/V/Jvivos→DELETE
   J/P/R/I/chunks/V/D→FiledeletedAt=removed(apósversionfora). Deferredexigefinalcompleto.
   AuditorialogicalUS17atômicapreservada,nenhumchecksum/títulonorecibo/log.
5. PhysicalRepo emknowledge_original_retention.pygetprojetado6/counts/candidates/finish;
   Clean/Completecasespróprios,CompleteTenantprimeiro→Receipt/Intent/File/KeyNOWAIT;
   Filemetadatadelete+purgedAtnamesmaTx. CiclocompositionKnowledgeOriginalcurtasTxRC→
   FSforaTx→Txfinal,countapósCOMMIT/retry/cancel/stopentreitens,erro/logsanitizado.
   NovaCLI/shimknowledge_original_retentionrun(statusreadonly/once/lote1..100/cursor),
   processopróprioinícioexplícitocomoUS33;logicalCLIremovednãomuda em purged,docsclaras.
6. Participantesindependentes: metadataGET router.pydependencyRCantesJWT,mesmoreadpath;
   Files.get_contentpostIO/descritor/autorizaçãojáexistem,manter. export_data.pyexclui
   K.retirement_id OUknowledge_retirement_id,leaseadmission/descriptorjáexistentes
   preservados. Replays/create/updateUpload/oldjobs eFilekeynãoressuscitam; ajustar
   somenteparticipantesefetivamentenecessários apósinspeçãoportativa,semfakenewUUID.
7. Críticosantespushcoeso:produtoresreaisupload/parser/extract/index/Chroma/retirecleanup/
   30dias→SQL+FS,transportesembedding/modelossintéticos explícitos. Singlereadyfile/
   nobytessóproof/1v1 vsmetadatarevision/shared/active/future/unsettled/captures/holdincl
   overdue/release/leases; pipelineRows/Title/filename/hashnãoemrecibos; metadataRC/postIO/
   export/RR/oldupdateglobalkay/tenant/NOWAITpreFence/falhaCOMMIT/2cycles/cancel/staging/
   unlinksemfinal/retry/noFalseCount.5OIDs/exactbackups/FKscope/global/maintenanceNOWAIT/
   DOWNrefusalbeforeDDL/TRUNCATEguards/testreset/coldFKs. Nãoeditar0053ouanteriores.
8. Gatecomplementaruma vezfecho:manualUS17/R62/knowledgeReaders/writers/exports,anexoUS33/
   originalFileguards e43Auditpertinentes/arquitetura;Ruff/mypy src tests/deps/dev0054
   head/check/APIfria e3CLIhelp/statusreadonly. Semfullrepo pertarefa/docsnemretentormutante
   emdev/provider/deploy. DocsBASE224/convergeatélimpo/fechosóUS40/continuar017elegível.

Coordenação:rootdomínio/models/repos/cases/CLI/composição/SpecKit/testes/DB/checks/Git;
auxiliarExtraalto só0054;terceiroExtraaltojustificadoporfrenteindependentederead/export
emrouter/export_data+testsreadersseparado,apósfoundationfreeze. Corepublicadocompletosó
apóscríticos,nenhumportativoquebradoemmain. Apóscorevoltar2agentes/docsMédio.
Constitutionpré/pós: I4campossemestado/mapaduplicado;IIdomínio/portspuros/factories/donos;
IIIBASE147/223/fontes/políticasabertaspreservadas;IVTenant/source/claimsatuais/fence;
VTxexplícita/lowerNOWAITantesfence/semSQLemFS/contagempóscommit/deferred;VIprovasreais/
limites/fakesidentificados/gateproporcional. SeisPASS,nenhumaexceção.


R87 implementado em3aa7008, gate59107c8 com222distintosPASS/zero skips. A manutenção0054
valida nominalmente a FK diferida fk_file_identity_keys_retirement (IMMEDIATE→DEFERRED),
apósfullNOWAIT antesDDL, para consumir fila do backfill0047 em upgrades encadeados com
Filevivo. Não se altera revisão anterior nem se faz commit intermediário. Domínio/ports/
origem4/Key5/SQL→FS→SQL/consumidores seguem o contrato. Ruff/formato1063/mypy991/deps131/
dev0054/check/APIfria200/trêsCLIhelp+statusreadonly PASS, sem mutação de retenção emdev.
DocumentaçãoBASE224; próximo T386convergência antes fechoT387. Gate reutilizado para docs.


## Plano US41 — revisões do mesmo original (R88)

TechnicalContext: Python3.12/PG17/SQLAlchemy/Alembic/Chroma/parser/localFS jáinstalados;
semdependência/model/port/autoridade novos. Raiz ../src,../tests,../migrations;SDDgovernança.
896obrigações370FR/308AC/218SC/specd910b6d/BASE225. Mesmo30dias720h doWholeCleanupJob;
2..100versions é orçamento técnico existente, não nova política. PlanoR88/contrato abaixo.

1. Congelar contratos existentes: Source4/Candidate2/Original6, origemSQL4/Key5/Receipt9/
   VersionKey6; semnova fundaçãoobjeto ou ativação parcial. DomainReceipt/Snapshot upload
   permitir1..N consecutivas desde1; manualinalterado. Assinaturasport/cases/CLI/físico iguais.
2. Migration0055_knowledge_metadata_ret/down0054, somentefunções,3OIDs/backups exatos
   knowledge_0054_* especificados no contrato. Sourcehelper6campos V1âncora valida todasV
   mesmoFile/hash/prontas/contíguas/cronologia/exclusividade. N1 delega contrato0054exato;
   N>1 distingue draft/superseded/archived com Ppróprio/sucessor/targetedcleanup/whole,
   semassumir sucessor.version maior. GenéricoR62 continua eventos/manifestos/cursors.
3. Receipttrigger marca antesdeletefontes e prova bijeção de todosV↔Keys, semextras/faltantes.
   Completehelper verifica coorte1..N e ausências portodosKeyIDs, preserva pendenteFiledeleted
   oupurgedFileausente, datas eirrevogabilidade. Não alterar outros guards/43audits/tabelas.
   Maintenance RC/fulltransitiveACCESS EXCLUSIVENOWAIT antesDDL; DOWNrecusa removedupload
   multi antesDDL, permite singular; restaurar3corpos/OIDs exatos, nãoperderKeys.
4. Root: domain/retention.py variantesupload contíguas, snapshotem infrastructure/persistence/
   retention.py aceita1..N provadas/âncoraV1; restoR62/locks/savepoints/preFence/factory/SQL
   orderinginalterados. Nenhum adapter ouwriter externo precisa novaassinatura. SQL+consumer
   publicados apenas juntos após críticos. Metadata/export/physical não mudam nestaUS41.
5. Fixture real knowledge_original_support.py opt-in para metadataVersionCount/publicationOrder,
   default1 mantémUS40. HTTPupload/TXTparser/workers/ChromaN→metadataREADY→publicações
   inclusiveordem1,3,2→wholearchive/cleanupzero→30dias. Embeddings externos determinísticos,
   semproviderreal. tests/integration/test_knowledge_metadata_original_retention.py e
   _migration.py seútil: conjuntoexato/1Filepurged/recibosmínimos;clockV1<File≤laterVersions;
   negativesmissing/gap/differentFile/foreignshare/forgedsuperseded/Psuccessor/targetedcleanup/
   wholeAck incerto/holdoverdue/lease/capture; semremoçãoparcial. FalhaCOMMITlógico/físico/
   cancel/retry/counts/oldwriters/RR/reader-export peloimpacto, semrepetirsuítesnãoafetadas.
6. Manutenção:3OIDs/backups/43audits e5funções0054nãoalteradasforaReceipt; UPpreserva
   fontes/bytes, DOWNsingularroundtrip eDOWNmultiantesDDL nosdoisestados. Adaptar teste
   histórico0054 para própria revisãoantes noDDL e restaurarhead preservandoprovas.
   Gatecomplementar único: legadoUS40/US17pertinente/arquitetura, Ruff/formato/mypy/deps,
   dev0055head/check/APIfria/CLIsreadonly, nenhumretentormutantedev. DocsBASE226 e
   convergeatélimpo; fechar sóUS41 e selecionarpróximo017elegível, sem parada por marco.

Pre/postConstitutionI mínimosreusados/semnovosobjetos;II domain/ports/factories claros;
III BASE147/225 efontespolíticas;IV escopo/fence/autoridadeatual;V SQLatômico/FSforaSQL/
locks/contagemcommit/deferred;VIprodutoresreais/limites/fakesexplicitos/gateproporcional.
SeisPASS,semexceção. Doisagentes;rootúnico testes/DB/checks/Git. Próximo tarefas/análise.


R88 implementado64c2633/gate2924b6d:89distintosPASS/zero skips,52integrações/27unit/10arch.
Domínio/snapshotcoorte,3OIDs/backupsexatos ehistóriapublicada completa confirmados. Model/
port/FS/CLI/43pares inalterados, single0054delegadoexato. Ruff/formato1066/mypy993/deps131/
dev0055/check/APIfria200/3CLIcoldhelp+statusreadonlyPASS,semretençãomutanteemdev.
DocsBASE226/T393 atualizados, gate reutilizado para docs. PróximoT394convergência/T395fecho.


## Plano US42 — vários originais exclusivos (R89)

TechnicalContext: Python3.12/PG17/SQLAlchemy/Alembic/Chroma/parser/LocalFileStorage existentes,
semdependência/provider novos. Raiz../src,../tests,../migrations;SDDgovernança.920obrigações
380FR/316AC/224SC/spec85b818a/BASE227. Orçamentos100versions e100itens porlote existentes;
30dias720h doWholeCleanupJob, nuncaTTLFile ou novaautoridade. ContratoR89 congela APIs.

1. Domínio/ports: Source4/Original6 inalterados, Snapshot.original_sources tuple substitui
   singular; Candidate3 eportget/Complete exigemFileID. remove recebe originals tuple,
   App cria cadaaggregate viafactory com mesmo now. ModelOriginal4 trocaPKdoc→file,
   mantémscopeFKs echeck, removeUQfile duplicada/índicesDocFile. Nenhumafundaçãoartificial:
   mudançasportativas econsumidores vão juntos nocore apóscríticos.
2. SQL0056_knowledge_multi_original/down0055: mesmos3OIDs/backups knowledge_0055_*, source
   set6campos porFile/primeiraVersionâncora. UmFile delega0055; plural sóretorna qualquer
   linha quando todosFileGroups contíguos/exclusivos/timestamps/hashes/Pchain/R62 são
   provados; markersparciais dosIntents ainda pending permitidos para inserir todoSet.
   Receiptmark comD/V/Jvivos prova todosIntents/markers e todasKeys. GlobalComplete valida
   todasirmãs pending/purged, fontes ausentes eKeyset, semrecursão. Outrosguards/43Audit
   inalterados. RC/fullNOWAITantesDDL, DOWNrecusa>1origemporDoc antesDDL, singlecompatível,
   restauraPK/UQ/índices/corpos/OIDssemDML; nãoeditarrevisões anteriores.
3. Logicalroot: snapshot comparaSources/DistinctFileIDs eâncoras exatas, ret/rev/job,
   mantémR62/safety epreFenceNOWAIT detodosFiles/Keys. Factorytuple→pendingReceipt/Keys→
   todosIntents/markers→Receiptremoved→deleteSQLtodo→todosFilesdeleted, rollbackintegral.
   Atualizar consumers/fakes/testesafetados, semaliases deestado duplicado.
4. Físicaauxiliar: repo get/finish/exactscope tenant/doc/file; CandidateorderDocFile e
   cursorpair; CompleteTenantfirst anteslowerNOWAIT, cleanforaSQL ecountscommit. CLIadiciona
   --after-file-id comDoc obrigatório/validaçãoantesDB, mantém fronteiraDoc-only. EOFreset
   evarreduras repetemfailed/busy semstarvation ou pular irmãs não tentadas. ResultJSON
   ambos cursors/contagensporFile/logs opacos; nenhumagendamento/FSnovo. RegistrarUser/
   Channelparents na composição e provar coldgraph semAPI.
5. Provascríticas: fixture_real suporta new_upload_versions porordinal eFileRecords/bytes
   porFile (defaultsUS40/41 preservados). HTTPupload→metadata→upload→metadata→READY/Pchain/
   wholecleanupChroma→30dias. Cobrircoorte/todosintents/Keys exatos, proteção sóFile2,
   failedCOMMITlógico/físico/cancel/FSseal/retry/twoCycles/oldwriters/RR/readers/exports,
   PK/FKs/3OIDs/backups/NOWAIT/recusaDOWNmultiecompatUS40/41/reset/coldmetadata.
   Testelote1/falhaFile1→File2→EOF→novaSweepFile1 verifica granularidade ecursor.
6. Gatecomplementarúnico porimpacto: US40/41single/R62/manual/File/reader/export/architecture,
   Ruff/formato/mypy src tests/deps/dev0056head/check/APIfria/3CLIhelp/statusreadonly. Não
   repetirfullrepo/docs gates nemretentormutantedev/providerreal/deploy. DocsBASE228;
   convergeatélimpo/fechar sóUS42 epróximo funcional017liberado, semparada por marco.

Coordenação:root SpecKit/domínio/ports/models/lógico/fixture/coretestes e integração;
SQLExtraalto só0056 e depois teste de manutenção; terceiroExtraalto justificado pela
frentefísicaindependente repo/case/composition/CLI/testeciclo. Auxiliares não checam/DB/Git.
Constitutionpré/pós I mínimos4semmapaduplicado;IIports/factories/camadasexplícitas;
III BASE147/227 efontes/limites;IVtenant/fence/admissõesatuais;VSQLtodoouum/FSforaTx/
countscommit/cursorsemperda;VIprodutoresreais/fakesexplicitos/gateproporcional. SeisPASS,
semexceção. Próximo tarefas/análise antes código0056.


R89 implementado em ebe483f e gate 4fe3374 confirmado: 110 testes distintos PASS,
57 PG/FS,43 domínio,dez arquitetura,zero skips. Todos os seis passos implementáveis
foram exercidos; Source/IntentSet, PKfile, cursor Doc/File e fronteiras de compatibilidade
confirmados. Ruff/formato1070,mypy996,deps131,dev0056/head/check/APIfria200 e três CLIs
help/statusreadonly PASS. Nenhuma correção funcional no complemento. BASE228 atualiza
as fontes; convergência T403 e fecho T404 pendentes. Gate reutilizado para documentação.


## Plano US43 — encaminhamento manual resolvido e notificação lida (R90)

TechnicalContext: Python3.12/PG17/SQLAlchemy/FastAPI/Alembic/pytest existentes, sem nova
biblioteca ou fornecedor. Raiz../src,../tests,../migrations; SDD governa o pacote017.
Spec0b8ab8f/BASE229,944obrigações390FR/324AC/230SC. Mesmo180dias4320h e lote1..100,
semretentor externo/agendamento. Pré-Constitution: seisprincípiosPASS, sem exceção.

1. Fundação: domain/handoff_retention.py HandoffContentRetirement5 UUID com factories,
   Source3 puro, port domain/ports/handoff_retention.py sources(t,c,epoch)/save. Reusar
   ConversationContentInvalid; lifecyclemap/unit invariantes. Publicar base não consumida
   antes core, semmodel/DDL/portativo alterado artificialmente. Nenhum UUID/data novo.
2. SQL0057_handoff_content_ret/down0056: Receipt5+Key4, backfill sóidentidades, PK tipada
   eUPSERT antiRR, trêsOIDs/backups exatos/5TRUNCATEguards conformecontratoR90. Source
   provaH/N/Event/Audit/clocks/modes/1..N e protegeAgentTurn FKforaRoot/outbox; helper puro.
   Protected troca sótrêscláusulas; Complete exige TODOS eventos no corte comreceipt exato,
   terminalhistorical não usaRoot atual/audit/role. Protocolopending→receipt/keys→legado
   M/I→N→H→reasonNULL→mark/deferred eâncoras imutáveisindependentesdeReceiptvisibilidade.
   ManutençãoRC/fullNOWAITantesDDL/DOWNhistoryantesDDL, restoOIDs/Audit0050/52intactos.
3. Runtime principal: infrastructure/persistence/handoff_retention{,_models}.py novo,
   projection/saveidempotente/restoremapping, composição injeta portobrigatório em
   application/use_cases/content_retention.py. Factories apósPendingEpoch; adapter
   content_retention.py retiraN/H e sóreasonEvent exatos viaReceipt, retornaIDsexatos e
   falha secontagemmuda; cleaning restoinalterado. Registrar models em migrations/env,
   composição standalone e tests/conftest.py/integration/conftest.py resetconjunto com
   cinco guards somente*_test. Atualizar fakes e consumidores do construtor semdefaults
   que silenciem integração. Snapshot/portdeconteúdo/CLI/contagens sem estado duplicado.
4. Leitores: presentation/query_router.py RC dependency antesJWT emGETnotifications e
   POSTread. DTO/no-store/recipientauthority/Tenantlock e retorno de ausência existentes.
   Testar visão atual após espera, tenant/recipient, RR e pósremoção; semrotasnovas.
5. Provas críticas: opt-in dehandoff em tests/integration/test_conversation_content_retention.py
   antesclose usando control/queries reais eClock, optionalassume e ACKpilotcancelled.
   Criar test_manual_handoff_content_retention.py e _migration.py; positivosdireto/assumed,
   180dias/fonte parcial/extra/nonmanual/readlate/reserva/capture/export/hold/AgentTurnFK,
   COMMITreal/concorrência/cancel/omissãoReceipt/oldwritersRR/forgedclock/âncorasfuturas,
   trêsOIDs/corpos/backups/guardreset/coldFK/NOWAIT/UPDOWN/backfill/recusaantesDDL. Root
   único executa críticos antes de push coeso; SQLauxiliar só0057 e depois _migration.py.
6. Gatecomplementarproporcional único: conteúdo32/33/35, cadastro36/38/guard0050, readers/
   notification/reservation/architecture pertinentes; Ruff/formato/mypy/deps/dev0057/check/
   APIfria/CLIstatusreadonly/coldFK. Nãofullrepo/retentormutantedev/providerreal. DocsBASE230
   eSpecKitconvergeatélimpo, fechar sóUS43 e selecionar próximo017elegível semparada por marco.

Pós-ConstitutionI Receipt5+Key4 justificadosporirreversibilidadeRR, semconteúdo/mapsprivados;
II domain/ports/factories/owners explícitos;III BASE147/229/limites;IV escopoautoridadeatual;
V atomicidade/mutex/Tenantfirst/lowerNOWAIT/rollback/deferred/countapóscommit;VIprodutores
reais/fakesLLMausente/gateproporcional. SeisPASS, semexceção/decisãoessencial. Doisagentes
root+SQL, nenhum terceiro necessário; parent serializaDB/checks/Git. Próximo tarefas/análise.


R90 implementado em298a952 e gate70f8050 confirmado.85distintosPASS/zero skips
(66PG/9domínio/10arquitetura),51críticos+34PGcomplementares; dezarquitetura reexecutados
após integração e não contados novamente. Seispassos implementáveis comprovados:
Receipt5/Key4/Source3, doisfluxos, trêsOIDs/backups/5guards/antiRR/atomicidade/readers.
Ruff1079/mypy1004/deps131/dev0057/head/check/APIfria200/3CLIreadonly/cold47FKPASS.
SemcorreçãoSQL no complemento. BASE230 documenta limites, T413–414 pendentes; gate
reutilizado para docs, semcertificar fornecedor, fiscal, backup ou IMP017completo.


## Plano US44 — cadastro após encaminhamento járetirado (R91)

TechnicalContext: Python3.12/PG17/SQLAlchemy/FastAPI/Alembic/pytest existentes. Raiz../src,
../tests,../migrations; SDD governa017. Specb47ba12/BASE231,968obrigações400FR/332AC/236SC.
Mesmo180dias4320h/lote1..100, sem novoagendamento/fornecedor. SeisprincípiospréPASS.

1. Freeze/análise: contracts/manual-handoff-contact-erasure.md defineR5+Key4/Erasure14/
   contadoresintactos, ummarkerprivado/convnullable,6OIDs/2helpers eordemsemciclos. Nenhum
   novoaggregate/port/Domain DTO, não criar foundationartificial antescore.
2. SQL0058_handoff_contact_erasure/down0057: Eventnullable+marker/XOR/FKscope/UQ, semDML,
   seisOIDs/backupscontact_handoff_0057_ exactos. Snapshotlibera sóHandoffterminal comR5/
   auditmanual canônica, restantesguardspreservados. Witnesspure eTransitionpure usados
   pelosdoisEventguards, Terminallive delegado/opaco independeRoot/audit/papel atuais.
   Remove mantém0050/52e insere reanchor2/3witnesses antesDELETEeventosrestantes/raízes.
   Completeness/counters/ledgers existentes bastam, semrecursão/novo estado. RC/NOWAITfull
   maintenance eDOWNmarker/RootNULLantesDDL; restaura6OIDs eobjetos próprios, sem perda.
3. Runtimeprincipal: models.pyConversationEventModel sóconvoptional/marker/constraints;
   mappers.py rejectsopaque viaConversationInvalid egeraapenaslive; export_data.pyfiltro
   Event.convNN antesProjection. SemDomain/port/CLI/case/presentation novos. RegistrarFKcold
   emcomposição/metadataseprecisar, preservarbothresets*_test jáincluemEvent/5guards.
4. Provascríticas: tests/integration/test_manual_handoff_contact_erasure.py e _migration.py
   comcontent_scopeopt-in+prepare/erase reais diretos/assumed, Root/R5/epoch/anchor/mínimos/
   auditype/rawbytes/clock180semnovaespera, protections/partial/cancel/COMMIT/twoCycles/
   lowerNOWAIT/markerextra/foreign/oldRR/oldSignedACK/newSIDnewIDs/export/factory. AuxiliarSQL
   podeescrever sómigrationtestapósSQLcongelado. AdaptartesteUS43protectedpara operação
   cadastral explícita eproteção desourceunknown; manterhistórico0057 eprovas source/OID.
   Críticos antespushcoesoSQL/model/reader, rootúnicoDB/checks/Git.
5. Gatecomplementarproporcional umavez: US36/38/43/callback/readers/exports/conversation
   control/reservas/arquitetura pertinentes, Ruff/formato/mypy/deps/dev0058/check/APIfria/
   CLIhelp+statusreadonly/cold. Reusarcríticos e não fullrepo por tarefa/docs. Nenhumretentor
   mutanteemdev/deploy/efeito pago/providerreal. DocumentosBASE232 eConvergeatélimpo.
6. Fechar sóUS44 e selecionar próximofuncional017 elegívelporSpecKit, preservandoD04,
   fiscal/reservasespecíficas/backup/FE/018G1. Gate nãoéaceiteintegral doIMP017.

PósConstitution I ummarker/mínimos reaproveitados,II domain/ports/owners preservados,
III BASE147/231/escopos oficiais,IV tenant/sujeito/autoridadeatual, V atomicidade/locks/
rollback/deferred/contagenscommit, VIprodutoresreais/limites/gateproporcional. SeisPASS,
semexceção. Doisagentes: SQLExtraalto só0058 depois_migrationtest; rootSpecKit/model/mapper/
export/testes e integração. Nenhumterceiro necessário. Próximo tarefas/análise antescódigo.


### US44 — resultado do planoR91, BASE232

Os passos de implementação e gate foram executados; documentação, convergência
e fechamento seguem T420–422.35críticos+58complementares=93distintos, sem repetição.
Os dois fluxos, múltiplos epochs completos, replay autenticado, ausência dos três
cadastros, witnesses opacos, JSON original e proteções foram provados em PG/HTTP real.
Ruff/formato1065, mypy1006,131dependências, dev0058/check/API200, quatro CLIs somente
leitura e291FK resolvidos a frio. Nenhum retentor mutante emdev nem efeito externo.
D04/fiscal/reservas específicas/backup/FE/018G1 e IMP017 parcial preservados.

US44 fechada emT422 após convergênciaef5899d confirmada e gate93. Próximo recorte: auditoria de encaminhamento após retirada cadastral, ainda em pesquisa antes de spec.


## Plano US45 — auditoria após encaminhamento e cadastro retirados (R92)

TechnicalContext: Python3.12/PG17/SQLAlchemy/Alembic/FastAPI/pytest e CLI atuais, Linux
monólitomodular. Raiz../src,../tests,../migrations; SDDgoverna017. Lote1..100/cursorUUID
e12mesescalendárioUTC existentes; nenhumnovo scheduler/efeitoexterno. Spec8f6f318 e
992obrigações/checklist16PASS. ConstitutionI–VI préPASS semexceções.

1. Freeze/análise contracts/manual-handoff-audit-retention.md:3OIDs/backupsexatos,
   helperProof2booleans/canonicalhistórico/parent_endedatual/JSONoriginal/semciclos,
   mínimos5+2+10/R5/Key4/Erasure/Eventinalterados. Não criar foundationartificial.
2. AuxiliarExtraalto SOMENTE migrations/versions/0059_handoff_audit_retention.py,
   down0058_handoff_contact_erasure; target44ºmanual, canonical/parentextensõesopacas
   com delegação43legadose ramosvivos. Helperpuro retorna0rowsparalegacy, 1false,false
   parafamilyunknown semfallback; ownAudit/Event/MemberUser/raw2ou1strings, unique
   decodedkeys/ambiguousRootCER/duplicatefact. Livehandoffimediato podehold semReceipt
   H/N/close; parentfalse atéCERcomplete. OpacoR91/ownoccurred<=assessment/ParentEnded
   erased<=assessment, canonical aceitaReceipt/holdrecordedantigo. Nãoexigirkeylive
   ououtrasAudits; nãochamarclassifiersouSource0057nohelper. RC/fullsupersetNOWAIT0058
   antesDDL,3backupscorpos/OIDspreservados/umhelper, semschema/DML. DOWNanyReceipt/Hold/
   retiredAuditKeyrecusaantesDDL, restaura3OIDs/remove4objetosprópriossemhistóriaapagada.
3. Principal criar tests/integration/test_manual_handoff_audit_retention.py usando
   optinManualHandoffScenario/content_scope/prepare+eraseUS44 reais e case/cycleaudit
   existentes. Fixture compartilhada test_conversation_content_retention.py recebe só
   opt-inManualHandoffScenario.close(defaultTrue) para holdantesclose/read real.
   Doisfluxos e açõeshand/assumed/closed,12meses/limite/leap/Rootliveprotegido
   mesmoaos12meses, holdmanualantesUS43/release/oldrecordedapósRootopaco/ownholdoverdue/
   actualrelease, outrosAuditsausentes eterminalR5/Epoch/CERintactos. RawJSONduplicado/
   escaped/nãostring/factmismatch/auto/ambiguous/foreign/currentroledisabled, COMMIT/
   cancel/2cycles/NOWAIT/retiredIDoldRR/restorenowtenant/semnovaPII, demais43origens.
   Auxiliar só_migrationtest apósSQLfreeze: catalogfull/corpos/3OIDs/zeroaltertable/
   NOWAIT2sentidos/DOWNReceiptouHoldouKeyantesDDL/UPDOWNfontesintactas. Isolar antigos
   testes0051/53naownrevision+finallyhead se necessário, semweakening/refazerprodutores.
   Testes/DB/migrations/Git serializadosroot, corecoeso sóapóscríticos.
4. Gatecomplementarproporcional único: auditoriaUS37/39/outros43, cadastroUS44/conteúdo/
   readers/holds/arquitetura afetados; Ruff/formato/mypy src tests/deps/dev0059/check/
   APIfria/CLIaudithelp+statusreadonly/coldregistration existente. Reusarcríticos,
   semfullrepo/docsrerun/providerreal/deploy/retentor mutanteemdev.
5. DocumentarBASE234 emREADME e seisfontesdocs/SDD atuais comresultado/provasmínimas/
   manuallivepreservado/12meses/oldholds/44pares/DOWNconservador/limites. Nenhumaceite
   integralIMP017/backup/provedor/fiscal/FE/018G1 presumido.
6. Converge read/append-onlyatélimpo, registrar/publicar/confirmarmain; fechar sóUS45 e
   prosseguir próximofuncional elegível porSpecKit. Não parar sóporconcluir incremento.

PósConstitution: I helperúnico/semnovosdados; II contratos/domainpuros/mesmosowners;
III BASE147/233/44ºestrito; IV tenantscope/autoridadeoperador/autoriahistórica; V mesmos
locks/atomicidade/deferred/contagenscommit; VIprodutoresPGreais/gateproporcional. SeisPASS,
nenhuma complexityexception/decisãoessencial. Doisagentes root+SQL; arquivosseparados,
rootúnicoDB/checks/Git. Plano nãoéimplementação0059. Próximo tarefas/análise.


### US45 — resultado do planoR92, BASE234

Implementação e gate concluídos:24críticos+47complementares=71distintos,54PG/HTTP/
7unit/10arquitetura, zero skips. Nenhuma correçãofuncionalSQL; testes históricos0051/
53 usam própria revisão, snapshots de todascolunasreais e restauraçãohead. Fixture
closeTrue porpadrão permanece; closeFalse opt-in comprovouholdantesread/close/R5 e
Receipt.recordedpréUS43 reconstituído apósRootopaco. Semalteração de API/Domain/ports/
case/CLI, tabela oufield; mínimos e43origens preservados. Convergência/fechoT429–430
pendentes; gate nãoéaceiteintegral017/backup/provedor/fiscal/FE/018G1.


### Correção de convergência F1 — FR386/ConstitutionIV, T431

AntesfechoUS45, usar _locked_reader_member existente em list_notifications e
mark_notification_read de application/use_cases/queries.py. RevalidaTenant, claimsJWT
auth_version/janela/status e vínculo atual depois da espera, semnovaautoridade/API.
Root tests/integration/test_handoff_retention_readers.py: JWTreal/PG/RCantesJWT/espera
observada/revogação/expiraçãoemGETPOST/semreadAtnegado, recipient/tenant epostretire
preservados. GETlineariza noTenant; cenário de corrida usa escritorprimeiro para que
a listaespereoretentor e veja vazio, sem aguardarretirada dentro do lock do leitor.
Doisagentesemarquivosdistintos, rootúnicoDB/checks/Git; permissões exigem críticos
antespush. Gate71SQL reutilizado e gatefocalreader/queriesunit/arquitetura +lint/tipos
conformeimpacto, semrepetirretençãoSQLinteira/docs. RepetirconvergeantesT430.

T431 executada:17focaisPASS (8PG/JWTreais+9APIcomfakes), semoverlapcom71SQL/
compatibilidade; união88distintos. Queries.py usahelperexistente emGETPOST semimports/
contratosnovos; POSTnãoadquireTenantduasvezes. Ruff/formato1068/mypy1008PASS. Devschema
0059/CLI/297FK e10arquiteturareutilizados, poisinalterados. RepetirT429antesT430.

US45 fechadaT430 apósconvergência150b939 confirmada. Gatefinal88distintos(71base+17
corretivaFR386), semrepetição deSQL. Próxima candidata: notificaçãoúnicalidaapósclose,
mesmos180dias; revalidaçãoJWT járesolvida emT431, não é pendência futura.


## Plano US46 — leitura tardia da notificação dirigida (R93)

TechnicalContext: Python3.12/PG17/Alembic/SQLAlchemy/FastAPI/pytest atuais, monólitomodular
Linux. Raiz../src,../tests,../migrations; SDDgoverna017. SourceTABLE3/R5/Key4/Erasure14
atuais,180dias4320h/lote1..100/CLIexistentes. Spec4f42ea2/BASE235/1016obrigações.
Constitutionpré I–VI PASS: nenhumanovaentidade/autoridade/prazo/efeitoexterno.

1. Freeze/análise: contracts/manual-handoff-late-read-retention.md fixaumOID/needle
   exato/retornoTABLE3 e alloutrasprovasinalteradas, clockassessment/pendingrecorded e
   DOWNconservador. Rootqueries.py/Domain/port/model/case/CLI não mudam; não criar
   fundaçãoartificial. MesmoAuthorityfenceT431/FR386ébaselinepreservada.
2. AuxiliarExtraalto criar SOMENTE migrations/versions/0060_handoff_late_notification.py
   down0059_handoff_audit_retention. Copiapg_get_functiondefexatahandoff_content_live_source
   (uuid,uuid,timestamptz)STABLE/TABLE3 parahandoff_content_0059_live_source. PublicOID
   preservado; únicaalteração body upperboundRoot.closed_at→assessment noneedleR93.
   Semschema/DML/outrosOIDs/helpers novos. RC/fullsupersetNOWAIT0059antesDDL. DOWNany
   R5/retiredHNkeyantesDDL, restaurafunctionbody/OID/dropbackupúnico, semhistóriaperdida.
3. Principal test_manual_handoff_late_read_retention.py comfixtureoptinManualScenario
   read_timingafterdireto/assumed: before180not_due→boundaryremoveall→US44→US45own12mo/
   R5/Epoch/CER/technicalwitnessválido. Unreadapós180protect→HTTPJWTrecipientPOSTreal
   marca→retireimediatosemreset. FutureRead/updatedmismatch/holdoverdue-release/reserva/
   capture/export/extraN/unknown/COMMIT-cancel/twocycles/oldRR conformeimpacto e reuse
   provasdeguardslegados. Sóretirarparamread-after-close do negativoheadUS43 em
   test_manual_handoff_content_retention.py; manterunread/broadcast/proteçõesintactos.
   Auxiliarmigrationtest apósSQLfreeze: oldSourceLate/protected→newSource3/timeunchanged,
   umOID/backup/fullcatalogrelations/triggers/UPDOWNsourceviva/RCfullNOWAIT eDOWNR5Key
   antesDDL/ownrevisionfinallyhead. Root serializatestes/DB/migrations/Git; corecoeso
   apóscríticos, nenhumarquivoappRuntimealteradosemnecessidade.
4. Gatecomplementarproporcional únicoUS43/44/45/readerJWT/arquitetura afetados;
   Ruff/formato/mypy src tests/deps/dev0060head/check/APIfria/CLIconteúdo-cadastro-audit
   help+statusreadonly/coldgraph. Reusarcríticos eSource/clockguardssemimpacto, sem
   fullrepo/docsrerun/retentor mutanteemdev/providerreal/deploy/efeitos pagos.
5. DocsBASE236 emREADME e seisdocs/SDD: leituraqualificaprova,nãonovaatividade/TTL;
   mínimos/epochs/cadastro/auditmantêmclocks, guardasforaescopo/limites/provasreais,
   DOWNconservador. Nãoanteciparconverge oufecho/IMP017/018G1/backup/fiscal/provedor.
6. Converge read/append-onlyatélimpo/publicarconfirmar; fechar sóUS46 e selecionar
   próximo017elegível porSpecKit, semparadapenaspormarco.

Constitutionpós: I umpredicate/OIDsemnovosdados,IIcontratos/domainpuros/ownersatuais,
III BASE147/235/limitesoficiais,IVrecipientTenantCurrentAuthT431,Vmesmoslocks/recheck/
deferred/atomicidade/countcommit,VI produtoresHTTP/PGreais/gateproporcional. SeisPASS/
nenhumaexceção oudecisãoessencial. Doisagentesroot+SQL, nenhumterceiro; rootúnicoDB/
checks/Git. Próximo tarefas/análise, nenhum0060implementado.


### US46 — resultado do planoR93, BASE236

18críticos+23complementares=41PG/HTTP distintosPASS/zero skips, nenhuma correção
funcionalSQL. Provasdeadline/cadastro/audit/read180+ eproteções/races/oldRR/migrações
confirmam o corte original; bodypúblicovariaúnico upperbound e OID/catálogo/tabelas
ficaminalterados. Semappimports/domain/model/portalterado: arquitetura do gate88
reutilizada, não recontada. Ruff/formato1071/mypy1010/deps131/dev0060/check/API200/
3CLIreadonly/297FKcoldPASS. T438–439 pendentes; limitesexternos e017parcial mantidos.

US46fechadaT439 apósconvergênciad5084a5 confirmada/gate41. Próxima candidata é fluxo manual real comassunção→liberação→fechamento, ainda em pesquisa antes de spec.


## Plano US47 — atendimento devolvido e encerrado (R94)

TechnicalContext Python3.12/PG17/Alembic/SQLAlchemy/FastAPI/pytest atuais, Linux,
monólitomodular; raiz../src,../tests,../migrations/SDDgoverna017. Mesmoslotes1..100/CLI/
180dias4320h/12mesesUTC. Spec625ebe7/BASE237/1040obrigações, nenhuma escolha essencial.
Constitutionpré I–VI PASS, semexceção. Contrato manual-handoff-release-retention.md
fixacincoOIDs/backups/umhelperpuro e únicaalteraçãoCHECKopaco.

1. Análise/freeze cobrefluxoreal1/2/3/4/5, HresolvidoRelease, autoriaClosedindependente,
   24novasobrigações, contextoscoponochamador/helperpuro, branches3/4delegados, clocks
   assessment/pendingrecordedfixo/R93, Sourceguardsliterais, terminalsemRoot/presençaAudit.
2. AuxiliarExtraaltoimplementa só0061_handoff_release_retention.py down0060: cincoOIDs
   existentespreservados/backupsexatos/umhelper, Sourcev5/terminal/witness4/eventguard/
   auditreleased conformecontrato; RCfullNOWAIT antesDDL/CHECKreleasedopaco/DOWNpreciso.
3. Principal ajustasóCHECKsubjectnoModel e mainPGtestsprodutoresreais, cenáriooptin de
   assume→release→close/earlylate/twoactors/US44witness4+count5/US45auditown12mo eirmã
   járetirada; guardasnegativas/clocks/hold/export/capture/reservation eCOMMIT/cancel/
   cycles/oldRR/crosstenant. Auxiliar migrationtestapósSQLfreeze. Root integra/serializa
   críticosantespushcore; históricoownrevision/finallyheadsóseafetado semrelaxarasserts.
4. GateúnicocomplementarimpactoUS43–46/readers/currentJWT/cadastro/audit/arquitetura;
   Ruff/formato/mypy/deps/dev0061/check/API3x200/3CLIhelpstatusreadonly/coldFK. Semfullrepo
   porrotina, mesmasprovasreutilizadassemrecontar/docssemrerun. Registrohonestoresultados.
5. DocsBASE238README+seisdocs eSDD explicamfluxo/mesmosprazos/provas/limites/DOWNhistória;
   nãoanteciparconvergência/fecho oucompletarIMP017. Principalcoordena/auxiliarDocsMédio.
6. Converge read/append-only; corrigirachadosforadoassessment erepetiratélimpo; publicar
   confirmar/fechar sóUS47/continuarpróximo017elegívelporSpecKit, semparadapormarco.

Constitutionpós Iumhelperjustificadosemdadosnovos,II domínio/ports/factoriesinalterados,
III fontesBASE147/237/limitespendentes,IVtenant/fenceclaims/identidadeshistóricas,
Vlocks/deferred/atomicidade/countpóscommit,VIprodutoresreaisPG/gateproporcional: seisPASS.
Doisagentescomfronteirasindependentes; rootúnicoDB/testes/checks/Git, nenhumterceiro.


### US47 — resultado do plano R94, BASE238

Os passos1–4 do plano foram executados, com core e gate publicados em
`060d8a0`/`bf563e0`. T445 documentou o resultado no passo5; o passo6, T446–447,
concluiu convergência5267dd6 e fechamentoUS47. Cinco OIDs preservados, um
helper puro e somente CHECK opaco ampliado;32críticos e26complementares aprovados,
58distintos/zero skips. Ruff/formato1074/mypy1012/deps131/dev0061/check/API200/3CLI
somente leitura/cold297FK aprovados. Sem correção funcional SQL ou alteração do domínio.
Prazos e comprovantes existentes mantidos. D04, conservação específica, backup externo,
frontend e IMP018/G1 continuam pendentes; esta evidência não conclui IMP017.


Próxima candidataUS48: assunção por membro autorizado distinto do destinatário;
control.assume preserva H.assigned/N.recipient e muda Root.assignee. Pesquisa readonly
concluída, nenhuma revisão0062 antesSpecKit; mesma política e limites externos.


## Plano US48 — outro membro assume, notificação permanece dirigida (R95)

TechnicalContext Python3.12/PG17/SQLAlchemy/Alembic/FastAPI/pytest atuais, Linux/monólito;
raiz../src,../tests,../migrations/SDDgoverna017. Lotes/CLI/180dias/12meses inalterados.
Speca3ba3c6/BASE239/1058obrigações, constitutionpré I–VI PASS/semexceção.

1. Análise/freeze de18novasobrigações/contratoR95: quatroOIDs/delegaçãofolhas/semciclo,
   doisassumers/targetoriginal/read,currentAuth/oldRR, mínimos/contagens/DOWNdetectável.
2. AuxiliarExtraalto SOMENTE0062_handoff_other_assumer.py down0061 conformecontrato:
   quatroOIDs/backupsexatos/functions-only/Source4+helper5+terminal+opaques, demais
   guardasliterais/RCfullNOWAIT/DOWNscopedhistoryNNantesDDL/legados3-4-5preservados.
3. Principal mainPGtestsprodutoresreais comassumerATTENDANTB/destinatárioA, v4/v5earlylate/
   due→content→CER3-4witnesscount4-5→ownAudit; JWTBnãolêmarcaN/Areadvencidosemreset,
   guards/atomic/cancel/cycles/oldRRconformeimpacto. Auxiliar migrationtestapósSQLfreeze.
   Críticosserializadosantespushcore; nenhumappRuntime/Domain/port/model/case/CLI novo.
4. Gatecomplementar únicoUS43–47/readers/arquiteturaafetados/Ruff/formato/mypy/deps/
   dev0062check/API3x200/3CLIreadonly/coldFK, semfullreporotina/docsrerun/retentorDev.
5. DocsBASE240README+seisdocs/SDDcomresultado/limites/prazos/4OIDs/0dados/maintenances,
   sóapósgate, semanteciparconvergência ouconclusãointegral017. Root+docsMédio.
6. Converge read/append-onlyatélimpo/corrigirfora/publicarconfirmar/fechar sóUS48/
   prosseguirpróximo017elegívelporSpecKit. RootúnicoDB/test/check/Git; default2agentes.

Constitutionpós IquatroOIDs/nenhumdado/helpernovo, II domínio/portsinalterados,
IIIBASE147/239/roadmap017/pendênciaspreservadas, IVtenant/recipient/claimsatuais,
Vmesmaatomic/deferred/locks/countcommit, VIintegraçãoPGreal/gateproporcional: seisPASS,
semexceção oudecisãoessencialnova. Próximo tarefas/análise, nenhum0062 ouaceiteUS48.


### US48 — resultado do plano R95, BASE240

Passos1–4 executados: análise, core6607c89 e gate328d1bf publicados e confirmados.
31críticos+12complementares=43PG/HTTP distintosPASS/zero skips, sem fix funcional SQL.
Dez provas de arquitetura da US47 reutilizadas, sem rerun ou recontagem, pois não há
alteração Python de runtime, modelo ou imports da aplicação. Ruff/formato1077/mypy1014/
deps131/dev0062/check/API200/3CLIreadonly/cold297FK aprovados. Quatro OIDs/backups e
mesmos mínimos; manutenção preserva legados3/4/5 e recusa nova história antes do DDL.
T453 documentou o passo5; T454–455, passo6, concluíram convergência1720f9e e fecho. Não conclui IMP017.


Próxima candidataUS49: manualsemalvo explícito/únicaNreal/origemconhecida, sem multiple
ouauto. Pesquisa readonly concluída, nenhuma0063 antesSpecKit; mesmos prazos e mínimos.


## Plano US49 — manual sem alvo, notificação própria e auditoria durável (R96)

TechnicalContext Python3.12/PG17/SQLAlchemy/Alembic/FastAPI/pytest atuais, Linux/monólito;
raiz../src,../tests,../migrations/SDDgoverna017. Mesmoslotes/CLI/180dias/12meses. Spec09a8e30/
BASE241/1076obrigações; constitutionpréI–VI PASS/semexceção oudecisãoessencialnova.

1. Análise/freeze18novasobrigações/contratoR96:6OIDs/zeroTableDDL-DML/dados/helpernovos,
   3flows/effectiveNrecipient/R93clocks/TargetNULL/typedrow/semciclo/auditvivoindependenteN,
   oldReceipt/Hold/ParentEndedfalseatéCER/DOWNduasorigens comold0062legadospreservados.
2. AuxiliarExtraalto criar SOMENTE0063_handoff_broadcast_retention.py down0062 conforme
   contrato:6OIDs/backups/sourcebranch3-4-5/terminal/opaq/helpertargetoptional/AuditCER/
   live-opaqrawshape1-2/dirigidosdelegados, guardasescopoallotherliteral. MaintenanceRC
   fullNOWAITbeforeDDL/DOWNR5ownEpochtargetNULLouAuditReceiptlivebroadcast/unknownkeys.
3. Principal mainPGtestsprodutoresreais3flows/readearlylate eassumerBsemnovanotificação,
   JWT/180→content→CER2-3-4witnesscount3-4-5→ownAudit12mo; AuditHoldimediatoRootopen/
   unread/semR5→realinboundNextra/oldrecordedcontinua válido/Sourceprotege eAuditparentfalse;
   casoseparadooldHoldreleased→retirement/CER/ownaudit mantémrecorded. Guards/atomic/
   cancel/cycles/oldRR conformeimpacto; auxiliar_migration.py sóapósSQLfreeze. Rootserializa
   críticosantespushcore, nenhumappRuntime/Domain/model/port/case/CLIchangeoufixturedefault.
4. GatecomplementarúnicoafetadosUS43–48/readers/arquiteturareuso/Ruff/formato/mypy/deps/
   dev0063check/API3x200/3CLIhelpstatusreadonly/coldFK. Semfullrepo/docsrerun/retentorDev.
5. DocsBASE242README+seisdocs/SDDresultado/provas/limites/DOWNhistória/própriosclocks,
   sóapósgate e semanteciparconvergência/fecho ouconcluir017. Root+docsMédio.
6. Converge read/append-onlyatélimpo/corrigirfora/publicarconfirmar/fechar sóUS49 e
   prosseguirpróximo017elegívelSpecKit. Default2agentes; rootúnicoDB/test/check/Git.

ConstitutionpósIseisOIDs/0dados-helpernovo,IIdomínio/portsinalterados,IIIfontesBASE147/241/
roadmap017,IVtenant/currentrecipientclaims,Vmesmalocksatomicdeferred/countcommit,
VIprodutoresPGreais/gateproporcional:seisPASS/semexceção. Próximo tarefas/análise, sem0063.


Refinamento de tarefas US49: o antigo negativo head de broadcastúnico é substituído
pela prova old0062protected→newSource no migrationtest. Remover sóesseparam/ID em
`tests/integration/test_manual_handoff_content_retention.py`, preservando unread e todas
asserções. Nenhumdefaultfixture oucomportamentoforaUS49 alterado.


### US49 — resultado do plano R96, BASE242

Passos1–4 executados: análise, core5e7c1ca e gate889c7c0 publicados e confirmados.
45críticos+13complementares=58PG/HTTP distintos com resultado finalPASS/zero skips.
Um teste inicial esperava rótulo protected para ParentEndedfalse; foi corrigido para
exigir SnapshotcanonicalTrue/notgrant_ended e retorno unknown, sem fix funcional SQL.
Reexecutado só o caso afetado junto aos novos, preservando os sete primeiros PASS.
Arquitetura10anterior reutilizada sem recontar, pois nenhum código Python da aplicação
mudou. Ruff/formato1080/mypy1016/deps131/dev0063/check/API200/3CLIreadonly/cold297FK PASS.
Seis OIDs/backups e mínimos existentes, DOWN por R5 e ReceiptAudit anterior, protegendo
história antes/depois do cadastro. T461 documentou passo5; T462–463, passo6, concluíram convergência8ac49de e fecho.
Não conclui IMP017 ou validação externa/fiscal/reserva específica/provider/backup.


Próxima candidataUS50: Noriginalunread emmanualterminal180dias, nos3históricosprovados,
semforjarread/TTL/novosdados. Pesquisa readonly concluída, nenhuma0064 antesSpecKit.


## Plano US50 — aviso interno ainda não lido de atendimento encerrado (R97)

TechnicalContext Python3.12/PG17/SQLAlchemy/Alembic/FastAPI/pytest atuais, Linux/monólito;
raiz../src,../tests,../migrations/SDDgoverna017, mesmoslotes/CLI/180dias/12meses. Spec447e49a/
BASE243/1094obrigações, constitutionpréI–VI PASS/semexceção ouescolhaessencialnova.

1. Análise/freeze18novasobrigações/contratoR97:Source1OID/READbackup/UNREADrealstrict/
   raw1-2targetmatch/scopemínimos/clockspreservados/0dados/helper/runtimechange/DOWNanyR5.
2. AuxiliarExtraalto SOMENTE0064_handoff_unread_notification.py down0063 conformecontrato,
   backupSource0063exato/publicOIDpreservado/READdelegate+unreadbodycomum3flows, todooutro
   predicateSourceguardliteral/RCfullNOWAIT/DOWNanyR5-retiredKeyantesDDL/functions-only.
3. Principal mainPG6variantesUnread→contentCERaudit/nofakeread/clock180, unknownupdated/
   protects/atomic/cancel/cycles/oldRR/foreignconformeimpacto; JWTUnreadPOSTwaitTenant→
   retirecommit→404/oldAuditHold→closeSEMread→CERrecordedpreservado. Adaptar3arquivos
   listadoscontrato comSourcepurepréread/clockincertonegativo, preservarasserçõesreais;
   auxiliar_migration.pyapósSQLfreeze. Rootserializacríticosantespushcore; semmodel/domain/
   port/case/CLI/runtime oufixturedefaultnovo. Old0063unreadprotectedprovadomigtest.
4. GateúnicocomplementarREADUS43–49/JWT/adaptações/arquiteturareuso/Ruff/formato/mypy/deps/
   dev0064check/API3x200/3CLIreadonly/coldFK. Semfullrepo/docsrerun/retentorDev/provedor.
5. DocsBASE244README+seisdocs/SDDresultado/limites/unreadnãoéread/mesmoprazo/DOWNconservador,
   sóapósgate; nãoanteciparconvergência ouconcluir017. Root+docsMédio.
6. Converge read/append-onlyatélimpo/corrigirfora/publicarconfirmar/fechar sóUS50 e
   prosseguirpróximo017elegívelSpecKit. Default2agentes/rootúnicoDB/test/check/Git.

ConstitutionpósIumOID0novodado-helper,IIcamadasinalteradas,IIIBASE147/243/017,
IVCurrentAuthrecipient/semfakeRead, Vatomic/deferred/locks/countcommit,
VIprovasPGreais/gateproporcional:seisPASS/semexceção. Próximo tarefas/análise, sem0064.


### US50 — resultado do plano R97, BASE244

Passos1–4 executados: análise, core6f1b539 e gateedf154b publicados e confirmados.
46críticos+16complementares=62PG/HTTP distintosPASS/zero skips/zero fix funcional SQL.
Um OID e backup exato, READ delegado e UNREAD estrito nos seis fluxos, sem leitura
fictícia ou campo adicional. Três regressões passaram a observar Source readonly
antes da leitura real ou a representar relógio incerto, conservando as verificações
de JWT, destinatário, linhas, relógio e atomicidade. Old0063protected demonstrado nas
migrations próprias; DOWN recusa todo R5/chave retirada, inclusive legado READ.
Arquitetura10anterior reutilizada sem recontar; Ruff/formato1083/mypy1018/deps131/
dev0064/check/API200/3CLIreadonly/cold297FK PASS. T469 documentou passo5; T470–471, passo6, concluíram convergência29e0811 e fecho. IMP017 permanece parcial e limites externos preservados.


US50 fechada apósconvergência29e0811 confirmada. Próximo recorte elegível pesquisado:
grupo de2..100notificações internas originais de um mesmo encaminhamento manual sem
alvo, nos três históricos terminais conhecidos. Estados READ/UNREAD íntegros e mistura,
mesmos180dias, prova de conjunto inteiro antes de qualquer chave/remoção. Nenhuma0065
antes de própria spec/plan/tasks/análise; não inclui avisos posteriores ou política nova.


## Plano US51 — grupo original de avisos à equipe (R98)

Spec43480fd/BASE245/checklist16PASS. Python3.12/PG17/SQLAlchemy/Alembic/FastAPI/pytest,
Linux/monólito existentes, raiz../src,../tests,../migrations; SDDgoverna017/main.
Contrato [manual-handoff-notification-sets.md](contracts/manual-handoff-notification-sets.md)
fixa delta8OIDs/2helpers específicos/PKnotification/3índices/3runtimefiles/fixtureoptin.
DomainR5cincoUUIDs/Source3/ports/usecaseloop/CER14/Key4/Epoch/Eventinalterados.

1.Análise readonly das24novasobrigações e freezeR98 antes0065: conjuntoRootOUH/2..100/
READUNREADmistos/3flows, completeness-before-key/Sourcesnãoencolhem/semciclo, fatosúnicos,
outboxqualquerirmão, DOWNglobaloldUQs/singlespreservados. Corrigirfora se necessário.
2.AuxiliarSQLExtraalto SOMENTE0065_handoff_notification_sets.py conformecontrato8backups/
2helpers/Sourcegroup/guards/terminal-witness/ProtectedOutbox/ContactRemoveDedup/AuditDedup/
PKUQindexes/RCNOWAIT/DOWNsemDML. Nenhumcheck/test/DB/Git/children peloauxiliar.
3.Root3runtimefiles/fixtureoptinmainPGpositivosreais+críticos group/partialkeysSQL/deferred/
clocks/refs/atomic/oldRR/JWT; auxiliar_migration.pyapósSQLfreeze; integrar/criticalgate antes
corepushcoeso, sem testes repetitivos por tarefa. Manterdefaults/singularasserções.
4.Gatecomplementarúnico focal/singular/oldAudit/8JWT/arquitetura echecksestáticos/deps/
dev0065normalUPcheck/API3x200/3CLIreadonly/coldFK. Limitesnãoequivalemprodução.
5.DocsBASE246README+seisdocs/SDDresultados/limites/8OIDs/2helpers/PK/5fields/grupointegral/
fatosúnicos/DOWNconservador sóapósgate. Root+docsMédio/fronteirasindependentes.
6.Converge read/append-only/corrigirfora/repetir/publicarconfirmar/fecharUS51/seguir017.

Constitutionpré/pósplanejamento I:helpersjustificadospeloproblema/semnovosdados;
II:Domainportsinalterados/3adaptersdonos;III:BASE147/245/017dependênciasliberadas;
IV:tenant/currentJWTrecipientsemalteração;V:coverage/deferred/locks/countcommit;
VI:PGreal/criticalantespush/complementoúnico/reuso. SeisPASS/semexceçãooudecisãoessencial.
Próximotarefas/análise; nenhum0065 ouaceiteUS51 nestaetapa.


### US51 — resultado do plano R98, BASE246

Passos1–4executados:análise/core5a515f8/gateda76bd1confirmados;59distintosfinalPASS,
49PG/HTTP+10arquitetura/zeroskips.8OIDsbackups+2helpers/5UUIDsPKnotification/3índices/
3runtimefiles, gruposoriginais2..100/provaexataRootOUHantesqualquerkey/retirada.
32críticos+27complementares, 2falhasdetestescorrigidassemfixSQL/reexecuçãosóafetados.
Ruff/formato1086/mypy1020/deps131/devtest0065/check/API200/3CLIreadonly/cold297FKPASS.
T477documentoupasso5;T478–479concluíramconvergênciad3a146d/fechoUS51. IMP017parcial/limitesexternosmantidos.


## Plano US52 — avisos posteriores com origem recebida (R99)

Spec736621d/BASE247/checklist16PASS. Python3.12/PG17/SQLAlchemy/Alembic/FastAPI/pytest,
Linux/monólito existentes; raiz../src/tests/migrations;SDDgoverna017/main.
Contrato [origemposterior](contracts/manual-handoff-late-notification-sets.md) fixa1OID/
1backup/functions-only/semappRuntime/helpernovo.3flowsbroadcast/2..100N/ao menos1original,
NlatecomM/I/Keycanônicos/processed=N.created/janelaH atéresolved; preservatodosR98contratos.

1.Análise readonly18novasobrigações/R99: não sóintervalo, received!=processed equeuedpréH,
wholeRootOUH/atleast1original/terminalR98semSourcecycle/5UUIDs eDOWNpluralindistinguível.
2.AuxiliarExtraalto somente0066_handoff_late_notification_sets.py down0065, Sourcebackup
exato/delegate/derivedbodycomprovaM/I/KporNlate; RCfullNOWAIT/DOWNanyplural-unknown-orphan
preDDL/singlescompatíveis. Nenhumoutroarquivo/check/test/DB/Git/children.
3.Root tests/integration/test_manual_handoff_late_notification_sets.py comprodutoresreais/
queued_before_handoffoptin emtest_conversation_content_retention.py/defaultsinalterados;
críticosclockorigem/3flows/atomic/JWT/oldRR/CERaudit, auxiliar_migration.pysóapósSQLfreeze.
Integrar/criticalgate antescorepushcoeso. NenhumappRuntime/Domain/port/case/modelchange.
4.Gatecomplementarúnico focaloriginal/single/oldAuditHoldopenNlate/8JWT/arquiteturareuso/
static/deps/dev0066UPcheck/API/3CLIreadonly/coldFK,semtestdocs/fullrepo/retentorDev.
5.DocsBASE248README+seisdocs/SDDprovas/limites/1OID/0novosdados/janelaprocessamentofatos/
clocksinalterados/DOWNplural-singlecompat sóapósgate. Root+docsMédio/fronteirasindependentes.
6.Converge read/append-only/corrigirfora/repetir/publicarconfirmar/fecharUS52/seguir017.

Constitutionpré/pósplanejamento I:1OID/0dadonovo;II:camadas-portsinalterados;
III:BASE147/247/017dependênciasliberadas;IV:tenant/currentJWTrecipientintactos;
V:coverage/deferred/locks/countcommit/R98;VI:PGreal/criticalantespush/complementoúnico.
SeisPASS/semexceçãooudecisãoessencial. Próximotarefas/análise,sem0066/aceiteUS52.


Refinamento tarefasUS52: negativoUS49oldAuditHoldrenotify tambémfechaH depoisliberarhold;
headR99permitiráorigemcanônica. AdaptarsóNlate.updateddivergente(unread/readNULLmantidos)
antesrechecarAudit,conservartodasasserçõesoldReceipt/hold/canonical/Sourceempty/retire
protected/rows/ParentEndedfalse/unknown/R5zero/removedNULL. Old0065canônicaprotectedown
migration, novoUS52oldAuditlatecanônica→contentCERauditpositive. Nenhumdefault alterado.


Refinamento técnico antes0066: filename0066_handoff_late_notification_sets.py mantido,
revisionID0066_handoff_late_notice_sets(29chars) dentrodoVARCHAR32alembic_version padrão.
SemALTERversiontable/novadependência/escopofuncional, down0065 intacto. MesmoR99freeze.


### US52 — resultado do plano R99, BASE248

Passos1–4executados/análise/coreb17660b/gatee0b7f9fconfirmados.42PG/HTTPPASS/zero skips,
25críticos+17complementares;collectionimportissueantescasosPGcorrigido/nenhumSQLfuncionalfix.
Source1OIDbackup0065/provadeM-I-K/Nlateoriginalmin1/2..100R98semoutrosdeltas.1negativohead
adaptadoantescódigo conformecontrato, assertionsintactas. QueuedbeforeHoptindefaultFalse.
Ruff/formato1089/mypy1022/deps131/devtest0066/check/API200/3CLIreadonly/cold297FKPASS,
arquitetura10US51reusadanãorecontada. T485documentoupasso5;T486–487concluíramconvergência4347fb7/fechoUS52.
IMP017parcial/limitesexternosmantidos; US53executorcoordenado explícito sópesquisa.


## Plano US53 — executor coordenado explícito (R100)

Specf86e147/BASE249/checklist16PASS. Python3.12/PG17/SQLAlchemy/asyncio/argparse/pytest
existentes, Linux/monólito; raiz../src/tests, SDDgoverna017/main. Contrato
[coordenação](contracts/coordinated-data-retention.md) fixa3runtimefiles/1unitauxAlto e1PGroot,
zeroSQL/migration/Domain/model/port/HTTP. Head0066/297FK mantidos; operadorlocaltrustedatual.

1.Análisereadonly18novasobrigações/R100:3cyclespúblicos/independentcursorsRAM/ordemsemouterTx/
failedStagecontinuaindependentesmasreporta/stopcancel/commitcounts/readonlystatus/noleak/
noautorun/novaPolicy. Corrigirforaantescódigo se necessário.
2.AuxiliarAlto SOMENTE composition/data_retention.py +tenancy/presentation/data_retention_cli.py
+rootentrydata_retention.py+tests/unit/test_data_retention.py, conformecontrato. Tipospuros
frozen para3cursors/resultado, semgenéricosouDataModelsnovos. Reusar3publiccycles/counts.
Nãoeditarciclosindividuais nemrodarcheck/test/DB/Git/children.
3.Roottests/integration/test_data_retention.py produtoresreais/gruposmanuais/r99 clockeligível,
3stagespipeline/restart/concurrency/postcontentCommitFailCadastro/cancelrollback/stop/
limitpages/hold/statusCLIreadonly/noPII. Integrar eexecutarcríticosantescorepushcoeso.
4.Complementofocalúnicoarquitetura10/unitCLIerrors-stop/estáticos/deps/devhead0066check/API/
4CLIshelpstatusreadonly/cold297FK. ReusarSQLUS52inalterado,semfullrepo/testdocs/mutatingdev.
5.DocsBASE250README+seisdocs/SDDcomandoexplícito/resultado/limites/3stagecursorsRAM/
commitcount/falhas/semFS-autorun-deploy-leaseglobal, root+docsMédio/fronteirasindependentes.
6.Converge read/append-only/corrigirfora/repetir/publicarconfirmar/fecharUS53/seguir017.

Constitutionpré/pósplanejamento I:3filesjustificadossemgenérico/lease/novodado;
II:compositionfronteiraentrepubliccycles/apresentaçãoemtenancy/Domainintacto;
III:BASE147/249/017liberados-sem018antecipado;IV:mesmosTenantlocks/trustedlocalauthority;
V:txpercandidate/countpósCOMMIT/cancelrollback/stop;VI:PGreal+unitcontrole/criticalantespush/
complementoúnico. SeisPASS/semexceçãooudecisãoessencial. Próximo tarefas/análise,semaceiteUS53.


### US53 — resultado do plano R100, BASE250

Passos1–4executados/análise/coree2e7f30/gate8d65ad4confirmados.40distintosPASS/0skips,
9PGreal+21unitcontroledublês+10arquitetura/semfuncionalfix.SQLUS52inalteradonãorepetido.
3runtimefiles/CLIexplicitruncontinuous-once-status/3publiccycles/typedcursorsRAMprivate/
independentprogress/stopcancel/queryfailurecounts/commitcount/semSQL-leaseglobal-autorun.
Ruff/formato1094/mypy1027/deps131/devtesthead0066/check/API200/4CLIreadonly/cold297FKPASS.
T493documentoupasso5;T494–495concluíramconvergênciaf8c8322/fechoUS53. IMP017parcial/limitesexternosmantidos;
história manualmaislongaUS54sópesquisa/semcódigo ouphaseadvance.


## Plano US54 — histórico manual inteiro, primeiro corte H (R101)

Specea092d9/BASE251/checklist16PASS. Python3.12/PG17/SQLAlchemy/Alembic/FastAPI/pytest
existentes, Linux/monólito; raiz../src/tests/migrations,SDDgoverna017/main. Contrato
[históriamanual](contracts/manual-handoff-history-retention.md) fixa12OIDs/backups+2helpers
puros/1CHECK/3infrafiles, nenhumcampo/DomainPortCaseProducerCLIHTTPnovo. Budgets100controls/
100N/primeirocorteH/S1H2…Cfinal,45ºAudittransfer/mínimosR5cincoUUIDsSource3mantidos.

1.Análisereadonly28novasobrigações/R101: reducerinteirosememitirprefixoparcial/AI-Wait-Human/
HoriginalTargetvsRootassignee/transferNroot-clock/dedup, reaberturanovoAIdequalquerclosedmode,
ScopebijectiveH-E/N/wholeEpochcoverageanteskey/typedopaque2..N/CERunique/auditprefixlive
semN/oldrecorded/shapeDOWN45Receipt e12OIDsneedles.BackgroundR100herdaSource, semautorun.
2.AuxSQLExtraalto somente0067_handoff_manual_history.py down0066, conformecontratohelper
reduce+raw/públicos12/checkonly/0DML/fullRCNOWAIT/DOWNporforma-preTReceipt; comunicar
inviabilidadedeABI/deltaextraantesdealterar. Nenhumoutroarquivo/test/check/DB/Git/children.
3.Root3infrafiles(handOffsourcesMultiPair/removeAllN-H-E/modelCk) ePGmainprodutoresreais/
transferclock-receiver/proofwholehistory/partialEpoch/metadata-clocks/atomic-oldRR-JWT/
ERAudit45comoldHeldbeforeR5. AuxmigrationtestapósSQLfreeze, rootintegra/cataloga/criticalgate
antescorepushcoeso (NÃOpousarDDLcríticaemmainsemPGprovas).
4.Complementofocalúnico legacyR99/coordinatorR100/JWT/architecture/static/deps/dev0067UP
check/API3x200/4CLIreadonly/coldFK. Reusarcríticos/semfullrepo/docsrerun/retentorDev.
5.DocsBASE252README+seisdocs/SDDprovas/limites/provaalgorítmica/45ºpar/12OIDs-2helpers/
0novoPII/coverageEpoch/CKopaq/DOWNporforma, sóapósgate. Root+docsMédio2ativos.
6.Converge read/append-only/corrigirfora/repetir/publicarconfirmar/fecharUS54/seguir017.

Constitutionpré/pósplanejamento I:helpersjustificadosantiDataLoss/semgenericengine-fields;
II:Domainportsproducersintactos/SQLverificaprova/infra3files;III:BASE147/251/017dependências
liberadas-semnovoTTL/phase;IV:Tenant/canonicalactor-recipient/currentJWT eSemcurrentRole
retroativo;V:Epochwholecoverage/RC-atomic-deferred-countcommit/oldRR;VI:PGreal+pureSQLinputs
claramenteseparados/criticalantespush/gatecomplementarúnico. SeisPASS/semexceçãooudecisão
essencial. Próximo tarefas/análise, nenhum0067/aceiteUS54.


Refinamento tarefasR101 antescódigo: DOWNpreR5ReceiptdeH>2tambémnovo, alémT45; comparar
oldProof66canonicalemReceipt.recorded_at paraAuditH/Tvivo. ParaR5opaqchamarWitnessbackup
EXATO(oldTerminalchamaWitnesspúblico), uniqueH/Eshape/checkantigo. ReduceremitezeroRows
sequalquerpasso inválido. PeerSQLreadonlyconfirmaABI12OIDs/2helpers semdeltaextra.


LimitehistóricoR101: Epochterminal valida prefixopróprioatéEpoch.ctrl,nãoRootctrlatual;
controleposteriornãoinvalidaevidência. CERnewshape foraocorte atualprotegeantesdeefeitos,
poiscomposiçãoentreHcutsexcluída. Legados66delegadospreservamCER/DeleteTailnãowitness sob
CERPENDING/RC, semabrirUPDATE/RR/mutaçãowitness. PGfocalprevine regressãodedatasetposterior.


### US54 — resultado do plano R101, BASE252

Passos 1–4 executados; análise `827dbb0`, core `031b782` e gate `1dbb47d` publicados e
confirmados. Doze OIDs/backups, dois auxiliares puros, CHECK único e três adaptadores
implementados, sem expansão de Domain/ports/casos/produtores/CLI/HTTP. Gate de 88 testes
distintos PASS, zero skips: 65 críticos e 23 complementares, incluindo 14 entradas
virtuais de função PG identificadas. Alias SQL corrigido após uma falha inicial, com
recuperação focal comprovada; nenhum desvio de ABI, DML, política ou fronteira.
Ruff/formato 1.097, mypy 1.029 e 131 dependências PASS. Dev/test em 0067 por Alembic
normal, check sem operações, API fria 200, quatro CLIs somente leitura e FKs frias 297.
T503 documentou o passo 5; T504–505 concluíram convergência `2c015fa` e fecho US54. Limites do
primeiro corte H/CER, D04, retenções específicas, backups, frontend e IMP-018/G1 mantidos.


## Plano US55 — coordenação de conhecimento e originais (R102)

Spec45f5f69/BASE253/checklist16PASS. Python3.12/PG17/SQLAlchemy/asyncio/argparse/Chroma/
LocalFileStorage/pytest existentes, Linux/monólito. Raiz ../src/tests; contexto017/main.
[Contrato](contracts/coordinated-knowledge-retention.md): três runtimefiles/1unitauxAlto/
1PGroot, sem migration/Domain/port/model/recibo/CLIindividual/HTTP novo. Head0067.

1. Analyze read-only22obrigações/R102: ordem lógico→físico, confirmação por etapa,
   cursor1D+2D/RAM, falhas independentes sem autorizar original novo, stop/cancel,
   SQL fora do I/O, status sem storage, saídas/exitcodes, mesma política e limites.
2. AuxiliarAlto: somente composition/knowledge_data_retention.py,
   knowledge/presentation/knowledge_data_retention_cli.py, pousada/knowledge_data_retention.py
   e tests/unit/test_knowledge_data_retention.py. Sem DB/test/check/Git/subagentes.
3. Principal: tests/integration/test_knowledge_data_retention.py com produtores reais
   PG/Chroma/localFS, dois originais, cursor/paginação, hold, dois coordenadores,
   COMMIT lógico e físico falhos, cancel após unlink, stop/CLI real. Integrar e executar
   críticos antes do push coeso; nenhum teste por método nem mudança dos retentores antigos.
4. Complemento focal proporcional único: US42 original/ciclo existente se necessário,
   arquitetura10, Ruff/formato/mypy/deps/dev0067currentcheck/API3x200/5CLIreadonly/coldFK.
   Reusar críticos, sem fullrepo/US54SQLrerun/testesdocs/retentorDev/deploy.
5. Docs BASE254: README+seisdocs/SDD, comando e resultado lógico/físico separados,
   recuperação, nenhum cron/leaseglobal/produção e mesmas pendências. Root+docsMédio.
6. Converge read/append-only, corrigir fora/repetir até limpo, publicar/confirmar,
   fechar somente US55 e seguir próximo IMP017 elegível. Não avançar fases bloqueadas.

Constitution pré/pós: I três arquivos específicos/reuso sem genericengine;
II composição com ciclos públicos/apresentação em knowledge/Domain puro;
III BASE147/253/IMP017 liberados sem nova política ou fase;
IV Tenantfences/receipts/isolamento e autoridade local existentes sem suporte mutante;
V transações por candidato, I/O foraSQL, confirmação durável e cancelamento propagado;
VI PG/Chroma/FS reais versus unitcontrole separados, críticos antespush/gate único.
Seis PASS, sem exceção ou decisão essencial pendente. Próximo tarefas/análise, sem código.


### US55 — resultado do plano R102, BASE254

Passos1–4 executados; análise `ab3468c`, core `2b488f2` e gate `5da645a` publicados e
confirmados. Três runtimefiles implementam a ABI prevista/cycles existentes, cursor1D+
2D emRAM, contagens somente por confirmação, falhas/stop/cancel e CLI explícita com
status sem storage. Gate47 distintos finalPASS/zero skips:24unit/13PGChromaFSHTTP/10arch,
com11integrações novas. Correção de expectativa do teste de hold sem funcionalfix.
Ruff/formato1102/mypy1034/deps131/devtesthead0067/checkzero/API200/5CLIreadonly/cold472-
398PASS. Aumento de models carregados não é DDL; retentores e schema antigos intactos.
T511 documentou passo5; T512–513 concluíram convergência `23fd76b` e fecho US55. Nenhum provedor,
produção, política específica ou fase futura presumidos.


## Plano US56 — cortes manuais sucessivos (R103)

Spec1a8c690/BASE255/checklist16PASS e refinamento de>=1novaMessage por corte antescódigo.
Python3.12/PG17/Alembic/SQLAlchemy/pytestexistentes, Linux/monólito;raiz../src/tests/migrations,
contexto017/main. [Contrato](contracts/manual-handoff-history-cuts.md) fixa3publicOIDs/
backup0067+1helpertipado,0DDLdeTabela/DML/camposDomainPortsCaseProdutorCLIHTTP. 0068 de25chars.

1. Analyze read-only22obrigações/R103/ABI3+1/DAGsemciclo/prefixos-owncut/notes-Epochbounds/
   clocksOldI-K-E/fullcurrentN/oldR5refsOutbox/NEW.removedAtbeforeStore/mixedCER-ownerunique/
   Audit45oldrecorded/DOWNmultiVsSingle. Corrigirfora antescódigo, nenhumaABIextraoculta.
2. AuxSQLExtraalto SOMENTE0068_handoff_history_cuts.py, contratoR103. Sourcebackupdelegate/
   cutMembershipprefixlimited/Terminal/Witnessownerfilter/RCNOWAITfull/DOWNpreDDLmulti
   elegacy67LIVE/OPAQUEbackupdireto, semhelperSource-EpochCompletecycles. Nenhumcheck/DB/Git.
3. RootmainPG test_manual_handoff_history_cuts.py com2–3cortes reais/nota-only/newinbound/
   tardios-transfer/currentproof/fullcoverage/180days/CERowner-Audit45/oldobservations/
   failures-cancel-concurrent-rr-jwt/unknownprotect. Adaptar sónegativoUS54explicitado,
   mantémassertionscomOutboxdesconhecido novoEvent, scenario67semOutboxprovadonamigração.
   AuxownmigrationtestapósSQLfreeze; rootintegra/críticosantespushcoeso. DomainCaseintactos.
4. Gatecomplementarúnico focal67/static/deps/dev0068UPnormalcheck/API3x200/5CLIreadonly/
   coldFK; arquiteturaUS55reutilizadaseSQL-only, semfullrepo/docsrerun/retentorDev/deploy.
5. DocsBASE256README+seisdocs/SDDresultado/limites/cortes-owners/oldclock/zeroPII/3OIDs1helper/
   DOWNmulti-refuse/singlecompat, root+docsMédioapósgate,semanteciparconverge/fecho.
6. Converge read/append-only/corrigirfora/repetiratélimpo/publicarconfirmar/fecharUS56/
   prosseguir017elegível, sem pular fases ou políticas externas.

Constitutionpré/pós:Ihelperúnico específico/reuso3provassemcamposnovos;
II Domain/ports/cases/produtores intactos/SQL validaevidência;III BASE147/255/017liberados,
semTTLnovo/fase;IV tenant-ownscope/currentJWT/oldRolesnãoanulamfato;V wholecurrentcoverage/
RCatomic-commitcounts/immutabilidadeprefix/oldRR/nowait;VI PGreal ecriticalantespush,
funçãoPGvirtualdistinta/gateúnicoproporcional. SeisPASS/semexceçãooudecisãoessencial.
Próximo tasks/análise,nenhum0068. H/N-onlysemnovaMessagepreservadopararecortepróprio.


## US56 — implementação e documentação BASE256

Core `3ee2d40` e gate `593fb28` publicados e confirmados. Dois/três cortes manuais
com nova Message ou nota por retirada são comprovados em0068; períodos e entidades
atuais preservados. Apenas Source/Terminal/Witness trocam corpo com mesmoOID, um helper
membership tipado, zero tabelaDDL/DML/novo campo ou mapa pessoal. Source só emite
fontes atuais, preserva prefixos concluídos e usa relógio histórico por K/I/epoch;
CER atribui cada controle2..N a um único epoch e mantém event_count original.
Auditoria conserva oldrecorded e aniversário próprio; hold vencido requer release.

39 testes executados distintos PASS/zero skips, dez de arquitetura US55 reutilizados,
Ruff/formato1105/mypy1036/deps131/devteste0068/checkzero/API3x200/5CLIreadonly/cold472e398.
DOWN recusa múltiplos cortes e permite singles0067 compatíveis antes de qualquer DDL.
[Contrato R103](contracts/manual-handoff-history-cuts.md) e [evidências](verification.md).
T520 registrou documentação; T521–522 concluíram convergência `b50150d` e fecho US56. IMP017 parcial; H/N-only sem nova
Message exige próximo recorte próprio. D04/conservação específica/backups/cópias
externas/frontend/018G1 preservados, sem produção certificada ou nova política.


US56 fechada após convergência `b50150d` publicada e confirmada.522tarefas concluídas,
gate39executadosPASS e10arquiteturaUS55reutilizados; sem repetir suítes para docs/fecho.
Próximo recorte elegível: H/N-only sem nova Message após corte H-bearing comprovado.
Precisará de própria spec/plan/tasks/análise antes de admitir epoch com zeroMessage e
fronteira por sequência+revisão, preservando180dias/12meses/provas/owner/anti-replay.
Não forçar nota, inventar política ou enfraquecer replay/destinatário de despacho,
conservação específica, efeitos de IA, backups/cópias externas, frontend ou018G1.


## Plano US57 — cortes sem nova Message (R104)

Speca386b75/BASE257/checklist16PASS, Python3.12/PG17/Alembic/SQLAlchemy/pytestatuais,
Linux/monólito/raiz../src/tests/migrations/contexto017/main. Contrato
[R104](contracts/manual-handoff-zero-message-cuts.md), sem dependência/decisão externa.

1. Analyze read-only22novasobrigações/Domainzero+flagSnapshot/4OIDs/2UQ1CK/parlexseq-ctrl/
   CompleteownR5não-vacuidade/ReadySource/Sourcepast/membershipmixedCER/oldI/DOWNexact68
   ecomposição positiva legada. Corrigirfora antescódigo; nenhumaABIextraoculta.
2. AuxSQLExtraalto SOMENTE0069_handoff_zero_msg_cuts.py, backups handoff_zero_0068_,
   4OIDs+3constraints e nenhumDML/helper/fieldnovo; zeroownR5/inventário/Sourceinteira;
   RCNOWAIT/DOWNrecusazerospermitepositivos68/legados67. Depoisfreeze auxownmigteste.
3. Root quatro arquivos runtimeespecificados/Domaincount0+Snapshothas_handoff_content
   falseDefault/Caseguards/adaptercoarsecandidates-counts-latestseqctrl/modelconstraints.
   Unitnovo/umaadaptação unitnegativa prevista, PGnovo com produtor semnota/rootonlyDB,
   reusarhelpers válidos. Zero repetido/mistopositivo/notas/processo-counts/180/CERAudit/
   partial-vacuity-atomic-cancel-rr-jwt-holds-reservas-export-outbox. Críticosantespush.
4. Gate complementar único focal68/67/capture/arquitetura10agoraexecutadas, estáticos/
   deps/dev69normalcheck/API3x200/5CLIreadonly/coldFK. Semfullrepo/docsrerun/mutaçãoDev.
5. DocsBASE258README+seisdocs/artefatosSDD resultado/limites/countzero nãoéausênciadeprova/
   própriosrecibos-counters-owners/nenhumaPII/4OIDs2UQ1CK/DOWNzerosrefusepositivecompat.
   AuxdocsMédioapósgate/rootSDD separados, semanteciparconverge/fecho.
6. Converge read/append-only/corrigirfora/repetiratélimpo/publicarconfirmar/fecharUS57/
   seguirpróximo017elegível preservando D04/fiscal-reservas/backups/FE/018G1/dispatch.

Constitutionpré/pós:I4funções eflagpura justificadas/nãonovaport-tabela-helpergenérico;
II Domainintestrito eportsatuais/flagpura/infraSQLprova;III BASE147/257 e017 liberados,
semnovoTTL/fase;IVtenant/autoridadeatual/readersJWTnãoviramautorizaçãohistórica;
VzeroexigeSourceinteira-NEWownR5/contagempóscommit/RC-CER-keysimutáveis/oldRR/NOWAIT;
VIcríticosPGantespush/funçãoPGvirtualdistinta/umgatecomplementar/arquiteturaatual.
SeisPASS/semexceção; próxima tarefas/análise, nenhuma0069/código ou nova política.


## US57 — implementação e documentação BASE258

Core `89d5c2d` e gate `d2a91af` publicados e confirmados.0069 admite cortes manuais
sem Message/nota após retirada anterior comprovada com conteúdo, seqigual/Ctrl↑,
com Source inteira e R5 terminal do próprioepoch. AusênciaM não autoriza recibo vazio.
Notas epositivo apószero mantêm seus limites; oldKeys/Inbox/R5 ficam imutáveis, CER
conserva owner único porEvent/epoch_countinclzero/semkeysinventadas e AuditownTTL.

4OIDsReadyCompleteSourceMember/backups68,duasUQsboundary+Ctrl eCHECKmessage>=0; quatro
runtimefiles/flagSnapshotpuraRAM defaultFalse/retryseqctrl/seleção-contagens. Nenhum
campo/tabela/helperSQL/portmethod/producer/CLI/HTTP novo. DOWNrecusazero/seqduplicada
antesDDL e permite múltiplos positivos68/legacy67compat usando provas exatas antigas.
57testes distintos executadosPASS0skip=19unit+28PGHTTP/mig+10arquitetura; Ruffformato1109/
mypy1039/deps131/devteste69/checkzero/API3x200/5CLIreadonly/cold472-398 PASS.
[Contrato R104](contracts/manual-handoff-zero-message-cuts.md) e [evidências](verification.md).
T530 documentou; convergência `3329844` e fecho US57 concluídos. D04/conservaçãoespecífica/backups/
cópiasexternas/FE/018G1/dispatchreplay/IAefeitos/IMP017parcial preservados.


US57 fechada após convergência `3329844` publicada e confirmada.532tarefas/1248obrigações,
gate57executadosPASS0skip/BASE258/head0069 preservados, sem repetir testespara texto.
Próximo recorte técnico elegível: conteúdo180dias de conversa fechada com turno
cancelled/context_changed, sem efeito gerado e entrada/resultado minimizados nos
dois marcos30dias. Retenção cadastral/receiptScope/replay de IA e destinatário de
despacho preservados, própria Spec Kit antes código. Não depende de escolher D04,
nem autoriza novo prazo, dadoPII, produção, backup/cópiaexterna oufase018G1.


## Plano US58 — conteúdo após cancelamento minimizado (R105)

Spec59cf5b2/BASE259/checklist16PASS, Python3.12/PG17/Alembic/SQLAlchemy/pytest/Chroma
atuais, Linux/monólito/raiz../src/tests/migrations/contexto017/main. [Contrato R105](contracts/cancelled-turn-conversation-content.md).
Nenhuma escolha deD04/efeito externo necessário; modelos/embeddings/gateway sintéticos
explicitamente distinguidos dePG/Chroma/worker/controles reais nos testes.

1. Analyze read-only22novasobrigações/3OIDs+helper+triggerfn2triggers/UQFK/model2/Handler
   prepareRC/coorteuniversal/context_changedclassificado/semtestemunhaAssumeobrigatória/
   clockmarkers-vsassessment/phaseA-D-Esemciclo/KguardRC-stalehistory/DOWNmissingM.
   Corrigirfora antescódigo, não transformar hipótese de estrutura em autorização.
2. AuxSQLExtraalto SOMENTE0070_cancelled_turn_content.py: backups turn_capture_0069_,
   OIDsCapture-Protected-LockSources ehelperstabletyped/bool, fntriggerinsertdelete-
   truncate. Full69+holdsNOWAITRC/0DML/UQKeyscope/FKTriggerM→K/semcoluna. Sourceprova
   InputResultado0/actualstoredT/scopeK-I-O próprios/effectsnone/holds/finite30clocks.
   Capture oldassociationISNOTTRUEcohort/Protectedfuturemarkers-clockexplicit/SourceLocks
   TurnsFORUPDATE. INSERTKlockprimeiro+RC+Mlive; DELETEretiredKeydeny/TruncateRC-keyprotect.
   DOWNmissingM-keyretired-unknownrefuse/restoreexact. Depoisfreezeauxownmigrationtest.
3. Rootaltera agents/infrastructure/persistence/pilot_models.py(conversations FKtargetK),
   conversations/infrastructure/persistence/content_retention_models.py(UQKeyt-root-id)
   eagents/infrastructure/pilot_handler.py(prepareConnectionRCantesqueryfactory); finishRR
   literal. Uma linha emtests/integration/conftest.py registra apenas resetdotrigger
   truncate no*_test, semdisable emcaso de negócio. NovoPGtest_cancelled_turn_content.py
   comPilotFlowfresco/signedwebhookopcional+inboxworker/prepare-generateRuntimeFakeassume-
   finish-workerOcancelled/closereal/retainTurn30/content180/receiptScope-preserved-CERprotected.
   Outra causa que tambémcontext_changed positiva, otrosreason/state/mixedcapture/partial
   markers/future/late200→201/Root-hold/reserva/export/turnhold-vencido/sourceLocks/atomic
   commitcancel/twocycles/replay-currentJWT/virtualbadscope/oldRRK1 eM2stalehistory.
   Nenhumunitnovo queespelheSQL; principalúnicoDB/test/check/Git.
4. OwnmigrationPG:3OIDs/ABIs/backups/new2FN2triggers/UQFKdelta/0DML/RCfullNOWAITboth/
   69protect→70eligible/DOWNmissingMaftercontentrefusebeforeDDL/legadosTurnMlive e69
   semcapture/dadosintactos/DOWNUP/finallyhead. Integrarcríticosantescorepushcoeso,
   não alterar outrosOIDs/guardsdeEvent/snapshots ou producer para fabricar elegibilidade.
5. Complementoúnicofocalturn-retention/pilotfinishRR/legado69/10arquitetura/static/deps/
   dev70normalUPcheck/API3x200/5CLIreadonly e coldFKtambémpilot-worker-turn. Semfullrepo/
   testdocs/retentorDev/provedorreal/pago/deploy. DocsBASE260README+seisdocs eSDDs,
   root+docsMédioseparadosapósgate, distinguir conteúdo apagado de cadastro preservado.
6. Converge read/append-only/corrigirfora/repetiratélimpo/publicarconfirmar/fecharUS58/
   continuar017elegível. PreservarD04/fiscal-financeiro-reservas/backups/FE/018G1/dispatchTo.

Constitutionpré/pós:Iprovaespecífica/3wrappers/reuso30-180semabstração/parsergenérico;
IIdomínios/ports/casespreservados/modelFK+preparaçãoisolation/composiçãofria existente;
IIIpolíticaBASE147/259/017liberados/semnova fase;IVcoorteown-scope/currentJWT-separado/
RCparanovacaptura semhistóriaretirada;VFKK/locks-nowait/receiptimmutable/phaseDAG/commit;
VIPGChroma reais vsRuntimeFake/criticalantespush/gateúnico/semprod. SeisPASS/semexceção.
Próximo tarefas/análise, nenhum0070/código/testeUS58 executado ou decisão essencial.


US58/T540 documentada em BASE260 após corebbed6eb e gate43 executadosPASS/zero skips.
Conteúdo180dias após cancelcontext_changed/2marcos30; coorte universal e proofsclock
explícito/canonicalMKIO/zeroefeitos. FKtriggerK/guardRCnovacaptura/finishRRpreservado;
receiptScope/cadastro/replay mantidos e CERprotegido. Dev/test0070/check0/API3x200/
5CLIreadonly/coldpilotworkerturn aprovados; D04/conservaçãoespecífica/backups/cópias
externas/FE/018G1/dispatchTo mantidos. T541convergência/T542fecho pendentes.


US58 fechada após convergência `258d98f` publicada/confirmada.542/542tarefas,
1270obrigações/gate43executadosPASSzero skips/BASE260/headdevteste0070. Sem repetir
suítespara texto. Próximo recorte: cadastro após coorte de turnos cancelcontext_changed
jáminimizada e conteúdo retirado, preservando mesmoT/id/prova/replay semScopecadastro.
Registros frios globais das composiçõesisoladas também exigem desenho e verificação
próprios. Própria spec→plan→tasks→analyze antes código; nãoédecisãoessencial de produto.
D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/dispatchTo permanecem.


## Plano US59 — cadastro após cancelamento minimizado (R106)

[Contrato congelado](contracts/cancelled-turn-contact-erasure.md). Python3.12/PG17/
SQLAlchemy/Alembic/FastAPI/pytest/Chroma atuais; specad61709/BASE261 liberada no017.
SemD04/fiscal/callbackTo/backup/produção/fase nova. Rootcoordena; SQLauxExtraalto só
migration, depois próprioarquivo de testes. Principal únicoDB/test/check/Git.

1. Analyze read-only22novas/1292inventário/6OIDs+2helpers2triggers/Scope10→8 semnovo
   campo, replayHoldFR140/RootNULLnãoéDomain eDAGpendingCER/oldRR/Down. Corrigirfora
   antescódigo. Manter todas obrigações anteriores nos seus escopos, nãoforçarheld.
2. Auxmigration0071_cancelled_turn_erasure.py/down0070, seisOIDs/backups exatos
   turn_erasure_0070_,2helpers e2triggersHold, nullableRoot/2CHECKs/FKestável. Helpers
   estructuraissemCurrentRole/Agent/Channelconfig/clockimplícito/SourceReadyComplete
   recursivos. OwnT/K/I/E/O/CER eclocksexplícitos, wholecohort, origens econtagens reais.
   Turn UPDATElive→opaqueantesO/E/K usandoOLDproven+pendingCER RC/exactdiff. Existing
   0050OutboxreanchorRoot→CERliteral; Audit/contadores/keys/retentores originaisintactos.
   Releasedholds irreversíveis: INSERTlockT→live, DELETEnega,TRUNCATERCantesleiturae
   negaqualquerhistórico, UPDATEbodylegacypreservado eparentlock. Full70NOWAIT/RC nos
   dois sentidos antesDDL/0DMLbackfill; DownRootNULLrefuse, vivemcomMretirada70compat.
3. RootmodelsAgentTurn nullableRoot+stableFK/2CKconstantes; mappernegaopaque antes
   ScopeTypeAdapter; PilotRepoget/by_trigger/listfiltraconvNN/saveopaqueconflictsem
   inserir; RetentionRepolocation/candidatesfiltraconvNN e métodoPort tipado para
   replayHoldliberadoopaqprovado. Holdcase fallbackapenasDeniedpreservaidempotência,
   Busy/Conflict jamaisviramreplay; não criaScopefake/novaauditoria/mutação/DTO/HTTP.
   Registroexplicito de modelsexistenteenv vai composition/persistence_models.py,
   reusado porenv/pilot_agents/turn_retention. Semimportsdeinfra entreconsumidores,
   semproviders/Settings/HTTP/I-O/scanner. ResetnovoTRUNCATEguard só*_test.
4. RootPG test_cancelled_turn_contact_erasure.py: producersUS58assume/pause e2+turnos,
   markers30/conteúdo180/CERcomprovada/mesmoTidentity-fieldsonlyRootScopechanged e
   0Root/Contact/CI; E/K/I/Oownopaques/usage/audits/releasedHoldpreserved, replaySID
   duplicateworker0 e novoSIDnovoRootsemhistóriaapagada, HTTPJWTget404/listomits/own
   scopes/currentrevocation, mapperfailclosed/repoSaveconflict/novoHoldDenied e
   replaycreate/releaseprimeirofatoreleasedsamerows/auditcount. Clockfutureinclusive/
   late200→201+CER/activeoverdue/unknownmixed/canonicalbadscope/reservaexport protegem;
   partialdeferredcommit/cancel/twocycles/oldRRturnrestore-holdInsert-unseenHoldTruncate/
   LocksT/H/DELETE-TRUNCATEprotect. VirtualPGinputnãoéprodutorreal. Freshpipeline,
   Runtime/embeddings/gatewayfakesexplicitamente, CorpusChroma/PG reais, semsignedHTTP
   a menos executado. Críticos deexclusão antescorepush, semfullreporepetida.
5. OwnmigrationtestsauxapósSQLfreeze:6OIDsABIs/backups/2helper2newtriggers/FK-CK-null
   exatos/0DML/fullRCNOWAITboth/70protect→71admit/Downopaque1–2refusebeforeDDL, compat
   aliveTcomMliveOUretirada70 elegados69manualCER/zeroCuts/R5imutáveis, finallyhead.
   Rootintegra/check/testserial/criticalbeforepush→complementoúnico(PGturnreplay/
   legado70/69/arch10/static/deps/dev71normalUPcheck/API3x200/CLIsreadonly/fullcold
   3composições semHTTP eimportregistrysemSettings/I-O). NãorodarretentorDev/provider.
6. DocsBASE262README+seisoficiais/SDDapósgate(root+docsMédioseparados), converge
   read/append-only/corrigirfora/repetiratélimpo/publicarconfirmar/fechoUS59/seguir017
   elegível. D04/fiscal-financeiro-reservasespecíficas/backups/FE/018G1/dispatchTo
   mantidos, backup/fornecedorrealnão comprovadospelostesteslocais.

Constitutionpré/pós:Iramoespecífico semmapa/framework/tabelanova; IIportpuroreadonly/
DomainUUIDvivo e composiçãoexplicita; IIIBASE147/261/017/main e gates; IVtenant/coorte/
origem/semPIIretroativo/RootNULLnão viraautoridade; VFKestável/RCNOWAIT/CERdeferred/
commit/replayHoldsemnovofato; VIPGreal/fakesclaros/criticalantespush/gateúnico/semprod.
SeisPASS/semexceção. Próximotasks/analyze, nenhuma0071/implementação/DB/testeUS59.


US59/T550 documentada BASE262 após corec273ce2/gatec111846 confirmados.42testes
DISTINTOSexecutadosPASSzero skips;dev-test0071/check0/API3x200/cincoCLIreadonly/cold
474-400-3x570FKs/87tabelas e registrysemSettingsconstruction-network-main PASS.
MesmoT/id/Scope8semRootContact/3cadastrosretirados comcoorteinteira jáminimizada e
conteúdoretirado; releasedHoldreplayFR140semnovofato/fallbackDeniedreadonly, Source
DAGclocks/OOreanchor0050/CERP14preservados. T551convergência/T552fecho pendentes;
D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/dispatchTo mantidos.


US59fechada apósconvergência `f62ebb2` publicada/confirmada.552/552tarefas/1292obrigações,
gate42executadosPASSzero skips/BASE262/head0071 e registryfull570/87tablespreservados,
semrepetirgatepor texto. Próximo técnico: conteúdo de respostas automáticas entregues/lidas, sem pedido ou encaminhamento,
minimização30/conteúdo180 eprova de transporte própria, Root/CI/callbackTo preservados.
Própria spec→plan→tasks→analyze antescódigo; nenhuma ABI nova congelada. D04/conservação
específica/backups/cópiasexternas/FE/018G1/dispatchTo mantidos, IMP017parcial.


## Plano US60 — resposta automática com transporte comprovado (R107)

Contrato [R107](contracts/agent-reply-conversation-content.md) congela4OIDs/3helpers/
1triggerfn+1trigger/FKoutput→K e protocoloA/A'/B/C/D/E antescódigo. Branchhumana literal,
3reasons conhecidos, ambosoriginais próprioE; histórico independente dehold/config atual
com impedimentos novos noProtected. Nenhum novo dadoPII/TTL/efeito/fase, D04 preservada.
1. Tasks e analyze readonly/hash:22novas/1314inventário/4OIDs/3helpers/DAG fases/ABI/Down.
2. AuxSQL0072 e depois migtests próprio; Root FKmodel/aliases/case/port-output-as_of/
   reader-state mínimo/novoPGtest semwriteralterado. Root serial DB/tests/Git.
3. Integrarbloco; críticos antescorepush sem fullrepo. Gatecomplementarúnico apropriado,
   legadoshumanos/cancel70-71/finishRR/arquitetura/static/mypy/deps/dev72UPcheck/API3x200/
   CLIreadonly/coldcompositions. Reusarcríticos, sem retentorDev/provedorreal/paid/deploy.
4. BASE264 README+6docs eSDD, docsauxMédioapósgate semconflitocomSQL; converge read-only/
   append-only, corrigirfora/repetiratélimpo/publicarconfirmarmain/fechoUS60 e seguir017.

Constitution pré/pós: I4wrappers específicos+reuso10campossemframework; IIports puros/
clockexplicit/nenhum crossinfra ouMessagefake; IIIBASE147/263/017/main e fasespreservadas;
IVcoorte/tenant/authatual/callbackTo/rootCIvivos; VownE/KlockNOWAIT/finishRR/deferredcommit/
prova imutável; VIPG-Chroma reais/fakesclaros/críticosantespush/complementoúnico.6PASS,
semexceção. Tasks/analyzeantesimplementação; nenhuma0072/teste/DB executados nesteplano.


US60/T560: corefb97501/gate87be706 publicados/confirmados,41distintosPASS0skip,
BASE264. Trêsfamíliasmodel_reply/policy_reply/model_availabilityread-only comdelivered/
read, 2marcos30 e180lastbusiness/transporte; input+output/Dretirados/Isealed. MesmoT/
Scope/Root/Contact/CI/R/K/E/outputstatus preservados. FKoutput→K/guardNOWAIT efinishRR/
4OIDs3helpers/DAGownpending-completed/readerClock confirmados; CER/To mantidos.
Ruff1136/mypy1046/deps131/devtest72UPcheck0/API3x200/5CLIreadonly/cold474400570x3PASS.
Model/embeddings/gatewayFAKES; callbacksautomáticosNormalizedUpdateport, JWTHTTP/PG/
Chroma/worker reaislocais, nãoHTTPsigned/provedorreal nessespositivos.560/562tarefas/
1314obrigações; convergênciaT561/fechoT562 ainda pendentes, IMP017parcial e decisões
D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/ToapósCER preservadas.


US60 fechada apósconvergência `e935d46` publicada/remotoconfirmada.562/562tarefas/
1314obrigações/gate41executadosPASS0skip/BASE264/headdevtest0072; semrepetirtestepara
texto. Próximoelegível: agrupar respostasautomáticascanceladas antesPOST/rejeitadas
sincronamente/falha-cancel porcallbackcanônico, mesmas3famílias sempedido/H, incerteza
protegida. Produtoresreaisidentificados; própria spec→plan→tasks→analyze antescódigo,
semABI0073congelada. D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/ToapósCER
preservados. Auditorias12meses deTcancelopaq são outra frenteelegívelposterior, não
uma autorizaçãoimplícita deexpurgarprovas. IMP017permaneceparcial; continuarautorizado.


## Plano US61 — desfechos negativos comprovados (R108)

[ContratoR108](contracts/agent-reply-terminal-content.md) congela8OIDs+1helper/3CKs/
2nullable, protocolo72/M-D-O-CB eDKretiredNULL→SIDNNvedado, 5runtimefiles puros.
1.Tasks/analyze read-only/hash22novas/1336inventário/8OIDs-leaf0049/NULLtruth-table/Down.
2.Aux0073SQLsemDB/test/Git;Root5runtimefiles(portsanterioresinalterados) ePGtests6positivos
  representativos/negativoscomriscoreal/oldRR-DK/cancel-atomicidade eownmigauxapósfreeze.
3.Rootintegra/criticalantescorepush; complementoúnicolegados72/finishRR/arquitetura/
  static-deps/dev73normalUPcheck/API3x200/5CLIreadonly/cold, semrepofull/retentorDev.
4.DocsBASE266apósgate rootSDD+docsMédio7oficiais separados; converge read/append-only/
  corrigirfora/repetiratélimpo/publicarconfirmar/fechoUS61/seguir017elegívelsemnovaaprovação.

Constitutionpré/pós: Ireuso10campos/8correçõesprecisas/1leafsemframework; IIfactorydomínio
explícita/portClockexistente/semMessagefake-crossinfra; IIIBASE147265/017/main/fases;
IVtenant/knownorigin/NoSIDnãoautorizacallback/currentJWT; VRCNOWAIT/retiredimmutability/
wholecohort/DAG/deferredcommit; VI6positivosrepresentativos/críticosantespush/gateúnico/
fakesexplícitos/semprod.6PASSsemexceção/clarificaçãoessencial. Tasks/analyzeantescódigo.


US61/T570: core98b2e0e/gate51e4268confirmados/BASE266/36distintosPASS0skip, devtest73.
3desfechosterminais nasfamíliasmodel-policy-availabilityreadonly semH/request,2marcos30/
180lastbusiness-transporte; retiram2M/D e selamI, preservamT-RootCI-Scope-RK-E/status.
SIDausentelegítimo/NãoEntrega/nullableR10semnovoPII, DKretiredSIDimmutable/8OIDs1helper/
3CK2nullables/provaNULLsafe-DAG/readerClockreal/callbackTo/CERprotegidos. Ruff1139/
mypy1048/deps131/devUPcheck0/API3x200/5CLIreadonly/cold474400570x3PASS. Model/embed/
gatewayFAKES;NormalizedUpdateportnãoHMACpositivosauto; PG-Chroma-worker-controle-JWT
reaislocais.570/572tarefas/1336obrigações; T571converge/T572fecho pendentes, IMP017
parcial/D04-fiscalfinanceiroreservas-backups-cópiasexternas-FE-018G1-ToapósCER mantidos.


US61fechada apósconvergência `6570248` publicada/remotoconfirmada.572/572tarefas/
1336obrigações/gate36PASS0skip/BASE266/devtest0073. Semrepetirtestesparadocs. Próximo
bloco próprio: auditoriasde minimização/criação-liberaçãoHoldTcancelopaqUS59/CERcomplete,
12mesesUTCdeCadaFato;3formascomprováveisjuntas, semalterarT/CER/H/I/O/K/E nemcronômetro.
CanonicalfatoédistintodeParentEnded/semCurrentRole/auditirmã oucontagensCERrecalculadas.
Próprias spec→plan→tasks→analyze antes0074/código. SemABI nova congelada; D04/fiscal/
financeiro/reservasespecíficas/backups/cópiasexternas/FE/018G1/ToapósCER mantidos. IMP017
parcial; continuidadeautorizada semnovaaprovação ouparadapormarco.


## Plano US62 — auditoria de turno opaco (R109)

[ContratoR109](contracts/opaque-turn-audit-retention.md) congela3OIDs1helper/45→48pares,
OwnAuditrawstored/2-5-2strings/ScopeT-H/CanonicalvsParentEnded/CERclockfixo/12mUTC.
1.Tasks/analyze readonly22novas/1358inventário/3OID1helper/livebeforemin+opaqueDAG/Down.
2.Aux0074SQLsomente, rootPGnewtestreusaUS59factos/H/AuditCaseexistentes; auxownmigtest
  apóssqfreeze. Nenhumruntimeportmetadata/helperfactorynovo. RootúnicoDB/test/Git.
3.Integrar/criticalantescorepush;complementoúnicolegados45audit/arquitetura/static-deps/
  dev74UPnormalcheck/API3x200/5CLIreadonly/cold, semfullrepo/retentorDev/fornecedorreal.
4.DocsBASE268apósgate rootSDD+docsMédioseparados; converge read/append-only/corrigirfora/
  repetir/publicarconfirmar/fechoUS62/seguir017elegívelsemparadapormarco.

Constitutionpré/pós: I3wrappers1helpersemframework-tabela-port; IIownershipexistingDomain/
SQLproofsemRuntimecrossinfra/producersemalteração; IIIBASE147267/017/main/fasesmantidas;
IVtenant/realoperatorlabel/currentauth-vsownhistory/ParentEndedexplicit; VlocksRCNOWAIT/
AuditKeymark-beforeDelete/closedfacts/deferred/commit/replayirreversível; VIPG-Chroma-real/
fakesclaros/boundedcriticalantespush/gateúnico/semprod.6PASSsemexceção/decisãoessencial.


US62/T579: coref5a708c/gate3da426fconfirmados/BASE268,18DISTINTOSexecutadosPASS0skip+
10arquiteturaUS61reutilizados(0src/testarchdelta).3familiasAuditOwnminT/Hcreate-release
45→48/12UTCcalmoCadaFato/Canonical≠ParentEnded-CERclockfixo/siblingsindependência,
T-H-CER-I-O-K-Eidem/releasedHoldFR140semnovofato/Downconservador.3OIDs1helper0runtime-
port-schema-novaPII, RootHistoryFactsomente. Ruff1142/mypy1050/deps131/devtest74check0/
API3x200/5CLIreadonly/cold474400570x3PASS.579/581tasks/1358obrigações;T580conveT581fecho
pendentes. Model/embed/gatewayfakes/PGChroma-worker-controlesreaislocais/InboxRepository
nãoHTTPsigned, D04-fiscalfinanceiroreservas-backups-cópiasexternas-FE-018G1-ToapósCER
mantidos; IMP017parcial/semproduçãovalidada.


US62fechadaapósconvergência `a23f38f` publicada/remotoconfirmada.581/581tarefas/1358
obrigações/18executadosPASS0skip+10archUS61reusados/BASE268/devtest74. Nenhumtesterepetido
paradocs. Próximorecortepróprio: cadastroapósrespostasNoSIDcomcancelpréPOST/rejecttipado,
3famíliassemH-request/2marcos30/conteúdojáretirado180; CERPexistente/Scope8/recibosmesmos
semPIIextra, SIDNNcontinuaprotegidoparaTo. PesquisaidentificoubarreirastécnicasnoSENDOO,
ordemEpoch→OO→K→R/guardsGettersReplay; própria spec→plan→tasks→analyze antes0075/código,
semABI congelada. D04/fiscalfinanceiroreservasespecíficas/backups-cópiasexternas/FE/
018G1/ToapósCERcomSID mantidos, IMP017parcial/continuarautorizado.


## Plano US63 — cadastro após resposta NoSID (R110)

[ContratoR110](contracts/no-sid-reply-erasure.md) congela9OIDs3helpers/nullableR-2CK-2FK,
DAGownpending-complete/Tcedo→E→OO→K→R/Scope8/7runtimefiles/typedboolPreparesemRootfake.
1.Tasks/analyze readonly22novas/1380inventário/ABI-microfases/DAG/Down/7metadata-runtime.
2.Aux0075SQL somente, root7runtimefiles+PGtestreusaUS61/59; auxownmigtestapósSQLfreeze.
3.Root integra/críticosantescorepush; complementoúnico legados73/71/74+arquitetura/static/
  deps/dev75UPnormalcheck/API3x200/5CLIreadonly/coldfull. SemretentorDev/providerreal/deploy.
4.DocsBASE270apósgate rootSDD+docsMédio7oficiais; converge read/append-only/corrigirfora/
  repetir/publicarconfirmarmain/fechoUS63/seguir017elegível sem parada por marco.

Constitutionpré/pós: I8correçõesprecisas2helpers+boolsemframework/agregadofictício;
IIportsUUIDboolpuros/mapperRootUUIDpreservado/semcrossinfra; IIIBASE147269/017/main/fases;
IVtenant/coorte/NoSIDnãoconcedeTo/SIDNNprotegido/currentauth; VRCNOWAIT/atomicidade/
phaseorder/deferred/replaysimutáveis; VIcríticosantespush/gateúnico/PGreal/fakesclaros.
6PASSsemexceção/decisãoessencialpendente noNoSID. Tasks/analyzeantescódigo.

## Verificação de preservação de reserva na suspensão

Reutilizar a confirmação manual por API e worker. Comparar reserva, itens e alocações em PostgreSQL antes e depois de persistir a suspensão pelo repositório de tenancy. Uma transação independente lê o resultado. A prova cobre o comportamento atual do backend e não antecipa a interface administrativa da IMP-024.

## Execução das simulações vinculada ao encerramento

Disponibilizar `python -m pousada.data_retention closures` no mesmo CLI local de operação. A consulta combina duas projeções SQL de metadados. Tenancy fornece os recibos vigentes em carência vencida. Agents fornece identificadores, relógios e indicador de hold de simulações com conteúdo pendente. A composição aplica o limite inclusivo de sete dias ao status e percorre os identificadores em lotes para que uma falha individual não monopolize a execução contínua.

Antes de cada escrita, bloquear o tenant e conferir novamente o recibo, a simulação e os relógios. Reutilizar o comando de retirada de agents, sua proteção por hold, sua auditoria e a transação por item. Verificar a operação em PostgreSQL com relógio controlado e pelo comando local de status. A execução de produção e a supervisão do processo pertencem à IMP-018. O estado global do encerramento e os contratos dos retentores existentes permanecem válidos.

## ZIP na fronteira da carência

Reutilizar a autorização, o consentimento vigente, os timers de exportação e o worker de limpeza. Conferir a carência no instante gravado para a reserva e para a publicação do artefato. O tenant já é serializado com a confirmação e a desistência. Verificar uma tentativa que cruza o limite durante as operações de banco e uma cópia disponibilizada no último instante permitido. Usar PostgreSQL, ZIP e armazenamento local reais, com relógio controlado.

## Evidência do retentor de turnos existente

Reutilizar o executor de turnos e as provas existentes no PostgreSQL. A comparação de registros de negócio deve reconhecer apenas as auditorias próprias da retirada e de seus impedimentos, incluindo as chaves ativas registradas pelo trigger de auditoria. A comparação integral usada para verificar rollback continua abrangendo todas as tabelas.

## Prazo pós-carência no retentor existente de conversas

Estender o comprovante de retirada de conteúdo com um vínculo opcional ao recibo de encerramento da mesma empresa. No prazo ordinário, o campo permanece vazio. Para um corte antecipado, PostgreSQL valida consentimento vigente, empresa em encerramento, instante de corte e carência vencida, tanto no relógio de avaliação quanto no banco. O vínculo fica imutável após inserção. O executor e as duas provas SQL de elegibilidade compartilham a mesma regra de data. Preservar todas as verificações atuais de fontes, impedimentos, reservas, identificação de despacho e repetição. A reversão de schema deve recusar históricos de retirada antecipada.

A entrega usa o retentor já invocado por `pousada.data_retention run`. Provar uma resposta entregue antes de 180 dias e um encerramento ainda reversível. Exercitar o caminho ordinário e o upgrade e downgrade na base dedicada.

## Descarte do encaminhamento automático no roteiro G1

Reproduzir a ausência de fonte confiável no worker, confirmar a entrega do aviso pelo canal simulado, fechar o atendimento pela operação da equipe e confirmar o encerramento da pousada pelo proprietário. Inventariar os campos que de fato contêm texto do hóspede antes do corte. O encaminhamento criado por esse produtor tem resumo fixo e notificação interna sem corpo. A pergunta, sua cópia de entrada e as mensagens de transporte precisam de prova própria.

Reutilizar o retentor de conversa, o comprovante de encerramento, as identidades de mensagens e a prova de despacho. Acrescentar somente a elegibilidade e a leitura terminal necessárias ao encaminhamento resolvido. O conteúdo deve sair em uma transação, com repetição segura e preservação do vínculo de destinatário em uso. A fronteira inclui os impedimentos, as capturas e a reserva do retentor atual. A prova local usará um atendimento representativo e um caso que ainda deve ser preservado.

## Entregas vinculadas às decisões de 27/11/2026

| Aceite do roadmap | Entrega e evidência mínima |
| --- | --- |
| Registros que devam ser retidos seguem a política | Reutilizar o encerramento confirmado pelo proprietário e os ciclos locais. Comparar em transações independentes a reserva histórica, os itens, as condições financeiras e os registros associados antes e após a execução vencida. Registrar separadamente as categorias sem produtor no backend do piloto. |
| Descarte deixa de fornecer conteúdo e cobre cópias relevantes | Para o envio encerrado com SID, manter a prova técnica do despacho no escopo da pousada, conta e conexão após a retirada cadastral. Validar o webhook assinado pela entrada normal, com repetição e divergência. O transporte não pode reconstituir dados do hóspede. |
| Encerramento aplica a política de descarte | Identificar explicitamente a versão publicada da FAQ aprovada, vinculá-la ao documento da pousada e verificar sua identidade antes da retirada. Reutilizar revogação de publicação, limpeza vetorial, retirada de texto e purga local com as proteções de uso e impedimentos. Verificar o resultado físico e a retomada. |

O ponto de chegada do bloco é demonstrar esses três resultados para o piloto. Qualquer ampliação exige evidência de impedimento de aceite ou de risco concreto. Os registros preservados aguardam a política definitiva já registrada como decisão futura.

Para o telefone que permanece no encaminhamento resolvido, reutilizar a prova de encerramento e de aviso entregue da 0077 e a conferência do SID sem telefone da 0078. Verificar a retirada pelo executor cadastral em uma transação, preservando o histórico técnico necessário e os impedimentos existentes. A prova usa o mesmo encaminhamento sem fonte fechado pela equipe, sem acrescentar modalidades ao piloto.

Para o acionamento automático, configurar no processo de retenção da pousada a tupla de tenant, documento e versão antes do vencimento. Em cada rodada, consultar o encerramento vigente e vencido na mesma pousada e reutilizar a autorização e o arquivamento da 0079. O worker normal continua responsável pela limpeza vetorial. Usar os recibos e a retomada já existentes. O reinício do processo supervisionado deve reutilizar a mesma configuração. A prova deve passar pela entrada normal da rodada antes e após a carência.
