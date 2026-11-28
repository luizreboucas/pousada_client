# US56 — composição de cortes manuais completos (R103)

Spec1a8c690/BASE255, refinamento de nova mensagem/nota no plano.508FR/420AC/298SC=1226.
Contexto017, Gitmain, raiz../src/tests/migrations. Core0068 implementado3ee2d40/gate593fb28.
Python3.12/PG17/Alembic/SQLAlchemy/pytest atuais, nenhuma nova dependência.

## Fronteira funcional e restrição do consumidor existente

História começaS1AI/H2manual e contém apenas controles já admitidos por R101; até100
controles no total e1..100Npor corte. Dois ou mais cortes H-bearing completos na mesma
Root, após reabertura em NOVOmodoAI e novoHmanual. Cada novo corte contém ao menos
uma Message (inbound ou nota interna); não exigir inbound nem criar nota artificial.
RetainConversationContent retorna empty/already_removed sem mensagens e DomainEpoch
exige message_count>=1: H/N-only fica preservado fora deste recorte. Sem modificar
Domain/port/case/model/CLI/producer/HTTP nem relaxar CHECK para suportar zeroM.

Todos os epochs de conteúdo têm through_sequence crescente. Ctrl é não decrescente;
nota-only pode conservar Ctrl, não recebe testemunha. Cortes H-bearing têm Ctrl
estritamente crescente; cada faixa depois da anterior contém novaHmanual e termina
CLOSED/semHativa. ÚltimoH-bearingCtrl deve ser currentRoot.ctrl para CERnova; notas
posteriores no mesmo Ctrl podem estar em outros epochs completos. Controle posterior
sem novo corte H completo permanece protegido. Preservar todas rotas legadas0067,
inclusive tailcleanup antigo/note-only. Mesmos180dias/12calmesesUTC; sem novaPII/mapaRoot.

## Delta congelado: três OIDs e um helper

Arquivo `migrations/versions/0068_handoff_history_cuts.py`, revision
`0068_handoff_history_cuts` (25chars), down `0067_handoff_manual_history`.
Backups exatos prefixo `handoff_cuts_0067_`, preservar OID/assinatura/retorno/volatilidade:
1. `handoff_content_live_source(uuid,uuid,timestamptz)` STABLE PLPGSQL,
   TABLE(handoff_id uuid,notification_id uuid,event_id uuid).
2. `handoff_content_receipt_is_terminal(handoff_content_retirements,
   conversation_retention_epochs)` STABLE SQL/bool.
3. `contact_handoff_opaque_witnesses(handoff_content_retirements,
   conversation_retention_epochs,uuid)` STABLE PLPGSQL/TABLE(event_id uuid).
Novohelper único: `handoff_history_cut_membership(evidence conversation_retention_epochs,
moving_conversation uuid)` STABLE SQL,
TABLE(event_id uuid,control_version integer,owner_epoch_id uuid).
Sem novo compositeTYPE/tabela/coluna/CHECK/FK/índice/schemaData/trigger/DDLdeTabela/DML/
backfill. Declarações públicas e helper não duplicam conteúdo privado.

Funções group_covers_sources/group_is_absent, R5/Event/Identity/Source/TRUNCATE guards,
EpochComplete/lock_sources/Protected, CERsnapshot/SubjectField/remove/reanchor e Audit45
permanecem com corpos literais. SubjectField só autoriza remapeamento de entity_id;
ownerexato do Event é responsabilidade de Witness. Dois helpers puros0067/reducer/raw
reusados, mesmosR5fiveUUIDs/PKN/Source3. Se delta adicional inevitável, comunicar/refinar
artefatos ANTES de editar fora dos três OIDs, não esconder desvio de contrato.

## Prova de cortes sem ciclos

`handoff_history_cut_membership` só devolve linhas depois de validar todo o prefixo
próprio, zeroRows se inválido. Não chama Source, Snapshot, EpochComplete ou Terminal/
Witness público. Usa relações, `group_is_absent` e reducer0067. Nenhum clock implícito,
Role atual, Audit mutable ou conteúdo eliminado entra como autoridade.

