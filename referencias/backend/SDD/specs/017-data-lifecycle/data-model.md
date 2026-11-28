# Data Model — Pedidos de ciclo de dados

## TenantDataRequest

Agregado puro no módulo tenancy,imutável neste recorte.

| Campo | Tipo | Regra |
| --- | --- | --- |
| id | UUID | Identificador gerado em create,preservado em reconstitute. |
| tenant_id | UUID | Tenant autorizado pelo servidor. |
| kind | DataRequestKind | `export` ou `closure`. |
| requested_by_membership_id | UUID | Vínculo proprietário no instante da criação. |
| status | DataRequestStatus | Somente `awaiting_policy`;não é autorização de execução. |
| created_at | datetime UTC | Instante do Clock,sem data enviada pelo cliente. |

`create(tenant_id,kind,requested_by_membership_id,now)` gera id e estado;
`reconstitute(id,tenant_id,kind,requested_by_membership_id,status,created_at)` não gera
identificador/data/efeito. Invariantes comuns em post_init,novas fábricas no lifecycle map.
Nenhuma transição de estado definida neste recorte;nenhum método de execução/cancelamento.

## tenant_data_requests — migration0026

PK(id),UQ(tenant_id,id),UQ(tenant_id,kind),FKtenant→tenants.id RESTRICT,
FK(tenant_id,requested_by_membership_id)→memberships(tenant_id,id) RESTRICT.
CHECKkind IN('export','closure'),CHECKstatus='awaiting_policy'. Campos NOT NULL,
created_at timestamptz. Índice tenant/kind criado pela unique atende lista ≤2.
Sem cascade,free text,payload de conteúdo,download token,deadline ou prazo de retenção.
Downgrade verifica existência de linhas e recusa antes de drop;pedidos não são descartados.

## Port

`TenantDataRequestRepository(Protocol)` em tenancy/domain/ports/data_requests.py:
get_by_kind(tenant_id,kind)→TenantDataRequest|None;
list_for_tenant(tenant_id)→tuple[TenantDataRequest,...],ordem created_at,id,até2;
add(request)→None,flush sem commit. SqlAlchemyTenantDataRequestRepository implementa
explicitamente;mapper chama reconstitute. Consulta sempre contém tenant_id.

## Caso de uso

`DataRequests` recebe tenants,memberships,users,requests,audit,clock.
request(tenant_id,actor_id,command)→(TenantDataRequest,created:bool):
require_owner(locktenant+autorização)→get_by_kind→retorno original ou create+add+audit.
list_requests(tenant_id,actor_id)→tuple:require_owner→list scoped.
Transação pertence ao get_session:function da borda;sem commit na aplicação.

Audit solicitado na criação contém tenant,actor_user/membership,id,instante,kind/status;
replay não registra outra criação. Transferir proprietário não altera a linha nem auditoria.
A proteção de histórico serve para este registro;política futura decidirá retenção final.

## SupportOperator — migration0027

user_id UUID PK/FKusers RESTRICT,enabled bool,revision int>=1,updated_at UTC NOT NULL.
create(user_id,enabled,now)→revision1;revise(enabled,now)incrementa somente se mudar,
sem relógio regressivo;reconstitute preserva facts. AtoriaCLI auditada à parte.

## SupportGrant — migration0027

idUUIDPK,tenant_idUUID,property_idUUID,operator_user_idUUID,operator_revision int>=1,
client_request_keyUUID,scopeenum(somenteproperty_profile),granted_by_membership_idUUID,
created_at/expires_atUTC,revoked_atUTC?/revoked_by_membership_idUUID?.
PKid/UQtenant,id/UQtenant,key;FKtenant→tenants;FKtenant/property→properties;
FKtenant/granted_by eFKtenant/revoked_by→memberships;FKoperator→support_operators.user_id;
RESTRICT,todosobrigatórios salvo parrevogação. CHECK0<TTL<=2h,scopeexato,revogação>=criação
com ambos campos nulos ou ambos preenchidos. Triggerprotege facts após inserção e impede
alterar/desfazer revogação. DELETEé excluído das operações de produto deste recorte.

create comidgerado e duração1..120min;reconstitute explícito não gera facts;revoke(actor,now)
retorna snapshot novo ou mesmo se járevogado;is_active(now,operator)exige enabled/revision,
criação<=now<expiry e semrevogação. Estados públicos computados active/expired/revoked/
operator_disabled/invalidated/not_started;metadata não promete autoridade se usuário/tenant estáinativo.

SupportRepository em domain/ports/support.py expõe get_operator/save_operator,get_grant,
get_by_key/list_grants(tenant,limit<=100,offset),add_grant/revoke_grant. Operações de mutação
requerem locks delimitados pelo caso. Roster usa UserRepository.get(lock=True),port público
 de identity,antes de persistir. Mapper sempre reconstitute. Downgrade recusaqualquer linha.

## US4 — Política, confirmação, pedido e artefato (migration0028)

Todos os IDs UUID e datas UTC-aware, factories create/reconstitute explícitas nos quatro
agregados. Mappers reconstituem sem gerar datas/IDs; atualizações usam transições tipadas.
Segredos brutos ficam só na resposta privada, repr excluído; persistência guarda digest64hex.

### ExportPolicy

tenant_id PK/FKtenants, mode normal|commercial_suspension|security_hold|legal_hold,
revision int≥1, reason_code sanitizado1..80, updated_at. Ausência = normal/revision0;
CLI cria revisão1 e cada mudança efetiva incrementa; actor_label auditado separadamente.
Revision não retrocede. Motivo não é texto jurídico/documento sensível livre.

### ExportToken

id,tenant_id,user_id,membership_id,auth_version≥0,policy_revision≥0,
purpose request_confirmation|download_confirmation|download,
token_hash64hex,created_at,expires_at,job_id?,artifact_id?,consumed_at?.
Confirmações: 0<TTL≤5min; ticket:0<TTL≤24h e≤validade do artefato no caso de uso.
Download_confirmation exige job; download exige job+artefato; request_confirmation nasce
sem ambos. Consumo irreversível e não anterior à criação; confirmação não é reutilizável.
FKtenant/membership→memberships, FKuser→users, FKtenant/job e tenant/artifact; sem CASCADE.
Token de solicitação pode ligar job ao consumir, sem FK reversa job→token que crie ciclo.

### TenantExport

id,tenant_id,client_request_key,request_confirmation_id(UUID sem FK reversa),user_id,
membership_id,auth_version≥0,policy_revision≥0,created_at,deadline_at=created_at+7dias,
event_id,attempt≥0,artifact_id?,status queued|building|ready|failed|cancelled|expired,
ready_at?,expires_at?,failure_code? sanitizado. UQtenant/key e UQtenant/id.
READY exige artefato e par ready/expiry; expiry=ready+7dias. BUILDING exige tentativa>0
e artefato; QUEUED tentativa0; estado terminal não volta a queued/ready. Método claim
gera nova tentativa, invalida publicação de tentativa antiga. Confirmar READY exige
tentativa e autoridade atuais; falha persistida não publica arquivo parcial.

### ExportArtifact

id,tenant_id,job_id,attempt≥1,storage_key(UUID único),created_at,
status reserved|ready|purging|purged,ready_at?,expires_at?,size_bytes?,checksum?,purged_at?.
UQtenant/id e job/attempt, FKtenant/job RESTRICT. READY exige size>0/hash64hex/ready/expiry.
Purging bloqueia acesso antes de apagar; purged não volta. Chave é única por tentativa.
Job referencia artefato somente após inserir reserva (FK composta declarada após tabelas).

Repository específico permite lookup scoped/por key/tokenhash, inserir e salvar estados,
sempre na transação do chamador, sem expor SQL. Índices em tenant+key/hash/job/status;
constraints garantem tempo/enum/escopo; downgrade verifica as quatro tabelas antes de DDL.
Registrar modelos em Alembic/fixtures e listas de reset do teste baseline. Atualizar testes
que verificam cabeça0027 para cabeça dinâmica, sem remover proteção de downgrade.

### Contratos puros de captura

ExportScope: tenant/job/user/membership/auth_version/policy_revision/attempt/artefato e
event/claim. ExportTable: nome seguro,colunas fixas,linhas de JsonValue; ExportPart:
módulo/tabelas/exclusões/descritores de originais. Descritor interno: file_id/storage_key,
size/checksum/estado; não publica storage_key. ExportAuthority valida scope atual e
fornece IDs dos usuários vinculados à equipe. ExportContributor implementado por módulo
e ArchiveStore específico; Protocol em domain/ports, sem ORM/Pydantic ou query cliente.

### Refinamento SQL do ciclo pedido/artefato

Job→artefato usa FK(tenant,id,artifact_id,attempt) para o mesmo tenant/job/tentativa,
com `NO ACTION DEFERRABLE INITIALLY DEFERRED`; artefato→job permanece RESTRICT. A validação
no commit permite criar a reserva e trocar tentativa atomicamente, além de limpar todos
os registros apenas nos testes descartáveis. Não é CASCADE nem permite referência
pendente após commit; use_alter nomeado resolve ordenação metadata/drop. Demais FKs
RESTRICT. Trigger SQL protege facts/consumo/estados terminais,além dos CHECKs.
# US5 — extensão de categoria de suporte implementada em0029

Sem nova entidade principal/tabela. SupportScope ganha PROPERTY_CATALOG=property_catalog;
SupportGrant mantém todos os campos/factories/invariantes existentes. Migration0029 altera
ck_support_grant_category para scope IN ('property_profile','property_catalog'), sem
alterar recibos, FKs ou triggers de imutabilidade/revogação. Downgrade recusa qualquer
grant de catálogo antes deDDL; ausência permite restaurar CHECK antigo conservando perfis.

CatalogSupportKind é enum puro resource_type/resource/service. Leitura retorna exatamente
uma ResourceType/Resource/Service já existente, sempre tenant/property/id iguais ao scope.
Referências são UUIDs sem expansão; não inclui rates/cancellation/media ou reservas.
CatalogSupportReader não possui writer/list/SQL input. Autorização deriva de SupportGrant,
não cria entidade/member do operador. Auditoria registra somente IDs/tipo/epoch, sem cópia
de descrição ou configuração do cadastro. Ver contracts/support-catalog.md.

# US6 — categoria de reservas e projeção implementadas em0030

SupportScope ganha PROPERTY_RESERVATIONS=property_reservations. Migration0030substitui
ck_support_grant_category por scope IN ('property_profile','property_catalog',
'property_reservations');sem alteração de facts/FKs/triggers ou tabela de reservas.
Downgrade recusa qualquer grantreservas antesDDL,mesmo revogado/expirado;restauraCHECK0029
preservando todos os perfis/catálogos existentes. Sem conversão silenciosa de finalidade.

ReservationSupportKind enumrequest/booking;port retorna agregado puro já existente,
sempre tenant/property/id iguais ao autorizado. Requeststatus terminal e bookingcancelled
mantêm valor atual. Bookingitens somente content_revision,max32itens/128partes atuais
pelas invariantes existentes;nenhum histórico de revisão anexado.

SupportRequestResponse:campos atuais do RequestData+id/tenant/property/version/status/
attention_required/assignment_sequence/close_reason/created_at/updated_at,sem URL de comunicação.
SupportBookingResponse:identidade/referências/versões/moeda/total/status/itens atuais/
termos seguros/aceite/autoria/datas/cancelamento. SupportTermsResponse:terms_hash/currency/
total_minor/conditions/approved_by_membership_id/approved_at;NUNCA source/source_json.
Sem cópia nova no banco;auditoria sóIDs/tipo/epoch. Modelo não define descarte desses dados.

