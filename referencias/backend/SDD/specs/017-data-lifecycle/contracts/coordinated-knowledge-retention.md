# US55 — operação coordenada de conhecimento e originais (R102)

Spec `45f5f69`/BASE253: 500 FR/412 AC/292 SC = 1204 obrigações. Contexto017 e Git main;
implementação no backend pai de SDD, em src/tests. Core2b488f2/gate5da645a aprovados.
Python3.12/asyncio/argparse/SQLAlchemy/PG17/Chroma/local storage existentes, sem nova lib.

## Escopo e dependências

Uma operação local confiável explicitamente iniciada coordena somente dois ciclos
públicos existentes: retirada lógica de conhecimento e purga dos originais locais já
autorizados. Reusar `composition/knowledge_retention_execution.py` e
`composition/knowledge_original_retention.py`; elegibilidade de documentos, versões,
manifestos/chunks/vetores, 30 dias da retirada atual, holds/capturas/referências e
sealed storage permanecem. Não há API ou concessão de suporte para essa operação.
Nenhum novo Domain/port/model/schema/migration/recibo/lease global/fornecedor. CLIs
individuais e `pousada.data_retention` US53 permanecem nos contratos atuais. A nova
operação não retira outros arquivos nem chama limpeza de conhecimento no provedor.

Três runtime files novos somente:
- `src/pousada/composition/knowledge_data_retention.py`;
- `src/pousada/modules/knowledge/presentation/knowledge_data_retention_cli.py`;
- `src/pousada/knowledge_data_retention.py`.
Testes novos: unit `tests/unit/test_knowledge_data_retention.py` (controle com dublês)
e PG/Chroma/FS `tests/integration/test_knowledge_data_retention.py` (principal).
Se o cold import identificar pai FK ausente, registrar import de metadata apenas na
composição nova, sem importar HTTP; não alterar modelos por conveniência.

## ABI de composição

`KnowledgeDataRetentionCursors` frozen em RAM, com três campos UUID|None e reprFalse:
`knowledge`, `originals_document`, `originals_file`. Validar tipos e par físico
ambos presentes ou ambos ausentes. Estado padrão todoNone; nenhum cursor em output,
logs, settings, banco ou novo arquivo persistido. Reinício começa do início e usa
recibos existentes; não há exclusividade global da varredura.

`KnowledgeDataRetentionCounts = dict[str,dict[str,int]|None]`, duas chaves fixas:
`knowledge` e `originals`. None significa etapa não iniciada por parada.
`KnowledgeDataRetentionCycleResult` frozen: `counts` e `cursors` (reprFalse).
`validate_knowledge_data_retention_limit(limit)` aceita somente int estrito1..100,
rejeita bool e inválido antes de banco/storage/ciclos. Cursors inválidos ValueError
antes de qualquer efeito; nenhuma nova entidade de domínio para progresso de processo.

`run_knowledge_data_retention_cycle(sessions, originals:RetiredOriginalStorage, clock,
*,limit=100,cursors=None,stop=None)` executa nesta ordem:
1. `run_knowledge_retention_cycle(...,after_id=cursors.knowledge,stop=stop)`;
2. `run_knowledge_original_retention_cycle(sessions,originals,clock,
   after_document_id=...,after_file_id=...,stop=stop)`.
Não envolver em sessions.begin, lock, subprocesso ou transação global. Cada ciclo
conserva suas confirmações e retornos. Copiar counts sem contar de novo resultados;
physical `purged` significa confirmação posterior ao unlink e ao COMMIT, nunca só
arquivo ausente. A ausência física após falha continua pendente/recuperável.

Depois de sucesso de etapa, guardar somente seu próprio cursor; EOFNone físico é o
parNone. Se Exception escapa da etapa (p.ex. busca de candidatos), devolver
{"failed":1} para ela, manter seus cursores anteriores e tentar a etapa independente
seguinte salvo stop. Falha lógica não produz novos recibos autorizados, mas recibos
antigos válidos de outros documentos podem progredir no físico. Não capturar
CancelledError/BaseException: propagar, preservando commits anteriores. Conferir stop
antes de cada etapa; ciclos já conferem entre candidatos. Não normalizar clocks nem
escolher novo TTL. O ciclo lógico cuida de SQL; o físico já mantém SQL fechado durante
I/O e confirma depois, com fence/recibo existentes; coordenador não troca essa ordem.

`knowledge_data_retention_counts(sessions,clock)` consulta os dois contadores públicos,
sem receber/instanciar storage, chamar ciclos ou carregar conteúdo. Logical counts
são `KnowledgeRetentionCounts` de cinco inteiros; converter somente essa dataclass de
contagens para dict. Physical counts jádict. Capturar Exception por consulta mantendo
resultado independente e `failed:1` na falha; cancelamento propaga. Não asdict cursors.

## CLI explicitamente iniciada

`python -m pousada.knowledge_data_retention run [--once|--status] [--limit N] (N=1..100)`.
`run` sem flags começa loop explícito, espera assíncrona interrompível1s. Sem daemon,
autorun no app/import, scheduler persistente, produção ou instalação de serviço.
Help deve dizer que combina retirada de conhecimento e purga de originais locais já
autorizados. Operador local usa credenciais e file_root atuais, não caminho de arquivo
individual informado pelo usuário. Nenhum efeito em settings/import/--help.

