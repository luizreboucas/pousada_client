# Modelo inicial de dados da aplicação

Versão: 0.9
Origem:30 de outubro de2026; inclui o modelo implementado e verificado de ingestão de IMP-011.
Base funcional: [REQUIREMENTS.md](REQUIREMENTS.md). Arquitetura: [DESIGN.md](DESIGN.md).
Modelo verificado em `0080_closure_handoff_erasure`. As revisões 0076–0080 vinculam a retirada antecipada ao encerramento nos recibos de conversa, cadastro e conhecimento. No encaminhamento resolvido com cadastro retirado, a referência de conversa do fato técnico passa a nula. O SID do despacho permanece disponível para autenticar o aviso tardio. [Aceite local e evidências](../SDD/specs/017-data-lifecycle/aceite-roadmap.md).

## 1. Visão do armazenamento

A proposta utiliza três componentes com responsabilidades distintas:

| Componente | Proposta | Responsabilidade |
| --- | --- | --- |
| Banco relacional | PostgreSQL | Empresas, usuários, assinatura, canais, conversas, regras, documentos, versões, reservas, pagamentos e auditoria. |
| Banco vetorial | **ChromaDB, preferencialmente** | Embeddings dos trechos dos documentos e metadados necessários à busca semântica. |
| Armazenamento de arquivos | Volume local privado no IMP-006; serviço de objetos pode ser adaptado depois | Arquivos originais, imagens e anexos; o banco guarda referências e permissões. |

**Diretriz confirmada:** o envio de um documento deve iniciar automaticamente sua transformação em embeddings. Não será necessário clicar em “gerar embeddings”. Extração, divisão em trechos e indexação começam assim que o arquivo estiver disponível para processamento; arquivos grandes podem continuar em segundo plano, com progresso e falhas visíveis.

Gerar embeddings e publicar conhecimento são estados diferentes. O processamento automático independe de revisão humana. A regra de publicação do `REQUIREMENTS.md` continua válida: somente conteúdo autorizado e vigente pode orientar o atendimento real. Publicação automática após indexação é uma política que ainda pode ser definida.

PostgreSQL está definido para os dados transacionais, com SQLAlchemy e Alembic. ChromaDB é a preferência para os vetores; **pgvector permanece como alternativa**. O modelo lógico abaixo mantém a associação entre documentos e vetores sem obrigar que os embeddings sejam colunas no banco relacional.

## 2. Convenções

### 2.1. Campos comuns

Salvo indicação contrária, todas as tabelas possuem:

| Campo | Tipo proposto | Regra |
| --- | --- | --- |
| `id` | `uuid` | Chave primária. |
| `created_at` | `timestamptz` | Momento de criação. |
| `updated_at` | `timestamptz` | Última alteração; pode ser omitido em eventos imutáveis. |

Todas as tabelas de negócio pertencentes a uma empresa possuem `tenant_id uuid NOT NULL` e FK para `tenants.id`. Em geral também possuem `UNIQUE (tenant_id, id)` para FKs compostas; tabelas com chave natural ou composta, como `property_profiles` e `tenant_branding`, usam as chaves descritas em suas seções. As tabelas explicitamente globais e a raiz `tenants` não recebem esse campo. `integration_events` tem a exceção de resolução inicial descrita na sua seção.

Nas listas de campos, `?` indica campo opcional. Os demais são obrigatórios, exceto quando uma condição de estado for descrita. `FK` significa chave estrangeira; `UQ` significa unicidade. Os estados apresentados como enum são os valores persistidos; a interface deve apresentar rótulos em português.

### 2.2. Referências e tipos

- Uma FK entre tabelas de tenants deve incluir **`(tenant_id, objeto_id)`**, referenciando `(tenant_id, id)`. Uma FK apenas para o UUID não impede associar objetos de empresas diferentes.
- Referências a responsáveis da empresa usam `membership_id`, não apenas `user_id`: a pessoa deve ter vínculo com aquele tenant.
- Valores financeiros usam `bigint` em unidades mínimas da moeda, com `currency char(3)`. Para BRL, `12500` representa R$ 125,00. Não usar ponto flutuante para dinheiro.
- Custos estimados de IA podem usar `numeric(20,8)`, pois são mais fracionados do que uma cobrança ao cliente.
- Instantes usam `timestamptz`; datas de hospedagem usam `date`. A unidade mantém seu fuso horário para interpretação de datas e horários.
- `jsonb` serve para configurações extensíveis, snapshots e metadados personalizados. Vínculos, estados, valores e campos filtrados com frequência ficam em colunas próprias.
- Eventos e snapshots históricos são imutáveis. Não aplicar exclusão em cascata a históricos financeiros e reservas.
- Credenciais de provedores são referências a segredos protegidos, não tokens expostos em JSON, logs ou respostas da API.

## 3. Relações centrais

O diagrama mostra o núcleo; tabelas auxiliares estão descritas adiante.

```mermaid
erDiagram
    users ||--o{ memberships : participa
    tenants ||--|{ memberships : possui
    tenants ||--o{ properties : opera
    properties ||--o| property_profiles : descreve
    tenants ||--o{ subscriptions : contrata
    plans ||--o{ plan_prices : oferece
    plan_prices ||--o{ subscriptions : precifica
    tenants ||--o{ channels : conecta
    channels ||--o{ channel_connections : historico
    tenants ||--o{ contacts : atende
    contacts ||--o{ contact_identities : identifica
    channels ||--o{ contact_identities : contextualiza
    contact_identities ||--o| conversations : origina
    conversations ||--o{ messages : contem
    messages ||--o{ message_attachments : associa
    files |o--o{ message_attachments : armazena
    conversations ||--o{ conversation_events : registra
    conversations ||--o{ conversation_handoffs : encaminha
    conversations ||--o{ conversation_notifications : notifica
    tenants ||--o| conversation_policies : configura
    agents ||--|{ agent_versions : versiona
    agent_versions ||--o{ agent_runs : executa
    conversations |o--o{ agent_runs : contextualiza
    agent_runs |o--o{ tool_executions : solicita
    agent_runs ||--o{ run_sources : fundamenta
    documents ||--|{ document_versions : versiona
    document_versions ||--o{ document_chunks : divide
    document_chunks ||--o{ vector_records : indexa
    vector_indexes ||--o{ vector_records : organiza
    embedding_profiles ||--o{ vector_indexes : configura
    document_chunks |o--o{ run_sources : referencia
    properties ||--o{ resource_types : classifica
    resource_types ||--o{ resources : agrupa
    properties ||--o{ resources : disponibiliza
    properties ||--o{ services : oferece
    resource_types ||--o{ rate_rules : precifica
    services ||--o{ rate_rules : precifica
    properties ||--o{ catalog_policies : define
    properties ||--o{ commercial_media : publica
    files ||--o{ commercial_media : referencia
    contacts ||--o{ reservation_requests : solicita
    contacts ||--o{ bookings : contrata
    bookings ||--|{ booking_items : contem
    booking_items |o--o{ resource_allocations : ocupa
    resources ||--o{ resource_allocations : agenda
    bookings |o--o{ charges : cobra
    merchant_accounts ||--o{ charges : recebe
    charges ||--o{ payment_attempts : processa
    payment_attempts ||--o{ refunds : reembolsa
```

## 4. Empresas, identidade e acesso

### `tenants`

Empresa contratante; não representa um hóspede nem um usuário.

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `name`, `slug` | `text` | Nome e identificador público; `slug` é UQ global. |
| `status` | `text` | `onboarding`, `active`, `suspended`, `closing`, `closed`. Situação administrativa, separada da assinatura; closing exige cutoff UTC. |
| `automation_not_before` | `timestamptz?` | Limite UTC persistido por confirmação/desistência; nova intenção deve ser estritamente posterior. |
| `pilot_access_enabled` | `boolean` | Proposta para concessão administrativa explícita de acesso ao piloto; padrão falso, alteração restrita à administração e auditada. |
| `pilot_access_granted_at`, `pilot_access_granted_by` | `timestamptz?`, `text?` | Data e autoria da concessão administrativa inicial; o seed preserva esse registro em repetições. Auditoria transversal é ampliada no IMP-005. |
| `trial_started_at`, `trial_ends_at` | `timestamptz?` | Histórico único do período de experimentação. |
| `trial_plan_id`, `trial_policy_snapshot` | `uuid? FK plans`, `jsonb?` | Plano, recursos, limites e política aplicáveis à experimentação. Obrigatórios quando ela iniciar. |
| `onboarding_state` | `jsonb` | Etapas concluídas e pendências. |
| `settings` | `jsonb` | Preferências gerais, sem segredos. |
| `closed_at` | `timestamptz?` | Encerramento solicitado ou efetivado. |

O tenant é a raiz do isolamento. No piloto, a concessão administrativa e o status ativo permitem operação sem assinatura e com campos de trial nulos. A avaliação do direito de uso fica centralizada; usuários do tenant não podem alterar sua própria concessão de piloto. Trial comercial começa apenas na entrega correspondente e não é recriado ao trocar de plano ou reconectar canais.

### `users` — global

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `auth_subject` | `text?` | Identificador UQ de eventual provedor externo. A autenticação local usa credentials.user_id e mantém este campo nulo. |
| `name`, `email` | `text` | Identificação da pessoa; email normalizado é UQ. |
| `email_verified_at` | `timestamptz?` | Confirmação do contato. |
| `status` | `text` | `active`, `disabled`. |
| `platform_role` | `text?` | Papel administrativo na plataforma; não libera automaticamente dados dos tenants. |
| `auth_version` | `bigint` (>= 0) | Versão atual de autenticação; incrementada atomicamente para revogar todos os JWTs emitidos anteriormente. |

A autenticação atual usa Argon2id e JWT stateless com `users.auth_version` para revogação imediata. `credentials` guarda user_id/password_hash/updated_at; `action_tokens` guarda usuário, finalidade, hash, prazo e consumo/revogação. Tokens raw, JWTs e senhas nunca são persistidos. A migration 0004 remove `sessions` e adiciona `auth_version` não negativo; a migration 0003 permanece como histórico. Ver [DECISIONS.md](DECISIONS.md) e as notas atuais de substituição na feature SDD IMP-004.

### `memberships`

Vínculo entre uma pessoa e uma empresa.

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `user_id` | `uuid FK users` | Pessoa vinculada. |
| `role` | `text` | `owner`, `manager`, `attendant`, `finance`. |
| `status` | `text` | `active`, `disabled`. |
| `permission_overrides` | `jsonb` | Ajustes validados sobre um catálogo fixo de permissões. |
| `notification_preferences` | `jsonb` | Canais e contatos verificados para avisos. |

UQ `(tenant_id, user_id)`. Proposta inicial: um proprietário ativo por tenant, protegido por índice único parcial. Garantir **ao menos um** proprietário requer validação transacional na criação, transferência e desativação; o índice sozinho só garante o máximo.

### `invitations`

Campos: `email text`, `role text`, `token_hash text UQ`, `invited_by_membership_id uuid FK memberships` (referência composta com tenant), `expires_at timestamptz`, `accepted_at timestamptz?`, `revoked_at timestamptz?`, `accepted_by_user_id uuid? FK users`. O token em claro não é persistido. O aceite cria ou reativa o vínculo de forma idempotente.

### `properties`

Unidade operada pelo tenant. Uma empresa pode possuir uma ou mais pousadas/unidades desde a primeira entrega. Não criar restrição de unicidade que limite a uma unidade por tenant. O primeiro cliente possui uma pousada.

Campos: `name text`, `slug text`, `timezone text`, `status text`.

UQ `(tenant_id, slug)` para identidade estável do provisionamento, sem derivar silenciosamente do nome. Dados comerciais ficam em `property_profiles`; nome e fuso horário permanecem em `properties`.

### `property_profiles`

Perfil comercial da pousada já provisionada. Não cadastra tenant nem cria pousada.

Campos: `tenant_id uuid`, `property_id uuid`, `description text`, `address text`, `latitude numeric?`, `longitude numeric?`, `phone text`, `email text`, `website text`, `opening_hours text`, `amenities jsonb`, `version integer`, `updated_by_membership_id uuid`, `updated_at timestamptz`.

Chave primária `(tenant_id, property_id)` e FKs compostas para pousada e autor. Coordenadas são `Decimal`, opcionais em par, finitas, limitadas a latitude `[-90, 90]` e longitude `[-180, 180]`, com até sete casas decimais. `amenities` contém até 64 fatos `AmenityFact(name, status)`, com nomes únicos sem diferenciar maiúsculas/minúsculas; o estado é `available`, `future` ou `unavailable`. A ausência de linha representa perfil vazio na versão 0; salvar cria uma linha com versão positiva, autor e data. O salvamento também atualiza `properties.name` e `properties.timezone` na mesma transação. `id`, `tenant_id`, `slug` e `status` da pousada não mudam.

### `tenant_data_requests` — implementado em0026

Comprovante de intenção no módulo tenancy. Campos:`id uuid PK`,`tenant_id uuid`,
`kind varchar(16)` (`export`/`closure`),`requested_by_membership_id uuid`,
`status varchar(24)`(somente `awaiting_policy`),`created_at timestamptz UTC`;todos NOT NULL.
UQ(tenant_id,id),UQ(tenant_id,kind),FKtenant→tenants eFKtenant/solicitante→memberships,
ambasRESTRICT. CHECKs limitam kind/status;sem payload pessoal,downloadtoken ou prazo presumido.

Um pedido de cada tipo por tenant neste recorte;replay preserva id/ator/data. Autorização
atual e locktenant precedem consulta/dedup;pedido/audit são atômicos. Novo proprietário
pode consultar,antigo perde permissão. Nenhum port de atualização/descarte,worker ou
concessão de suporte é fornecido. Downgrade recusa linhas antes de drop. Estado legado
será evoluído nos fluxos de execução conforme [DATA_POLICY.md](DATA_POLICY.md);não inferir
que aprovação da política já executa exportação/encerramento. [Modelo017](../SDD/specs/017-data-lifecycle/data-model.md).

### `support_operators` — implementado em0027

Cadastro explícito da plataforma:`user_id uuid PK/FKusers RESTRICT`,`enabled boolean`,
`revision integer>=1`,`updated_at timestamptz UTC`;todosNOTNULL. AdminCLI confiável usa
userrowlock para serializar inclusive criação de roster ainda ausente. Não concede acesso
a tenant;Userativo/verificado/JWTpróprio e concessão válida continuam necessários.
Mudança de enabled incrementarevision;replay não incrementa nem duplica audit.

### `support_grants` — implementado em0027, categorias ampliadas em0029/0030/0031/0032/0033

Campos:`id uuid PK`,`tenant_id`,`property_id`,`operator_user_id`,`operator_revision>=1`,
`client_request_key uuid`,`scope varchar(32)` (`property_profile`, `property_catalog`,
`property_reservations`, `property_knowledge`, `property_channels`, `property_conversations`),
`granted_by_membership_id`,`created_at`,`expires_at`,`revoked_at?`,`revoked_by_membership_id?`.
UUIDs/datasobrigatórios exceto o par de revogação. UQtenant/id eUQtenant/key;FKtenant,
FKtenant/property,FKtenant/autor,FKtenant/revoker eFKoperator→support_operators,RESTRICT.
CHECK0<TTL<=2h,scopeexato epar de revogação completo/data>=criação. Trigger
`protect_support_grant_receipt` impede alterar facts ou desfazer/reatribuir revogação.

Validade de leitura:`created<=now<expires`,semrevogação,operadorhabilitado/revisionigual,
usuário ativo/verificado e tenant/pousada ativos/habilitados. Statuspúblico deriva dessas
verificações;grant não é token de download. Tenantlock/userrowlock cercam leitura/revogação/
roster;auditoria de consultas não copia texto do perfil/cadastro. Não há cascade/descarte
deste histórico. Migration0029 troca somente CHECK de categoria;downgrade para0028 recusa
qualquer grantcatálogo antesDDL,mesmo revogado,conservando perfis. Downgrade0027 recusa
linhas em qualquer uma das duas tabelas antes deDDL. Leitura de catálogo usa tabelas
existentes sem cópia:tipo de recurso/recurso/serviço individual por tenant/pousada/ID.
[Modelo017](../SDD/specs/017-data-lifecycle/data-model.md),
[contrato](../SDD/specs/017-data-lifecycle/contracts/support.md).
[Contrato de catálogo](../SDD/specs/017-data-lifecycle/contracts/support-catalog.md).

Migration0030 amplia CHECK para property_reservations. Downgrade para0029 recusa
qualquer grantreservas,inclusive revogado/expirado;sem eles conserva perfil/catálogo.
Sem tabela nova ou cópia de conteúdo. Solicitações/reservas são lidas pelos próprios
repos com tenant/property/id;itens somente da revisão atual. Fonte bruta de termos e
comunicações não compõem a projeção de suporte. Audit registra IDs/tipo/epoch.
[Contrato de reservas](../SDD/specs/017-data-lifecycle/contracts/support-reservations.md).

Migration0031 amplia somente o CHECK para property_knowledge. Downgrade para0030 recusa
qualquer recibo dessa categoria, inclusive revogado/expirado; sem eles preserva as três
categorias anteriores. Sem nova tabela ou cópia de conteúdo. knowledge lê documento e
versão existentes, com documento não excluído e scope.property_id explícito da versão.
Auditoria armazena IDs de documento/versão/pousada/grant/epoch, sem texto ou metadados.
[Contrato de conhecimento](../SDD/specs/017-data-lifecycle/contracts/support-knowledge.md).

Migration0032 amplia somente CHECK para property_channels. Downgrade para0031 recusa
qualquer recibo da categoria, inclusive revogado/expirado; sem eles preserva as quatro
categorias anteriores. Sem nova tabela/cópia de conteúdo. channels lê cadastro e última
conexão do ambiente da aplicação sob lock/refresh. Projeção pura exclui referências de
segredos/identificadores privados antes de sair do dono; nada é persistido por esse DTO.
Audit armazena IDs de canal/conexão quando houver, sem nome/endereço/configuração.
[Contrato de canais](../SDD/specs/017-data-lifecycle/contracts/support-channels.md).

Migration0033 amplia somente CHECK para property_conversations. Downgrade para0032
recusa qualquer recibo da categoria antesDDL; sem eles conserva as cinco anteriores.
Nenhuma tabela/agregado principal novo. O vínculo conversations.channel_id→channels
imutável e a FKmessages tenant/channel/conversation fornecem origem; boolport público
do dono comprova property_id não nulo antes do conteúdo. Projeções removem referências
privadas de fornecedor/mídia antes da fronteira, sem snapshot persistente ou expansão.
Audit support_conversation_read guarda IDs/item_kind, sem body ou dados de contato.
[Contrato de conversas](../SDD/specs/017-data-lifecycle/contracts/support-conversations.md).

### Relatório preparatório de encerramento — sem nova persistência

US11 usa somente estados existentes de reservation_requests/bookings,messages e
agent_runs/agent_turns. Cada dono fornece três sinais booleanos porEXISTS scopedtenant;
relatórioDTO contém tenant_id/assessed_at e os três grupos. Não cria tabela,comprovante,
snapshot,estado de encerramento ou audit de ação. US11 não alterou o head0033;relatório não é
quitação ou autorização. [Contrato](../SDD/specs/017-data-lifecycle/contracts/closure-readiness.md).

### Observações dos prazos de IA — sem nova persistência

US13 deriva seis bools por AgentRetentionReader do dono agents, em uma consulta scopedtenant.
ExecutionRetentionFacts(input_due,result_due,unresolved_due) e AgentRetentionFacts agrupam
simulations/attendance sem carregar conteúdo. Marco de entrada:agent_runs.started_at e
agent_turns.created_at;marco de resultado:finished_at existente;limite30diasUTC inclusivo.
Running e prepared/generating/uncertain antigos são pendências,sem inferir término por prazo.
O DTO inclui somente tenant_id,assessed_at,retention_days30 e os seis bools. Não grava
snapshot/audit/job ou campo de descarte,nem altera tabelas existentes;head0034 preservado.
[Contrato](../SDD/specs/017-data-lifecycle/contracts/ai-retention-readiness.md).

### `tenant_closures` — implementado em0034

Recibo de consentimento: id/tenant_id/client_request_key, confirmed_by_user_id,
confirmed_by_membership_id, auth_version>=0, human_reviewed=true, confirmed_at/grace_until,
withdrawn_at/withdrawn_by_membership_id opcionais pareados. Datas UTC, grace_until exatamente
720 horas após confirmação, confirmed_at<=withdrawn_at<grace_until. PK id, UQ(tenant,id),
UQ(tenant,key), índice único parcial por tenant enquanto withdrawn_at IS NULL. FKs RESTRICT
para tenant/user e pares tenant/membership; trigger protege fatos originais e desistência
irreversível. Status grace/withdrawn/awaiting_disposal é derivado, sem expurgo automático.

