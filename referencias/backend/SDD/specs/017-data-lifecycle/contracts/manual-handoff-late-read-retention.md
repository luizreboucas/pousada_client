# US46 — leitura tardia da notificação dirigida (R93)

Spec4f42ea2/BASE147/235. Raiz ../src,../tests,../migrations, main/contexto017.
Implementado0060/core5d6264a/gate64d6689;41PG/HTTPaprovados, T438–439concluídos. Mesmo180dias4320h da últimaatividade de negócio.

## Limite funcional e mínimo

MesmosdoisfluxosR90/R91: startedAI1→handoffmanualdirigido2→closed3, ouassumed3pelo
mesmodestinatário→closed4. SomenteumaH/umaNdirigida, comread finito entreN.created e
assessment. Abrange readdepoisclose, inclusive primeiraReaddepois180dias. N.read_at/
updated_at não são novaatividade: não geramEvent/Message nematualizamRoot. SemnovoTTL,
Clockatual adicional ouespera apósread. Unread/extraN/broadcast/auto/transfer/unknown e
reservas/capturas/exports/dispatch/holds continuamprotegidos literalmente.

MVP: cleanup atômicoM/I/H/N/reason comR5/Key4/Epoch existentes, depoiscadastroUS44 e
AuditUS45 comos própriosclocks. NenhumDomain/model/port/case/DTO/CLI/newhelper/counter/
field/Rootmap/PII novo. R5cincoUUIDs/Key4/Erasure14/Epoch/Event e todoscontadores intactos;
Receipt não copiareadAt. Source3 continua mesma projeção pura. RevalidaçãoJWTfenced
GETPOSTjáresolvidaem5fa9189/T431; preservar, sem tocarqueries.py neste recorte.

## Um OID e alteração exata

0060_handoff_late_notification/down0059_handoff_audit_retention, semALTERTABLE/DML.
Preservar OID/assinatura/volatilidade/retorno de
handoff_content_live_source(uuid,uuid,timestamptz), STABLE/TABLE3(handoff_id,
notification_id,event_id). Backup exato handoff_content_0059_live_source.
Usarpg_get_functiondef/headerformat para cópia exata do corpo vigente; não redigitar.

Único needle que deveocorrer uma vez:
`AND isfinite(n.read_at) AND n.read_at BETWEEN n.created_at AND root.closed_at`
substitui sóupperbound root.closed_at porassessment. Todooutrocaractere da definição
pública permanece. Preserva assessmentfinito/lastbusinessClock180/tScope/PK/dedup/recipient/
actor/modes/clocksH/E/Ncreated/R5/keys/auditraw/AgentTurn/outbox/knownsource e all-or-none.
SemoutroOID/Sourcehelper/Protectedwrapper ou terminal alteração.

Snapshot/protected/sources/ready atuais jáusam esteOID. No pendingEpoch a avaliação é
recorded_at fixo: read posterior à observação não autoriza apagar poraquelepending.
Tenant→Root/lowerNOWAIT (incluiN) jáserializam releitura e remoção; marker/deferred/
rollback/countpóscommit intactos. Fontes são revalidadasantesReceipt/retirekeys. Notificação
só lida emoperação autorizada; GETPOSTRCantesJWT/claimsapóswait/recipient atuais preservados.

TerminalR5jáusa ownEpoch/Event/keyretired/HNabsence, nãoconsultaN.read_at/Rootatual.
US44witnesses/US45ownAuditconservam validade eclocks semalterações. Outrasépocascompletas
continuam permitidas. Não reiniciar180dias nem12meses emqualqueretapa.

## Manutenção

UP/DOWNREADCOMMITTED e mesmofullsupersetACCESS EXCLUSIVENOWAIT de0059 antesqualquerDDL.
UPbackupum/publicCREATEORREPLACEpreservaOID, semoutroobjeto/tabela/triggers/DDLdados.
DOWNrecusa qualquer handoff_content_retirements OU handoff_content_identity_keys.retired
antesDDL. R5mínimo não guarda oclockN, portanto não há como distinguirhistóriaearly/late
para restauraroprecondicionamento antigo comsegurança; guarda conservadora, semapagar
história oupersistirnovametadado sóparaDOWN. Liveearly/late semretirementhistory pode
voltar0059. Restaurarcorpo/OID exatos eDROP sóbackup. Não stamp/limparreceipts/bypassar.
CincoTRUNCATEguards/resets*_test presentes permanecem, semregistroModelnovo.

## Verificação

Root test_manual_handoff_late_read_retention.py: ManualHandoffScenario(read_timing='after')
direto/assumed reais→not_due imediatamenteantes180→removeexato→US44→ownAudit12mesesUS45;
N/H/reason/M/Iausentes/minimosvalidos e nunca copiareadAt paraReceipt. Caso unreaddepois180
protege; realPOSTrecipientJWTfresh marca apósclose/180, próximaavaliação removeimediato sem
reset. Sourcefuturo/readupdateddivergente preserva; holdoverdue/reserva/capture/export/extraN/
unknown/clock e rollback/cancel/2cycles/oldRR afetados, reusar provaslegadasinalteradas.

Adaptar test_manual_handoff_content_retention.py: tirar sóparamread-after-close do negativo
head de unread/broadcast, poisexceçãoUS46documentada; demaisasserts/história preservados.
Auxiliar migrationtest apósSQLfreeze: old0059LateSourceempty/protected vsheadTABLE3 e
samebusinessfields,1OID/backup/catálogoherdado/zeroALTERTABLE/UPDOWNfullbody/RC/NOWAIT2sentidos
antesDDL e recusaR5/retiredKeyantesDDL. Isolar ownrevision/finallyhead emhistóricos se necessário.

Críticosantespushcoeso. Gatecomplementar único proporcionalUS43/44/45/readers/arquitetura,
Ruff/formato/mypy/deps/dev0060head/check/APIfria/CLIconteúdo-cadastro-audithelp+statusreadonly/
coldFKexistentes. Semfullrepo/docsrerun/retentor mutanteemdev/provider/deploy. DocsBASE236/
converge/fecho e próximoelegível. Doisagentesroot+SQL; auxiliar só0060/depoismigrationtest,
roottestes/DB/checks/Git. IMP017parcial/D04/fiscal/reservasespecíficas/backup/FE/018G1 mantidos.


BASE236:18críticos+23complementares=41PG/HTTPdistintosPASS/zero skips, semcorreção
funcionalSQL. Arquitectura10anteriorreutilizada semrecontar; Ruff/formato1071/mypy1010/
deps131/dev0060/check/API200/3CLIreadonly/cold297FK aprovados. Bodyúnicodelta/OID/
catálogo/zeroALTERTABLE/UPDOWN/preservaçãohistóriacomprovados. T438–439concluídos.