# US7 — sem alteração de modelo

Versão da identidade já existe em users/authclaims;nenhuma cópia nova em support_grants.
Identidade atual e grant continuam independentes. Head0030,todas as FKs/CHECKs/factories
e formatos de DTO mantidos. Somente argumento interno do leitorperfil e coordenação da
autoridade após espera mudam;ver contracts/support-identity.md.

## US8 — versão individual de conhecimento implementada

SupportScope acrescenta PROPERTY_KNOWLEDGE/property_knowledge; support_grants mantém
campos/facts/TTL/revision.0031 troca CHECK para quatro categorias e protege downgrade.
Sem tabela/agregado novo. Document e DocumentVersion existentes permanecem donos dos dados.
Scope da versão deve conter property_id igual à pousada concedida; doc/version/tenant
conferidos, DELETED nega. Tupla pura no port e DTO explícito não são novos agregados.
Leitura não altera status/versões/arquivos/publicação/processamento ou filas.

## US9 — canal individual implementado

SupportScope acrescenta PROPERTY_CHANNELS/property_channels;0032 troca CHECK para cinco
categorias e protege downgrade. Sem nova tabela/agregado principal. Channel/Connection
existentes conservam identidade/ownership. ChannelSupportConnection é projeção pura dos
11campos permitidos,sem secret_ref/provider_account_id/external_channel_id;port retorna
canal mais projeção nullable da última conexão no ambiente do servidor. Global/foraescopo
negados;consulta não altera conexões/status/filas ou faz gatewayI/O.

## US10 — conversa e mensagem individuais implementadas

SupportScope acrescenta PROPERTY_CONVERSATIONS/property_conversations;0033 trocaCHECK
para seis categorias e protege downgrade. Sem nova tabela/agregado principal. Conversa
usa canal de origem imutável para comprovar pousada porboolport do dono;global negado.
ConversationSupportMessage/Media são projeções puras de leitura sem referências privadas,
com body fora de repr e mídia index/MIME somente. Sem mudança em mensagens/controle/
notificações/filas ou criação deSnapshot persistente de suporte.


## US11 — projeções preparatórias implementadas

Sem tabela,migration ou agregado principal novo. Três dataclasses frozen/kw_only:
ReservationClosureFacts(open_requests,pending_bookings,confirmed_bookings),
ConversationClosureFacts(pending_messages,uncertain_messages,accepted_messages),
AgentClosureFacts(running_simulations,active_turns,uncertain_turns). Sóbool obrigatórios.
RelatórioDTOagrupa fatos,tenant_id eassessed_at;sem eligibility/token/status de encerramento.
QueriesEXISTS usam tabelas existentes scopedtenant,preservando todos os estados/cópias.
Nenhuma factory/mapalifecycle ou novo fato persistido em US11;head0033 era o vigente nesse recorte.


## US12 — persistência de confirmação implementada

Tenant adiciona statusclosing eautomation_not_before UTCnullable;CLOSING exige cutoff.
ACTIVE↔CLOSING atualiza cutoff monotonicamente;fábricas preservam campo. Um novo agregado
TenantClosure/tenant_closures:id,tenant_id,key,confirmed_by_user_id,confirmed_by_membership_id,
auth_version>=0,human_reviewed=True,confirmed_at,grace_until=+30dias,withdrawn_at?/
withdrawn_by_membership_id? pareados eirreversíveis,withdrawn<grace_until. IDs/facts
obrigatórios/UTC;PK/UQs/FKsRESTRICT e trigger. Um não desistido por tenant. Status derivado
(grace,withdrawn,awaiting_disposal) não é workflow de expurgo. Downgrade0034recusa receipts/
cutoff/closing antesDDL;metadados/lifecyclemap incluem o agregado. Sem estado emreservas.

Implementação0034 validada:CHECK de status legado ampliado,grace SQL por720horas,
mapperreconstitute e salvamento sódewithdraw. Downgrade após desistência também negado.
Gate2534/PGChroma reais;nenhuma rotina de expurgo foi acrescentada.


## US13 — projeções de idade implementadas, sem persistência

ExecutionRetentionFacts contém input_due/result_due/unresolved_due bool obrigatórios;
AgentRetentionFacts agrupa simulations/attendance. Derivação por estados e instantes dos
registros existentes, sem carregar agregados de execução ou seus snapshots. Nenhuma nova
entidade/factory/migration/estado/retention_at. DTO inclui tenant/assessed_at/retention_days30.
Uncertain com finished_at continua pendente;idade não muda resultado ou autoriza descarte.


## US14 — minimização de simulações implementada em0035

AgentRun mantém recibo original, input/request_hash tornam-se opcionais em parcom
input_removed_at;result ausente emterminal sócom result_removed_at. Result implica input
removido,instantesUTC>=fatos+30dias,semremoverrunning. Estado original não muda. Fontecópias
RunSource são eliminadas comresultado;sem conteúdo substituto/hash. Factoryreconstitute
aceita osmarcadores explicitamente,defaultsNone preservam dados anteriores.

Novo SimulationRetentionHold:UUIDid/tenant/run/responsible_user,reason_code,created_by,
created_at/review_at,released_at?/released_by? pareados. review>created,active=releaseNULL
mesmodepoisreview;releaseirreversível,identityfactsimutáveis. FKsRESTRICTtenant/run/user;
múltiplosativos/índiceparcial,um novo agregado comcreate/reconstitute/lifecyclemap.
0035alteraCHECKs/nullability/JSONBnone_as_null,adicionamarcadores,holdtable/índices/triggers.
Downgrade recusa qualquerhold ou marcador antesDDL. Sem mudança deAgentTurn/knowledge/usage.


## US15 — modelo e processamento implementados em0036

TurnReceiptScope puro:frozen,tenant_id/property_id?/conversation_id/channel_id/connection_id/
contact_id/trigger_message_idUUID,trigger_sequence/control_version int≥1,
trigger_received_atUTC?. Valor extraído por allowlist de AutomationContext;sem texto/hash.

AgentTurn:scope canônico,context/policy opcionais empar com input_removed_atUTC;captura
request_snapshot removida nessa etapa. decision/answer/model/tokens/TurnSource removidos
com result_removed_atUTC. Marcadores≥fato+30dias,result implica input;status permitido
para minimização replied/handoff/cancelled,sendo prepared/generating/uncertain protegidos.
Scope/binding/effects/generationmarker/estado/reason/datas preservados. Factoriescreate/
reconstitute explícitas,nenhum contexto substituto gerado para snapshotNone.

receipt_scopeJSONB NOTNULL≤3000 emagent_turns,backfill sómetadados existentes,nullable
context_snapshot/policy_snapshot JSONBnone_as_null,markers/índicesdue/CHECKs/bindings.
Mapperreconstitute restaura None. Repos ordinários negam minimização/restauração;port
próprio guarda/removesources/root. Trigger guarda receipt/markers/fontes/holds. Sem CASCADE.

agent_turn_retention_holds:idUUIDPK,UQtenant/id,tenant_id/turn_id/responsible_user_id UUID,
reason_codeASCII1..80,created_by/released_byASCII1..120,created_at/review_at/released_atUTC.
Releasepareada≥created,review>created,índiceactive(tenant,turn),FKtenant-turn/usersRESTRICT.
Múltiplosativos,reviewnãoexpiry,releaseirreversível/factsimutáveis. Novoagregado com
create/reconstitute/lifecyclemap. Downgrade recusa QUALQUERhold ou marker antesDDL.

TurnEffectsProof puro:scope/IDs e estado ready|pending|missing|mismatch,sem payload.
Conversations comprova vínculos/estados Message/Dispatch/Outbox/Handoff;Reservations
comprova AgentRequestLink/Request/version. Portspúblicos específicos não concedem leitura
humana;estadoausente não éready. Counts globais incluem due_candidates/held/running/
review_due,sem inferir que todos candidates serão removidos. O ciclo bounded expõe
effects_pending sódos itens efetivamente conferidos,sem total global inventado.
RetainTurns +audit sob mesma tx/locks;advisorytry antesTenant,location revalidada.


Ciclo/CLI e consultas implementados:after_id interno emmemória,READCOMMITTED poritem e
contagensapósCOMMIT. EffectsProof usa apenas IDs/estados dos donos,sem conteúdo. GET/list
expõem recorded_status e marcadores sem resultado vencido. Nenhuma coluna adicional
para cursor ou reconstrução. Gate2889/head0036check;ver verification.md/BASE174.


## US16 — projeção sem armazenamento novo

KnowledgeRetentionFacts:retired_documents/retirement_due/retirement_time_unknown/
pending_vector_cleanup/failed_vector_cleanup/source_material_recorded:booleanos obrigatórios.
Lidos de documents/document_versions/document_chunks/vector_records/
document_vector_cleanup_jobs/outbox_events por colunas deidentidade/estado/data/EXISTS.
Nenhum conteúdo ou ID individual sai do dono. DTO soma tenant/assessed_at/retention_days30.
Sem tabela/migration/agregado novo;head0036 preservado. Não representa eliminação física.


## US17 — domínio/esquema0037/executor eaceite integrado concluídos/convergidos

KnowledgeRetentionReceipt:id=documentID,tenant,source_type,document_created_at,recorded_at;
retired_at/retirement_revision/cleanup_job_id/removed_at opcionais emgrupo monotônico.
Ao remover,coleção de PurgedVersionKey:id,version,client_request_key,created_at originais.
Chaves únicas por tenant/id e tenant/clientkey,FKtenant/document→ReceiptRESTRICT,
sem título,texto,metadados livres,hash,arquivo oufonte substituta. Guarda até100versões.

KnowledgeRetentionHold:UUIDid/tenant/document/responsible_user,reason/created_by/review/
created_at/released_at?/released_by?,mesmas invariantes explícitas dosholdsUS14/15.
FKparaReceipt permite preservarhold liberado depois de apagar oRoot original. Receipt
criado antesdehold exigeDocumentvivo coerente;markerremoved sódepoisSQLconteúdofora.
Novas2entidades principais comcreate/reconstitute/lifecyclemap;VersionKey évalor puro.
Tabelasknowledge_retention_receipts/version_keys/holds;guardsantiinsert/restore/reusekey
e downgrade não destrutivo. Root/Version/Chunk antigos mantêm invariantes anteriores.

KnowledgeRetentionSafetyFacts do donoagents:tenant_id/document_id,has_captured_sources,
has_unresolved_captures. ProjeçõesEXISTS semconteúdo sobTenantlock compartilhado.


US17/R62 implementada:manifestos VectorRecordSQL podem ser exclusivos/removíveis somente
após prova SOURCE completa/canônica/indexed e cobertura do wholecleanup atual. Identidade,
datas e comparação SQL booleana dehash deconteúdo/metadata não carregam valoresprivados.
ZeroRpermanece aceito;parcial/pending/divergente/semACK oucursor compartilhado bloqueia.
SOURCE.attempt_count contaetapas(1+ceil(chunks/32));eventos exigem tentativa1. Batches
são somados porgrupo(versão,índice),comcursorfinalexato/ACKterminal apósfinish. Não háDDL
nova depois0037. DeleteRantesI/C/V preserva os FKsRESTRICT e osrecibos independentes.
Receipt/VersionKey/Hold não têm rotina deexpurgo neste recorte;nenhum prazo jurídico novo.


## US18 — projeções implementadas,sem alteração persistente