Live: sujeitoRootNN/erasedSubjectNULL, tenant próprio, epoch real e prefixo até seu
control_version/through_sequence. Não olhar noteepoch FUTURO de Ctrligual e seqmaior
nem invalidar epoch concluído por controle legítimo posterior. Conferir clocks finitos,
ordem/data/contagens/limites de todos epochs incluídos, R5bijetivoH↔E/Nunique por epoch,
keysretired/ausência globalH-N de cada grupo, H reasonsNULL e R5próprios por faixa.
Escolher predecessorH-bearing REAL mais recente, não procurar algum válido pulando um
inválido. PrefixoEvent1..cut.ctrl, reducerrequire_startedtrue. Cada limiteH-bearing é
CLOSED/semHativa. Faixaowner=(CtrlH-bearinganterior,ownCtrl], anterior inicial1, só2..N.
TodaH dessa faixa deve ter R5desseowner, todoR5 pertence à faixa. Cada faixa≥1H; notas
sem novaH/control não criam owner. H/E/Nnão podem migrar para outro epoch/tenant.

EpochComplete(NEW) no BEFORE fechamento recebe removed_at preenchido antes de a linha
persistida deixar pending. Livehelper deve aceitar somente essa diferença coerente
removed_atNULL→finite>=recorded com todosdemaiscampos exatos, além de linha exata normal;
não exigir igualdade byte a byte nesse instante. Nenhum dado imutável/cut/count muda.
R5pending novo pertence somente ao corte atual e não é prefixo anterior concluído.

Opaque/CERPENDING: epoch persistido EXATO, RootNULL e âncoraCER própria. Combinar Events
já opacos com os ainda vivos do movingRoot exato durante BEFOREreanchor. Uma ocorrência
por Event/controlVersion; nenhuma lacuna, ownerdivergente ou markerextra. Verificar
range de TODOSmarkers pertencentes aos owners do prefixo, não esconder markerforaRange
com WHEREcutoff. Futureowner fora do próprio prefixo não invalida prefixo antigo, mas
Snapshot/CER operação externa verificam TODOSos cortes e contagem global pertinente.
NovoCER exige últimoH-bearingCtrl=event_count original e conteúdo atual todo completo;
legados delegados mantêm suas contagens/tail previamente admitidos. Reducer opaque2..cut
require_startedfalse, StepDates até próprioLastActivity, semStarted1recriado. Ownerde
cadaEvent corresponde ao epoch da faixa, nunca ao último epoch por conveniência.

Terminal conserva prova original por delegação para forma0067; composição nova usa
membership/absence próprios, live até seu cutoff independentementeRootcurrentCtrl.
Witness primeiroRETURNQUERYbackup67/IF FOUNDRETURN; ramo novo usa membership e filtra
owner_epoch_id=evidence.id. Não retornar todo prefixo como se cadaepoch fosse dono.

DAG: Source→pastEpochComplete (só camada externa)/membership/reducer/raw;
Snapshot→EpochComplete→Terminal→Witness/membership→group_absent/reducer;
Witness→membership; Audit→Witness/raw. Helper nunca chama EpochComplete/Source/
Terminal/Witness e não depende de Audit. Nenhum ciclo Source↔EpochComplete ou CERproof.

## Source: atual completo mais prova histórica

Primeiro delegar Source0067 exato/IF FOUNDRETURN. Novo ramo exige prefixo anterior
H-bearing concluído e elegível, todos epochs anteriores do sujeito (incluindo notas)
completos, Rootclosed/control1..100/through vigente e sequência conhecida integral.
Retornar só H/N atuais da faixa depois do últimoH-bearingCtrl; nunca reemitirR5antigos.
Recusar corte anterior inválido/pending/foraEscopo, prefixo com buraco ou R5conflitante.

