# US58 — conteúdo após cancelamento de turno comprovado (R105)

Spec59cf5b2/BASE259,524FR/436AC/310SC=1270. Contexto017/main, raiz../src/tests/migrations.
Python3.12/PG17/Alembic/SQLAlchemy/pytest/Chroma locais existentes. Contrato congelado
no plano; implementação e resultados registrados ao final.

## Escopo e classificação

Conversa fechada, conteúdo canônico já admitido e180dias da atividade pertinente.
Toda captura que protege o sujeito deve ser inexistente OU Turn cancelado com
reason_code=context_changed, input/result minimizados nos seus dois marcos30dias,
sem output_message_id/handoff_id/request_id/request_version, notification_status
not_required e trabalho piloto próprio terminalcancelled. Demaisestados/reasons/
efeitos/provasincertas/holds/captureexterna continuam protegidos; coorte universal.

Context_changed é classificação imutável produzida por PilotTurns, inclusive mudanças
de contexto/binding/policy antes de efeitos. Assume durantegenerate é cenário real,
não prova adicional obrigatória nem restrição a S1/A2/C3. Não rederivar causa por
papel/agent atuais ou eventos mutáveis; nenhum novo guarda de Event. O recibo/status/
reason imutável0036, origem e ausência de efeitos compõem a prova. Uso técnico/usage
e auditoria atuais são preservados, não novos efeitos de atendimento admitidos.

Ganho sóconteúdo: Root/Contact/CI/TurnReceiptScope/replay e demais FK/receipts/auditoria
permanecem. CER0050 tem bloqueio AgentTurn direto, não removê-lo. Sem resposta/H/pedido
gerado elegível, novo parAudit/PII/campo persistido/Domain/port/case/DTO/HTTP/provider.
Não recriarM/body/hash, escolherD04, novoTTL/fase, backup/efeito externo/prod.

## Delta exato

Migration arquivo/revision `0070_cancelled_turn_content.py`/`0070_cancelled_turn_content`,
down `0069_handoff_zero_msg_cuts`. Backups exatos `turn_capture_0069_`, preservar3OIDs:
1. conversation_retention_has_capture(uuid,uuid) SQL STABLE bool;
2. conversation_content_is_protected(uuid,uuid,timestamptz) SQL STABLE bool;
3. conversation_content_lock_sources(uuid,uuid) PLPGSQL VOLATILE void.

Um helper específico novo `agent_turn_has_terminal_cancellation(evidence agent_turns)`
STABLE bool (SQL ou PLPGSQL para parse seguro), e uma função trigger VOLATILE
`protect_agent_turn_trigger_identity()`. Dois triggers novos em agent_turns:
agent_turn_trigger_identity BEFORE INSERT OR DELETE FOR EACH ROW;
agent_turn_trigger_truncate BEFORE TRUNCATE FOR EACH STATEMENT (mesmafunção).

Nova UQ `uq_message_identity_keys_conversation_scope(tenant_id,conversation_id,id)`;
trocar somente FK `fk_agent_turn_trigger` (tenant_id,conversation_id,trigger_message_id)
de messages(t,Root,id) para message_identity_keys(t,Root,id), ON DELETE RESTRICT.
FKoutput/H/request/event e demaisconstraints/corpos0036 permanecem literais. Sem
tabela/coluna/DML/backfill/extensão/parsergenérico/extraOID/triggerEvent. Full69
ACCESS EXCLUSIVE NOWAIT +agent_turn_retention_holds antesqualquerDDL, RCUP/DOWN.

Root altera somente dois models correspondentes (agents/.../pilot_models.py e
conversations/.../content_retention_models.py), e agents/infrastructure/pilot_handler.py
na preparação: pedir READ COMMITTED explicitamente na conexão ANTESprimeiraquery/factory.
FinalizaçãoRR atual e leitores/cases/ports/worker compartilhado intactos. São3runtimefiles.
Cold metadata já registra Key por conversations.repositories importado pelas composições
pilot_agents/worker/turn_retention; testar a frio, não criar imports especulativos.

## Prova estrutural temporalmente independente

Helper exige rowpersistidaEXATA mesmoid/tenant, não argumento composite forjado.
Status cancelled/reasoncontext_changed, ambosmarkers finitos; input>=created+720h,
result>=finished+720h e result>=input; datascreated/finished finitas/ordenadas, pares
generation_claim_token/generation_started_at coerentes quando existem. Context/policy/
request/decision snapshots, answer/input_tokens/output_tokensNULL, zeroSourceRows,
semholdativo mesmo vencido. EfeitosdeclaradosNULL/not_required e nenhuma contradição
local por turno/trigger; conservar gates globais existentes deH/reserva/dispatch.

