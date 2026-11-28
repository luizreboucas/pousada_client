# Research — IMP-017,recorte de pedidos

Pesquisa local sequencial em fontes aprovadas e código,2026-11-16. Sem agentes delegados.

## R1 — Separar intenção de execução

**Decision**: registrar/consultar somente pedido `export` ou `closure`,estado `awaiting_policy`.
**Rationale**: RF063 prevê solicitar;BASE139 confirma ausência da política que rege execução.
A intenção não precisa definir formato,prazo ou exclusões legais para ser recebida.
**Alternatives considered**: inventar política/implementar mecanismo configurável de
exclusão antes de definir semântica (viola III);paralisar toda preparação (impede avanço
independente autorizado). Não inventar terceiro tipo nem pedir motivo/documento pessoal.

## R2 — Reutilizar autorização forte de proprietário

**Decision**: reutilizar `application/use_cases/team_authorization.require_owner` de tenancy
em escrita e consulta. Hoje verifica usuário ativo/verificado,vínculo ativo,permissão
`manage_team` exclusiva de owner,tenant active e piloto habilitado,com `tenants.lock`.
**Rationale**: mesma ordem e mesmo lock de TransferOwner/Members;autorização antes de replay.
**Alternatives considered**: aceitar manager por gerir reservas;confiar no JWT antigo;
ler antes de bloquear;admin global como suporte. Todos concederiam poder não autorizado.
Leitura pode esperar lock breve;nenhum I/O externo ocorre sob esse lock.

## R3 — Deduplicação mínima e concorrência

**Decision**: um registro por tenant/kind neste recorte,unique persistido;lock tenant
serializa criar/repetir. Repetição devolve o mesmo agregado sem save/audit.
**Rationale**: só há espera de política,sem transição terminal;não precisa chave de cliente,
job,retry ou histórico de estados para dois comprovantes.
**Alternatives considered**: criar infinitos pedidos,sem chave;dicionário de idempotência
separado. Futuro recorte definirá histórico/reabertura após execução mediante nova migration.

## R4 — Evidência atômica sem integração antecipada

**Decision**: pedido e AuditEvent(action=requested,entity_type=tenant_data_request,
details apenas kind/status) na mesma sessão/transaction function scope da API.
**Rationale**: RF061,constitutionV. Sem efeitos adiados,não há evento outbox a consumir.
**Alternatives considered**: enfileirar worker que não pode operar;notificação externa;
exportar conteúdo em GET. Aumentam superfície sem política/aceite.

## R5 — Persistência e lifecycle

**Decision**: dataclass frozen,create/reconstitute explícitos,UUID/enum/dateUTC validados;
FK composta tenant/solicitante;sem CASCADE. Migration0026 aditiva e downgrade com guarda
de dados antes de DDL. Inserção pura,sem update/delete no port.
**Rationale**: segue AGENTS/BASE076 e preserva autoria após transferência.
**Alternatives considered**: soft-delete como descarte;FK apenas no ator;comprovar só comSQLite.

## R6 — Desenho pendente do pacote completo

**Decision**: [data-inventory.md](data-inventory.md) registra cópias/contratos existentes
sem implementar coordenador destrutivo. Não há esclarecimentos pendentes dentro deste
recorte;D06/DP015 está fora da execução especificada e continua bloqueio do pacote completo.
**Rationale**: DESIGN11 manda revogar elegibilidade relacional antes da limpeza vetorial;
FKs/triggers imutáveis e snapshots015/016 exigem política e migrações próprias.
**Alternatives considered**: declarar arquivamento012 ou suspensão003 como apagamento;
concluir017 parcialmente e saltar dependência018. Ambos seriam evidência falsa.

## R8 — Operador e concessão separados (US3)

**Decision**: staff explícito em roster administrativo e consentimento tenant/property
separado. Somente proprietário/gestor gerencia grant;operador usaJWT próprio e lê perfil.
**Rationale**: BASE147/RF062não concede acesso automático ao administrador. CadastroCLIé
fronteira já confiável do piloto. Reader fica no dono tenancy,sem impersonar funcionário.
**Alternatives considered**: adicionar role global irrestrita;usar JWTdo proprietário;
reusar router cliente sem autoridade específica;todos violam escopo consentido.

## R9 — Expiração,revogação e reabilitação

**Decision**: tenantlock coordena create/read/revoke;userrowlock coordena roster inclusivenovo.
Operatorrevision capturada impede ressurreição depois de disable/enable. Replays mantêm
facts/TTL;nenhum job de revogação é necessário para fazer expiração valer.
**Rationale**: autorização a cada leitura,sem caches de grant. SemI/Oexterno,bloqueio curto.
**Alternatives considered**: booleanenabled sem epoch(reabilita grantsantigos),sóTTLdoJWT,
cron como condição de revogar,ou lock em linha ausente(quebra concorrênciade cadastro).

## R10 — Leitor inicial e evidência

**Decision**: primeiro leitor somente perfil comercial da pousada,comDTOexistente/audit;
sem leitura dos outros módulos,credenciais,download de arquivos ou writers de negócio.
**Rationale**: prova consentimento operacional real com port existente. Novas categorias
precisam de contratos de leitura por dono. Scopeexatoenum impede grant amplo por texto.
**Alternatives considered**: exportar models inteiros,executarquery genérica por nome de
 tabela ou retornar sucesso sem leitor;superfície indevida/evidência falsa.

## R11 — Confirmação de identidade e classificação da suspensão (US4)

**Decision**: caso público identity verifica senha atual com user→credential lock;
tenancy emite confirmação opaca hash-only de uso único≤5min. Políticas administrativas
explícitas com revision distinguem comercial de legal/segurança; default falha fechado.
**Rationale**: JWT sozinho não comprova confirmação recente; Tenant.status não registra
motivo da suspensão. Revision impede ressurreição após liberação de hold.
**Alternatives considered**: reutilizar JWT/login como prova, senha na outbox, tratar toda
suspensão como comercial ou inventar carência para CLOSED; todos violam o aceite.

## R12 — Cópia consistente por contratos públicos

**Decision**: contribuições com allowlist por módulo, mesma sessão REPEATABLE READ,
autoridade de serviço validada, limites técnicos e manifesto versionado. Identity recebe
IDs da equipe pelo contrato tenancy. ZIP não inclui snapshots/filas técnicos ou segredos.
**Rationale**: módulos mantêm propriedade dos dados; evita dump PostgreSQL indiscriminado
e cópias extras persistidas em JSONB. Originais ready exigem tamanho/hash esperado.
**Alternatives considered**: SQL genérico cross-module, HTTP por registro, busca de mídia
em provedor ou ignorar arquivo ausente inesperado; quebram limites/coerência/aceite.

## R13 — Fencing, armazenamento privado e limpeza recuperável

**Decision**: job durável, artefato por tentativa, publicação com revalidação de claim/
autoridade/revision. FS separado, escrita atômica, lock por chave e tombstone permanente
sem PII. Reservar agenda limpeza de órfão; publicar agenda limpeza ready+7dias na mesma
transação. Header secreto + JWT para download≤24h, audit antes de liberar bytes.
**Rationale**: cancelamento asyncio não interrompe thread de I/O; apagar somente o ZIP
permite que thread atrasada o recrie. Expiração deve valer com worker parado, enquanto
limpeza deve retomar após queda. Arquivos comuns são acessíveis a outros papéis.
**Alternatives considered**: FileModel comum, URL bearer pública, cron em memória,
apagar sem selagem, publicar antes de commit ou manter SQL aberto durante ZIP; rejeitados.

Não há NEEDS CLARIFICATION no desenho US4. Valores≤5min/24h/7dias são os da spec/política,
não retenção fiscal. Sem fornecedores/efeitos externos novos ou teste legal de produção.
# US5 — decisões adicionais de suporte a catálogo

## R15 — categoria e referências individuais

**Decision**: property_catalog concede leitura de um tipo de recurso/recurso/serviço por
referência na pousada. Reusa grant/TTL/epoch e DTOs comerciais, sem expandir relações.
**Rationale**: aplica BASE147 com dados necessários e permite investigar estados
futuros/arquivados sem disponibilizar histórico de reservas ou exportação em massa.
**Alternatives**: reutilizar perfil ampliaria consentimento passado; acesso como membro
concederia capacidades indevidas; exportadorUS4 tem finalidade/autoridade diferentes.

## R16 — contrato de leitura pelo dono

**Decision**: port puro CatalogSupportReader, caso ReadSupportCatalog usando o repository
scoped existente; tenancy autoriza e audita, composição liga ambos explicitamente.
**Rationale**: catalog mantém regras/dados sem tenancy consultar seus models ou routers.
**Alternatives**: chamar o caso Catalog normal exige membership e daria autoridade falsa;
adapter genérico de tabelas/colunas ampliaria escopo sem necessidade.

## R17 — evolução conservadora do CHECK e entrega auditada

**Decision**: migration0029 só amplia CHECK de scope; downgrade recusa grant de catálogo.
Tenant→user locks/epochs, auth_version do JWT e revalidação após leitura; auditoria e
entrega usam sessão function scope antes de bytes. Testar commit deferred real.
**Rationale**: não reescreve recibos/finalidades nem ultrapassa revogação confirmada.
**Alternatives**: traduzir catálogo para perfil no downgrade perderia consentimento;
auditar depois da resposta liberaria conteúdo em falha. Nenhuma pendência técnica aberta.

## R18 — reservas por categoria própria e referência

Decision:property_reservations concede umrequest/booking da pousada,sem histórico/list.
Rationale:repos já têm tenant/property/id e Booking.get seleciona itens da revisão atual.
Alternatives:grantcatálogo não contém esse consentimento;membership fictícia ou exportador
teriam autoridade/finalidade indevidas. Nenhuma nova política de retenção necessária à leitura.

## R19 — projeção explícita sem fonte bruta

Decision:DTOs de suporte próprios,com tipos de negócio existentes para itens/condições;
omitir source/source_json/communications_url,expandir nenhuma relação.
Rationale:TermsResponse normal aceita sourceJSONaberto;reutilizá-lo exporia campos técnicos
não concedidos. Snapshot preserva prova comercial,mas não é um contrato de suporte bruto.
Alternatives:importar normalizador de infraestrutura/exportação violaria dono/camada;
copiar dict/model_dump por exclusões seria frágil diante de campos futuros.

## R20 — autoridade comum privada sem acesso geral

Decision:helper interno para catalog_grant/reservation_grant,wrappers fixam scope e
mantêm tenant→user/versãoJWT/epoch/TTL/pousada. Perfil anterior preservado.
Rationale:evita duplicar a mesma verificação sem criar categoria livre na API nem bypass.
Alternatives:autoridade genérica pública favoreceria uso fora do contrato;copiar checks
em cada reader faria divergir invalidação por versão. Migração só CHECK,guardas sem perda.

## R21 — claims do servidor após espera

Decision:read_profile recebe auth_version explícita da identidade autenticada e usa
_category_grant como os leitores novos. Rationale:AuthenticateAccessToken lê a versão
antes do lock de negócio;revalidar depois da espera exige carregar essa versão até o leitor.
Alternatives:relaxar a versão global ou aceitar campo do cliente não atende ao propósito;
novo token/senha seria mudança de produto desnecessária. FormatoHTTP permanece igual.

## R22 — prova de esperaHTTP real e novo login

Decision:segurar rowlock/UPDATEusers sem commit,autenticar requisição real contra versão
visível anterior,observar blockerPG e liberarcommit;negar sessão antiga e aceitarJWTatual.
Rationale:valida a fronteiraHTTP→caso de uso depois deespera,sem fake de identidade/claims.
Alternatives:chamada direta ao caso ou mockdeUser não comprovariam o caminhoHTTPcompleto.
Sem política operacional pendente ou mudança de schema/dados/grants.

## R23 — escopo da versão e exclusão

Decisão:autorizar somente versão com scope.property_id igual ao grant e par documento/
versão exato. Documento é tenant-level; versões podem ter escopos distintos. Negar globais
ou documentoDELETED; arquivado/versão anterior são diagnóstico permitido. get_document
lock=True/populate_existing estabiliza exclusão até commit, sem alterar dado.
Alternativas:inferir por arquivo/título/recurso ou usar exportador geral amplia categoria;
autorizar só document_id não confere a pousada. Não utilizar essas alternativas.

## R24 — projeção própria de conhecimento

Decisão:tupla pura Document/DocumentVersion no port do dono, DTO explícito de suporte.
DocumentVersionResponse comum inclui metadata/profile/job e não serve para este grant.
Incluir texto manual, businessmetadata explícitos e error_code seguro; excluir error_detail,
metadata livre, source técnica/extração/chunks/vetores/perfil de fornecedor e bytesoriginais.
Reusar DocumentRepository scoped sem novo adapter SQL. Sem reparsing/embedding/ingestão.

## R25 — consentimento e migração

Decisão:quarto scope explícito, CHECK0031 e downgrade com guarda antesDDL para todos os
recibosknowledge, incluindo revogados/expirados. _category_grant mantém identidade atual e
lockorder; helper público fixa categoria. Provas reais de COMMIT e waits antes de fechar.
Alternativas:alargar grants de perfil/catálogo/reservas viola consentimento; bypass admin
ou reader por SQL alheio viola política/ownership. Nenhuma dependência/credencial nova.

## R26 — assinatura de Clock em processo frio

Inspeção do dependant de documents/text identificou SystemClock duas vezes comqueryparams
args/kwargs. Sem__init__ próprio,Protocol fornece assinatura variável antes da primeira
instância;inicialização altera a assinatura e pode mascarar a falha em suíte aquecida.
Decisão:construtor explícito sem argumento no adapter,prova HTTPem subprocesso frio.
Alternativas:override no teste esconderia falha real;args/kwargs no produto seria incorreto.

## R27 — escopo e minimização na fronteira de canais

Decisão:ChannelRepository.get scoped/lock/refresh e Channel.property_id explícito,
sem inferir autorização para canal global. ChannelConnection contém secret_ref e
identificadores privados;projetar ChannelSupportConnection puro antes de cruzar para
 tenancy. Não é novo agregado, logo semfactory/lifecycle. DTO normal inclui webhook e
 capabilities fora do recorte,portanto usar DTO próprio. Alternativa de devolver entidade
 privada inteira amplia dados do port desnecessariamente;não será adotada.

## R28 — conexão corrente por ambiente

current_connection filtra tenant/channel/environment e ordena versiondesc,sem excluir
 desconectados. Decisão:mostrar exatamente esse último registro,inclusive falha/desconexão;
 ausência éNone. Settings.environment vem do servidor,validado no reader;nenhum seletor
 cliente ou fallback para ambiente/histórico saudável. Locks de canal seguem configure/
 disconnect,sem gateway/I/O externo. Registro local não confirma estado atual do provedor.

## R29 — consentimento e evidência

Quinto scope explícito/CHECK0032 com guarda antesDDL para todo recibo channels;quatro
 categorias anteriores preservadas. Helper fixo/revalidação/audit da sessãofunction antes
 do JSON. Provar waitsHTTP/COMMITPG reais e zero writes/list/history/testsend/export.
Sem SDK/dependência nova,credencial real ou escolha de retenção pendente neste recorte.

## R30 — origem de conversa sem ampliar o diagnóstico de canais

Conversation não possui property_id;channel_id eChannel.property_id são identidades
imutáveis nos repos,com FKs scoping existentes. Decisão:port mínimo bool do dono channels
confere tenant/property/channel,sem buscar conexão/diagnóstico/segredo. Não usar título/
contato/body/client como autoridade. Sem lockextra para identidade imutável,evitando ciclo
com locks/mutex de controle de conversa. Não reaproveitar grantchannels para ler mensagem.

## R31 — propriedade/projeção de mensagem

ConversationReader.get_conversation/get_message já fazem queryscoped/refresh e retornam
valores puros. Decisão:ownerreader comprova binding antes deget_message e confere tenant/
conversa/id/canal quando existente. Projeções puras de mensagem/mídia excluem referências
privadas/externalID/inbox/connection/clientkey antes de tenancy. DTO comum MessageResponse
inclui externalID;usarDTO próprio. Metadata de conversa sem expansão de contato/autor.
Alternativa de exportador/lista ou histórico completo excede consentimento;fora do recorte.

## R32 — consentimento, transação e controle humano

Sexto scope/CHECK0033/guarda antesDDL preservam cinco categorias. DoisGETs específicos
por referência,reauthorize antes/depois e auditIDsemtexto confirmado pela sessionfunction.
Não adquirirConversationControlLock/dispatchmutex:não há alteração,envio ou automação.
Provar ambosGETs com waitsHTTP/COMMITPG reais e zero mudanças em controle/filas. Leitura
não dá download de mídia nem acesso aControl/Notes/Outgoing. Sem SDK/configuração nova.


## R33 — preparação independente antes de confirmar encerramento

Decisão: nove sinais de estados existentes;relatórioowner não é elegibilidade/autoridade
para confirmar,quitação ou ação. Reservas confirmadas são sinal mesmo antigas: domínio
não tem completed;prazo de execução vencido não muda estado de IA/envio. Alternativas:
deduzir conclusão por datas ou confirmar/parar automações junto do relatório rejeitadas,
pois inventariam fato ou acoplariam protocolo de locks/efeitos externos ainda não definido.

## R34 — propriedade das consultas e minimização

Decisão: três ports puros de leitura pertencentes aos donos,com projeções booleanas e
SQL EXISTS tenant-scoped. Sem materializar registros/corpos/configurações ou reutilizar
exportadores/listas de membro. Módulos fornecem fatos;tenancy coordena autoridade/resposta.
Alternativas:SQLlivre em tenancy e reconstrução de agregados para contar rejeitadas.

## R35 — identidade e leitura temporária

Decisão: tenantlock→actoruserlock/refresh eauth_version obrigatório antes/depois,sem
lock de dados do outro módulo. HTTPgetter privé/no-store não grava audit de ação/pedido;
falha do dono propaga semparcial. Alterações por transferência/auth_version após espera
negam relatório. A futura confirmação deve refazer suas próprias verificações;nenhum
relatório vira token. Sem nova tabela/0034,agregado principal ou vínculo técnico de estado.


## R36 — estado próprio de encerramento e acesso restrito

Decisão:TenantStatus.CLOSING,recibo separado e grace30dias. Não reutilizar SUSPENDED,
pilot_access_enabled ou apagar tenant;normal access já exige ACTIVE. Vias específicas de
owner consultam comprovante/exportam/desistem com identidade atual. Alternativas de
suspensão comercial e flip de flagpiloto confundiriam política/proveniência e retomada.

## R37 — pendências,ordem de locks e retomada

Decisão:tenantlock antesuser/credential,gates dos donos sem novos locks. Bloquear receipt
seexistem reservas/saídas/run/turns pendentes ou outboxprocessing,inclusiveleasevencida.
Workerclaim semtenant pode ocorrer depois da verificação,mas nova fase de negócio obtém
tenantlock e negaCLOSING. Cutoff deTenant é atualizado ao confirmar/desistir;retomada só
com entrada/ação nova posterior. Inbound antigo preserva histórico sem disparar ações.
Não adquirir todos os mutexes deconversa apósTenant(inverteria ordem existente). Não
tratar expiração delease/prazo como prova de que efeito externo não ocorreu.