0034 amplia o CHECK de status de tenants e adiciona automation_not_before e CHECK closing
com cutoff obrigatório. Mappers usam reconstitute e o lifecycle map inclui TenantClosure.
O downgrade recusa qualquer recibo, cutoff ou estado closing antes de DDL. Nenhuma reserva,
assinatura, identidade global ou original é apagado pelo encerramento/desistência.
[Modelo](../SDD/specs/017-data-lifecycle/data-model.md) e
[contrato](../SDD/specs/017-data-lifecycle/contracts/closures.md).

### Exportação privada — quatro tabelas implementadas em0028

- `tenant_export_policies`: tenant como PK/FK, mode (`normal`,
  `commercial_suspension`, `security_hold`, `legal_hold`), revision>=1, reason_code e
  updated_at. Ausência significa normal/revision0; suspensão sem classificação não é exceção.
- `tenant_export_tokens`: id/tenant, usuário/membership, versões de autenticação/política,
  purpose, token_hash único, created_at/expires_at, consumo e vínculo job/artifact quando
  download. Provas até5min, tickets até24h; nunca persiste senha ou token bruto.
  Facts e consumo têm proteção contra alteração/reutilização.
- `tenant_exports`: id/tenant, client_request_key, confirmation_id, proprietário e epochs,
  evento outbox, created_at/deadline_at, status, attempt, artifact_id, ready_at/expires_at e
  failure_code sanitizado. UQtenant/key e confirmação; preparação até7dias, READY por7dias.
  FK composta deferred vincula artefato ao mesmo tenant/job/tentativa; triggers impedem
  alterar recibos, retroceder tentativas ou ressuscitar estados terminais.
- `tenant_export_artifacts`: id/tenant/job/attempt, storage_key UUID interno, created_at,
  status (`reserved`, `ready`, `purging`, `purged`), ready_at/expires_at, tamanho/hash e
  purged_at. UQs de tentativa/storage; FK composta tenant/job RESTRICT, sem ressurreição.

Lookup/update sempre scoped por tenant. FKs de autoria preservam vínculo à empresa,
sem CASCADE. Downgrade recusa qualquer dado em qualquer uma das quatro tabelas. Conteúdo
de negócio não é copiado para essas linhas; ZIP fica em root privado separado dos
originais e de `files`. Tombstones/locks de filesystem impedem escrita após descarte da
cópia. Expiração de cópias não é retenção/descarte do conteúdo de negócio.
[Modelo completo](../SDD/specs/017-data-lifecycle/data-model.md),
[contrato](../SDD/specs/017-data-lifecycle/contracts/export.md).

## 5. Planos, experimentação e assinatura

### `plans` — global

Campos: `code text UQ`, `name text`, `description text?`, `features jsonb`, `limits jsonb`, `status text`. Exemplo de limites: quantidade de usuários, canais, documentos e consumo de IA.

### `plan_prices` — global

Campos: `plan_id uuid FK plans`, `amount_minor bigint`, `currency char(3)`, `billing_interval text`, `provider_price_id text UQ`, `valid_from timestamptz`, `valid_until timestamptz?`, `status text`.

Preços usados em assinaturas não devem ser sobrescritos. Uma mudança comercial cria outro preço.

### `subscriptions`

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `plan_price_id` | `uuid FK plan_prices` | Plano e preço contratado. |
| `provider_customer_id` | `text` | Cliente SaaS no Stripe. |
| `provider_subscription_id` | `text?` | Assinatura externa, UQ no ambiente e conta do provedor. |
| `environment` | `text` | `test`, `live`. |
| `provider_status` | `text` | Estado informado pelo provedor. |
| `access_status` | `text` | `trial`, `active`, `grace`, `expired`, `suspended`, `ended`. |
| `access_until` | `timestamptz?` | Data efetiva do direito de uso. |
| `current_period_start`, `current_period_end` | `timestamptz?` | Ciclo corrente. |
| `cancel_at_period_end` | `boolean` | Cancelamento agendado. |
| `ended_at` | `timestamptz?` | Encerramento da assinatura. |
| `entitlements_snapshot` | `jsonb` | Recursos e limites efetivamente contratados. |

Pode haver histórico de várias assinaturas, mas apenas uma corrente por tenant e ambiente. O trial nasce em `tenants`; uma assinatura só é necessária quando houver relação com o provedor. Ausência de assinatura não reinicia nem impede reconhecer um trial válido.

O direito de uso é calculado centralmente, considerando primeiro a situação administrativa, depois a concessão explícita de piloto ou a condição comercial aplicável (trial vigente/assinatura corrente). Uma suspensão ou encerramento administrativo bloqueia a concessão de piloto e prevalece sobre uma assinatura paga. O snapshot do trial define os recursos sem exigir uma assinatura fictícia; a concessão de piloto não inicia trial nem exige registro em subscriptions.

### `saas_invoices`

Campos: `subscription_id uuid FK subscriptions`, `provider_invoice_id text`, `environment text`, `amount_due_minor bigint`, `amount_paid_minor bigint`, `currency char(3)`, `status text`, `due_at timestamptz?`, `paid_at timestamptz?`, `hosted_invoice_url text?`.

UQ `(environment, provider_invoice_id)` no contexto da conta Stripe da plataforma. Não utilizar esta tabela para cobranças de hóspedes.

## 6. Arquivos, canais e contatos

### `files`

Campos: `storage_key uuid UQ`, `original_name varchar(255)`, `mime_type varchar(120)`, `size_bytes bigint > 0`, `checksum char(64)` SHA-256, `purpose text`, `uploaded_by_membership_id uuid? FK memberships`, `status text`, `created_at timestamptz`, `deleted_at timestamptz?`.

`purpose`: `knowledge`, `commercial_media`, `message_attachment`, `brand_logo`. Arquivos usados em catálogo precisam de finalidade `commercial_media` e estado `ready`. O arquivo é privado; `storage_key` não é uma URL pública. Usos múltiplos devem manter referências explícitas antes de remover o objeto físico.

UQ `(tenant_id, id)` e FK composta `(tenant_id, uploaded_by_membership_id)` preservam o tenant quando há autor; `ready` exige `deleted_at` nulo e `deleted` exige data. A migration `0016_message_media` permite autor nulo somente com `purpose = 'message_attachment'`, para mídia recebida e armazenada pelo sistema com vínculo/auditoria de origem. Upload manual, inclusive anexo enviado por atendente, continua exigindo membership. Nenhuma outra finalidade admite autor nulo. O volume privado usa UUIDs independentes do nome informado. Objeto físico antigo sem registro pode ser reconciliado; arquivo registrado sem associação não é órfão.

### `tenant_branding`

Configuração de identidade visual da empresa, conforme RF-065.

Campos: `tenant_id uuid PK/FK tenants`, `palette_code text?`, `primary_color char(7)`, `accent_color char(7)`, `surface_color char(7)`, `logo_file_id uuid?`, `version bigint >= 1`, `updated_by_membership_id uuid`, `updated_at timestamptz`.

FKs compostas `(tenant_id, logo_file_id)` para `files` e `(tenant_id, updated_by_membership_id)` para `memberships` impedem referências de outra empresa. Ausência de registro representa defaults com versão0; reset persiste defaults e incrementa a versão, removendo somente a referência da logo. Uploads permanecem disponíveis até o fluxo de descarte apropriado.

UQ `(tenant_id)`: uma configuração corrente por empresa. Cores são valores hexadecimais normalizados e validados. Campos não personalizados usam os tokens padrão da aplicação. A marca institucional da plataforma é independente. A troca de empresa deve carregar sua configuração correspondente, inclusive ao usar cache. Prévia não precisa gerar uma alteração persistente; salvar atualiza cores, referência da logo e versão atomicamente. Validar contraste e preservar o significado das cores de estado antes de aplicar a configuração.

### `commercial_media`

Campos: `file_id uuid FK files`, `property_id uuid FK properties`, `resource_type_id uuid? FK resource_types`, `resource_id uuid? FK resources`, `service_id uuid? FK services`, `caption text`, `is_illustrative boolean`, `status text`, `valid_from timestamptz?`, `valid_until timestamptz?`, além dos campos comuns de tenant, ID, versão e datas.

Associa fotos e materiais à unidade e, opcionalmente, a uma categoria, recurso ou serviço. A FK composta do arquivo preserva o tenant; FKs dos alvos preservam tenant e pousada. No máximo um alvo específico pode ser indicado. O mesmo arquivo pode ter várias associações. `caption` tem até 500 caracteres; `is_illustrative` é obrigatório e informa se a imagem é ilustrativa, sem prometer que representa a unidade reservada. `status` usa `draft`, `published` ou `archived`; validade é um intervalo `[início, fim)` em UTC. Para compartilhar, o leitor revalida publicação, validade, disponibilidade atual do alvo e arquivo `ready` do mesmo tenant com finalidade `commercial_media`, confere tamanho e SHA-256 ao ler os bytes e não expõe caminho ou chave pública. Arquivar a associação não apaga o arquivo.

### `channels`

Canal lógico, preservado mesmo quando suas credenciais ou provedor mudam.

Campos: `property_id uuid? FK properties`, `kind text` (`whatsapp`, `instagram`), `display_name text`, `address text`, `status text`, `automation_enabled boolean`, `default_agent_id uuid? FK agents`.

No IMP-008, kind=whatsapp, display_name<=120, address E164 e estados not_configured/awaiting_authorization/connected/failed/disconnected. UQ `(tenant_id,id)` e FK composta tenant/property; UQ `(tenant_id, kind, address)` para canais não desconectados. `automation_enabled` e `default_agent_id` entram com os consumidores de conversas/despacho/agente. `address` representa número normalizado ou identidade do Instagram. `default_agent_id` deve pertencer ao mesmo tenant.

### `channel_connections`

Campos: `channel_id uuid FK channels`, `provider text`, `environment text`, `provider_app_id text`, `provider_account_id text`, `external_channel_id text`, `secret_ref text`, `status text`, `capabilities jsonb`, `connected_at timestamptz?`, `disconnected_at timestamptz?`, `last_checked_at timestamptz?`.

No IMP-008, provider=twilio, environment=development/test/production; `version integer>=1`, UQ `(tenant_id,channel_id,environment,version)` e UQ `(tenant_id,id)`. `inbound_verified_at`/`outbound_verified_at` registram provas; connected exige ambas e connected_at, preservado após desconexão. `last_checked_at` acompanha comprovação; disconnected exige disconnected_at. A configuração selecionada é a maior version, inclusive após disconnect; timestamps empatados não escolhem a conexão. `provider_app_id` é dispensável para esse adapter e capacidades são derivadas no DTO, sem coluna antecipada.

Apenas uma conexão não desconectada por canal e ambiente. A combinação de provedor, ambiente, aplicação, conta e identidade externa deve resolver **um único tenant** para rotear eventos recebidos. Essa unicidade é global entre conexões ativas: dois tenants não podem reivindicar a mesma conexão externa. A conta do provedor isoladamente pode atender vários números.

### `contacts`

Campos atuais: `display_name text?` e timestamps comuns. Email, telefone, identidade civil e mesclagem entre contatos não fazem parte deste modelo; eventual email pertence a um incremento futuro.

O contato representa apenas a pessoa identificada por uma identidade autenticada de canal. IDs de contato, identidade e conversa são determinísticos e escopados por tenant, canal e identificador externo autenticado. Eles não são segredo nem prova de autorização.

### `contact_identities`

Campos: `contact_id uuid FK contacts`, `channel_id uuid FK channels`, `external_contact_id text`, `verified_at timestamptz`, `verification_method text` (`authenticated_webhook`).

UQ `(tenant_id, channel_id, external_contact_id)`. A verificação comprova a origem autenticada no canal, não a identidade civil nem a titularidade externa do telefone. Não unir identidades de canais distintos por nome ou semelhança.

## 7. Conversas, mensagens e atendimento humano

### `conversations`

Campos: `contact_identity_id uuid FK contact_identities`, `channel_id uuid FK channels`, `mode text`, `status text`, `assigned_membership_id uuid? FK memberships`, `control_version integer`, `next_sequence integer`, `last_message_at timestamptz?`, `closed_at timestamptz?`, além dos timestamps comuns.

UQ `(tenant_id, contact_identity_id)` mantém uma conversa por identidade; novas mensagens e reaberturas reutilizam o mesmo histórico. A FK composta exige que identidade e conversa pertençam ao mesmo tenant e canal. `mode` é `ai`, `waiting_human` ou `human`; `status` é `open` ou `closed`. `control_version` e `next_sequence` começam em 1 e aumentam sob controle transacional. Modo `human` exige responsável; conversa fechada exige `closed_at`. Não há snapshot de pousada nem de agente nesta versão.

### `messages`

Campos: `conversation_id uuid FK conversations`, `channel_id uuid? FK channels`, `channel_connection_id uuid? FK channel_connections`, `sequence integer`, `direction text` (`inbound`, `internal`, `outbound`), `author_type text` (`contact`, `member`, `agent`), `author_membership_id uuid? FK memberships`, `body text`, `content_type text` (`text`, `media`), `media jsonb`, `inbox_event_id uuid?`, `external_message_id text?`, `client_message_key uuid?`, `status text`, `error_code varchar(80)?`, `created_at timestamptz`.

UQ `(tenant_id, conversation_id, sequence)`, `inbox_event_id` único quando presente e `client_message_key` único por `(tenant_id, conversation_id)` quando presente. Mensagem de entrada é de contato, tem status `received` e exige canal, conexão e evento da inbox. Nota interna é de membro, tem status `recorded`, chave UUID de idempotência, texto de até 10.000 caracteres e não guarda vínculo de canal, evento ou ID externo. O corpo aceita até 65.536 caracteres; cada mensagem pode manter até dez referências privadas de mídia em `media`. Texto outbound continua exigindo corpo de 1 a 1600 caracteres e array de mídia vazio. Mídia outbound exige exatamente uma referência privada e legenda de 0 a 1600 caracteres; `body` guarda a legenda efetiva uma vez, enquanto `media` guarda referência privada e MIME. O modelo não duplica legenda na associação `message_attachments`.

A sequência representa a ordem de materialização no histórico, não o horário de envio no Twilio. Leitura usa cursor exclusivo `before_sequence`; a página é retornada em sequência crescente e a próxima usa a menor sequência da página. `last_message_at` avança monotonicamente com mensagens de canal; notas internas não o alteram. Listagens da caixa usam offset e podem mudar entre consultas independentes conforme chegam mensagens.

As referências de mídia recebidas permanecem privadas. A resposta pública de histórico mostra apenas índice e MIME, não URL, conexão, chave ou referência privada. IMP-010-B cria associações `received` e jobs de download somente por IDs; `agent_run_id` permanece futuro.

No IMP-010-A, texto outbound tem corpo1..1600, canal/conexão/chave UUID e autor
member com vínculo ou agent sem vínculo. Não possui inbox ou `external_message_id`
de entrada. Estados: `queued`, `sending`, `accepted`, `delivered`, `read`, `failed`,
`cancelled`, `uncertain`; somente queued outbound tem `can_dispatch=True`. Erro
sanitizado só é permitido em failed/uncertain. SID da saída fica no dispatch. A
leitura efetiva também consulta outbox/lease; raw sending pode ser exibido uncertain
sem mutação escondida. Prova posterior resolve incerteza técnica; conflitos de SID
ou estados terminais permanecem uncertain.

### `outgoing_dispatches` — IMP-010-A

Campos: `id`, `tenant_id`, `conversation_id`, `message_id`, `channel_connection_id`,
`outbox_event_id`, `observed_control_version integer>=1`, `source_kind`,
`source_member_id?`, `source_id?`, `trigger_message_id?`, `fingerprint char(64)`,
`created_at`, `provider_message_id varchar(34)?`, `provider_status?`,
`provider_error_code integer>=0?`.

Há um dispatch por mensagem. FKs compostas preservam tenant, conversa, conexão da
mensagem, outbox, membro e trigger da mesma conversa. Origem human exige só membro;
automatic exige source e trigger. Para texto, `fingerprint` é SHA-256 do corpo; para
mídia, identifica a intenção pela legenda crua e pela seleção comercial ou pelo
checksum e metadados normalizados do upload. Bytes e legenda não são duplicados no
dispatch. SID segue SM/MM+32hex e é único por conexão quando presente. Status
accepted/delivered/read/cancelled/unknown exige SID; failed admite rejeição conhecida
sem SID, e statusNULL admite SID de resposta ainda não classificada. Message recebe
UQs compostas para essas associações; outbox recebe UQ `(tenant_id,id)`.

Outbox `conversations.whatsapp.send_text.v1` contém schema_version e IDs da
mensagem/conversa/dispatch; `conversations.whatsapp.send_media.v1` também inclui o ID
do anexo. Ambos têm `retry_safe=False`. Callback grava evento inbox
`channels.whatsapp.delivery_status.received.v1`, deduplicado por conta/ambiente/SID/
status/erro normalizado. O payload de status contém correlação e fatos permitidos,
sem body ou telefones; inbox, resultado, prova, uso e auditoria são atômicos.

### `message_attachments` — IMP-010-B

Campos: `conversation_id uuid FK conversations`, `message_id uuid FK messages`,
`index integer`, `origin text`, `status text`, `mime_type varchar(120)`, `file_id uuid? FK files`,
`file_checksum char(64)?`, `size_bytes bigint?`, `property_id uuid? FK properties`,
`commercial_media_id uuid? FK commercial_media`, `commercial_media_version integer?`,
`is_illustrative boolean`, `download_outbox_event_id uuid? FK outbox_events`,
`download_version integer`, `error_code varchar(80)?`, além de `id`, `tenant_id`,
`created_at` e `updated_at`.

A migration `0016_message_media` cria a associação por mensagem e posição. UQ
`(tenant_id, message_id, index)` e FKs compostas preservam tenant, conversa, mensagem,
arquivo, pousada, mídia comercial e outbox. `index` fica entre 0 e 9. `origin` é
`received`, `upload` ou `commercial`; `status` é `pending`, `downloading`, `ready` ou
`failed`. Upload e material comercial saem sempre no índice 0 e `ready`; recebido pode
começar pendente. Há unicidade própria para `(tenant_id, download_outbox_event_id)`.

`file_id`, checksum e tamanho são nulos juntos ou preenchidos juntos; `ready` exige
arquivo. O checksum precisa ser SHA-256 e o tamanho positivo. Erro só aparece em
`failed` e usa código sanitizado. `download_outbox_event_id` é permitido somente para
origem `received`; `download_version` começa em zero e identifica a tentativa atual.
Somente origem `commercial` pode guardar pousada, ID/versão da associação publicada e
`is_illustrative`; as demais mantêm esse snapshot ausente e o booleano falso. A tabela
não tem coluna de legenda e não impõe unicidade por arquivo: a posição da mensagem é a
chave idempotente, inclusive quando o provedor repete o mesmo objeto em índices
diferentes. Arquivos recebidos são privados, com `purpose = 'message_attachment'` e
autor de upload nulo; os uploads manuais mantêm membership. Nem recebimento nem download
publicam conhecimento ou mídia comercial.

### `conversation_events`

Campos: `conversation_id uuid FK conversations`, `type text`, `control_version integer`, `actor_membership_id uuid? FK memberships`, `previous_mode text?`, `new_mode text?`, `reason_code text?`, `target_membership_id uuid? FK memberships`, `occurred_at timestamptz`.

Tipos: `started`, `assumed`, `released`, `transferred`, `handoff`, `closed` e `reopened`. UQ `(tenant_id, conversation_id, control_version)` mantém um evento por versão. Eventos e auditoria são gravados na mesma transação; não recebem corpo de mensagem, resumo de encaminhamento ou outra informação privada.

### `conversation_handoffs`

Campos: `conversation_id uuid FK conversations`, `reason_code text`, `summary text`, `assigned_membership_id uuid? FK memberships`, `status text`, `latest_message_at timestamptz?`, `resolved_by_membership_id uuid? FK memberships`, `resolved_at timestamptz?`, além de timestamps comuns.

Estados: `pending`, `acknowledged`, `resolved`, `cancelled`. UQ parcial permite uma pendência `pending` ou `acknowledged` por conversa. Novas mensagens atualizam a pendência ativa sem duplicar notificações. Assumir reconhece; devolver ou encerrar resolve. O encaminhamento altera a conversa para `waiting_human`, sem I/O direto. IMP016 pode preparar aviso fixo pela outbox/dispatcher, com autoridade própria.

### `conversation_notifications`

Campos: `recipient_membership_id uuid FK memberships`, `conversation_id uuid? FK conversations`, `handoff_id uuid? FK conversation_handoffs`, `delivery_channel text` (`in_app`), `status text` (`unread`, `read`), `deduplication_key text`, `read_at timestamptz?`, além de timestamps comuns.

UQ `(tenant_id, deduplication_key)`. A notificação interna não representa envio de email, WhatsApp ou outro aviso externo. A consulta revalida vínculo e autorização atuais e só permite leitura ao destinatário.

### `conversation_policies`

