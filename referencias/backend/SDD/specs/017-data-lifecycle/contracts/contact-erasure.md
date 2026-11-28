# US36 — contrato de retirada cadastral elegível implementado

Backend na raiz do repositório; spec1c5752c/BASE147/215, core6b2400f/gate388b498 publicados.
293 provas distintas aprovadas; nenhuma rota pública nova.
A retirada completa da primeira cardinalidade não certifica todoIMP017 nem anonimização
de ZIPs/provedor/backups/memória/transmissão. Decisões fiscais e reservas permanecem abertas.

## Comando e resultado

`python -m pousada.contact_retention run --status` só observa. `run --once --limit N
[--after-id UUID]` processa bounded1..100 candidatos porUUID, umaTxREADCOMMITTED porconversa.
`receipts --tenant-id UUID [--after-id UUID] --limit N` retorna somente recibos completos,
sem IDs cadastrais antigos. Sem loop automático/HTTP/novo privilégio; execução explícita.
Resultados técnicos: missing/not_due/unknown/protected/held/busy/erased; contagem erased
somente apósCOMMIT. Erros sanitizados, semtelefone/nome/payload/IDs previsíveis antigos.

## Domínio e port de fundação

`ContactErasure` frozen/create/reconstitute/complete,14campos: id(UUID4 opaco),tenant_id,
contact_id?,contact_identity_id?,conversation_id?,last_activity_at,recorded_at,erased_at?,
epoch_count,message_key_count,hold_count,audit_count,outbox_count,event_count. IDs antigos
sópending(todos presentes); completo(todosNULL). DatasUTC; recorded_at≥last_activity+180d,
erased_at≥recorded_at. Contadoresint estritos0..2147483647; epoch_count/message_key_count/
event_count positivos. complete não gera UUID/Clock e repetição conserva o instante original.
Fábricas não geramIDs/datas na restauração; validação compartilhada e lifecyclemap.

`ContactErasureCandidate(tenant_id,conversation_id)` é seleção transitória, nunca recibo
final ou log. `ContactErasureSnapshot` contémIDs dos3cadastros,tenant,latest_activity_at?,
contadores6,canonical,closed,protected,held. Sem telefone/nome/corpo no DTO; sóprovas públicas.
Port próprio `ContactErasureRepository` emdomain/ports/contact_retention.py define:
- candidates(*,limit:int,after_id:UUID|None=None)->tuple[ContactErasureCandidate,...]
- lock(tenant_id:UUID,conversation_id:UUID)->bool
- lock_sources(tenant_id:UUID,conversation_id:UUID)->bool
- snapshot(tenant_id:UUID,conversation_id:UUID,now:datetime)->ContactErasureSnapshot|None
- save(receipt:ContactErasure)->None; erase(receipt:ContactErasure)->None
- receipts(tenant_id:UUID,*,limit:int,after_id:UUID|None=None)->tuple[ContactErasure,...]
- counts(now:datetime)->dict[str,int]
Todosasync e semCOMMIT. Aplicação compõe ports reserva/captura/export/fence jáexistentes.
Assinaturas/campos finais deSQL/models/constraints são congelados antes de abrir frentes.

## Persistência e prova de retirada

`contact_erasures` usaos14campos. id âncoraUUID4, UQ(tenant_id,id), tenantFKRESTRICT.
IDs antigos opcionais NÃO têmFK aoscadastros removíveis e não são únicos persistidos após
conclusão; pending requer as três fontes válidas, completo requer todas ausentes e NULL.
Não conservar phone/hash/nome/channel ou tabela de tradução para o sujeito. Guarddeferred
usa fatos da transição original e exige conclusão antesCOMMIT, mesmoSETCONSTRAINTS.
`contact_opaque_identity_keys`: idUUID4globalPK,tenant_id,entity_kind(contact|identity|
conversation),retiredbool. SEMFK ao recibo e SEMUUID5. Backfill sóIDsUUID4 atualmentevivos.
NovosINSERTs das3raízes sóUUID4: UPSERT real verifica escopo/tipo e retired=false mesmoRR.
UPDATE legado mantémID/tenant/tipo e reuso, sem novoINSERT deUUID5; aposentadoriairredutível.