## R38 — reservas futuras sem inventar conclusão

Decisão:gate próprio do dono distingue open/pending/futureconfirmed ou semfim;somente
itensACTIVE na revisão atual. TimeRangefim exclusivo>now;StayRangefim>=data local da
pousada conservadoramente bloqueia checkoutdehoje. Sem item/período determinável bloqueia.
US11 continua informando todo confirmed,histórico não muda status. Rejeitar usar relatório
booleancacheado como autorização ou considerar datasUTC como dias locais.

## R39 — exportação durante carência

Decisão:Clock/receipt atual noExportAccess;CLOSING precisa do recibo ativo/cutoff/fim de
carência e modesNORMAL|COMMERCIAL,sem furarhold. Mudança já é revalidada em confirmação,
captura/publicação/download;reutilizar contratos/tokens/cópias existentes. Não criar URL
pública ou lane geral de funcionário enquanto empresa encerra.

## R40 — recibos e persistência recuperável

Decisão:tenant_closures com identidade/autoria/key/factsimutáveis/withdraw irreversível;
status derivado,bloqueio parcialunique para um não desistido. Tenantcutoff e auditoria na
mesma transação. Downgrade recusa receipt ou qualquercutoff,mesmodesistido:retirar barreira
poderia ressuscitar backlog. Não enfileirar descarte,expurgar comprovantes ou zerar histórico.


## R41 — timezone pelo port público do dono

Refinamento da decisão5 antes de publicarT122:join direto em PropertyModel importaria
infraestrutura de tenancy emreservations,contrariando ConstitutionII. Gate recebe
PropertyRepository público,fazstream bounded de IDs das properties comconfirmed e obtém
fuso pelo dono;EXISTSdos próprios Book/Items porproperty com data localZoneInfo. Fecha
cursor emfinally emambostipos deretorno. Sem nova permissão/entidade/port ou decisões
operacionais;modelos privados não atravessam módulos. Consumidorcomposição liga adapter.


## R42 — preparação antes de eliminar cópias de IA

Decisão:US13 observa somente idade/estado por seis EXISTS do dono agents. Inventário
mostra AgentRun/AgentTurn com invariantes de entrada/resultado e chave/replay;apagar campos
sem desenho de recibos quebraria reconstrução ou repetiria efeitos. Consulta owner torna
marcos observáveis sem alegar execução da retenção. Alternativas:apagamento ad hoc/reter
snapshots indefinidamente ou considerar timeout como concluído foram rejeitadas.

## R43 — marcos independentes e pendências

Decisão:entrada usa Run.started_at/Turn.created_at;resultado usa finished_at existente,
comparados com assessed_at-30dias em UTC,fronteira inclusiva. Estado running ou prepared/
generating/uncertain antigo ganha indicador próprio. Um uncertain pode ter finished_at
e continuar pendente;isso não certifica texto presente ou elegibilidade para apagar.
Rejeitadas idade por dia civil,deadline como conclusão e leitura de JSON/textos privados.

## R44 — autoridade e leitura sem efeitos

Decisão:mesma política ownerativa/pilot/verified e reautorização com Tenant→actorUserlock
antes/depois usada na preparaçãoUS11. GETnormal negaClosing,sem ampliar vias da US12.
Port retorna projeções puras;DTOs e composição explícitos,sem nova tabela/audit/worker.
Uma falha nega resultado completo. Alternativas:reutilizar exporthold como permissão geral,
permitir operador de suporte sem consentimento próprio ou persistir diagnóstico rejeitadas.


## R45 — minimização no próprio recibo de simulação

Decisão:AgentRun conserva identidade/chave/estado/instantes,mas input/hash e resultado
ficam opcionais somente após marcadores irreversíveis/terminais/devidos. Evita segunda
ledger/união de listagens e mantém chave reservada;reconstitute não inventa conteúdo.
Rejeitados apagar a linha (reexecutaria chave),sentinela textual/hashpersistido e uma
flag deixando JSON/answer/sourcecopies recuperáveis no armazenamento operacional atual.

## R46 — fatos distintos e cessação de divulgação

Decisão:entrada started+30d e resultadofinished+30d;quando etapas vencem juntas,mesmatx.
Resultado vencido não é divulgado mesmo protegido ou ainda não processado. Inputexpirado
conflita no replay anteshash/modelo. Recibo original/uso não mudam e marcadores indicam
somente remoção operacional,não anonimização/backup. Exportação já exclui snapshots/run.

## R47 — impedimento próprio, revisão não é expiry

Decisão:hold individual/UUID,reasoncode/responsávelUserativoVerified/reviewfutura,liberação
explícita eirreversível,administrado sóCLI confiável. Múltiplos holds permitem nova proteção
antesliberar anterior. Qualquerativo,inclusivereviewatrasado,bloqueiaremoção. Rejeitada
reutilização de ExportMode (é autoridade de exportar,não de apagar) ou remover sob revisãoatrasada.

## R48 — trabalho durável sem novo efeito externo

Decisão:processo separado como inventory_worker,descobre predicados persistidos/limit100,
Txcurta de IDs depoisTenant→Run e recheckholds numa txporitem. AtualizaçãoSQL/fontes/audit
atômicos;contar sódepoiscommit. Reinício busca o que continua devido,sem cursorvolátil ou
job perdido. Nenhum outbox é necessário paraum efeito inteiramenteSQL na própria tx.
Rejeitados processar payload comprivados,lockRunantesTenant ou usar timeout comoresultado.

## R49 — barreira de restauração e limites de eliminação

Decisão:CHECKs+triggers protegem facts/marcadores/hold e fontes sobparentremovido. Mapper/
repoordinary não reintroduztexto;finish reconsultaestado. Get/listserializamTenant e cessam
resultado vencido antesSources. Downgrade recusa holds ouqualquermarcador,mesmoparcial.
A provaéausência deconteúdo noSQLoperacional atual;WAL/MVCC/backup/disco/fornecedor requerem
provasoperacionais próprias,sem alegar eliminação forense peloUPDATE/DELETE relacional.


## R50 — snapshot depois da espera de leitura

AnáliseA1 encontrou composition/agents.py:get/list comREPEATABLE READ antes de identidade/
Tenantlock. Espera sobesseisolamento pode manter snapshot anterior ao erasure (Tenant
lock por si não atualiza snapshot se a rowTenant não mudou). Refinada decisão11/T154:
leiturasget/list usam READ COMMITTED sobTenantlock,coerência do run/fontes serializada
com writers;testeHTTPwait precisa observar marcador confirmado. Finish conserva protocolo
de consistência/serialização e nunca reintroduzconteúdo numa falha. Refinamento não altera
requisitos ou permissões;feito após encerrar análise read-only,antes de implementação.


## R51 — recibo separado das cópias de entrada

Decisão:TurnReceiptScope guarda sóIDs/controle/instante do trigger;AgentTurn.context e
policy podem serNone apenas com marcador. Backfill tipado e nenhuma AutomationContext
fictícia. Alternativas:contexto em branco (confunde dado removido com entrada válida),
duplicar snapshot bruto ou remover root (quebra dedup). Rejeitadas porprivacidade/efeitos.

## R52 — elegibilidade técnica por donos

Decisão:publiccases conversations/reservations atestam estado e vínculos dos efeitos
na mesma sessão/locks. Delivered/read/failed/cancelled conhecidos podem liberar;aceito/
aguardandoentrega/retry/uncertain/faltante não. Request aberto não impede se efeito de
criação éconfirmado. Alternativas:idade/statusTurn comoúnicaprova ou bloquearqualquer
reserva aberta confundem efeito técnico e obrigação de negócio. Nenhum fetch emprovider.

## R53 — etapas internas e originais preservados

Decisão:entrada30dias limpa snapshotscontext/policy/request;resultado30dias limpa decisão/
answer/model/tokens/TurnSource. Receipts/binding/effects/generationmarker/UsageEvent ficam.
Alternativa:apagar mensagens/links/Request/Policyvigente antecipa outros prazos e érejeitada.

## R54 — impedimentos e recuperação independentes

Decisão:TurnRetentionHold próprio comoUS14,reviewnãoexpira,multihold/releaseúnica;processo
SQLbound/txporitem/countapóscommit. Alternativa:reusar exportholdglobal ou outbox sópara
SQLlocal cria autoridade/complexidade indevida. Sem deploy implícito do processoCLI.

## R55 — não reconstruir nem repetir após remoção

Decisão:get/list cessam conteúdo no prazo antesSources/Messagebody;metadados vêm do scope.
prepareterminal antescaptura,generate/finish/dispatch negam/restauramnenhum snapshot;callbacks
originais preservados. Alternativa:reler mensagem original para preencher DTO ou reexecutar
trigger minimizado prolonga cópia privada/repite efeito. Não é nova autorização de IA.

## R56 — ordem de locks e observação atual

Decisão:protocolo observado emPilotTurns._lock/OutgoingMessages.send_human usaadvisory
ConversationControlLock.try→Tenant→conversation/turn→efeitos/responsável. Descoberta/location
sómetadados semlock;advisorybusy dá skip/retomada,sem segurarTenant aguardando mutex.
READCOMMITTED+rechecks de location/estado apósespera;prove
portpróprio e correção de ordem em analyze antes consumidores. Alternativa:RR anteriorà
espera/repositório genérico crossmódulo rejeitada;uma falha de serialização não é sucesso.
Sem NEEDS CLARIFICATION no recorte;política operacional jáaprovada,fiscal/018separados.


Refinamento após análiseUS15:A1HIGH corrigiu ordem de mutex conforme código atual,
A2MEDIUM distinguiu due_candidates global de effects_pending sódos itens conferidos
no ciclo bounded (sem varredura crossmódulo ilimitada),A3LOW completou labelsUS15.
Sem mudança deaceite/duração;reavaliar artefatos antescódigo.


## R57 — progresso com efeitos pendentes no começo da seleção

Decisão:estender a descoberta metadata-only com after_id opcional e devolver no ciclo
contagens mais posição de continuação separadas. O loop percorre a ordenação deUUIDs
por lotes limitados;após lote cheio avança pelo último item tentado e,ao esgotar a
passagem,volta ao início. Cursor só em memória,reinício inicia nova passagem;dedup e
recuperação continuam no estado persistido. --once cobre um lote,não promete toda a fila.
FixarREADCOMMITTED antes das consultas nas transações de descoberta/item/status.
Motivo:efeitospendentes nos primeiros100não podem impedir examinar itens posteriores.
Alternativas:repetir sempre a primeira página causa inanição;conferir todos os efeitos
antes de limitar viola o orçamento e atravessa donos. Não acrescenta descarte,permissão,
processo em produção ou migration. RefinamentoT171/FR141,sem novos IDs de aceite.


## R58 — prova temporal de retirada inteira para observaçãoUS16

retirement._retire grava DocumentVectorCleanupJob targetNULL com retirement_revision da
retirada ecreated_at=Clock,na mesma tx de revogação/auditoria/evento. Retries preservam
created_at e mudam geração/cursor/updated_at. Reusar essa prova,sem campo inferido por
updated_at nem nova migração. Só considerar exatamente um job atual coerente por doc;
semprova/ambíguo/futuro exporunknown. Versões substituídas comdocativo ficam fora.
Estado succeeded/ACKprocessed não certifica bytes/vetores externos eliminados;resíduos
locais e trabalhos não resolvidos são sinais separados. Relatório não executa limpeza.
READCOMMITTED antesJWT eTenant/Userlocks/revalidação evitam projeção antiga após espera.


## R59 — executor manual e recibos independentesUS17

AuxiliarMédio investigou FKs/proteções somenteleitura;principal definiu desenho crítico.
RunSource/TurnSource têmRESTRICT paraversões/chunks e snapshots protegidos;geração tem
fontes emmemória antes de save_sources. Usarport deagents e bloqueio amplo deunresolved
por tenant,além defontes persistidas. Tenantlock coordena prepare/finish/retention.

Originais podem ser compartilhados porversões,catálogo,conversas ebranding;export_handler
lêbytes após encerrar snapshotSQL. Semlease/exclusividade,manterarquivos fora doexecutor.
Root/version/chunks exigemconteúdo emseus domínios atuais:remoção de linhas com recibos
independentes preserva invariantes,desde que replays consultem chaves removidas antes
registro. Reindex requests são recibos imutáveis e cursores de campanha são compartilhados;
referências bloqueiam,não são alteradas para permitirDELETE.

Processed é gravado só após await handler retornar e fence declaim;attempt1+processed
maisjobsconcluídos/históricos completos sustentam prova local conservadora. Cancelled,
retries,leasevencida ouponteiro semhistórico não bastam. Não certifica escritor remoto
emSDK/fornecedor;sem alegação de eliminaçãoexterna. Downgrade protege todos os recibos.


## R60 — barreira de visibilidade para leitores de conhecimento

AnáliseA17-1HIGH:DocumentQueries não travaTenant antesconteúdo;suporte/exportação travam,
masRR estabelecido antes da espera pode conservar fonte antiga seTenantrow não mudou.
Resolver com Tenantlock/RC nasqueries eport público de tenancy que regrava status=status
na txda remoção:sem mudança de negócio,mas gera versãoMVCC que força40001 noFORUPDATE
RR anterior. Preservar RR deexportação;falha ocorre antes de capturar conteúdo/construir
ZIP. RC vê dados removidos;leitor jáconfirmado antes da remoção mantém sua linearização
eeventualcópia segue contrato deexport separado. TestePG deve observarbloqueio e rollback.


## R61 — reserva de identidades globais na retençãoUS17

Revisão da implementação0037 encontrou possível corrida entre tenants comUUIDglobal
idêntico:consultaBEFORE pode anteceder espera naPK antiga enquanto recibo ainda não é
visível. Guards usam pg_try_advisory_xact_lock emnamespace1737 porUUID,sem esperar com
Tenantlock;contençãofalha40001. ReceiptINSERT/UPDATEremoved eVersionKeyINSERT participam.
INSERT deDocument/Version exigeREADCOMMITTED e falha40001 emoutroisolamento,evitando
RRantigo crossTenant que não enxerga recibo novo. As rotas de registro usamRC;exportação
readonly conservaRR. R60 continua necessário para leitoresRR que aguardam remoção.

Keys são registradas antesde apagar origem na mesmaTx;constrainttriggerdeferred exige
Receiptremoved noCOMMIT,não permitindochaves comprometidas isoladamente. Novosguards
não habilitam executor;testescríticosPG precedem publicação. Refinamento técnico de
FR167/168/171,não muda política/prazos.


R61revisão final:DocumentUPDATE não pode mudar id/tenant;Version já possui guardlegado
0017 deidentidade. TransiçãoReceiptremoved e downgrade também exigemRC,evitando hold
ouhistórico invisível emRR antigo. Testes reais cobrem essas três entradas,além de
colisão crossTenant comtryadvisory/40001. Nenhum isolamento foi mudado no exportador.


## R62 — manifesto SQL preservado após limpeza externa confirmada

O aceiteT195 real HTTP→worker→Chroma58000 publicou/retirou um documento:7eventos
concluídos emprimeira tentativa,Chroma vazio,mas VectorRecordSQL ainda presente. Cleanup
avança cursor e mantém o manifesto intencionalmente. ExigirzeroR emT193 impede o fluxo
normal elegível,contrariandoUS17/AC1/FR159–160. O teste falhou antesde qualquer purge.
Nenhuma autorização ou política jurídica nova é necessária:trata-se de comprovar os
mesmos dados técnicos exclusivos previstos porFR160/163,sem presumir ausência externa.

Decisão:ausência deR continua aceita. ComR,aceitar somente manifesto completo doSOURCE
suportado,READY/gen1/tentativa1,um registro indexado porchunk e identidade/evento canônicos,
conteúdo igual ao chunk por comparaçãoSQLbooleana e datas coerentes até a retirada.
Todos os escritores e todos eventos históricos continuam exigidos. O wholecleanup da
revisão atual deve tercursorfinal exato(max versão/index/ordinal) e número de batches porgrupo(versão/índice) que
cobre integralmente esse manifesto,com ACKs próprios processados/primeira tentativa.
Registro pendente/falho/divergente/parcial/escrita posterior/cursorincompleto bloqueia.
Remover R exclusivos antes de jobs/chunks,na mesmaTx;qualquer referência compartilhada
porcursorIndexCleanup.last_vector_record_id também bloqueia. Não introduzirCASCADE.

A prova usa protocolo local com retorno dehandler e integraChroma real dedicado no aceite;
continua sem certificar retriesinternos deSDK,cópias de fornecedor,WAL,backup oudisco.
US16 conserva a observação deRlocal até a retenção apagá-lo;apósremoção sórecibo mínimo.
NovaT200 corretiva precede fechamentoT195–199. Schema0037/domínio/política permanecem.

R62detalhe confirmado na leitura de get_next_cleanup_batch:um batch não mistura grupos
(versão,índice). Cobertura é sum(ceil(registros_por_grupo/32)),não ceil(total_global/32).
A fórmula exata preserva o mesmo requisito de cobertura completa e evita falso bloqueio
de documentos normais com mais de uma versão. Nenhum guard de incerteza foi removido.

R62contagem SOURCE confirmada no produtor:IndexingJob.attempt_count conta o início da
extração e de cada batchdeembedding,logo valor normal é1+ceil(chunks/32),mesmo semretry.
A contagem de primeira tentativa pertence a cada OutboxEvent(attempt_count=1). Exigir1
no agregado também bloqueava todo pipeline normal. A prova confere o valor exato de
etapas e mantém geração1/todosACKs processados/semretry;fixtures passam a retratar esse
protocolo real. Nenhuma exceção para agregadoincoerente ouevento reprocessado é aceita.


## R63 — atividade observada de conversas

Decisão:mensagens.created_at(inclusiveinternal/notas) econversation_events.occurred_at
são marcosduráveis. Cachelast_message_at não avança emnota;updated_at genérico não prova
últimaatividade. RecebimentoInbox podepreceder acriação persistida daconversa;permitir
isso e rejeitar sóprovas futuras/ausentes/incompatíveis comestado corrente.
Validar Event.control_version/new_mode/typeclosed contraestado atual e não aceitar
versão posterior. Relatório apresentaidadeobservada,não autorizaexpurgo nem afirma
histórico universal de todascategorias. Alternativacache/checkoutprevisto rejeitada
porque inventariarelógio ouconclusão. ReusarClosureReader para3estadosde mensagem.

## R64 — contexto dereservas não contém conclusão operacional

Decisão:portpróprio dereservations observa contexto direto/indireto(Request/Booking/
AgentRequestLink) porEXISTS comTenant,semproposal/guest/valores/períodos. Booking sótem
pending/confirmed/cancelled,semcompleted_at. Requestclosed/converted,cancelled_at e
períodocontratado não provam conclusão operacional;qualquercontexto mantémunknownna
baseatual. SinaisdoTenant sãoindependentes da idadeobservada,não umajoin artificial
para certificar elegibilidade. Não reutilizarReservationClosureGate,queconsulta datas
previstas. Novoport preserva futuraevolução do dono semexporIDs/conteúdo naresposta.


## R65 — auditoria não é recibo operacional de suporte

