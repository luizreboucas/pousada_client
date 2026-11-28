# Inventário preparatório de ciclo de dados — IMP-017

Levantamento inicial até0033, com extensões implementadas abaixo até 0067. Inclui comprovantes, suporte de perfil/
catálogo/reservas/versões de conhecimento/canais/conversas/mensagens,exportação e relatório preparatório de encerramento implementados.
A tabela inicial é inventário preparatório; as extensões registram os descartes locais
comprovados por recorte, sem certificar todo o IMP017. O escopo de
exportação aprovado consta em contracts/export-data.md.
Não foi lido/exportado conteúdo de clientes. Sem prazos padrão ou exclusão em cascata.

| Dono | Cópias relevantes atuais | Contrato/limite para o futuro recorte |
| --- | --- | --- |
| tenancy/identity | Tenant,properties,profile,branding,memberships,invitations,tenant_data_requests,support_operators,support_grants;users globais,credentials,action_tokens. | Não apagar usuário compartilhado por outro tenant;revogar acesso difere de encerrar/apagar. Fluxo017 deve preservar isolamento e autoria. |
| knowledge/arquivos | files/storage_key;bytes originais,logos,anexos,temporários/órfãos,metadados e nomes. | FileStorage.delete existe;reconciliar órfãos006 não é política de descarte. Revogar referência não remove bytes. |
| knowledge/texto | documents,document_versions,texto extraído,document_chunks,manifests/hashes. | Archive/withdraw012 revogam elegibilidade;soft delete isolado não destrói cópias. |
| knowledge/vetores | vector_indexes,indexing_jobs,vector_records,publication/cleanup/reindex jobs e reindex requests;Chroma externo. | Elegibilidade relacional primeiro;limpeza recuperável via outbox/ports de vetor existentes,sempre scoped por tenant/index. Não apagar collection compartilhada. |
| agents | agent_versions(config/prompts),agent_runs/input_snapshot/request/answer,run_sources/excerpt. | Snapshots015 são imutáveis;consultas ocultam fonte retirada,mas isso não prova remoção física do texto. Necessita política+migration de expurgo/redação. |
| agents016 | agent_pilot_policies;agent_turns/context_snapshot/history/policy/decision/request_snapshot/answer;agent_turn_sources. | Imutabilidade e lineage de efeitos0025 exigem descarte coordenado,sem liberar retry de modelo/envio ou perder recibos de dedup. |
| conversations | contacts/contact_identities,conversations,messages/body,payload de mídia,events,handoffs,notifications,notes,policies,outgoing_dispatches,message_attachments. | Remover histórico/cópias não equivale a cancelar saída já aceita;anexos têm arquivos privados;controle humano/mutex e incerteza devem continuar respeitados. |
| channels | channels,channel_connections/configuração/credenciais referenciadas. | Credenciais nunca entram no pacote/log. Conta e mensagens remotas do provedor não são apagadas porDELETE local. |
| reservations/catalog | reservation_requests,bookings,booking_items,resource_allocations,operations/payload/snapshots,communications,agent_request_links;services/resources/rates/policies/media. | RESTRICT/histórico não permite sumir reserva por suspensão;dados pessoais,condições e histórico financeiro exigem política específica. |
| shared | audit_events/details/actors,outbox_events/payload,integration_events/payload,usage_events/dedupe. | Payloads de inbox podem repetir conteúdo pessoal;retenção mínima de recibos/dedup/auditoria deve ser definida,sem apagar cegamente evento em trânsito. |
| futuros comerciais | Tabelas/fluxos financeiros SaaS/recebimentos ainda não implementados. | Não simular integração nem inventar obrigação legal de prazo;política deve prever essas categorias antes de implementá-las. |
| exportação0028/0041 | tenant_export_policies/tokens/exports/artifacts;ZIP em export_root separado,temporários,locks/tombstones privados,eventos build/cleanup/watchdog. | Provas hash-only5min,ticket24h limitado à cópia7dias,preparação7dias;limpeza durável só da cópia e selagem contra escrita atrasada. Recibos SQL/locks mínimos preservados;nenhum original removido. |
| operação externa | Logs/backups/restauração,staging,caches e cópias remotas de fornecedores. | IMP018 ainda pendente;definir retenção,revogação de links e reaplicação de descarte após restore;nenhuma limpeza externa foi executada. |

Referências de implementação:knowledge/domain/ports/{files,vector_index,publication,index_cleanup,reindex}.py;
conversations/domain/ports/{outgoing,attachments}.py e contratos de cada dono;agents/domain/{runs,turn}.py;
shared/infrastructure/{audit_models,event_models}.py. Nenhum consumidor de tenancy importará
infraestrutura de outro módulo; exportação usa ports públicos próprios nos oito módulos.

## Política aprovada e pendências restantes

O responsável aprovou a política operacional em16/11/2026,com proprietário **e gestor**
no suporte:ver [DATA_POLICY.md](../../../docs/DATA_POLICY.md),BASE147. Suporte somente leitura
até2h,exportação privada com reautenticação,prazos de carência/retirada/retentores e descarte
recuperável definidos nessa fonte. A aprovação não é evidência de execução.

Ainda necessários:prazo/gatilho/categorias dos registros fiscais,financeiros e documentos
de reserva sujeitos a conservação específica;validação da obrigação de logs antes do
lançamento;backup/restauração e cópias reais em fornecedores dependem de prova operacional.
Não pedir novamente a existência da política nem inventar as retenções específicas.
017permanece parcial;018/FE005/G1 não são liberados pelo recorte de comprovantes.

## Recorte US8 implementado — diagnóstico de versão

Categoria property_knowledge lê um par documento/versão por port do dono; scope da versão
identifica a pousada explicitamente. Globais/foraescopo/documento excluído negados.
Texto manual e dados de negócio são projetados; arquivo/recurso/serviço somente IDs.
Sem originais, extração, metadata livre, erro interno, chunks/vetores/perfis ou trabalho.
Leitura auditada não altera cópias, status, referências ou retenção. CHECK0031 preserva
consentimento anterior. Gate2163/PGChroma reais; não é prova de descarte de negócio.

## Recorte US9 implementado — diagnóstico local de canal

Categoria property_channels lê um cadastro com property_id explícito e a última conexão
registrada no ambiente do servidor, inclusive desconectada/falha, ou ausência. O dono
projeta conexão sem secret_ref/provider_account_id/external_channel_id antes da fronteira.
Resposta não inclui configuração/webhook/histórico ou mensagens. Audit somente IDs; sem
alteração de canais/conexões/filas ou fornecedor. CHECK0032 preserva quatro categorias
anteriores. Gate2213/PGChroma reais; não comprova conexão real nem descarte de dados.


## Recorte US10 implementado — conversa/mensagem conhecidas

Categoria property_conversations lê um metadado de conversa ou uma mensagem conhecida.
O boolport de channels comprova propriedade pelo canal imutável antes de buscar body.
Global/foraescopo/outra conversa/origem negados. Body/nota/legenda são dados de negócio;
projeção pura exclui private_reference/external_message_id/channel_connection_id/
inbox_event_id/client_message_key antes da fronteira. Mídia somente index/MIME, referências
UUID sem expansão. Audit somente IDs/item_kind; nenhum snapshot/cópia persistente novo,
controle/download/notificações/filas ou descarte. CHECK0033 preserva cinco categorias.
Gate2309/PGChroma reais,95provas próprias; não é evidência de remoção ou fornecedor real.


## US11 — observações preparatórias sem novas cópias