Uma linha versionada por tenant: `reopen_mode text` (`ai`, `waiting_human`), `version integer`, `updated_by_membership_id uuid FK memberships`, `updated_at timestamptz`. Owner/manager alteram com versão esperada; UQ do tenant já decorre da chave primária `tenant_id`. A ausência de linha representa versão 0 e o padrão provisório `waiting_human`. A escolha de retomada pertence a DP-014, ainda sujeita à revisão do responsável.

## 8. Agentes, ferramentas e rastreabilidade

### Recorte implementado de IMP-015

Migration0024 cria agents,agent_versions,agent_runs,run_sources. O esquema alvo abaixo
conserva ferramentas futuras; este recorte015 implementa somente simulation,sem
conversation/trigger/control_version fictícios,tool_definitions/policies ou tool_executions.
Agents:tenant único,revision/latest_version,status paused/active e active_version_id por
FK composta ao mesmo tenant/agente; pointer RESTRICT/use_alter. Versions:configuration
JSONB limitado,version e creator scoped; trigger recusa UPDATE. Nome/apresentação/regras
e model_profile_code pertencem a configuration; metadados reais do modelo usado são
capturados no run,sem endpoint/credential no payload. Embeddings seguem o perfil ACTIVE012.

Runs:property/agent/version/ator scoped,client_request_key UQ por tenant,hash,input_snapshot,
running/completed/handoff/failed,deadline,answer/código,model identity e tokens conhecidos.
Status uncertain é projeção de running vencido,sem retry. Sources são somente referências
citadas com FK de documento/versão/chunk/tenant,locator e snapshot privado. Revalidação da
elegibilidade mantém resposta antiga oculta se fonte retirada/incompatível. Retenção segue017.
UsageEvent Numeric20,8 recebe Decimal e dedupe por run/métrica; counts nulos são desconhecidos.
Downgrade recusa qualquer Agent existente antes de DDL. Fixtures pausam/limpam pointer antes
do ciclo; não há cascata de descarte no runtime. [Modelo detalhado](../SDD/specs/015-agent-simulation/data-model.md).

### Retenção operacional de simulações — migration0035

AgentRun.input_snapshot/request_hash nullable apenas em par com input_removed_atUTC;
resultado terminal ausente só com result_removed_at. Resultmarker implica inputmarker.
Marcos≥started/finished+30dias eestado terminal,sem apagar running. ModelJSONBnone_as_null
usaSQLNULL. Resultado removido:nullanswer/handoff/model/tokens,source_ids[] e zero RunSource.
Recibo conserva tenant/property/agente/versão/chave/atores/status/datas;UQs/FKs anteriores.

`agent_simulation_retention_holds`:UUIDid/tenant/run/responsible_user,reason_codeASCII1..80,
created_byASCII1..120,created_at/review_atUTC e released_at?/released_by? empar.
PKid/UQtenant,id/FKsRESTRICTtenant-run/user,revisão>criação,release≥criação,índiceparcial
active(tenant,run),sem limitar umhold. Revisão vencida não expira. Triggers protegem fatos/
release,marcadores/root e fontes contra reescrita/restauração/removal sobhold. Índices
parciais de etapas devidas. Downgrade recusa qualquerhold ou marcador antes deDDL.
Não alteraAgentTurn/uso/arquivos/negócios e não certifica apagamento de backup/fornecedor.
Gate2732PGChroma reais/head0035check;
[modelo completo](../SDD/specs/017-data-lifecycle/data-model.md).

### Retenção operacional de atendimentos — migration0036

`agent_turns.receipt_scope` JSONB NOTNULL guarda somente tenant/property/conversation/
channel/connection/contact/trigger_message e sequência/controle/data do gatilho.
Backfill usa allowlist de metadados, sem question/history/hash ou campo desconhecido.
Context/policy/request snapshot tornam-se SQLNULL com input_removed_at; decision/answer/
model/tokens e cópias de TurnSource são eliminados com result_removed_at. Instantes UTC
precisam respeitar 30 dias de cada fato; resultado implica entrada removida. Minimização
somente em replied/handoff/cancelled, com recibo e efeitos imutáveis. Triggers impedem
restauração de capturas/fontes e exigem apagar fontes antes de limpar a raiz.

`agent_turn_retention_holds`: UUIDid/tenant/turn/responsible_user, reason_code ASCII1..80,
created_by/released_by ASCII1..120 e created_at/review_at/released_at UTC. FKs RESTRICT,
liberação pareada e irreversível, revisão futura na criação e múltiplos ativos por turno.
Revisão vencida continua protegendo. Índices de candidatos/impedimentos não afirmam que
os efeitos estejam resolvidos. Downgrade recusa qualquer hold ou marcador antes de DDL.

O mapper reconstitui capturas ausentes sem defaults. Repositórios ordinários negam
minimização/restauração; o dedicado exige prova atual scoped e confirma com auditoria na
transação do chamador. Manifesto de exportação exclui agent_turn_retention_holds.
Gate2889/zero skips, head0036/check e processos frios aprovados. Originais/usage preservados;
SQL atual não certifica exclusão externa. [Modelo](../SDD/specs/017-data-lifecycle/data-model.md).

### Recorte implementado de IMP-016

Migration0025 acrescenta quatro tabelas e origem HANDOFF. Simulações continuam em agent_runs;
não há ferramentas transacionais genéricas nem descarte físico implícito. Campos/constraints
exatos em [data-model016](../SDD/specs/016-pilot-automation/data-model.md) e migration0025.

### `agent_pilot_policies`

Uma política por tenant: id/revision, configuration JSONB até16000 caracteres,
updated_by_membership_id scoped e timestamps. Configuração tem serviços habilitados até32,
availability_enabled, alvo opcional e regras até32 (code, termos normalizados, resposta,
handoff). Ausência equivale a revision0 vazia; PUT expected_revision/audit e invalidação
revision/updated_at do Agent são atômicos, sem versão nova ou troca de ativo.

### `agent_turns`

UQ tenant/trigger_message_id; id derivado do trigger. Tenant/property/conversation/trigger,
trigger_sequence/control_version/event_id, binding agent/version/revisions, context_snapshot,
policy_snapshot e request_snapshot protegidos. Status prepared/generating/replied/handoff/
cancelled/uncertain; generation_claim_token/generation_started_at imutáveis, deadline e
finished_at. Decision_snapshot guarda decisão/model identity; tokens conhecidos, answer
até1600, reason_code, output_message_id/handoff_id/request_id/request_version e
notification_status. FKs compostas cercam mensagens/versão/request; trigger SQL recusa
alterar snapshots/marker/terminal. Deadline limita uma geração, não permite repetir SDK.

### `agent_turn_sources`

Somente chunks efetivamente citados: tenant/turn/document/version/chunk, título/tipo/locator,
excerpt protegido e rank. UQ tenant/turn/chunk e FKs scoped; fonte retirada oculta conteúdo
nas consultas e impede despacho. Regras/templates operacionais não fabricam chunks.

### `reservation_agent_request_links`

Pertence a reservations: id, tenant/property/conversation/request,
expected_request_version, last_turn_id e timestamps. UQ tenant/conversation; FKs compostas
request e turn da mesma conversa/pousada. Snapshot do preparo e versão atual/esperada
impedem sobrescrever revisão humana. Mesmo turno retorna recibo sem escrita; novo interesse
não substitui solicitação existente. Request continua OPEN, sem booking/allocation/cobrança.

Aviso HANDOFF e reply AUTOMATIC referenciam source_id=turn_id/trigger; formato scoped de010
é preservado. Outbox tem somente schema/IDs/control_version, sem texto do hóspede.
Notification_status é recibo de encaminhamento interno; entrega vem da mensagem/dispatch.
Downgrade0025 recusa turn/policy/link/dados de origem HANDOFF antes de DDL; retenção017
inclui snapshots e fontes, sem regra de prazo inventada.

### `agents`

Campos implementados: tenant único, revision/latest_version, status paused/active, active_version_id e timestamps. Nome fica em configuration da versão. FK composta exige versão ativa do mesmo tenant/agente; alterar política não cria draft.

### `agent_versions`

Campos implementados: agent_id/version/configuration JSONB limitado,
created_by_membership_id e created_at. Config contém preferências, model_profile_code e
limites; não contém endpoint/credencial por tenant. UQ tenant/agent/version e trigger SQL
impedem editar versão usada. Permissões não existem somente em prompt.

### `tool_definitions` — global, planejado para evolução transacional

Campos: `key text UQ`, `description text`, `input_schema jsonb`, `has_side_effects boolean`, `status text`. Exemplos: `availability.lookup`, `reservation.request`, `booking.confirm`, `charge.create`, `payment.lookup`.

### `agent_tool_policies` — planejado para evolução transacional

Campos: `agent_version_id uuid FK agent_versions`, `tool_definition_id uuid FK tool_definitions`, `enabled boolean`, `requires_human_approval boolean`, `constraints jsonb`.

UQ `(tenant_id, agent_version_id, tool_definition_id)`. Restrições incluem serviços permitidos, exigência de confirmação e limites comerciais. Versão nova do agente permite mudar regras sem apagar o histórico.

### `agent_runs`

Implementado015: execution_mode=simulation, tenant/property/agent/version/ator,
client_request_key/hash, input_snapshot protegido, running/completed/handoff/failed,
answer/handoff_code, model profile/provider/name, source_ids/tokens e timestamps/deadline.
Uncertain é projeção de running vencido; custo não é inventado. Não aponta para conversa
fictícia e não possui writers comerciais. Atendimento integrado usa agent_turns016.

### `run_sources`

Campos implementados: run_id, document_id/document_version_id/document_chunk_id,
title/source_type/locator, excerpt e rank. FKs scoped e UQ tenant/run/chunk; referências
citadas e snapshot privado, sem cópia de todos os candidatos.

Registra as fontes efetivamente usadas, não todos os candidatos da busca. Localizador pode guardar página, seção ou posição. Referências devem concordar com a versão do chunk. Ao eliminar conteúdo por política de retenção, os snapshots também precisam ser avaliados; manter auditoria não implica reter indefinidamente o texto pessoal.

### `tool_executions` — planejado para evolução transacional

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `agent_run_id` | `uuid? FK agent_runs` | Origem automática; nulo para operação humana. |
| `conversation_id` | `uuid? FK conversations` | Contexto comercial. |
| `tool_definition_id` | `uuid FK tool_definitions` | Ferramenta solicitada. |
| `requested_by_membership_id` | `uuid? FK memberships` | Solicitante humano, quando aplicável. |
| `idempotency_key` | `text` | UQ `(tenant_id, idempotency_key)`. |
| `input`, `input_hash` | `jsonb`, `text` | Parâmetros validados e sua identidade imutável. |
| `customer_confirmation_message_id` | `uuid? FK messages` | Evidência da intenção do cliente. |
| `approval_status` | `text` | `not_required`, `pending`, `approved`, `rejected`. |
| `approved_by_membership_id` | `uuid? FK memberships` | Quem aprovou os parâmetros registrados. |
| `approved_at` | `timestamptz?` | Momento da aprovação. |
| `status` | `text` | `awaiting_approval`, `running`, `succeeded`, `failed`, `unknown`, `rejected`, `cancelled`. |
| `observed_control_version` | `bigint?` | Controle da conversa validado para executar. |
| `provider_operation_id` | `text?` | Referência para conciliar resultado incerto. |
| `result`, `error_code` | `jsonb?`, `text?` | Resultado sem credenciais ou cartão completo. |

Alterar parâmetros invalida uma aprovação anterior. Aprovação não substitui revalidar disponibilidade, permissão, assinatura e modo da conversa no instante da execução.

## 9. Conhecimento e geração automática de embeddings

A migration `0017_document_ingestion` implementa as sete tabelas desta base, com
Chroma HTTP por tenant/perfil/ambiente/geração e os três eventos da outbox existente.
O aceite integrado do IMP-011 passou com PostgreSQL e Chroma HTTP reais. A migration
`0018_knowledge_publication` acrescenta a fundação de publicação e limpeza do IMP-012-A:
revisão do documento, fato de publicação, jobs duráveis e um índice ativo por empresa/ambiente.
Os fluxos de publicação, retirada e pesquisa têm implementação e aceites por marcos em
[verification.md](../SDD/specs/012-knowledge-publication/verification.md); a existência
das tabelas não comprova conclusão do recorte. Reindexação e troca de perfil permanecem
no IMP-012-B.

A migration `0019_knowledge_reindex` já implementa SOURCE/REINDEX, receipts por
versão/índice, campanha com cursores e limpeza física por escopo. Os repositórios,
workers e APIs estão integrados; o corte usa uma prova relacional de READY/ACK
para o índice-alvo e não reescreve a publicação histórica. A validação completa do
recorte B passou e a convergência final não encontrou lacunas; consultar as
[evidências B](../SDD/specs/012-knowledge-reindex/verification.md).

### Recibos e proteções de conhecimento — migration `0037_knowledge_retention`

Três tabelas administrativas independentes da origem apagável:

| Tabela | Identidade e metadados preservados |
| --- | --- |
| `knowledge_retention_receipts` | PK id original do documento, tenant, source_type, document_created_at, recorded_at; retired_at, retirement_revision, cleanup_job_id e removed_at somente na remoção. Sem título, texto, metadados livres ou hash. |
| `knowledge_retention_version_keys` | PK id original da versão, tenant/document, version, client_request_key e created_at; UQ scoped por versão e por chave de pedido. |
| `knowledge_retention_holds` | id, tenant/document, responsible_user_id, reason_code controlado, created_by/created_at, review_at e par released_at/released_by. |

Receipt não referencia Document apagável. Keys/holds têm FK composta para Receipt;
responsável User e tenant usam RESTRICT. Holds podem proteger origem ainda viva, inclusive
upload; isso não torna upload removível. Criação exige responsável ativo/verificado e
revisão futura; revisão vencida não expira a proteção. Liberação explícita conserva fatos.

Guards preservam identidades/datas, reservam UUIDs globais com advisory try-lock e recusam
reinserção de root/versão removidos ou reuso tenant/client_request_key. INSERT protegido,
transição removed e downgrade exigem READ COMMITTED; contenção/snapshot incompatível
falham 40001. Chaves são gravadas antes da exclusão e trigger deferred exige removed no
COMMIT; marker exige origem ausente e 30 dias inclusivos da retirada. Recibos/chaves/holds
não são reversíveis; downgrade recusa qualquer prova ou impedimento antes do DDL.

A remoção transacional conserva somente identidade/datas/chaves sem conteúdo/hash.
Manifestos VectorRecord SQL completos podem ser removidos somente com a prova R62 da
limpeza atual: SOURCE READY/gen1 com etapas exatas, eventos processados na tentativa 1,
correspondência canônica por chunk, cursor final exato e batches/ACKs integrais por grupo.
Compara conteúdo/hash no SQL por booleanos, sem carregá-los no snapshot de retenção.
VectorRecords exclusivos são excluídos antes dos jobs/chunks; FKs não recebem CASCADE.
Referências compartilhadas, inclusive cursor last_vector_record_id, bloqueiam.

US16 observa recibos removidos sem reconstruir origem. O manifesto de exportação exclui
as três tabelas administrativas. Outbox, uso, auditoria, índices/perfis, arquivos físicos
e cópias ZIP/prazos próprios permanecem. US17 tem aceites integrados e convergência limpa;
[contrato/evidências](../SDD/specs/017-data-lifecycle/contracts/knowledge-retention.md).

### `documents`

Documento lógico, independentemente de suas atualizações.

Campos: `title text`, `source_type text` (`upload`, `manual_text`), `current_published_version_id uuid? FK document_versions`, `publication_revision bigint` (default 0, não negativo), `status text` (`active`, `archived`, `deleted`), `created_by_membership_id uuid FK memberships`, `deleted_at timestamptz?`.

A versão publicada deve pertencer ao documento e tenant correspondentes (FK composta). Documento recém-criado não tem versão publicada. O título pertence ao documento; `source_type` registra a origem inicial. Nas consultas, a origem da versão atual é derivada de `file_id`/`source_text`.

`publication_revision` é a revisão da intenção de publicação/retirada, alocada pelo caso
de uso sob lock; pode ser maior que a revisão da publicação que continua vigente durante
uma substituição pendente. Documento arquivado ou excluído não pode manter o ponteiro.

### `document_versions`

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `document_id` | `uuid FK documents` | Documento lógico. |
| `version` | `integer` | UQ `(tenant_id, document_id, version)`. |
| `file_id` | `uuid? FK files` | Arquivo original. |
| `source_text` | `text?` | Texto digitado, como alternativa ao arquivo. |
| `content_hash` | `text` | Identificação do conteúdo dessa versão. |
| `property_id` | `uuid? FK properties` | Escopo de unidade; nulo significa conteúdo da empresa. |
| `resource_id`, `service_id` | `uuid? FK resources`, `uuid? FK services` | Escopos específicos opcionais. |
| `category`, `language` | `text`, `text` | Filtros frequentes. |
| `metadata` | `jsonb` | Metadados personalizados, sem sobrescrever campos protegidos. |
| `valid_from`, `valid_until` | `timestamptz?` | Vigência comercial. |
| `processing_status` | `text` | `queued`, `extracting`, `chunking`, `embedding`, `indexing`, `ready`, `failed`. |
| `publication_status` | `text` | `draft`, `published`, `superseded`, `archived`. |
| `parser_version`, `chunker_version` | `text?` | Como texto e trechos foram produzidos. |
| `published_at` | `timestamptz?` | Fato de publicação criado pela migration `0018`; obrigatório em `published`/`superseded`, nulo em rascunho e preservado na retirada. |
| `error_code`, `error_detail` | `text?`, `text?` | Erro sanitizado para diagnóstico. |
| `created_by_membership_id` | `uuid FK memberships` | Autor no mesmo tenant. |
| `client_request_key`, `request_hash` | `uuid`, `text` | Intenção idempotente, chave única por tenant e SHA-256 canônico. |

Exigir exatamente uma origem: `file_id` ou `source_text`. Conteúdo, metadados e identidade da intenção são imutáveis desde a criação; alterações criam nova versão. A migration protege essa regra e a configuração do perfil por triggers. Parser/chunker ficam imutáveis depois de definidos. Se recurso ou serviço for informado, seu escopo de unidade precisa ser compatível. Publicar exige indexação completa no perfil ativo, e a troca de versão publicada é atômica no banco relacional.

### `document_chunks`

Trechos extraídos do documento; não são os próprios vetores.

Campos: `document_version_id uuid FK document_versions`, `ordinal integer`, `text text`, `content_hash text`, `token_count integer?`, `locator jsonb`.

UQ `(tenant_id, document_version_id, ordinal)`. `locator` guarda página, seção e posições quando disponíveis. O texto fica no relacional como fonte para exibição, conferência e remontagem do contexto; vetores ficam no ChromaDB.

### `embedding_profiles` — global

Campos: `code text UQ`, `provider text`, `model_name text`, `model_revision text`, `dimensions integer`, `distance_metric text`, `normalization text` (`none`, `l2`), `status text` (`enabled`, `disabled`, `retired`).

Configuração imutável do espaço vetorial. O modelo e a dimensão são configurados
explicitamente, sem padrão768/1536 ou equivalente. O primeiro adapter usa a biblioteca
langchain_openai com provedor lógico `openai` e endpoint oficial fixo. Outros provedores
exigem perfil/adapter correspondentes. Vetores de modelos diferentes não são
intercambiáveis, mesmo quando têm a mesma dimensão.

### `vector_indexes`

Define onde ficam os vetores de um tenant e de um perfil.

Campos: `embedding_profile_id uuid FK embedding_profiles`, `backend text` (`chroma` na0017; `pgvector` é alternativa futura), `environment text`, `namespace_locator jsonb`, `generation integer`, `status text` (`building`, `ready`, `active`, `retiring`, `failed`, `retired` desde 0019).

Para ChromaDB, `namespace_locator` guarda os nomes de tenant/database/collection do Chroma utilizados pelo backend. **Tenant da aplicação e namespace do Chroma são conceitos distintos**; o mapeamento é feito pelo servidor. Não aceitar esses nomes diretamente do cliente ou do agente.

Proposta inicial: uma collection por tenant SaaS, perfil de embedding e geração do índice. UQ `(tenant_id, embedding_profile_id, environment, generation)`, além de unicidade do localizador físico. Desde a migration `0018`, no máximo um índice ativo por `(tenant_id, environment)`, independentemente do perfil. Seu perfil persistido é a autoridade para a busca; settings de ingestão não o substituem. Gerações permitem reindexar sem misturar espaços vetoriais.

A migration `0018` recusa múltiplos índices ativos no mesmo escopo e versões legadas publicadas ou
substituídas sem prova de `published_at`, com orientação de reparo. Não escolhe um índice,
não promove `building` e não fabrica publicação a partir de `created_at`.

### `indexing_jobs`