Decisão:classificar8ações exatas support_grant e vínculo canônico porG.id::text,com
shapeJSON/atores/tempo/scope;unknown éconservado. Prazo soma12meses UTC desdeoccurred_at,
clampbissexto. Motivo:concessões guardamclient_request_key/revisão/revocation sem depender
 deaudit;históricodereservas eoutbox usam mesmaaudit_events comoutrasações. Não removê-los.
Alternativas:prefixo support_/varredura portenant ou365dias recusados porclassificação
insuficiente/errodecalendário. Suporteoperatorglobal fica fora. Exportnãoincluiaudit.

## R66 — UUID global sem invalidar produtores REPEATABLE READ

Decisão:registrar UUIDtécnico em audit_identity_keys;INSERTaudit fazUPSERT no-op exclusivo
RETURNINGretired. Marca irreversível +receiptdeferred impedeoldID/crossTenant/categoria;
RRconcorrente vê40001 nativo emconflito comversãoposterior;RC vêflagatual. Backfill sobDDL.
Motivo:pilot_handler._finish usaRR ePilotTurns.finish delega aAgentRequests.record ou
Automation.automatic_handoff queappendem audit. ExigirRCallAuditINSERT quebrariafluxo
existente. LedgerUUIDadiciona sóidentity/flag,não ator/details oufonte. LocksTenant→Key→
Audit→Receipt/Hold→User evitam ciclo cominsert. Alternativas:advisory+SELECTsobRR pode
ver snapshotantigo;RCglobal quebrapiloto;softdeleteconservapayload. Todasrecusadas.


R65refinado duranteimplementação:produtores consultamClocknovamente paraauditar,logo
occurred_at não precisaigualar created_at/revoked_at. Grant>=created e<expires;revoked
>=revoked_at;reads>=created,<expires e<=revoked_at quandoexiste. Igualdade read/revoke
pode virdeClockfixo apósordem deTenantlocks. Semalterarprodutores ouprazoaprovado.


## R67 — canonicalidade não é prontidão de um impedimento

Decisão:criação/liberação admin usaHoldIDdurável/tenant/JSONoperator/atoresNULL/Clocknovamente.
Createdé canônico antesrelease e segue apósrelease;parentliberado fica só emreadiness.
Motivo:guardUS19revalidaReceiptpelo recorded_at original;exigirrelease nacanonicalidade
quebrariarecibo legítimopré-release. Fonte inicialpodejátersidoremovida. Não recursar na
cadeia nemapagarHold/Receipt. Selfref h.event_id=a.id é bloqueio conservador. WrapperSQL
mantémpublicOID/corposoriginais deGrant e8ações antigas. Alternativas:exigirfonteoriginal,
renomearfunçõespúblicas oualterarport/CLI recusados porquebrarreuso/provasexistentes.


R67a:auxiliarExtraalto identificou que0038grant_ended não restringeentity/action porseu
calleroriginaljágatedbycanonical. EmwrapperdeUS20,HoldID podecoincidir comGrantID;ramo
legadoprecisa escopodecategoria support_grant explícito antesORparentliberado. Semisso,
Grantantigo poderia emprestarfinalização aHoldativo. Helpersoriginais intactos,wrapper
escopa predicadose testePGdecolisãoexata prova bloqueio. Semnovaregra depolítica.


## R68 — confirmação operacional da limpeza não é ausência física

Decisão: provas somente por ExportArtifact/Job do mesmoTenant e dois audits canônicos.
ExportCleanup faz prepareCOMMIT→seal_and_delete→finishCOMMIT; I/O/claim/rollback podem
conservar PURGING mesmo com arquivo ausente. Canonicalstarted permitePURGING;prontidão
exigePURGED/purged_at até avaliação. Receipt pré-confirmação mantém canonicalidade.
Prazo mínimo de limpeza:expires_at oucreated_at+7dias UTC;purged_at anterior é incoerente.
Não exigir JobEXPIRED/Artifactatual/outboxACK;recibos/tokens/watchdogs não dependem dos
2audits. Preservar todas estruturas e arquivos; retentor não tem port deI/O. Alternativas
rejeitadas:provar ausência porfilesystem,lerpayload deZIP ouapagaroutbox para liberar.
Wrappers por categoria evitam emprestar prontidão deUUIDGrant/Holdcoincidente.


## R69 — cancelamento não encerra worker e flock não pode monopolizar executor

Decisão: guard comum antes da leitura,flock não bloqueante com retry assíncrono;raw executor
Future protegido/drenado atéfim,sem uncancel. Ownership por ExitStack externo elimina
perda deFD após aquisição cancelada. Helpers síncronos recebemFD protegido,sem nestedlock.
OriginalReader childTask é protegida;get_bounded também drena rawFuture para suportar
asyncio.run cancelando diretamente a childTask no shutdown. Mesma chave por Artifact.

Motivo: to_thread Task cancelada pode terminar antes da thread;seal waiters bloqueados
podem ocupar executor inteiro enquanto builder aguarda sua própria leitura. Só shield
externo não resiste a shutdown. Alternativas recusadas:timeout/TTL de proteção,lock após
leituras,apenas Task.done ou moverflockbloqueante paraexecutor. I/O incerto conserva
proteção até fim/processo encerrado,sem autorizar descarte deFile nem novas leases.


## R70 — leases de exportação conservadoras e atualidade após captura

US22 protege efetivamente somente cada storage_key. Autoridade/captura RR não pode servir
como prova atual de File após espera:admitir em TxRC nova depoisCOMMIT. Reusar autoridade
completa antes/depois de locks e inserts;ordem Tenant→Job→Artifact→FilesUUID. Evitar
TTL/statusJob/finally ou liberação por um builder:outra chamada do mesmo Artifact pode
ler. Escolhida tabela somente ativa,liberação sóPURGED na mesmafinish. Histórico released_at
comFKFileRESTRICT impediria futurodescarte;liberação antecipada exigiria protocolo single-use
extra. Replays formam união,não substituem conjunto. Mesmo vazio exigeautoridade atual.

Artifact contém UQ(tenant,job,id,attempt) e trigger0028 fatos/monotonicidade;reusar. FileUPDATE
játrava row:trigger não toma Tenant,exigeRC e consulta leases atualizada. Provar wait real
com pg_stat_activity/locks;VOLATILEtrigger usa snapshot de consulta apóswait. DELETE é
protegido porFK,TRUNCATE ignora rowtriggers eprecisa guard próprio. ÂncoraPURGED não pode
sumir para ressuscitar referências;DELETE/TRUNCATE conservadores. Não protege contra
privilégio DROP/DISABLE TRIGGER. Resettest usa privilégios sónaDB_test,sem bypassproduto.

max_rows permite100000;Files e inserts emlotes500evitam limitebindasyncpg. FKs por nomes
sem importar infraestrutura alheia. Nãohá decisão essencial aberta ou cobertura retroativa;
leases ausentes não autorizam Filepurge. Nenhuma ação de produção inferida.


## R71 — get comum com o contrato de conclusão já existente

Seischamadasget:Files(HTTP/logo),catálogo,anexos(trêspontos) eingestão. get_bounded/export
járeusarun_io;get aindausato_thread eTaskcanceladapoderiaantecipar trabalho físico.
Escolhido mesmorun_io,semalterar semântica de leitura,comprimento oupermissão. Consumidores
não capturamCancelledError comoException/OSError;cancelamento não entrega bytes nem
continuaetapaapósawait. Testar caso comum/timeout e Files.get_content real,sem nova fake
integration. NãoexigeleaseHTTP ouprazo. Fencepororigem épesquisa futura,semcódigo aqui.


## R72 — fence pororigem sem leaseHTTP

PesquisaExtraalto:SHget/get_bounded eEXput/delete/revoke comrawFuturedrain garantemIOfísico
local independentemente deconexãoSQL. MarkerantesEX fecha novosSH eevitastarvation de
revogação;marker≠drenagem. GuardsempreNB/asyncwait/ExitStackFDownership,workersusamrootFD.
NãoadquirirSQLsobflock nemguardarEXduranteconfirmaçãoSQL futura;consumidoresatuaispodem
chegaraoStorage comTxaberta,entãofuturopurgerdeveSQLprepareCOMMIT→I/O→SQLconfirm.

Deletecomum nãoéterminal:AttachmentFilesretryUUID5 eórfãospermitemreput apósrollback.
Reconcileris_tracked→delete nãoéatômico comregistro,futurolockSQL próprio. Putadmitidopode
terminarapósmarker;revoke drenamasnãoimpedecommitmetadata posterior,futuroantirrestauro.
Stagingatualhardlink nãoidentificaorigem:formato novo inclui key,coletorEXantesopen protege
FDs geridos. Legadossemvínculo continuamlimite explícito,nãorolloutinventado.

Revogação preserva payload eéportinterno nãomontado. Não interrompebytesjáemRAM/resposta/
parser nemsubstituireautorização dosconsumidores. Semnovas leasesHTTP/TTL/política.


## R73 — PGcoord não substitui prova física do coletor

PesquisaExtraalto mapeou3registradores:Files.upload,AttachmentFiles.store_uploaded/received.
TodosinsertdeFileausente passamput;receivedUUID5 podeFileExistsError+verificarmesmo inode.
PGxactlockRC porstorageKey coordena registro ecollector atéTxfim,mas Rconnlost apósfalsequery
liberaPGlock;Wregistra eRunlinktardio apagariatrackedFile. Solução específica:putsobEXsempre
bumpUUIDmutação inclusiveFileExistsError;Rsnapshotversão/inode/idadeANTESmetadataQuery e
unlinkcondicional sobEX. SeWregistrouapósloss,Rtokenvelhonãoautoriza. Novainspiração depois
falsequery seriarace,proibida. Writerconnlost não commitaMeta;EX esperaseuputreal. Cutoff
rechecksobEX preserva grace de objetosrecriadosfrescos. SortingUUID previneordemadvisory
inversa emlotes. HTTPwriters reauth/Clockpóswait,receivedgetpóslock. NoSQLsobflock.

Não criar pendingFiles/HTTP202/leaseTTL/DDL nemcallbackgenérico porarmazenamento. Portnarrow
inspeção/descarte é manutenção deórfãos,semseal/Filepurge. TestesdiretosMeta semcasosreais
não provamprotocoIo;provasconcurrency usarão casos reais ebackendstest controlados.


## R74 — admissão de novos vínculos a File

Decisão:guardsSQLnovaadmissão sobFileFORUPDATE/RC,semAPI/portnovo.FKs atuais escopam
tenant/existência masnãoprovamstatus/purposeatual. LeiturasBranding._validate_logo e
CatalogMedia._validate_references precedemsave semFilelock;FilepodeficarDELETED antes
novolinkCOMMITar. Associaçõesdocument_versions/message_attachments têmmesmoinvariante.
Alternativas:apenasappchecknãofechaSQLrace;leasesgenéricas/novoestadoFileanteciparia
purger;nãosãonecessárias paracondicionar novo vínculo. Guardsnãonegamhistóricosem
trocadoponteiro nemdesvinculaçãoNULL;originanexomudaafinalidadeeexigerecheck.

RRexistente:messagepreflight lêpreparamídiaeatualizaMessage;pilotfinishpermiteTEXT;
simulationfinish persisteRun/sources;exportcapture/search sóleem. Nenhuminsere/troca
4linksatuais. Downloadrecord_successRC;anexoinicialNULLpermanececompatível. Finalidades:
brand_logo/commercial_media/knowledge;anexocommercial→commercial_media e received/upload
→message_attachment. TriggeradmissionprecisalerFileatualemfunçãoVOLATILEapóswait,
semTenantlockdepoisdetravarFile. FuturomarcadorFileprecisa recheckrefsantesestado,
esserecortenãoprometeimpedirUPDATEFilecomreferênciasjáadmitidas.


R74ordem:removed_knowledge_version jáadquireTenant eexigeRC naINSERTdocument_versions;
novo triggerzz_file_reference_admission vemdepois naordemalfabética. Guardimutável0017
continuanegandofile_id trocado;NULLéaceitopelo novoguardmasnãobypassa CHECK/guardlegados.


## R75 — vínculo existente versus mudança de File

Decisão: complementar0042 com guard específico deUPDATEFile, sem mudar funções antigas.
FKRESTRICT impede DELETE, mas permite mudar status/descritor depois de confirmar vínculo.
Não há fluxo de produto atual que edite File: três escritores criam e retry recebido
retorna o existente. A proteção prepara a invariável necessária antes de futuro descarte,
sem executar esse descarte. Comparar nove campos0041 maispurpose (usado por0042).
Usar snapshotVOLATILE/RC após Filelock e EXISTS simples, sem lock deTenant/referências:
0042 já travaFile ao admitir. Linkcommitprimeiro→mudança recusa; rollback→pode prosseguir;
Fileindisponívelprimeiro→0042recusa link. Nenhum status de origem dispensa referência.

Alternativas: só FK não cobreUPDATE; check no caso não cobreespera/SQL; lock das origens
inverteria Tenant→File. Novaentidade/lease/worker anteciparia escopo não necessário.
Dois índices estreitos evitam scan nas tabelas sem(tenant,file); branding PK e anexos
já atendem. Histórico FileDELETED+ref anterior preservado; fixture deve ser anterior à
instalação, não criar incoerência nova no fluxo atualizado. Guard0041export intacto;
purpose novo só exige proteção quando há referência de negócio, sem alegar contrato
exportOriginal além do já especificado. Não altera prazos ou decide conservação fiscal.


## R76 — download privado após espera de filesystem

Decisão: segundo `_read` apósget/hash + descritor estável;RC explícito na dependency da
rota antesJWT. Files.get_content hoje consultaautoridade/File antesawaitstorage.get e
não depois;US25adicionou esperaSH/EX ebytespodemserlidos comcontexto járevogado. Repos
User/Tenant/Membership/File jáusam populate_existing=True;emRCsegundaqueryobservacommit.
RepetirquerysobRRnãobasta;dependencycompositionRC jáexiste emknowledge_retention eoutros
routers,semnovoport. Não definir isolamentodepoisdaprimeiraqueryJWT. Permissões são
reavaliadas,nãoigualdadeMembership. Descritor inclui nome/MIME/purpose eorigem,semrefetch.

Alternativas:authsóantesIOnãofechaespera;lockSQLduranteFS/bloquearTenantatétransmissão
ampliariaescopo econtenção;comparação de JWTpósread exigiria claims ausentes docaso.
Não prometê-la. Semrequisiçãonova de política ouFilepurger. IntegraçãoHTTP comengineRR
isolado,realreadpausado ebackendpróprioterminado são provas proporcionais dotemporeal.


## R77 — auditoria de catálogo,sem dependência operacional

EscritoresCatalog._audit_change produzemversion/status nos9pares resource_type/resource/
service×created/updated/archived. Resourceupdated possui aindaformato10chaves com8extras
(property,mode/basis/capacityantes-depois,motivo≤1000). Media._record_audit produz3pares
comfile_id/status/version;Filepode ser trocado posteriormente. Não háconsumidorprodutivo
dessesAudits;histórico usa resource_allocation/reservation_request/booking eexport lê
cadastrosdiretamente. Portanto prazo12meses dopróprioAudit não depende doestadoAtualdoobjeto.

Decisão:ampliar3provasSQLporCREATEORREPLACE/OIDsestáveis+helpers0043,usando formatos
conhecidos/escopo/autoria/cronologia/versãoplausível,nãoigualdadedeestadoantigocomatual.
Desconhecidos permanecemunknown. Alternativas:exigirarchive prolongariaprazosemregra;
limpezagenérica pegariapreço/reserva;novoretentor/recibo duplicariagarantias existentes.
Readiness explícitopor categoriaimpedeemprestarprova porUUIDigual. Aliasgrant_ended
continua compatibilidade para fatoassentado deoutros tipos. Fixtures0040devemrestaurar
overlayhead das3funções apósroundtrip direto,semcontornar0041PURGEDanchors.


## R78 — completar auditoria do catálogo e preservar JSON legado

CatalogPricing._audit_rate produz catalog_rate_rule × created/updated/archived com
{version,target,price_unit,currency}; target é resource_type:UUID ou service:UUID.
_audit_policy produz catalog_policy nos mesmos três verbos com {version,code,status}.
O instante é value.updated_at. Alterações podem trocar alvo/unidade/moeda/código/status;
atualização de cadastro arquivado é proibida. Consumidores de cotação, reservas e
exportação leem cadastros/snapshots próprios, não estes eventos como recibo em trânsito.
O prazo geral de12 meses do próprio fato é suficiente; não exige nova política fiscal.

Decisão:0045 amplia catalog_audit_is_target/canonical de0044, mantendo OIDs por CREATE
OR REPLACE e helpers de backup. O executor e o predicado de prontidão existentes já
encaminham categoria explícita ao catálogo. Rate valida prefixo+UUID canônico e alvo
histórico ainda existente na mesma empresa/propriedade, sem comparar ao alvo atual.
Se o alvo histórico deixou de existir, preserva unknown. Unidade conhecida e moeda
ASCII maiúscula de três letras; policy code ASCII não branco de1–80, status conhecido,
archived exige status archived no evento. Autoria histórica e origem própria, cronologia,
versão canônica positiva limitada aINT32 e à versão atual; sem atividade atual do autor.
Não comparar metadados históricos mutáveis aos atuais nem certificar história completa.

Diagnóstico real somente SELECT em pousada_test reproduziu SQLSTATE22P05: JSON válido
com escape NUL não é representável como JSONB;0044 inicializa payload antes dos guards.
Pode haver também22P02 por escape Unicode e22003 por número JSON fora do limiteJSONB.
Não é autorização para remover o evento; a classificação deve retornarfalse/unknown.
Preservar a definição atual pública de canonicalidade em helper0044 e envolvê-la em
PLpgSQL com captura específica dessas três condições de conversão, sem capturar falhas
de infraestrutura/locks. OIDs/assinaturas permanecem. Isso cobre formatos legados em
todas as categorias encaminhadas pela prova, inclusive antes do ramo novo de preço.
Alternativas:deixar erro transforma desconhecido em falha;sanear ou reescrever Audit
viola append-only;pegar toda exceção esconderia falhas operacionais reais.

DDLRC e NOWAIT nos dois sentidos; sem dados/índices/tabelas novos. Down recusa toda
receipt/hold/keyretired antes de alterar funções, restaura dois corposcatalog e o corpo
público canonical anterior com OIDs originais, remove somente helpers próprios.


## R79 — descarte de conteúdo com identidade reutilizável e escrow transacional

Pesquisa de produtores/consumidores e protocolo encerrada antes de código. ReceiveMessage
usa UUID5 por tenant/canal/sender para conversa e reabre a mesma identidade; add_note usa
client_message_key scoped(tenant,conversation,key). Message inbound.created_at é
Inbox.received_at e pode preceder Conversation.created_at na materialização tardia.
Notas não atualizam last_message_at. Atividade precisa de max(messages.created_at,
conversation_events.occurred_at) e controle fechado atual coerente, sem usar cache sozinho.
Nenhum marco atual de reserva prova conclusão; o subconjunto não pode ter contexto algum.