Receipt_scope JSONB exatasdezchaves (tenant_id,property_id,conversation_id,channel_id,
connection_id,contact_id,trigger_message_id,trigger_sequence,control_version,
trigger_received_at), tipos/valores canônicos próprios. Property nullable sóquando
escopo real permite, semsentinela. UUIDs/counters/timestamp parseados estritamente,
UTC explícito e datasfinitas; inválido retornaFALSE, semlançarcast eminputmalformado.
Reusar guardas/model0036 sem copiar conteúdo; helper nunca usaNOW/clockimplícito.

K/I próprios: triggerK id/t/Root/seq, inboxNN/clientKeyNULL, Root/channel/CI/contact/
connection eproviderScope coerentes comreceipt. OutboxOid=t.event_id, próprio tenant/
aggregate=triggerK/message, agents.pilot.message.v1, retry_safe/cancelled, dedup
pilot-message:K. Payloadexato4chaves/schema1/controlVersionintestrito=t.control,
conversation_id=Root/message_id=K. Reusar conversation_content_outbox_is_settled(O,t,
Root,O.processed_at), acrescentar finite/clocks/leaseerro próprios, nenhum efeito
contraditório. I.received<=processed<=T.created<=T.finished<=O.processed, scope
trigger_received_at=I.received, O.created=origemM/I.received. Payload id-only preservado.

A antesretirada: Kativo/Mvivo próprio inbound received/contact/text/[]; Iativo e
conversation_content_inbox_is_canonical(M,T.created_at) TRUE. Não inferir clock por
contato, read_at ou contexto privado já removido. D/E apósexcluirM: K→E próprio
liveRoot/tenant/seq<=through e I.marker=mesmoE, processed/payload{}/hashNULL, ausência
Mglobal, datasIimutáveis<=E.recorded/last_activity pertinentes. Epending aceita sóRC
com metadados/coerência próprios, Ecomplete finito recorded<=removed. Não chamar
EpochComplete/Ready/Source nohelper, nem validarEpor funçãopública transitiva.

Fasesnormais: A Kactive/Mlive/Iactive é necessária no snapshot/BEFOREINSERT Epoch;
Kpending/Mlive/Iactive e Kpending/Mabsent/Iactive podem retornarFALSE/inconclusivo.
Guardas K/M/I0046 não chamamProtected/Capture nessas fases e validam seus próprios
IDs/pending/envelope. D Kpending/Mabsent/Iownselado é necessária no BEFOREUPDATE
Epoch, Ecompleted no deferred. Ecompleted+Iactive nunca aceito. Sem reconstruirM,
body ou fallback de guarda para preencher a lacuna transitória, sem ciclo.

## Três wrappers e clocks explícitos

Capture preserva literalmente a associação antiga (Root/context/history/trigger/output)
e apenas exclui dela `helper(t) IS TRUE`; NULL/inconclusivo segue captura. Não deixar
uma captura elegível esconder outra incerta ou de outro vínculo. Predicatecoorte
não depende de CurrentRole/Agent/policy já mudada ou cópia expirada.

Protected primeiro preserva/delega body69 e acrescenta evidência futura do sujeito:
input_removed_at/result_removed_at e O.processed_at >assessment (quando não coberto
pelo settled já existente); clocks predecessores ordenados pelohelper. Testar todos
os marcos usados. Não impor limite RootClose+180: minimização200d→conteúdo201d válida.
Ready e BEFORE/deferredEpoch já passam clock explícito porProtected, bodies literais.
LockSources preserva superset/ordem atual e trava Turns pertinentes FOR UPDATE NOWAIT
depois Tenant/Root; serializa marker/hold FKKeyShare. Nenhum Source/Ready/Complete novo.

## Captura nova e retenção do recibo

INSERT: primeiro Kscoped FOR UPDATE NOWAIT, exigeKativo eMpróprio vivo/mesmobinding;
depois exigir READ COMMITTED (23514). OldRR comK1 quefoiretirada continua40001 pelo
rowlock. OldRR comM2/K2 novos apósM1retirada não pode capturarM1 pelo histórico obsoleto:
é recusado porisolamento, sem varrer todo ledger ou copiar history/body. Preparação
real normalizaRC; _finish RR continua permitido/inalterado para turno existente.
LeiturasContext+INSERT da preparação compartilham advisory/Tenant/Root atuais.