Ports dos três donos retornam nove bools de existência por tenant. Sem conteúdo/IDs de
registros ou cópia/snapshot persistente,querynão reconstrói body/payload de mídia/config/
snapshots deIA. Owner/JWTatual antes/depois;GETnão produz auditoria de ação/pedido/filas,
nem altera retenções/estado. Todosfalse não prova quitação ou descarte. Head0033semDDL;
59provas próprias/gate2368PGChroma reais no fechamento US11. Confirmação/carência/
desistência foram implementadas em US12;exclusão permanece pendente.


## US12 — recibo e barreira de retomada implementados

Uma nova cópia mínima de consentimento em tenant_closures: IDs de tenant/chave/autores,
versão autenticada/revisão humana e datas de confirmação/carência/desistência. Nenhuma senha,
texto, conteúdo privado ou snapshot de pendências. Tenant guarda cutoff UTC durável e estado
closing, sem alterar piloto ou assinatura. Auditoria referencia somente IDs/datas; não há
outbox de exclusão. Gates consultam fatos dos donos sem copiar payload ou dados de hóspedes.

Exportação na carência segue o inventário/projeções/cópias já existentes;holds mantidos.
Recebimento antigo após desistência pode compor história, sem novos anexos/triggers;contexto,
fila e despacho não retomam atendimento antigo. Efeitos aceitos/incertos conservados.
Recibo/cutoff sobrevivem à desistência e impedem downgrade destrutivo. No limite dos30dias,
awaiting_disposal preserva originais,recibos e retenções específicas até próximo contrato.
Gate2534/PGChroma reais;sem declaração de eliminação de backup/fornecedor/dados de negócio.


## US13 — observações implementadas, sem novas cópias

Dono agents lê apenas tenant/datas/estados de agent_runs/agent_turns por EXISTS. Nenhum
input/context/policy/decision/request snapshot,answer/sourceexcerpt ou ID de execução
é projetado. Seis bools e metadados de empresa/avaliação/prazo,sem persistir diagnóstico,
audit ou job. Idade terminal não afirma conteúdo existente,eliminação ou elegibilidade.

62provas próprias/gate2596PGChroma reais,sem efeito em retenção,arquivos ou estado.


## US14 — remoção operacional de simulações implementada; gate2732 aprovado

Entrada remove input_snapshot(question/history) e request_hash;resultado remove answer,
modelidentity/tokenfieldscapturados/handoffcode/source_ids e todasascópiasde RunSource
(title/locator/excerpt/IDs). UsageEventjá registrado éoutrofato/não éapagado. Recibo mantém
IDs/escopo/key/atores/status/datas;nenhum hash/texto ou alegação deanonimização. Holdguarda
IDs/reasoncontrolado/responsável/revisão/autoria/liberação,semconteúdo. Auditoriasómetadata.
Não alteraAgentTurn/mensagens/arquivos/knowledge/vetores/configuração/identidadeglobal.
Exportação mantém exclusões;holdtabletambém excluída. SQLatualsemmesmosconteúdosnão comprova
WAL/backup/disco/fornecedor;nenhuma dessas cópias é declaradaeliminada por esterecorte.

T157 torna explícita a exclusão de `agent_simulation_retention_holds` no manifesto do
exportador de agents. Provas com hold persistido e simulação minimizada conservam as
mesmas três projeções de negócio;IDs/motivo do impedimento e conteúdo de simulação não
entram no pacote. Relatório US13 continua baseado na idade/estado preservados do recibo:
o indicador pode continuar verdadeiro depois da remoção,sem afirmar conteúdo existente.
Retenção automática afeta somente SQL operacional de simulações;implantação do processo,
restauração/reaplicação em backups e eliminação de cópias externas continuam pendentes.


## Retenção operacional de atendimentos — US15/T177

O schema0036 minimiza apenas AgentTurn.context_snapshot/policy_snapshot/request_snapshot
por created_at e decision_snapshot/answer/input_tokens/output_tokens/AgentTurnSource
por finished_at,30dias por fato. O recibo mantém IDs/scope/binding/estado/datas/efeitos e
marcadores monotônicos. agent_turn_retention_holds contém apenas metadados administrativos
controlados;revisão vencida não libera proteção. Prepared/generating/uncertain e efeitos
sem prova técnica pronta conservam cópias armazenadas,mas o prazo cessa divulgação.

T177 inclui explicitamente agent_turn_retention_holds nas exclusões do manifesto agents,
junto com agent_runs/agent_turns/agent_simulation_retention_holds. As três projeções de
negócio do exportador não mudam;conteúdo de turno/fontes e IDs/motivo do impedimento não
entram no pacote. Prova com turno e impedimento persistidos mantém exportação idêntica
antes/depois. Indicadores US13 continuam lendo idade/estado preservados por EXISTS:
input_due/result_due podem continuar verdadeiros após minimizar;unresolved_due não é
reclassificado. Idade não prova existência de conteúdo nem eliminação externa.

Snapshots de todas as tabelas fora das quatro próprias do recorte confirmam invariância
dos originais/uso nas fixtures. Messages/attachments/handoffs/requests/bookings/links,
configuração,knowledge/vetores/arquivos,identidade e usage não são descartados por US15.
Esta garantia é SQL operacional;backup/WAL/disco/fornecedor,descarte fiscal e encerramento
integral de017/018G1 permanecem fora do recorte. Nenhum processo de produção é implantado.


T179 sincroniza descrição pública eBASE174 com o processamento efetivo0036 e gate2889.
SQLNULL/marcadores não certificam destruição deWAL/disco/backups/fornecedores. Nenhuma
categoria adicional do inventário passa a ter descarte autorizado pela conclusãoUS15.


## US17 — conhecimento manual inteiro retirado

| Categoria | Tratamento implementado | Limite |
| --- | --- | --- |
| Documento/versões manuais, título/texto/metadados/chunks | Remoção SQL atômica após30dias inclusivos da retiradaR58 e provas atuais | Inteiro archived/deleted,até100versões semfile;holds/capturas/compartilhados/incerteza bloqueiam |
| Manifestos vetoriais e jobs exclusivos | Só removidos com histórico completo de escritores/limpeza em primeira tentativa e coberturaR62 | Não certifica fornecedor;Rpendente/parcial/divergente oucursor compartilhado protege |
| Recibo mínimo/chaves de versões e pedidos | IDs,datas,origem/revisão/cleanupid,semtexto ouhash;guardas de restauração/reuse | Independentes da origem,sem rotina deexpurgo neste recorte |
| Impedimentos administrativos | Responsável/motivo/autor/revisão/liberação explícita irreversível | Revisão vencida/userdisabled não expira;histórico preservado apósremoção |
| Originais físicos/ZIPs/categorias alheias | Preservados por esteexecutor | Prazos próprios e protocolos decompartilhamento/leases continuam pendentes |

O donoagents comprova fontesRunSource/TurnSource e execuções/capturas nãoresolvidas por
ports públicos. Nada é removido de mensagens,reservas oucapturas deoutro dono para forçar
eligibilidade. Uso,outbox,auditoria,índices/perfis/configuração e operações compartilhadas
permanecem. US16usa recibos paraexistência/idade semrecriar fonte;exportmanifest exclui
as3tabelas administrativas. Tenantlock/RC e fenceMVCC impedem leitores antigos de capturar
conteúdo apagado;ZIP jácapturado mantém sua categoria/TTL próprios. Semalegação deWAL/
backup/disco/fornecedor/fiscal oufechamento017/018G1. BASE178 documenta implementação.


## US18 — observação de conversas,sem tratamento destrutivo

Messages.created_at(inclusiveinternal) eConversationEvents.occurred_at/estado corrente
são agregados dentroPG;somente4bools deatividade/origem saem do dono. ClosureReader
existente acrescenta3bools queued/sending/uncertain/accepted. Reservations devolve2bools
sobre contexto Request/Booking/AgentRequestLink e conclusão desconhecida,semproposal/
nomes/preços/períodos/IDsprivados. Não há join de conteúdos entre módulos oulista de
candidatos autorizados. Referência de mensagem/raizdeanexo não atesta bytes de arquivo.
A APIowner une9sinais comtenant/Clock/dias180,RCantesJWT eautoridade atual apósespera.
Semwrites/audit/fila/arquivo/provider/DDL. Nenhumretentor deconversas180dias implementado;
originais eTTLspreexistentes persistem. PolíticaBASE147/179/180,semdecisãonovafiscal/G1.


