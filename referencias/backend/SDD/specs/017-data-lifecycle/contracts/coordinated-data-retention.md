# US53 — executor coordenado explícito (R100)

Specf86e147/BASE249/1154obrigações. Backendna raizpai deSDD:src/tests. Head0066 permanece,
semSQL/migration/model/Domain/port/HTTP/autorun/configpersistida novos. Mesmo017/BASE147.

## Arquivos e fronteiras

AuxiliarAlto cria somente3runtimefiles e1unit:
- src/pousada/composition/data_retention.py: coordenação tipada dos três ciclos públicos;
- src/pousada/modules/tenancy/presentation/data_retention_cli.py: argparse/loop/status/signals;
- src/pousada/data_retention.py: entry python -m pousada.data_retention;
- tests/unit/test_data_retention.py: controle/stop/errors/cursors/CLIreadonly-invalid-output.
Root cria tests/integration/test_data_retention.py paraPGreal,integração/gates/docs/Git.
Semeditar3ciclosindividuais/CLIsexistentes; importar públicascompositioncontact/content/audit,
nunca infraestrutura deoutromódulo emapplication/presentation. Apresentaçãoemtenancy,
coordenaçãocomposition/recursosDatabaseCLI; não móduloRootpresentation/abstraçãogenérica.

## Rodada tipada e contagens

DataRetentionCursors: valor frozen com3UUID|None(content,contacts,audit), defaultNone/
repr=False porcampo; validar UUIDs ouNone. SóRAM, nãoexpor/serializar. NenhumDomainEntity.
DataRetentionCycleResult: frozen counts nomeadas por etapa comdict[str,int]|None, cursors
repr=False; None significa etapa nãoexecutada porstop, nunca éxito. Saída pública sócounts
(nãoasdictresult/cursors), nomescontent/contacts/audit. Campos de contagem de cada executor
mantidos, todosintnão negativos. Falha da busca/stage fora de per-candidatecatch vira
{"failed":1} na etapa e mantém seu cursor anterior; não levantar traceback/msg raw.

run_data_retention_cycle(sessions,clock,*,limit=100,cursors=...,stop=None) valida limite
estrito1..100 e3UUIDs ANTES qualqueroperação. Chama sequencialmente os três existentes:
run_conversation_content_retention_cycle→run_contact_erasure_cycle→
run_support_audit_retention_cycle. Cadaqual recebe seuafter_id/mesmolimit/stop.Clock e
sessionsfactoryexplícitos, nãoAsyncSessionpartilhada/outertransaction. Salvarafter_id
retornado de cadaetapa(se None EOFreiniciaautonomamenteno próximo ciclo). Não bloquear
cadastro/audit por cursorcontentaindanãochegouEOF. Nenhumcursorglobal oulease nova.

Antes de cada etapa verificarstop e retornar seminiciarposteriores seobservado. CancelledError
propaga, nãoécontado/suprimido comocandidatoFAILED; operações emcurso seguem seuscontexts
rollback/commitatuais. Exception de etapa/lista nãoimpedeetapaindependente seguinte, mas
counts.failed garante código1. Counters de retirada sóosretornadosdepoisCOMMIT doscycles;
coordenação não agrega removidos emtryantescommit. Stagefailposterior não desfaz anteriores.
Restartnova instânciacursorsNone; receipts/locks/deferred atuais garantemidempotência,
semdeclaração deum único cursor/distribuição global. NoSQL/triggers/bypasses/dadosnovos.

## CLI explícita e minimizada

python -m pousada.data_retention run [--once|--status] [--limit1..100], allow_abbrev=False.
Semflagonce/status run contínuo, mesmaespera operacional1segundointerrompível dosretentores
atuais; nãoéTTLe nãoiniciarautomaticamenteemmain/lifespan/serviço doambiente. Nãoadicionar
cron/deploy/provedor/routinebackground. --once roda1página por etapa, encerra0ou1(sefailed),
--status consulta três counts públicos emtransaçõesreadonly existentes, semciclo/handlers
mutantes; falhastatusreporta genérica/failed eexit1/semfalseSuccess. Nenhuma opçãooverride
prazo/impedimento/t/premissãoreceipt/FS. Comandosindividuais intactos.

Validar parser/limite/configuração antesDB ouefeitos; erroarg/config sai2genérico semvalores
recebidos/URL/password/settings. SIGINT/SIGTERM setamstop; removerhandlersinstalados e
fecharDatabase emfinallymesmofalha/cancel (usarfinally). ClockSystemClock/Settings e
Databaseexplicitamenteinstanciados naCLI. Falha operacional/finalfailedsinaliza1, sucesso0.
Loopcontínuo preservahad_failures conformeCLIsatuais e imprime counts porrodada emJSONflush,
semcursor/IDs/UUIDs/PII/rawexceptions. Não usarasdictcompcursors. configure_logging padrão
JsonLogFormatterjáignora event_id/conversation_idextra eExceptiontext, reuse sembypass;
nenhumlog deestado/cursor/evento contendoIDs. Nãoadicionarfiltroinfraantecipado.

Statushelpercoordenado sejustificado pode vivercomposition(data_retention_counts), retorna
mesmo3nomes/dictscontadores,catchstageerrorscomfailed/genéricoexitsemtraceback; semRuntime
novodependência. Entry3linhasimportmain, nenhumefeito naimportação/waitloop/Settings load.