ConversationRetentionFacts:frozen4bools(conversations_recorded,activity_due,
activity_time_unknown,source_material_recorded). ConversationClosureFacts existente
fornece pending_messages/uncertain_messages/accepted_messages porportseparado.
ConversationReservationRetentionFacts:frozen2bools(reservation_context_recorded,
reservation_completion_unknown),propriedade do móduloreservations. Semnovas entidades,
models,FKs,migrations outransições. Respostatenancy une9bools+tenant_id/assessed_at/
retention_days=180,não IDsprivados/conteúdo. Instante/autoridade provêm doservidor.


US18implementada semDDL:DTOstrict/frozen/extraforbid e trêsqueriesmetadata-only dosdonos,
maisautorizaçãopré/pós. CurrentEvent.control_version/new_mode/typeclosed eMaxatividade
sustentam idadeobservada;unknownnão é vencimento.Nenhumcampo deconclusão dereserva foi
inventado;nabaseatual qualquercontextoLinked geraunknown. Nenhuma entidade/tabela/factory
persistente nova;nãoseeliminam contatos/conversas/notas/anexos/arquivos por estaconsulta.


## US19 — evidência mínima e identidade global implementadas em0038

AuditIdentityKey:idUUIDglobal/retiredboolean,backfill para IDs existentes;nenhumautor ou
conteúdo. SupportAuditReceipt:id originalFKKey,tenantFK,occurred_at/recorded_at/removed_at
UTC;unique(tenant,id),semFKAudit/actor/grant/details/hash. SupportAuditHold:id,tenant,
event_idFKcompostaReceipt,reason_code,responsible_user_idFKUser,created_by/at,
review_at,released_at/by;factories/mappers puros,review nãoexpira. Remove/release únicos
irreversíveis,guardasdeferred deconsistência fonteausente+keyretired+receiptremoved.
Somenteadmin confiável,lotes1..100;export não passaaincluir tabelastécnicas.


US19 usa SupportAuditReceipt/SupportAuditHold como agregados com create/reconstitute e
mappers explícitos; Candidate/Snapshot são projeções puras. Receipt tem exatamente cinco
campos e pode existir antes da remoção para sustentar hold. Nenhuma FK para AuditEvent
apagável, nem cópia de ator/grant/ação/details/hash. GuardsSQL mantêm fatos imutáveis,
semDELETE de evidência, marker/release monotônicos e consistência deferred noCOMMIT.
Downgrade recusa qualquerreceipt/hold/keyretired. Ledger assegura identidade global por
UPSERTid=id RETURNINGretired preservandoRC/RR;somente executor/admin exigemRC. AuditEvents
restantes e grants não mudam. Schema implementado não declara gate/convergência concluídos;
ver verification.md eBASE182. Semrotina deexpurgo de recibos/holds/chaves neste recorte.


## US20 — expansão de prova sem tabela nova (0039 planejada)

MesmosAuditIdentityKey/SupportAuditReceipt5campos/SupportAuditHold. Auditadministrativo
identifica parentHold porentity_id genérico,semFKnova ouconteúdo. Parentdurável eReceipt
original preservados,fonteoriginalausente élegítima. ProntidãoSQLrequerparentreleased;
canonicalcreatedpermiteanteciparholdpróprio/receiptantesrelease. Snapshot.grant_ended é
campo legadocompatível para fonte operacional encerrada,GrantouparentHold. Nenhumport
oucoluna/tabela nova;upgrade sófunçõesSQL eescopode descoberta/count.

## US20 — extensão funcional sem armazenamento novo

Migration0039_support_hold_audit_ret (arquivo0039_support_hold_audit_retention.py) não
adiciona tabelas/entidades/colunas/FKs. SupportAuditReceipt conserva id/tenant_id/
occurred_at/recorded_at/removed_at e SupportAuditHold conserva metadados administrativos.
O recibo pode ser criado antes da liberação do parent; canonicalidade de created independe
de release, enquanto prontidão exige parent released_at≤assessment. Prazo12meses pertence
ao próprioAudit;holdpróprio ativo/reviewvencida impede remoção. Parenthold/receipt permanecem
mesmo após apagar sua fonte, sem prova recursiva ou reconstrução.

SupportAuditSnapshot.grant_ended conserva nome/tipo/port e passa significar fonte
operacional encerrada (grant terminado ou parenthold liberado). Projeções continuam sem
payload. Adapter usa support_audit_is_target para os10pares exatos. Funções públicas têm
OIDs preservados;helpers guardam corpos originais de0038,R67a restringe ramoGrant porque
GrantID pode coincidir comHoldID. Upgrade sófunções/semDML;downgrade recusa qualquer
história receipt/hold/keyretired antesDDL,semhistória restaura corpos/OIDs. BASE184;
gate/convergência/aceite US20 registrados separadamente emverification.md.


## US21 — prova de Artifact sem armazenamento novo (0040 implementada)

MesmosAuditIdentityKey/Receipt5campos/Hold. O audit identificaArtifact porentity_id e
JobID noJSON; vínculo durável existe em tenant_export_artifacts/tenant_exports,semFKnova.
Canonicalstarted aceitaPURGING;prontidão exigePURGED atéClock. FonteSQL não projeta
storage_key,checksum,nome,token ouJSON para aplicação. Recibo pode precederPURGED e
holdpróprio permanece. Campo legado grant_ended significa fonte operacional encerrada.
Somente funçõesSQL/descritivoCLI mudam;nenhuma tabela,entidade ouprazo novo.

US21/R68 implementada por wrappersSQL de0040_export_cleanup_audit_ret, preservando três
OIDs públicos/corpos0039emhelpers e escopo exato12pares. Snapshot.grant_ended conserva
nome/tipo/port e significa Grant/Hold/Artifact encerrado;ramo legado não recebe categoria
Artifact, evitando empréstimo deUUID. Nãohá nova entidade/factory/model/coluna/port.

R68 verifica mínimo COALESCE(expires_at,created_at+7diasUTC),purged_at presente≥mínimo,
started≥mínimo/≤purged_atquandoexiste e purged≥purged_at,sempreatéassessment. Artifact/
Job/Tenant/atoresNULL/JSONapenasjob_id correspondem;projeções não expõem conteúdo. Started
canônico emPURGING permite Receipt anterior;prontidão requerPURGED/purged_at≤assessment.
Nãoexige JobEXPIRED/ponteiroatual/outboxACK. Artifact/Job/token/outbox/.sealed/holds/receipts
permanecem,semI/Oexterno. Prazo12meses desde próprioaudit,TTLZIP7diasinalterado.
Downgrade recusa qualquerReceipt/Hold/keyretired antesDDL;semhistória restaura0039/OIDs.
Gate/convergênciaUS21 separados emverification.md;BASE186,semconclusão presumida.


## US22 — ownership local sem armazenamento novo

Nenhuma tabela/migration/entidade persistida. DirectoryFD/lockFD/contextos são recursos
locais do Artifact/storage_key, possuídos até término real de leituras eZIPworker.
ExitStack guarda liberação antes de entregarFD;futuros/childTasks são drenados antesclose.
MesmosExportSnapshot/Original/Receipt eguardasSQL;nenhuma lease durável ouprazo novo.
Prova vale para builder da chave protegida,não todosos leitores deFile ououtrosArtifacts.


US22 implementada sem mudança de schema0040: guard local por storage_key, ExitStack
para FDs e Futures/Tasks possuídos até término efetivo. Isso não registra uso durável de
File entre Artifacts. Leases e seus invariantes serão especificados separadamente.


## US23 — export_file_leases (0041_export_file_leases)

Seis fatos internos:tenant_id/job_id/artifact_id/attempt/file_id/created_at. PKartifact/file,
FKscopeArtifact4campos eFKtenant/FileRESTRICT;índice porFile,attempt≥1. Linhaexiste=ativa.
Sem TTL/histórico released/PII/descriptor/claim. Não é agregado de negócio;port não retorna
model oulinha e não exige entidade/factory artificial. Criar após revalidação emTxRC;
remover sónaTx que confirma ArtifactPURGED. Guard imutável/âncora/truncate impede bypass
normalSQL. FonteFile e todosoutros consumidores permanecem fora do descarte.


US23 implementada:export_file_leases écontroleativo,nãohistórico exportável. created_at
preservado no replay;conjunto éunião porArtifact/File. FileUPDATE protegeseusdescritores,
FK impedeDELETE,âncoraPURGED impedeDELETE/restauração eTRUNCATE temguard próprio. RCexigido
emadmissão/release/manutenção paraestadoatual;downgradeNOWAITrecusa proteção ouâncoras.
Release sónaTx dePURGED,auditrollback preserva estado e referências. Semnovapolítica.


## US24 — sem novo armazenamento

Somente get compartilha o contrato de conclusão efetiva jáadotado porget_bounded.
Nenhumaentidade/coluna/migration/lease ourecibo novo;schema0041 preservado.


## US25 — controle local de acesso,sem schema novo

root/.guards/{storageUUID}/.lock estável e .sealed permanente;FDs privados poroperação,
semTenant/FileID/conteúdo. .sealed=intençãodurável derevogação,confirmada sóapósEX/drain.
Payload root/{storageUUID} inalterado/nãoapagado porrevoke. Stagingnovo inclui key;legado
semassociação nãocertifica quiescência. SemestadoSQL/leaseHTTP/entidade nova.


US25 implementada semmudança0041. Get/get_boundedSH;put/delete/coletornovoEX;revoke marca
antesEX econfirma sódepoisdrain/fsync,sempayloaddelete. Dadosdecontrole locais não são
novosagregados/leasesHTTP,portrevoke nãoestámontado. StateSQL/antirrestauro são futuros.


## US26 — observação de órfão e versão física,semDDL

OrphanFileCandidate évalorimutável:storage_key,mutation(UUIDouNonelegado),device,inode,
modified_ns. Semconteúdo/Tenant/registrodurável. .guards/key/.mutation contémUUIDopaco,
renovadoatomicamente emtoda tentativaput mesmoFileExistsError. Nuncaé TTL oumtimepayload.
Advisorykey porUUIDglobal érecursoPGtransacional,sem tabelanova;observaçãodescartável só
permiteunlink seversão/identidade/cutoff permanecem válidos sobEX eSQLnãoindicaFile.


US26 implementada:observação técnica descartável/PGxactlock semnovaentidade. Arquivo
.mutationprivado0600 comUUIDcanônico,criaçãoatômica+fsync,não carregaTenant/FileID/conteúdo.
Avança mesmoemputFileExists;bytes/inode/mtimeexistentes não mudam. Controle ausentelegado
éNone;controleincoerente falhafechado. Schema0041 permaneceinalterado.


## US27 — invariantes de admissão0042,sem entidade nova

QuatroFKscontinuamiguais:tenant_branding.logo_file_id,commercial_media.file_id,
document_versions.file_id,message_attachments.file_id→Filetenant/id. Novaadmissãocoordena
FileREADY/deleted_atNULL/purposeatualemRC. NULL/ponteirohistóricoinvariávelpreservados;
originanexomudadoexigerecheckcompatível. Nenhumdado/backfill/estado/copy/Filepurge novo.


US27 implementada0042semalterar models,tabelas,colunasoulinhas. Triggerszz somente
novavinculação/tenant/key/originanexo;controleéSQLtransacional,semrecibo/lease/histórico
novo. NãoalteragestãodeFileouFKsimutáveis;File comreferênciasanteriores exigeoutroprotocolo.


## US28 — invariantes e índices0043

Sem entidade, coluna ou linha nova. FileUPDATE passa a respeitar as quatroFKs já presentes
para além da existência:descritor protegido/status/purpose não mudam enquanto referenciado.
Novos índices ix_commercial_media_tenant_file e ix_document_versions_tenant_file seguem
os predicates(tenant_id,file_id). No-op e legado preservados;semrecibo/estadoFile novo.