## US19 — auditoria canônica de suporte e evidência mínima

| Categoria | Tratamento implementado | Limite |
| --- | --- | --- |
| AuditEvents de oito ações support_grant tenant-scoped | DELETE SQL atômico após12meses UTC inclusivos/clamped, grant terminado e semhold | JSON/atores/scope/tempo canônicos;unknown preservado |
| Recibo mínimo | id,tenant_id,occurred_at,recorded_at,removed_at;semconteúdo/ator/hash | Semexpurgo neste recorte;fonte apagável semFK |
| Ledgerglobal deidentidades audit | UUID/retired somente;impede reuso entrecategoria/empresa | Todos produtores preservadosRC/RR;semexpurgo |
| Holds administrativos | Motivo controlado/responsável/autoria/revisão/liberação | Revisão nãoexpira;releaseirreversível,histórico preservado |
| Grant/operadores/negócio/auditglobal-reservas/outbox | Preservados | Nenhum descarte autorizado por esteexecutor |
| Originais/ZIPs/WAL/backups/fornecedor | Nenhum descarte porUS19 | Prazos próprios;nenhuma certificação deeliminação |

Recibo é evidência;remoção não escreve cópia doevento vencido. Hold/release geramaudit
administrativo próprio fora doallowlist. ClassificaçãoSQL expõe sóbooleanos/datas/IDs
scoped necessários;nenhumconteúdo privado sai paraoexecutor. CLI élocal e exige operador;
nenhumprocesso deprodução implantado. BASE182/[contrato](contracts/support-audit-retention.md)
descrevem implementação;gate/convergência/aceite ficam emverification.md,semfechar017/018G1.

## US20 — auditoria administrativa de holds liberados

| Categoria | Tratamento implementado | Limite |
| --- | --- | --- |
| support_audit_retention/support_audit_hold_created | DELETE SQL após12meses do próprio occurred_at e parentexplicitamenteliberado | JSONoperator/atoresNULL/tenant/ID/tempos canônicos;holdpróprio protege |
| support_audit_retention/support_audit_hold_released | Mesmo prazo/provas,com par released_at/by correspondente | Releaseposterior não reinicia prazo;semrecursão |
| Parenthold/recibo operacional original | Preservados inclusive com fonteoriginalausente | Semnovo prazo deexpurgo,semrestauração |
| Recibo doaudit/ledgerUUID/holds próprios | Mesmos metadados mínimos0038 | Recibopré-release válido;reviewvencida nãoexpira |
| Oito pares support_grant | TratamentoUS19 preservado | EscopoR67a evita confundirGrantID=HoldID |
| Negócio/grants/operadores/auditglobal-reservas/outbox/originais/ZIPs | Preservados | Semdescarte adicional |

Nenhumconteúdo/razão/responsável érecopiado em audit deremoção. Semnovos dados/tabelas ou
I/Oexterno;0039 altera funçõesSQL e compartilha seleção10pares comadapter. Recibosemfonte
não revela categoria;downgrade conservador recusa toda história antesDDL. SQLatômico não
certifica WAL/backups/fornecedor. Gate/convergênciaUS20 emverification.md;BASE184 e
[contrato](contracts/support-hold-audit-retention.md),semconclusão017/018G1 ouprodução.

## US21 — auditoria da limpeza confirmada de cópia exportada

| Categoria | Tratamento implementado | Limite |
| --- | --- | --- |
| tenant_export_artifact/export_purge_started | DELETEaudit após12meses do própriooccurred_at e confirmaçãoPURGED | Canonical emPURGING permite proteção prévia;holdpróprio protege |
| tenant_export_artifact/export_purged | Mesmo prazo/provaR68 e purged_at≤assessment | JSONjob_id/atoresNULL/ArtifactJobTenant/cronologia;confirmação tardia não reinicia |
| Artifact/Job/token/todosoutbox/.sealed | Preservados | Nenhuma repetição deI/O/publicação,TTLZIP7diasinalterado |
| Receipt5campos/ledgerUUID/holds | Metadados mínimos reutilizados | Pré-confirmação válido;review nãoexpira;semexpurgo novo |
| Dez paresUS19/20 e demais dados/originais | Tratamento existente preservado | Escopos porcategoria impedemUUIDborrow |

Readiness não usa ausência física,JobEXPIRED/currentArtifact/outboxPROCESSED;PURGING após
falhaI/O/claim/COMMIT nãoéconfirmação. Retentor não consulta arquivo/checksum/storage_key/
provider,não apaga ZIP oumetadados operacionais. SódoisAuditEvents elegíveis saemdoSQL,
comrecibo/ledgeratômicos. Gate/convergênciaUS21 separados emverification.md;BASE186 e
[contrato](contracts/export-cleanup-audit-retention.md),semprodução/fiscal/backup/017/018G1.

US22 estende a proteção da mesma chave: build verifica selagem/existência antes de ler
originais e mantém a exclusão até o término efetivo do I/O, inclusive sob cancelamento,
timeout ou shutdown. PURGED após a limpeza comprova término desse builder e dessa cópia.
A prova local é por Artifact/storage_key. US23 acrescenta leases duráveis para novas
admissões do fluxo atualizado;versões antigas e outros consumidores de File ainda exigem
protocolos próprios antes de qualquer descarte de originais. Nenhum
original é apagado por US21/US22. BASE188 e contrato export-original-fence.md.


## US23 — uso técnico durável de File por exportação

export_file_leases(0041) mantém somente tenant/job/artifact/attempt/file/created_at,sem bytes,
nomes,hashes,storage_key ouclaimtoken. Novasadmissões confirmam proteção após capturaRR em
novaTxRC,antesI/O;falhas/cancel/Jobterminal nãoexpiram linhas. SóPURGEDconfirmado remove
referências da própria cópia,na mesmaTx;outrascópias mantêmproteção. Não éhistórico de uso
ourecibo auditável exportável,nemautoriza Filepurge oucertifica outros leitores/versões.


## US24 — término das leituras comuns

Seis chamadas get atuais passam pelo adapter local com conclusão física observável sob
cancelamento/timeout;get_bounded játinhaessecontrato. Nenhum dado/tabela/estado durável novo,
sem garantia de coordenação com descarte ou eliminação de bytes copiados emoutroslugares.


## US25 — controle físico porstorage_key

.guards/{UUID}/{.lock,.sealed} mantém apenas controleprivado:lockestável e intenção de
revogação;semTenant/FileID/conteúdo. Originais root/{UUID} permanecem,revoke nãodeleta.
Stagingnovo .upload-{keyhex}-{noncehex}.tmp écoletadosobEXdaorigem antesabrirFD;legado
32hexsemkey mantémcompatibilidade semcertificação pororigem. BytesjáemRAM/parser/resposta,
registroSQLtardio/is_trackedrace eversõesantigas continuamfora da garantia.


## US26 — coordenação do cadastro e observação condicional de órfãos

.guards/{UUID}/.mutation soma somenteUUIDopaco deversão aoscontrolesUS25. Não éconteúdo,
identidadepessoal,recibo persistido,TTL ouprova deFilepurge. Snapshot efêmero contémkey/
versão/dev/inode/mtime,sembody;PGxactlock namespacednãoadiciona linhasSQL. Novoscadastros
ecoletorparticipantes usamRC eversãoput,protegendo a janela is_tracked→unlink inclusive
connlost/UUID5mesmoinode. SQLprivilegiado/restore/versõesantigas ebytescopiadosnão abrangidos.