Decisões:
1. Três tabelas novas: conversation_retention_epochs, conversation_retention_holds,
   message_identity_keys. Inbox conserva a linha/identidade externa/UQs, mas ganha
   retirement_epoch_id nullable: retirado permanece processed, payload={},hashNULL,
   processed_at e identidade técnica preservados. Nenhum InboxEvent com payload vazio é
   reconstruído: o adapter reconhece recibo antes do mapper. Não guardar body/sender/
   recipient em claro ou hash do conteúdo nos novos recibos. Contatos seguem fora.
2. Keys registra todos MessageIDs atuais por backfill e novos por BEFOREINSERT com
   UPSERT real RETURNING, como0038; tupla id/tenant/conversation/sequence/inbox/clientkey
   congelada. UQs inbox global,sequence eclientkey scoped; retirement_epoch_idNULL=ativa.
   Aposentada nunca volta. PK/FKMessage→Key e unicidade real impedem restore inclusiveRR;
   não basta EXISTS. NÃO adicionar FKKey.inbox→integration_events: o legado não tinha
   essa FK e deve continuar unknown se órfão, sem falha de backfill/reparo retroativo.
3. Epoch é escrow só dentro da Tx: INSERTpending removed_atNULL comprova snapshot atual
   e grava id/tenant/conversation/control_version/through_sequence/last_activity_at/
   message_count/inbox_count/recorded_at. Guard recomputa prova atual e conjunto, não
   confia nos campos fornecidos. Keys só aposentam e Inbox só limpa com epoch pending
   da própria origem. DELETEMessage exige essa evidência. Finalizar removed_at exige
   ausência exata das fontes, counts/Keys/Inbox/boundary corretos. Deferredguards recusam
   COMMITpending/parcial/despareado. Epoch concluído não autoriza novas aposentadorias.
   Recibo final é imutável; Root/next_sequence ficam. Root sequence não pode diminuir.
4. Control try→Tenant→Conversation FORUPDATE, depois fontes/Keys/Inbox em ordemUUID,
   todos os locks inferiores NOWAIT dentro de SAVEPOINT. Ocupado retorna busy após
   rollbacksavepoint, sem epoch/efeito. Worker é InboxFORUPDATE→control try→Tenant;
   webhookTenant→Inbox. Não introduzir espera de control nem triggerInbox/Key→Tenant.
   EpochINSERT pode protegerTenant/root antes de tocar Keys, sem ordem inversa. Clock e
   provas são relidos depois dos locks sob RC; SQLretirement exigeRC. InboxWorker e
   webhook fixamRC antes da primeira consulta em suas transações, sem alterar engineglobal.
5. Prova local: Rootclosed/currenteventclosed econtrol_version/modo concordam, versões/
   cronologia não futuras; mensagens apenasinbound/text/received/contact ouinternal/
   text/recorded/member,media[]; sequência eledger coerentes. Inbox inbound processed,
   tenant/IDs/canal/conexão/sender/recipient/provider/externalID/body/receivedAt concordam.
   Envelopes oito chaves exatas as_payload,media[],schema_version inteiro1,hash SHA256
   compatível com canonicalização existente. Para esse envelope fixo, concatenar as oito
   chaves ASCII ordenadas com strings JSON UTF8 e sem espaços; sha256 built-in, sem extensão
   criptográfica ou frameworkJSON recursivo. Erros22P02/22P05/22003 preservamunknown.
   Não exigir Message.created_at≥Root.created_at nem recalcularUUID5 com extensãoSHA1.
6. Ausência individual emreservations:requests/bookings diretos,bookings viarequest,
   agent_request_links e reservation_communications. Agents:anyagent_turns da conversa,
   fontes/turnos vinculados; nenhuma captura/ciclo pendente. Conversations:attachments,
   outgoing_dispatches/messageoutbound,handoffs ou evento handoff,notifications. Outbox
   relacionado só permite envelopes reconhecidos deIDs jáprocessed/cancelled; desconhecido
   ou pending/processing/failed/uncertain preserva. Inboxextra recebido/falho/quarentenado
   correlacionado por channel+sender bloqueia, mesmo ainda sem Message. Fonte malformada
   potencialmente da conversa permaneceunknown; nenhum scan textual de body genérico.
7. CapturaZIP real: ExportBuildHandler fazprepareTx→captureRR→admitRC→archiveforaTx→publish.
   Jobfailed sozinho não prova fim de I/O. Bloquear queued/building TenantExport e qualquer
   ArtifactRESERVED/PURGING do tenant, mesmo comJobterminal. READY já produzido conserva
   7dias; PURGED tem selagem/drainUS22. Novas capturas são serializadas peloTenantlock.
   Refinamento explícito de spec: notificações e exportação em trânsito são vínculos
   excluídos; clientkey mantém escopo atual. Sem nova obrigação/política/autoridade.
8. Ports puros específicos dos donos para contextoreserva/capturaIA/trabalhoexport; cada
   adapter consulta seus modelos/função SQL de presença. Guards SQL repetem as condições
   essenciais por helpers de metadados, sem ORM alheio na aplicação ou corpo nos retornos.
9. InboxRepository.retirement(event_id,tenant_id) retorna InboxRetirement(id,tenant_id,
   retirement_id) puro ouNone. get usaSELECTfresh/populate_existing eNone para retirado.
   receive reconhece identidade terminal scoped sem comparar conteúdo nem refazerhash.
   ReceiveWhatsApp checa após autenticação/identidade atual/Tenant, antespayloadcompare/
   usage/audit. ReceiveMessage checa antesparse e de novo apóscontrol+Tenant; eventoRAM
   antigo termina sem rematerializar. Notas consultam chave aposentada após autorização
   e respondemConversationConflict, sem recriar nota. MessageRepository traduz guards
   novos paraMessageIdentityConflict. Nenhuma fonte velha retorna conteúdo descartado.
10. Retentor novo é operacional local, limitado/recuperável, semHTTP/autoridade nova.
    Dois ciclos e falhaCOMMIT só contam confirmação; holds têm revisão/liberação explícita.
    Novas consultas não carregam Message removido; cópias já em RAM/transmissão/ZIP pronto
    conservam seus limites próprios, sem promessa de apagamento externo/WAL/backups.
11. 0046 sobRC/NOWAIT trava fontes/novastabelas; apenas backfill técnico. Down recusa
    qualquer epoch/hold/keyaposentada/inboxretirado antesDDL; restaura hashNOTNULL, remove
    só seus objetos. GuardDELETE/TRUNCATE protege evidências/Inbox terminal/Keys. Fixtures
    só*_test podem desativar os guardstruncate controlados numaTx e reativar antesCOMMIT.


R79a — análise detectou identificador potencialmente longo: filename0046_conversation_
content_retention.py pode ficar, mas revision='0046_conversation_content_ret' (29 chars)
é explícito para caber em alembic_version.version_num VARCHAR32. Não alterar a tabela
Alembic nem usar filename longo como revisionID. Arquivo real de webhook participante é
channels/presentation/webhook_router.py. Refinamento técnico, sem novas obrigações.


R79b — teste de risco no core demonstrou presença falsa-negativa para Request com
conversation_idNULL mas contact_id igual ao contato canônico da conversa. Isso já é
contexto indireto disponível e FR277 exige ausência comprovada: proteger também
Request/Booking pelo contact_id da identidade atual scoped, inclusive request fechado
ou booking cancelado, sem inferir conclusão. Não muda prazo nem o leitor agregadoUS18
(preparatório); o novo leitor operacional é deliberadamente mais conservador. A prova
não deve usar somente nulidade do conversation_id para autorizar descarte. Reproduzido
emPG_test antes da publicação do core; novo teste assertou presença antes de retirar,
portanto não apagou o conteúdo nesse cenário negativo.


## R80 — anexos recebidos e originais, US33 (25/11/2026)

Decisão: executar vertical de1–10 mídias RECEIVED/READY de inbound/media; não limitar
artificialmente a uma posição. received_media.py produz Attachment e outbox download,
media_download.py/attachment_files.py armazenam FileMESSAGE_ATTACHMENT com autoria de
sistema. Upload só aparece emoutgoing.py; nota interna exige text/media[]. Política180dias
BASE147, semTTL pelo cadastroFile. Reusar prova individual/holds/locks/replay de0046 e
preservar reserva inclusive pelo contato, captura/outbound/handoff/notificação/incerteza.
Alternativas rejeitadas: apagar qualquer File sem referência (sem marco temporal), incluir
uploads/outbound ou criar outro recorte só de preparação/fence sem descarte efetivo.

Canonicalidade: envelopeInbox oito chaves permanecefixo, agora media com1–10 itens de
três chaves index/mime_type/url; Message.media correspondente usa private_reference.
Reconstruir hash da serialização compacta ordenada fixa, sem normalizar texto/URLs ou
usar replace global de espaços/jsonparser genérico. Índices contíguos; cada Attachment
received/ready deve terFile exclusivopróprio, tamanho/hash/MIME/purpose/autoria coerentes,
IDdedownload/version e outboxprocessed canônicos. Evento schema_version/attachment_id/
download_version, aggregate_type=message_attachment, dedupe e retry_safe do produtor.
Pendentes/falhos/processing/incertos, mapeamento ausente/divergente, referência compartilhada
emqualquer dasquatro categorias ou leaseativo conservam conversa inteira. Terminalpilot
já permitido continua. Não declarar conclusão de reserva porcancel/checkout.

Persistência: nova0047 após0046 (revision0047_attachment_original_ret≤32), com somente
file_identity_keys e attachment_original_retirements. Ledger idglobal/storage_keyglobal/
tenant/retirement_idnullable recebe backfill deFiles atuais; File.idFKKey. INSERT real
UPSERT/unique força visão atual emRR e valida identidade, não SELECT que pode omitir
retirement concorrente. Tupla id/tenant/key congelada, aposentadoria irreversível.
Intenção porFile/Attachment/epoch carrega só IDs/key/downloadID-version/datas; nenhuma
cópia dechecksum,filename,URL/body. File conserva descritor enquanto pendente; depois
limpeza física confirmada, remover Filemetadata inclusivefilename/hash. FileDELETED
sozinho não satisfaz recibo final. Factories/reconstitute explícitas no domínio knowledge.

Protocolo lógico na mesmaTxRC: controltry→Tenant→Root→fontesNOWAIT(SAVEPOINT busy);
travar Attachment/File/Keys/leases relacionados semespera inversa. Epochpending inicial
exige provas completas. Port do dono knowledge prepara intenções/aposentaFilekeys enquanto
Attachment eFile originais ainda existem; repo deconversations removeAttachments antes
Messages/Inbox; dono knowledge desativaFiles após sumirem referências (0043); finaliza
epoch só quando todas fontes sumiram e todasintenções estão desativadas. Deferred rejeita
pending/omissão/parcial/orfandade de evidência. CadaDELETEAttachment durante retirada sobepochpending exige intenção atual
válida. Filedesativado+ledger bloqueiam novos vínculos/escritas tardias.
0041 mantém proteção de leases;0042/43 continuam em vigor. Helpers0046 alterados preservam
assinaturas/OIDs e downrestaura corpos exatos, recusando qualquer intenção/chaveaposentada.

DepoisCOMMIT: ler intenção durável e fecharTx; executar FS foraSQL, revogar admission com
.sealed e obterEX para drenar I/O; limpar payload e temporários atribuíveis à key. Novo
port específico RetiredOriginalStorage.purge_retired(key), sem mudar delete decompensação.
Retry sempre revoga/drena, mesmo sealexistente/payloadausente. Sob EX, apagar primeiro
.upload-{keyhex}-{noncehex}.tmp e legados hardlinked comprovados porinode, depoispayload;
fsync. Sem inventar TTL para legado semorigem atribuível ou certificar suaeliminação.
NovaTxRC tranca intenção/File, revalida identidade/inatividade/ausênciadeRefs/leases,
removeFilemetadata e marca purged_at; sóconta apósCOMMIT. Concorrentes podemrepetir I/O
idempotente sobrekeypermanentementeaposentada, mas somenteum confirma/conta. Falha mantém
intenção pendente; holder tardio não restaura nem cancela intenção confirmada.

Participantes inseparáveis: Media.get_content revalida autoridade/Message/Attachment após
I/O; AttachmentFiles.get_verified relê File/descritorestável; rota privada deattachment
fixaRC antesJWT. Capability pública atende upload/commercial, fora deste subconjunto.
Export_data knowledge hoje incluiFileDELETED e ManifestExportOriginal comnome/hash:
filtrar IDs aposentados nasduas projeções, antes de novosZIPs. Exportativo já protege
fase lógica inclusiveArtifactRESERVED comJobterminal; ZIPREADY conserva7dias. Download
antigo/worker tardio encontra fonte ausente ou marker/ledger e não rematerializa. Não
certificar RAMjáentregue/transmissão/backup/Twilio/LLM. Semdecisãoessencial aberta.


R80a — ordem final confirmada por inspeção de produtor/guards: o novo preparo NÃO pega
mutkeylock sobTenant/Root. File/Key NOWAIT, markerirredutível/guards e UQs reais impedem
metadata tardia/IDalternativo; .sealed+EXdrain cobreput antigo/novo. Coordenaçãomutação
existente continua emuploads/orphans, sem novo caminho Root→mutkey. Proibir confirmar
purged/removerFilemetadata antes do término físico efetivo. FileDELETEativo fora deste
executor conserva contratos atuais; restrições novas deaposentadoria incidem emFilekeys
retiradas/intenções, seminventarpolítica paraqualquerFileativo semorigem. Descritorretirado
fica congelado enquanto pendente. Não adquirir SQLlocks durante selagem/drenagem/limpeza.

R80b — preservar contratos fora do executor: guard de AttachmentDELETE exige intenção
quando a associação pertence a conjunto sob epochpending; registros aposentados são
imutáveis. Desvinculação fora desse protocolo conserva contratos anteriores, mas sua
mídia sem par completo fica unknown e não autorizaFilepurge. Intents inseridas sócom
origem canônica/epochpending e aposentaKey atomicamente. Locks completos antes deEpoch;
falha inesperada posterior exige rollbackintegral, sem busy deixandoepochpending.
Finalizaçãofísica pegaIntent/File/KeyNOWAIT antesDML e conserva snapshot/Keyirreversíveis.


R80c — integração implementada: protect_message_identity_key() também recusava media
na aposentadoria; seu corpo/OID entrou na preservação/restauração de0047 (sete provas).
Repo mantém MessageKeys→Attachments→Messages/Inbox, prepare antes/deactivateFile depois.
Composição standalone registra paisFK dos mappers deIntent/File/Audit, sem carregar HTTP;
resolverfrio confirmou6/4/5 ligações. Shared/lease preserva canonical=false/protected=true
no snapshot, portanto resultado conservador unknown; não apresenta candidato como pronto.
Nenhuma nova obrigação/política, TTL ou autoridade. Todos fluxos críticos emPG/FS/HTTP reais.


## R81 — prova histórica dos três fatos administrativos de canais

Decisão: ampliar somente channel×created/connection_configured/disconnected no executor
12 meses existente; sem exigir canal desconectado atualmente. Fonte: channels/application/
use_cases/channels.py102/204/251, models Channel/Connection e migrations0038/0044/0045.
Criação gera conexão v1; configure gera v+1 e fecha predecessor se ainda ativo; disconnect
marca data no último vínculo. Assim disconnected_at sozinho não prova ação disconnected:
reconfiguração também usa esse campo sem emitir a mesma auditoria. Exigir testemunha única
com versão não sucedida no instante, preservar empates/cronologia desconhecida. Configurar
após antigo disconnect conserva dataanterior, logo predecessor.disconnected_at≤evento.

Alternativas: comparar estado/configuração atuais rejeitaria história válida; aceitar
qualquerconnectionID/tenant ou sóchannel.created_at descartaria dados desconhecidos;
aceitarqualquerdisconnected_at confundiria produtores. Escolhidas provas completas por
Channel+histórico doambiente, sem fornecedor real. JSONéoriginalJSON, nãoJSONB: validar
objeto/chavesduas semduplicatas antescast; wrappercurto captura apenas22P02/22P05/22003,
falhasdeinfra continuamfalhas. Migração seguebackupexato/OID/RC/NOWAIT/downconservador.
Nenhuma decisão deproduto essencial semdefinição. Pesquisa principal+auxiliarAlto
somenteleitura; sem DB/Git/testes peloauxiliar. Outros dados/TTL/backupfora doescopo.


## R82 — retirada humana de texto com prova terminal e replay mínimo

Decisão: ampliar US32/33 ao fluxo real sem handoff/notificação persistidos. receive_message
abreAI; assume direto não cria handoff, close sem handoff não cria notificação. TesteHTTP
existente test_outgoing_http_flow.py187–219 confirma percurso. Não selecionar toda saída:
SDK SendReceipt prova sóaccepted/unknown; delivered/read exige callback canônico completo.
Message.body e Dispatch.fingerprint são cópias de conteúdo a retirar atomicamente.
Callbacks atuais de delivery.py455–484 contêm sete IDs/status/código, sem telefone;
validar toda a associação e preservar somente forma canônica técnica/hash desses campos.
Não redigir callback técnico nem alterar Epoch.inbox_count; alternativa callback_count/
redação geral seria trabalho sem obrigação concreta. Dados extras incertos preservam root.

MessageIdentityKeys já reservam chave de cliente entre todos os tipos, mas DispatchID
com novoMessage e SID reatribuído precisam ledger próprio forçando versão atual sobRR.
Escolhidos cinco campos com epoch marker, reserva conn/SID e dez campos no recibo; datas de
retirada vêm do epoch, sem novo relógio ou identificação pessoal. Snapshot considera todas
as datas de atividade comprovadas, não apenas criação deMessage ou cache agregado.

MessageHandler já mantém advisory doRoot até I/O/SDK, mesmo usado pelo retentor. Callback
não adquire advisory sobTenant; RC e Tenant→Connection→Message/Dispatch preservam ordem.
Leitura de recibo antes do conteúdo permite ACK autenticado sem reconstrução e SDK tardio
sem novo uso/audit/proof. RC antesJWT nas bordas impede snapshot de autenticação antigo.
Outbox técnico precisa ser reconhecido também viareceipt apósDispatch removido para não
bloquear futuroepoch. Seisfunções públicas mantêm OIDs/backups; down conservador sóUS35.
Alternativas rejeitadas: reter fingerprint para comparar replay, Message vazia fictícia,
Noop produto, SELECT de recibo isolado como barreira antiRR, exigir handoff ou novo provedor.
Fontes: domain/outgoing.py,ports/outgoing.py,dispatch.py174–205,delivery.py127–250/455–484,
mutex.py/message_handler.py, SQL0046/47 e pesquisa independente Alto somenteleitura.
Nenhuma decisão de produto essencial aberta; core permanece sem implementação nesta etapa.


R82a — sequência após análise: fundação publica só tipos/ports novos não consumidos e
congela assinaturas de replay. O port OutgoingRepository existente muda junto aos seus
adapters/fakes/consumidores no core, evitando uma etapa publicada com contratos ativos
sem implementação. Sem mudança de comportamento, prazo, obrigação ou fronteira de arquivo.


## R83 — retirada cadastral sem conservar a identidade derivável do telefone