US28 implementada0043 comdoisíndices refletidos nosmodels e função/trigger novos.
Nenhumaentidade/coluna/linha/backfill. Tupla File de10fatos imutável enquantoqualquer
umdosquatrovínculos existe;no-op/legado preservados. Fontearquivada/terminal não libera.


## US29 — comparação efêmera sem persistência

Somente descritor inicial eFile reconsultado,semnovosdados/recibo/entidade/lease/coluna.
Tupla técnica de leitura contémtenant/id/key/tamanho/hash/nome/MIME/purpose,semconteúdo
copiadoextra ouautorização permanente. Schema0043 intacto.


US29 implementada:doisFileRecordsemerrosdeestado,descritor8fatoscomparadoapósIOfimreal.
Nenhum estado persistente/cópia/recibo adicional. Schema0043 eentidadesmantidos.


## US30 — extensão de provas,sem novos dados

0044 mantémAuditEvent/receipt5fatos/holds/audit_identity_keys eescopoOwner atuais. Somente
predicados/provasclassificam12paresadicionais. Nenhum modelo,coluna,linha/backfill novo.
Statushistórico/fileId/dimensões não viram projeção atual nemexigência dearchive.

US30 implementada: helpers0043 preservam os corpos anteriores e CREATE OR REPLACE
mantém as três assinaturas/OIDs públicos. A canonicalidade nova consulta somente
metadados do catálogo e autoria histórica; o alias grant_ended representa prontidão do
fato. A estrutura dos recibos/holds/ledger permanece igual. Downgrade recusa qualquer
recibo, hold ou chave aposentada antes de restaurar as provas anteriores.


## US31 — extensão implementada das provas de preços/políticas

0045 mantém tabelas/modelos atuais. Helpers0044 preservam dois corpos de catálogo e o
corpo público de canonicalidade; wrappers mantêm cinco OIDs/assinaturas. Apenas seis
pares adicionais de AuditEvent entram no executor30 pares. Erros específicos de conversão
JSON retornam unknown, sem regravar eventos. Nenhum dado ou novo recibo de negócio.

US31 implementada: os três backups0044 e dois helpers novos são apenas funções SQL;
não há dados/modelos novos. Wrappers retornamfalse para22P02/22P05/22003, preservam
unknown e deixam outras falhas propagar. Declaração de payload não converte fora do
bloco protegido. Três provas do executor e duas de catálogo mantêm OIDs/assinaturas.


## US32 — modelo implementado do descarte de conteúdo —0046

ConversationContentEpoch:create/reconstitute preservam id/tenant/conversation,
control_version/through_sequence/last_activity_at/message_count/inbox_count/recorded_at/
removed_at?. Pending só transacional; finalize imutável com contagem consistente e
removed_at≥recorded_at≥last_activity_at+180dias. Epoch já final não autoriza conteúdo novo.
ConversationContentHold usa escopoRoot, reasoncode/responsável/ator/revisão/liberação,
sem expiração tácita. MessageIdentityKeys é ledger técnico de todas identidades atuais/
futuras, tupla congelada e retirement_epoch_idnullable; PKglobal/UQinboxglobal/UQs
sequence-clientkey scoped. Sem body/media/telefone/hash. FKMessage→Key, sem FKKey→Inbox
retroativa. Inbox retém identidade externaUQ eprocessedAt, markerretirement_epoch_id,
payload{} ehashNULL; o mapper não o transforma emInboxEvent de conteúdo.
Root/contatos/seq/eventos decontrole e notificações são preservados. Três projeções
puras dos donos comprovam ausência de reserva/captura/exportativo; não expõem ORM/body.


Implementado em0046_conversation_content_ret: conversation_retention_epochs (boundary
única tenant/conversation/through_sequence), conversation_retention_holds (FKUser,
reason/ator/review/release) e message_identity_keys (UUIDglobal, sequência/clientkey scoped,
inbox_event_id único quando presente). Índices de epoch finalizado/holdativo/keys por epoch.
Backfill guarda identidades deMessage sem copiar texto/hash e aceitaInbox legado ausente.
Escrowdeferred rejeita pending/parcial noCOMMIT; guards preservam recibos/markers/keys
retiradas contra UPDATE/DELETE/TRUNCATE e reuso. LowerlocksNOWAIT/savepoint evitam inversão
com workers; RCantesprimeiroSQL e UPSERT real daKey protegem snapshotsRR antigos.

Portas dos donos mantêm helpersSQL tipados; reserva inclui contact_id deRequest/Booking
mesmo semconversation_id. Exportação ativa inclui artifactRESERVED/PURGING independente
doJob;READY conserva prazo próprio. Nenhum novo FK autoriza descartar contato ouFile.
Gate195 distintos aprovado; detalhes e comandos emverification.md/contrato. IMP017parcial.


## US33 — originais de anexos implementados em0047

`AttachmentOriginalRetirement` possui13 campos: id, tenant_id, conversation_id, epoch_id,
message_id, attachment_id, file_id, storage_key, download_event_id, download_version,
recorded_at, deactivated_at e purged_at. As duas últimas datas são opcionais. Factories
create/reconstitute e transições deactivate/complete compartilham invariantes: UUIDs,
versão inteira0..2147483647, datas UTC não decrescentes e conclusão somente após
inativação. Repetição conserva fatos e horários originais. Nenhum nome/hash/URL/conteúdo
é copiado para a intenção. Pending só existe na transação; estado desativado visível
exige epoch confirmado e FileDELETED; purged exige metadados de File removidos.

`attachment_original_retirements` contém esses campos, FKs scoped para epoch e identidade
File, UQs de file_id/attachment_id/storage_key e índices de pendentes e conversa. Não há
FK para as fontes Message/Attachment que serão removidas. `file_identity_keys` contém
id global, tenant_id, storage_key global e retirement_id opcional; faz backfill apenas
das identidades atuais e recebe novos registros por UPSERT real. File.id referencia a
key; vínculo irredutível à intenção e guards impedem reuso/restauração, inclusive emRR.

Desvinculação sob epochpending exige intenção; File desativa após desaparecerem suas
referências, antes de finalizar o epoch. Constraints deferred rejeitam omissão/parcial.
Fora do executor, os contratos anteriores permanecem. Limpeza física roda fora de SQL,
sempre revoga/drena e remove staging atribuível antes do payload. Nova transação revalida,
remove Filemetadata e confirma purged_at. Hold posterior não cancela intenção confirmada.
Nomes e contratos exatos estão em contracts/attachment-original-retention.md.

Gate235 distintos aprovado; fornecedor, backup, legado não atribuível, RAM/transmissão e
categorias fora do subconjunto não são certificados. IMP017 permanece parcial.


## US34 — extensão planejada de auditoria de canais

Sem tabela/campo novo: AuditEvent mantém tenant/ator/target/action/occurred_at/details.
O detalhe de cada produtor administrativo contém provider/environment strings; testemunha
histórica fica emChannel+ChannelConnection (ambiente/versão/created_at/disconnected_at).
Retirada atômica jáexistente conservaSupportAuditRetentionReceipt eAuditIdentityKey,
sem detalhes do fato; holds continuam com revisão não expiratória.0048 planeja sófunções
SQL de prova/wrappers/backups, preservando dadosnegócio e todos osDDL0047 existentes.


US34 implementada em0048_channel_audit_retention, core6b9f014/gate94242db. Sem novo
modelo/tabela/campo: doishelpers de prova e trêswrappers combackups preservam OIDs.
Channel.created_at e histórico deconexões fornecem testemunhas porambiente/versão/datas,
sem consultar configuraçãomutável como snapshot. JSONoriginalvalidado antesJSONB para
conservar duplicatas/valoresincertos;33pares totais,12mesesUTC,17unit/arch+156PG=173PASS.
US34 convergida emd00dbc1; semretirar dadosnegócio ouprovarfornecedorreal.


## US35 — ledger e recibo técnico de texto humano implementados

- dispatch_identity_keys: id UUIDglobal,tenant_id UUID,channel_connection_id UUID,
  provider_message_id nullable String34 e retirement_epoch_id nullableUUID. ID/tenant/
  conexão imutáveis; SID null→valor uma vez, único por conexão; epoch sóuma vez. Backfill
  todosDispatch existentes; FK Dispatch.id e UPSERT real antiRR. Sem conteúdo/fingerprint.
- human_dispatch_retirements: id (=dispatch_id),tenant_id,conversation_id,epoch_id,
  message_id,outbox_event_id,channel_connection_id,provider_message_id,provider_status
  delivered|read,created_at(originalDispatchUTC). Dez campos imutáveis, scoped aEpoch/
  MessageKey/Connection/Outbox/DispatchKey, sem FK aos originais deletáveis. Data da
  confirmação consultada emEpoch.removed_at, não duplicada. PK/MessageID/OutboxID e
  conn/SID não podem representar outro vínculo; guards validam fontes antes de apagar.
Domínio HumanDispatchRetirement expõe create/reconstitute. Source de sete fatos semtenant/
root/epoch deriva da consulta SQL escopada. Retirada retiraDispatch eMessage após registrar
recibo e marcar chaves na mesmaTx; deferred exige epoch completo e originais ausentes.
Callbacks existentes estritamente técnicos continuam noInbox, não no contador inbound.


Core8b193a9/gate8640253 confirmados, revisão0049. Fonte e save no adapter próprio,
factory na aplicação e mapper por reconstitute; sem commit nos casos. Recibo inserido
marca ledger enquanto originais existem, MessageKeys retiradas e Dispatch removido antes
de Message; epoch completo e ausência de fontes exigidos no COMMIT. Callback técnico
com sete campos permanece sem corpo/telefone. Retired reader só retorna epoch concluído
com marker/tenant/conexão/SID exatos. Nenhum File/contato/reserva fora do recorte é retirado.
195 testes distintos aprovados, zero skips; US35 convergida em df4cbe2. IMP017 parcial.


## US36 — modelo implementado de retirada cadastral

ContactErasure tem14campos e factories create/reconstitute/complete; contrato exato em
contracts/contact-erasure.md. Pending: trêsIDs dasfontes presentes; complete: trêsNULL.
ReciboUUID4 é a âncora, datasUTC,180dias desdeatividade de negócio e seiscontadoresint.
A evidência final não temtelefone/nome/hash/IDderivável nem mapa deidentidades antigas.
Recibo e ledger permanecem estruturas específicas do módulo conversations, não um framework.

contact_erasures:14colunas,UQtenant/id,tenantFK; pending sóintratransação,deferred exige
complete/ausência de fontes e refs. contact_opaque_identity_keys:4colunas(idUUID4globalPK,
tenant_id,entity_kind,retired). SomenteUUID4,noFK/mapa ao recibo; reserve/UPSERT atual
antiRR e escopo/tipo imutáveis. Backfill sóUUID4 vivos; INSERT dastrêsraízes sóUUID4;
UPDATE legado não troca id/tenant nem obriga reINSERT. Complete aposentaUUID4 semrestauração.

Epoch/MessageKey/Hold recebem erased_subject_id scoped; conversation_id torna nullable,
XORvivo/erased. FKs vivas conservadas e ramo apagado scoped pela mesmaâncora/epoch/tenant,
UQs de sequência no ramoopaco. Epoch completos,keysretiradas eholdsliberados não perdem fatos;
chave cliente arbitrária pode ser retirada por ser escopada àraiz eliminada. Domínios vivos
continuamUUIDnãoopcional; consultas filtram ramo vivo, emespecialget_hold. SQL prova ramo
opaco sem criar domínio fictício. Inbox mantém epoch/ID mínimos paraearlyACK.

