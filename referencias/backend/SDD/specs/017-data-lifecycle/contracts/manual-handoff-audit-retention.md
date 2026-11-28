# US45 — auditoria após encaminhamento e cadastro retirados (R92)

Spec8f6f318/BASE147/233; main, raiz ../src,../tests,../migrations. Implementado0059/core2d8a889/gate4ae18b5,
71distintos aprovados; convergência150b939/fechoT430 concluídos. Mesmo12meses calendário UTC desde occurred_at, inclusivo com ajuste
fimdemês. Executor/CLI/holds/Tenant→Key→Audit→Receipt/contagensapóscommit existentes.

## Escopo e interfaces preservadas

Acrescentar conversation/handoff como44ºpar. assumed/closed jáexistem: só estender
prova aos witnesses opacos dos dois fluxosUS44. Todas43origens e ramos vivos antigos
delegam literalmente. Manual vivo canônico pode receberhold imediatamente depois do
produtor, sem exigir H/N resolvidos/lidos, ReceiptR5 ou cadastro retirado; parent_ended
ficafalse. SóUS44 completo torna manual removível. RetirarAuditantes impediria a prova
viva obrigatóriaUS44, portanto limpezaUS43/Rootclosed não bastam para manual.

SemDomain/port/model/adapter/case/DTO/CLI novos ou fields/counters/backfill/DML. Receipt
SupportAudit5(id,t,occurred,recorded,removed), AuditKey2(id,retired), Holds10, R5/Key4/
ContactErasure14/Event/Epoch e política permanecem. Não copiaraction/payload/Root/eventID
oumapaparaReceipt. Chaveéaposentada pelo retentor antesDELETEAudit: canonical NÃO pode
exigirAuditKeyviva, nemReceiptAudit ausente. Outrosaudits podem jáestarretirados.

## Três OIDs e helper puro

0059_handoff_audit_retention/down0058_handoff_contact_erasure. Preservar:
- conversation_audit_is_target(text,text), IMMUTABLE;
- conversation_audit_is_canonical(audit_events,timestamptz), STABLE;
- conversation_audit_parent_ended(audit_events,timestamptz), STABLE.
Backups exatos conversation_audit_0058_is_target/_is_canonical/_parent_ended.
Wrappers support_audit_* atuais e cadeia0051/0053/43origens mantêm corpos/OIDs.

Um helper conversation_handoff_audit_proof(audit_events,timestamptz)
RETURNS TABLE(canonical BOOLEAN,parent_ended BOOLEAN), STABLE/puro. Zero rows sópara
família alheia ou assumed/closed semassociaçãoCER (ramoslegadosdelegam). Uma row para
todomanual ou assumed/closedassociadoCER; unknown retornafalse,false semfallback que
libere. Wrappers usam os booleans ou backup sezerorows; nãochamar support_audit_*,
conversation_audit_* ou handoff_content_live_source nohelper (semciclo/Auditselfproof).

## Prova de fato vivo e opaco

Validar tenantNN/assessment/occurred finitos eoccurred<=assessment, entity_id UUID
canônico lowercase antescast; JSON ORIGINAL objeto com exatamente2strings/chaves
decodificadasúnicas para handoff(control_version,target_membership_id) ou1string para
assumed/closed(control_version), antesJSONB. Nenhumcastpermissivo: exceções só22P02/
22P05/22003. AutoriaUserMembership→Event.actor, semstatus/papel atuais. Time/rev/action
exatos, recusarambiguidade Root/CERmesmoSubject e auditoria duplicada da mesma testemunha.

Manuallive: Roottenant/id/created<=Eventoccur, próprioEvent rev2/typehandoff/prevAI/
newWaiting/actorNN/targetNN eactorUserhistórico exato; payload igual aos fatos. Preservar
reason vivo (pode estarNULL apósUS43). NãoexigirReceipt/H/N/close/read/últimoestado doRoot
para reconhecer o fato epermitirhold; parent_endedfalse sempre. Outrosformatos manuais
não comprovados permanecemunknown eprotegidos.

Opaque: CERtenant/id=subject, complete e3sourceIDsNULL, Epoch/R5escopados e exatamente
Event pertencente a contact_handoff_opaque_witnesses(R5,Epoch,NULL), handoffR5.event_id,
assumedrev3 seEpochrev4/closedrevEpoch3ou4. Fatos dohelperR91 jáconferem cloks/keysretired/
HNglobalausentes e2/3witnesses mínimos. Conferir ownAudit→Event/ator/time/rev/target/rawJSON.
Não consultarRoot/papelatuais nem exigir presença deoutrasAudits para provar o conjunto
opaco. Consulta negativa de duplicatas é permitida; ausência de outra auditoria
legitimamente retirada não invalida a remanescente.