Reusar vínculos R101 atuais: H↔Event único/motivo/resumo/alvooriginal/resolvedActor e
primeiroR/C, transferênciaRootNN/HNULL/dedup/clock, Noriginal-late/READUNREAD/MemberUser/
keys/allRootOUH/full100budget. OriginalTargetH permanece mesmo com Rootassignee trocado.
Currentkeys allactive OU allretired+ownpendingEpochcoverageexata; nunca misto. Cobertura
continua comparando todos H/N vivos do corte com todosR5ownEpoch antes de qualquerkey.
Pastkeysretired não entram nessa coorte corrente nem liberam parte dela.

Clocks históricos: união do inbox canônico de M/K/I VIVO atual com K/I de epoch
anterior comprovado e concluído. Para retirados: mesmotenant/Root, K.retirement_epoch_id
=I.retirement_epoch_id=ownEpoch.id, K.inbox_event_id=I.id, K.client_message_keyNULL,
sequence dentro da faixa de conteúdo do epoch, Iprocessed/Twilio/status/tipos estritos,
payload{} ehashNULL, nenhum M global comK.id, datas finitas
received<=processed<=epoch.recorded e received<=epoch.last_activity. Conferir inventário/
contagens de TODOepoch, não usar um I arbitrário no mesmoRoot. Clocks I são imutáveis
na0046/guard atual. Não reconstruir body ou inventar horário; oldI só prova atividade.
CurrentNlate exige processamento da sua própria origem depoisH e atéresolved; não
classificar oldI como origemNnova. H.latest/Root.lastMessage são max históricos e vivos
pertinentes; resolver strict/inclusive permanece: empate que altera max protege.

Audits H/T próprios ainda presentes atéCER; outros fatos podem ter sido retirados
legitimamente. Raw0067 e MemberUser/FK próprios, semRolecurrent. Outboxcheck deve cobrir
TODAS testemunhas2..Root.ctrl e TODOSIDsoldR5H/N/E além dos atuais, sem permitir que
EXISTS de Source nova esconda bloqueio de irmão antigo. Protected literal jáusa Source/
Terminal e cláusulas completas quandoHNausentes; Source precisa fortalecer essa entrada.
Não confirmar somente a parte fácil nem mudar regras de reserva/hold/capture/export.

## CER e auditoria existentes

Snapshot0067 já exige epochH-bearing na revisãoRootatual, terminal e auditH/Tprópria;
fortalecimentoTerminal/Witness é suficiente. Ownercomposição deve provar todoscortes;
notesepoch não recebem falsosEvents. Remove/reanchor jáDISTINCT(event,epoch) e consulta
Witness dinamicamente; conservar 12colsEvent/14CER/5R5/contagemEventoriginal N.
Audit0067 jádeduplica EventID entre epochs antes de contar ambiguidade. Preservar
oldrecorded canonical mesmo com CERposterior, ParentEnded só quandoER<=assessmentatual.
Fatos antigos podem completar12meses antes do último corte: apósCER jávencidos seguem
vencidos, semreinício deTTL. Assumed/Released/Closed/Reopened podem legitimamente estar
semAudit físico no prefixo; H/T ainda existem atéCER. Nenhum novo par ou publicAuditOID.

## Manutenção e compatibilidade

UP/DOWNRC/fullsuperset0067ACCESS EXCLUSIVENOWAIT antesqualquerDDL. Trêsbackups exatos/
OIDspreservados+umhelper/zeroDMLde negócio/tabelaDDL. DOWN antesDDLrecusa >1epochH-bearing
por tenant+sujeito (Rootlive ouCERopaca), unknown/orphan/collision/retiredkeysemR5.
Não confundir váriasN no mesmoepoch com múltiplos cortes. Para singlelegacy verificar
backup67TerminalLIVE, e backupEXATO67WitnessOPAQUE diretamente (Terminalbackup chama
Witnesspúblico transitivamente e não é preflight opaco exato). Permitir todos0067single
cutv3/4/5/9/12/HmúltiplosTReopen,READUNREAD/original-late/plural/direct-broadcast/otherassumer/
notetail/oldAuditReceipts-liveopaq; umprefixo só com sufixo ainda vivo protegido permite
voltar0067 sem remover dados. Restaurar3bodies/OIDs e droparhelper/backups emordem.
Nenhumstamp/exclusãodeevidência/backfill/guardbypass ou janela de retenção nova.