Remapeamentos limitados/canônicos: sujeito emAuditEvent, payload.conversation_id de pilot
Outbox terminal; controlar campos originais e não só castJSONB. ConversationEvents saem
como conteúdo180dias, auditfacts12meses permanecem. Fontes adicionais por Contact/Root em
ReservationOperation.command_payload/Booking.terms/bookingAudit.before_terms/after_terms
(JSONserializado), ReservationCommunication.contact_id e AgentTurn.receipt_scope/context/
request_snapshot preservam conjunto. HelperUS36 usa IDs explícitos mesmoapósRootDELETE;
prova que dependa de lookupRoot ausente não basta. Novas referências em sinks semFK têm
admissão corrente antiressurreição, além de coordenaçãoTenant e fenceMVCC.

0050_contact_erasure é o head implementado. Core 6b2400f/gate 388b498 publicados;
33 provas novas PG/HTTP incluem a retirada real do trio legado UUID5, replay, concorrência,
auditoria de suporte e manutenção. Gate total 293 distintos/zero skips. O dev recebeu
somente DDL/backfill e consultas de status; não foi executada retirada mutante nesse banco.
As duas FKs MessageKey→Epoch são diferidas para permitir a mudança atômica de ramo;
client_message_key é NULL no ramo apagado. O walker de JSON original conserva referências
em qualquer ocorrência de chave duplicada, inclusive escapes Unicode e termos serializados.
US35 convergida df4cbe2. Fiscal/reservas/provedores/backups permanecem fora do aceite.


## US37 — modelo implementado de auditoria operacional

Sem tabela, coluna, agregado ou port novo. AuditEvent conserva seus campos e não admite
edição de fatos. A retirada usa SupportAuditRetentionReceipt, AuditIdentityKey e Hold
existentes, com atomicidade e identidade global. Nove origens adicionais se apoiam em
ConversationEvent/Inbox técnico retirado, Epoch, ConversationHold e Policy atual.
Helpers/wrappers SQL0051 implementados;42pares reconhecidos não tornam fonte incerta
em prova. Root/Policy/Event/Hold/Epoch e demais dados de negócio são preservados.
Contrato emcontracts/conversation-audit-retention.md. Ledger jáaposentado na transação
não pode invalidar a prova de origem usada pelo DELETE; remapeamento estrito0050 é outro
contrato, preservado. Core1d1ec52/gate4c41b05 confirmados,192provas distintas/zero skips.
TrêsOIDs públicos/backups e seisfunções0050 intactos; dev0051/check/APIfria200/CLIreadonly
aprovados. US1–36 fechadas, convergênciaUS37 pendente. BASE218.


## US38 — vínculo opaco de recibos de original já purgado (implementado)

AttachmentOriginalRetirement mantém domínio vivo13campos e factories atuais. Persistência
conversation_id passaUUIDnullable; NULL exige purged_atNN e transição legítima irreversível
sobContactErasurependente, terminando comEpochopaco deâncora confirmada. FKviva(tenant,root,
epoch) permanece com ON UPDATE NO ACTION DEFERRABLE INITIALLY DEFERRED; novaFKestável(tenant,epoch) impedeórfão no ramoNULL. Identidades, versões,
chave storage e datas permanecem imutáveis. Nenhuma tabela/coluna adicional.

PurgedAttachmentOriginalReceipt é projeção pura frozen/kw_only deid,tenant_id,epoch_id e
purged_atNNUTCfinito, reconstitute semgeraridentidade/data; nãoéagregado vivo nem aceita
save. get retorna união explícita. BaseSQL guards validam todaaprova, mappernãoinventaUUID.
Contrato emcontracts/purged-original-contact-erasure.md; spec/plano/tarefas/análise
precederam core3918af2/gatee58af0c.165distintosPASS/zero skips; dev0052 somenteDDL/status.
Convergência pendente, BASE220. Nenhuma entidade principal nova.


## US39 — auditoria de purgaoriginal noexecutor existente (implementado)

Semnova tabela/coluna/model/agregado/port. AuditEventorigemattachment_original_retirement/
purged entraem43pares. Recibo/chave/hold deauditoria jáexistentes permanecem mínimos.
Fontes AttachmentOriginalRetirement13campos,Epoch/MessageKey/Inbox/FileKey eopcional
ContactErasurecompleta nãoalteradas. Subjectstring representaRootviva ouâncoraopaca
legítima; nenhumcampoextra/mapa. Canonical suportaassessmenthistórico de receipt anterior
àerasure; readinessdeexclusão exigeerasurejáconcluída naqueleassessment. Contrato em
contracts/original-purge-audit-retention.md. Spec/plano/tarefas/análise precederam
core64b9153/gate05e2eea.113distintosPASS/zero skips,dev0053 sóDDL/statusreadonly. TrêsOIDs
e10funções0052intactos. BASE222;convergênciaUS39pendente,IMP017parcial.


## US40 — origem de limpeza de conhecimento carregado (implementado em0054)

KnowledgeOriginalRetirement domínio6campos:document_id,tenant_id,file_id,storage_key,
removed_at,purged_at?; create/reconstituteexplícitos/complete(now) idempotenteUTC,3UUIDs+
StorageUUID, purged≥removed, semgeraridentidade/data. Persistência4campos, removedderivado
doKReceipt9 eStorageKeydoFileKeyimutável. Primarylifecyclemapincluiclasse.
KnowledgeOriginalSource4campos t/document/file/storage, purefrozenvalidado, emSnapshot
original_sourceopcionaldefaultNone. Candidate2campos t/doc. Novoportpróprio,get/candidates/
finish/counts. KnowledgeRetentionReceipt mantém9campos+VersionKeys6; uploadremovedaceita
somente1keyv1, manualpreserva1..100. SnapshotpermiteUploadsomentehasFile+Sourceexata+1v1;
manualmantémsemFile. KnowledgeRetentionStatus adicionabusy.

FileIdentityKey5campos comknowledge_retirement_idnullable,0/1dentreduasorigens; nãoháenum
ouhashadicional. FKs/constraints/guards exatos emcontracts/knowledge-original-retention.md.
Novos4campos não duplicamversionId/filename/hash/data/estado. Nenhumalt em43paresAudit.


US40 implementada: a migration `0054_knowledge_original_ret` registra somente os quatro
campos da origem; os demais continuam derivados. A porta física é consumida pelo executor
próprio, com SQL→FS→SQL e confirmação após commit. Metadados/exports não expõem original
retirado; leases existentes continuam bloqueando retirada lógica. Nenhum dos 43 pares de
auditoria foi alterado. Cardinalidade múltipla e arquivo compartilhado continuam protegidos.


## US41 — coorte de revisões sobre um original (implementado0055)

Sem tabela/coluna/agregado/port/enum novos. MesmaOriginal4/projeção6/Source4/Key5 daUS40.
KReceipt continua9campos eVersionKeys6; ramoupload admite1..N consecutivas a partir1,
semduplicarconteúdo/ordinais/lista deFiles. SQLSource6retornaV1âncora eprovacoorteinteira;
SQLComplete comprovaausênciasportodasKeys, com cardinalidadehistoricamenteimutável.
N1delegação0054exata; pluralexplicitaPpróprio/sucessor/targetedcleanup/whole semassumir
sucessãopeloordinal. Physicallifecyclepending→purged/sameFileúnico permaneceUS40.
Contratocompleto emcontracts/knowledge-metadata-original-retention.md. Core0055 publicado em64c2633; gate49críticosPASS, fechamento emverification.md.


## US42 — identidade por original físico (implementado0056/R89)

OriginalSQL4 mantém document_id/tenant_id/file_id/purged_at; PKfile substituiPKdoc,
semUQfile duplicada. UQscope eFKstripla/restrict/deferred existentes mantidas; índices
pending(Doc,File) e(t,Doc,File) permitem irmãs. Origindomain6 mantém factories e fatos;
Source4 vira tuple noSnapshot/remove, Candidate3 adicionafile. KReceipt9/Keys6/FileKey5
iguais. Nenhum contador, versão→Filemap ouhash adicional persistido.
GlobalComplete valida todosoriginais (pending/purged mistos) e todasKeys após retirada;
físicaatualiza sóFile exato. CursorDoc/File é transitório, não novoestado de negócio.
Freeze emcontracts/knowledge-multi-original-retention.md, nenhumcódigo0056ainda.


US42 implementada: Original mantém quatro campos, PKfile, UQscope e FKs intactas.
Snapshot.original_sources substitui o singular e contém Source4 ordenados/únicos;
Candidate3 e get/Complete(t,doc,file) exigem identidade exata. Nenhum hash, mapa ou
contador adicional persistido. SQL0056 conserva três OIDs/assinaturas e backups exatos
knowledge_0055_*, com single0055 delegado. Core ebe483f/gate4fe3374:110 distintos
aprovados sem skips. BASE228; T403–404 pendentes, IMP017 parcial.


## US43 — comprovante e identidade de cópias de encaminhamento (implementado0057/R90)

HandoffContentRetirement5 UUID(t,epoch,handoff,notification,event), frozen factories
create/reconstitute explícitos semgerarID/data; mesma validação deUUID no dominio. Source3
h/n/e pura, validada e não persistida; portnovo sources/save. Receipt SQL mantém5colunas,
PKhandoff/UQnotification/event/epoch, FKEpoch(t,id) eEvent(t,id)RESTRICT; semRoot/autor/
recipient/reason/summary/hash/chave/instante copiados. Scope/revisão/datas vêmEpoch existente.

handoff_content_identity_keys4(id,t,kind,retired) PK(kind,id), FKtenant/CHECKduastags,
false→true irreversível comReceiptpending. Backfill sóidentidade de fontes atuais. Necessário
para antiRR; namespace tipado preserva colisorentreHandoff eNotification, não há vínculo
comphone/identidadeprivada. FatosmetadadosSQL comguards, não novo agregado de negócio.
Evento e assumed/close âncoras mantêmfatos e reason apenasNULL emretirada autorizada.
Contrato emcontracts/manual-handoff-content-retention.md;0057 implementada em298a952.


US43 verificada: Receipt5/Key4 mantêm exatamente os nove campos técnicos planejados,
namespace PK(kind,id), backfill IDs e cinco guards. Source3 não persiste conteúdo.
BEFORE toca apenas key existente; AFTER de INSERT real registra/UPSERT e preserva
ONCONFLICTdedup sem keyórfã; retired irreversível sócomReceiptpending comprovado.
Event e suas âncoras técnicas permanecem; somente reasonNULL autorizado. Campo Root
continua obrigatório, cadastro comhandoff protegido e nenhuma anonimização declarada.
Gate85/BASE230; convergência/fechoT413–414 pendentes.


## US44 — testemunho técnico associado à época opaca (implementado0058/R91)

ConversationEventModel.conversation_id optional +handoff_retirement_epoch_id UUIDoptional,
XORlive/opaco, FK(t,marker)->Epoch(t,id)RESTRICT, UQ(t,marker,rev), opaco sóhandoff/assumed/
closed comreasonNULL. NenhumDML/backfill/UUID/counter novo. R5/Key4/ContactErasure14/seis
contadores(incluievent_counttotaloriginal)/Epoch/MessageKey/Hold/Originalpreservados.
Eventretém2/3testemunhos técnicos exatos e marker apontaR5.epoch; estejátemerased_subject_id.
NenhumRoot ouâncora duplicado. FactoriesDomainEvent vivos não mudam, mapperrecusaOpaque e
exportProjectionfiltraRootNN. Contrato completo manual-handoff-contact-erasure.md.