Campos: `document_version_id uuid FK document_versions`, `vector_index_id uuid FK vector_indexes`, `kind text` (`source`, `reindex` desde 0019), `generation integer`, `status text`, `attempt_count integer`, `expected_chunk_count integer?`, `indexed_chunk_count integer`, `extraction_event_id uuid? FK outbox_events`, `reindex_event_id uuid? FK outbox_events`, `next_batch_ordinal integer?`, `current_event_id uuid? FK outbox_events`, `verify_event_id uuid? FK outbox_events`, `retry_client_request_key uuid?`, `retry_request_hash text?`, `started_at timestamptz?`, `finished_at timestamptz?`, `last_error text?`.

A contagem esperada de SOURCE é definida depois da extração; nesse estágio ainda pode não existir
evento de verificação. A verificação exige essa contagem, e `ready` exige evento, contagem
completa e conferência externa. O estágio `verifying` do job é exibido como `indexing` na
versão. Chave/hash do retry avançam a geração uma vez; referências de eventos e tokens de
lease impedem liquidação obsoleta. Estado efetivo inclui falhas terminais da outbox, sem
escrita durante consulta.

UQ `(tenant_id, document_version_id, vector_index_id)`. Uma nova tentativa retoma o mesmo trabalho lógico; não publica trechos parcialmente indexados. `ready` exige comprovar que todos os trechos esperados estão presentes e compatíveis com o perfil, não apenas incrementar um contador em cada tentativa.

A publicação012-A seleciona o manifesto da versão/índice exatos: job raw READY, versão
efetivamente ready, contagens/ordinais completos, todos os records indexed e evento verify
da geração atual com ACK processed. Um lote UPSERTED preservado no retry pode conservar
o evento de geração anterior; isso não substitui o ACK final atual. Leituras por lote
aceitam esses registros históricos somente em upserted/indexed, nunca pending/failed ou
geração futura. O perfil vem da FK do índice; `indexing_jobs` não tem perfil independente.
A migration 0019 permite um SOURCE por tenant/versão por índice parcial único e vários
REINDEX, mantendo a unicidade do par versão/índice. SOURCE conserva vários eventos de
lote independentes e deixa cursor/evento sequencial nulos. REINDEX tem início próprio,
contagem conhecida de 1–2048, cursor e evento atual obrigatórios; não reexecuta extração.
CHECKs exigem exatamente um tipo de evento inicial. SOURCE cancelado antes de começar
preserva `started_at=NULL`; a projeção pública mostra `failed/reindex_required`.

### `document_version_reindex_requests` — IMP-012-B

Receipt imutável com PK `(tenant_id, client_request_key)`, `request_hash`,
`indexing_job_id`, `accepted_generation` e `created_at`. A FK do job inclui tenant.
Permite que uma request aponte ao mesmo trabalho físico de outra request/campanha;
replay preserva a geração aceita mesmo após o job avançar. Não substitui a chave do retry.

### `vector_index_reindex_operations` — IMP-012-B

Campos: índices ativo esperado e alvo, `environment`, chave/hash da request,
`status`, `attempt_generation`, `current_event_id`, `event_sequence`,
`last_document_id`, `last_source_job_id`, datas e erro sanitizado.
Estados: `queued`, `copying`, `quiescing_sources`, `catching_up`, `succeeded`,
`failed`, `cancelled`. FKs compostas provam tenant e ambiente dos dois índices;
unicidade parcial permite uma campanha não terminal por tenant/ambiente.
Cursores persistidos suportam páginas de até 32; a prova final de cobertura é relacional.

### `index_vector_cleanups` — IMP-012-B

Campos: índice, `scope_kind` (`index`, `version_on_index`), versão opcional,
chave/hash da request, status, geração, ordinal, último vector record, evento atual,
datas e erro sanitizado. Escopo de versão exige versão preenchida; escopo de índice
exige versão nula. Intenções distintas coexistem, inclusive depois de `retired`.

O writer opcional possui discriminante e FKs separadas para indexing/publication job,
além de índice físico capturado, evento, geração e claim token. CHECK exige a tupla
completa e exatamente um job; o índice capturado não depende do target mutável do job.
A limpeza aguarda claims físicos, remove até 32 IDs com vínculo SQL e confirma ausência.
ID retornado pelo probe sem vínculo SQL produz falha visível, sem deleção arbitrária.
WholeIndex só atua em RETIRING/RETIRED e sua conclusão marca RETIRED; VersionOnIndex
exige versão permanentemente inelegível e ausência de writers aceitos.

### `vector_records`

Registro relacional da associação entre chunk e vetor externo.

Campos: `document_chunk_id uuid FK document_chunks`, `vector_index_id uuid FK vector_indexes`, `indexing_job_id uuid FK indexing_jobs`, `external_vector_id text`, `batch_event_id uuid FK outbox_events`, `content_hash text`, `metadata_hash text`, `sync_status text` (`pending`, `upserted`, `indexed`, `failed` na0017; estados de retirada são futuros), `indexed_at timestamptz?`, `last_error text?`.

UQ `(tenant_id, document_chunk_id, vector_index_id)` e UQ `(vector_index_id, external_vector_id)`. O chunk deve pertencer à versão do job e o índice deve ser o mesmo do job. FKs compostas e a coluna técnica de versão no ORM protegem esses vínculos no relacional; o domínio recebe apenas os IDs necessários. `upserted` confirma a escrita externa e `indexed` exige o manifesto completo. O banco vetorial não oferece FKs para PostgreSQL: o processamento confere IDs, hashes, dimensão e metadados no readback real.

### `document_publication_jobs` — IMP-012-A

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `document_id`, `document_version_id`, `vector_index_id` | `uuid FK` | Alvo exato; FKs compostas preservam empresa e documento. |
| `publication_revision` | `bigint` | Revisão positiva capturada da intenção do documento. |
| `expected_current_version_id` | `uuid? FK document_versions` | Ponteiro esperado na liquidação. |
| `client_request_key`, `request_hash` | `uuid`, `text` | Identidade e hash SHA-256 da intenção. |
| `status` | `text` | `queued`, `preparing`, `verifying`, `succeeded`, `failed`, `cancelled`. |
| `attempt_generation` | `integer` | Geração positiva da tentativa; distinta da revisão lógica. |
| `expected_chunk_count`, `next_batch_ordinal` | `integer` | Manifesto de 1–2048 trechos e progresso em lotes de até 32. |
| `verify_event_id`, `current_event_id` | `uuid? FK outbox_events`, `uuid FK outbox_events` | Prova final e evento atual para progresso/retry; mesmo tenant. |
| `started_at`, `finished_at`, `last_error_code` | `timestamptz?`, `timestamptz?`, `text?` | Fatos de execução e falha sanitizada. |

UQ `(tenant_id, document_id, client_request_key)` e UQ `(tenant_id, document_version_id)`;
índice parcial permite só um job não terminal por documento. Não existe tabela de lotes.
A contagem já é conhecida ao criar o job; o evento de verificação só surge depois dos
lotes. Cancelamento ainda na fila não inventa `started_at`. Datas e estados têm CHECKs.
Cada nova continuação grava o evento antes de atualizar `current_event_id`, na mesma
transação. A consulta histórica preserva a revisão do próprio job para um retry posterior.

O sucesso lógico da publicação é único por versão e não depende de um novo índice físico.
A pesquisa compara a revisão do candidato com esse job sucedido, não com a revisão de
intenção mais recente do documento. Assim a versão anterior permanece utilizável durante
substituição pendente/falha. Desde0019, a consulta exige a prova física SOURCE/REINDEX
do índice ativo sem criar outra publicação lógica. Se o sucesso lógico pertence a outro
índice, a verificação REINDEX publicada vincula sua revisão histórica; publicação A no
próprio índice fornece a sua prova junto ao READY base. Retry de publicação falha pode
mudar o target físico, preservando identidade/revisão lógica e auditando os índices.

### `document_vector_cleanup_jobs` — IMP-012-A

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `document_id`, `target_document_version_id` | `uuid FK documents`, `uuid? FK document_versions` | Versão exata ou todas as versões do documento retirado. |
| `retirement_revision` | `bigint` | Revisão positiva capturada pela intenção de limpeza. |
| `client_request_key`, `request_hash` | `uuid`, `text` | Identidade idempotente por empresa/documento e hash SHA-256. |
| `cursor_document_version_id`, `cursor_vector_index_id`, `cursor_chunk_ordinal` | `uuid?`, `uuid?`, `integer?` | Cursor keyset; os três campos são nulos ou preenchidos juntos. |
| `next_batch_ordinal`, `attempt_generation` | `integer`, `integer` | Progresso e geração de tentativa, com limites explícitos. |
| `status` | `text` | `queued`, `processing`, `succeeded`, `failed`. |
| `current_event_id` | `uuid FK outbox_events` | Evento atual, no mesmo tenant, sem procurar payloads da outbox. |
| `started_at`, `finished_at`, `last_error_code` | `timestamptz?`, `timestamptz?`, `text?` | Progresso temporal e falha segura. |

O cursor ordena `(document_version_id, vector_index_id, chunk.ordinal)` e cada lote contém
até 32 IDs de um único par versão/índice. FKs e CHECKs mantêm documento, alvo e cursor
compatíveis; não há exclusão de collection. A seleção considera também records pendentes
ou falhos, pois uma escrita externa pode ocorrer sem liquidação SQL. A retirada revoga
elegibilidade no relacional; o sucesso de limpeza descreve apenas a ausência observada no
readback, sem prometer cancelar HTTP já aceito pelo provedor.

Não há unicidade de cleanup não terminal por documento: intenções distintas, inclusive
de um callback físico tardio, podem ter cursores próprios. Retry preserva o cursor e a
revisão salva, avança a geração e troca o evento atual atomicamente. SQL succeeded vence
ACK perdido; SQL failed em redelivery preserva falha terminal sem repetir a deleção.
Para Draft expirado não corrente, a prova de falha SQL da publicação também permite
aguardar seu claim físico ainda processing; isso não autoriza remover Draft vigente.

### 9.1. Registro lógico no ChromaDB

Cada registro vetorial representa **um trecho**, não um documento inteiro. Exemplo ilustrativo; os identificadores abaixo representam UUIDs reais na implementação:

```json
{
  "id": "vector-record-uuid",
  "embedding": [0.012, -0.034, 0.056],
  "metadata": {
    "tenant_id": "tenant-uuid",
    "document_id": "document-uuid",
    "document_version_id": "version-uuid",
    "chunk_id": "chunk-uuid",
    "vector_index_id": "index-uuid",
    "embedding_profile_id": "profile-uuid",
    "content_hash": "sha256-do-conteudo",
    "metadata_hash": "sha256-da-ingestao",
    "publication_hash": "sha256-da-publicacao",
    "publication_revision": 7,
    "category": "politicas",
    "language": "pt-BR",
    "scope_kind": "property",
    "property_id": "property-uuid",
    "searchable": true,
    "valid_from_epoch_us": 0,
    "valid_until_epoch_us": 0
  }
}
```

Esse JSON ilustra a projeção publicada definida no IMP-012-A, não uma chamada executável
nem prova do fluxo já concluído. Hashes e UUIDs são placeholders; o vetor abreviado tem
três valores e a dimensão real vem do perfil. A ingestão existente grava apenas seus
IDs/hashes base e `searchable=false`; campos de publicação são uma projeção separada.

`searchable` indica elegibilidade materializada; o relacional continua sendo a autoridade.
Datas usam microsegundos UTC inteiros exatos; `0` representa extremo ausente. Escopos e
labels opcionais são omitidos, sem null/objetos aninhados. O hash de publicação inclui
explicitamente o hash base original; `VectorRecord.metadata_hash` não é reescrito.
Metadados livres permanecem somente no PostgreSQL e não concedem autoridade no Chroma.