## Provas e escopo de arquivos

Root+SQLExtraalto2ativos; auxsó0068 depoisfreeze, root mainPG/singleadaptação negativa.
Aux tests/integration/test_manual_handoff_history_cuts_migration.py sóapósSQLfreeze;
root tests/integration/test_manual_handoff_history_cuts.py. PrincipalúnicoDB/check/test/Git.

Únicaadaptação antiga antecipada: em test_manual_handoff_history_retention.py::
test_new_handoff_after_prior_cut_does_not_reuse_old_epoch_as_full_proof, depoisH7C8
adicionar Outbox DESCONHECIDO cujo aggregate_id=novoHEvent.id e payload.event_idmesmoid,
semRootpayload. Manter TODASassertionssourcesEmpty/retireprotected/rowsintact/oldterminal
comprovarOutboxintacto. Novo67ownmigration demonstra cenário SEMOutbox protegido antes
68 e positivo depois. Sem defaults de fixture/renomearasserts/enfraquecer antigas guardas.
Negativo de controls depoiscut semnovoH deUS54 permanece negativo literal.

Críticos:2–3cortes reaiscomnota/semnovoInbound ecomnewInbound-lateN/T/reassume, notesonly
entre/apóscortes comCtrligual/seqmaior, oldEpochterminalmesmocomnotePendingfuturo,
180dias antes/boundary por corte, oldI/KeyProof próprios/recibos-antikeys imutáveis,
CERuniqueOwner2..N/countN e45Auditprópria/oldHeldoldrecorded/max(deadline,ERat) semTTLnovo.
PartialcurrentR5/directkeys/delete/COMMIT e cancelcontentCER/2cycles/oldRR/currentJWT/
unknown-badScope-ClockMarker-budget/captures-reservas-export-hold/outboxOLDH/N/T/reopen
antesSource e apósR5 protegem tudo. Reusarhelpers válidos, distinguir funçãoPG virtual
de produtor real. Own0068catálogo3OIDs/backup+1ABI/fullschemaigual/0DML/RCNOWAIT2ways/
67protected→68eligible/múltiplosR5liveopaqDOWNrefuse/singles67allcompat/finallyhead.

Complemento único focal legado67 e5CLIreadonly/static/deps/dev0068normalUPcheck/API/
coldFK, reusar arquiteturaUS55 se SQL-only e gatecrítico. Sem fullrepo/testdocs/retentorDev/
LLM/provedor/pago/deploy. DocsBASE256→converge read/append-only→fechoUS56→próximo017.
D04/conservação específica/backups/cópiasexternas/FE/018G1/017parcial mantidos.


## Resultado T520 — BASE256

Delta executado exatamente3OIDs+1helper, sem tabelaDDL/DML/runtime/schema. Gate39
executadosPASS/zero skips e10arquiteturaUS55reutilizados; nove cenários de manutenção
incluem catálogo completo, OIDs/backups, schema igual, RC/NOWAIT e compatibilidade.
Quatro casos de escopo inválido passam composites virtuais para função PG após
produtores reais, sem alegar novo produtor de negócio. Dois comandos CREATE separados
por exigência do asyncpg; teste corrigido para respeitar hold ativo bloqueando CER,
com release explícito e observação antiga preservada. Evidências em
[verification](../verification.md). Documentos alinhados; convergência `b50150d` e fecho US56 concluídos.
H/N-only sem nova Message permanece próximo recorte próprio, não autorização implícita.