0058 confirmada no corefe669da e gatec5541b7: Event tem12colunas SQL, com um único
marker novo privado e conversation_id nullable; DomainEvent continua vivo com11campos.
XOR/FK/UQ e guards impedem criar/reintroduzir/alterar/apagar witnesses opacos. R5/Key4
continuam5+4campos, Erasure14 e os seis contadores intactos. event_count mede a fonte
anterior à operação, não as linhas restantes. Marker aponta sempre EpochR5, mesmo
com outra época posterior; nenhuma cópia de RootID/telefone/hash ou mapa novo.
Prova opaca independe de Root/Audit/papel atuais; seleção viva exige audit manual
canônica.93distintos aprovados; BASE232, T421–422 concluídos.


## US45 — prova de auditoria manual/opaca (implementada0059/R92)

Nenhuma tabela/coluna nova. SupportAuditReceipt5 eAuditKey2/SupportAuditHold10, R5/Key4/
ContactErasure14/Epoch/Event continuammesmoscampos e invariantes. UmhelperSQL puro não
persistido retorna(canonical,parent_ended), não aggregateDTO/Domain novo. Manuallive
canônico parahold e parentfalse; completoopaco permiteprova própria semRoot/otherAudit/
papelatual. Canonicalhistorynão exigeclockCER<=oldassessment; ParentEnded exigeagora.
Nenhum payload/action/IDRoot/Event/telefone/hash é copiado paraLedger. Trêsclassifiers
comOIDpreservado/backupsconversation_audit_0058_ e umhelper; schemaAlembicsemnovosDDLde
tabelas. DOWNconservador qualquerReceipt/Hold/retiredKey, semcamposparasupportrollback.
Contrato manual-handoff-audit-retention.md; core2d8a889/gate4ae18b5 confirmados.


BASE234/gate71: tabelas/colunas/índices/FKs/triggers anteriores permaneceram idênticos
no roundtrip0059; só trêsfunções públicas comOIDpreservado, trêsbackups ehelperpuro.
Receipt5/Key2/Hold10 continuam mesmosdados, semcopiarCategoria,EventID,RootID,payload
ouPII para manutenção. A recusaDOWN é conservadora para qualquerhistóriacomum e
não autoriza apagá-la. Convergência150b939/fechoT430 concluídos.

US45fechada após150b939; corretivaFR3865fa9189 somou17provasfocaisàbase71. Gatefinal
88distintos=62PG/HTTP+7unit+9APIcomfakes+10arquitetura, zero skips. SQL0059/minimos
preservados; GETPOSTnotificaçõesrevalidamJWT apósTenantwait. IMP017parcial.


## US46 — leitura tardia no Source existente (implementada0060/R93)

Nenhuma alteração de tabela/coluna/índice/FK/trigger, Domain/port/DTO ouprojeçãoSource3.
R5cincoUUIDs/Key4/Erasure14/Epoch/Event e contadores existentes; readAt não é copiado.
Notificação mantém status/read/updated próprios enquantoviva; primeiroreadválido após
close satisfazSourceatéassessment, semnovo clock de negócio. PendingusaEpoch.recorded
fixo; terminalmínimo eUS44/45 não dependemdaNremovida. ÚnicafunctionSource/OID/backup
handoff_content_0059_live_source, bodyvariapredicate. DOWNconservadorhistoryR5/retired
Key, semmetadadospara distinguir leituraantiga/tardia.0060core5d6264a verificada.


BASE236/gate41: coluna,FK,índice,trigger e tabelas idênticos no roundtrip. Público
SourcepreservaOID/args/STABLE/TABLE3, backuphandoff_content_0059_live_source; sóbody
dataleituraatéassessment. Epoch.last_activity continua clock de negócio, R5não
copiareadAt. Conteúdo→cadastro→auditmantêm todosmínimos/clocks. T438–439 concluídos.


## US47 — mesmos mínimos e testemunho de devolução (R94)

R5cincoUUIDs/Key4/Erasure14/Epoch/Source3inalterados. ConversationEvent mantémtodosos12
campos; sóCHECKsubjectopaco passaaceitarreleased comreasonNULL. QuatroeventosH2/A3/R4/C5
reancoradosnoEpochR5; Started1removido; Erasure.event_countcontinua5original. ConvNULL/
markerNN nunca viraDomainEvent/exportvivo. SemR5readAt/PII/hash/mapa3Roots/clockpersistido.
CincoOIDs/umhelperpuro conformecontratoR94, semPK/FK/index/DMLnovo. H.resolvedBy/At pertencem
àdevolução, nãoCloseposterior; fontes/guardslexatosprotegidos. DOWNpreservahistória5 e
continuaaceitandolegados3/4comprovados, semdadoextra sóparadowngrade.


US47 implementada pela revisão `0061_handoff_release_retention` no core060d8a0.
O gate58 confirmou os mesmos campos, cinco OIDs preservados, quatro fatos opacos
H2/A3/R4/C5 e contagem original de cinco eventos. O CHECK admite `released` apenas
no ramo opaco, com motivo nulo. Leitores de domínio/exportação continuam excluindo
esses fatos. Nenhum mapa de raízes, nova chave, índice, FK ou cópia da leitura.
Downgrade preserva v3/v4 opacos e recusa história v5 antes de qualquer DDL. BASE238.


## US48 — papéis distintos, nenhum campo novo (R95)

R5cincoUUIDs/Key4/CER14/Epoch/Source3/Event12inalterados; nenhumCHECK/índice/FK/coluna
novo. A3.actor provaquemassumiu, H2.target continua destinatárioN, jápersistidos comFK
scoped. V4Root.assignee=A3.actor; v5Root.assigneeNULL. Opaques econtagens3/4 e4/5
respectivamente iguais; nenhummapaRoot/readAt/PII ouAuthorcurrentrole novo. QuatroOIDs
combackupsexatos, DOWNantigaigualdadecomprovável pelos mesmosfatos, semnovametadado.


US48 implementada pela0062 no core6607c89/gate43. Nenhuma alteração de coluna,
restrição, índice, FK, trigger ou model Python. As quatro funções e seus backups
exatos mantêm assinaturas/OIDs; o helper existente troca apenas igualdade do autor
pela exigência de autor não nulo. Fonte/prova conservam destinatário original e
FKs scoped. Três/quatro testemunhos e contagens4/5 comprovados. BASE240.


## US49 — alvo ausente, destinatário real e mínimos existentes (R96)

Nenhumcampo/model/PK/FK/CHECK/índice/trigger/helpernovo. H2.target/H.assignedNULLéorigem
manualreal, N.recipientFKapontapessoaefetivamentenotificada; readnãoécopiado. R5cincoUUIDs/
Key4/CER14/Epoch/Event12/Source3/countersiguais. H/C,H/A/C,H/A/R/Copacos2/3/4econtagens
originais3/4/5. RawManualAudit1stringcontrol_version vsdirigido2, semtarget:nullinventado.
ReceiptAudit5/Hold10járegistramproteção antesR5; fatoauditnãodependeNmutável, ParentEnded
sóapósCER. SeisOIDs/backupsR96 eDOWNdetectaH2targetNULLemR5ownEpochouAuditReceiptlive,
semmapaRoot/hash/novadado sóparareversão. Prazos/autoridade atuais intactos.


US49 implementada pela0063/core5e7c1ca/gate58. Zero alteração de tabelas, campos,
constraints, índices, FKs, triggers, models ou helpers novos. Seis OIDs preservados e
backups exatos; N.recipient é o destinatário real mesmo sem alvoH2/H.assigned. Witnesses
2/3/4 e event_count3/4/5 verificados; mesmo R5/Key/CER/Epoch/Source. ReceiptAudit5 e
Hold10 continuam válidos após Nextra legítima, sem depender de Nmutable no fato audit.
DOWN identifica as duas origens antesDDL e mantém dirigidos3/4/5(otherassumer). BASE242.


## US50 — unread conhecido, nenhum dado adicional (R97)

Source1OID/TABLE3/backup0063único. N jápersisteUNREAD/readAtNULL/updatedCreated, nãoaltera
model/statusenum; runtimeapenasdeleteexistente, semmarkread. R5fiveUUID/Key4/CER14/Epoch/
Event12/contadores/opaque2-3-4/count3-4-5inalterados, semflagreadAt/Rootmap/campo novo.
Terminal/CER/Auditindependemleitura. READprovaantigadelegadaexata; UnReadstatus/date
estritos/targetnullableeRaw1/2conformeorigem. DOWNanyR5/keyretiredbeforeDDL porfalta
legítimadainformaçãodeleitura, sempersistirmetadado sóparareversão.


US50 implementada na0064/core6f1b539/gate62. Um OID Source e um backup exato;
nenhuma tabela, campo, helper, model, chave, FK ou índice alterado. R5 conserva só
cinco UUIDs; N foi retirada unread sem UPDATE de leitura. Epoch/CER/eventos/auditoria
mantêm formatos e prazos. READ anterior delegado e relógios divergentes protegidos.
Downgrade recusa todo R5/chave retirada, sem fabricar evidência de leitura. BASE244.


## US51 planejada — R98, sem0065aplicada

HandoffContentRetirement mantém5UUIDs, PKnotification_id; H/E/epoch compartilhamgrupo1..100
com3índices(tenant,epoch/handoff/event), mesmasFKRESTRICT eDomain/Source3. Nenhumoutrocampo.
HNidentitykey4 N+1pergrupo; aposentarsócomcoberturaexata. Sourceplural2..100READUNREADoriginal
manualbroadcast, singularbackup0064. Doishelpers tipadoscobertura/ausência,8OIDsbackups.
Cadastro2/3/4witnessúnicos/count3/4/5; AuditdedupEventoIDantesambiguity. DOWNpreDDLoldUQs
incompatíveis recusados; singulares0064históricos mantidos. VercontratoR98paraordem.


## US51 — resultado local BASE246

Core5a515f8/gateda76bd1 publicados e confirmados:59distintosfinalPASS(49PG/HTTP+10arquitetura),
32críticos+27complementares/zero skips/zeroSQLfuncionalfix.2testissuesiniciais recuperadas
(JWTantespulo180dias expira/colunaAuditid); sócasosafetados rerun, XMLs originais mantidos.
3flowsmistos→content/CERuniqueFacts/count3-4-5→ownAudit12mo, homogêneosREADUNREAD,
100retira/101protegewhole/4SQLpartialzerokeyretired/bulkINSERTarmaN+1/saveidempotente,
extraRootOnly/clock/outboxNthantesedepoisR5/hold/failedCOMMITcancelcyclescontentCER/
JWTwaitTenant404/recipientSiblingdenied-ownallowed/oldRRrestore/oldAuditrecordedpreserved.
7migownrevision8OIDs/backups+2helpers/fullcatalog/schemaexpectedzeroDML/RCNOWAIT2ways/
UPDOWNlive, pluralR5live-opaqDOWNrefuse e3legadossingulares0064READ-UNREAD-otherassumer
DOWNcompatíveis. 3runtimefiles/fixtureoptin/defaultsintactos/DomainR5Source3portscaseiguais.
Ruff/formato1086/mypy1020/deps131/devtest0065normalUP/checkzeroop/API3x200/3CLIreadonly/
cold297FKPASS. Nenhumretentormutanteemdev/deploy/pago/provider/provaexterna. Docsreutilizam
gate, T478convergênciad3a146d/T479fecho concluídos;IMP017parcial/decisõesexternasmantidas.


## US52 planejada — R99, sem0066aplicada