Epoch/MessageKey/ConversationHold: conversation_id nullable, erased_subject_id nullable,
XOR de ramos, FKtenant/anchor, FKscompostas deMessageKey para mesmaepoch/tenant/anchor e
limites/uniqueness porâncora. Somenteepochs completos/keysretiradas/holdsliberados podem
ser remapeados. Preservar fatos/IDs/datas/counts, exceto client_message_key semorigem opaca
comprovada: eliminar essa chave de cliente ao retirar o cadastro; replay é escopado à antiga
raiz indisponível e não pode restaurá-la. PKMessage+Inbox+epoch sustentamdedupe. Leitores
legados sómaterializam o ramo vivo, em especialget_hold; nunca criar UUIDfictício.

Seleção/prova soblocks exige1Contact/1CI/1Rootclosed; conteúdozero comepochs concluídos;
atividade individual máxima≥180dias (inclui cadastro/CI/controle/últimaatividadeepochs,
não timestamps técnicos de retirada). Reserva/solicitação porcontato ouroot, AgentTurn/
captura/snapshots, exportativo, holdativo inclusiveAudit/overdue, handoff/notificação,
recibos/intentsFileouDispatch, trabalho/Inbox/quarentena nãoaposentado e metadadodesconhecido
preservam. Múltiplasidentidades/raízes preservam todo oconjunto. Não presumir conclusão de
reserva porclosed/cancel/checkout. Sem apagar outraempresa ou alterarChannel/Connection.

Remapeamentoallowlist: AuditEvent.entity_id de fatosConversation canônicos ou apenas
AuditEvent.details.conversation_id em suporte/epochs/holds canônicos. Provar produtor,
fonte, ator/revisão/cronologia; validar JSON original sem duplicatas ANTESJSONB. Preservar
PK/tenant/ator/ação/occurred_at/motivo e todo detalhe nãoidentificador; holdativo impede.
Apenas uma mudança de sujeito com recibopending válido. Qualquer UPDATE diferentecontinua
negado pelo guardimóvel. Payload doOutbox sóagents.pilot.message.v1 terminal canônico tem
conversation_id→anchor, mantendoaggregate/event/dedupe/status e restoexato. Outro envelope
com referência não comprovada bloqueia. Nenhum scrub de texto arbitrário presumido.

Ordem: advisoryRoot→Tenant→fontesNOWAIT/savepoint em ordemUUID; provas públicas por dono
antesRootdesaparecer. Sem novo advisory/mutkey sobTenant. Nenhum pending antesbusy/locks.
Salvarpending→fenceTenant→reancorarrefs→retirarConversationEvents→DELETE Root/CI/Contact→
completarreceiptIDsNULL. MarcarUUID4 noledger na mesmaTx, não gravarUUID5. Deferredverifica
completude/ausência de referências, atomicidade e tenant em ambosramos. Duasciclos confirmam
uma retirada; rollback/falhaCOMMIT conserva fontes e não soma. Seisfunçõespúblicas preservam
OID/backupexato; delegarprovas vivas às0049 e ramoserased explícitos. DDLRC/NOWAIT, sempurge,
DOWNrecusa história/identidades aposentadas antesprimeiroDDL, restauraOIDs/corpos exatos.

## Participantes e leitores

Inbound: retirementInbox antesparse; buscarCI/Root real→advisory escolhido→Tenant→reler;
se vínculo mudou levantar errotransitório antesefeitos, sem novoRootlock sobTenant. Vivo
UUID5 reusa sem novoINSERT; ausente cria3UUID4. NovoSID pósretirada não lêoldmap/nome/history.
Worker jáusaRC antesclaimInbox; lowerInboxNOWAIT evita inversão com retentor. Canaldiferente
outenantdivergente não concede vínculo. Callback/SDKUS35 continuam exigindoCIviva existente.