## US27 — admissão de novas referências,sem dados novos

0042somainvariantesSQLaos4FKsexistentes,nãocopiaFileID/conteúdoemnovolocal,nãocria
históricodeacesso/TTL. SóconsideraFileatualREADY/purpose/tenant naadmissão,e mantém
FilelockatéfimTx. Históricossemnovoponteiro permanecem,semretroatividade/Filepurge.


## US28 — proteção de referências existentes sem dados adicionais

0043 lê somente existência por(tenant_id,file_id) nasquatroassociações aoalterarFile;
não copia conteúdo,IDsouhistórico em novaestrutura. Doisíndices suportamlookup eguard
preservaFileenquantoestávinculado. Não executaeligibilidade oudesvinculação,Filepurge,
revogaçãofísica/limpezadecópias. Dadoslegadossemreparoautomático permanecem.


## US29 — revalidação de download sem cópia persistente nova

Somentecompara descritor efêmero e relê contexto/Fileatual depois doI/O,semgravarnovos
IDs/bytes/logsdepayload. GETconteúdo fixaRCantesJWT;semnovoqueue/retentor/lease/port.
Cópiasdecliente/transmissãoiniciada eoutrosleitores não certificados por esta alteração.


## US30 — auditoria de catálogo no descarte existente

Apenas AuditEvents dos12 pares resource_type/resource/service/commercial_media ×
created/updated/archived passam a integrar o escopo explícito de24 pares. Após12 meses
calendário do fato canônico, o executor existente pode retirar o evento, conservando
recibo mínimo, holds e identidade global aposentada. Sem nova cópia de conteúdo ou
estrutura persistente. Objetos do catálogo, preços, políticas, reservas, alocações,
Files e seus bytes permanecem preservados. Formatos desconhecidos não são removidos.


## US31 — auditoria de preços/políticas e JSON legado preservado

Somente catalog_rate_rule/catalog_policy × created/updated/archived amplia a seleção
para30 pares explícitos. Prazo próprio de12 meses, recibos mínimos/holds/ledger existentes.
Não inclui valores de preço, conteúdo de políticas, snapshots de reserva ou arquivos no
descarte. Escapes JSON ou números válidos que não cabem emJSONB permanecem emAudit;
não são saneados, regravados ou copiados em nova estrutura para facilitar classificação.


## US32 — conteúdo de conversas estritamente elegíveis

Após180dias comprovados de atividade Message/Event, o executor local pode retirar as
Messages de texto inbound/internas elegíveis e a cópia payload/hash de seu Inbox na mesma
Tx. Inbox retém somente identidade técnica/statusprocessed/processedAt/marker, ledger
retém UUID/tenant/root/seq/inbox/clientkey/epoch, recibo guarda contagens/limite/datas;
nenhum corpo/hash/telefone/nome em evidência nova. Root/contato/eventos decontrole e
sequências permanecem, admitindo mensagens realmente novas. Reenvio autenticado não
restaura conteúdo e chave de nota retirada permanece indisponível no mesmo escopo.

Reservas/requests inclusive por contato, anexos/media/outbound, handoff/notificações,
capturasIA, Inboxpendente/incerto/desconhecido e exportativo conservam o candidato.
Holds ativos inclusive com revisão vencida preservam até release explícito. READYZIP,
bytes emRAM/transmissão, contatos, File, fornecedores e backups não são descartados por
US32. Gate195 aprovado com41 novas integrações; não é conclusão de todo o pacote017.


## US33 — originais de anexos recebidos

Somente o conjunto comprovado de1–10 mídias recebidas/prontas/exclusivas amplia US32.
Message/Attachment e conteúdo/hashInbox desaparecem atomicamente com intenções porFile;
Files ficam inativos. Intenções e keys guardam apenas UUIDs, versão de download e datas.
Enquanto a limpeza está pendente, o descritor original permanece congelado em File,
indisponível em leitura e omitido das duas projeções de novas exportações. Depois de
revogação/drenagem/limpeza reais e confirmação SQL, Filemetadata também desaparece,
incluindo nome original e checksum. Evidência mínima impede reuso de id/storage_key.

O executor limpa o payload e staging atribuível à key, com ordem efsync para recuperação.
Não certifica legado sem origem atribuível, cópia já emRAM/transmissão, ZIPREADY, backup
ou fornecedor. Compartilhamento/leases, reservas inclusive por contato, capturas, efeitos
incertos e holds anteriores conservam o candidato. Outbound/uploads/commercial/logo/
knowledge e Files sem origem temporal comprovada permanecem. Contatos e reservas também.
Gate235 aprovado; não é conclusão do IMP017.


## US34 — auditoria administrativa de canais

0048 inclui somente channel/created,connection_configured,disconnected:33pares totais
noexecutor12mesesUTC. Autoria/vínculo histórico doTenant/Channel/Connection e JSONoriginal
exato são provas; canalativo/configposterior permitidos, origemambígua preservada.
O descarte removeAuditEvent.details comreceipt e identidade global mínimos atômicos;
Channels/Connections/segredos/conversas/diagnósticos não são removidos. Holds semexpiração
por revisão, retries/contagens/antiRR eCLIexisting preservados. Gate173 aprovado,
US34 convergida emd00dbc1; nenhuma prova real deTwilio/backup/produção ouconclusão017.


## US35 — retirada de textos humanos com entrega comprovada

Inclui somente saídas humanas de texto delivered/read comprovadas na conversa fechada,
com todos os impedimentos US32/33 preservados. Last activity inclui callbacks canônicos
e conclusão do envio, além de mensagens/eventos. Remove Message/body e Dispatch/fingerprint
junto à retirada do epoch e do Inbox inbound; callbacks de sete campos técnicos com hash
próprio podem permanecer. SDK aceitação isolado não prova entrega. Fonte incerta conserva
inteiro o conjunto. Ledger5 e recibo10 não guardam corpo, fingerprint, destinatário ou nome;
datas de retirada são do epoch. São técnicos e não entram na exportação de negócio.
Chave retirada bloqueia todas as variantes antes FileStorage/queue; callback/SDK/worker
congruentes não reconstruem nem geram novo uso/recebimento/auditoria/prova. Novo conteúdo
legítimo e epoch posterior continuam possíveis. Mixedmedia herda limpeza local US33.
Gate195 aprovado em8640253; US35 convergida emdf4cbe2. Contatos e suas identidades
permanecem no recorte US35, assim como reservas/saídas excluídas e contratos próprios de auditoria/ZIP;
sem prova de RAM/transmissão/fornecedor/backup/produção ou conclusão integral017.


## US36 — retirada cadastral e mínimos técnicos opacos

Após o conteúdo ser retirado, o conjunto elegível de um contato, uma identidade e uma
conversa fechada pode ser eliminado após180dias da atividade individual. Contact/name,
ContactIdentity/external_contact_id e Conversation deixam de existir. ConversationEvents
saem como conteúdo do atendimento. As datas do expurgo e de sua auditoria não adicionam
novo prazo. As referências deriváveis do telefone são eliminadas das fontes conhecidas;
metadado incerto ou contexto excluído preserva o conjunto inteiro.

contact_erasures guarda14campos técnicos: âncoraUUID4, empresa, datas, seiscontadores e
trêsIDs dasfontes apenas na transição pendente. No estado confirmado esses três campos
sãoNULL. contact_opaque_identity_keys tem idUUID4global/tenant/kind/retired, sem telefone,
hash ou vínculo ao recibo. UUID5 retirado não é guardado em ledger/mapa; novosINSERTs das
trêsraízes exigemUUID4 e identidades opacas aposentadas não podem ser restauradas.