Source1OID/backuphandoff_content_0065_live_source;somenteprovaNlateM/I/Kcanônica própria,
i.processed=N.created/(H.created,H.resolved],original>=1/2..100. R5cincoUUIDsPKnotification/
Key4/Source3/Epoch/CER14/Event/minimos e3índicesinalterados. Semcampopessoal/clock/payload
novo. DOWNanyplural-unknown-orphanantesDDL/singles0065compatíveis; contratoR99.


## US52 — resultado local BASE248

Coreb17660b/gatee0b7f9fpublicados/confirmados.42PG/HTTPdistintosPASS/zeroskips,25críticos+
17complementares;0SQLfuncionalfix. CollectionerrorinicialimportDomain(0.43s)semcasosPG,
corrigidoantes4first/arquivadoem/tmp/us52-collection-error.{xml,log}/nãocontado. XMLs4first/
14rest/7migration/17comp todosPASSsemoverlap. Arquitetura10US51reutilizada,nãorecontada,
nenhumappruntimealterado. Ruff/formato1089/mypy1022/deps131/devtest0066normalUP/checkzeroop/
API3x200/3CLIreadonly/cold297FKPASS. Source1OID/backup0065/functions-only/0novosdadoshelpers.

3flowsreaisWAITING/HUMAN/READUNREADmistos/received!=processed→180allcopies→R5porN/keysN+1
→CER2-3-4facts/count3-4-5→ownAudit12mo; queuedpréH/processduranteHprovadocomoptinsemforjar.
Unknownsemwitness/pósresolve/badI/hold/atomicfailedCOMMITcancelcyclescontentCER/oldRRlateN/
JWTwaitTenant404/oldAuditHoldcanonicalLate→CER→auditpreservaoldrecordedPASS. NegativoUS49
adaptadoSÓNlate.updatedincerta, todasasserçõesintactas; old0065latecanônicaprotectedownmig.
Mig1OIDbackup/fullcatalog/schemazeroDMLtableDDL/RCNOWAIT2ways/UPDOWNlive; pluraloriginal
0065 e0066late live-opaqDOWNrefusepreDDL/singularesREADUNREADotherassumeropaqcompat.
RevisionID0066_handoff_late_notice_sets(29chars),basename0066_handoff_late_notification_sets.py.
SemretentorDev/deploy/provider/pago/provaexterna. T486convergência4347fb7/T487fecho concluídos,
IMP017parcial/D04/fiscal/reservas/backup/FE/018G1preservados.


## US53planejada — R100, semschema/runtimeaplicados

Nenhumtabela/coluna/migration/Domain/portnovo. Cursors3UUID|None emvalorcompositionfrozen
reprFalse/RAM/semoutput;resultcontagensporcontent-contacts-audit|None parastageStopped,
falhabusca{"failed":1}mantémcursoranterior. SemouterTx/cursorpersistente/leaseglobal.
Resultadosreutilizamrecibosmínimos/guards atuais; head0066/297FKiguais.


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


## US54planejada — R101, sem0067aplicada

R5cincoUUIDs/PKnotification/Source3/2FK/3índicesiguais, muitosH↔E nomesmoEpoch/Nunique.
12OIDsbackup+2helperstipadospuros EventArrayreduce/rawAudit expectedActorUUID; nenhumcampo/
mapaRootPII/tabelanova. ÚnicoCHECKEventSubjectpermiteopaqueH-A-R-C-T-Reopened reasonNULL,
mesmas12colunas/FKMarkerEpoch. Witness2..N/CER.event_countN, cadafatoúnico. 45ºAuditT12mo,
Receipt5/AuditKey2/Hold10inalterados.3infrafiles/sourceNallpairs/deleteallN-H-E/CHECKmodel.
DOWNporformalegacyexacteReceiptTantesR5; noDDLsemRCfullNOWAIT;contratoR101.


## US54 — histórico manual inteiro no primeiro corte H (0067)

A revisão `0067_handoff_manual_history` mantém os campos, PK, FKs e índices dos
recibos existentes. `handoff_content_retirements` continua com cinco UUIDs, PK da
notificação e três índices: várias relações H/Event podem pertencer ao mesmo Epoch,
com bijeção H→Event e Event→H e notificação única. As fontes continuam com três UUIDs.
A única alteração de tabela é `ck_conversation_events_subject`: testemunhas opacas
admitem também `transferred` e `reopened`, com razão nula, além dos quatro tipos antigos.

Doze funções públicas preservam OID, assinatura e volatilidade; seus corpos anteriores
ficam nos backups `handoff_history_0066_`. Dois auxiliares IMMUTABLE recebem composites
existentes: `handoff_manual_history_reduce` valida a sequência inteira antes de emitir
linhas; `handoff_manual_history_audit_matches` verifica o fato e o JSON bruto, incluindo
chaves duplicadas decodificadas. Não há tabelas, colunas, tipos compostos genéricos,
backfill ou nova cópia de conteúdo pessoal. Aposentar chaves exige cobertura integral
do Epoch, antes de excluir N e todos os H distintos; razões H são redigidas por conjunto.

O primeiro corte admite 3..100 controles e 1..100 notificações. Eventos 2..N são
preservados uma única vez no CER, que conta os N eventos originais incluindo Started.
O Epoch usa seu próprio prefixo após novos controles; CER da forma nova protege quando
o cadastro avançou além desse corte. Auditoria acrescenta o 45º par `conversation /
transferred`, com prefixo próprio e mesmo prazo de 12 meses UTC. DOWN confirma a forma
0066 e a prova opaca antiga exata, além de bloquear recibos novos H>2/T antes de R5.
[Contrato R101](contracts/manual-handoff-history-retention.md), core `031b782`, gate
`1dbb47d`: 88 testes PASS. Documentação BASE252; convergência `2c015fa` e fecho US54 concluídos.


## US55 planejada — R102, progresso somente em RAM

Nenhum schema, tabela, coluna, migration, Domain ou port novo. Recibos existentes do
original, com quatro UUIDs e dois instantes (removed_at/purged_at),, prazos/holds/fences e states atuais permanecem. Valorcomposition
frozen `KnowledgeDataRetentionCursors` contém knowledge/originals_document/originals_file
(UUID|None), reprFalse e par físico ambosset/unset. Resultado possui duascontagensporstage
ouNone se stop e cursorsprivate. EOF por etapa e restartNone; nada persistido ou exportado.


## US55 — resultado R102, sem alteração de esquema

Três arquivos de composição/CLI/entry coordenam os ciclos públicos existentes.
`KnowledgeDataRetentionCursors` contém progresso lógico por documento e físico por
par documento/arquivo, tipado, frozen e somente em RAM, sem representação pública.
`KnowledgeDataRetentionCycleResult` separa `knowledge` e `originals`; etapa não iniciada
por parada é None. Status usa as cinco contagens lógicas e as contagens físicas atuais.
Nenhuma entidade de domínio, port, tabela, coluna, índice, FK ou migration foi criada.

O recibo original continua com quatro UUIDs e removed_at/purged_at. A confirmação
física só conta depois do COMMIT pertinente; unlink confirmado pelo storage e recibo
pendente após falha são estados distintos e recuperáveis. Retentativa não regenera
bytes nem cria novas origens. O operador local não passa a ser suporte com escrita.
Importações frias registram models existentes: 472 FKs combinadas e 398 apenas no novo
módulo, sem HTTP. O subgrafo297 da US54 não era o esquema completo e não houve DDL.
Core `2b488f2`, gate `5da645a`/47 PASS, BASE254. Convergência `23fd76b` e fecho US55 concluídos.


## US56 planejada — R103, três OIDs e um helper sem schema

R5cincoUUIDs/PKN/Source3/Event12/CER14/Keys/Epoch existentes preservados. Membership
STABLE recebe(Epoch, movingRootUUID),retorna(event_id,control_version,owner_epoch_id)
sem persistir atribuição. Owners faixas disjuntas dos epochsH-bearing, note-onlynão
duplicaEvents. Prefixoporcontrol+throughSeq não depende deepochfuturo. Corpuslive≥1
Messageporcorte comoDomainatual; notasatisfazsemnovoInbound. Nenhumcampo/mínimoalterado.


## US56 — resultado R103, sem alteração do esquema de tabelas

0068_handoff_history_cuts preserva R5 cincoUUIDs/PKN, Event12/CER14 e todos os campos,
índices, CHECKs e FKs existentes. Source/Terminal/Witness mantêm OIDs/ABIs/volatilidade
com backups exatos `handoff_cuts_0067_`. O helper SQLSTABLE
`handoff_history_cut_membership(Epoch,uuid)` retorna três campos transitórios:
`event_id`, `control_version`, `owner_epoch_id`. Não persiste mapa de atribuição.
Faixas disjuntas pertencem aos epochs H-bearing; epochs de notas não recebem eventos.
Cada novo corte contém uma Message recebida ou nota, conforme Domain/CHECK atuais.

Prefixos usam control e through_sequence próprios, inclusive quando a linha ainda
está pending no BEFORE da conclusão. CER combina testemunhas vivas/opacas do sujeito
próprio, com dono único por evento. Três funções públicas e um helper são todo o delta;
catálogo, corpos anteriores e esquema de tabelas foram conferidos em manutenção real.
DOWN recusa múltiplos epochs H-bearing por Root/CER antes DDL; singles antigos compatíveis
permitem ida/volta. Core3ee2d40/gate593fb28/39executadosPASS+10arquiteturaUS55reutilizados.
BASE256, convergência `b50150d` e fecho US56 concluídos; H/N-only zeroMessage fora deste recorte.


## US57 planejada — R104, limites sem mensagem

Epochmantémdezcamposdomínio; message_count0admitido cominbox0 eCtrl/through≥1intestritos.
Modelmantémcolunas/PK/FKs/scopeUQs/índicesexplícitos; UQlive/opaqboundary inclControl,
CHECKcount>=0. Snapshotnovo has_handoff_contentbooldefaultFalse é valorvolátil/não
persistido/exportado. ZeroH-bearing seqempata/Ctrl↑/ownR5; nota seq↑Ctrligualnonowner.
RecibosR5fiveUUIDs/Event12/CER14/Keysatuais intactos; ownersemcampopersistidonovo.
0069planejada4OIDs/backups68/nenhumhelper/DML/tabela-coluna; DOWNzerorefusepositive68compat.


## US57 — resultado R104, fronteira por conteúdo e controle

0069 preserva as colunas e FKs, mudando somente duasUQs de fronteira (liveRoot e
opaqueCER) para incluir control_version e o CHECK para message_count>=0. DomainEpoch
mantémdezcampos/factories/reconstitute/intsestritos/Ctrlthrough≥1, zeroInboxquandozeroM.
Snapshothas_handoff_contentbooldefaultFalse é somente RAM, não coluna/exportação.
Modelo/adapter/case/domínio são os quatro arquivos existentes alterados.

Ready/Complete/Source/Member mantêm4OIDs/ABIs/volatilidade/backups handoff_zero_0068_.
Memberjáexistia; nenhumhelper/tabela/coluna/PII novo. Pares(seq,ctrl) ordenam/fracionam
prefixos, zeroownH/R5 comCtrl↑, nota-onlyseq↑nonowner. Zero não criaM/K/I; CER14/Event12/
R5fiveUUIDs/keys atuais permanecem. DOWNrecusazeros/seqduplicadas e preservacomposições
positivas68/legacy67compat antesDDL. Core89d5c2d/gated2a91af/57executadosPASS0skip,
BASE258; convergência `3329844` e fecho US57 concluídos, não conclusão do pacote017.


## US58 implementada — R105, gatilho preservado pela chave