Queriesdecontact/conversations/events usamRC antesJWT/primeiroSQL e Tenant lock; revalidar
identidade atual apósespera. Capturaexport/support coordenaTenant; fenceMVCC impedeRRantigo
retornar cadastro eliminado apósespera. Novosexports omitemlinhas apagadas; ZIPREADY segue7d.
Holdsanteriores liberados continuam evidência opaca; holdativo preserva conjunto inteiro.
Não conceder leitura de históricoapagado por novaCI/contexto ou porreferência legada.

## Aceite crítico

PG/HTTP reais: expurgarconteúdo e cadastro sem180dias extras; ausênciaphone/nome/3IDs e
fatosAuditpreservados; age/cardinalidade/contextosunknown/holds; antigoInboxemmemóriaACK,
newSID3UUID4semhistória, legadoalive reuso; antiRR/crossTenant/IDreinsert; concorrência com
Inbox/hold/leitor/export/doublecycle/failedCOMMIT/locksbusy; backfill/roundtrip6OIDs/recusaDOWN/
NOWAIT e gates anteriores pertinentes. Principal serializa, fakesexternos explicitados.
Nada mutante emdev; manutençãoDDL eCLIstatus readonly não comprovam descarteoperacional.

Precisão de fontes externas: helper novoUS36 recebe explicitamente os trêsIDs originais,
sem depender de Root/CI apósDELETE. Além de ports atuais, preservar ReservationCommunication
porContact, ReservationOperation.command_payload.proposal, Booking.terms.source.proposal,
auditBooking.before_terms/after_terms que contêmJSONserializado e AgentTurn.receipt_scope/
context_snapshot/request_snapshot.proposal; quaisquer refs incertas nessas fontes bloqueiam.
Não reescrever documentos/auditorias de reserva para forçar elegibilidade. Admissão de sinks
semFK não pode reinscreverUUID5ausente nemUUID4retirado apósCOMMIT; coordenaçãoTenant/fence e
provaSQL scoped devem conservar replay válido de operação existente sem novoenqueue/efeito.
UPDATE dasraízes eledger não pode trocar id/tenant/kind como bypass da regraINSERT.

Port público adicional (puro/não consumido na fundação):
`ContactReferenceAdmission.references_allowed(tenant_id:UUID,*,contact_id:UUID,
conversation_id:UUID|None)->bool` async. Reservas o consulta apósreplay e antesenqueue de
Create/UpdateRequest e Create/AmendBooking. UUID4retirado ou registry deescopo/tipo errado
nega; UUID4nuncaregistrado mantém validaçãoassíncrona normal. IDnão-v4 exige fonte viva
scoped. Falha fixa semPII; replayválido conserva resposta/efeitos originais. Adapter próprio
emconversations, injetado sóna composition/manual_reservations.py; reservas não importa
infra estrangeira. GuardSQL decommand_payload verificaINSERT/referência realmentealterada,
sem revalidar statusupdate/payloadimutável. Não forçarRC emfinalizaçãoAgentTurn queusaRR.

## Freeze T342 — nomes e integração do core

Domínio e ports novos nospathsT342 implementados; snapshot usa `latest_activity_at`.
Agregado usa`last_activity_at`; `complete(*,erased_at:datetime)` limpa os3IDs e preserva
fatos, repetição não altera instante original. Erro ContactErasureInvalid. Status union
missing/not_due/unknown/protected/held/busy/erased. Nenhumportativo alterado nafundação.