Validar argumentos/limite antes de Settings/Database/storage, allow_abbrevFalse e
parser de erro genérico. Configuração ausente/inválida código2 sem valores secretos.
Status cria somente Database/Clock e consulta counts; não instanciar LocalFileStorage
nem tocar diretórios, seal, FS ou ciclos. `run` cria LocalFileStorage(settings.file_root)
apenas no ramo mutante explícito, usa publiccycles pela composição e fecha Database
em finally. SIGINT/SIGTERM setamstop, removem handlers instalados em finally. Cancelamento
não é engolido. Entry apenas importa main e chama sob `if __name__ == '__main__'`.

Saída stdout: um objetoJSON por rodada/status, só `knowledge`/`originals` e contagens,
None para etapa não iniciada. Nenhum cursor/ID/conteúdo/caminho/credencial/erro arbitrário.
Erros genéricos em stderr, configure_logging padrão com allowlist atual; logs existentes
podem conservar IDs técnicos permitidos (Tenant), nunca documento/file/cursor/storagekey
ou traceback. Não criar filtro genérico ou serializar settings/dataclass de progresso.
Código0 se encerra sem falha observada,1 se qualquer etapa/query temfailed ou Exception,
2 para uso/configuração inválidos. Loop mantém `had_failures` ao longo das rodadas,
mesmo com rodada posterior boa; --once e --status também refletem counts.failed.

## Provas críticas e cadência

Dois agentes no total: auxiliarAlto somente3runtimefiles+unit, rootPG/integrar/checks/
DB/Git; nenhum auxiliar testa, roda migração, altera banco, Git ou cria filhos.
Ciclos antigos inalterados; testes de controle não alegam integração. Unitfocais em
ordem, cursor1D/2D e EOF/reset, bounds antesefeito, falha de etapa/query, cancel/stop,
CLIonce/status/loopfailures/limpezahandlers/sanitização/configuração. Evitar espelhar
retentores antigos ou repetir suítes por tarefa.

PG/Chroma/FS reais pelo principal com `retired_upload` e
`MetadataScenario(versions=4,publish_order=(1,4),new_upload_versions=(1,3))`: HTTPupload/
publicação/arquivo/retirada, worker confirma cleanup, Chroma de teste limpa, clock30dias.
1. Uma rodada retira documento/conteúdo e confirma2originais; metadata/bytesausentes,
   recibos mínimos/purgedAt e comprovantes SQL válidos; replay/restart inertes.
2. Limit1 mostra lógico EOF independente de físico `(doc,file)`; páginas fecham ambos,
   nenhum salto ou confirmação duplicada. Dois coordenadores em sessões independentes
   contam uma confirmação por original sem reivindicar exclusividade global da busca.
3. COMMIT lógico falho real (constrainttrigger deferred de teste) deixa originais vivos,
   zero recibo novo autorizador/zero physicalpurged; retry confirma. Cobrir progresso de
   recibos antigos independentes quando houver fixture simples sem novo produtorfake.
4. Falha COMMIT físico depois do unlink mantém recibo pending e countpurged0; retry
   idempotente com arquivo ausente confirma, nunca regenera. Cancelamento após unlink/
   antes confirmação também permite recuperação. Verificar I/O sem SQL aberto com
   instrumentação de teste que observe transações reais, sem mudar contrato de storage.
5. Hold real ou pendência existente conserva todas cópias. Stop após commit lógico
   deixa físicos pendentes, não inicia storage, restart fecha. CLIreal status sem
   FS/SQLmutante e once com configuração sintética/clockrealcase; nenhuma mutação dev.

Complemento único proporcional: regressão focal US42 paginação/confirmação/cancelamento
original + US53 coordenador antigo se impacto concreto, arquitetura10/estáticos/deps/
Alembicdev0067current-check/API3x200/5CLIhelpstatusreadonly/coldFKsemHTTP. Não repetir
migrationSQL/US54inteira se corpos imutáveis. Nunca retentor mutante em dev/produção,
provider/paid/cópiaexterna. Gatecrítico antespushcoeso do novo executor de exclusão.
DocsBASE254apósgate → converge read/append-only/corrigirfora atélimpo → fechoUS55 →017.
D04/fiscal/reservas específicas/backups/FE/IMP018G1/017parcial mantidos.


## Resultado da implementação — 26/11/2026

Core `2b488f2` e gate `5da645a` publicados e confirmados. Três runtimefiles previstos,
sem mudança de ciclos individuais, Domain/ports/casos/produtores/schema ou HTTP. Gate
final de47 testes distintos PASS/zero skips:24 unitários com dublês,13 integrações
PG/Chroma/FS/HTTP e10arquitetura. Onze integrações são novas; embeddings determinísticos,
falhas injetadas, storage/SQL/Chroma/upload/worker reais. O teste de hold ajustou uma
expectativa incorreta de seleção; asserções de preservação e release permaneceram e
nenhum código funcional foi alterado por essa falha. XML parcial e recuperação estão
registrados em [verification](../verification.md).

Ruff/formato1102/mypy1034/deps131, dev/test0067 semDDL/checkzero/APIfria200/cincoCLIs
help-statusreadonly PASS. Metadatafriaresolve472FKscombinadas/398isoladas existentes,
sem novo esquema ou importação de HTTP. BASE254 documentada; convergência `23fd76b` e
fecho US55 concluídos. Prazos, autoridades, suportereadonly, produção/provedor/backups e
IMP018G1/017parcial mantêm as fronteiras deste contrato.
