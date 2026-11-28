# US63 — retirada cadastral de respostas NoSID (R110)

Specf38684e/BASE269;564FR476AC340SC=1380;017/main/backend no pai SDD. Usar o executor
CER existente/TTL180/coorte inteira/2min30/mesmos recibos e 3 famílias US61. SemSID
não basta: preCancel OOcancelled/statusNULL OU rejeição definitiva OOprocessed/failed;
R+DK SIDNULL e zero callbacks. Qualquer SIDNN/efeito/causa desconhecida preserva coorte.

## ABI congelada

migrations/versions/0075_no_sid_reply_erasure.py revision0075_no_sid_reply_erasure,
down0074_turn_audit_retention.9OIDs preservados, cópia exata via pg_get_functiondef,
backups prefix reply_erasure_0074_, exceto leaf→reply_erasure_0074_epoch_complete_0056.
- contact_erasure_has_external_context(uuid,uuid,uuid,uuid) SQL STABLE boolean;
- contact_erasure_outbox_is_canonical(outbox_events,uuid,uuid,timestamptz,boolean)
  SQL STABLE boolean (preservar defaults/header literal);
- contact_erasure_lock_sources(uuid,uuid) PLPGSQL VOLATILE boolean;
- contact_erasure_remove(uuid) PLPGSQL VOLATILE void;
- contact_erasure_completed_sources(contact_erasures,timestamptz) SQL STABLE boolean;
- conversation_content_0056_epoch_complete(conversation_retention_epochs)
  SQL STABLE boolean, folha opaq delegada pelo guardE público inalterado;
- protect_agent_turn_receipt() PLPGSQL VOLATILE trigger;
- protect_human_dispatch_retirement() PLPGSQL VOLATILE trigger.
3helpers novos:
agent_reply_no_sid_has_completed_trigger(evidence agent_turns) SQL STABLE boolean;
agent_reply_no_sid_is_opaque(target_tenant uuid,target_turn uuid,assessment timestamptz,
 expected_erasure uuid) PLPGSQL STABLE boolean.
Nada altera outro OID/trigger/tabela/coluna/counter/PII novo/producer/DTO/HTTP/CLI.

DDL: human_dispatch_retirements.conversation_id nullable; novo CK
ck_human_dispatch_retirements_subject: (conversation_id IS NOT NULL OR
(provider_message_id IS NULL AND (provider_status IS NULL OR provider_status='failed')))
IS TRUE. FK live3 fk_human_dispatch_retirements_epoch preserva colunas/RESTRICT e passa
DEFERRABLE INITIALLY DEFERRED. Novo FK fk_human_dispatch_retirements_epoch_identity
(tenant_id,epoch_id)→conversation_retention_epochs(tenant_id,id) RESTRICT usa UQ existente.
ck_agent_turn_context_binding mantém live/cancelopaq71 literal e amplia opaq só replied,
reasonmodel_reply/policy_reply/model_availability, outputNN/noH-request-version e todos
snapshots/answer/tokensNULL/2markersNN/not_required. Scope8 CK já genérico, demaisCKs
não mudam. Nenhum novoFK-T: output/trigger estáveis por R/K/FK71 e Keys indeletáveis.
Runtime metadata deve coincidir exatamente.

## Provas e DAG

Live completedTrigger: ownTMin73/3families, own input/output K+I/E járemovido finito,
Rterminal73/NoSID exato/DK ownEpoch semSID e TODOS holdsT liberados. Reusar terminal73
para todas provas de transporte e envelope; não confundir ausênciaD/M com elegibilidade.
Snapshot71 já protege clocks futuros. Incerteza e SIDNN não entram por fallback.
Opaquehelper: lookup actualTtenant/id RootNULL/Scope8, own input/outputK-I-E-CERP-R-DK-
pilotOO/SENDOO imutáveis, todas bijeções/scopes/finite clocks/mesmoEpoch/2min30/releasedH.
expected_erasureNULL exige CER complete/3IDsNULL/erasedAt<=assessment; UUID exige mesmo
CER pending somente READCOMMITTED ou complete, igual71. Nunca Ready/Snapshot/EpochComplete/
CERComplete/AuditCanonical/CurrentConfig, nem auditirmã. CanonicalP OOlegacy0050 e SEND
via transport73 diretamente, sem chamar outboxleaf circular. Não depender de IDs de
cadastro após retirada, hashes/mapas/extracópias. Rmantém9outros campos originais.
LeafE opaq reusa base0046 semM/K/I falseparent; acrescenta ∀R e ∀DK próprios bijetivos
ligados a replyopaq. completed_sources71 passa ∀T porinputK: cancel71 ORreply75. Usar
helper com CER.erasedAt durável onde prova histórica exigir; avaliação real ainda
protege clocks futuros/ParentEnded, não recalcular contagens apósAudits legítimassaírem.