Decisão: recibo ContactErasure UUID4 funciona como única âncora técnica final. Três IDs
legados existem somente na transição pending e ficam NULL na conclusão; deferred proíbe
pending ou mapa reversível no COMMIT. Epoch/MessageKey/hold liberado passam a ter vínculo
XOR entre conversation_id vivo e erased_subject_id scoped ao recibo. Preservar Inbox ID,
epoch ID e message ID que sustentam dedupe sem telefone. Retirar ConversationEvents como
conteúdo de negócio180dias, conservando os fatos de AuditEvent por12meses de calendário.
Reancorar somente o campo de sujeito comprovado; nenhuma edição genérica de auditoria.

Motivo: derive_inbound_ids usa namespace público e UUID5(tenant/channel/sender), inclusive
Contact/CI/Root. Limpar external_contact_id conservando esses UUIDs não cumpreFR313.
Ledger de IDs antigos ou hash de telefone também permitiria religar sujeito. Alternativas
rejeitadas: sal persistido por telefone, tabela espelho de todas conversas, substituir
cadastro por tombstone que conserva UUID5, renumerar tudo sem provar referências.
Escolhido ledger de identidades opacas com quatro campos: id global UUID4,tenant,entity_kind,
retired boolean irredutível, SEM ligação ao recibo. Backfill sóUUID4 vivos; novos INSERTs das
três raízes exigem UUID4 e UPSERT real no ledger. UPDATE de raiz legada viva segue possível,
sem reinscrever UUID5. Isso bloqueia restauração previsível sem armazenar UUID5 retirado;
UUID4 aposentado fica reservado, mas não forma mapa para a âncora do histórico.

ReceiveMessage já dispõe de get_contact_identity/get_by_contact_identity. Consultar vínculo
antes do advisory; reutilizar raiz viva real ou gerar trêsUUID4 quando ausente. Após advisory
→Tenant lock, reler vínculo e abortar com erro transitório tipado se mudou; nunca adquirir
novo advisory sobTenant. Worker já abreRC antesclaimInbox. Retirada faz advisory→Tenant,
com lowerlocks NOWAIT/savepoint, inclusiveInbox previamente reivindicado pelo worker. Busy
não deixa recibo pending. Antes de efeitos, revalidar tenant/canal/connection e vínculo.
OldInbox replay consulta retirement antes de parse/derivação: manter esse caminho inclusive
para evento carregado em memória. Não alterar ACK de saídaUS35: candidatos não têm receipts
Dispatch/File nem suas intenções, e a CI viva continua obrigatória naquele contrato.

Auditoria: proteger fatos de conversation/started,reopened inbound; assumed/released/closed/
reopened humanos comprovados por ConversationEvent e revisão/ator; content_removed viaepoch;
holds via fontes e cronologia (não exigir timestamp idêntico, Clock é lido separadamente);
support_conversation_read pelo helper canônico/grant e MessageKey quando aplicável. Transfer
com notificação/handoff fica fora. JSON original objeto sem chaves duplicadas antesJSONB;
metadado/ação/referência não reconhecidos preservam candidato. Audit PK dos produtores é
UUID4 ou derivaInboxEvent, não telefone: mantê-lo, assim como ator/ação/data/motivo. Hold
ativo do AuditEvent também impede remapeamento. Alterar sóentity_id ou details.conversation_id
exatos, uma vez, com pendingreceipt válido. Reancorar payload.conversation_id somente de
agents.pilot.message.v1 terminal canônico; envelopes desconhecidos preservam o conjunto.

Inspecionar também referências por contato em reservas, snapshots/receipt_scope deAgentTurn,
exports ativos e Inbox/quarentena semtenant. Reusar ports públicos por dono antes de remover
Root, e provar ausência dessas fontes no guardSQL final. Leitores de contatos/conversas/eventos
precisamRC antesJWT e Tenant lock; TenantRetentionFence avança versãoMVCC e invalida snapshotRR
antigo de captura/export. ZIP pronto conserva seus7dias próprios, não é prova desta retirada.

Fontes: contact.py148–184; receive_message.py; repositories.py176–248; InboxWorker;
queries.py/_reader_member e query_router.py;0038protect_audit_event;0046/49guards; controles,
holds e suporte; pesquisa auxiliarAlto somenteleitura. Seis OIDs públicos originais ficam
preservados com backups exatos: protect_conversation_content_epoch,protect_message_identity_key,
protect_conversation_content_hold,check_conversation_content_consistency,
conversation_content_epoch_complete,protect_audit_event. Delegação viva anterior permanece;
ramo erased explícito prova tenant/âncora/epoch e ausência das fontes. Leitor get_hold filtra
linha reancorada, sem fabricar UUID de domínio. ManutençãoDDL/backfill sem businesspurge;
NOWAIT antesDDL e down recusa qualquer erasure/aposentadoria antes de modificar esquema.
Nenhuma decisão essencial de produto nova; fiscal/reserva/provedor/backup seguem pendentes.

R83a — US36/sinks semFK: ReservationOperationIntake játrancaTenant,mas não valida a fonte
antes de persistir command_payload. Preservar replay de operação existente primeiro. Novo
port público ContactReferenceAdmission.references_allowed(tenant_id,*,contact_id,
conversation_id)->bool consultado antesnovoenqueue: UUID4 retirado ou deescopo/tipo errado
nega; UUID4 nuncaregistrado mantém validação assíncrona; IDnão-v4 exige fonte viva scoped.
Não guardar mapa para distinguir legadoapagado de legadoinválido: ambosnegados igualmente.
Guard SQL no sink conserva mesma regra e Tenant lock/fence, permitindo statusupdates sem
reavaliar payload imutável e limpeza desnapshots. PilotTurns jáadvisory→Tenant→claimatual e
FKMessage, preserve RR de finish. Verificações adicionais não alteramcancelamento/fiscal.

R83b — integração e evidência: o parser de referências lê JSON original recursivamente,
incluindo cada chave repetida e string decodificada, antes de qualquer JSONB. Termos de
booking serializados em strings são percorridos na forma original. Somente normalizarUUID
ou analisarJSONB perderia um identificador escapado na primeira chave duplicada; doiscasos
PG demonstram preservação. Canonicalidade/remapeamento continuam estritos e separados.
AmbasFKs MessageKey→Epoch diferidas permitem mudar o ramo na mesmaTx, sem aceitar estado
parcial noCOMMIT. Composição fria registra pais de catálogo/reserva além de identidade/
canal/tenancy/Inbox:31tabelas/185FKs resolvem sem carregarHTTP. Sem nova obrigação/política.


## R84 — retenção da auditoria operacional de conversas