Models: ContactErasureModel,ContactOpaqueIdentityKeyModel em
conversations/infrastructure/persistence/contact_retention_models.py. Receipt14colunas
naordem do domínio (erased_at nullable; fontesUUIDnullable); ledger4 naordem id,tenant_id,
entity_kind,retired. TiposPG UUID/TIMESTAMPTZ/INTEGER/TEXT/BOOLEAN; contadoresNN, datasatividade/
registroNN; retiredNNdefaultfalse. UQ uq_contact_erasures_scope(tenant_id,id); FKsRESTRICT
fk_contact_erasures_tenant e fk_contact_opaque_identity_keys_tenant. Checks:
ck_contact_erasures_anchor (UUID4RFC), ck_contact_erasures_sources (pending3presentesdistintos
oucomplete3NULL), ck_contact_erasures_counts (epoch/message_key/event≥1,outros≥0;INTEGER
limita máximo), ck_contact_erasures_chronology (recorded≥last_activity+4320hours e erased≥
recorded sepresente). Ledgerchecks ck_contact_opaque_identity_keys_kind e
ck_contact_opaque_identity_keys_uuid4. Entity_kind contact|identity|conversation.
PKidglobal ledger; SEMFK dasraízes aoledger porque fonteslegadas não-v4 seguemvivas.
Índice ix_contact_erasures_tenant_recorded(tenant_id,recorded_at,id).

Nos3models deconteúdo, adicionar coluna erased_subject_id UUIDnullable; manter todosos
constraints atuais. Para cada table adicionar CHECK deconversation_id NULL XOR âncoraNULL,
FK(tenant_id,erased_subject_id)→contact_erasures(tenant_id,id) RESTRICT. Nomes:
- ck_conversation_retention_epochs_subject / fk_conversation_retention_epochs_subject
- ck_message_identity_keys_subject / fk_message_identity_keys_subject
- ck_conversation_retention_holds_subject / fk_conversation_retention_holds_subject
No ramoopaco epoch.removed_at NN, key.retirement_epoch_id NN, hold.released_at NN.
Adicionais uq_conversation_retention_epochs_erased_scope(tenant_id,erased_subject_id,id),
uq_conversation_retention_epochs_erased_boundary(tenant_id,erased_subject_id,through_sequence),
uq_message_identity_keys_erased_sequence(tenant_id,erased_subject_id,sequence),
fk_message_identity_keys_erased_epoch(tenant_id,erased_subject_id,retirement_epoch_id)→
Epoch(tenant_id,erased_subject_id,id). Index/uniquevivos permanecem, NULL padrão nãofaz
conflitoentreoutrasâncoras. Chavecliente do ramoapagado ficaNULL (não conservarUUIDarbitrário).

SQL/APIprivada para adapter, nomesexatos:
- contact_erasure_snapshot(target_tenant UUID,target_conversation UUID,assessment TIMESTAMPTZ)
  RETURNS TABLE(contact_id UUID,contact_identity_id UUID,latest_activity_at TIMESTAMPTZ,
  epoch_count INTEGER,message_key_count INTEGER,hold_count INTEGER,audit_count INTEGER,
  outbox_count INTEGER,event_count INTEGER,canonical BOOLEAN,closed BOOLEAN,
  protected BOOLEAN,held BOOLEAN). Retorna0linhas seRootausente; camposscope da chamada.
- contact_erasure_lock_sources(target_tenant UUID,target_conversation UUID) RETURNSBOOLEAN;
  salva/rollbacksavepoint para55P03 só, sempartiallocks/pending. Exceçãoinfra propaga.
- contact_erasure_remove(target_erasure UUID) RETURNSVOID; recibo pending jáinserido,
  fonteslocks/provasrevalidadas. Reancora somenteallowlist/aposentaUUID4/retiraEvents/Root/CI/
  Contact; NÃOcompletaReceipt, application.complete+repository.save fazemtransição após.
- contact_erasure_reference_allowed(target_tenant UUID,target_kind TEXT,target_id UUID)
  RETURNSBOOLEAN; globalIDlookupFORUPDATE (semfiltrar retired/tenant noSELECT) paraevitarRR
  antigo, ledgerausenteUUID4 permitido, não-v4 exige fontevivascoped. NULLUUIDopcional
  permitido sóparaRootausente pela aplicação; kind inválido falha fechado.