## Microfases e concorrência

Manter Tenant/advisory/Root/source lower locks NOWAIT/READCOMMITTED; lock_sources
acrescenta R/DK terminais mesmo após apagar D/M. Full74tables ACCESS EXCLUSIVE NOWAIT
antesDDL bothways, mesmas fontes de0074 incluindo HoldT e todas referenciadas,0businessDML.
1.OwnCERP pending com snapshot universal e fontes completas travadas.
2.T.RootNULL/Scope10→8 cedo enquanto R/E/K/OO ainda live. Guard71 estende só alternativa
replyLive; todas colunas restantes imutáveis, activeH/datas futuras impedem.
3.Audits reanchor mantendo ordem legada enquanto E original.
4.Epochs Root→CER ANTES do SENDOO: guardE existente chama leaf0049live com R/K/SEND
originais, publicComplete72+guardE inalterados. Base0046 não depende de T/OO piloto.
5.Reanchor pilot e SEND OO Root→CER com Ks ainda live. Ramo pilot legado; ramo SEND
exclusivo de ownRNoSID/transport73, reconhece Eopaq pending e Rootold aindaR/K. Envelope
falso/extraOO/CB/future nega; formafinal derivaR/K/E/CER e aceita pending próprio sem
chamar TurnOpaqueHelper ou EpochComplete, evitando ciclo. Manter 3outros payloadkeys.
6.K/H/attachment legados reanchor/Scope old removido.
7.R.RootNULL por último. BEFOREguard usa próprios vínculos diretos pendingCER/E/T/K/
OO, não helperfinal que ainda veria Rold; after/deferred existente exige prova integral
+CERcomplete. NoUPDATE de outros9campos, INSERTopaque vedado, DELETE/TRUNCATE preservados.
8.Removerroots/cadastro e completarCERP pelos guards existentes, semnovo counter/shape.
Falha/cancel/commit/deferred rollback inteiro; RR antigo não restauraT/R/K/E/OO.

## Runtime mínimo (7 production files)

src/pousada/modules/agents/infrastructure/persistence/{turn_retention_models,
turn_retention}.py: CK binding igual0075; get_released_erased_hold SQL WHERE cancel71 OR
reply75, mesmoport/fatosFR140/replay sóDenied/nenhum novofato ouRootfake.
conversations/infrastructure/persistence/{dispatch_retention_models,dispatch_retention,outgoing}.py:
RRootnullable+CK/FKs metadata; retirement mapper live continua RootUUID, retired_dispatch
filtraexplicitRootNN. Mapper retirement_to_domain recusaRootNULL com ConversationContentInvalid
antes reconstitute, mantendo contratoDomainRootUUID. Novo método port is_reanchored_dispatch(tenant_id:UUID,dispatch_id:
UUID,*,message_id:UUID,outbox_event_id:UUID,erasure_id:UUID)->bool na implementação+domain/
ports/outgoing.py: match exact storedR/OOids/OO.payloadRootCER e helpermodeNULL com relógio
durávelCER; semDomainRootfabricado, semcanal/Toactualoucallbackautorizado. application/
use_cases/dispatch.py PrepareDispatch, após lockTenant elegível e UUIDpayloadparse, antes
Rootlock: booltrue→None/no-send. Mesmos critérios tenantactive atuais da entrada. Antigo
payloadRoot não tem mapa→failclosed, nunca enviar. Total7: agents2+conversations5(port/usecase/models/repo/mapper).
Dois Outgoing fakes em tests/unit/test_outgoing.py e test_delivery.py recebem boolstub.
Getters/mappersT já filtram RootNULL; callbacks NoSID devem negar antes novaInbox/To.
Não modificar RecordDelivery/To/SIDNN ou fabricar bindingDomain para opaq.

## Manutenção e gate