Epoch/MessageKey/holdliberado preservam IDs/datas/fatos com referência opaca scoped à
âncora, semRootvivo. Chavecliente arbitrária é retirada nesse ramo. AuditEvent conserva
ator/ação/instante/motivo e prazo12meses, mudando só sujeito comprovado; Outboxpilotterminal
preserva mínimos técnicos com referência opaca. Inbox/epoch/MessageIDs sustentam replay,
sem reconstruir o sujeito. O walker originalJSON preserva qualquer ocorrência repetida ou
escapada; não faz scrub de texto arbitrário nem declara anonimização global.

Antes de retirar, preservar reservas/solicitações inclusive porcontato, comunicações e
comandos/snapshots/termos históricos, AgentTurn/capturas, holds ativos inclusiveAudit,
exportações em andamento, handoffs/notificações, recibos/intentsFile/Dispatch, trabalho
pendente e multiplicidade de identidades/conversas. Outraempresa não muda. ZIPs prontos,
provedores, backups e dados já entregues seguem seus ciclos, fora desta prova local.

Core6b2400f/gate388b498,33novosPG/HTTP e293distintosPASS/zero skips; dev0050 sóDDL/status,
semretentor mutante. CLIexplícita não gera agendamento/API nova. US36 convergida em1940ce0;
IMP017 permanece parcial, com conservação fiscal/reservas e operação externa pendentes.


## US37 — nove origens operacionais de auditoria

O executor cobre42pares, incluindo conversation.started/assumed/released/closed/reopened,
conversation_content_retention.content_removed/content_hold_created/content_hold_released
e conversation_policy.updated. Prazo12meses calendárioUTC desdeoccurred_at. SomenteAuditEvent
e seusdetails são retirados; recibo/chave mínimos de auditoria preservam dedupe/evidência.
Conversation/Event/Policy/Epoch/Hold e cadastros não são apagados por este executor.
Fontes ausentes, JSONoriginal duplicado/incerto, política antiga semtestemunha e sujeito
opacoUS36 semraiz viva são unknown. AuditHoldativo inclusiveoverdue protege; auditoriado
hold deconteúdo exige liberação real do pai, semreiniciar prazo.
Core1d1ec52/gate4c41b05:192distintosPASS/zero skips; nenhuma nova tabela/coluna/port/model.
Dev0051 sóDDL/statusreadonly, semretentor mutante. ZIP/provedor/backup/fiscal/reservas
conservam contratos/pendências próprios; IMP017 parcial. BASE218.


## US38 — recibos de originais purgados semsujeito vivo

Cadastro elegívelUS36 deixa de ser preservado somente pororiginais recebidos cuja purga
físicaUS33 jáfoiconfirmada.13campos dorecibo continuam; sóconversation_id passaNULL na
transição comprovada. Epochopaco apontaâncoraContactErasure eFKestáveltenant/epoch mantém
vínculo; FKvivatripla agora diferida protege ramoNN. Nenhum mapadeRootUUID5/telefone/hash
ouâncoraduplicada. FileKey/storagekey/download técnico e demais12campos permanecem.

Audit attachment_original_retirement/purged conservaID/autor/ação/instante/detalhesfile/
epoch e12meses, mudandosódetails.conversation_id paraâncora apósprova originalJSON exata.
AuditHoldativo eoverdue protege; originalpending/incerto/futuro oudemaiscontextosexcluídos
conservamtodososcadastros. Snapshotusaatividade denegócio semsomar180dias desdepurga.
Projeçãoterminal4campos permiteComplete/ciclo reconhecerjálimpo semfakeRoot/novoefeito.
SemnovaoperaçãoFS; cópiasZIP/provedor/backup eoriginalIOjáadmitido continuamcontratospróprios.
Core3918af2/gatee58af0c,165distintosPASS/zero skips; dev0052 sóDDL/check/statusreadonly.
BASE220; convergênciapendente; fiscal/reservas/Dispatch/018G1 eIMP017parcial preservados.


## US39 — auditoria de purga deoriginal no prazo vigente

Novo par attachment_original_retirement/purged ampliaexecutorpara43.12meses calendárioUTC
desdeoccurred_at==purged_at. Sóevento/details Audit saem;IdentityKey/Receipt mínimos
preservamdedupe, originaisrecibos13campos/FileKey/MessageKey/Inbox/Epoch/ContactErasure e
negóciointactos. JSONoriginal3stringsúnicas efonte terminalcomprovada, Rootviva ouâncora
opaca completa. Metadataambígua/duplicata/futuro eAuditHoldativo incloverdue preservam.
Recibodeholdregistradoantesdaerasure mantémprazooriginal; canonicalhistórico separado
da prontidãoatual. NenhumPII/mapa/colunaadicional,IOouagendamento.
Core64b9153/gate05e2eea:113distintosPASS/zero skips; dev0053 sóDDL/check/statusreadonly.
BASE222/convergênciapendente; fiscal/reserva/Dispatchcadastro/provider/backup/018G1 e
IMP017parcial preservados.


## US40 — conteúdo e original de conhecimento carregado retirado

Documento inteiro upload arquivado/excluído, uma versão READY v1 e um File de conhecimento
exclusivo, com extração/indexação/retirada/limpeza vetorial R62 comprovadas, tornam-se
retiráveis após 30 dias da retirada durável. SQL elimina título/versão/texto/metadata,
chunks, manifestos e jobs exclusivos. File desativado continua com limpeza física pendente;
novas leituras, metadados e exportações não admitem esse conteúdo. Holds ativos inclusive
revisão vencida, capturas, leases e referências preservam o conjunto.

A origem física guarda quatro campos técnicos; remoção lógica é derivada de KReceipt e
storageKey da FileIdentityKey imutável de cinco campos com marcadores mutuamente exclusivos.
O processo explícito de originais sela e drena I/O, remove payload e staging atribuível,
fora da transação, e confirma purgedAt junto da exclusão de File/original_name/checksum.
Recibos não copiam título, bytes ou hashes de conteúdo. Arquivos de outros documentos e
staging não atribuível são preservados. ZIPs já produzidos, fornecedores, backups e
conservação fiscal mantêm seus ciclos e pendências; IMP-017 permanece parcial. BASE224.


## US41 — revisões de metadados sobre um original exclusivo do documento

As revisões prontas e consecutivasV1..N de um mesmo original passam a integrar o recorte
30dias, mediante comprovação de todas as fontes, publicações/substituições e limpeza.
O File permanece exclusivo do documento; compartilhar entre documentos ou usar originais
distintos conserva o conjunto. Uma única origem física de quatro campos e FileKey5 são
reutilizadas; KReceipt9 e suasVersionKeys6 guardam exatamente todosos IDs/ordinais/datas
retirados, sem títulos, textos, metadata privada, nome ou hash de conteúdo adicionais.

Remoção SQL é integral e atômica antes da mesma limpeza física recuperávelUS40; um só
original é purgado e confirmado. Holds ativos e revisão vencida, capturas, leases, dados
incompletos e histórias incertas protegem todas as versões. Reciboschaves não podem ser
reduzidos depois. Migration0055 sófunções/trêsOIDs, demais43pares/Fileguards/FS preservados.
CópiasZIP, fornecedores, backups, fiscal e dados de reservas mantêm pendências próprias;
nenhuma conclusão integralIMP017 ou018G1. BASE226,provas emverification.md.


## US42 — conjuntos de originais exclusivos implementados

Novo upload de versão pode criar outro File; metadados posteriores reutilizam o último.
Retirada inteira após30dias exige todos os grupos exclusivos/contíguos e provas R62: um
grupo incerto ou protegido preserva todos. Limpeza lógica atômica retira versões/textos/
chunks/jobs e desativa todos os Files. Mesmos mínimos Receipt9/VersionKey6/FileKey5/
Original4 (agora PKfile), sem título/nome/texto/hash copiados. Purga física independente
por arquivo mantém irmãs pending/purged recuperáveis. Cursor marca tentativa, não conclusão;
EOF inicia nova varredura para pendentes. Gate110 PASS/BASE228/0056; nenhum descarte
fiscal, fornecedor, backup ou anonimização global presumido.