O texto do chunk pode permanecer somente no PostgreSQL, vinculado por ID; não é necessário duplicá-lo no Chroma. Essa possibilidade é prevista na [documentação de inclusão de dados do Chroma](https://docs.trychroma.com/docs/collections/add-data). Os IDs devem ser estáveis entre tentativas, e a operação de escrita deve ter comportamento idempotente.

### 9.2. Fluxo automático de ingestão

1. Arquivo termina de ser armazenado; a mesma operação lógica cria `documents`, `document_versions` e um evento em `outbox_events`.
2. O evento inicia automaticamente a ingestão. Não depende de revisão nem de novo comando do usuário.
3. Extrator obtém o texto; arquivos não suportados ou ilegíveis terminam como falha visível.
4. Chunker cria `document_chunks` estáveis para a versão.
5. Processador gera embeddings com o perfil definido e cria o job e os registros de sincronização.
6. Adaptador grava os vetores e metadados no índice Chroma correto, sem tornar o conteúdo novo elegível para atendimento real antes da publicação.
7. Confirmação completa muda o processamento para `ready`. Em falha parcial, retoma os IDs existentes.
8. O recorte IMP-012-A prevê publicação manual explícita, após prova completa; ingestão pronta não publica automaticamente. Automação permanece fora deste recorte.

Embeddings podem ser gerados por um provedor/modelo chamado pela aplicação ou por uma função de embedding configurada no Chroma. A proposta inicial é controlar o modelo na aplicação e enviar vetores já calculados; isso mantém o perfil explícito e facilita trocar de backend. O Chroma também aceita geração via função da collection, conforme sua [documentação](https://docs.trychroma.com/docs/collections/add-data).

### 9.3. Busca semântica com filtros

1. Backend obtém o tenant a partir da sessão ou conexão autenticada, nunca do texto da pergunta.
2. Resolve o único índice ativo por empresa/ambiente e gera o embedding da pergunta com o perfil persistido nesse índice, sem usar settings atuais ou escolher o perfil pelo agente.
3. Consulta o Chroma com filtros obrigatórios de `tenant_id`, `searchable`, vigência e escopo, além dos filtros comerciais pertinentes.
4. Busca os chunks retornados no PostgreSQL e **revalida tenant, versão publicada, validade e escopo antes de entregar qualquer texto ao modelo**.
5. Descarta registros obsoletos e, quando necessário, busca candidatos adicionais. Se não houver fontes suficientes, encaminha a dúvida ao humano.
6. Registra as fontes efetivamente usadas em `run_sources`.

O Chroma oferece filtros por metadados por meio de `where`; a consulta deve ser montada pelo backend com base no [contrato oficial de filtros](https://docs.trychroma.com/docs/querying-collections/metadata-filtering). Uma collection separada ajuda a organizar o isolamento, mas não substitui autorização nem os filtros obrigatórios.

Conteúdo geral da empresa continua elegível ao lado de conteúdo específico da unidade ou recurso. Por exemplo: escopo da empresa **ou** escopo da unidade consultada. Não filtrar exclusivamente pelo quarto e perder políticas gerais que também se aplicam.

### 9.4. Publicação, atualização e exclusão em dois bancos

Não há uma transação única envolvendo PostgreSQL e ChromaDB. O modelo assume processamento com novas tentativas, eventos persistidos e reconciliação.

- **Publicar:** completar o novo índice, preparar a elegibilidade vetorial e só então trocar atomicamente o ponteiro publicado e os estados no relacional. Se o Chroma tornar um registro elegível antes dessa troca, a revalidação relacional ainda o bloqueia.
- **Substituir:** manter a versão anterior disponível enquanto a nova processa. Após a troca, a antiga deixa de ser aceita imediatamente pela consulta relacional, mesmo antes da limpeza vetorial.
- **Arquivar ou excluir:** revogar o uso no relacional primeiro e agendar a remoção ou atualização no Chroma. Vetores residuais não podem voltar a fornecer texto.
- **Reindexar:** construir outra geração com perfil explícito, verificar integridade, mudar a geração ativa e remover a anterior posteriormente.
- **Chroma indisponível:** manter a ingestão pendente e permitir nova tentativa; no atendimento, registrar a indisponibilidade e encaminhar quando não houver conhecimento confiável. Não fingir que a pesquisa ocorreu.

### 9.5. Alternativa com pgvector

Caso pgvector seja escolhido, os mesmos documentos, versões, chunks e perfis continuam válidos. `vector_records` pode receber uma coluna vetorial ou apontar para uma tabela especializada, com a dimensão definida pelo perfil escolhido. Índices com dimensões ou modelos diferentes devem ser separados.

O fluxo de ingestão continua automático. O adaptador passa a consultar vetores no PostgreSQL, preservando filtros e vínculos de tenant. A implementação deve validar tipos e indexação na [documentação oficial do pgvector](https://github.com/pgvector/pgvector), sem manter Chroma e pgvector como duas fontes de verdade simultâneas por padrão.

## 10. Catálogo, agenda e reservas

O catálogo IMP-007 implementa categorias, recursos, serviços, preços e políticas.
IMP-013 implementa as alocações operacionais; IMP-014 acrescenta solicitações e reservas
manuais com itens/revisões, operações e comunicação recuperáveis. O port público `CatalogInventory` oferece leitura/lock
transacional e paginação de recursos, consumidos pela agenda na mesma sessão.

### `resource_types`

Campos: `property_id uuid FK properties`, `name text`, `kind text` (`room`, `chalet`, `space`), `description text`, `amenities jsonb`, `pricing_mode text` (`fixed`, `quote`), `status text` (`available`, `future`, `unavailable`, `archived`), além dos campos comuns de identidade, versão e datas.

Representa a categoria comercial. “Chalé padrão” pode possuir vários recursos físicos. As comodidades são fatos `AmenityFact`, com estado `available`, `future` ou `unavailable`.

### `resources`

Campos: `property_id uuid FK properties`, `resource_type_id uuid? FK resource_types`, `code text`, `name text`, `description text`, `amenities jsonb`, `occupancy_basis text` (`stay_date`, `time_slot`), `allocation_mode text` (`exclusive`, `shared`), `capacity integer`, `guest_capacity integer?`, `status text` (`available`, `future`, `unavailable`, `archived`), além dos campos comuns de identidade, versão e datas.

UQ `(tenant_id, property_id, code)`. `capacity` é a quantidade de vagas simultâneas de inventário; um recurso `exclusive` exige `capacity = 1`, mesmo que `guest_capacity = 4`. Para `shared`, `capacity` é estoque agregado e `guest_capacity` é o limite por unidade. Recurso e categoria precisam pertencer à mesma pousada. `code` permanece imutável. IMP-013 permite mudar capacidade sob a guarda da agenda, com motivo e versão esperada; modo/base só mudam sem alocações históricas nem vínculo de serviço incompatível. Nome, descrição, comodidades, estado, categoria e limite de hóspedes continuam editáveis com versão esperada.

### `services`

Campos: `property_id uuid FK properties`, `name text`, `kind text` (`day_use`, `meal`, `coffee`, `event`, `other`), `description text`, `requires_human boolean`, `requires_schedule boolean`, `requires_advance_payment boolean`, `inventory_resource_id uuid? FK resources`, `pricing_mode text` (`fixed`, `quote`), `status text` (`available`, `future`, `unavailable`, `archived`), além dos campos comuns de identidade, versão e datas.

Um serviço pode existir sem inventário. Se houver vagas limitadas, `inventory_resource_id` aponta para um recurso `shared` da mesma pousada. As flags de humano, agenda e pagamento antecipado descrevem a contratação; não executam reserva, cobrança ou confirmação.

### `rate_rules`

Campos: `property_id uuid FK properties`, `resource_type_id uuid? FK resource_types`, `service_id uuid? FK services`, `price_unit text` (`night`, `hour`, `person`, `booking`), `amount_minor bigint`, `currency char(3)`, `valid_from date?`, `valid_until date?`, `status text` (`draft`, `published`, `archived`), além dos campos comuns de identidade, versão e datas.

Uma regra tem exatamente um alvo: categoria ou serviço. Valor é inteiro não negativo de `0` a `2^63-1`; moeda são três letras ASCII maiúsculas. Regras publicadas não podem se sobrepor no mesmo alvo, unidade e moeda; a escrita serializa pelo lock do tenant. Vigência é `[valid_from, valid_until)`, com limites opcionais. Não há prioridade, condições ou motor sazonal. Recurso usa o preço da categoria; recurso sem categoria ou oferta em modo `quote` retorna orçamento necessário. A consulta distingue preço fixo, orçamento, ausência, ambiguidade e indisponibilidade e não seleciona arbitrariamente uma regra. Não calcula total de estadia nem aplica condições ou prioridades.

### `catalog_policies`

Campos: `property_id uuid FK properties`, `resource_type_id uuid? FK resource_types`, `resource_id uuid? FK resources`, `service_id uuid? FK services`, `code text`, `content text`, `status text` (`draft`, `published`, `archived`), `valid_from timestamptz?`, `valid_until timestamptz?`, além dos campos comuns de identidade, versão e datas.

No máximo um alvo específico pode ser informado; sem alvo, a política vale para a pousada. `code` tem de 1 a 80 caracteres ASCII e `content` de 1 a 20.000 caracteres. As vigências UTC usam `[valid_from, valid_until)`. Políticas publicadas da mesma chave e escopo não podem se sobrepor. Leituras incluem texto geral e texto do alvo consultado, sem precedência automática. O conteúdo é declarativo e não executa desconto, taxa, cobrança ou reserva.

### Recorte implementado de IMP-014

O [modelo de014](../SDD/specs/014-manual-reservations/data-model.md) documenta as
migrations0021–0023: requests/bookings/items, operação durável e intenção de comunicação,
mais evolução de resource_allocations e notificação com referência à solicitação.
Mantém estados pending/confirmed/cancelled, revisão dos itens e preços/condições aceitos.
Itens podem ter partes de tarifa explícitas; unit_amount_minor é nulo em múltiplas partes,
e o snapshot conserva os valores/unidades aprovados. Não se calcula média fictícia.
O vínculo source_tool_execution_id fica para23; nenhuma FK aponta para tabela inexistente.
A evolução preserva os bloqueios operacionais de0020 e habilita o fluxo comercial manual.

### Contrato de armazenamento de IMP-014

O modelo comercial da seção10 é um alvo incremental: IMP-014 implementa pending/confirmed/
cancelled, sem in_use/completed/no_show, pagamentos ou source_tool_execution_id. Migrations
0021–0023 criam reservation_requests, bookings, booking_items, reservation_operations e
reservation_communications. notification ganha referência scoped à solicitação/pousada.

reservation_requests mantém proposal JSONB e colunas de referência com CHECK de coerência,
versão, assignment_sequence e attention_required. bookings tem versão de agregado e
content_revision, terms JSONB e acceptance JSONB; prova inbound atual também em
customer_acceptance_message_id com FK RESTRICT(tenant_id,conversation_id,message_id).
CHECK exige coerência da prova e registro manual sem mensagem; leitura pública valida
autor/direção inbound. Item anterior permanece superseded, cancelado mantém snapshot.
Audit conserva termos e aceites anteriores/novos por versão no histórico autorizado.

resource_allocations aceita booking/reserved ligado ao item por FK composta de escopo/
recurso, UQ parcial de reserved por item e exclusões GiST atualizadas; não duplica agenda.
Histórico released permanece e o vencimento operacional só trata held.
Operation tem comando imutável e hash por tenant/client_operation_key, estado lógico
accepted/succeeded/blocked e ponteiro de evento; estado técnico é derivado da outbox.
Communication guarda intenção/versão e vínculo à Message, sem duplicar estados de entrega.
CHECKs de NULL reforçados em0022;0023 preserva provas existentes no backfill/downgrade.

### `reservation_requests`

Campos: `contact_id uuid FK contacts`, `conversation_id uuid? FK conversations`, `property_id uuid FK properties`, `requested_resource_type_id uuid? FK resource_types`, `requested_service_id uuid? FK services`, `requested_dates jsonb`, `party_size integer?`, `preferences jsonb`, `status text`, `assigned_membership_id uuid? FK memberships`, `missing_fields jsonb`.

`requested_dates` pode guardar datas ainda ambíguas enquanto o agente coleta informações. A reserva efetiva utiliza campos de período tipados. Solicitação isolada não ocupa agenda. Na proposta inicial, uma solicitação pode originar no máximo uma reserva; dividir a contratação em várias reservas é evolução pendente.

### `bookings`

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `reference` | `text` | UQ `(tenant_id, reference)`, código apresentado ao hóspede. |
| `property_id` | `uuid FK properties` | Unidade contratada. |
| `contact_id` | `uuid FK contacts` | Contratante. |
| `reservation_request_id` | `uuid? FK reservation_requests` | Solicitação de origem; UQ não nula por tenant. |
| `conversation_id` | `uuid? FK conversations` | Origem comercial. |
| `status` | `text` | `pending`, `confirmed`, `in_use`, `completed`, `cancelled`, `no_show`. |
| `currency`, `total_minor` | `char(3)`, `bigint` | Valor contratado. |
| `confirmation_policy_snapshot` | `jsonb` | Condições aceitas, inclusive pagamento e confirmação humana. |
| `customer_acceptance_message_id` | `uuid? FK messages` | Evidência da contratação. |
| `created_by_membership_id` | `uuid? FK memberships` | Autor humano, quando aplicável. |
| `source_tool_execution_id` | `uuid? FK tool_executions` | Operação idempotente de origem. |
| `confirmed_at`, `cancelled_at` | `timestamptz?` | Marcos de estado. |

Total deve corresponder aos itens e ajustes registrados. A verificação de soma é transacional, não um `CHECK` entre tabelas. Não incluir `paid = true` como substituto do controle financeiro.

### `booking_items`

Campos: `booking_id uuid FK bookings`, `resource_id uuid? FK resources`, `service_id uuid? FK services`, `description_snapshot text`, `stay_period daterange?`, `time_period tstzrange?`, `quantity integer`, `party_size integer?`, `unit_amount_minor bigint`, `discount_minor bigint`, `total_minor bigint`, `pricing_snapshot jsonb`, `status text`.

Cada item tem um alvo comercial: recurso **ou** serviço. Um item de serviço pode ocupar o recurso de capacidade definido no serviço, registrado em `resource_allocations`. Para acomodações, atribuir a unidade física antes de ocupar inventário; consultar apenas a categoria não protege a disponibilidade.

Estadia usa `[check_in, check_out)`; espaço por horário usa `[início, fim)`. Um item ocupa no máximo um tipo de período. Serviço sem agendamento pode ter ambos nulos. A moeda é a da reserva. Fotos e descrição podem variar depois sem mudar o snapshot do item contratado.

### `resource_allocations`

A migration `0020_inventory_agenda`, descendente de 0019, implementa o recorte operacional
BASE-127–130: maintenance/internal e held/blocked/released/expired, com id, tenant_id,
property_id, resource_id, version, allocation_mode, occupancy_basis, exatamente um range,
quantity, reason obrigatório 1..1000, expires_at e created_at/updated_at. Exclusive exige
quantity 1; prazo não nulo é posterior à criação, inclusive em estados terminais.

FK composta para resources inclui tenant/pousada/id/mode/basis, com RESTRICT. Há UQ de
escopo, CHECKs de período finito/não vazio `[)` e exclusão GiST para exclusivos ativos
stay/time; btree_gist é mantida no downgrade. Índices de escopo/período/vencimento dão
suporte às páginas; vencimentos são escolhidos por prazo/id e locks seguem ordem UUID.
Histórico reutiliza audit_events com snapshots/versões antes/depois e autor human/system.
Não há booking_item_id nesta migration. IMP-014 acrescenta o vínculo obrigatório ao
item e o estado reserved para booking na mesma agenda.

O quadro abaixo conserva o alvo completo; completed permanece futuro.

Uma única agenda para bloqueios temporários, ocupações confirmadas, manutenção e uso interno.

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `resource_id` | `uuid FK resources` | Unidade física ou capacidade compartilhada. |
| `booking_item_id` | `uuid? FK booking_items` | Nulo para manutenção ou bloqueio interno. |
| `kind` | `text` | `booking`, `maintenance`, `internal`. |
| `status` | `text` | `held`, `reserved`, `blocked`, `released`, `expired`, `completed`. |
| `allocation_mode` | `text` | Cópia controlada do modo do recurso, para restrições do banco. |
| `stay_period` | `daterange?` | Ocupação por datas. |
| `time_period` | `tstzrange?` | Ocupação por instantes. |
| `quantity` | `integer` | Vagas consumidas; 1 para unidade exclusiva. |
| `expires_at` | `timestamptz?` | Obrigatório quando `status = held`. |
| `reason` | `text?` | Motivo de bloqueio. |

Exigir exatamente um período não vazio, limites finitos e ordem válida. `kind = booking` exige item associado; manutenção e bloqueio interno não devem fingir ser itens contratados. Período e modo devem coincidir com o recurso. Para um item de acomodação, recurso e período coincidem com o item; para serviço, coincidem com o inventário e agenda contratados. Uma alocação `reserved` não pode permanecer vinculada a item cancelado. Essas consistências são mantidas na mesma transação.

Uma reserva pendente só ocupa capacidade se possuir alocação ativa. Converter bloqueio em reserva atualiza a alocação, sem criar ocupação duplicada. Regras de concorrência estão na seção 13.

## 11. Recebimentos dos hóspedes

### `merchant_accounts`

Campos: `provider text`, `environment text`, `external_account_id text`, `status text`, `enabled_payment_methods jsonb`, `capabilities jsonb`, `secret_ref text?`, `verified_at timestamptz?`.

UQ `(provider, environment, external_account_id)` no escopo de credenciais do provedor. Identifica a conta recebedora da pousada. A conta Stripe usada para assinar o SaaS não substitui esse cadastro.

### `charges`

| Campo | Tipo | Finalidade |
| --- | --- | --- |
| `contact_id` | `uuid FK contacts` | Quem será cobrado. |
| `merchant_account_id` | `uuid FK merchant_accounts` | Quem receberá o valor. |
| `booking_id` | `uuid? FK bookings` | Reserva ou contratação associada. |
| `conversation_id` | `uuid? FK conversations` | Origem do atendimento. |
| `source_tool_execution_id` | `uuid? FK tool_executions` | Origem automática ou operação rastreável. |
| `description`, `contract_snapshot` | `text`, `jsonb` | Objeto e condições aceitas. |
| `amount_minor`, `currency` | `bigint`, `char(3)` | Valor positivo solicitado. |
| `status` | `text` | `pending`, `paid`, `failed`, `expired`, `cancelled`, `partially_refunded`, `refunded`. |
| `expires_at`, `paid_at` | `timestamptz?` | Prazos e liquidação. |
| `idempotency_key` | `text` | UQ `(tenant_id, idempotency_key)`. |

Uma reserva pode ter cobranças de sinal e saldo. Cobrança avulsa, sem `booking_id`, exige descrição e snapshot suficientes do serviço. O mesmo fluxo não pode gerar outra cobrança somente porque a resposta do provedor demorou.

### `payment_attempts`

Campos: `charge_id uuid FK charges`, `merchant_account_id uuid FK merchant_accounts`, `provider_payment_id text?`, `provider_checkout_id text?`, `payment_method text?`, `status text`, `amount_minor bigint`, `currency char(3)`, `provider_idempotency_key text`, `checkout_url text?`, `expires_at timestamptz?`, `confirmed_at timestamptz?`, `failure_code text?`.

UQ `(merchant_account_id, provider_payment_id)` quando não nulo e UQ `(merchant_account_id, provider_idempotency_key)`. Conta e moeda devem concordar com a cobrança. Várias tentativas não representam várias dívidas. Para a proposta inicial, cada tentativa paga o valor integral da cobrança; sinal e saldo são cobranças separadas.

Estados: `pending`, `processing`, `succeeded`, `failed`, `expired`, `cancelled`, `unknown`. Confirmar sucesso de duas tentativas para a mesma cobrança exige conciliação por possível recebimento duplicado, não uma segunda reserva. Não armazenar número completo de cartão nem código de segurança.

### `refunds`

Campos: `payment_attempt_id uuid FK payment_attempts`, `provider_refund_id text?`, `amount_minor bigint`, `currency char(3)`, `status text`, `reason text`, `requested_by_membership_id uuid FK memberships`, `approved_by_membership_id uuid? FK memberships`, `idempotency_key text`, `completed_at timestamptz?`.

UQ `(tenant_id, idempotency_key)`. Soma de reembolsos em processamento e concluídos não pode exceder o valor recebido, validada com bloqueio transacional da tentativa. Estado de cancelamento da reserva e resultado de reembolso são independentes.

## 12. Integrações, processamento e auditoria

### `integration_events`

Caixa de entrada de eventos externos, com deduplicação antes de aplicar seus efeitos.

Campos: `tenant_id uuid?`, `provider text`, `environment text`, `provider_scope_key text`, `external_event_id text`, `event_type text`, `payload jsonb`, `payload_hash text`, `status text`, `occurred_at timestamptz?`, `received_at timestamptz`, `available_at timestamptz`, `attempt_count integer`, `last_error text?`, `processed_at timestamptz?`.

UQ `(provider, environment, provider_scope_key, external_event_id)`. Escopo é a conta/aplicação/endpoint apropriado ao provedor. `tenant_id` pode ser nulo **somente durante resolução ou quarentena**, em acesso exclusivo do backend. Eventos não resolvidos nunca aparecem a usuários nem acionam agentes. A associação ao tenant vem da configuração autenticada da integração, não de um campo arbitrário enviado no payload.

Os estados incluem `received`, `quarantined`, `processed` e `failed`; `failed` já existe desde a migration `0005_durable_events`. Tenant nulo exige quarentena e o hash SHA-256 usa JSON canônico. A migration `0014_inbox_processing` adiciona `available_at` UTC, `attempt_count >= 0`, `last_error` como código sanitizado e índice de eventos recebidos disponíveis; não adiciona outro estado. O consumidor dedicado reivindica um evento elegível com `FOR UPDATE SKIP LOCKED`, exige tenant resolvido e liquida histórico e processamento atomicamente. Erros transitórios são adiados por `available_at`; falha de materialização faz rollback e a liquidação protegida só atualiza evento ainda `received`. Eventos em quarentena não entram no consumidor.

### `outbox_events`

Campos: `event_type text`, `aggregate_type text`, `aggregate_id uuid`, `deduplication_key text`, `payload jsonb`, `status text`, `available_at timestamptz`, `attempt_count integer`, `last_error text?`, `processed_at timestamptz?`.

UQ `(tenant_id, deduplication_key)`. Gravada na mesma transação da mudança de negócio. Exemplos: iniciar ingestão, sincronizar vetores, enviar mensagem, notificar responsável e comunicar reserva confirmada. Consumidores precisam ser idempotentes; uma fila não garante entrega exatamente uma vez.

Contrato implementado em IMP-005, descrito em DESIGN.md: usar `claimed_by text?`, `claimed_until timestamptz?` e `claim_token uuid?`. A migration 0005 acrescenta também `request_id uuid?` e `retry_safe boolean`, além de constraints de estados/posse. Estados: `pending`, `processing`, `processed`, `failed`, `uncertain`, `cancelled`. A unicidade `(tenant_id, deduplication_key)` usa NULLS NOT DISTINCT para eventos globais. Reivindicar eventos em transação curta com `FOR UPDATE SKIP LOCKED`; concluir/renovar somente com o token atual. Lease vencido permite recuperação, sem dispensar idempotência e conciliação do efeito externo. Índices devem atender eventos disponíveis e leases vencidos. Limite de tentativas, atraso e erro final permanecem visíveis.

### `usage_events`

Campos: `metric text`, `quantity numeric(20,8)`, `occurred_at timestamptz`, `source_type text`, `source_id uuid?`, `deduplication_key text`, `estimated_cost numeric(20,8)?`, `currency char(3)?`.

UQ `(tenant_id, deduplication_key)`. Exemplos: mensagem recebida, enviada, tokens de IA, tokens de embedding, bytes armazenados. Custos de IA e geração de embeddings devem ser distinguíveis. Relatórios agregam esses eventos; contagens não devem aumentar em cada tentativa repetida.

### `audit_events`

Campos implementados: `id uuid PK/FK audit_identity_keys`, `tenant_id uuid? FK tenants`, `actor_user_id uuid? FK users`, `actor_membership_id uuid?`, `entity_type varchar(80)`, `entity_id varchar(80)`, `action varchar(80)`, `occurred_at timestamptz`, `details JSON NOT NULL`. FK composta `(tenant_id,actor_membership_id)` → memberships RESTRICT; membership exige tenant e usuário. Identidade e referências operacionais usam RESTRICT.

Em IMP-004, o núcleo de auditoria de segurança é antecipado e reutilizado depois por IMP-005. Eventos globais de identidade podem ter tenant nulo; isso não concede acesso a dados tenant-scoped. Eventos imutáveis e sanitizados. Referência genérica `entity_type/entity_id` é deliberada para auditoria, não substitui FKs dos registros operacionais. Leituras administrativas de suporte exigem concessão temporária válida, escopo da pousada e auditoria mínima por operação; US19 limita apenas a retenção desses eventos canônicos.


### Retenção da auditoria de suporte — migration `0038_support_audit_retention`

`audit_identity_keys`: id UUID PK global e retired boolean NOT NULL. Backfill de IDs
existentes e UPSERT id=id RETURNING retired em cada INSERT de audit sincronizam RC/RR;
retired é irreversível e impede reuso entre tenants/categorias. Sem autor, conteúdo ou
FK para fonte apagável. Audit UPDATE é recusado; demais produtores preservam seu regime
transacional, inclusive erro nativo 40001 sob RR.

`support_audit_retention_receipts`: id UUID PK/FK para key, tenant_id FK RESTRICT,
occurred_at, recorded_at e removed_at opcional TIMESTAMPTZ; UQ(tenant_id,id). Cinco campos,
sem ator/grant/ação/details/hash. recorded_at≥occurred_at; removed_at≥recorded_at e prazo
UTC12meses inclusivo/clamped. Identidade/datas de origem imutáveis, remoção monotônica,
DELETE proibido. Receipt pode nascer ao criar hold e continuar sem removed_at.

`support_audit_retention_holds`: id UUID PK, tenant_id, event_id, reason_code,
responsible_user_id, created_by/at, review_at, released_at/by opcionais pareados.
UQ(tenant_id,id), FK composta (tenant_id,event_id)→Receipt e User/Tenant RESTRICT.
Motivo ASCII1..80 e ator ASCII1..120 controlados; review_at>created_at; release≥created_at
irreversível, fatos imutáveis e sem DELETE. Índice parcial de holds ativos por tenant/event.
Review não é expiração; holds liberados permanecem após remoção da fonte.

Funções SQL provam canonicalidade das oito ações support_grant, atores/JSON/tempos e
grant terminado; guardas deferred exigem fonte ausente+recibo marcado+key retired no
COMMIT. Downgrade recusa recibos, holds ou keys retired antes de DDL. Não há rotina de
expurgo de evidências neste recorte. Exportação não inclui as tabelas técnicas;
auditoria global/reservas e grants permanecem. Ver BASE-182 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/support-audit-retention.md).

## 13. Restrições essenciais e índices

### 13.1. Isolamento no PostgreSQL e no Chroma

Exemplo de FK que impede associar mensagem a conversa de outra empresa:

```sql
-- Ilustração: pressupõe as tabelas e colunas propostas já criadas.
ALTER TABLE conversations
  ADD CONSTRAINT conversations_tenant_id_id_key
  UNIQUE (tenant_id, id);

ALTER TABLE messages
  ADD CONSTRAINT messages_conversation_tenant_fk
  FOREIGN KEY (tenant_id, conversation_id)
  REFERENCES conversations (tenant_id, id);
```

Aplicar o mesmo padrão aos demais relacionamentos de tenant. Relações que também exigem o mesmo documento, conversa ou unidade precisam de FKs compostas adicionais ou validação transacional explícita.

Proposta adicional: políticas de Row Level Security no PostgreSQL, com contexto de tenant definido pelo servidor. A role da aplicação não deve ser superusuária nem possuir `BYPASSRLS`; proprietários de tabela podem ignorar políticas por padrão, o que precisa ser tratado na implementação. A documentação de [segurança por linha do PostgreSQL](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) detalha essas exceções.

Chroma deve ser acessado pelo backend autorizado. Não entregar credenciais vetoriais ao navegador nem deixar que prompts escolham collections ou filtros de tenant. IDs retornados são resolvidos e autorizados novamente no relacional.

### 13.2. Proteção da agenda

Não manter tabelas independentes de bloqueios e reservas sem um mecanismo comum de disputa da capacidade. `resource_allocations` concentra os dois tipos de ocupação.

Para recursos exclusivos, PostgreSQL usa restrições de exclusão para impedir sobreposição. Exemplo ilustrativo para estadias:

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE resource_allocations
  ADD CONSTRAINT exclusive_stay_no_overlap
  EXCLUDE USING gist (
    tenant_id WITH =,
    resource_id WITH =,
    stay_period WITH &&
  )
  WHERE (
    allocation_mode = 'exclusive'
    AND stay_period IS NOT NULL
    AND status IN ('held', 'reserved', 'blocked')
  );
```

Uma restrição equivalente usa `time_period` para recursos por horário. A abordagem utiliza os mecanismos documentados de [restrições do PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html). `allocation_mode` não pode ser escolhido livremente por quem cria uma alocação: deve corresponder ao recurso, por FK composta ou validação protegida.

Para recursos compartilhados, a restrição de exclusão acima não calcula soma de vagas. No IMP-013, a operação bloqueia a linha do recurso, verifica a ocupação em cada segmento afetado e só então insere ou altera alocações na mesma transação. A soma não pode ultrapassar `resources.capacity`; a verificação também se aplica a bloqueios internos.

Expiração de bloqueio exige mudança de estado. Não utilizar `now()` no predicado de um índice para supor que ele libera capacidade sozinho. O processamento deve expirar bloqueios vencidos sob o mesmo controle de concorrência antes de tentar ocupar a vaga; um job periódico é complementar. Pagamento tardio precisa revalidar disponibilidade, nunca ressuscitar automaticamente uma alocação expirada.

### 13.3. Controle da conversa

Assumir, devolver, transferir, encaminhar, encerrar e reabrir obtêm primeiro o
`ConversationControlLock`, depois bloqueiam tenant e linha da conversa e revalidam versão,
vínculo e permissões atuais. O adapter usa `pg_try_advisory_xact_lock` na sessão da
requisição. O lock continua até o commit ou rollback; conflito conhecido retorna HTTP 409.
Mudança da conversa, evento de controle, auditoria e estado de handoff são confirmados na
mesma transação.

`ConversationDispatchMutex` usa a mesma chave estável de tenant/conversa e já tem um
adapter por `pg_try_advisory_lock` em conexão dedicada `AUTOCOMMIT`. Seu pool é limitado a
duas conexões (`max_overflow=0`, timeout de 5s); o lock de sessão abrange o bloco externo
sem manter transação de negócio aberta. O adapter invalida conexão se não puder comprovar
a liberação. IMP-010-A usa esse mutex no despacho, mantendo transações curtas
antes/depois do I/O. Runtime do agente e anexos permanecem futuros.

### 13.4. Índices de leitura prioritários

| Consulta | Índice ou estrutura proposta |
| --- | --- |
| Empresas do usuário | `memberships (user_id, status)` e UQ `(tenant_id, user_id)`. |
| Caixa de entrada | `conversations (tenant_id, last_message_at, id)` e `conversations (tenant_id, channel_id, status, mode)`. |
| Histórico | UQ `messages (tenant_id, conversation_id, sequence)` e índices de evento de inbox e chave de nota. |
| Pendências | Índice único parcial em `conversation_handoffs (tenant_id, conversation_id)` para estados ativos. |
| Notificações | `conversation_notifications (tenant_id, recipient_membership_id, created_at, id)` e UQ de chave de deduplicação. |
| Inbox de canal | `integration_events (available_at, received_at, id)` para estado `received`. |
| Documentos da empresa | `documents (tenant_id, status)` e `document_versions (tenant_id, processing_status, publication_status)`. |
| Metadados frequentes | Índices por categoria, unidade, recurso, serviço e vigência nas versões; `GIN(metadata)` apenas se as consultas justificarem. |
| Associação vetorial | UQ de chunk/índice em `vector_records` e índice por `sync_status`. |
| Publicação e limpeza | Jobs por `(tenant_id, document_id, created_at, id)`; uma publicação não terminal por documento e um índice ativo por empresa/ambiente. |
| Agenda | Índices de exclusão dos recursos exclusivos; índice `(tenant_id, resource_id, status)` para alocações. |
| Reservas do cliente | `bookings (tenant_id, contact_id, created_at)` e UQ de referência. |
| Pendências financeiras | `charges (tenant_id, status, expires_at)` e referências externas das tentativas. |
| Eventos a processar | `outbox_events (status, available_at)` e `integration_events (status, received_at)` para workers autorizados. |
| Consumo | `usage_events (tenant_id, metric, occurred_at)`. |

As FKs e índices devem ser detalhados nas migrations; não supor que cada FK cria automaticamente um índice no lado referenciador.

### 13.5. Validações básicas de domínio

- Valores de cobrança e reembolso positivos; descontos e totais não negativos. Desconto não pode exceder o valor bruto do item.
- Capacidades, quantidades e número de participantes positivos; ocupação respeita a capacidade do recurso e a política do serviço.
- Datas finais posteriores às iniciais, vigências coerentes e ambos os marcos do trial preenchidos juntos.
- Estados persistidos limitados a valores conhecidos, com transições comerciais verificadas pela operação responsável.
- Turnos016 possuem FKs scoped para trigger/output/conversa e usam o dispatcher010; mensagens não recebem agent_run_id de simulação. Ferramentas transacionais futuras mantêm vínculos e autorização próprios.
- Publicação, troca de versão, criação de reservas e alterações financeiras gravam seus eventos na mesma transação dos dados relacionais.
- Exclusão física precisa considerar originais, chunks, vetores e snapshots; `deleted_at` sozinho não realiza o descarte dos dados.

## 14. Recorte de implementação

Esta seção preserva o escopo funcional planejado das entregas. O código atual contém o
perfil e catálogo do IMP-007, a recepção de WhatsApp do IMP-008 e o histórico, consultas,
controle e consumidor da inbox do IMP-009. As migrations `0013_conversations` e
`0014_inbox_processing` criam o histórico/controle e adicionam agenda de retentativa à
inbox. IMP-013 acrescenta a agenda operacional na migration 0020; tabelas de solicitação,
reserva e item foram implementadas por IMP-014 em0021–0023.

### Entrega 1 — Piloto operacional

Implementar identidade, tenants, múltiplas unidades, concessão administrativa de piloto, arquivos, canais de WhatsApp, contatos, conversas, mensagens, intervenção humana, agentes, documentos, ingestão automática, vetores, eventos, auditoria e personalização da marca. O bloco de conhecimento inclui perfis de embedding, jobs e sincronização desde o início.

Catálogo, preços, `reservation_requests`, `bookings`, itens e `resource_allocations` também fazem parte da primeira entrega: a equipe consulta a agenda e registra reservas manualmente. A agenda interna é a fonte oficial inicial. Ferramentas transacionais do agente ficam desabilitadas; infraestrutura para bloqueios temporários comerciais evolui na entrega correspondente.

### Entrega 2 — Entrada comercial SaaS

Adicionar cadastro público, planos, trial, assinaturas e faturas Stripe com política de direito de uso. A migração da concessão de piloto para uma condição comercial precisa ser explícita, sem fabricar histórico financeiro ou iniciar trial retroativamente.

### Evolução comercial e extensões

Adicionar Instagram, contas recebedoras, cobranças, tentativas e reembolsos conforme o escopo aprovado. Habilitar confirmação autônoma somente depois das garantias de concorrência, intenção do cliente, aprovação e conciliação.

Detalhar permissões customizadas, concessões temporárias de suporte, pedidos de exportação/exclusão e campanhas pós-estadia conforme a implementação. A política de dados deve ser definida antes de produção. Este modelo não pretende ser um DDL antecipado de todos os módulos futuros.

## 15. Decisões abertas

| Decisão | Proposta inicial |
| --- | --- |
| Banco transacional | Definido: PostgreSQL com SQLAlchemy e Alembic. |
| Backend vetorial | ChromaDB preferencial; pgvector como alternativa. |
| Modelo de embedding | Ainda não escolhido; perfil, revisão e dimensão devem ser explícitos. |
| Quem calcula os embeddings | Aplicação com provedor configurado; função do Chroma é alternativa. |
| Organização de collections | Uma por tenant, perfil e geração inicialmente; validar escala e operação. |
| Publicação após ingestão | Embeddings automáticos; definir se conteúdo será publicado automaticamente ou após revisão. |
| Armazenamento dos originais | Serviço de objetos privado, ainda não escolhido. |
| Auth e permissões | Definido em IMP-004: autenticação própria com Argon2id e JWT stateless Bearer; `users.auth_version` permite revogação. Não há cookie ou sessão persistida. Papéis fixos por tenant; ACL granular por unidade permanece fora da base. |
| Múltiplas unidades | Definido: uma ou mais pousadas/unidades por tenant desde a primeira entrega. Fluxo de seleção em canais compartilhados ainda pendente. |
| Stripe e recebimentos | Assinatura SaaS separada da conta recebedora dos hóspedes; modelo de repasse pendente. |
| Agenda externa | Agenda interna definida como fonte oficial inicial; operação de entrada de reservas externas e sincronização futura ainda a detalhar. |
| Retenção | Política operacional aprovada em DATA_POLICY.md/BASE147; validação fiscal/financeira/documentos específicos e obrigação de logs ainda pendentes. Execução de simulações em0035, atendimentos em0036, conhecimento manual elegível em0037 e auditoria canônica de suporte em0038/0039 e de limpeza de exportações em0040; demais categorias exigem seus contratos. |

## 16. Referências técnicas

- [PostgreSQL — constraints e integridade referencial](https://www.postgresql.org/docs/current/ddl-constraints.html).
- [PostgreSQL — segurança por linha](https://www.postgresql.org/docs/current/ddl-rowsecurity.html).
- [Chroma — inclusão de documentos, embeddings e metadados](https://docs.trychroma.com/docs/collections/add-data).
- [Chroma — filtros por metadados](https://docs.trychroma.com/docs/querying-collections/metadata-filtering).
- [pgvector — projeto e documentação oficial](https://github.com/pgvector/pgvector).

## Extensão SQL0039 — auditoria de impedimentos liberados (US20)

Revision Alembic `0039_support_hold_audit_ret`, arquivo
`0039_support_hold_audit_retention.py`; nenhuma tabela, coluna, FK ou formato de recibo
novo. Reutiliza audit_identity_keys/support_audit_retention_receipts/holds de0038.
Parent hold e recibo da fonte original permanecem; a fonte AuditEvent original pode
estar ausente. Somente os dois audits administrativos canônicos podem ser apagados.

Funções originais de0038 são copiadas por definição controlada para
support_audit_grant_is_canonical/support_audit_grant_has_ended. Funções públicas
support_audit_is_canonical/support_audit_grant_ended recebem wrappers CREATE OR REPLACE,
com OIDs preservados. Novo support_audit_is_target(a) reúne exatamente oito ações da
categoria support_grant e duas support_audit_retention. R67a restringe prontidão de grant
a seu entity_type, pois IDs de grants/holds podem coincidir entre tabelas.

Prova administrativa une h.id::text=entity_id e mesmo tenant; atores nulos, JSON apenas
operator string igual a created_by/released_by, occurred_at até assessment e cronologia
R67: created≥created_at e≤released_at quando existente; released≥released_at com par de
liberação presente. h.event_id<>audit.id impede autorreferência. Canonicalcreated não
exige liberação; prontidão exige parent released_at≤assessment. Não recursa nem consulta
fonte original/estado atual do responsável. Hold próprio ativo preserva o audit.

Upgrade sem DML; downgrade com locks ACCESS EXCLUSIVE NOWAIT recusa qualquer recibo/hold/
key retired antes de DDL, inclusive história legada. Sem evidência, restaura definições
públicas originais preservando OIDs e remove helpers/predicado de0039. Gate/convergência
US20 separados; BASE-184 e [contrato](../SDD/specs/017-data-lifecycle/contracts/support-hold-audit-retention.md).

## Extensão SQL0040 — auditoria da limpeza de exportações (US21)

Revision `0040_export_cleanup_audit_ret`, arquivo `0040_export_cleanup_audit_retention.py`.
Nenhuma tabela/coluna/FK nova. Reutiliza audit_identity_keys/receipts/holds e consulta
somente metadados tenant-owned de tenant_export_artifacts/tenant_exports. Artifact/Job/
tokens/outbox e recibos operacionais permanecem. Não armazena purging_at novo nem projeta
storage_key/checksum/token/JSON para aplicação.

R68 exige ArtifactID textual, Tenant e Job coerentes, atores nulos e JSON únicojob_id
string canônica. Mínimo COALESCE(expires_at,created_at+7diasUTC);purged_at presente≥mínimo.
Started:PURGING/PURGED,occurred≥mínimo e≤purged_at quando presente. Purged:PURGED com
purged_at,occurred≥purged_at. Todooccurred≤assessment. Canonicalstarted permite PURGING;
prontidão sóPURGED/purged_at≤assessment, semJobEXPIRED/currentArtifact/outboxACK. Recibo
pré-PURGED válido,holdpróprio ativo/reviewvencida protegem. Próprio audit vence em12meses,
sem alterar7dias da cópia ou reiniciar prazo por confirmação tardia.

Três helpers support_audit_0039_is_canonical/support_audit_0039_grant_ended/
support_audit_0039_is_target guardam definições
públicas0039 controladas. CREATEORREPLACE mantém os três OIDs públicos e scope12pares.
Ramo prontidão legado exclui categoria export para evitar UUID emprestado entre tabelas.
Upgrade semDML;downgrade ACCESS EXCLUSIVE NOWAIT em Audit/keys/receipt/holds/Tenant/Job/
Artifact recusa qualquerhistória antesDDL;semhistória restaura corpos/OIDs0039 e remove
helpers0040. Gate/convergênciaUS21 emverification.md,semconclusão presumida. BASE186 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/export-cleanup-audit-retention.md).

## Extensão SQL0041 — uso ativo de originais por exportação (US23)

Revision/arquivo `0041_export_file_leases` acrescenta `export_file_leases`, coordenação
técnica ativa sem histórico, TTL ou released_at. Seus seis fatos NOT NULL são tenant_id,
job_id, artifact_id, attempt, file_id e created_at; IDs UUID, attempt integer e created_at
timestamptz. PK(artifact_id,file_id);
FK(tenant_id,job_id,artifact_id,attempt)→tenant_export_artifacts(tenant_id,job_id,id,attempt)
RESTRICT; FK(tenant_id,file_id)→files(tenant_id,id) RESTRICT; CHECK attempt≥1;
índice(tenant_id,file_id). Não copia descritores, conteúdo ou JSON para a lease.

INSERT exige RC, locks Tenant→Job→Artifact→File, JobBUILDING/ArtifactRESERVED, ponteiro e
tentativa atuais, FileREADY sem deleted_at e created_at≥Artifact.created_at. UPDATE de
lease recusa até no-op; DELETE exige próprio ArtifactPURGED com purged_at. Adapter exige
RC mesmo vazio, valida todos os descritores atuais sob FOR UPDATE/populate_existing,
ordena UUIDs e usa lotes≤500 para locks/inserts. União idempotente preserva created_at.
Autoridade/claim/deadline completos são revalidados pelo caso de uso antes/depois da
admissão. Cleanup grava PURGED, remove só suas leases e audita atomicamente.

Guard de File compara tenant/id/status/deleted_at/storage_key/size/checksum/name/mime:
alteração exige RC e recusa lease ativa, sem adquirir Tenant após já travar File. FK
impede DELETE protegido. Guards negam TRUNCATE de leases presentes e de Artifact com
leases/âncora PURGED, inclusive CASCADE; DELETE de ArtifactPURGED também é negado.
Fatos/monotonicidade existentes do Artifact permanecem. Downgrade RC adquire ACCESS
EXCLUSIVE NOWAIT em lease/File/Artifact e recusa leases/âncorasPURGED antes de DDL.
Sem bypass de produto; reset privilegiado pertence somente às fixtures de DB_test.
DROP/DISABLE TRIGGER privilegiados não são cobertos.

BASE190; implementação publicada, gate proporcional aprovado/convergência concluída. Sem novo
prazo, API/CLI ou purgeFile; novas admissões não certificam versões antigas/outros
leitores, backup/provedor/fiscal ou017/018G1. [Contrato](../SDD/specs/017-data-lifecycle/contracts/export-original-uses.md).


## Coordenação física e transacional de órfãos — US25/US26, sem DDL

O armazenamento privado mantém `.guards/{storageUUID}/.lock` estável, `.sealed` de
revogação e `.mutation` como UUID opaco renovado atomicamente antes de cada tentativa
`put`, inclusive quando o payload já existe. São controles locais privados, sem PII,
TTL, conteúdo ou nova linha SQL; payload e mtime existentes permanecem imutáveis.
Observação efêmera de órfão contém chave/versão/dev/inode/mtime e só permite descarte
condicional sob EX se a identidade e o corte técnico continuam válidos.

Os três caminhos de cadastro e o reconciliador compartilham advisory xact lock por
storage_key em READ COMMITTED, na mesma sessão até COMMIT/rollback. O coletor captura
observação antes da consulta de cadastro; a versão protege inclusive a perda da conexão
seguida de retry que registra o mesmo inode. Sem migration além de0041, Filepurge,
cobertura de SQL privilegiado/restore/versões antigas ou bytes já copiados. BASE196 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-mutation-coordination.md).


## Admissão de referências a File —0042, US27

Migration0042_file_reference_admission acrescenta protect_file_reference_admission(),
VOLATILE,e quatro triggers zz_file_reference_admission BEFORE INSERT OR UPDATE em
tenant_branding.logo_file_id/commercial_media.file_id/document_versions.file_id/
message_attachments.file_id. Nenhuma tabela,coluna,model,índice ou linha nova.
Novo vínculo exigeRC,FileFORUPDATE atualREADY/deleted_atNULL/mesmoTenant/purposecorreto.
Logo=brand_logo,mídia=commercial_media,versão=knowledge;anexocommercial=commercial_media,
received/upload=message_attachment. NULL/tenant+keyinvariáveis(+originanexoinvariável)
retornamantesRC;CHECKs/imutabilidade0017 eguard0037continuam. OrdemzzexecutaFileapós
Tenant0037semadquirirTenantno novo guard. Códigos23514fixos semPII.

Upgrade/downgradeRCtravam5tabelasACCESS EXCLUSIVENOWAIT na mesmaordem;downgrade0042
sóremove4triggers/funçãonova,preservandodados/guards0041/0037. Admissãonãoautoriza
FileUPDATEpurge comreferênciasanteriores;futuropurger precisa rechecá-las sobFilelock.
SemFilepurge/política/HTTPnovo. BASE198 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-reference-admission.md).


## Referências existentes protegem descritor File —0043,US28

FunçãoVOLATILE protect_file_business_reference/triggerzz_file_business_reference_update
BEFOREUPDATEfiles,após export_file_descriptor_update0041. Tupla tenant_id/id/status/
deleted_at/storage_key/size_bytes/checksum/original_name/mime_type/purpose:no-op retorna
antesRC;mudança exigeRC eEXISTS porOLDtenant/id embrandinglogo,commercial_media,
document_versions,message_attachments,semestado/finalidade daorigem filtrar a proteção.
Qualquerreferência recusa23514 sanitizado. UPDATEjádetémFile;semTenantlock oulocksdeorigens.

Índices ix_commercial_media_tenant_file/ix_document_versions_tenant_file em(tenant_id,file_id),
refletidos nosmodels. DDLRC/5tabelasACCESS EXCLUSIVENOWAIT mesmaordem0042 nosdoissentidos;
downgrade removeapenasnovotrigger/função/2índices,semDML/backfill/alterarOID0041/0042.
FKscontinuamimpedindoDELETEreferenciado. Histórico anterior não corrigido;desvinculação
ouFilepurge exigecontratopróprio. Contratoexportpurpose-only nãoampliado. BASE200 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-business-references.md).


## Auditoria de catálogo no executor de retenção —0044, US30

Sem tabelas, colunas, índices ou backfill novos. Os12 pares resource_type/resource/service/
commercial_media × created/updated/archived somam24 pares explícitos no predicado público.
Helpers0043 preservam as definições anteriores; CREATE OR REPLACE conserva assinaturas e
OIDs das três provas públicas. catalog_audit_is_target e catalog_audit_is_canonical
reconhecem os formatos históricos, autoria por Membership/tenant/User, UUID canônico,
cronologia e versão plausível. Casts são precedidos de validação de tipo, formato e limite.
Status, File e dimensões históricos não precisam coincidir com o objeto atual.

Prontidão é o fato canônico já ocorrido; não exige arquivamento do cadastro. Reutiliza
recibos de cinco fatos, holds, ledger global, guards deferred e contagem após COMMIT.
Os dados de negócio e arquivos não são removidos. DDL exige RC e locks ACCESS EXCLUSIVE
NOWAIT, na mesma ordem nos dois sentidos. Downgrade recusa qualquer recibo/hold/chave
aposentada, restaura corpos anteriores com os mesmos OIDs e remove só helpers próprios.
BASE204 e [contrato](../SDD/specs/017-data-lifecycle/contracts/catalog-audit-retention.md).


## Auditoria de preços/políticas e JSON legado —0045, US31

Sem tabelas, colunas, índices ou backfill novos. pricing_audit_is_target/canonical
acrescentam seis pares explícitos e catalog_audit_is_target/canonical delegam os24
anteriores aos backups0044; escopo total30. O corpo público de canonicalidade também
fica em backup0044. Três backups e dois helpers novos; cinco OIDs/assinaturas preservados.
Rate exige origem/autor/tenant/versão/cronologia, envelope version/target/price_unit/currency
exato, alvo histórico tipado ainda existente na mesma propriedade/empresa e moeda/unidade
válidas. Policy usa version/code/status, códigoASCII1–80 não branco e status conhecido.
Não compara metadados históricos mutáveis ao cadastro atual.

WrappersPLpgSQL capturam somente22P02/22P05/22003 e retornamfalse/unknown; outros erros
propagam. JSON válido não representável emJSONB não é alterado nem removido. O mesmo
executor conserva12 meses/holds/recibos/ledger/deferred/contagem pós-COMMIT. DDLRC trava10
tabelas em ACCESS EXCLUSIVE NOWAIT nos dois sentidos; down recusa qualquer recibo/hold/
keyretired, restaura três corpos/OIDs e remove cinco funções próprias. Nenhum cadastro,
preço, texto de política, reserva ou File apagado. BASE206 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/pricing-audit-retention.md).


## Conteúdo de conversas —0046, US32

`conversation_retention_epochs`: id/tenant_id/conversation_id/control_version/
through_sequence/last_activity_at/message_count/inbox_count/recorded_at/removed_atnullable.
FKRootscoped RESTRICT,UQs tenant/id,tenant/root/id,tenant/root/through_sequence; contagens
plausíveis,180dias (4320h) e remoção≥registro. Epochpending só pode existir dentro daTx;
guardsdeferred exigem retirada integral de fontes/keys/Inbox antesCOMMIT. Final imutável.

Desde a revisão 0076, `closure_id` referencia `tenant_closures(tenant_id, id)` em conjunto com o tenant do comprovante. Na retirada antes de 180 dias, o banco exige o encerramento vigente com carência vencida. A coluna é nula nos comprovantes ordinários. A revisão 0077 exige o vínculo também no encaminhamento automático sem fonte cuja retirada depende do encerramento, inclusive depois de 180 dias. A reversão da revisão exige ausência de histórico antecipado.

`conversation_retention_holds`: id/tenant_id/conversation_id/reason_code/
responsible_user_id/created_by/created_at/review_at/released_at?/released_by?. FKRoot eUser,
UQtenant/id; motivoASCII/atorcontrolado/revisãoapóscriação/liberaçãocompleta. Índiceholdativo;
reviewvencida não libera. Release mantém fatos e responsável histórico.

`message_identity_keys`: PKUUIDglobal,tenant_id/conversation_id/sequence/inbox_event_id?/
client_message_key?/retirement_epoch_id?. UQtenant/id e tenant/root/seq, inboxglobal e
clientkeyscoped emíndicesparciais; FKRoot e epoch scoped. Backfill sóidentidade técnica;
semFKretroativo aInbox para preservar legado órfão. Message.id referenciaKey.id.
UPSERTreal mantém concorrência e rejeita reuso/identidade divergente inclusive emRR.

`integration_events` acrescenta retirement_epoch_idnullable comFK(tenant,id) paraepoch e
payload_hashnullable. CHECK ativo exigehash; retirado exigeprocessed/tenant/payload{} e
hashNULL. Identidades externas/UQs/processedAt permanecem. Readfresh retorna ausência de
conteúdo, projeçãoInboxRetirement expõe sótrêsUUIDs. Guards preservam registro retirado e
TRUNCATE das cinco tabelas de fonte/evidência; next_sequenceRoot não retrocede.

Provasdo subconjunto, escopos e fronteiras são rechecados sob controltry→Tenant→Root→
fontesNOWAIT comsavepoint, RCdesdeprimeiroSQL. Contexto de reserva inclui contato mesmo
semconversation_id. Epoch não é tombstone doRoot e não autoriza retirada de conteúdo novo.
Downgrade exigeRC/locks ACCESS EXCLUSIVE NOWAIT e recusa qualquer epoch/hold/marker antesDDL.
Sem novoFilepurger/descarte decontato/reserva/ZIPready. BASE208,
[contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-content-retention.md).


## Originais de anexos recebidos —0047, US33

`file_identity_keys`: id(UUID PKglobal), tenant_id, storage_key(UUID único global),
retirement_id opcional. Backfill técnico deFiles atuais e FKFile.id→Key.id. UQs de escopo
e binding permitem FK circular deferred à intenção; UPSERT real e guards mantêm a
identidade/aposentadoria irredutíveis, inclusive quando uma escrita usa snapshotRR.
Nenhum nome, checksum, MIME ou conteúdo é copiado para essa key.

`attachment_original_retirements`: id/tenant_id/conversation_id/epoch_id/message_id/
attachment_id/file_id/storage_key/download_event_id/download_version/recorded_at/
deactivated_at?/purged_at?. São13 campos; datasTIMESTAMPTZ finitas, versãoINTEGER≥0,
inativação≥registro e término exige inativação anterior. UQs de escopo, bindingFile,
file_id, attachment_id e storage_key; FKs scoped para epoch eFilekey, não para fontes
Message/Attachment elimináveis. Índices de pendentes e conversa. Fields não conservam
nome, hash, URL ou corpo. Estado pending não pode confirmar isoladamente.

0047 preserva nomes/assinaturas/OIDs e guarda os corpos anteriores de sete funções0046,
incluindo protect_message_identity_key. A prova inclui até10 mídias de posições contínuas,
pareamentoInbox/Message/Attachment/File e download terminal canônico. Compartilhamento e
qualquer lease conservam File; expiração isolada não libera uso. Provas anteriores de
contexto e180dias continuam. SourceKeys→Attachments→Messages/Inbox, FileDELETED após
desvinculação e epoch completo somente com intenções inativas: tudo na mesma transação.

Três novos guards deTRUNCATE protegem Filekeys/intents/Files; deferred e guards de linha
rejeitam omissão/parcial/restauração. Retirada sob epochpending exige intenção por anexo,
sem nova política para operações fora do executor. Descritor retirado fica congelado até
limpeza: I/O sela/drena, remove temporários atribuíveis antes do payload efsync foraSQL;
nova transação confirma Filemetadata removido e purged_at. Guard SQL valida protocolo/
atomicidade; a aplicação confiável confirma o término físico efetivo, sem alegar observá-lo
no banco. Hold posterior não desfaz intenção já confirmada.

Downgrade exigeRC e locks ACCESS EXCLUSIVE NOWAIT e recusa qualquer intenção/keyaposentada
antesDDL, restaurando corpos/OIDs. Sem TTL genérico, limpeza de outras finalidades, deploy
ou certificado de backup/provedor. BASE210,
[contrato](../SDD/specs/017-data-lifecycle/contracts/attachment-original-retention.md).


## Auditoria administrativa de canais —0048, US34

Sem tabela ou coluna nova. channel_audit_is_target/canonical provam trêspares
channel × created/connection_configured/disconnected e levam oexecutor a33pares.
Detalhes JSONoriginal exatamente provider/environment strings semduplicatas; autoria
Member/User/Tenant, Channel e históricoConnection porambiente/versão/datas coerentes.
Não comparar estado/configuração atuais comfato histórico; desconexão implícita durante
configure não prova audit disconnected. Ausência/ambiguidade preservaunknown. Apenas
22P02/22P05/22003 na conversãoJSON são preservados, falhasinfra propagam.

Trêsfunçõespúblicas support_audit_is_target/is_canonical/grant_ended mantêm OIDs e têm
backupsexatos support_audit_0047_*; wrappers exclusivos delegam antigasfamílias, cinco
funçõescatálogo/preços intactas. RC/oitotabelasACCESS_EXCLUSIVENOWAIT antesDDL. Downrecusa
qualquer receipt/hold/identityretired antesalteração, restauracorpos exatos semDMLnegócio.
Prazo12mesesUTC poroccurred_at, holds/recibos/ledger eCLI atuais semmudança. Nenhuma
limpeza deChannels/Connections/credenciais/conversas, novaAPI/autorun oupolítica.
Core6b9f014/gate94242db:173distintosPASS/zero skips; convergência pendente/017parcial.


## Textos humanos entregues e ledger de despacho —0049, US35

`dispatch_identity_keys` tem cinco campos: ID global, tenant, conexão, SID opcional e
marker do epoch. Backfill preserva despachos ativos. O UPSERT real e a unicidade parcial
conexão/SID reservam identidades mesmo sob RR; SID e marker são irreversíveis.
`human_dispatch_retirements` tem dez campos: ID do despacho como PK, tenant, conversa,
epoch, mensagem, outbox, conexão, SID, estado terminal e criação original do despacho.
FKs escopados e guards exigem fonte comprovada e retirada atômica; o recibo não guarda
corpo, fingerprint, telefone ou nome. Datas de registro/remoção vêm do epoch.

A prova exige texto humano com fingerprint SHA256UTF8 correspondente, member e conexões
coerentes, send_text processado sem claim e todo o conjunto canônico de callbacks, com
uma testemunha do estado delivered/read. Aceitação pelo SDK não basta. Última atividade
considera processamento e callbacks. Recibo e ledger são preparados enquanto fontes
existem, MessageKeys são retiradas, Dispatch precede Message no DELETE e a consistência
é deferida até o COMMIT. Inbox_count segue somente inbound. Callbacks atuais de sete
campos técnicos, sem endereços, permanecem sob o desenho de dedupe.

Seis funções públicas mantêm OIDs e corpos anteriores em backups0048. Outbox reconhece
recibo após remoção para não bloquear epochs futuros. Lowerlocks NOWAIT no savepoint,
RC e manutenção conservadora preservam contratos anteriores. Downgrade recusa evidência
US35 e preserva epochs US32/33. Leitores de recibo só aceitam epoch confirmado e marker
com vínculo exato; os registros técnicos novos não são exportados como dados de negócio.

Chave retirada nega novas variantes antes de FileStorage ou queue. Worker sob advisory,
SDK tardio e callback autenticado congruentes não reconstroem nem geram novos efeitos.
HTTP fixa RC antesJWT/primeiroSQL. CLI de conversa/holds/recibos continua a interface,
sem novo endpoint/agendamento/deploy. Core8b193a9 e gate8640253:195 testes distintos
aprovados, zero skips. A convergência da US35 foi concluída em `df4cbe2`. Esse incremento
preservou contatos, reservas, fontes excluídas e cópias externas.

## Retirada cadastral de contato — 0050, US36

| Tabela | Campos | Vínculos e invariantes |
| --- | --- | --- |
| `contact_erasures` | 14 campos: `id`, `tenant_id`, `contact_id`, `contact_identity_id`, `conversation_id`, `last_activity_at`, `recorded_at`, `erased_at`, `epoch_count`, `message_key_count`, `hold_count`, `audit_count`, `outbox_count`, `event_count` | PK `id` em UUID v4 e vínculo por `(tenant_id, id)`. As três referências de origem são UUIDs transitórios, sem FK aos cadastros removíveis. Antes da conclusão, as três estão presentes. Com `erased_at` preenchido, as três ficam nulas. |
| `contact_opaque_identity_keys` | 4 campos: `id`, `tenant_id`, `entity_kind`, `retired` | PK global em UUID v4, FK para tenant e tipo `contact`, `identity` ou `conversation`. O indicador de retirada é irreversível. Sem FK para recibo ou mapeamento entre ID cadastral e âncora. |

O recibo registra UTC. `recorded_at` exige ao menos 180 dias desde `last_activity_at`
e `erased_at` pode coincidir com `recorded_at` ou ser posterior. Os contadores são
inteiros não negativos. Epochs, chaves de mensagem e eventos têm contagem positiva.
Gatilhos diferidos impedem confirmar recibo pendente, referências antigas ou remoção
parcial. O resultado completo preserva datas e contagens técnicas e elimina nome,
telefone e IDs antigos, inclusive UUIDs v5 previsíveis.

`conversation_retention_epochs`, `message_identity_keys` e `conversation_retention_holds`
aceitam exatamente um ramo, `conversation_id` para a conversa viva ou `erased_subject_id`
para o recibo no mesmo tenant. O ramo opaco exige epoch concluído, chave aposentada ou
hold liberado, respectivamente. A chave de mensagem mantém vínculo diferido com o epoch
do mesmo tenant e sujeito, e o ramo opaco exige `client_message_key` nulo. Leitores do
ramo vivo deixam de materializar as linhas remapeadas.

O backfill registra UUIDs v4 vivos. Novas linhas em `contacts`, `contact_identities`
e `conversations` exigem UUID v4 e UPSERT no registro global. Linhas legadas vivas
mantêm identidade e tipo. IDs v4 aposentados ficam reservados e UUIDs v5 removidos não
entram no registro global. Esse registro não mantém correspondência entre o ID cadastral
aposentado e a âncora final.

Em auditoria, apenas o campo exato de sujeito aprovado é remapeado. Os fatos e a
retenção de 12 meses permanecem. No outbox, só `conversation_id` do envelope terminal
canônico `agents.pilot.message.v1` é remapeável. Referências incertas protegem o
conjunto, inclusive em JSON original com chaves repetidas ou Unicode escapado.
O downgrade preserva seis OIDs e rejeita evidência de retirada antes do DDL.
BASE-216 e [contrato](../SDD/specs/017-data-lifecycle/contracts/contact-erasure.md).

## Auditoria operacional de conversas — 0051, US37

A revisão `0051_conversation_audit_ret` altera apenas funções SQL. O executor passa a
cobrir 42 pares de categoria e ação com as tabelas atuais de auditoria, chaves, recibos
e holds. O prazo é de 12 meses de calendário em UTC desde `occurred_at`. As novas
provas leem eventos de conversa, inbox aposentada e sua chave de mensagem, epochs,
holds e a política atual, com vínculos de tenant e autoria. Política antiga ou sujeito
opaco sem testemunha suficiente fica como `unknown`.

`support_audit_is_target(audit_events)`,
`support_audit_is_canonical(audit_events, TIMESTAMPTZ)` e
`support_audit_grant_ended(audit_events, TIMESTAMPTZ)` preservam assinaturas e OIDs.
Os 33 pares anteriores delegam às cópias exatas `support_audit_0050_*`. O helper
`conversation_audit_is_target(TEXT, TEXT)` seleciona os nove pares novos. A prova de
origem continua aplicável após a chave de auditoria ser aposentada dentro da transação.
As seis funções da 0050 e as estruturas de retirada cadastral são preservadas.

`READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT` protegem a manutenção. O downgrade
recusa recibos, holds ou chaves de auditoria aposentadas antes de restaurar os três
corpos anteriores. BASE-218 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-audit-retention.md).

## Recibos de originais purgados na retirada cadastral — 0052, US38

`attachment_original_retirements` mantém seus 13 campos. `conversation_id` admite
`NULL` apenas em intenção purgada que passou para o ramo opaco sob retirada cadastral
válida. Nesse ramo, a âncora é `erased_subject_id` do epoch correspondente e referencia
um `contact_erasures` concluído. O recibo de original conserva os demais 12 campos,
a identidade técnica do arquivo e a prova de download, sem nova coluna de âncora.

| Restrição | Efeito |
| --- | --- |
| `fk_attachment_original_retirements_epoch` | FK de `(tenant_id, conversation_id, epoch_id)` para o epoch da conversa viva. Mantém `ON DELETE RESTRICT` e passa a `DEFERRABLE INITIALLY DEFERRED`. |
| `fk_attachment_original_retirements_epoch_scope` | FK estável de `(tenant_id, epoch_id)` para `conversation_retention_epochs(tenant_id, id)`, com `ON DELETE RESTRICT`. Continua válida com `conversation_id` nulo. |
| `ck_attachment_original_retirements_erased` | Requer `purged_at` preenchido quando `conversation_id` é nulo. Guards e validações diferidas exigem prova terminal e retirada cadastral completa. |

A projeção terminal de leitura expõe `id`, `tenant_id`, `epoch_id` e `purged_at`.
Trabalho antigo que conserva a intenção viva não pode gravar, desativar arquivo ou
remover metadados pelo ramo opaco. Dez funções públicas mantêm suas assinaturas e OIDs,
com cópias exatas em `poce_0051_*`. O guard de epoch e os wrappers de auditoria da
US37 são preservados. O downgrade recusa intenções opacas antes do DDL. BASE-220 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/purged-original-contact-erasure.md).

## Auditoria de purga de originais — 0053, US39

A revisão `0053_original_purge_audit` inclui `attachment_original_retirement / purged`
como 43º par do executor de auditoria. Usa as tabelas atuais e 12 meses de calendário
em UTC desde `occurred_at = purged_at`. O JSON original exige três chaves string únicas,
`conversation_id`, `file_id` e `epoch_id`. A origem usa a intenção terminal e o epoch
completo. A raiz está viva no mesmo tenant ou a âncora aponta para retirada cadastral
completa, com os três IDs antigos nulos e cronologia `purged_at ≤ recorded_at ≤ erased_at`.

A canonicalidade aceita que `erased_at` seja posterior à avaliação histórica de um
recibo de auditoria. Para apagar o evento no ramo opaco, `erased_at` precisa ser igual
ou anterior à avaliação corrente. A prova independe de chave de auditoria viva e preserva
origem incerta ou duplicada.

Os três wrappers públicos preservam OIDs e delegam os 42 pares anteriores às cópias
exatas `support_audit_0052_*`. As dez funções públicas da 0052, os recibos, chaves e
demais estruturas continuam em vigor. A manutenção requer `READ COMMITTED` e
`ACCESS EXCLUSIVE NOWAIT`. O downgrade recusa recibos, holds ou chaves aposentadas de
auditoria antes do DDL. BASE-222 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/original-purge-audit-retention.md).

## Originais de conhecimento carregado — 0054, US40

| Estrutura | Campos e vínculo |
| --- | --- |
| `knowledge_original_retirements` | Quatro campos persistidos, `document_id` (PK), `tenant_id`, `file_id` (único) e `purged_at` anulável. FKs escopadas vinculam o recibo de retenção do documento e a chave de identidade do arquivo. |
| `KnowledgeOriginalRetirement` | Seis campos de domínio, `document_id`, `tenant_id`, `file_id`, `storage_key`, `removed_at` e `purged_at`. A projeção obtém `storage_key` da chave de arquivo e `removed_at` do recibo lógico. |
| `KnowledgeOriginalSource` | Quatro UUIDs, `tenant_id`, `document_id`, `file_id` e `storage_key`, da fonte de retirada validada. |
| `file_identity_keys` | Mantém ID, tenant, chave física e `retirement_id` para anexos, e acrescenta `knowledge_retirement_id`. No máximo um dos dois marcadores pode estar preenchido. A FK de conhecimento por `(tenant_id, id, knowledge_retirement_id)` verifica empresa, arquivo e documento, e é diferida. |

O recibo lógico de upload exige um único marcador de versão v1, a origem de arquivo
exata e o marco durável de retirada. A origem física começa com `purged_at` nulo. O
guard diferido exige documento, versão e cópias exclusivas retirados em SQL e, na fase
pendente, `File` desativado no mesmo instante do recibo. A confirmação física exige
`purged_at` finito e igual ou posterior a `removed_at`, com metadados de `File` ausentes.
O registro técnico preserva identidades e datas, sem título, arquivo original, nome ou hash.

Cinco funções públicas preservam assinaturas e OIDs, com cópias exatas em
`knowledge_original_0053_*`. A manutenção exige `READ COMMITTED` e `NOWAIT`. A
validação nominal de `fk_file_identity_keys_retirement` drena eventos pendentes de
upgrades encadeados antes do DDL e devolve a FK ao modo diferido na mesma transação. O
downgrade recusa origem, marcador de conhecimento ou recibo de upload já removido
antes do DDL. O ramo de anexo e os 43 pares de auditoria permanecem sob os contratos
anteriores. BASE-224 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-original-retention.md).

## Revisões de metadados sobre o mesmo original — 0055, US41

As tabelas da 0054 mantêm o mesmo formato. A revisão `0055_knowledge_metadata_ret`
estende a elegibilidade de upload a 2 a 100 versões consecutivas `READY` com o mesmo
arquivo e hash. A fonte projetada continua identificando a v1 como âncora e o
original exclusivo. A prova confere internamente todas as versões, seus jobs e
eventos de publicação e a limpeza direcionada ou integral conforme cada estado.

O recibo lógico requer uma chave por versão, com correspondência exata dos campos e
sem chaves extras ou faltantes. A prova final exige ausência de documento, versões,
fragmentos, registros vetoriais e jobs para todos os IDs comprovados. A origem física
continua única, com quatro campos persistidos e vínculo ao marcador de conhecimento
na chave de arquivo. O caso singular e o conhecimento manual mantêm suas provas.

As três funções `knowledge_original_retirement_source`,
`knowledge_original_retirement_is_complete` e `protect_knowledge_retention_receipt`
preservam assinaturas e OIDs, com cópias exatas `knowledge_0054_*`. O downgrade permite
a evidência singular compatível e recusa recibo de upload removido com múltiplas chaves
antes do DDL. BASE-226 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-metadata-original-retention.md).

## Vários originais exclusivos por documento — 0056, US42

`knowledge_original_retirements` mantém `document_id`, `tenant_id`, `file_id` e
`purged_at`. Na revisão 0056, a PK passa de `document_id` para `file_id`, com remoção
da unicidade redundante em `file_id`. A unicidade escopada e as FKs existentes para
recibo, identidade de arquivo e marcador reverso diferido são preservadas. O índice
de pendentes passa a `(document_id, file_id)` com `purged_at IS NULL`. O índice de
documento usa `(tenant_id, document_id, file_id)`.

A prova SQL retorna uma origem por arquivo apenas se todas forem comprovadas, usando
a primeira versão de cada grupo como âncora. Cada marcador precisa vincular a origem
exata. O recibo exige o conjunto completo de intenções e chaves antes da retirada
lógica. `purged_at` continua individual. A prova diferida aceita origens pendentes e
purgadas no mesmo documento e verifica a ausência de conteúdo para todas as chaves.
Os registros técnicos conservam o formato anterior, sem mapa extra entre versão e
arquivo.

As três funções de origem, conclusão e guarda do recibo mantêm assinaturas e OIDs,
com cópias exatas `knowledge_0055_*`. Sob `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`,
o downgrade recusa qualquer documento com mais de uma origem antes do DDL, inclusive
quando todas estão purgadas. BASE-228 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-multi-original-retention.md).

## Conteúdo de encaminhamento manual — 0057, US43

| Estrutura | Campos e vínculos |
| --- | --- |
| `handoff_content_retirements` | Cinco UUIDs, `tenant_id`, `epoch_id`, `handoff_id`, `notification_id` e `event_id`. PK em `handoff_id`, unicidade de notificação, evento e epoch, e FKs por tenant para epoch e evento. |
| `handoff_content_identity_keys` | Quatro campos, `id`, `tenant_id`, `entity_kind` e `retired`. PK `(entity_kind, id)`, FK para tenant e tipo `handoff` ou `notification`. O marcador de retirada é irreversível. |

O recibo usa o evento preservado e o epoch como âncoras. Os mínimos técnicos não
duplicam raiz, pessoa, horário, motivo, resumo, chave livre ou hash. O backfill de
identidade só registra IDs, tenant e tipo das fontes atuais. A PK tipada preserva
IDs iguais entre tipos e protege cada identidade contra reinserção sob `REPEATABLE READ`.

Uma retirada confirmada exige encaminhamento e notificação ausentes e
`conversation_events.reason` nulo no evento de encaminhamento. Os demais fatos do
evento e suas âncoras de assunção ou fechamento são preservados. Três funções mantêm
OIDs e cópias exatas `conversation_content_0056_*`. Cinco guards de `TRUNCATE`
protegem evidência e fontes. O downgrade recusa recibo ou chave aposentada antes do
DDL. BASE-230 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-content-retention.md).

## Eventos técnicos de encaminhamento após retirada cadastral — 0058, US44

Em `conversation_events`, `conversation_id` torna-se anulável e
`handoff_retirement_epoch_id` é um marcador privado anulável. A FK por tenant
vincula o marcador ao próprio epoch do recibo de encaminhamento. A unicidade por
tenant, marcador e revisão protege o corte técnico. O ramo vivo exige conversa
presente e marcador nulo. O ramo opaco exige conversa nula, marcador presente,
`reason` nulo e tipo `handoff`, `assumed` ou `closed`.

O fluxo direto conserva as testemunhas de encaminhamento e fechamento. O fluxo com
assunção acrescenta a testemunha de assunção. Fatos e identidades técnicas ficam
imutáveis. O epoch fornece a âncora opaca. O marcador evita gravar a raiz antiga
ou duplicar a âncora. O mapper do domínio recusa eventos opacos e exportações filtram
`conversation_id IS NOT NULL`, sem projetar o marcador privado.

O recibo de encaminhamento mantém cinco campos, o registro de identidade quatro e
`contact_erasures` 14. Os seis contadores são preservados, com `event_count` igual
ao total original, incluindo eventos reancorados. Seis funções preservam OIDs e
cópias exatas `contact_handoff_0057_*`. Dois helpers provam testemunhas e transição.
O downgrade recusa evidência opaca antes do DDL. BASE-232 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-contact-erasure.md).

US44 convergiu em `ef5899d` e está fechada; gate93 e revisão0058 confirmados. IMP-017 continua parcial.

## Auditoria de encaminhamento manual — 0059, US45

A revisão `0059_handoff_audit_retention` altera funções SQL, sem tabelas, campos ou
DML novos. O 44º par é `conversation / handoff`. As provas de assunção e fechamento
também reconhecem as testemunhas opacas dos dois fluxos da US44. O helper retorna
dois booleanos, canonicalidade do fato e prontidão de exclusão. A prova opaca usa o
recibo cadastral completo, epoch, recibo de encaminhamento e o próprio evento técnico.
A canonicalidade admite avaliações históricas anteriores à retirada cadastral.
Para a exclusão atual, a retirada cadastral precisa estar concluída na avaliação.

O recibo de auditoria preserva cinco campos, a chave dois e o hold dez. Os mínimos
de encaminhamento e cadastro, os eventos e epochs são preservados. Os três OIDs de
`conversation_audit_*` mantêm cópias exatas `conversation_audit_0058_*` e os wrappers
`support_audit_*` permanecem. O downgrade recusa recibo, hold ou chave de auditoria
aposentada antes do DDL. BASE-234 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-audit-retention.md).

US45convergida/fechada em150b939; gate88 e0059 confirmados, F1resolvida em5fa9189.

## Notificação dirigida lida após o fechamento — 0060, US46

A revisão `0060_handoff_late_notification` altera somente
`handoff_content_live_source(uuid, uuid, timestamptz)`, preservando OID, `STABLE` e
retorno de três UUIDs. O limite superior de `read_at` passa de `root.closed_at`
para `assessment`. O epoch pendente continua a usar `recorded_at` como avaliação.
O recibo de encaminhamento conserva cinco UUIDs e as chaves de identidade mantêm
quatro campos. A hora de leitura fica fora da evidência persistida.

As tabelas, campos e guards existentes permanecem. O downgrade recusa qualquer recibo
de encaminhamento ou chave de encaminhamento ou notificação aposentada antes do DDL.
Sem essa evidência, restaura o corpo e OID originais e remove apenas a cópia exata
`handoff_content_0059_live_source`. BASE-236 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-late-read-retention.md).

US46convergida/fechada emd5084a5,41PG/HTTPsem skips/0060confirmados. NenhumDDLdetabela novo; IMP017parcial.

## Atendimento devolvido à IA — 0061, US47

A revisão `0061_handoff_release_retention`, sucessora da 0060, inclui `released` no
ramo opaco da restrição de sujeito de `conversation_events`. Preserva conversa nula,
marcador de epoch presente e `reason` nulo. O próprio epoch do recibo vincula quatro
testemunhas opacas nas revisões 2 a 5, com `event_count` preservando os cinco eventos
originais. O recibo de cinco UUIDs, o registro de identidade de quatro campos,
`ContactErasure` de 14 campos, a projeção de três UUIDs e o epoch mantêm seus formatos.

Cinco funções mantêm assinaturas e OIDs, com cópias exatas `handoff_release_0060_*`
e um helper puro para a cadeia. O downgrade recusa recibo incompatível, devolução
opaca ou chave aposentada sem prova compatível antes do DDL, preservando a volta de
histórias legadas de controle 3 e 4, inclusive opacas. A revisão altera funções e a
restrição, sem DML ou novos campos. BASE-238 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-release-retention.md).

## Assunção por outro membro autorizado — 0062, US48

A revisão `0062_handoff_other_assumer`, sucessora da 0061, altera quatro funções
existentes, com assinaturas e OIDs preservados e cópias exatas
`handoff_assumer_0061_*`. A prova distingue o ator de assunção do destinatário de
encaminhamento e notificação. As testemunhas opacas mantêm três eventos e contagem
original quatro no fechamento humano ou quatro eventos e contagem original cinco
no fluxo de devolução. Recibos, chaves, eventos, epochs e projeção de fonte conservam
seus formatos.

O downgrade revalida cada recibo no próprio epoch. A revisão de controle 3 exige
encaminhamento com destinatário. Nas revisões 4 e 5, exige testemunhos exatos de
encaminhamento e assunção com destinatário e ator iguais, no mesmo escopo vivo ou
opaco. Assunção divergente, origem incerta ou chave aposentada sem recibo impede
downgrade antes do DDL. A revisão preserva tabelas, campos, constraints e dados.
BASE-240 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-other-assumer-retention.md).

## Encaminhamento manual sem destinatário definido — 0063, US49

A revisão `0063_handoff_broadcast_retention`, sucessora da 0062, preserva tabelas,
campos e dados. Seis funções mantêm assinaturas e OIDs, com cópias exatas
`handoff_bcast_0062_*`. A prova admite `target` do evento e responsável do
encaminhamento nulos, com uma notificação real vinculada a um destinatário próprio.
O recibo de conteúdo de cinco UUIDs, a chave de quatro campos, `ContactErasure` de
14 campos, epoch, evento, contadores e projeção de três UUIDs mantêm seus formatos.

O downgrade verifica recibos no próprio epoch e recusa origem sem alvo ou
desconhecida, chave aposentada sem recibo e recibo de auditoria associado à origem
sem alvo com raiz viva. A trilha por recibo e hold cobre impedimentos ativos ou
liberados. Histórias dirigidas compatíveis, inclusive com outra pessoa na assunção
e testemunhas opacas, podem voltar à 0062. BASE-242 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-broadcast-retention.md).

## Notificação interna original ainda não lida — 0064, US50

A revisão `0064_handoff_unread_notification`, sucessora da 0063, preserva OID,
assinatura e retorno de três UUIDs de `handoff_content_live_source`, com cópia
exata `handoff_content_0063_live_source`. O ramo `unread` exige `read_at` nulo e
`updated_at = created_at`. O ramo `read` delega à prova da 0063. A retirada mantém
o recibo técnico de cinco UUIDs e a chave de quatro campos, sem horário ou marcador
de leitura adicional. Os formatos cadastrais, eventos e contadores são preservados.

O downgrade recusa qualquer recibo ou chave aposentada do encaminhamento ou da
notificação antes do DDL, inclusive evidência `read` legada. O recibo mantém o
estado de leitura fora dos mínimos técnicos. A revisão preserva campos, tabelas e
dados. BASE-244 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-unread-retention.md).

## Conjunto original de notificações internas — 0065, US51

A revisão `0065_handoff_notification_sets`, sucessora da 0064, mantém os cinco UUIDs
de `handoff_content_retirements` e passa a gravar um recibo por notificação. A PK
muda de `handoff_id` para `notification_id`. Saem as unicidades anteriores de
notificação, epoch e evento. Entram índices de `(tenant_id, epoch_id)`,
`(tenant_id, handoff_id)` e `(tenant_id, event_id)`. As duas FKs `RESTRICT` e o
formato das chaves de identidade são preservados.

O grupo compartilha tenant, epoch, encaminhamento e evento. Cada recibo tem uma
notificação própria. A cobertura exata exige todos os avisos ligados à raiz ou ao
encaminhamento antes de aposentar as chaves. A prova terminal exige ausência de todo
o grupo e chaves aposentadas. A remoção do cadastro deduplica por evento e epoch, e
a auditoria deduplica o evento antes da checagem de ambiguidade.

Oito funções mantêm OIDs e cópias exatas `handoff_set_0064_*`. Dois helpers tipados
comprovam cobertura e ausência. O downgrade recusa grupos plurais ou provas incertas
antes do DDL e preserva singulares compatíveis. BASE-246 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-notification-sets.md).

## Prova de avisos tardios — 0066, US52

O arquivo `0066_handoff_late_notification_sets.py` declara a revisão
`0066_handoff_late_notice_sets`, sucessora da 0065. Preserva OID, assinatura e
retorno de três UUIDs de `handoff_content_live_source`, com cópia exata
`handoff_content_0065_live_source`. O ramo tardio requer pelo menos um aviso
original e prova de mensagem, inbox e chave de identidade para cada aviso posterior.
`processed_at` coincide com a criação do aviso. O recebimento pode anteceder o
encaminhamento. O estado terminal e os comprovantes por notificação mantêm os
formatos da 0065, com cinco UUIDs e PK por notificação.

A revisão preserva campos, tabelas e dados. O downgrade recusa qualquer histórico
plural antes do DDL, inclusive grupos originais da 0065, pois o comprovante não
registra a origem temporal do aviso. Evidência singular compatível continua
reversível. BASE-248 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-late-notification-sets.md).

## Executor coordenado de retenção — US53

A US53 usa o mesmo esquema `0066_handoff_late_notice_sets`, sem migration, tabela
ou estado persistido novo. A coordenação mantém três cursores UUID opcionais em
memória, um para cada retentor de conteúdo, cadastro e auditoria. Os cursores
reiniciam de forma independente e ficam fora da saída da CLI. Cada retentor
preserva suas transações, provas e recibos. BASE-250 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/coordinated-data-retention.md).

## Histórico manual completo — 0067, US54

A revisão `0067_handoff_manual_history`, sucessora da 0066, amplia o `CHECK` de
sujeito de `conversation_events` para aceitar transferência e reabertura no ramo
opaco, com `conversation_id` nulo, marcador de epoch e motivo nulo. O recibo mantém
cinco UUIDs por notificação e a fonte retorna três. O mesmo epoch pode conter
vários pares comprovados de encaminhamento e evento. A cobertura exige todos os
avisos e encaminhamentos antes de aposentar chaves. A retirada cadastral remapeia
uma única vez cada evento das revisões 2 até o limite do epoch.

Doze funções mantêm assinaturas e OIDs, com cópias exatas `handoff_history_0066_*`
e dois helpers puros tipados. O downgrade recusa evidência incompatível antes do
DDL, inclusive recibos de auditoria de transferência ou encaminhamento posterior à
revisão 2 sem prova da 0066. Históricos da 0066 compatíveis permanecem reversíveis.
A revisão preserva tabelas, colunas, índices, FKs e dados. BASE-252 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-history-retention.md).

## Executor coordenado de conhecimento e originais — US55

A US55 usa a revisão `0067_handoff_manual_history` e os recibos existentes. Mantém
em memória o cursor de documento e o par documento e arquivo, com reinício ao fim
de cada varredura. A consulta de estado lê somente contagens. A etapa física usa as
autorizações existentes e confirma a purga após o commit. O grafo frio de 472 FKs
combinadas e 398 isoladas na composição nova consiste em metadata existente e
preserva o esquema. BASE-254 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/coordinated-knowledge-retention.md).

## Múltiplos cortes de histórico manual — 0068, US56

A revisão `0068_handoff_history_cuts`, sucessora da 0067, preserva tabelas e dados.
Mantém os OIDs das funções públicas de fonte, terminalidade e testemunhas, com cópias
exatas `handoff_cuts_0067_*`. O helper `handoff_history_cut_membership` retorna evento,
revisão de controle e epoch responsável, sem persistir campos adicionais. Um epoch
apenas de notas não assume testemunhas de controle. Cada testemunha cadastral tem
um único epoch responsável. O downgrade recusa múltiplos cortes incompatíveis
antes do DDL e preserva históricos singulares compatíveis. BASE-256 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-history-cuts.md).

## Cortes posteriores sem nova mensagem — 0069, US57

A revisão `0069_handoff_zero_msg_cuts`, sucessora da 0068, permite zero mensagens no
`CHECK` de contagem do epoch. As duas unicidades dos ramos vivo e opaco usam o
limite de sequência e a revisão de controle. Uma mesma sequência pode identificar
cortes distintos quando a revisão avança. A prova exige primeiro corte positivo,
fonte integral e recibo próprio para cada corte sem nova mensagem. O dono de cada
testemunha cadastral permanece único.

Quatro funções mantêm assinaturas e OIDs, com cópias exatas `handoff_zero_0068_*`.
A revisão preserva tabelas, colunas e dados. O downgrade recusa qualquer corte zero
ou sequência duplicada antes do DDL e permite históricos compatíveis com múltiplos
cortes positivos da 0068. BASE-258 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-zero-message-cuts.md).

## Turno cancelado e chave de mensagem — 0070, US58

A revisão `0070_cancelled_turn_content`, sucessora da 0069, aponta a FK de gatilho
de `agent_turns` para `message_identity_keys` por tenant, conversa e ID. A chave tem
unicidade correspondente. Os dois triggers protegem a identidade no cadastro e na
manutenção. A retirada de conteúdo conserva o turno, seu escopo de recibo e a chave
aposentada. O helper comprova cancelamento e origem antes e depois da retirada.

Três funções mantêm OIDs e cópias exatas `turn_capture_0069_*`. O downgrade recusa
turno sem mensagem escopada original ou com chave aposentada antes do DDL. A revisão
preserva tabelas, colunas e dados. As 18 FKs próprias de `AgentTurn` passaram nos três
imports focais. Naquele marco, duas composições isoladas tinham destinos auxiliares
ausentes do registro global, corrigidos pela US59. BASE-260,
[design](DESIGN.md#us58--conteúdo-após-cancelamento-comprovado-de-turno) e
[contrato](../SDD/specs/017-data-lifecycle/contracts/cancelled-turn-conversation-content.md).

## Turno cancelado desvinculado do cadastro — 0071, US59

`agent_turns.conversation_id` passa a aceitar nulo. O ramo vivo mantém os dez campos
de `receipt_scope`. O ramo opaco mantém oito, removendo apenas conversa e contato do
escopo. A linha, o ID, as versões, as marcas e o uso permanecem. Dois `CHECKs`
distinguem os ramos. A FK tripla do gatilho da 0070 permanece e a FK estável por
tenant e `trigger_message_id` referencia `message_identity_keys` por tenant e ID.
O recibo de retirada cadastral mantém 14 campos, sem contador de turno.

Seis funções mantêm OIDs e cópias exatas `turn_erasure_0070_*`, com dois helpers e
dois novos triggers de proteção de holds. O downgrade recusa turno opaco antes do
DDL e admite turno vivo compatível com a 0070. O registro explícito de modelos não
altera o metadata e resolveu 570 FKs de 87 tabelas em cada uma das três composições
isoladas. BASE-262 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/cancelled-turn-contact-erasure.md).

## Resposta de agente e chave de mensagem — 0072, US60

A revisão `0072_agent_reply_content`, sucessora da 0071, aponta a FK de saída de
`agent_turns` para a chave de identidade por tenant, conversa e ID. Um trigger protege
nova atribuição de saída com chave ativa e mensagem viva. As chaves de entrada e
saída persistem no mesmo epoch após retirada. Os mínimos do despacho mantêm dez
campos e passam a ser usados com aliases neutros. O estado de entrega continua
consultável mediante prova própria, sem materializar mensagem retirada.

Quatro funções preservam OIDs e cópias exatas `reply_content_0071_*`, com três
helpers de prova. O downgrade recusa evidência automática retirada antes do DDL.
A revisão preserva tabelas, colunas e dados. BASE-264 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/agent-reply-conversation-content.md).


US60 convergiu em `e935d46` e está fechada,562/562tarefas/1314obrigações. O gate41
foi reutilizado nofecho documental; headdev/test0072 e limites deBASE264 preservados.

## Desfechos automáticos terminais sem entrega — 0073, US61

A revisão `0073_agent_reply_terminal` sucede a 0072. No recibo existente de dez
campos, `provider_message_id` e `provider_status` admitem nulo nos casos provados.
Sem SID, o estado do provedor é nulo no cancelamento anterior ao POST e
`failed` na rejeição definitiva. Com SID, o estado é `delivered`, `read`,
`failed` ou `cancelled`. A combinação é validada com `IS TRUE` para recusar
estados indefinidos. São revistas três restrições CHECK, incluindo a retirada
da exigência de SID na chave aposentada. A guarda impede qualquer alteração
posterior de SID nessa chave, inclusive de nulo para preenchido.

São preservados oito OIDs com seus backups e introduzida uma função auxiliar
para apurar atividade de transporte. O backup da folha 0049 de conclusão usa o
nome `reply_terminal_0072_epoch_complete_0049`. As funções públicas de captura,
proteção e conclusão da revisão 0072 continuam delegando à prova subjacente.
A revisão preserva tabelas, colunas existentes, triggers, FKs, índices e dados
de negócio. O downgrade admite os casos legados provados e recusa histórico
incompatível antes de alterar o catálogo. BASE-266 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/agent-reply-terminal-content.md).


US61 convergiu em `6570248` e está fechada, com 572 tarefas e 1.336 obrigações.
O fechamento reutilizou o gate de 36 testes da revisão 0073.

## Auditorias de turnos opacos — 0074, US62

A revisão `0074_turn_audit_retention` sucede a 0073 e amplia de 45 para 48 os
pares de entidade e ação do retentor de auditoria. Preserva os OIDs de
`support_audit_is_target`, `support_audit_is_canonical` e
`support_audit_grant_ended`, com backups `turn_audit_0073_*`. A função auxiliar
`agent_turn_audit_proof` projeta dois booleanos, para origem canônica e término
do vínculo. Tabelas, colunas, triggers, FKs, índices e dados de negócio permanecem.
O downgrade recusa recibo ou hold do retentor de auditoria ou chave de auditoria
aposentada antes de alterar o catálogo. BASE-268 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/opaque-turn-audit-retention.md).


FechamentoUS62: convergência `a23f38f` publicada/confirmada,581/581tarefas/1358obrigações.
18executadosPASS0skip e10arquiteturaUS61reusados; BASE268/head74/limitespreservados.

## Recibos sem SID após retirada cadastral — 0075, US63

A revisão `0075_no_sid_reply_erasure` admite conversa nula no recibo de despacho
somente com SID nulo e estado de provedor nulo ou `failed`. A FK viva com três
colunas passa a ser diferida e a FK de identidade do epoch conserva o vínculo
com o tenant após desvincular a conversa. O escopo do turno passa de dez para
oito campos na mesma linha. A revisão preserva nove OIDs e acrescenta três
funções auxiliares. O downgrade recusa recibos opacos e turnos opacos com saída
antes de alterar o catálogo. BASE-270 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/no-sid-reply-erasure.md).