Canonical é observação histórica: recibos/holds podem terrecorded_at antes daopacificação.
Exigir ownoccurred<=assessment, mas nãoCER.erased_at<=assessment para canonical; estrutura
atualcompleta comprova fato histórico. parent_ended exige CER.erased_at finito<=assessment
atual. Assimholds antigosliberados eReceipt antigo continuamválidos semliberar fontesantes
Rootcomplete; não usar relógio implícito ou reiniciar12meses.

## Atomicidade e manutenção

Reusarretentor/hold e guard/deferred existentes, Tenantserializa fontes eprova cadastral.
Semlowerlocks/novosguardsTRUNCATE/alterarresets. Error/COMMIT/cancel rollbackAudit/Receipt/
retiredKey juntos, contagemapóscommit, retryterminalsemcarregarpayload. Holdoverdueativo
preserva; releaseefetivo semreset. RetiredUUIDglobalantiRR/crossTenant permanece.

MaintenanceRC/supersettransitiveACCESS EXCLUSIVENOWAIT antesqualquerDDL. Usar conjunto
completo0058 (jáinclui0051), inclusive R5/Key4/Event/Epoch/CER/ContactOpaque/tenant/staff/
Audit/receipts/holds e0052filedeps/branding/commercialMedia/docVersions/exportFileLeases.
UP3backups/CREATEORREPLACEpreserva3OIDs +umhelper, semalterartabelas ouDML. DOWN recusa
qualquer SupportAuditReceipt OU Hold OU AuditKeyretired ANTESDDL; mínimos não guardam
categoria, não distinguir44ºde43nemadicionarcampo sóparaDOWN. Fonteviva/opaca semhistória
retentor podevoltar0058 intacta; restaurar3corpos/OIDs/remover4objetospróprios. Não apagar
história/stamp/bypassar guard. Recusa conservadora é manutenção, não política de descarte.

## Verificação e fronteiras

Root test_manual_handoff_audit_retention.py: produtores reais optinManualHandoffScenario
viafixtureUS43 eprepare/eraseUS44; doisfluxos→Audit12meses→case/CLIcycleexistentes, suporte
holdmanualantesUS43/release/cadastro/reconstituiçãooldrecorded, proteçãoRootlive≥deadline,
boundary/leapyear/actorold/rawJSONduplicateescaped/ambiguoussubject/unknown/otherAuditgone/
43legacy/atomicrollbackCOMMIT/cancel/twocycles/NOWAIT/oldRR/globalID/crossTenant. Verificar
apenasAuditsscope retiradas e business/R5/Epoch/CER/Events/holdsintactos/terminalválido.
Auxiliar migrationtest apósSQLfreeze:3OIDs/backups/todocatálogolegado/schema semmudança/
UPDOWNintacto/RCfullNOWAITantesDDL/recusareciboouholdouretiredantesDDL/ownrevisionrestorehead.
Nãoenfraquecerhistórico0051, adaptar testesownrevision apenasquando necessário.

Gateproporcional único: origensUS37/US39/cadastroUS44/conteúdo/holds/readers/arquitetura
pertinentes, Ruff/formato/mypy src tests/deps/dev0059head/check/API/CLIaudithelp+statusreadonly.
Críticosantespushcoeso; docsBASE234/converge/fecho e próximofuncional. Doisagentes root+SQL,
rootúnicochecks/DB/Git; não criar foundationartificial ourepetirsuítesparadocs. Preservar
D04/fiscal/reservasespecíficas/backup/FE/018G1/IMP017parcial; semprodução/provider/efeitos.


BASE234:24críticos+47complementares=71distintosPASS/zero skips. Nenhuma correção
funcionalSQL; ownrevision0051/53/história/colunasreais efinallyhead comprovados.
Ruff/formato1068/mypy1008/deps131/dev0059/check/API200/CLIaudit+cadastroreadonly/
cold297FK aprovados. Runtime/Domain/ports/DTOs/autoridade existentes preservados.
Convergência150b939/fechoT430 concluídos; IMP017 parcial.

US45fechada após150b939; corretivaFR3865fa9189 somou17provasfocaisàbase71. Gatefinal
88distintos=62PG/HTTP+7unit+9APIcomfakes+10arquitetura, zero skips. SQL0059/minimos
preservados; GETPOSTnotificaçõesrevalidamJWT apósTenantwait. IMP017parcial.