## US43 — encaminhamento manual resolvido e notificação interna lida

Cópias retiradas no prazo180dias daConversation: Handoff.reason_code/summary e o próprio
Handoff, sua Notification vinculada (inclusive dedup que referencia membro) e somente a
cópia livre Event.reason_code. Sourcecompleta exige um conjunto dirigido, lido atéclose,
história simples direto/assumed e prova manual canônica; outrosconjuntos preservados.
Operação atômica com mensagens/notas/inbox no mesmoEpoch. Receipt5 UUIDscope/origens e
Key4 namespace/retired não copiam texto, hash, destinatário, telefone ou chaves livres.

Evento conserva autoria/destinatário da equipe, modos, revisão e tempo como fatos
técnicos; auditoria mantém regime próprio12meses, e cadastro não é liberado nem declarado
anonimizado. Sourceaudit ausente/incerta continua protegida. Runtime GETnotifications/
POSTread RC antesJWT impede exposição apósespera/exclusão; autorização original mantida.
Core298a952/gate70f8050,85distintosPASS/BASE230/0057. Fiscal/reservas específicas, cópias
externas/fornecedores/backups e018G1 conservam pendências; IMP017parcial.


## US44 — raízes cadastrais após encaminhamento manual terminal (BASE232)

Executado pelo caso/CLI cadastral existente: contact, contact_identity e conversation
são retirados quando já elegíveis e o único bloqueio era a prova manualUS43. Mesmo
prazo180dias da última atividade, sem espera desde limpeza; reserva/captura/export/
dispatch/hold/unknown continuam protegidos. Staff global permanece.

Ficam apenas witnesses Event2/3 imutáveis associados ao próprio EpochR5 opaco, R5/
Key4/Erasure14/ledgers e mínimos anteriores. Outros Event elegíveis são apagados;
contadores preservam a observação original. Sem ID antigo de Root, telefone, hash ou
mapa novo. Auditoria manual remapeia apenas entity_id e mantém details originais;
as demais formas continuam a regra0050/52. Auditorias continuam sujeitas somente
a seus recortes já aprovados; este incremento não amplia o executor de12meses.

Mapper recusa Event opaco, exportação filtra raízes nulas e não expõe marker. Gate93
local/zero skips e0058 confirmados; sem certificação de cópias externas, backup,
fornecedor ou fiscal/reserva específica. Convergência/fechoT421–422 concluídos.


## US45 — auditoria manual e conclusão opaca (BASE234)

conversation/handoff é44ºpar do executor de12meses; assumed/closed já existentes
aceitam os witnesses opacos exatos dos dois fluxosUS44. Manual vivo canônico pode
receberhold desde o produtor, mas permanece protegido até cadastro efetivamente
retirado. Nenhuma espera desde a limpeza/hold/retry, mesmoaniversário do própriofato.

Retira sóAudit, conservaReceipt5/Key2/Hold10 e todosR5/Key4/Epoch/Event/CER mínimos;
semnova tabela/coluna/cópia/mapa/hash. JSON original exato/decodedkeysúnicas, autoria
histórica e witness próprios; outrasauditorias já retiradas não invalidam a prova.
Oldrecorded anteriorUS43/CER continua válido; ParentEnded exige conclusão noagora.
Holdoverdue protege até actualrelease.43origens e ramosvivosanteriores preservados.

71distintos aprovados/zero skips,0059dev/check/API/CLIaudit+cadastroreadonly/cold297FK;
T429–430 concluídos. D04/fiscal/reservasespecíficas/backup/FE/018G1 continuam fora.

US45fechada após150b939; corretivaFR3865fa9189 somou17provasfocaisàbase71. Gatefinal
88distintos=62PG/HTTP+7unit+9APIcomfakes+10arquitetura, zero skips. SQL0059/minimos
preservados; GETPOSTnotificaçõesrevalidamJWT apósTenantwait. IMP017parcial.


## US46 — notificação dirigida lida depoisclose (BASE236)

Uma leitura comprovada atéavaliação, nosmesmosdoisfluxos simples, habilita o conjunto
US43 mesmo apósclose oudia180. Não cria novaatividade ouTTL; antesread/Nfutura ou
divergente e demaisimpedimentos protegemtudo. Somente Sourcefunction muda limite de
N.read, mantendo todosoutros fatos/guards/escopos.

R5cincoUUIDs/Key4/Epoch/Event/Erasure14 e contadoressemnewfield/clockcopy; fluxosUS44/45
continuam válidos. M/I/H/N/reason saem juntos, semcópiaPayload/mapeamento extra. Caso
real leu no dia187 e retirou na próximaavaliação, Epoch.last_activity aindaéclose.
41PG/HTTP distintos aprovados, arquitetura10anteriorreutilizada e não recontada;
0060dev/check/API/3CLIreadonly/297FKcold. T438–439 concluídos; D04/fiscal/reservas
específicas/backup/FE/018G1/IMP017parcial preservados.


## US47 — atendimento devolvido à IA, BASE238

Mesmas cópias do inventário US43/46: mensagens, notas, payload/hash de entrada, motivo/
resumo do encaminhamento, motivo repetido no evento e notificação dirigida lida. O
novo fluxo resolve o encaminhamento na devolução e encerra depois em IA. Retirada
conjunta aos180dias da atividade de negócio, seguida de retirada cadastral explícita;
quatro fatos mínimos opacos e contagem original de cinco. Auditorias seguem12meses de
cada fato. O recibo conserva cinco UUIDs e não recebe dados pessoais ou instante de leitura.
Impedimentos e origens desconhecidas continuam preservados. Core060d8a0/gate58 aprovado,
convergência pendente; nenhuma eliminação externa ou retenção específica certificada.


## US48 — assunção por outro membro, BASE240

Mesmas cópias US43/46/47: mensagens, notas, entrada, motivo/resumo, motivo duplicado
no evento e notificação original dirigida/lida. A identidade de quem assume pode
diferir do destinatário; o destinatário da notificação continua o original e só ele
pode lê-la pela operação autorizada. Conteúdo180dias→cadastro3/4testemunhos/count4/5
→auditoria12meses por fato. Nenhuma cópia de leitura, papel atual ou dados pessoais
no comprovante mínimo. Impedimentos e fontes desconhecidas preservados. Core6607c89/
gate43 aprovado, convergência pendente; nada externo ou fiscal específico certificado.


## US49 — manual sem alvo e notificação própria, BASE242

Mesmas cópias US43/46–48: mensagens, notas, entrada, motivo/resumo, motivo duplicado e
única notificação interna original lida. O alvo do encaminhamento fica ausente, mas
o destinatário real é comprovado na notificação; equipe atual ou responsável pelo
atendimento não substituem esse fato. Conteúdo180dias→CER2/3/4testemunhos/count3/4/5→
auditoria12meses própria, sem novos dados na evidência mínima. Nextra por inbound ou
mudança de equipe conserva conteúdo/cadastro. AuditHold/Receipt legítimos anteriores
permanecem válidos, com auditoria protegida atéCER. Core5e7c1ca/gate58 aprovado,
convergência pendente; nenhuma conservação específica ou eliminação externa certificada.


## US50 — aviso original unread de atendimento terminal, BASE244