AgentTurnmantémcolunas/Scope10keys/modelseconstraints0036excetoFKfk_agent_turn_trigger:
(t,Root,trigger) passaMessage→MessageIdentityKey(t,Root,id)RESTRICT. NovaUQKeyescopada,
nenhumacoluna/hashPII/mapa/tabelanova; output/H/request/eventFKsintocados. Turnreceipt
continuacomRootContactUUIDs/CERprotegido. TrêsOIDsexistentes3backups+helperTtypedSTABLE
bool+triggerfn/doistriggers, 0DML. HandlerprepareRC/finishRRliteral, keyretirednãoadmite
novacaptura/DELETE/TRUNCATEdestrutivo. DOWNrecusatriggersemMoriginalantesDDL.


0070_cancelled_turn_content aplicada normalmente em dev/test. Três OIDs preservados:
conversation_retention_has_capture/conversation_content_is_protected/lock_sources,
backups turn_capture_0069_; helper agent_turn_has_terminal_cancellation(agent_turns)
STABLE e função trigger protect_agent_turn_trigger_identity() VOLATILE, triggers
agent_turn_trigger_identity INSERT/DELETE e agent_turn_trigger_truncate TRUNCATE.
Única nova constraint uq_message_identity_keys_conversation_scope(t,Root,id), FK
fk_agent_turn_trigger ancorada em K; demaisFKs/corpos0036 literais. ZeroDML de negócio,
zero coluna/tabela persistida nova. 18FKs próprias deAgentTurn nas composiçõespilot/worker/turn
resolvidas semHTTP; worker completo557FKs. Limite de registros globais isolados
documentado emverification/T539 e pendente para próximoSpecKit. DOWN recusado antesDDL comKretirada/Mausente; legadoMvivocompat.
Helper cobre A antesretirada eD/E apósMausente/InboxseladoownEpoch, B/Ctransitórios
inconclusivos não são consultados pelos guards0046: nenhumciclo Source/Ready/Complete.
Turn mantém Scope10chaves e IDs Root/Contact; CER continua bloqueado. Modelos futuros
permanecem planejados. Corebbed6eb/gate43/BASE260; convergência `258d98f` e fechoUS58 concluídos.

FechoUS58 confirmado após convergência `258d98f`; próximo próprioSpecKit, IMP017parcial.


## US59 implementada — R106, recibo após retirada cadastral

AgentTurnmesmalinha/ID, conversation_idnullable, Scope10live→8opaque(-Root-Contact),
FKestáveladicionalt-trigger→K(t,id), FKtripla70preservada e2CHECKsbifurcados. Semcampo/
tabela/hash/mapa/counter novo. DomainUUIDvivo não reconstituiopaq; repo/mapperfiltram
ounegam. Holdliberado/Audit/uso preservados; replayadminPortreadonly provado sem
Domainfake/mutação; novoHoldopaqnegado. CER14/Outboxpayload+reanchor eK/E/Iexistentes
inalterados.6OIDs/2helpers/2triggersHold/backups turn_erasure_0070_; DOWNsemRootTrefuse,
TlivecomMretirada70compatível. Detalhes eDAG no[contratoR106](contracts/cancelled-turn-contact-erasure.md).


0071_cancelled_turn_erasure aplicada normalmente emdev/test. AgentTurn mesmaPKid/
colunas, Rootnullable somente naformaopaca; Scopeexato8chaves semconversation_id e
contact_id. FKfk_agent_turn_trigger_identity(t,trigger)→K(t,id)RESTRICT foiadicionada;
FKtripla70permanece. DoisCHECKs receipt_scope/context_binding bifurcados, nenhuma
UQnova oucampo/tabela/mapa/contador adicional. ReceiptScopeDomain10UUIDsvivospermanece,
mappernegaopaq/queriesfiltramRootNN e saveopaqueconflict antesinserção. SourceRows
zero, snapshots/tokens/answerNULL, versões/classificação/marcas/uso preservados.

CER14/OOpayload0050reanchor/K-I-Eexistentes preservados. OpaquehelperderivaCERviaK→E,
modeexpectedUUIDpendingRC/complete parafinalproof; modeNULL exigeCERcomplete eIDsNULL
paraadminreplay. NãochamaSourceReadyEpochCompleteERComplete/nemCurrentConfig.6OIDs/
6backups turn_erasure_0070_/2helpers/2newHoldtriggers, BodylegadofinishRRpreservado.
ReleasedHoldmesmaPK eprimeiroliberador, históricoDELETE/TRUNCATEprotegido; Portreadonly
específico preservareplayFR140semDomainfake/auditmutação. Registryexplicitodemodels
reusadoprenv/pilot/turn:87tabelas570FKs completos. DownRootNULLnegaantesDDL; Rootlive
comMpresenteOUretirada70compatível. Corec273ce2/gate42/BASE262, convergência `f62ebb2` e fechoUS59 concluídos.

FechoUS59 apósconvergência `f62ebb2` confirmada; IMP017parcial/próximo próprioSpecKit.


## US60/R107 — recibo de transporte reutilizado

Nenhuma tabela/coluna/PII nova. AgentTurn outputFK mudaM→K scoped70, guard novaassignment
lockKfirst/liveM; demaisFKs/Scope/campos preservados. human_dispatch_retirements conserva
10campos técnicos reais semMember inventada, aliasDispatchRetirement/DispatchSource puro.
QuatroOIDs/backups71/3helpers e1triggerfn+1trigger conforme [R107](contracts/agent-reply-conversation-content.md).
Input e output própriasK mesmoEpoch; fases intermediárias sóownpending/RC/recibostodos
antesK. HistóricoEcompleted independente deconfig/hold atual, Protected bloqueianovo.
Portoutputas_of passaClock real; readerprojetaestadodeR/OO semcorpo ouDomainMessagefake.
Root/Contact/CI/T permanecem, CER/dispatchTo preservados, nenhum efeito de disponibilidade.


## US60 implementada — R107, transporte automático com cadastro preservado

0072_agent_reply_content/down71 aplicada normalmentedev/test. SóFKAgentTurnoutput
tripla trocaM→K(t,Root,id)RESTRICT/UQ70existente. NovooutputguardlockKfirstNOWAIT/Mlive
naatribuiçãonãoNULL, unchangedskip efinishRRintacto; triggerCapture70/guardReceipt71
preservados.4OIDs/backups reply_content_0071_ e3helpers específicos, nenhuma tabela/
coluna/UQ/counter/PII nova. Ledger10camposhuman_dispatch_retirements reutilizado, alias
DispatchRetirement/DispatchSourcepuros, sourceautomaticoreal/MemberNULL/nemautoriafake.
Sourcebranchhumanbackupliteral; SourceautomáticoTknownreasonreplied/2markers30/zero
H-request-extras, própria entradaK-I-OO piloto/saídaK-D-OOsend-CBcanonical entregueread.
OwnR/DKantesKsindependentorder/bulk→D→Ms→I→Epochcompleted, prova localhistorical não
chamaCurrentRole/config/Holds/EpochComplete recursivo. Protectedbloqueianovahold/future.
Readerportas_ofClock eTurnOutputState realdeownR/Ecompleted, semMessagefabricada.
Root/Contact/CI/T/Scope10mantidospara contratos atuais/JWT/replay/callbackTo; CERprotegida.
Corefb97501/gate41/BASE264; [contratoR107](contracts/agent-reply-conversation-content.md).


## US61/R108 planejada — ausência legítima de SID

R10mantémcampos/IDs, apenasprovider_message_id/statusnullable; modelos/Domainfactory
validamNoSID+NULLcancelpréPOST, NoSID+failedrejeição, SIDreal+4statuspermitidos. Não
fabricarUUID/SIDnemnovoagregado. DropDKretired_sidCK substituídoporownRguard/deferred,
RSIDCKexplicitnullable eRcombinaçãoCKouterISTRUE. DKretiredproíbeSIDmudarmesmoEpochigual.
8OIDs/1helpertransport/5runtimefiles;[contratoR108](contracts/agent-reply-terminal-content.md).
Nenhum novoPII/tabela/coluna/trigger/FK/UQ/índice/counter; todoRootCI/T/Scopepreservado.


## US61 implementada — R108, confirmação ausente legítima

0073_agent_reply_terminal/down72 aplicada normalmente emdev/test. Semnova tabela/
coluna/trigger/FK/UQ/index/PII/counter. R10SID-status agora nullable, combinação CHECK
outerISTRUE fechaUNKNOWN; DK retired_sidCHECKremovido, guard+deferredownRassumemprova.
NoSIDstatusNULLcancelpréPOST;NoSIDstatusfailedtypedreject;SIDreal4statusdelivered-read-
failed-cancelled. OitoOIDs/backups72(aliasleaf0049curto)/1Transporthelper, semalterar
públicosCapture-Protected-Complete72. R49humaneautomaticpositive72preservadosliteralmente.
DKretiredSIDnão muda(null→NNvedadoantesearlyreturn);getterretirednullsafe reconhece
NoSIDsemD/Messagefictícias; readerClock/realOOState+COALESCEstatusNonecancelled/provider
ConfirmedSIDNN, mesmoRootCI/T/Scope10, CERprotegida. [R108](contracts/agent-reply-terminal-content.md).


## US62 planejada — R109 auditorias de turno opaco

Nenhumdelta schema/runtime/port/model/factory:45→48paresconhecidos,3OIDs-backups1helper
SQLtyped. Auditoriginaltenant-atoresNULL-entity/action/At/rawJSONpersistidos comT/H reais;
retiradasóAudit/KeyReceiptviaexecutor38. T/H/K/I/E/O/CER/Scope8/uso/generationpersistem.
Canonicalfato eParentEndedduasobservaçõesdistintas, CERclockfixo/12mCadaFato, semmapa
Rootantigo oudependênciaAuditirmã. [R109](contracts/opaque-turn-audit-retention.md).


## US62 implementada — R109 somente provas SQL

0074_turn_audit_retention/down73 aplicada normalmente dev/test,3OIDsSupportcomposite-
Target/canonical/grantEnded mantidos/backs turn_audit_0073_/1helperTableboolboolPLPGSQL.
Nenhuma tabela/coluna/trigger/FK/UQ/index/model/runtime/port/producer/PIInova.45→48pares
minT/Hcreate/Hrelease;2-5-2rawJSONallstringsuniqueDecodedKeys, exactOwnAuditstoredrow
id+fields+details::text antesDELETE/ignoraKeyRetired, a.actorUser/MemberNULL. MarkerFlags
porEachTimestamp>=1true/UTCISOreviewzero-ou6frações/operatorLabelreal. CanonicalT/Hlive
independenteParentEnded;opaq71naCER.erasedAtfixa eParentEndedCERtime<=assessment.
SemSourcecycles/CurrentRole/siblingAudit/CERPcountrecalc; T-H-CER-K-I-E-Opersistem.
[R109](contracts/opaque-turn-audit-retention.md), coref5a708c/BASE268/gate18+10archreuse.


## US63 — vínculo do despacho após descarte

A migration 0075 permite limpar a referência à conversa no recibo de despacho após a prova de descarte da coorte inteira. Os outros nove campos do recibo permanecem. O turno perde as referências à conversa e ao contato. O comprovante cadastral mantém os 14 campos originais. A auditoria canônica de enfileiramento permanece ligada à chave técnica da mensagem.

A alteração envolve nove funções existentes e três auxiliares em PostgreSQL, duas restrições de verificação e duas chaves estrangeiras no modelo do despacho e do turno, conforme o [contrato](contracts/no-sid-reply-erasure.md). O downgrade recusa histórias que a revisão anterior não pode representar.