A US37 amplia de 33 para 42 os pares de categoria e ação do executor de auditoria.
Os nove pares abaixo seguem a BASE-147 e os 12 meses de calendário UTC, inclusivos,
desde `occurred_at`. O objeto da retirada é o `AuditEvent` e seus detalhes. O executor
mantém os cinco campos do recibo, a chave de identidade, os impedimentos e a contagem
após confirmação. As fontes de atendimento continuam disponíveis nos seus próprios
fluxos. A seleção explícita evita que outro produtor da mesma categoria herde a
autorização de descarte. [Política](../../../docs/DATA_POLICY.md#4-retenção-durante-a-operação)
· [Especificação](spec.md#user-story-37--retirar-auditorias-operacionais-de-conversas-com-origem-comprovada-priority-p1)

### Provas dos produtores

| Categoria e ações | Testemunha relacional |
| --- | --- |
| `conversation` com `started`, `assumed`, `released`, `closed` e `reopened` | Conversa viva da empresa e `ConversationEvent` de mesmo sujeito, ação, revisão e instante. A variante humana exige membership do evento vinculada à empresa e ao usuário do audit. A variante inbound exige autoria sistêmica e Inbox aposentada, processada e vinculada pela chave de mensagem. A forma do produtor distingue as duas variantes de `reopened`. |
| `conversation_content_retention` com `content_removed`, `content_hold_created` e `content_hold_released` | Epoch concluída com o mesmo ID, tenant e conversa, instante de remoção e contagens exatas. Para impedimentos, a fonte é o hold do mesmo ID, tenant e conversa, com rótulo do operador e cronologia coerentes com a ação. |
| `conversation_policy` com `updated` | Política atual da empresa, com `entity_id` igual ao tenant. Confirma versão, modo de reabertura, `updated_at` e membership que atualizou a política. O vínculo da membership com o usuário confirma a autoria. |

Os eventos duráveis preservam a revisão histórica de controle após mudanças de modo,
assunção ou novo fechamento. A prova confere o fato histórico na conversa viva e usa
a data de criação da raiz somente para `started` na primeira revisão. A função atual
da membership também pode mudar após o fato. Uma versão
anterior da política pode ter outro autor, modo e instante. Sua numeração inferior
à versão atual, isoladamente, deixa a auditoria como `unknown`. As referências opacas
da US36 sem testemunha suficiente também permanecem. Transferências, handoffs, ações
automáticas e fatos de conteúdo com fontes divergentes ficam fora da seleção.
[Controle e política](../../../src/pousada/modules/conversations/application/use_cases/control.py)
· [Modelo relacional](../../../src/pousada/modules/conversations/infrastructure/persistence/models.py)

O produtor inbound lê `Clock.now()` uma vez no processamento. Usa
`max(now, received_at)` no evento e no audit e entrega o mesmo `now` a
`mark_processed`. O InboxWorker lê o relógio para reivindicar a Inbox e delega a
conclusão ao produtor. Em uma Inbox coerente, `received_at <= processed_at` e
`processed_at = occurred_at` do evento são compatíveis com o relógio real. Uma
janela temporal mais ampla poderia associar outra Inbox da mesma conversa ao fato.
A prova preserva a associação por tenant, conversa, chave de mensagem e epoch.
Um aceite com relógio que avança entre chamadas exercita essa igualdade sem depender
de um instante congelado. [Recebimento](../../../src/pousada/modules/conversations/application/use_cases/receive_message.py)
· [Worker](../../../src/pousada/modules/conversations/infrastructure/inbox_worker.py)
· [Persistência da Inbox](../../../src/pousada/shared/infrastructure/event_repositories.py)

As ações de hold leem o relógio novamente após salvar a fonte. A criação exige
`occurred_at >= created_at` e, se já houver liberação, que o fato de criação seja
até `released_at`. A liberação exige `occurred_at >= released_at`. A prova de
origem permite reconhecer o audit de criação enquanto o pai está ativo. A retirada
exige liberação expressa do pai até o instante de avaliação e ausência de
impedimento ativo sobre o audit. Uma
liberação posterior habilita nova avaliação do aniversário original, seguindo o
precedente da US20. [Produtores de retenção](../../../src/pousada/modules/conversations/application/use_cases/content_retention.py)
· [Precedente da US20](../../../docs/DATA_POLICY.md#pendências-e-implementação)

### Classificação e manutenção

A validação lê o JSON original como objeto e verifica chaves duplicadas, inclusive
quando escapes decodificam para a mesma chave, antes da conversão a JSONB. Depois,
confere as chaves, tipos e valores exatos do produtor, sem completar dados ausentes.
Uma conversão inválida com SQLSTATE `22P02`, `22P05` ou `22003` produz
`unknown`. Falhas operacionais continuam erros. Identidade de outra empresa,
ação homônima de outra categoria, datas futuras e testemunha ausente ficam fora da
retirada.
[Precedente de classificação](../../../migrations/versions/0048_channel_audit_retention.py)

A prova relacional dos nove pares fica em SQL próprio e permanece válida na
transição da chave de auditoria. O executor marca a chave como aposentada antes do
DELETE, cujo guard reavalia a prova. Chamar diretamente
`contact_erasure_audit_subject_field` nesse ponto rejeitaria os fatos canônicos pela
condição de chave viva da US36. Um despacho genérico por essa função também
realimentaria `support_audit_is_canonical` pelo ramo de suporte. A escolha mantém
a guarda estrita de remapeamento da 0050. Os três despachos selecionam pares exatos
e delegam as categorias anteriores às definições preservadas.
[Prova da US36](../../../migrations/versions/0050_contact_erasure.py)
· [Executor e ordem do ledger](../../../src/pousada/modules/tenancy/infrastructure/persistence/support_audit_retention.py)
· [Guard de exclusão](../../../migrations/versions/0038_support_audit_retention.py)

A revisão `0051_conversation_audit_ret` sucede `0050_contact_erasure`. Copia as
definições vigentes de `support_audit_is_target`, `support_audit_is_canonical` e
`support_audit_grant_ended` antes de substituí-las preservando seus OIDs. A migração
adquire em READ COMMITTED os locks de manutenção ACCESS EXCLUSIVE NOWAIT para a
auditoria, suas evidências e as testemunhas novas. Na reversão, recusa antes da
primeira alteração de definição se houver recibo, hold ou chave aposentada, porque
a evidência comum omite a categoria. A operação reaproveita a transação e a CLI
existentes. O escopo da migração é DDL de funções, com execução local já autorizada
e nenhuma nova entidade, port, autoridade ou agendamento. Reservas, conservação
fiscal, cópias de fornecedores e backups seguem seus ciclos próprios.
[Precedente de manutenção](../../../migrations/versions/0048_channel_audit_retention.py)


R84a — conferência do esquema real: a assinatura pública de support_audit_is_target é
(audit_events), preservada desde os incrementos anteriores. TEXT,TEXT pertence somente ao
helper novo conversation_audit_is_target. Corrigido o contrato fora da análise; nenhuma
obrigação, família, autorização ou interface ativa mudou. Evitar criar um overload público
que não é chamado pelo executor. O backup0050 preserva a assinatura composta e seuOID.


## R85 — cadastro após original recebido purgado (US38), 26/11/2026

Decisão: ampliarUS36 somente para originais recebidos US33 com purged_at confirmado,
File/Attachment/Message ausentes, FileIdentityKey e download técnico coerentes. Datas de
purga não são atividade de negócio nem nova carência. Conserva reservas/Dispatch/holds/
incertezas. Razão: fluxo vertical existente deixa recibos, não conteúdo, como impedimento.
Alternativas rejeitadas: apagar recibos/ledger (perde dedupe), guardarRootUUID5 (identifica
sujeito), UUIDfictício no mapper, eliminar qualquermídia pelo cadastro ou aguardar180dias
extras desdepurga. Nenhum novo provedor/prazo jurídico necessário.

Modelo: conversation_id nullable nos13campos existentes do recibo sóapósconfirmação,
FKviva tripla conservada +FKestável tenant/epoch. Âncora derivada doEpoch erased_subject_id;
semduplicar coluna/mapeamento ou criar tabela. Prova terminal independente deEpochComplete
evita recursão. Reâncora audit antesEpochopaco, depoiskeys/holds e reciboNULL, completeUS36
na mesmaTx, validação diferida exige destino completo. Provas temporais consideramassessment
e não conferem validade a datas futuras.

Port: get passa a union entre intenção viva e projeção terminal opaca imutável de quatro
campos (id,tenant_id,epoch_id,purged_at). Nunca reconstruir domínio vivo de linhaNULL.
Complete/ciclo retornam already_purged antesefeitos, operaçõesmutantes do adapter rejeitam
intenção stale se linhaatual opaca. for_epoch/receipts/sources/candidates mantêm ramo vivo;
counts inclui todosos recibos. Trabalho físico admitido antes segue garantia idempotente
US33 sobremesmachave selada; US38 não inicia limpeza nem relaxa seal.

PesquisaAlto read-only identificou alteraçõesSQL públicas eXOR/FKs; segunda análiseExtraalto
confere protocolo de guardEpoch durante transição para congelamento antescódigo. Fontes:
0047_attachment_original_retention.py:164,648,891;0050_contact_erasure.py:267,449,600,701,809,
862,925; knowledge/{domain/ports,infrastructure/persistence,application/use_cases}/
attachment_original_retention.py; composition/attachment_original_retention.py.

R85a: inspeçãoExtraalto mostrou que FKviva pode tornar-se DEFERRABLE INITIALLYDEFERRED
(ONUPDATE NOACTION, mantendoONDELETERESTRICT). Isso permiteEpochantesIntentNULL semalterar
protectEpoch0050 ou confiar em comparaçãoSQLNULL. Protocoloaudit→Epoch→keys/holds→IntentNULL
→raízes/complete. Acrescentar audit_is_associated peloIDtécnico doIntent impedeauditoria
comJSONmalformado escapar deunknown. Dezpúblicos congelados nocontrato. base.protected
reconheceoutboxdownloadjáterminal atravésUS33, semremap do payloadtécnico.


## R86 — auditoria de purga confirmada de original (US39),26/11/2026

Decisão: reconhecer attachment_original_retirement/purged como43ºpar; prazo12mesesUTC
vigente desdeoccurred_at==intent.purged_at, comhelpers0052 terminal/epoch. Fontesnegócio
permanecem. ProvaJSONoriginal3strings semduplicatasdecodificadas; actorNULLs, tenant/
entidade UUIDcanônico, intenção/epoch/MessageKey/Inbox/FileKey/download eausências exatas.
Live: Rootviva doprópriotenant. Opaco:Epoch.erased_subject_id→ContactErasurecompleta,
3oldIDsNULL, purged≤erasure.recorded≤erased finitos; subjectdetailéâncora. Outraauditoria
damesmaorigem/id/tenant tornaunknown. SemAuditKeylivecondition/recursão emcanonical.

Razão: produtor CompleteAttachmentOriginal gravaauditnamesmaTx depurged_at, retorna
already_purged semreemissão; prova0052 existeparacadaorigem. Alternativasrejeitadas:
usarremaphelper0052 (exigeAuditKeyviva; falhadepoisaposentadoria), exigirRootviva sempre
(negaopaco), tratarreceiptconteudocompleto semprova, recalcular12meses desdeerasure.

R86a cronologia: protect_support_audit_receipt0038 valida canonical tantoemrecorded_at
antigo quantoemremoved_at. Hold criado vivo podegerarreceipt, serliberado epermitirUS38.
Canonicalopaco nãoexigeerased_at≤assessmenthistórico, mas exige encadeamento realcompleto
purged≤erasure.recorded≤erased eevento≤assessment pelohelperterminal. Readiness/parent_ended
exigeerased_at≤assessment para remoção atual. Nãoalterarguardgenérico nem inventarnovoreceipt.

ContagemUS38: completed_sources sóéavaliado naconclusãopending/triggerAFTERINSERTreceipt;
noopreceiptretornaantes. RemoverAuditposterior nãoobriga alterar audit_counthistórico nem
joinambíguodereceipts mínimos porinstante. Fontes futuras/refsincertas/AuditHold protegem.
SQLmaintenance:preservar3públicosOIDs/backups0052; helpersorigempróprios semalterar10públicos
0052,RC/NOWAIT eDOWNconservador antesDDL. Pesquisaread-onlyAlto/código0038/0052 confirmou.


## R87 — documento carregado retirado e seu original (US40),26/11/2026

Decisão: ampliarUS17 para1Documentupload inteiroarchived/deleted,exatamente1VersionREADY
v1 e1FilePurpose.KNOWLEDGE exclusivo. ReutilizarR62 paraextração/indexação/eventos/manifesto/
wholecleanupterminal;hold/captura/lease/refincerta preserva.30dias damarcaWholeCleanupJob
durável, nãodoFilecadastro oulimpezatécnica. Alternativasrejeitadas:TTLFilegenérico,
reutilizarEpoch/anexo fictício, guardarfilename/checksum/mapaextra, presumirvetorlimpo.

Persistir knowledge_original_retirements4campos(document_idPK,tenant_id,file_idUQ,purged_at
nullable). StoragekeyjáFileKeyimutável;removedAtjáKReceipt9campos. Projeção6campos/KSource4
puros; FileKey recebeknowledge_retirement_id eXOR≤1 comretirement_id deUS33, semenum PG.
FKs scoped bidirecionais diferidas garantemvínculo. VersionKey6campos existenteprova1v1.
Doc.title/Versions/chunks/manifests/jobs jáapagadosemUS17;paraUploadeliminartambémoriginal
eFile.original_name/checksum. Textoextraprovempipe,semnovatabelatexto integral.

R87a: uploadFile.created_at podeposterior aVersion.created_at peloClockreal; provar
Version.created≤File.created≤retired, Version.content_hash==File.checksum sóSQL, semcopiar
hash. Receiptpendingdeholdpodeseranteriordaretirada; não usarrecorded_at dereceiptcomo
assessmentdainserçãodeorigem. Helperstructural aceitaassessmentNULL; completionusaNEWremoved
finito e30dias. ParaSQLvalidarWholeCleanupJobantesdeapagarfonte, marcaruploadReceiptremoved
ENQUANTOD/V/Jvivem,comorigine/keyprontos; depoisDELETEconteúdo eFiledeleted. Deferredexige
ausências+Filedeactivatedfinal,logo nenhumcommitparcial. Ramomanualmantémordemantiga.

R87b: Tenant→Document→Receipt/holds→Version→File→FileKey. NOWAITemsavepointantesfence,
novoport lock_sources(t,doc)->bool evitaadvancequando busy; não esperarKey sobTenant.
PhysicalIOforaTx usaRetiredOriginalStorage.purge_retired/selagem/staging existente.
FinalizadorTenant→Receipt→Intent→File→FileKey, evitandoinversãocomHold/retentor. DeleteFile+
markpurgedaudit nomesmaTxcontadadepoisCOMMIT; retryidempotente/cancelamentoefetivoUS33.

R87c: Files.get_content járelêcontexto/estado/descritorapósIO;getrepo usa populate_existing.
GETmetadata adotaRCantesJWT comdependencyexistente. Exportcapture excluiambosmarkers;
admissãoRC/Tenant/Filejárevalidatempo/descritor, leases existentes bloqueiamretirada.
Não redesenharclaims ouduplicarpostIO. FonteKBcapturascontinua portagents público+safety/
fence; novasadmissõescomsnapshotRRnãoatravessamfence.

Operação: manterknowledge_retentioncomoetapalógica, ampliartextopararetiradoelegível.
NovaCLIknowledge_original_retention explícita (statusreadonly/once/lote1..100/cursor)
executaetapafísicaemprocesso próprio, padrãodeanexosUS33. Semautorun/fornecedor/deploy.
Estadofísicoderivadopending/purged; nãoalterarsemântica removedlógica. Nuncaalegarpurga
quandoIO/SQLfinalfalhar. Backup/ZIP/pago/fiscal/018G1nãoresolvidos.

R87d: SourceproofSQLtraz6campos(file/storage/version/retired/revision/job)semchecksum;
SnapshotguardaSourceBinding4 econfereoutroscontraKState/versions/provaR62. Originalmodel
ficaemretention_models.pyjuntoaKReceipt;attachment_original_retention_models.pyregistra
essemodulocomaliascoldparaFKnova semimportarHTTP/cases,evitandoFileKeyincompletoemCLIUS33.
TestarFKsdemetadatacoldisoladossemapp. FileRepositorynãotemis_retired;seuget jápopulate,
save traduzck_retired. Explicitar5OIDs eguardspreservandoramoanexo.
Portlógicoaddlock_sources(t,doc)->bool antesfence; removeaddoriginalkeywordOpcional
(aggregatecriadoporAppfactory), nãoembrulharSnapshotcomestadoinferido nemcriarIDnoadapter.
CompletefísicoTenantfirst mesmoapósFS; nenhumtriggerdeveadquirirTenantdepoisbaixos.


## R88 — revisões prontas de metadados sobre um original (US41),26/11/2026

Decision: ampliar somente o conjunto consecutivoV1..N (2..100 no orçamento técnico já
existente), READY, mesmoFile/content_hash, source_textNULL, parser/chunker conhecidos,
original exclusivo do documento. Produtor real Documents.new_version_metadata/rota
versions/metadata cria novo SOURCE job usando o File anterior. V1.created≤File.created;
File.created≤V2..N.created; criação das versões não decresce, cada updated≤wholeRetired.
Rationale: cobre edição real sem vários expurgos, nova origem/estado/port ou carência.
Alternatives: arquivos distintos exigiriam outra cardinalidade de origem; compartilhamento
externo continua protegido; famíliasAudit isoladas não entregariam esse fluxo funcional.

R88a: R62 genérico valida os P/J existentes, não exige que todo status superseded tenha
sucessor. ParaN>1 fonteSQL precisa provar porversão: draft semP succeeded; superseded com
Ppróprio concluído em published_at, Psucessor escopado cujo expected_current_version_id
é a versão antiga/revisão maior/finished_at==old.updated_at, cleanup direcionado succeeded/
generation1/targetold/revisão sucessora/created_at==successor.finished_at; archived publicada
comPpróprio e updated_at==wholeJob.created_at. Se há publicação, exatamente uma archived;
se não há, todasdraft. Publicação permite qualquer draftREADY: não inferir sucessor por
ordinal de versão. R62 continua exigindo todoevent/claim/manifest/cursor terminal e datas.

R88b: preservar três OIDs e assinaturas; backups knowledge_0054_knowledge_original_retirement_source,
knowledge_0054_knowledge_original_retirement_is_complete e
knowledge_0054_protect_knowledge_retention_receipt (todos≤63bytes). SingleSource/Complete
podem delegar literalmente às cópias0054, mantendo comportamento exato sem recursão.
Fonte multi retorna somenteV1 comoâncora nosseis campos jáusados; conjunto inteiro provado
internamente, semlista deFile/chunks/texto ouconteúdo noSource4/Original6.

R88c: Receiptmark upload antesDELETE exige bijeçãoDocVersions↔VersionKeys porid/tenant/doc/
ordinal/client_request_key/created_at, nenhum extra oufaltante. DomainReceipt/Snapshot
aceitamUPL1..N somenteconsecutivas1..N, manualinalterado. Deferredcompletion multi verifica
todasKeydates e ausências deDoc/Versions/jobs/chunks/manifests portodos IDs, maismesmaFile
stageproof0054. Chaves eOrigemimutáveis impedem redução posterior doconjunto. Sem DDLtabela.

R88d: downgrade0055 somente recusa removedupload com≥2keys apósRC/fullNOWAIT antesDDL;
singular pode voltar0054. Isolar teste de recusa da0054 na própria revisãoantes observar
noDDL, restaurandohead nofinally ecomparandocorpos/OIDs, semafrouxarproof. Preservar0054
fixnominalFKdrain e43Audits/Key5/5guards; nova0055 nãoreescreveversões anteriores.

Sem decisão essencial aberta. Principalintegra/verifica/Git;auxiliarExtraaltoSQLapósfreeze;
nenhumagenteextraemdocs/checkstriviais. Prova nuclear realN2 publicado/substituído eN3
publicaçõesforaordemordinal; mesmasproteções/cancel/retry/receipts/FSexato. Testes focais
críticos antespush, complementaruma vezfecho. ConstitutionsI–VI pré/pósPASS.


R88e refinamento de completude antespush: no ramo plural o whole cleanup revision deve
ser1+count(P) e os P.revision distintos cobrem todo1..wholeRevision-1. RequestPublication
insereP eavançaDoc namesmaTx; metadata/ingest/reindex/retry nãoavançamDoc, retirointeiro
soma1. Históriasparciais/incertas não ganham elegibilidade porPown/sucessorisolados.
Nãovincularrevisões aordinaisVersion. Semnova política; SourceN1delegadoexato. Três
produtorespositivos e doisroundtrips/rejectsPG reexecutados apósrefinamento,5PASS22.28s.


## R89 — vários originais do documento (US42),26/11/2026

Decision: mesma origem4, mudar identidade SQL da PKdoc para PKfile (jáUQglobal), sem novo
campo ou mapa/hash. Source4 e Original6 viram tuplas na retirada; Candidate3/File exato na
física. Rationale: new_version_upload já criaFile novo emetadata só reutilizaúltimoFile,
então gruposcontíguos comprovados cobrem fluxo real nos30dias, semnova política.
Alternatives: tabelafilha duplicaria origem/mapa; UUID extra econtador duplicariam fatos;
limpar sóprimeiroFile perderia conjuntocompleto; bloquear todos precisaria nenhuma decisão
indispensável, mas deixaria fluxo funcional autorizado sem implementação.

R89a: trêsOIDs006campos/bool/trigger ebackups knowledge_0055_*; demaisguards mantêmcorpos.
Source porFile sóse TODOS grupos comprovados, primeiraVporordinal/clocks/hashpredicado,
markers ativos ou própriaorigempending individualmente. InsertIntent2 deve funcionar
quandoIntent1 jámarcouFileKey. Receiptmark prova todosIntents/Keys comD/V/Jvivos; depois
SQLtodo→todosFilesdeleted. Completeuniversal aceita irmãs pending/purged; FileDELETE valida
antesgap, IntentUPDATE valida próprialinhaausente e deferred fechaestado. Semrecursão.

R89b: cursorDoc/File último tentado mantém varredura que jáexiste: falhas/busy continuam
pendentes e novasweeps recuperam, EOFNone/None não certifica purga. SóDocpulaDocinteiro,
FileexigeDoc, parcontinua dentro; limite1 prova nenhuma irmã não tentada perdida. Cursor
prefixorecuando emfalha poderia starvar últimos originais seprimeirapágina inteira falha;
rejeitado. Semstore de cursor ou agendamento novo. Física identifica File exato sempre.

R89c: trocaPKdoc→file/UQfile redundante removida/2índices, FKs triplescope intactas;
DOWNpreflight recusa qualquerDoc com>1origem mesmo todaspurged; singleUS40/41 compatível.
ProvascoldFK detectaram falta de User/Channel parents na composição deconhecimento atual
apesardehelp/statusCLI passar. Registrar explicitamente no compositor e provar FKgraph,
semHTTP/frameworkgenérico. Banco dev/test0055 eChromaheartbeat200 apósstartup.

Freeze detalhado contracts/knowledge-multi-original-retention.md. Concurrency/exclusão
justificam terceira frente física emarquivos independentes; rootúnico DB/testes/Git.
Seisprincípiospré/pósPASS, nenhum esclarecimento essencial oucódigo0056 nestaetapa.


## R90 — encaminhamento manual terminal e notificação interna lida

Decisão: usar a política180dias daConversation/cópias (BASE147), Source3/Receipt5 e
ledger4 específico, dois fluxos simples com destinatário explícito e leitura atéclose.
Razão: produtor control.handoff grava H/Event/Audit/N juntos; close resolve; reason livre
está duplicado no evento. Fonte e escopo comprovados retiram uma cópia real hojeprotegida.
Não há TTL autônomo de notificações, nem dependência de LLM real; piloto sem versão ativa
cancela em produção do próprio executor antes de criarTurn. Capture/reserva/AgentTurn com
FK aoH/outbox incerto e qualquer história desconhecida preservamtodo o conjunto.

Decisão: Receipt5 mais ledger4 com PK(kind,id), UPSERT/RETURNING e retiredirreversível.
Razão: Receipt criado só no descarte não é visível em snapshotRR mais antigo. Ledger vivo
antes da retirada produz conflito real contra restauração com UUID/clock forjados. Rejeitar
alternativas: sóNOTEXISTSReceipt (RR inseguro); imporRC emtodo escritor, inclusive reserva
(quebra contrato); IDs/épocasfabricados; reusar ledgercontact0050 (altera semântica/guards
fora do recorte); telefone/hash/mapeamento privado (não necessário). Backfill sóIDsatuais;
colisão deUUID entre tipos preservada. Domínio sóReceipt5 e Source3, registry técnico noSQL.

Decisão: preservar três OIDs, trocar somente cláusulasH/N/Event e envolver Complete legado
com quantificação positiva de TODO evento até a revisão. Reasonredaction exige receipt
preprovado, N/H ausentes e pendingEpoch; deferred exige conjunto completo. Razão: omitir
Receipt não pode tornar conclusão vacuamente verdadeira, e uma nova revisão futura não
pode invalidar epoch antigo. Helpers live/terminal não chamamready/protected/complete.
Auditoria manual exactrawJSON obrigatória na origem; não reconsultá-la para prova terminal.
Audit ausente/purgada antes do primeiro descarte continua história incerta protegida.
Preservar0050/0052/contactEventguard e43Audits. Não declarar retirada cadastral/anonimização.

Decisão: port próprio sources/save semelhanteUS35, factorycase apósEpochpending e fontes
apagadas dentro do mesmo remove; RC antesJWT apenas nas duas rotas de notificação.
Razão: reutilizar o executor/ciclo/DTOs/autoridade e controlar atomicidade sem novo scheduler.
Plano/contrato resolvem relógios, branches, scopes, callbacks/leases/holds e manutenção;
nenhuma decisão essencial ou NEEDSCLARIFICATION no escopo. Doisagentes, rootserializa
checks/testes/migrations/DB/Git; críticas antespush e gatecomplementar nofecho.


## R91 — cadastro após encaminhamento manual terminal

Decisão: adicionar somente referência privada de Event para EpochR5 e tornarRootnullable,
comXOR/FKscope/UQ; preservarR5/Key4/Erasure14 e seiscontadores. Razão: doisoutrêswitnesses
imutáveis sobreviverão às raízes viaâncora jáexistente emEpoch.erased_subject_id, semnovo
Root→âncoramap/telefone/hash. Alternativas: apagarEvent invalidaR5; conservarRoot retém
cadastro; copiarwitness emoutratabela duplica fatos/IDs eFKs; inventarRoot violaDomain.

Decisão: seisOIDs/backupscontact_handoff_0057_ e helperspure witness/move, snapshot altera
somenteallowlist handoff eAuditField trata exclusivamenteforma manual conhecida. Razão:
completudeEpoch/Parent ecounts existentes jácomprovamrootausente/epochs/audits; não precisa
7ºOID nemnovo contador. Terminal delega0057live, opaque usa2/3witnesses/keysretired/global
H/Nabsence, parentpending sóintratx ecomplete depois. Não reconsultarRoot/audit/papelatuais
na evidênciaopaca. Auditpresente obrigatório na prova viva; ausência antescadastro permanece
unknown. Depois da prova cadastral, audit legitimamente retirada não invalida testemunhos.

Decisão: usar ordem0050/52 exata até reancorarEpoch/keys/holds/originais, depoiswitnesses
antesDELETEdemaisEvents/3raízes/Parentcomplete. Guard0050+0057compartilham gateRC exato;
semSnapshot apósfases parciais/semrecursão. FatosentreTUPLAS sãoimutáveis, locksSource já
cobremmutados; R5/Key4 aposentados não precisamnovos locks. MúltiplosEpochs completos
válidos preservados; marker aponta sóEpochR5. Semnovaespera desdepurga/semnova política.

Decisão: DomainEvent/DTO/port/cases/CLI vivos inalterados, mapperrejeitaopaque eexports
filtramRootNN. Não exporlinkprivado ou produzir modelo de conversa fictício. Dev/test
read-onlyconfirmados0057 apósresumedAmbiente; nenhumDDL0058. Seisprincípios pré/pósPASS,
semexceção/decisãoessencial. PesquisaSQLauxiliar e rootreaders/factories/fixtures somente
read-only; doisagentes, rootserializatestes/migrations/DB/Git. Pronto paratarefas/análise.


## R92 — auditoria manual e conclusão opaca após cadastro

Decisão: acrescentar somente conversation/handoff e ramos opacos de assumed/closed,
com três OIDs conversation_audit_* preservados e um helper puro. Razão: wrappers
support_audit_* da cadeia0051/0053 jádelegam; adapter/case/CLI consultam funçõesSQL,
sem allowlistPython paralela. Não precisa modelo/port/consumidor novo. Demais43origens
e ramos vivos delegam aos backups exatos conversation_audit_0058_*.

Decisão: manual vivo canônico recebehold imediatamente, parent_endedfalse atéCER
completo; opaco usaR91witnesses e ownAudit/Event/rawJSON/autorUserMembership históricos.
Razão: retirar auditmanual antescadastro impedeUS44; dependerH/Nlidos/closed/R5 para
hold impede proteção do fato recémproduzido. Alternativas rejeitadas: Source0057
terminal para canonical vivo; auditorias restantes como prova do conjunto; papel
atual como prova histórica. Todas introduzem dependência incorreta/negação legítima.

Decisão: canonical aceita assessment antigo com ownoccurred<=assessment e estrutura
CER atual completa; parent_endedexige erased_at<=assessment atual. Razão: Receipt/
hold criadoantesUS43 devecontinuarválido apósRootopaco; exigirCERtimestamp<=assessment
histórico quebrareconstituição. Não exigirAuditKeyviva poisretentor aaposenta antes
deDELETE. ManterReceipt5/Key2/Hold10 e witnesses/ledgerssemcampos novos.

Decisão: revision0059_handoff_audit_retention/down0058 e fullmaintenanceNOWAIT0058/RC;
DOWN recusa qualquerReceipt/Hold/retiredAuditKey antesDDL. Razão: evidência mínima
nãoguarda categoria eapagados43/44º sãoindistinguíveis. Rejeitar campoextra/Rootmap ou
remoçãohistórica sóparaDOWN; guarda conservadora jáadotada0051 preserva fatos. SQL
único arquivo porauxiliar, principaltestes/integração; nenhumaDDL/teste/Gitauxiliar.

Fonte: políticaBASE147/233, produtorescontrol.handoff/assume/close reais,0051canonical/
parent e0058witnesses, modelsReceipt/Key/Hold e adaptercandidates/snapshot atuais.
SemNEEDSCLARIFICATION noescopo. D04/fiscal/reservas/backup/FE/018G1 mantidos.


## R93 — leitura dirigida após o fechamento sem novo prazo

Decisão: estender apenas upperboundN.read declose paraassessment noSource0057,
preservando umOID ebackuphandoff_content_0059_live_source. Razão: operação real
mark_notification_read jápermiteRootclosed e não geraMessage/Event nemRootupdated;
last_activity de negócio não usaN.read/updated. Mesmo180diasBASE147. Rejeitar TTL
autônomo/novaatividadeartificial, cópiareadAt emR5, novoSource/Domain/port oucleanup
separadodenotificações. Todasoutrascondições/proteções permanecemliterais.

Decisão: SourcependingusaEpoch.recorded_at jáexistente, Tenant/lowerNlock e recheck
antesR5/keys; terminalR5eUS44/45 não consultamN.readclock. Razão: race/futureclock não
podealterarcorte nemvalidade depassado, semnovasfontes oucounter. RevalidaçãoJWTapós
wait foi corrigida emT431/5fa9189, baseline do próximo fluxo; não duplicar mudança.

Decisão: manutenção0060down0059/functiononly/fullNOWAIT eDOWNconservador anyR5/retired
HNkey antesDDL. Razão: apósfonteretirada não distinguir timingearly/late; não inventar
clock/mapeamento nemrelaxarprecondiçãoantiga emdowngrade. Alternativa depermitirDOWN
comR5 porque terminalantigomesmovalida estrutura rejeitada: não preserva a informação
semântica depreprova antiguaread<=close. Fonteviva semhistória podevoltarintacta.

Fonte: DATA_POLICY/US32/43/44/45,0057literalSource equeries.py (apósT431). Pesquisas
auxiliar/rootreadonly concluídas; nenhumNEEDSCLARIFICATION essencial. D04/fiscal/
reservasespecíficas/backup/FE/018G1 seguem fora. Doisagentes/arquivosdistintos, root
únicoDB/checks/Git; nenhum0060nestaetapa.


## R94 — encaminhamento resolvido na devolução antes do encerramento

Decisão: fluxo exato started1/handoff2/assumed3/released4/closed5, cincoOIDs públicos e
umhelperpuro de quatroEvents; released sónoCHECKopaco, semcampos ouDomainnovo.
Razão: control.release exigeHUMAN, resolveH comactor/clockpróprios, RootAIsemassignee;
closeposteriornãoresolveHnovamente. Rejeitarhandoff→release semassume eexigirH.resolved
noClose: amboscontrariamprodutor. Autorespodemdiferir; não exigirpapelatual deautorhistórico.

Decisão: delegarfluxos3/4/oldbodyexato e estenderSource/terminal/witness5porhelpersem
lookups; reâncora/snapshot/remove/CER/epoch jáchamampúblicos egeramcontagenscertas.
Razão: nãohá necessidade deR5novo/cópiareadAt/mapaRoot/novoport/case/clock. Event_count
original5, testemunhos4; Startedremovido. GuardR4/C5congelado porH2/A3independenteR5
visível, evitaediçãoRRdepoiscleanup. Helpersóinputs/clocks, contextoscoponochamador.

Decisão: nãoexigirAuditReleased comoFontepositiva: US37jápermite removê-la comRootvivo
após12meses. ManualAudit permaneceatéCERparaUS44. US45opaqueAudithelper incluiReleased
semnovo45ºpar; rawJSON1string/ownEvent/UserMember/exactclock/oldassessment/holds intactos.
Rejeitar dependência positivanas auditoriasirmãs oucurrentrole.

Decisão: migration0061down0060, cinco backups handoff_release_0060_*, RC/fullNOWAIT e
DOWNprecisoR5EpochNOTIN3/4(ouausente)/opaqueReleased antesDDL, preservandolegacy3/4.
Não usaranyEpoch5semR5comoimpedimento. Nocoluna/DML/backfill/novosmaps. Nomebackup
máximo validado<=63bytes. Pesquisaauxiliar/rootreadonly, semnovaescolhaessencial.
Fontes: DATA_POLICY/BASE147/237/control.release/assume/close/0057–60/checks atuais;
contratoR94congela fronteiras. Doisagentes/principalserializa; decisõesexternasmantidas.


## R95 — responsável pela assunção distinto do destinatário

Decisão: dois históricos jáprodutíveisA3/C4 ouA3/R4/C5, outroassumerNN/FK, mantendo
H.target=H.assigned=N.recipient e leituraautorizadaoriginal. Fontescontrol.handoff/assume
mostramWAITINGassigneeNULL; assume mudaRoot.assignee eH.statussomente. Nenhuma autorização
nova. Rejeitar trocarN.recipient/forjarread ouexigirpapelatual parafatoshistóricos.

Decisão: quatroOIDs/backups handoff_assumer_0061_*, nenhumhelper oucampo novo. Sourcev4
folha0060comduasigualdadesajustadas/delegarothersbackup0061, v5chamahelperpúblico que
permiteAssumed.actorNN. Terminallive4folha0057modificasóAssumedNN/delegaothers0061;
Opaque4folha0058modificasóAssumedNN/scope4/unionothers0061. Semciclo/SnapshotReadyComplete;
helpers/públicosdinâmicos jácobremcadastro/audit eguardsfreezeassumedindependeigualdadetarget.

Decisão: manutençãofunctions-only RC/fullNOWAIT0061; DOWNdetectaR5ownEpoch/H2/A3 scoping
liveoumarker eexigeantigaigualdadeNN, v3semAssume. Desconhecido/incompleto/ambíguo/keyorphan
recusaantesDDL. RejeitaranyR5guard porquedistinguihistórianova vslegadav3/4/5 semnovoPII.
Backupnames<=63bytes, SourceguardsR93/R94/RawAudit/12meses/minimospreservados.
PesquisaSQL/rootreadonly concluída; semesclarecimentoessencial oupolíticanova. Próximas
tarefas/análiseantes0062. Monólitoatual/BASE147/239/roadmap017, decisõesexternasmantidas.


## R96 — fato manual sem alvo e notificação única comprovada

Decisão: três históricos3/4/5 conhecidos, H2.target/H.assignedNULL, únicaNrealdesdeH.created
comrecipientFKpróprio/dedup/readR93. Source/R5provauniversoreal, nãolistademembrosatual;
guards0057impedem esconderNantesR5. Inboundrenotificaapósequipealterada eextraNpreserva
conteúdo/CER. AssumerNNpodediferirrecipient, autoridadeatualinalterada. Mesmosprazos/mínimos.

Decisão: seisOIDs/backups handoff_bcast_0062_*, nenhumhelper/campo novo. Source3flows e
terminal/witnessderivamfolhas0057/58/60 comorigemtargetNULL eclocks0061/62; dirigidos
backup0062 exato. HelperexistingremoveapenasHtargetNN comscope/origemnochamador; typedrow
witnesshelper5. AuditCER/raw1manual comtargetNULL/raw2dirigido/decodeduniqueness, same
membershipUser/time/ownR5/mapeamentoentity_id. Auditwrapper44paresinalterado/12mesesownfact.

Decisão: auditvivo comprova próprioregistroH2/Root/actor/raw1, semH/Nmutable/read/closed/R5,
comoR92jáfazdirigido. ParentEndedfalseatéCER. RejeitarcanonicaldependenteNsingleton:
0038protect_support_audit_receipt exigecanonicalnorecordedoriginalenoremove; inbound
posteriorNextra invalidariaoldholdlegítimo. SingleN sóSource/CER/opaco. Holdprotetivodefato
nãoampliadescarte; auditmanualRootvivo segueprotegidaaos12meses. Papelatualnãoéprovahistórica.

Decisão: manutençãofunctions-onlyRC/fullNOWAIT0062; DOWNR5/H2targetNULLownEpoch +ReceiptAudit
ligadoAuditvivo/H2broadcast (semcanonicalrecalc/CASTinseguro), keyorphan/unknownrecusaantesDDL.
R5cobreauditpurgada/remapeada/opaque; ReceiptAuditFKcobreholdsativosliberados comRootopen
antesR5 eapósNextra. RejeitaranyAuditReceiptguard porqueold44famíliastêmmínimosiguais;
detectarorigempreservada épossívelsemnovoPII. Dirigidosv3/4/5otherassumercontinuamlegados.
Fontescontrol.notify_handoff_members/handoff, receive_message321,0038guardreceipts,0057–62,
políticaBASE147/241/roadmap017. PesquisaSQL/rootreadonlyconcluída, semNEEDSCLARIFICATION.


## R97 — unread interno terminal sob o prazo existente

Decisão: únicaNoriginalUNREAD(readAtNULL/updatedCreated) nos3históricosmanuaisconhecidos,
dirigidaoubroadcast, após180diasbusiness. FonteBASE147/DATA_POLICY4 eNotification.create
UNREAD, close/releaseresolveH semNread. Unreadin_appnãoéentregaexternaemtrânsito. Exceção
àsnegativasUS43–49 explicitadanaSpecBASE243, semTTLouautoridadenovos/markreadfictício.

Decisão:umOIDSourceSTABLE/TABLE3/backup handoff_content_0063_live_source. READdelegabackup
exato primeiro/IF FOUND RETURN; UNREADderivaSourcecomum0063 comstatusreal/Nullread/created
finito<=assessment/updatedcreated, target/assignednullsafe eNrecipientmatchingquandoNN,
raw1/2conformeH2. Demaisclocks/proteções/R5pendingliterais. Terminal/CER/Audit jáindependem
Nread; novosdados/helpers/RuntimeCase/Model/Port/CLI/Counterseriamfundaçãoartificial.

Decisão: adaptar3regressõesdeheadusandoSourcepureparanãopurgarNantesdePOSTlegítimodepois180,
conservarJWTrecipient/404/replay/clock/rows; unreadnegativopassaadatasincertas, old0063
histórico continua migtest. Rejeitar preservartestespressupondoleituracomobarreiraenquanto
novoprodutoautorizaUnreadretire: isso exerceriaretiradaantesdeassumirlivreacessodoreader.

Decisão:maintenanceRCfullNOWAIT0063/functions-only/DOWNanyR5ouretiredHNkeyantesDDL.
R5mínimo nãoinformaleitura, semflagsreadClockinventadosparaidentificarREADantigo. Rejeitar
permitirDOWNa0063sóporqueTerminalestruturalvalidaR5: a semânticaantigarequerreadindistinguível.
Mesmo guard0060 protegehistória. PesquisaSQL/rootreadonly concluída/semdecisãoessencialnova.


## R98 — grupo original de notificações manuais

Leitura do produtor broadcast,0057guards,0063/64Source,0058CER,0059Audit e3adapters
confirma o conjunto real e risco de reduziruniverso apósprimeiroR5. Escolhida cobertura
relacionalexata anteskeys tantoAFTERINSERT quanto guardIdentitySQLdireto; helper não
consultaSource/keyState, evitando ciclos/transientmixedmarkers. PKnotification preserva
5fields e permite1R5porN, índicesnãoúnicos substituemoldUQs. Pureterminalgroup garante
allkeys/absence, dedupfatoID antesambiguitycount/UPDATE. Outboxqualquerirmão precisaanti
EXISTS global.100ébudget operacional,>100protectwhole. Alternativas rejeitadas: marcar
read/TTLnovo, concatenarIDs/payloadnovo, retireprimeiroNparaencolheruniverso, dupEvent/
novocampoGroupId/Rootmap e removerhistória paraDOWN. ContratoR98 detalhaoitoOIDs.


## R99 — origem recebida de aviso posterior

ReceiveMessage.now/effectiveNow/refresh/notify/settle, canonical0046 eR98Sourceconfirmam
viabilidade1OID. Intervalosóinsuﬁciente: exigirM/I/Kcanônicospróprios/i.processed=N.created/
janelaatéhresolved/ao menos1original. Recebimento eprocessamento nãoiguais eentrada pode
precederH; queuedpreHtestlegítimosemforjarclock. Keyguard0046consultainboxdireta/Source
revalidadaantesremoverM/I, terminalR98semdependênciadasfonteseliminadas. DOWNpluralorigem
indistinguível recusaantesDDL/legacy singlesmantidos. NãoTTL/Readclock/newdata/helper.


## R100 — coordenação dos retentores existentes

Conteúdo eSupportAuditCLIjáloops/cursorRAM/stop/espera1s; contactCLIonlyonce-status.
run_*_cycle públicos jáRC/percandidateTx/countpósCOMMIT/EOFcursorNone/failure-candidate
continua, masfailure de busca sai comoException. Coordenar3cursorsindependentes,catch
stageExceptionmantémcursor epermiteindependentes,CancelledErrorpropaga. Semleaseporque
locks/recibosgarantemidempotência, nãoexclusividadeglobal. JsonLogFormatterexistente já
omite event_id/conversation_id/rawException, nãoinventarfiltro. CLIemtenancycomposition
rootentry3files, semSQL/novosTTL/autorun/FS/provider. História manual longa permanece
candidatadeblocoalgorítmico posterior, nãoescopoincluídonestecoordenador.


## R101 — histórico manual inteiro, primeiro corte H

FonteControllerrealconfirmaTcreated=Eventclock/NRootNN/HNULL/dedupEventTarget, H.assigned
originalnão muda; nenhumproducerfix. Reopen novoAI permitequalquerpreviousclosedmode.
UmredutorpuroTypedEventArray(cadeiacontígua) ehelperrawAuditpuro evitamSourceSnapshotcycle
semnovodadoPII. SourcebyH/Eunique/resolverfirstR-C/Hlatestporprocess-cut evitausarRootlast
paratodosH. NoriginsHoriginal-late/Tdistintas; coverageEpochinteiraantesanykey evita
encolherprimeiroH. R5cincoUUIDsPKN eLoopUC atuaisbastam, adapters3files/CKopaqueT-Reopen/
12OIDs estimadosfixadoscomfontes,45ºAuditTnecessárioparaCERfimafim. AuditliveprefixsemN/
currentRole/CERpreservaoldReceipt; afterERWitness2..final/oldrecordednãoexigeER<=oldtime.
DOWNformalegacyexata eTReceiptHoldantesR5, nãosórev>5. PriorHepochs/auto/TsemH/ambigClock/
overbudgetprotegem; contratoR101 descreveDAG/ABI/locks. Sempolicyescolhaessencial.


## R102 — coordenação de conhecimento e purga local autorizada

Decisão: reusar dois ciclos públicos por uma nova operação explicitamente iniciada,
com cursor lógico UUID e par `(document,file)` físico, contagens independentes e falha
observada no encerramento. Justificativa: a operação atual exige dois comandos e a
CLI física individual não reflete counts.failed no exit; não alterar sua compatibilidade,
mas fazer o caminho novo coerente. Logicalcounts é dataclass de5int; physicaldict.
Não há novo schema/port/recibo/leaseglobal. Publiccycle físico jáfecha SQL duranteI/O,
usa receipt/sealedstorage/fence e confirma depois. Exception de busca mantém cursor
anterior e permite outra etapa independente; CancelledError propaga. Status não instancia
LocalFileStorage. Formatter atual omite documento/file/cursor/traceback, conserva só
allowlist técnica; resultadosJSON são sócontagens. Chroma local teste58000 respondeu.
Alternativas: incluir purga física implicitamente no coordenador de conversas US53
ampliaria seu contrato; fundir cases em transação atravessaria I/O e perderia recuperação.
Composição de históricos após primeiroHcut e CER pósdispatch têm mudanças maiores de
prova/linhagem; permanecem próximos recortes, sem relaxamento isolado de predicado.


## R103 — composição de cortes manuais completos

Decisão: três OIDsSource/Terminal/Witness, umhelper membership tipado, nenhuma alteração
schema ou runtime. EpochComplete/Protected/Snapshot/SubjectField/remove/reanchor/Audit
já chamam os três dinamicamente. SubjectField só devolve campo da âncora, ownerexato
fica no Witness. Helper prefixo próprio control+throughSeq não chama Source/EpochComplete/
Terminal/Witness e aceita mixedCERdo própriosujeito; Source externa confere todos os
pastEpochsinclnotas e referênciasOutbox antigas/novas. Clock histórico sóK/I/epoch
concluído/statusPayload/hash/clocksimutáveis, nunca corpo reconstruído. NEW.removedAt
no BEFORE exige aceitar oldPending com esse único campo diferente. ModeloCaseexige
message_count>=1: nova nota é suficiente seminbound, H/N-only fica preservado. Alternativa
zeroM exigiria Domain/case/candidates/DDL próprios; não forçar nota ou ampliar silencioso.
Helperliveignora noteEpochfuturoCtrligualseqmaior; finalCER exigeallcortes/noExtraOwner.
DOWN>1H-bearingEpoch perRoot/CERrefuse beforeDDL, legacy67backupexatodireto opaqcompat.
Read-only peer confirmouviabilidade3OIDs/1helper. NenhumaexecuçãoSQL/DB/teste.


R103 implementada em3ee2d40/gate593fb28/docsBASE256/convergênciab50150d/fechoUS56.
39testes executadosPASS0skip e10arquiteturaUS55reutilizados; limites R103 preservados.

## Próximo recorte elegível — H/N-only depois de corte completo

Pesquisa read-only do auxiliar/raiz confirmou trabalho técnico sem decisão essencial:
DomainEpoch e CHECK exigemmessage_count>=1; caso retorna earlyempty/already_removed
porseq; candidatos/counts exigemM e latest_epoch ordena sóseq. ZeroM exigirá próprio
desenho por(seq,ctrl), seqrepetida sóH-bearingcomctrl↑ e R5own/Sourceintegral; manter
through>=1 e predecessor completo comprovado. Snapshot SQL jáusa maxEvent para atividade;
últimoInbox histórico permanece porK/I/epochpróprios. ModelUQs live/opaque boundary
precisamrevisão de controle, sem alterarFKporid/introduzirPII. Ready e EpochComplete
exigemprova explícita para zero, nunca vacuidade. Source/membership tratariam pares
e inventário vazio apenas nessecut, Terminal/Witness/CER/Audit dinâmicos preservados.
DOWN zeroepoch/seqduplicada recusa antesDDL. Essas são hipóteses a refinar no plano
seguinte; nenhum0069/código/DB/check/test executado para o novo recorte.


## R104 — retirada manual sem nova mensagem

Peer confirmou4OIDsReady/Complete/Source/Member,2UQ+1CK e4runtimefiles. Alternativa
forçar nota cria cópia pessoal desnecessária; sórelaxarDomain/CK permite vacuidade e
deixa candidatos invisíveis; trocarSnapshotSQLABI exigiria dropcasadedependentes.
FlagSnapshotpura/defaultfalse e seleçãoexistente refinada preservam interfaces SQL/
portsCLI. Epochguard0046recapturaReady/snapshotexato; Key/Inbox/R5guards porID e
ownEpoch não dependemzero/seqUnique. Sourcezero confereausênciaM e seqigualúltimocut,
não deixa gap para a fase final. CompleteexigeownR5terminalmesmoquetodocount0.
Memberallprefixpor(seq,ctrl)/zeroownsH/positivefirst/notesnonowner sem ciclos.
DOWNzeroouduplicatedSeqrecusaantesDDL; positivos68plurais não são proibidos, direct
backup68Member oulegados67exatos evita prova transitiva nova. Auditcontent_removed
aceita countsstring0 no shapeatual; não amplia par/escopo opaco. DetalhescontratoR104,
nenhuma escolha essencial/código/SQLexecutado. PrincipalserializaGate/DB/Git.


R104implementada89d5c2d/gated2a91af/docsBASE258/convergência3329844/fechoUS57,
57executadosPASS0skip eescopo semmensagens preservado.

## Próximo técnico — conteúdo após cancelamento terminal e minimização de turno

Peer/rootread-only identificaram menor vertical: AgentTurn cancelled/context_changed,
entrada e resultado minimizados30dias, semoutput/handoff/request eOutboxpilot próprio
cancelled. Hoje FKtriggerM e CaptureGuard0046 bloqueiamconteúdo180dias apesar da
minimização. Ganho content-only, preservaRoot/Contact/TurnReceiptScope/CERbloqueado,
replayby_trigger e auditoria semampliar par; D04 semprovedornãoédecisão necessária.
Produtor PilotTurns.finish→_cancel; assumir durante Runtime.before e fechar real,
doismarcosturnRetainer30dias e depois content180dias. PilotFlow.incoming usa envelope
InboxRepository/worker, NÃO webhookassinado; HTTPreal exige `_post_webhook`+worker,
runtime modelo sintético explicitado, semalegar fornecedor real.

Desenho futuro a refinar: FKtrigger passa àKescopada+UQtécnica, guard INSERT exigeM
eKativo/lock contraRR; conservar FKoutput/H/request/event. Proofhelperestrutural só
coorteterminal semefeitos/hold/clocksfinitos/30dias e K/Iown pre/pending/postremoval.
Captureguard semassessment não usaNOW; Protected(t,c,assessment) deve acrescentar
marcadoresfuturos, usadoReady/BEFORE-deferredcompletecomremovedAt. Não impor teto
RootClose+180 para marca30dias: minimização tardia200d→conteúdo201d é legítima.
LockSourcesTurnFORUPDATE NOWAIT sob advisory/Tenant/Root, receiptDELETE/TRUNCATE depois
Kretiredprotege replay. Conteúdo180dias/KInboxapenas, sem reancorarScope/CER;
schemas/mappers/coldFKimports devemser verificados no plano próprio. Pesquisa não
alterouarquivo/DB/teste/código0070. NenhumaABI futura congelada ou política nova.


## R105 — conteúdo após turno cancelado e minimizado

Decisão: manter3OIDsCapture/Protected/LockSources, helpercoorte efntrigger, UQK/FKtrigger,
model2+normalizaçãoRCnoPilotHandler.prepare. ScopeRow/provas30dias imutáveis0036 permitem
classificarcontext_changed sem rederivarcausa porAssumeEvent/Role/policyatuais; Assume
é cenário positivo, outrasmudançasmesmoreason tambémelegíveis. Sem nova dependência
S1/A2/C3/guarddeEvent, reduzdelta semabandonarorigemcanônica/outboxcancelled/zeroefeitos.

HelperprovaA(M/Iactive) eD/E(K/IsealedownEpoch), nuncaComplete/Ready/Source. B/C podem
serinconclusivas: guardsK/M/I0046validamprópriospendingids e nãoconsultamCapture nessas
fases; BEFOREUPDATE e deferredEpoch consultamdepoisdeI selado. Protectedclock explícito
rejeitamarcasfuturas(tambémOprocessedsepertinente), minimização200→201permitida semteto.

CounterexampleRR: snapshotvêM1; depoisdeM1retirada criaM2/K2novos e ContextReader stale
copiariaM1 para novoT. Só lockK2nãofecha. INSERTexigeRC apóslockKscoped(oldK1ainda40001),
rejeitanovaKRR23514. PreparaçãoHandlerusaenginedefaultimplícitoRC; explicitar conexãoRC
antesfactory/query garanteengineRRtambém. FinishRRéupdate/replaydet.existente epermaneceliteral.
Não varrerledgerhistórico/lercopiarbody paraautorizar. INSERTMlive-keyactive e DELETE/
TRUNCATE keyretiredguard preservamreceiptreplay. ColdmetadatajácarregaKpelorepository
usadonascomposições, sem novos imports hipotéticos. Cadastro continuaprotegido por
0050directAgentTurn/Scope. Nenhuma0070/código/DB/test/check; planoantesimplementação.


R105 implementada bbed6eb/gate274828b/docsBASE260/convergência258d98f/fechoUS58.
43testesexecutadosPASSzero skips; conteúdo-only/Scope-CERprotegido preservados.
Próximo técnico pesquisado: CER de coorte inteira cancelcontext_changed/2marcos30,
M ausente e K/I no próprioEpoch concluído; manter mesma linha/ID deT, remover só
vínculosRoot/Contact em transição comprovada por CERP existente ekey→Epoch. Sem
novo mapa/PII/TTL/contador/provedor. FKs/mapper/pending-proofs/replay/holds/Down precisam
próprio plano; não é ABI congelada nem implementação. Outbox já tem prova canonical
pilot e reâncoraRoot→CER em0050, não inventar novo payload ou remoção de campo.
Registrofrio deve incluir destinos auxiliares reais semimportespeculativo emDomain.


## R106 — cadastro após cancelamento sem perder recibo e replay

Decisão:6OIDs/backups70,2helpersespecíficos/2triggersHold, RootTnullable/Scope8 eFKestável
sem novo campo/mapa/contador. Outbox jácanonicalpilot e remapRoot→CER0050; reusar literal.
RejeitarapagarT, guardarhashantigo, JSONnullScopefake ou novo endpointopaq: violariam
prova/replay/minimalismo. Guardlive→opaque antesorigensseremmovidas, finalproofindepende
deRoot/CurrentRole/Agent/Channelconfig e éválida pendingRC/completed semciclo; novo
helpernãochamaSourceReadyEpochCompleteERComplete. Scope8remanescente não pode conter
UUIDantigoporoutrocampoambiguamente; dadosinvalidosprotegem.

SextoOIDSnapshotnecessário: releasesHfuturos devemserprotectednormal antespendingCER,
nãoerroapósDelete. reviewpodemaisfutura, created/released fínitos/ordenados/≤assessment.
T/OOprocessalready070Protected, Eremovedclocksown. ReleasedHolds precisamreplayFR140:
portreadonlyespecífico retornaHoldliberadoopaqproved/complete, casefallbacksóDenied/
mesmofato/mismatchConflict, semScopefake/novoefeito/audit. Busy/Conflictnãosãoreplays.
HOLDDELETEvedado/TRUNCATERC-before-scannegaqualquerhistória, equivalenteirreversibilidade
jáaprovada; semcallerlegítimoDELETE. RRcomholdinvisível não podeapagarhistóriconovo.

Coldglobalturn_retention tem48FKausentes alémCERP(documentversions/chunks/files/channels/
media/catalog/dispatch), pilotfaltfilekeys. OptarfatorarregistroEXPLÍCITOdeenvpuro em
composição,reusadoemenv/pilot/turn, não importsad-hocou scanner. Não adicionamodelo/
Settings/provedor/web/I-O; metadataatualdevepermanecermesma. Trêsprocessoscoldfull,
nãoapenasFKsfocais/CLIstatus. RootúnicoDBchecksGit, auxílioSQLapósanálise. Constituição
I–VIpré/pósPASS/semexceção, nenhuma decisão essencial deproduto/D04/política.


R106implementada c273ce2/gatec111846/docsBASE262/convergênciaf62ebb2/fechoUS59,
42distintosPASSzero skips;registryfull570/87tablesresolvido eFR140replaypreservado.

## Próximo técnico — conteúdo de reply automática entregue/lida

Peer/read-only identificou caso puroT.replied/reasonmodel_replyoupolicy_reply,
input/result30minimizados, semH/request, outputtextodelivered/read comD/O/callback
canônicos. Não basta outputID eNoneRequest pósmin: model_availability precisa
continuarfora; runtimefakeatual usa reasonmodel_handoff mesmoactionreply, não usar
isso comoorigemreal. Positivo requerChatRuntime+FakeClient oufakecomreasonexplícito
real, semalterarprodutor. FKoutputM ainda ébarreiratécnica: reancorarKscope70+guard
novaatribuiçãooutputMlive/Klock, semproibirfinishRR. R49activity étransporteneutro;
human_sourceestrito devecontinuaremramopróprio, semfakeMember. Recibo10campos pode
tertipo runtimeneutro/compatSQLnomeshuman, semcampoPII/discriminador persistidonovo.

Conteúdosde trigger/reply nopróprioEpochjuntos, D removidoantes2M; faseambosKmarcados
qualquerordem/M-Iaindavivos epostD/M/inboxretired. Historicalterminalnão depende de
novoHold/config/papel; currentHoldprotegenova retirada. Needreadermetadataoutput_status
quandoM ausente semfabricarMessage, RootCIpreservadosparaCallbackTo. OIDs/ABIs ainda
nãocongelados, semescrevercódigo0072; próxima spec→plan→tasks→analyze próprias.
Nãoidentificada decisão externa essencial. D04/fiscal/ToapósCER/backupfora.


Refinamento antes specUS60: incluir availability no mesmo bloco é seguro e evita
recorte artificial. ReadAgentAvailability.read faz autorização/locks/SELECTocupação,
retornaAgentAvailabilityObservation sem persistir reserva/pedido/operação/auditoria/
snapshot. PilotTurns.finish582–617 usa mesma replies.enqueue/uuid5(turn,'reply') e
statusreplied, sócollect chama requests.record. model_availability é classificação
imutável distinta apósminimização, portanto podeconstar da família permitida emvez
deinferirorigemapenasporrequestNULL. Não reavaliar disponibilidade atual paraprovar
respostaantiga. Pareceranteriorpropunhaexclusãoantesdessa conferência; refinamento
substitui esse recorte, semnova política. SourceToapósCER continuaessencialfora.


## R107 — três famílias com a mesma prova de transporte

Decisão: quatroOIDs/source shimhumano literal+automático,3helpers específicos, scoped
outputFK→K/guard novaassignment semproibirfinishRR. Reusarreceipt10campos/aliasesneutros;
readerClockexplicit+ownterminalproof retornaTurnOutputState, semMessagefabricada.
Rationale: barreira real eraFKM/associaçãoCapture/ausênciaoutputreader; não provider ou
prazo. model_availability não grava efeito e podeagrupar, collect permaneceprotegido.
Protected4ºOID necessário: histórico ignora holdsnovos, mas futuro/currenthold bloqueia
novaretirada. DAGmicrofasesR-DK-beforeK-bulk-eitherOrder-D-beforeM-I-last fechado sem
ciclo. Alternativas rejeitadas: fakeMember, discriminator/novoreceipt, inferirorigemNULL,
NOW/infinityparaCapture, exigirRCfinish, dependerEpochComplete/currentconfigparaentrega.
ContratoR107 resolvepesquisa técnica; nenhuma decisãoessencialdeproduto pendente.


R107refinadoantesSQL: uuid5(T,'reply') refere-seclient_message_key, nãooutput.id.
Autoridade real doenvio já valida igualdadematemática; SQL conservaKeyv5imutávelM/K e
cadeiaownT-D-O-CB. PG17coresemSHA1, evitarnovaextensão/crypto inline40linhas/novohelper
paraassertiregrajáaplicadapelo produtor. Semalterar4OIDs3helpers/FK/escopofuncional.


## Próximo técnico — três desfechos sem entrega, pesquisa anterior ao plano US61

Produtoresreais: PrepareDispatch cancelaQUEUED antesPOST porcontrole/fonte/canal
mudado, Mcancelled/Ocancelled/DsemSID-status-erro; WhatsAppSendRejected tipada local
ou4xxdefinitivo geraMfailed/provider_rejected/DfailedsemSID/Oprocessed; callback
FAILED-UNDELIVERED/CANCELLED comSID/OOprocessed eInboxcanônico produzM/Dconcordantes.
Timeout/5xx/incerto/OOfailed/callbackcontraditório ficamprotegidos. Leitor/minimizador
jáprovafailed/cancelled30dias; barreiras180emSource/ledgernullability/CHECK/terminal
helpers/replay precisampróprioR108. Reusar10campos seminventarSID: ausênciaNULLnãoé
entrega. NenhumABI/migration0073congelado. Turnosemoutputcontext_changed jáUS58/59;
preparequeabortaantesnão criaT. Auditorias12meses deTcancelopaq comCERcomplete também
sãoelegíveisparafrenteposterior; nenhumprodutor/política/efeitopagoadicionado.


## R108 — recibo sem confirmação fabricada

Decisão:8OIDs+1Transportleaf eR10nullable por3CKs/2colunas, semnovoidentificador/campo.
Folha0049real járenomeadaem0050precisaalteração(nãoOIDCompletepúblico72). IgualdadeSID
NULLSAFE eDKretiredSIDNULL agoraexigeproibiratribuiçãoSIDtardiaantesearlyreturn;
CHECKantigofechavaesseestado. CHECKcombinaçãoNULL precisaouterIS TRUE ouSIDNN-statusNULL
passariaporUNKNOWN. Root5runtimefiles/factoriesNullable+getterretirednullsafe/readerreal.
Alternative rejeitada: SIDsentinela, recibonovo/discriminator, OO/Mfakeparareusarcanonical,
remoçãohistory/flagsgenéricos/expansãohumanbranch, copiar0072inteira oucrypto/extensão.
KnownCBnegativeaceitaacceptederrorNULL+terminalmesmostatus/codeINT4canônico testemunhaD,
NULLposteriornãolimpaerro; divergênciaspreservamcoorte. Source/terminalTransportsem
recursão/holdconfigatual, microfases72preservadas. Nenhumadecisãoexternaessencial.


## Próximo técnico — auditorias próprias do turno opaco

PesquisaR109readonlyidentificou3pares:agent_turn/turn_content_removed(2stringsflags
input_removed/result_removed porigualdadeaCadaMarker,>=1true);turn_retention_hold/
turn_retention_hold_created(5strings turn_id/responsible_user_id/reason_code/operator/
review_atUTCisoformat) ereleased(2strings turn_id/operator), atoresUser/MemberNULL,
entityIDpróprioT/H/occorreuAtmarker/Hcreated-released. Contar45→48targetpairs, reusar
support_audit_is_target/is_canonical/grant_ended ehelperlocaltyped semnovoruntime/port/
campos. Canonicalfato≠ParentEnded: HoldfatoidentificávelantesCER, depoisCanonicalusa
opaqueHelper71comCER.erasedAtdurável eParentEndedexigeessaData<=assessment. Nãoexigir
ambosmarkersantesinput-onlyaudit,nemAuditirmã/CurrentUserRole; nãochamarcompleted_sources
pósCER poisoutrosAudits12mlegitimamentesaem/contagemoriginalfoideoutrasformas. TTLpróprio
12UTCcalmonthssemreset. ABI/OID/Down/full73locks precisampróprioPlanantescódigo; sem0074.


## R109 — 3auditorias e prova de origem independente do término

Decisão: wrapperssupport_audit_(is_targetAuditComposite,is_canonicalPLPGSQL,grant_endedSQL),
3backups turn_audit_0073_ e1helperPLPGSQLTableboolbool, semruntimePort/schema. Não usar
ABIdocTargettext-text deconversation_audit_, queéoutrafolha. OwnAuditid+rawdetails::text
storedmatchantesDELETE, semKey.retiredcheck. RawJSONcountuniqueDecodedkeys/stringvalues
2-5-2; UUIDtextjoin, markerflags>=1true/holdISOreviewUTCsemparse. Canonical permitefato
Holdliverecognizadoantesmin-CER; opaq provaTnaCER.erasedAtdurável eParentEndedcomessa
Data<=assessmentreal, resguardandoR.RecordedAtantesER. Nãochamarcompleted_sourcesnem
exigirAuditirmã poisoutrasAudits12mjáremovíveisnãoinvalidamCERPantiga. DescartarMember
fake/novoactor/campo/port/TTL/bitmap. Down0059anyAuditReceipt-Hold-KeyRetiredconservador,
SourceT-R73negativoscompatsezeroessas3testemunhas. Constituição6PASS, semprodutoexterno.


## Pesquisa US63 — retirada cadastral de respostas NoSID

Leitura identificou barreiras técnicas no OO.send_text (canonical0050 aceita só piloto),
R.RootNOTNULL/3FKlive e guard71 só cancelopaq. Coorte3famíliasUS61 preCancel(statusNULL,
OOcancelled) ou rejeição tipada(statusfailed,OOprocessed), ambosSIDNULL/semcallbacks.
Não ampliar SIDNN/To. Hipótese técnica: Tcedo, EantesOO→K→R; RRootnullable com vínculo
estável ao próprioE e guards faseados/typed leafs acíclicos. Idempotência técnica pode
precisar consulta booleana opaq sem construir DomainRootfictício. Próprio plan congela
ABI/DDL e ordem após avaliação; nenhuma0075/código/DB/teste novo.


## R110 — decisão técnica e alternativas

Decisão:8OIDs2helpers/Scope8 T/RRootnullable+FKstableE/epochliveFKdeferred/T→E→OO→K→R.
Motivo: guardE usa leaf0049live dependente SENDoriginal, pilotleaf0050 depende Klive;
SENDnovo leaf reconhece próprias faseslive/pending/opaque e reutiliza transport73.
Descartados: trocarTo/reteterPIInova; apagarT/R; fabricar DomainRoot; chamar proofterminal
live depoisopaq; helperchamaComplete/Ready→ciclo; moverOOantesE→falha no guardE; novo
ToutputFKdesnecessário com R-K e Keys indeletáveis. Typedbool Prepare prova só próprios
IDs+CERPcomplete/OOcanonical; callbackNoSIDrejeitado sem CI antigo.2helpers bastam porque
RBEFORE valida a transição direta, finalleaf/afterdeferred validaestadointeiro. Full74
RCNOWAIT0DML/DownRRootNULLouTopaqoutputNN antesDDL. Semproduto/políticanova.


US63 integração focal revelou proteção adicional correta: fila Auditoutbound_queued
não era provada. R110 refinada ANTES corepush para9OIDs3helpers: OwnQueueAuditraw1source
'automatic'/R.createdAt/outputID/tenant/atoresNULL mantém linha inteira semcadastro;
wrapperAssociationexclui sóprópriafilasemcolidirRootIDs ecompleted_sources relaxaapenas
explicitMessageKeyveto parafila comprovada. PendingCERcomexpectedUUID+clockrecordedAt
na verificação BEFOREcompletion; sem ciclo/auditirmã/novoTTL/PII/runtime. MesmaT→E→OO→K→R,
CERP14/count auditremapexcluifila, SIDNN/To mantidos. Reanálise focal readonly9OIDs3helpers/
FR558,560,563/SC336,337,339/T583,585–588:0lacunas apósrefinamento; artefatos sóatualizados
fora daavaliação. Primeiropositivo2execuções falhou protegido; nenhum aceiteUS63alegado.


US63 segundo diagnóstico: helperOpaqueTRUE/QueueTRUE/bothOOcanonicalTRUE, EpochComplete
FALSE e conclusão CERP recusada atomicamente. Alvo R110corrigido antescorepush: sextoOID
é conversation_content_0056_epoch_complete, aliasreply_erasure_0074_epoch_complete_0056.
poce_0051_conversation_content_epoch_complete ébackup0050, não folha ativa:0052copiou
seucorpo e adicionou anexos;0057copiou resultado para0056, delegação pública72alcança0056.
Preservar poce0051 literalmente.9OIDs3helpers/DDL/ordem/contratonegocial inalterados.
Reanálise focal readonly da cadeia0052→0057→0069→0072 eguardsconfirmaalvo/semciclo,
0lacunas apóscorreção/T583,586–588 cobremFR563/SC340. Test DB voltou normalmentea74
antes alterar migration em desenvolvimento; semstamp/disableguard/excluirhistória.
NenhumcoreUS63publicadoouaceitealegado; continuarcríticosproporcionais.