Mesmas cópias US43–49: mensagens, notas, entrada, motivo/resumo, motivo duplicado e
notificação interna original. A notificação pode continuar unread/readAtNULL, com
updated=created, quando o atendimento conhecido está fechado e o encaminhamento
resolvido. Aplicam-se180dias desde a última atividade de negócio; nenhum mark-read,
clock, autor de leitura ou readflag é inventado. Única notificação dirigida ou sem
alvo, nos três históricos; extras, efeitos, fontes incertas e impedimentos preservados.
Mínimos/cadastro/auditoria12meses intactos. Core6f1b539/gate62 aprovado, convergência
pendente; nenhuma conservação específica ou eliminação externa certificada.


US51 planejadaR98: nenhum novo campo pessoal/cópia/clock/readflag. R5cincoUUIDsporN,
PKnotification/3índices semconteúdo; mesmaH/E/Epoch/keysN+1. DoishelpersSQLepuros de prova,
8backupsfunctionais, nenhuma escrita de dados emmaintenance. Grupooriginal2..100, mesmas
cópias180dias/cadastro/audit12mo. Avisos posteriores/unknown/proteções mantidos. Sem0065.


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


US52planejadaR99:nenhum novodado/cópia/helper/model/runtime;1OIDbackupSource, mesmasN
2..100/M/Ijáexistentescomo origemantespurge. Nada da origemé copiadoaoR5cincoUUIDs.
Mesmo180business/CER/Audit12mo, janelaHresolved ecanonicalpayloadsemnovamapaRoot/hash.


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


US53planejadaR100:coordenação3cycles/0copiaspersistidas/novodadopessoal ouTTL. Cursors
RAMreprFalse/semserializar, saídasócontagensporstage/errogenérico; logsformatterallowlist
existente. Nopurgafísica/LLM/backup/autorunweb/deploy; mesmasfontesestritaselegíveis.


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


US54planejadaR101: mesmascópias/sources180business eAudit12mo. Maisfatos técnicos
existentesT/Reopen preservadoscomotestemunhas2..NsemguestRootIDs(reasonHredact/RootNULL/
markerEpochown), nenhumcampodadoPII/flagHistory/readClock/hashnovo. Redutorpuro/rawhelper
sóvalorestransitórios deEventtyped. R5porN5UUIDs/EpochCERminimosiguais/100control100Ncap.
Outrasfontes/ambiguidade/policiesexternaspreservadas;nenhumfuncionamentous54presumido.


## US54 — cópias do histórico manual completo

O primeiro corte H agora cobre vários encaminhamentos manuais, assunções, reassunções,
transferências com H ativa e reaberturas cujo novo modo é IA, até 100 controles e 100
notificações por conversa. O produtor de transferência já registrava corretamente a
notificação com conversa, relógio do evento, H nulo e deduplicação própria; permaneceu
inalterado. O alvo original de H não passa a ser o novo assignee da conversa.

A retirada aos 180 dias remove as mensagens/inbox nas regras anteriores e todas as
notificações e razões/resumos dos H comprovados. O recibo de cada N conserva somente
seus cinco UUIDs. Cada H usa o corte de processamento de seu primeiro resolvedor, sem
inferir ordem para relógios empatados. O CER reancora controles únicos 2..N, sem duplicar
um evento por notificação. Auditoria T e H posterior conserva apenas o fato permitido,
com recibos existentes e observações antigas estáveis; o conteúdo não é copiado para
a prova. Alterar papel atual não invalida autoria histórica comprovada.

História automática, transferência sem H, reabertura em espera humana, cortes H
anteriores, relógios/vínculos ambíguos, orçamento excedido, reservas, captura, exportação,
holds e referências pendentes mantêm a proteção integral. Outbox de qualquer controle
T/reabertura bloqueia também após a retirada de conteúdo. Não há nova política fiscal,
prorrogação inventada ou certificação de backups/provedor. [R101](contracts/manual-handoff-history-retention.md),
BASE252/gate88 aprovado; convergência `2c015fa` e fecho US54 concluídos, IMP-017 parcial.


US55 planejada R102: nenhuma nova cópia pessoal. Coordena retirada lógica já elegível
e purga local dos originais já autorizados, com mesmos30dias/impedimentos/provas.
Cursorsvoláteis não serializados; resultados sócontagens e erros minimizados. Sem nova
origem, conteúdo, mapa de IDs, leaseglobal ouefeito remoto. Statusnãoacessa arquivos.


## US55 — retirada e limpeza local coordenadas

A operação explícita coordena a retirada lógica já elegível e a purga de originais
locais com autorização confirmada, mantendo os mesmos 30 dias e impedimentos. Conteúdo,
versões, chunks, vetores e manifestos continuam sob os critérios existentes. A segunda
etapa remove bytes locais e confirma recibos pelos mecanismos atuais, fora de transação
SQL durante I/O. Falha lógica não autoriza purgar originais novos daquele documento;
pendências independentes antes autorizadas podem avançar. Falha após unlink conserva
pending e count0 até confirmação, sem regenerar conteúdo.

Nenhuma cópia pessoal ou mapa novo foi criado. Progresso por etapa é volátil, não
exportado; stdout contém somente contagens. Status não instancia storage, e erros não
expõem arquivos, caminhos, cursores ou credenciais; logs usam a allowlist técnica atual.
Operações individuais, prazos, holds e leituras protegidas permanecem. Core `2b488f2`,
gate47 `5da645a`, BASE254; convergência `23fd76b` e fecho US55 concluídos, IMP-017 parcial.


US56planejadaR103:mesmascópias retiráveis, composede2+Hcuts completos com pelo menos
uma mensagem/nota atual por corte. Clocks recebidos/processados antigos sóporK/I/epoch
próprio concluído sempayload/hash, semcopiar/reconstruirPII. Testemunha ganhaownerúnico
porfaixa semcampo persistido/mapaRootnovo. H/N-only efonteauto/IA/dispatch foraescopo.


## US56 — cópias em cortes manuais sucessivos

As mesmas cópias elegíveis de H/N e conteúdo podem ser retiradas em dois ou mais
cortes completos da mesma conversa, cada um com mensagem ou nota nova. Notas sem
novo inbound bastam; ausência de nova Message permanece protegida fora deste recorte.
Clocks antigos são comprovados por Inbox/Key/epoch próprios já selados, sem recuperar
payload ou hash. Recibos e anti-replay anteriores ficam imutáveis; só as fontes atuais
entram no novo lote integral. Não há cópia pessoal, hash, campo ou mapa Root novo.

CER conserva controles únicos2..N com owner_epoch próprio e contagem original; epochs
apenas de notas não ganham falso testemunho. Fatos de auditoria mantêm seu relógio e
oldrecorded, mesmo quando já venceram antes do último corte. Não reinicia12meses.
Preservam-se180dias, holds sem auto-release vencido, reservas, capturas, exportações
e referências Outbox inclusive a H/N/T antigos. Core3ee2d40/gate593fb28,39execPASS0skip,
10arquiteturaUS55reutilizados, BASE256. Convergência `b50150d` e fecho US56 concluídos; outras fontes,
políticas específicas, cópias externas e gates comerciais permanecem separados.


US57planejadaR104: retirarHNsemnovatextoouInbox apósprovaantiga,semforçarnota. Mesmas
cópias/180dias/12meses; nenhumdadoPII/mapa/hashnovo. FlagtrabalhosóRAM, countersatuais.
Zero não criaMessage/Key/Inbox, precisaH/NSourceinteira/ownR5/ownerEvent e provaoldI.
Conservação específica/backupscópiasexternas/D04/FE/018G1 eIA/dispatch não ampliados.


## US57 — retirada de lote manual sem texto novo

Encaminhamento e avisos novos podem ser retirados após180dias da atividade própria,
mesmo sem Message/nota nova, quando há corte anterior com conteúdo comprovado. Nenhuma
nota artificial, reconstrução de texto, Inbox/Key ou cópia pessoal é criada. O lote
zero exige Source inteira e R5 terminal próprio; os recibos e relógios antigos não
viram autorização para fonte nova. Notas e corte positivo posterior conservam limites.