DELETE: lockKpróprio NOWAIT, recusa retirada/ausência/divergência da chave e preserva
mesmo recibo apósMretirado; semfiltrar apenas status/marker visível emsnapshot antigo.
TRUNCATE: RCobrigatório/failclosed, negar sequalquerTurn usaKretirada ou scopeincerto,
CASCADE não contorna; tabelaAEX serializa comlockSources. Sem ALTER0036UPDATEguard.
Recibo liga-se à chave estável, novas capturas exigem corpo vivo atual; não retornar
fakeDomain comScopeNULL nem tornar CER apto. Replay/intake/reader atuais não mudam.

## Manutenção, arquivos e provas

DOWN antesqualquerDDL recusa todoTurn semMoriginal scoped t/Root/trigger ou Kretirada/
origemincerta, pois FK69 precisaria do corpo; nenhuma reconstrução/stamp/exclusão de
evidência. Sem esses casos restaurar3corpos/OIDs/FKoriginal/dropUQ/2triggers/2funções/
3backups emordem, preservando linhas e todoscasos69/turnos antigos comM ainda vivo.

AuxExtraalto sómigration0070; depoisfreeze sótests/integration/
test_cancelled_turn_content_migration.py. Root3runtimefiles, tests/integration/
test_cancelled_turn_content.py e ÚNICA linhaemtests/integration/conftest.py adiciona
agent_turn_trigger_truncate àlista existente deguardas suspensas APENASno reset
dedicado*_test. Nenhumaassertion/caso de negócio usa disable/stamp; defaults imutáveis.
Sem unitnovo que espelheSQL. Principal únicoDB/check/test/Git, dois agentes padrão.

Críticos antescorepush: Pipelinefresco (não QueryFlow járeplied), inboundcanônico/
worker/Runtime sintético comAssume real→cancelcontext_changed→workerOcancelled→Close;
ambos30dias before-boundary/input-only/result/180before-boundary/remove, keysInbox
ownE/recibosTurnimutáveis/Scope e Rootpreservados/CERprotegido/replaysemnovoefeito/
leitorJWTatual/twocycles/countcommit. Positivo classecontext_changed poroutramudança
semAssume e minimização tardia/futuremarker/Oprocessed. Outrosstates-reasons/coortemista/
activehold-reviewvencida/reserva/export/contradição-unknownScope protegem. Partial/
COMMIT/cancel rollback/sourceLocks-turnhold/oldRRK1 e novoM2-stalehistory/INSERTorphan/
DELETE-TRUNCATERC-RR-CASCADE/evidenceimmutability. FunçãoPGvirtual não é produtorreal.

Ownmigration:3OIDsABIs/backups/1helper1triggerfn2triggers/UQ+FKdeltafulle0DML/RCfullNOWAIT
both;69protege→70admite, DOWNapósMremovida recusa antesDDL/linhasiguais; turnos comM
vivo/cópias30removidas e legado69nosuject permitidoDOWNUP/finallyhead. Nenhum0070ainda.
Complemento único focalturn-retention/pilotfinishRR/legados69/arquitetura10/Ruff-formato/
mypy/deps/dev0070normalUPcheck/API3x200/5CLIreadonly/coldFKtambémpilot-worker-turn,
semfullrepo/docsrerun/retentorDev/LLMreal/pago/deploy. DocsBASE260→converge→fechoUS58→
próximo017elegível, D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1 mantidos.


## Resultado T540

Contrato implementado/core `bbed6eb70fa7902f0a2d027315421c5cc85e6f6c`, BASE260/gate43
executadosPASSzero skips, T534–540 concluídas. Headdev/test0070, Alembicchecksemoperação,
API3x200/5CLIreadonly/coldFKfocal18inclusivepilot-worker-turn/workerfull557. APIJWT local e PG/Chroma reais;
Runtime/embeddings/gateway sintéticos e inbox canônicoRepository/worker, nãoHTTPsigned.
ReciboT/Scope e cadastros intactos, CERprotegido. RetryRCpósM1retirada produzcontexto
semM1; conhecimento fixture semfonteconfiável gera handoff/no_trusted_sources pelo
fluxoexistente, semnova chamada ao modelo. Maintenance comMcopiaviva/downgradecompat,
Mretirada recusa antesDDL. Histórico de tentativas e limites emverification.md.
convergência `258d98f` e fechoUS58 concluídos; IMP017parcial/decisõesexternaspreservadas.

FechoUS58 confirmado após convergência `258d98f`; próximo próprioSpecKit, IMP017parcial.