Funções específicas extras deprova/guard privadas podemsercriadas no0050 semcriarportativo.
Snapshot/revalidadores deausência externa usamIDsoriginais explícitos apósDELETE, nunca
inferir Contact pela raizjáapagada. Adapter.savemapparamtyped/mappers reconstitute; nenhuma
função retorna nome/telefone/payload. IDsoriginais não entram em log/DTOdeCLI ouerroSQL.

Manutenção: preservar seispublicOIDs listadosR83, backupscom prefixo
contact_erasure_0049_<public_function>. Funçõestrigger não são chamadas como funçãocomum:
ramoespecífico éprefixo verificado no corpo restaurável, mantendo delegaçãoviva original.
Backups exatos preDDL; downgrade recusa receiptqualquer/ledgerretired/âncorasreferidas antes
alteração. DeleteReceipt/ledger e alteraçõesfinais negados. Root/CI/Contact UPDATE não troca
id/tenant. Guards deINSERTv4 fazemUPSERTreal e negamledgerretired/crosskind/crossTenant; marks
retired sócomreceiptpending/sourceválida, semguardarUUID5. SemrelaxarUUID4porGUC/seedproduto.

Truncateguards novos, nomesexatos parareset só*_test:
contact_erasures_truncate,contact_opaque_identity_keys_truncate,
contacts_erasure_truncate,contact_identities_erasure_truncate,conversations_erasure_truncate.
RecusarTRUNCATE comfontes/ledger/receipt, preservando guardsexistentes. Fixturetest desativa
sóessesnomes+anteriores, TRUNCATEconjunto/reativaantesCOMMIT. Nenhumaescapatoria emruntime.

Responsabilidade de arquivos: SQLauxiliar somente0050; participante somenteT344/fakes/testes
inbound/query afetados; principal novosdomínio/models/adapters/retentor/CLI/compositionnova,
reservaadmission+compositionmanual/testscritical/resetfixtures/docs/Git. Participante não
muda os novosports. CoreT343–349 publicaemconjuntoapóscríticosPG/HTTP, semtestesdosauxiliares.


Precisão de integração T345–347: ambas as FKs MessageKey→Epoch (viva e apagada) são
DEFERRABLE INITIALLY DEFERRED, ON DELETE RESTRICT preservado. Isso permite migrar o ramo
na mesmaTx; guards/deferred recusam qualquer estado parcial noCOMMIT. DOWN restauraFKviva
NOT DEFERRABLE antes de concluir. Model eDDL exigem client_message_key NULL no ramoapagado.
CLIusa apresentação emconversations/presentation/contact_retention_cli.py e shim -m naraiz;
run exige --status ou --once explícito, semloopdefault. CursorRoot étransitório interno,
nunca log/recibo/stdout; saídaoperacional sócontagens, receipts sóIDs antigosNULL.
Compositionstandalone registra paisdiretos Channel/Tenant/User/Inbox semcarregarHTTP.


Estado verificado: 33 novos PG/HTTP e gate total293/zero skips, com as fronteiras e os
campos congelados acima implementados. R83b usa `contact_erasure_json_mentions` sobre JSON
original, sem descartar chaves repetidas antes de encontrar referências escapadas. A
composição fria resolve31tabelas/185FKs; dev0050/check/APIfria200 e CLIstatusreadonly passaram.
Nenhuma retirada mutante emdev; US36 convergida em1940ce0, IMP017 parcial.


## Resposta entregue do piloto com SID

No encerramento com carência vencida, a revisão 0078 permite retirar o cadastro de uma conversa cuja resposta entregue ou lida já teve o conteúdo retirado e cujos demais impedimentos foram liberados. Para uso do prazo antecipado, o comprovante cadastral registra o encerramento. O prazo ordinário continua atendendo conversas com 180 dias completos. Após a retirada, o webhook assinado identifica a entrega pela pousada, conta, conexão, mensagem, despacho e SID e responde 204. A repetição preserva o estado. [Prova pela entrada HTTP](../../../../tests/integration/test_closure_sid_callback.py).