## Provas críticas e trabalho paralelo

Root+umauxiliarAlto(Mediumsomentedocs;contextomínimoforknone), arquivosindependentes.
RootserializaDB/check/tests/Git, auxiliar nãorodachecks/test/DB/Git/children. Blocode4files
implementadojunto, semtestespormétodo. Gates críticos antespushnovoexecutor deexclusão.

Unitfocaisimportantes: ordem/independentcursors/EOFreset/listfailurekeepscursor+nextstages/
stoppreStage-betweens/cancelpropagation/1..100validationbeforeeffect, parserunknownvalues
redacted/invalidconfig, --once/continuousstop cleanup/--statusnoremove/JSONnocursors-ID.
Fakestipadosmonkeypatchsomenteparacontrole, semapresentarcomointegridadePG. Nãoespelhar
3cycles/nemcriarinfrafakegeneralizada. Testes puros reusam dataclasses dosresultados.

PGreal root comfixturesexistentessyntheticmanualClosed/grupooriginaloulate eClock atual:
1.cicloúnico clock>=12meseslatestEvent permitecontent→CER→Audit econtagenspósCOMMIT,
Root/Contact/CIausentes/typedkeys/R5terminal/Auditmínimos/ownclocksinalterados. Nova
instânciacursorsNone/replay não confirma denovo. Limit1rode várias páginas atécadaEOF
comprovarprogressomaisumaetapa(independentofcontentcursor).
2.doiscoordenadorescomsessõesindependentes/locksreais/mesmafactory, no máximoumcontent1/
contact1/Auditcadafato1, receipts únicos; nãoalegar exclusividade globalda varredura.
3.falhadecommit emcadastro(apóscontentconfirmado),retiradaCadastro0/fail1/Rootsaindavivos/
conteúdorecibosválidos, auditoriasHmanualprotegidasatéCER; retrysemtriggerfechaumaúnica.
4.cancel duringretiradacontentreal pausaafterSQLantescommit→rollbackall/cursorsprocess
voláteis; reboot/twocyclesidempotentes. Stop apóscontentcommit nãocomeçaCad/Audit,
retryprogride;usarhelperPGexistenteondeasserçõesnãoforemespecíficasdeoutroCLI.
5.holdreal ativo/capture/unknown(origem) nãoéultrapassado pelocoordenador,semcópiasapagadas
indevidamente. Consulta statusactualCLI comSettings/Clockdedicadosteste eDBreal, rows
inalteradas/saídaJSONsomentecontagens/semPIIIDs; --onceCLIreal contraDBdedicada semfakeCase
seproporcional. Nunca rodar--onceoucontínuo mutanteemdev/produção.

Gatecomplementarúnico: arquitetura10 poisnovacomposiçãocrossmodular, unitCLIerro/stop/status,
Ruff/formato/mypy src tests/deps/Alembicdevcurrent0066-checksemDDL/API3x200/3CLIsantigas+
novoCLIhelp/statusreadonly/coldFK297semHTTP(novacompositionimport). Reusarcríticos/SQLgates
US52inalterados;semfullrepo/docsrerun. SemnovaMigration ouchecksrodandoemparalelo peloaux.
DocsBASE250apósgate→convergeatélimpo→fechoUS53→017elegível. D04/fiscal/reservas específicas/
backup/FE/018G1/017parcial mantidos;nãochamarfluxointeiroouprodução completos.


## US53 — resultado local BASE250

Coree2e7f30/gate8d65ad4publicados/confirmados.40distintosPASS/zeroskips:9PGreal+21unit
controledublês+10arquitetura.30critical(23first15.76s/7restPG33.23s)+10arch4.69s; todosXMLs
PASSsemoverlap/failure/error/skip, zeroSQL/funcionalfix. Ajustesestáticospréteste sóimport
público.origemdiretanoPG e1formataçãounit. SQLUS52inalteradoreutilizado semrerun/recount.
Ruff/formato1094/mypy1027/deps131/headdevtest0066_handoff_late_notice_sets/checkzeroop/
API3x200/4CLIhelpstatusreadonly/cold297FKinclnovacompositionsemHTTPPASS.

Comando python -m pousada.data_retention run[--once|--status][--limit1..100], runcontínuo
sóapósinícioexplícito/espera1sinterruptível;3stagespúblicos/cursoresRAMindependentesEOF/
failedStagequery1keepcursor+nextindependent/stoppreStage/CancelledErrorpropaga/JSONcounts
only/sinaisfinallyDBclose/codes0-1-2. PGpipeline→contentCERaudit/restart/limit1/duascoorden.
countcommitunique/realCadCommitFailurepreservacontentRootR5ManualAuditatéCER/retry1/
cancelrollback/stopbetweenStages/hold/CLIstatusrowsiguais eonceDBdedicada. Unitcontrole
loop/sinais nãoédaemonprodvalidado. CursorsfrozenreprFalse/resultcountsprivateCursors não
serializados;novodadoemRAMapenas IDsjáexistentes, nenhumcampo/tabela/leasepersistida.
SemDDL/DomainPortModelHTTP/autorun/crontab/TTLnovo/FS/deploy/provider;comandosoriginaisiguais.
T494convergênciaf8c8322/T495fecho concluídos/IMP017parcial/D04-fiscal-reservas-backup-FE-018G1mantidos.