FlagSnapshotvolátil não é persistida ou exportada. Contagens atuais incluem o trabalho
novo e confirmam somente apósCOMMIT; retry não duplica recibo. Cada Event2..N mantém
owner único no CER; zero conta comoepoch e não como mensagem. Mesmos12meses porfato,
oldrecorded e proteções vigentes/180dias, sem autorizarcópiasexternas oufontesIA/dispatch.
Core89d5c2d/gated2a91af/57executadosPASS0skip/BASE258, convergência `3329844` e fecho US57 concluídos.


US58implementadaR105: input/resultT30dias jáminimizados; agoraconteúdoM/Inbox180dias pode
avançar no cancelcontext_changedsem efeito. Helpernão guardaourecuperatexto/hash, K/I
seladoscomprovamorigem; Scope/Root/Contact/recibotécnico persistem eCERprotegido. Mesma
coorteuniversal/holds/clock explícito/semnovaPII. RuntimeFakeéprova degeração sintética,
PGChroma/worker/controlemostramintegração, nãoprovadorreal/cópiaexterna oudescartefiscal.


US58/R105/BASE260: input/result30dias jáminimizados + cancelcontext_changed/zeroefeito/
próprioOutboxterminalcancelled permitem somente retirar M/Inbox180dias. K e Inbox
apontam mesmoEpoch concluído; receiptT/id/Scope10keys/uso/auditoria/Outbox e três
cadastros permanecem, CER0050 ainda protegido. Sem novoPII/hash/mapa/TTL/cópiaexterna;
helperprova origem antes ou depois sem reconstruir texto. Coorte incerta/replied/
hand-off/pedidos/holds/reservas/exportações permanecem protegidos. Convergência `258d98f` e fechoUS58
concluídos;43testesexecutados locais não validam provedor/produção/backups.

FechoUS58 confirmado após convergência `258d98f`; próximo próprioSpecKit, IMP017parcial.


US59implementadaR106: apóscoorteterminalminimizada/conteúdoretirado/CERadmitido, retirar
Root/Contact/CI e APENASRoot/ContactdoT/Scope, preservandooito campos técnicos/ID/marcos/
usage/audit/releasedHold/replay. Sem novaPII/cópia/hash/mapa/contador; O járeancoraCER
pelo0050existente. Active/overdue/unknown/effects/reservaexport continuamprotegidos,
releasedreplaysemnovofato. Nenhum0071/DB/códigoantes tasks/analyze. D04eexternasmantidos.


US59/BASE262/corec273ce2: dadoscadastrais saem somente apósconteúdo járetirado/coorte
cancelcontext_changedminimizada semefeitos/180dias/semimpedimentos. APENASRootT e
ScopeRootContact saem da mesmaT; oitochaves técnicas/id/versões/marcas/uso/Hliberado/
audit/OOprovas permanecem sem novoPII/hash/mapa. NovoSIDcria contextoindependente;
velhoreplay0efeitos/cadastro, GET404/listomiteopaq eHoldnovoDenied. Releasedreplay
adminownproof≤as_of retorna primeiroliberadorsem novo fato mesmoReviewpast/Userdisabled.
Sourcefuture/unknown/holdreservaexport protegem; late200→201não reiniciaTTL. Gate42,
convergência `f62ebb2` e fechoUS59 concluídos, IMP017parcial/integraçõesexternasnão validadas.

FechoUS59 apósconvergência `f62ebb2` confirmada; IMP017parcial/próximo próprioSpecKit.


## US60 — conteúdo original após resposta automática entregue/lida

BASE264/corefb97501: duasMessages (entrada+saída) eDremovidos no próprioEpoch, Ientrada
selado{}-hashNULL; Tjáinput/result30minimizado comsnapshots/answer/tokens/sourcesNULL.
Prazo180desdeúltimaatividadebusiness/OOsend/CBreceivedprocessed real; limpeza30tardia
200nãoresetaTTL. PermanecemT/id/Scope10/2markers/reason/versions/usage eRoot/Contact/CI,
R10campos/DK/K/E/OO/CBmínimos existentes. SemnovaPII/hash/mapa/discriminadorpersistido.
Knownmodel_reply/policy_reply/model_availabilityread-only apenas; pedido/handoff,
accepted/incerto/failed/cancelled/unknownorigins eoutrascapturas continuamprotegidos.
Callbacklegítimotardioantesretirada contaatividade; apósretirada replayvalidadoTo/SID
éinertosemnovaInbox/readalteração. JWTatualconsultaestadoregistradosemanswer/sources.
Gate41PASS0skip; CER/ToapósCER/backups/cópiasexternas/fiscalfinanceiro-reservasespecíficas/
D04/FE/018G1 continuamabertos, não declararIMP017inteiroconcluído.


## US61 — falha/cancelamento comprovados, sem confirmação fabricada

BASE266/core98b2e0e preserva10camposRexistentes eSID/statusNULLreais, semnovoid/hash/mapa.
CancelNoPOST não temSID/status do provedor;typedreject guarda failedsemSID;CBnegativo
possuiSIDreal/statusfailed-cancelled. Dadosoriginaisinput-output/Dsaem no mesmoEpoch,
Isealed;Tjáduasmin30semanswer/snapshots/tokens/sources. Prazo180businesstransportereal,
não limpeza. OOpermanececancelled(préPOST)ouprocessed(reject/CB),JSON7callbackmínimo
existente; errorcodeDantesretirada precisaINT4witnessconsensual, nenhumcódigonovo emR.
Incerto/unknown/CBcontraditório/futuro/OOmalformado protege. NoSIDretired nãoaceita
SIDtardio nemcallbackcomSID; SIDretired validaTo/From e fazno-op. Cadastro/T/Scope10
continua, semliberarCER/ToapósCER/fiscalfinanceiroreservas/backups/FE/018G1/D04.


## US62 — auditoria vencida após coorte cancelada opaca

BASE268/coref5a708c: sóAuditEventspróprias elegíveis saem, mesmosAuditKeys/Rmínimos do
executor38;T/Scope8/2markers/Hliberado/CER/K/I/E/O/uso/generation não mudam. MinAudit2
stringsflags, Hcreate5strings-reviewUTC/Hrelease2strings-operação, semnovoidPII/hash/mapa.
12calendarUTCmonthsdesdeCadaOccurredAt: nãoCER/release/purge. Siblingnãoétestemunha
obrigatória, apagarmuitas/coorte2T nãoinvalidaParent. Canonicalorigem antesCER permits
AuditHoldRRecordedAtold eParentEndedguardanova eliminação, reviewvencidanãoexpiraHold.
DownrecusaqualquerAuditReceipt/AuditHold/retiredKeypois categoria não éretida. Demais
Tcomefeito/outracausa/auditsnão-provadas/D04/fiscalfinanceiroreservas/backups/FE/018G1/
ToapósCERmantidos.18executadosPASS/10archreusados.

## US63 — cadastro depois da retirada do conteúdo de resposta

Nas respostas do modelo, de política ou de indisponibilidade, o cancelamento antes da tentativa de envio ou a rejeição definitiva sem SID permite remover o cadastro quando os prazos de conteúdo já venceram e toda a coorte é elegível. A prova cobre 30 dias para os textos de IA e 180 dias para o conteúdo da conversa. O recibo técnico conserva nove campos com o vínculo à conversa vazio. O comprovante cadastral e a auditoria canônica de fila permanecem. Uma retenção ativa, uma tentativa de resultado incerto ou uma resposta com SID preservam o cadastro. [Contrato](contracts/no-sid-reply-erasure.md) e [limite para o aceite do pacote](aceite-roadmap.md).