DOWN antesDDL recusa ANY R.RootNULL OU T.RootNULL/outputNN; cancel71opaq outputNULL e
73NoSIDlive compatíveis semtestemunhas novas. Restaurar8corpos/OIDs/CK-T/NOTNULLR/FKlive
imediata/dropstableFK-CK/3helpers-backups, sem apagar história/stamp/disableguards.
Root únicoDB/test/migration/check/Git; aux só0075 e depoisownmigtest. Root runtime6 ePG
novo tests/integration/test_no_sid_reply_contact_erasure.py reusaUS61/59produtoresreais,
6representativos3families×2outcomes/30-180/CERP14/Scope8/R9otherfacts/Prepare canonical
no-send-versusoldpayloaddeny/latecallbackdeny/JWTcurrent/FR140releasedH/mixedcohort-
SIDunknownholds/clocks/oldRR-T-Rrestore/partial-cancel-commit/twocyclesconfirmed. Sem
crossproductirracional; própria bijeção/semfallback, completed_sources e leafproofs
explícitas. Ownmig9OIDs3helpers/DDLonly/exactbacks/RCNOWAIT/74protected→75eligible/DOWN
opaqueR-ToutputrefusebeforeDDL/74liveNoSID+71cancelopaqcompat finallyhead. Críticos antes
corepush; complementarúnico legados73SIDnegative+71cancelCER+74audit/arquitetura/static-
mypy-deps/dev75UPcheck/API3x200/5CLIreadonly/cold (2FKnovos metadata→570→572 fullFKcount).
Model/embed/gatewayfakesvsPG-Chroma-worker-controles reais; HMAC só seexecutado.
DocsBASE270 depoisgate,rootSDD+aux7oficiais separados, converge read/append-only corrigir
fora/repetir/publicarconfirmarmain/fechoUS63/seguir017elegível. IMP017parcial, D04/
fiscalfinanceiroreservasespecíficas/backups-cópiasexternas/FE/018G1/ToSIDNN mantidos.


## Refinamento R110 após primeiro teste de integração (antes corepush)

O primeiro positivo preservou o cadastro: Auditconversation_message/outbound_queued
não tinha prova na seleção. Seu produtor real grava só {"source":"automatic"}, atores
User/MemberNULL, entityIDoutputMessage eoccurredAtR.createdAt. Não inventar 'agent'.
Conservar a linha INTEIRA e sua ligação técnica viaK/R/T, sem remap a CERP e sem incluir
no audit_count originalmente destinado às auditorias cadastrais remapeadas.

Delta agora9OIDs3helpers: adicionar contact_erasure_audit_is_associated(
source_audit audit_events,target_tenant uuid,target_contact uuid,target_identity uuid,
target_conversation uuid) RETURNS boolean PLPGSQL STABLE, backup
reply_erasure_0074_contact_erasure_audit_is_associated exato. Novo helper
agent_reply_queue_audit_is_canonical(source_audit audit_events) RETURNS boolean
PLPGSQL STABLE. OwnAudit persistedid+allfields/details::textexact; actoresNULL/tipo-
açãoexatos/rawJSONObjectUMAchavedecodificadaúnica 'source'/valorstring'automatic'/sem
PII-extra/UUIDcanônico viaigualdadeR.message_id::text/occurredAtfinite=R.createdAt.
Reusar liveNoSIDhasCompletedTrigger(T) quandoaindalive OU replyOpaque75 quando K/E/R
opaqpróprios, no relógio COALESCE(CER.erased_at,CER.recorded_at), expectedCER.id para
verificação BEFOREcompletion ainda pendingRC. Semsiblings/novoTTL/currentRole/prova
circular: helperQueue→liveHelper|opaqueHelper; esses não leem AuditCanonical/Association.
Aliasdelega literalmente nos demais registros. Wrapperassociation retornafalse sóse
canonicalhelpertrue E source.tenant=targettenant E entityIDnão mencionaNENHUMdos3IDs
cadastraisalvo(contact_erasure_mentions IS NOT TRUE); qualquer colisãocross-tipo ou
extra/rawJSON inválido mantém associação/proteçãolegada. No modo transitórioTearly eK
live helperpodefalse e fila voltaaassociar, mas subject_fieldNULL impedeUPDATE dafila;
contagemaudit_count snapshotexclui fila canônica e final também. completed_sources
relaxa SOMENTE cláusula explícita conversation_message/Kerased acrescentando
AND agent_reply_queue_audit_is_canonical(a) IS NOT TRUE dentroexistsdoK. Associação
global/proibição de referências oldRoot/CERPcounts14originais eT→E→OO→K→R continuam.
Outros8OIDs2helpers/DDL/runtime7invariantesinalterados. DOWNrestaura9corpos/drop3helpers/
backups, mesmopreflight. Gatecrit inclui fila idemantesdepois e unknown/rawJSONdups-
extras-nonstrings/virtualAuditComposite/future não autorizam retirada; zero testede
novo prazo/exclusãodafila, que continua fora48targetpairs.

## Contrato implementado

A revisão 0075 final altera nove funções existentes e acrescenta três auxiliares. Sete arquivos de runtime integram o novo estado do recibo, a prova de descarte e o replay de preparação. A prova exige cancelamento anterior ao envio ou rejeição definitiva sem SID. As seis combinações desses desfechos com as três famílias de resposta passaram na base local. O downgrade recusa o estado que a revisão 0074 não consegue representar. [Resultados e limites](../verification.md).
