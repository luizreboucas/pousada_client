# Memória de decisões — base IMP-001 a IMP-004

## Mandato e limite

Implementar somente IMP-001, IMP-002, IMP-003 e IMP-004, com o ciclo spec → plan → tasks → implementação → revisão → convergência. O usuário delegou decisões críticas ao orquestrador para revisão posterior, sem aguardar novas respostas. A execução inicial tinha limite em 27/10/2026 às 02:30 America/Fortaleza (05:30 UTC). Em 27/10 às 10:36 UTC, o usuário pediu para continuar de onde parou; a retomada mantém o escopo até IMP-004 e termina ao concluir sua verificação/publicação.

Implementação por agentes gpt-6-luna, o Luna disponível no catálogo; não existe variante Luna 6.1 neste ambiente. Orquestração, revisão e correções ficam com o agente principal. Worktrees e branches isoladas; integração sequencial dos quatro pacotes.

## Decisões

| ID | Decisão | Motivo e impacto | Estado |
| --- | --- | --- | --- |
| BASE-001 | Python 3.12.x, uv/lock, Ruff e mypy estrito, pytest. | Ratifica recomendações do DESIGN para uma base reprodutível no runtime disponível. | Adotada em IMP-001 |
| BASE-002 | App factory, lifespan e composição por construtores; recursos criados por processo. | Evita configuração global mutável e prepara engine/session factory no IMP-002. | Adotada em IMP-001 |
| BASE-003 | GET /health sem I/O externo e erros seguros com correlação gerada no servidor. | Liveness separada de readiness e sem exposição de detalhes internos. | Adotada em IMP-001 |
| BASE-004 | PostgreSQL 17 real para testes; SQLAlchemy async + asyncpg, URL protegida, UoW/factory com Protocol puro e commit explícito. | Provar commit/rollback e integridade sem usar SQLite como substituto. | Adotada no plano de IMP-002 |
| BASE-005 | Seed administrativo por CLI; sem endpoints públicos de tenant/provisionamento até IMP-004. | Não transformar contexto informado pelo cliente em autorização enquanto autenticação ainda não existe. | Limite de IMP-003 |
| BASE-006 | Provedor de LLM, WhatsApp, preço e políticas comerciais continuam pendentes. Autenticação foi decidida em BASE-012 a BASE-017 ao liberar IMP-004. | Os provedores e políticas restantes não são necessários para os quatro pacotes autorizados. | Preservada com evolução de autenticação |

## Evidência por pacote

| Pacote | Feature | Implementação | Verificação e revisão |
| --- | --- | --- | --- |
| IMP-001 | SDD/specs/001-backend-foundation | 67dfd79 + correção a5a9371 | Revisão independente: 8 testes, Ruff e mypy passaram; converge sem pendências. |
| IMP-002 | SDD/specs/002-persistence-uow | 8041607, 085f974 e abd5f29; revisão tipada do orquestrador | Revisão independente: 22 testes PostgreSQL sem skips, Ruff/mypy e migrations passaram; converge sem pendências. |
| IMP-003 | SDD/specs/003-pilot-provisioning | 62e0b05 + correções do orquestrador | 37 testes PostgreSQL sem skips, CLI repetido, lint/tipos e migrations passaram; converge fechado. |
| IMP-004 | SDD/specs/004-access-team | c801f8b, 76b329a e revisão e20c180/9f774a8 | 75 testes PostgreSQL sem skips, Ruff/mypy, migrations e smoke HTTP real; convergência concluída. |

As decisões, seus commits e limitações serão atualizados conforme cada ciclo. A constitution e as fontes oficiais continuam válidas.

## Revisão IMP-001

Implementado por Luna em worktree própria, revisado pelo orquestrador e corrigido para mensagens pt-BR, configuração via POUSADA_ e nome de app não vazio. Nova execução de uv sync --frozen, Ruff check/format, mypy src tests e pytest passou com 8 testes. Converge: 7 FR, 4 SC, 3 histórias e 6 princípios avaliados; sem trabalho remanescente. Há um aviso de depreciação do Starlette no TestClient/httpx, restrito ao tooling de testes e sem falha funcional; não foi escondido por filtro.

## Operação e publicação

Container de teste PostgreSQL 17.11 disponível apenas em loopback, porta 55432, com dados e credenciais sintéticos. Migrações/testes terão base dedicada. O primeiro push após IMP-001 falhou por ausência de helper utilizável. A publicação foi restabelecida com o helper padrão do GitHub CLI, aplicado somente ao comando Git, sem trocar ou expor credenciais; os commits voltaram a ser publicados na main.

## Revisão IMP-002

A revisão exigiu rollback de INSERT efetivamente enviado (flush), visibilidade entre sessões, falha real de commit, contrato exato de readiness e timeout comprovado. O código foi corrigido pelo Luna. O orquestrador também refinou __aenter__ para Self (preserva tipagem de UoWs dos próximos módulos) e os argumentos de __aexit__ para os tipos de exceção/traceback reais. As migrations usam a mesma configuração validada da aplicação e descartam o engine mesmo em falha.

## Decisões IMP-003

- BASE-007: slugs explícitos para empresa e pousadas; slug de pousada é único somente no tenant. Entrada conflitante não sobrescreve identidade nem owner. Repetição concorrente usa advisory transaction locks determinísticos por tenant/e-mail mais constraints.
- BASE-008: identidade global sem senha e com e-mail não verificado; auth_subject nullable até binding real. IMP-004 implementará credenciais, não há login implícito no seed.
- BASE-009: concessão de piloto mantém data e autoria administrativa; suspensão/fechamento/revogação não são revertidos pelo seed. Auditoria transversal continua em IMP-005.
- BASE-010: sem autobegin e sem reutilização de sessão fechada; mappers e repositories permanecem na infraestrutura, todos os ports no domínio.

## Revisão IMP-003

A revisão preservou grant metadata após revogação, exigiu migrations reais nas fixtures (sem create_all de tabelas de negócio), completou save de estados e protegeu IDs contra reparenting. Invariantes foram movidas para os construtores puros.

BASE-011: a infraestrutura persiste mudanças e impede associação incorreta, mas a regra de preservar proprietário ativo pertence ao caso de uso transacional. Uma guarda de último owner dentro de save impediria demover/promover atomicamente sob o índice de um owner; foi removida e a transação de persistência foi verificada. IMP-004 será responsável pela autorização, lock e validação da transferência. O seed continua sem alterar proprietário existente.

Revisão independente executou 37 testes reais, Ruff/mypy e verificou erro seguro para JSON não UTF-8. Converge criou e fechou T018/T019; nenhum pacote além dos autorizados foi implementado.

## Decisões críticas IMP-004 — para revisão do responsável

- BASE-012: autenticação própria inicial, senha Argon2id e sessão opaca server-side; sem JWT/SSO. Revogação é verificada no banco em cada operação. Provedor externo poderá ser adaptado depois pelos ports.
- BASE-013: sessão absoluta 12h, ativação 24h, recuperação 1h e convite 48h, todos configuráveis; senha entre 12 e 128 caracteres, sem trim. Tokens têm 256 bits de entropia e somente hashes são persistidos. São defaults operacionais escolhidos sob delegação, não política comercial de trial.
- BASE-014: cookie de sessão HttpOnly e CSRF vinculado à sessão em cookie separado; SameSite=Lax, sem Domain, Secure em produção. Toda mutação exige Origin confiável e, se autenticada por sessão, header CSRF válido.
- BASE-015: permissões iniciais por papel no tenant, abrangendo suas pousadas compatíveis; sem ACL granular por unidade e sem papéis customizados agora. Owner controla equipe/titularidade; outros papéis não ganham esse poder implicitamente.
- BASE-016: ativação só de identidade já provisionada; não vira signup comercial. Convite de conta existente requer sessão do destinatário e não permite alterar sua senha. Usuário novo comprova o contato pelo link e define sua credencial no aceite.
- BASE-017: entrega local em arquivo privado somente DEV, sem token em stdout/log/HTTP; adapter SMTP TLS configurável para produção. Não faremos envio externo real nesta tarefa; testes/doubles serão identificados.
- BASE-018: auditoria mínima de segurança antecipada para cumprir rastreabilidade já em IMP-004; IMP-005 deve ampliar/reutilizar audit_events, não introduzir mecanismo paralelo. Evento global de identidade pode ter tenant nulo, sem liberar dados entre tenants.
- BASE-019: titularidade muda sob lock do tenant e em uma UoW: demover antigo para manager e promover alvo elegível. Caso de uso protege último owner; repo persiste e índice limita a um owner ativo.
- BASE-020: convites pendentes têm listagem e cancelamento explícitos, sem expor token/hash. O cancelamento usa a mesma autorização, lock e auditoria das demais mudanças de equipe.
- BASE-021: o contrato de cookie SameSite=Lax pressupõe frontend/API no mesmo site na implantação inicial; repositórios separados não exigem sites distintos. Se FE-001 escolher sites diferentes, revisar política de cookies e CSRF antes da integração, sem liberar CORS com wildcard e credenciais.
- BASE-022: origens confiáveis são uma lista explícita, incluindo a própria origem quando usada; não inferir confiança de Host/headers de proxy. Defaults DEV locais; produção exige HTTPS configurado. Isso evita esconder uma decisão de confiança dentro da detecção de proxy.
- BASE-023: a base dos links de ativação/recuperação/convite é public_app_url explícita, independente da ordem da lista CORS. Produção exige HTTPS e origem de frontend compatível; não construir links com headers de requisição.
- BASE-024: consultas sob lock atualizam o objeto já carregado na sessão SQLAlchemy, e expiração é verificada depois das esperas. A ordem dos locks é consistente entre reset/logout/reenvio e entre aceite/cancelamento de convites. Testes concorrentes reais comprovam uso único e revogação.
- BASE-025: o vínculo da autenticação local é credentials.user_id. auth_subject fica reservado a eventual identidade externa e permanece nulo; não criar um subject fictício para a senha local.
- BASE-026: casos de uso são agrupados por responsabilidade (links, login, sessões, convites, membros, contexto e transferência), com DTOs de entrada compartilhados e dependências por construtor. TeamUnitOfWork acrescenta acesso/auditoria obrigatórios; a UoW de provisionamento continua mínima.

## Revisão IMP-004

A revisão separou os casos de uso, eliminou parâmetros paralelos aos DTOs e moveu a elegibilidade para o SQL antes da paginação. A validação de contexto existente é compartilhada; a confirmação de contato é exigida explicitamente no acesso HTTP. A configuração dos links é explícita; senhas/tokens ficam mascarados na representação dos DTOs. Rotas usam sessão atual, Origin permitido e CSRF vinculado à sessão; cookies são Secure em produção.

Os testes concorrentes forçam espera em locks PostgreSQL. Comprovam que login com senha antiga não termina depois de reset, dois consumidores não usam o mesmo token/convite, logout e reset não se bloqueiam em ordem inversa e links expirados durante a espera são recusados. Foram corrigidas duas falhas de expiração que esses testes reproduziram.

O Alembic em processo novo expôs registro incompleto de models e divergência de FK, ambos corrigidos. A suíte final passou com 75 testes sem skips; Ruff, mypy, upgrade/downgrade/upgrade e comparação schema/metadata passaram. Smoke com Uvicorn real respondeu health/ready 200 e sessão ausente 401, com encerramento normal. Evidência detalhada em [verification.md](../SDD/specs/004-access-team/verification.md).

SMTP foi validado com doubles, sem envio externo; o frontend continua no repositório próprio. IMP-005 permanece planejado e ainda é necessário para concluir o gate G0.

## Revisão do responsável — apresentação e retornos HTTP (27/10/2026)

- REV-001: apresentação de negócio permanece nos módulos; health/readiness, middleware de correlação e handlers técnicos ficam em shared/presentation. O pacote pousada/presentation e os DTOs técnicos HealthResponse/ErrorResponse foram removidos.
- REV-002: conforme a clarificação sobre retornos de sucesso, routers retornam JSONResponse/Response nativos do FastAPI. DTOs públicos continuam tipando os dados e documentando o OpenAPI; são construídos antes da serialização. O FastAPI não fornece envelope de sucesso próprio e não foi criado um SuccessResponse/ApiResponse. Cookies são definidos na Response efetivamente retornada.
- REV-003: erros de invariantes são declarados no domain/errors.py de cada módulo; erros das operações ficam em application/errors.py. As bases comuns DomainError e UseCaseError pertencem às camadas correspondentes de shared, sem HTTP. AccessDenied, TeamDenied, ContextDenied e ProvisioningConflict são erros de aplicação. A apresentação usa HTTPException/JSONResponse para traduzi-los.

O contrato HTTP existente de dados e erros foi preservado. Os testes foram atualizados para os novos imports e acrescentaram verificação das categorias, tradução segura e localização da apresentação. Ruff, formato e mypy passaram; **80 testes passaram sem skips** em PostgreSQL real, incluindo migrations, concorrência, cookies/CSRF e autorização. O aviso conhecido Starlette/httpx permanece visível. A base de teste estava parada e foi reiniciada antes da execução válida da suíte.


## Decisões técnicas atuais — substituições explícitas

As decisões abaixo registram instruções explícitas posteriores do responsável. Elas
substituem BASE-004 e BASE-012/013/014/021/026 nos pontos incompatíveis; as seções anteriores
e evidências de execução permanecem como histórico do estado então revisado. Em particular,
os resultados anteriores de IMP-004 e a contagem de 80 testes descrevem o contrato de cookie
que vigorava naquela verificação e não validam o contrato JWT atual.

- BASE-029: a composição das implementações é feita por fábricas/providers de composição; não
  há bootstrap Container. Implementações de infraestrutura recebem ports explicitamente.
- BASE-030: `shared/database.py` cria engine e factory por processo. `get_session` fornece
  uma `AsyncSession` por requisição: abre com a factory, inicia transação, faz commit após o
  yield, faz rollback em `BaseException` e sempre fecha. Providers HTTP injetam a sessão com
  `Annotated[AsyncSession, Depends(get_session, scope="function")]`; o cache do FastAPI
  compartilha a mesma sessão na requisição e o escopo de função conclui/commita antes do envio
  da resposta. Casos de uso recebem repositórios/ports diretamente e não abrem transação,
  não fazem commit e não dependem de Unit of Work. Todos os ports ficam no domínio e cada
  adapter declara explicitamente o Protocol implementado. Domain permanece 100% puro;
  application pode depender somente dos DTOs compartilhados como exceção acordada.
- BASE-031: CLI e worker constroem repositórios com sessão explícita e usam
  `async with sessions.begin()` por operação. AsyncSession não é compartilhada entre tarefas.
  Hashing de senha roda em thread; chamadas futuras de LLM ficam fora de transações longas.
  As abstrações redundantes Unit of Work e Container foram removidas.
- BASE-032: autenticação HTTP é JWT stateless em `Authorization: Bearer`, sem cookies, CSRF,
  Origin obrigatório ou tabela de sessões/refresh flow. CORS usa origens explícitas e permite
  o header Authorization sem credenciais. Login responde `{user, access_token, token_type:
  "bearer", expires_in}` com `Cache-Control: no-store` e `Pragma: no-cache`. O TTL padrão é
  900 segundos, configurável por `POUSADA_ACCESS_TOKEN_TTL_SECONDS`.
- BASE-033: JWT usa PyJWT HS256 fixo e valida estritamente `iss`, `aud`, `sub`, `jti`, `iat`,
  `nbf`, `exp` e `auth_version`. `POUSADA_JWT_SIGNING_SECRET` é obrigatório quando o banco
  está configurado e requer pelo menos 32 bytes; issuer/audience são `pousada-api` e
  `pousada-web`. Claims de roles não são fonte de autorização. Cada request revalida no banco
  usuário ativo/verificado, `auth_version`, tenant e permissões atuais. Logout e recovery
  incrementam `auth_version` atomicamente e revogam imediatamente todos os JWTs do usuário;
  não existe refresh flow nem tabela `sessions`.
- BASE-034: migration 0004 remove a tabela `sessions` e adiciona `users.auth_version >= 0`,
  preservando a migration histórica 0003. Ativação (24h), recuperação (1h) e convite (48h)
  permanecem links opacos armazenados como hash e credenciais usam Argon2id. Conta já
  existente aceita convite com seu próprio Bearer e não altera a senha.
- BASE-035: casos de uso de ativação, recuperação e convite retornam `PendingEmail` privado. A apresentação agenda a
  entrega com FastAPI `BackgroundTasks`, que começa após o commit provido pelo escopo de
  função. Falha de commit produz erro 500 sem email; falha de envio é auditada em nova
  transação, sem segredos e sem retentativa durável. Uma outbox de email fica para IMP-005.
- BASE-036: HTTP de sucesso continua usando `JSONResponse`/`Response` nativos; erros mantêm
  `code`, `message` e `request_id`.


## Verificação do contrato atual — composição, transação por requisição e JWT

Revisão de 28/10/2026 UTC, com integração das implementações e correções do orquestrador.
`uv run ruff check .`, `uv run ruff format --check .` e `uv run mypy src tests`
passaram (97 arquivos Python na tipagem). Com `POUSADA_TEST_DATABASE_URL` no banco dedicado
PostgreSQL 17.11, `uv run pytest -q --tb=short` passou: **80 testes, sem skips**, em 11,07 s.
O aviso de depreciação Starlette/httpx continua visível; não houve envio SMTP externo.

A suíte atual comprova sessão compartilhada entre adapters, um commit antes da resposta,
rollback de dados e auditoria na falha da operação e na falha real de commit, encerramento da
sessão e ausência de envio em background quando o commit falha. Também cobre JWT por Bearer,
rejeição de cookie como autenticação, revogação global, autorização por tenant e disputas de
reset/convites/logout. A cadeia Alembic faz upgrade/downgrade/upgrade e confere metadata em
processo novo, incluindo a migration 0004. IMP-005 continua planejado.


## Continuação autônoma — IMP-005 em diante

Mandato renovado em 28/10/2026 UTC: executar o loop descrito em [IMPLEMENTATION_LOOP.md](IMPLEMENTATION_LOOP.md), usando Luna/max em frentes independentes e revisão/correção pelo orquestrador. A disponibilidade da ferramenta/cota limita a duração; não há contador público confiável de saldo de cinco horas.

- BASE-037: processamento durável inicial em PostgreSQL, lease60s/tokenUUID, timeout20s, poll1s, máximo5 tentativas e backoff5–300s. Configuráveis; sem broker adicional. Dois consumidores nunca compartilham AsyncSession.
- BASE-038: SMTP sem idempotência exige estado uncertain após possível efeito/timeout/crash; não repetir cegamente. Arquivo DEV tem chave de entrega estável e escrita atômica. Estado/status sanitizado acessível somente pela CLI administrativa desta base.
- BASE-039: substituir a entrega transitória BASE-035 por outbox atômica nos casos de uso. Conteúdo privado de links é cifrado com Fernet/keyring próprio, independente de JWT; nenhuma persistência plaintext ou segredo em payload visível/logs. Chaves anteriores são mantidas até drenar backlog. Handler revalida estado atual antes do envio.
- BASE-040: reaproveitar audit_events do IMP-004; adicionar inbox/outbox/usage e dedup que cubra tenant nulo para identidade global. Quarentena não dispara agentes. Métricas contam efeito lógico; tentativas são observabilidade técnica.


### Revisão e conclusão de IMP-005

- BASE-041: conclusão/renovação de lease usam o relógio depois de adquirir o lock e refrescam estado ORM. Clock é dependência explícita do adapter de outbox; o worker passa o mesmo relógio. Hash da inbox normaliza números JSON antes do SHA-256, para que JSONB não invalide um evento já recebido.
- BASE-042: email de convite revalida tenant/piloto, vínculo/permissão atual do criador e contato ativo/verificado. Mudança de titularidade ou desativação pode cancelar entrega ainda pendente; novo proprietário pode reenviar explicitamente. O arquivo de DEV é idempotente por delivery_id; estado uncertain em SMTP permanece sem retry cego.
- BASE-043: corrigida constraint ORM de membership para permitir owner, alinhada à migration existente. Alembic não verifica todas as CHECKs; adicionada prova real por metadata em schema separado, sem mudar o histórico de migrations.

Pacote IMP-005 verificado: **115 testes passaram sem skips** (12,06s) em PostgreSQL real; Ruff/formato e mypy estrito passaram. CLI --once/--status e processo contínuo com SIGTERM encerraram0. Evidências em [verification.md](../SDD/specs/005-durable-events/verification.md). SMTP não foi enviado a provedor externo. G0 fica liberado após publicação deste incremento; IMP-006/008 são as próximas frentes técnicas, respeitando seus contratos e decisões pendentes.


## IMP-006 — defaults técnicos sob delegação

- BASE-044: arquivos têm um dono em knowledge, port público de armazenamento/metadados e adapter local privado real. Limites iniciais configuráveis: documentos25MiB, fotos10MiB, logos2MiB,40MP; PDF/DOCX/TXT/Markdown e raster JPEG/PNG/WebP estático. Sem SVG/áudio/vídeo/OCR/ETL. Defaults podem ser revisados pelo responsável após medir o piloto.
- BASE-045: owner/manager recebem manage_files/manage_branding. Outros membros ativos leem logo pelo workspace; API genérica não libera documentos privados a todos por conhecerem ID. Sem ACL individual antecipada. Arquivo registrado sem associação não é órfão; limpeza local só de objeto antigo sem row (carência24h).
- BASE-046: marca altera primary/accent/surface, presets forest/ocean/neutral e logo, mantendo fonte/texto/estados semânticos controlados. Contraste>=4.5:1 nos pares usados; preview não grava, save/reset com versão esperada e lock do tenant, cache privado por tenant/version. Backend publica contrato; aplicação visual é do frontend separado. Sem exclusão automática dos bytes de logo removida.

## Provedor inicial de WhatsApp — decisão do responsável

- BASE-047: **Twilio** é o provedor inicial do IMP-008, por instrução explícita de 28/10/2026. Esta é a decisão vigente e substitui a resposta anterior sobre Evolution API e a pendência de WhatsApp em BASE-006. Não implementar adapters Meta/Evolution neste recorte. Ports/casos de uso permanecem independentes do fornecedor. Conta, credenciais, número habilitado e envio/recebimento externos ainda precisam de configuração e validação próprias; nenhuma contratação ou conexão real foi autorizada por esta escolha.

## Revisão e conclusão de IMP-006

- BASE-048: reconciliação consulta disponibilidade dos metadados antes de apagar, inclusive para temporários sem candidatos UUID; falha aborta. Validação de DTO no upload produz422 seguro e fecha o arquivo; DOCX valida estrutura e recusa declarações de entidades. A leitura de membership usa `populate_existing` para permissões atuais após espera por lock. Mudanças de equipe já serializam pelo tenant via `require_owner`; não foi criada outra estratégia de lock.

Revisão integrada: **178 testes passaram sem skips** em PostgreSQL real, Ruff/formato e mypy passaram. Convergência não encontrou lacunas restantes do recorte. Evidências em [verification.md](../SDD/specs/006-private-files-branding/verification.md). IMP-007 fica liberado após publicação; a próxima frente priorizada pelo responsável é WhatsApp/Twilio em IMP-008.

## IMP-008 — decisões técnicas sob delegação

- BASE-049: adapter inicial usa `RequestValidator` oficial Twilio e URL pública canônica configurada por conexão; nunca Host/headers de proxy. Formulário limitado e sem campos duplicados, conta e destinatário vinculados à configuração. Credenciais por referência em registro JSON secreto provisionado pelo operador, com tenant/account explícitos e token ativo/anterior; não aceitar tokens pela API nem permitir leitura arbitrária de envvars.
- BASE-050: captura usa inbox existente e ID UUID5 determinístico por provider/account/environment/MessageSid. Lock do tenant serializa entrada/configuração/desconexão e impede duplicar uso/auditoria. Evento novo inelegível autenticado fica em quarentena; equivalente já recebido continua idempotente após desconexão. Não reatribuir mensagens a outro tenant.
- BASE-051: IMP-008 prova configuração/recebimento parcial. Estado plenamente connected aguarda teste de envio de IMP-010 e conta habilitada; não anunciar conexão completa. Backlog permanece received na inbox até consumidor009; não enfileirar tipo de outbox sem handler nem criar handler que descarte mensagens. Sem contato real, download de mídia ou envio externo nesta execução.

- BASE-052: reconexão usa versão inteira positiva por canal/ambiente para ordenar a configuração corrente, inclusive após desconexão; expected_connection_id evita sobrescrever configuração obsoleta. Timestamp/UUID não ordenam histórico confiavelmente quando duas configurações têm o mesmo instante. Provas de conexão anteriores são preservadas ao desconectar.

- BASE-053: ingress valida também a pousada configurada quando presente; evento novo de pousada inativa vai à quarentena. Assinatura válida de SMS não basta para tratá-lo como WhatsApp: exigir esquema whatsapp: no remetente/destinatário. O contrato público informa provas de recepção/envio e capacidades de coexistência/importação/migração ainda não verificadas.

## Revisão e conclusão de IMP-008

- BASE-054: ACK TwiML vazio significa captura durável, sem resposta ao hóspede. Teste real de falha UNIQUE no commit da dependência comprova500 sem confirmação; retry permanece idempotente. SDK sem tipagem recebe supressão restrita ao import, preservando interfaces/casos tipados. Cabeçalho de tamanho excessivo não pode produzir500; revisão corrigiu a declaração com5000dígitos para413.

Revisão integrada passou: **250 testes, zero skips**, PostgreSQL real; Ruff/formato e mypy estrito limpos. [Evidências](../SDD/specs/008-twilio-whatsapp/verification.md). A integração externa com conta/número Twilio continua pendente e não foi simulada como resultado de produção. Após publicação, IMP-009 pode consumir o backlog recebido; IMP-007 também está elegível após006.

## IMP-007 — decisões para revisão do responsável

- BASE-055: owner/manager recebem manage_catalog. Perfil comercial de pousada já provisionada é completado em tenancy, com endereço/horários textuais, contatos explícitos e coordenadas opcionais; nome/fuso permanecem em Property. Não incluir cadastro público nem inventar contato/endereço real. AmenityFact puro e compartilhado distingue disponível/futuro/não oferecido em perfil e ofertas.
- BASE-056: unidade exclusive tem inventário1; shared representa estoqueN e guest_capacity é por unidade de inventário. Serviço limitado usa pool shared da mesma pousada; requires_human significa humano para contratar e requires_advance_payment é apenas informação. Modo/base/capacidade de inventário ficam imutáveis após create no007;013 adiciona alteração controlada com alocações. O port real de lock do recurso é fornecido agora, sem guarda fictícia.
- BASE-057: preço simples por categoria ou serviço, com unidade/moeda explícitas e valor inteiro em minor units. Recurso sem categoria exige orçamento; não adicionar precedência de tarifa individual. Sem priority/conditions/total sazonal antes de DP-011. Vigência usa início incluído/fim excluído e limite nulo é ilimitado. Escrita publicada conflitante é recusada sob lock; leitura não escolhe primeira regra ambígua.
- BASE-058: políticas são textos publicados com chave/escopo/validade, sem execução automática de taxas/descontos. CRUD arquiva e preserva IDs/histórico. Edição com versão esperada evita perda concorrente.
- BASE-059: material comercial publicado/vigente reutiliza arquivos006; arquivo/alvo/escopo/checksum são revalidados. next_offset da galeria acompanha candidatos percorridos, para não perder páginas após filtrar arquivos inelegíveis pelo port público. Arquivar associação não apaga bytes. Valores/políticas do piloto continuam dados a confirmar em DP-009/011.


### Revisão de IMP-007

- BASE-060: consulta interna de preços também revalida a concessão atual de acesso ao piloto; uma concessão revogada retorna unavailable sem consultar tarifa. Materiais revalidam vigência após awaits e leitura dos bytes. Ambos os ports usam contratos públicos tipados.

Verificação integrada: **325 testes passaram, zero skips**, em PostgreSQL real; Ruff/formato (281 arquivos) e mypy (252 arquivos) passaram. Um fluxo HTTP completo comprovou as factories reais do perfil/catálogo/preço/upload/publicação/download. Evidências e limites em [verification.md](../SDD/specs/007-operational-catalog/verification.md).


## IMP-009 — Histórico e controle humano (decisões provisórias revisáveis)

- BASE-061: uma conversa por identidade autenticada tenant/canal/remetente; reabre o mesmo histórico. UUID5 escopado permite adquirir mutex antes do primeiro insert. Não mesclar contatos por nomes semelhantes nem inferir identidade civil. Payload008v1 não captura pousada; não fabricar atribuição histórica a partir da configuração atual.
- BASE-062: reabertura padrão waiting_human, alterável por owner/manager para ai com política versionada. Nova conversa ai é apenas intenção até runtime futuro; nenhuma dessas transições envia mensagem. DP-014 continua decisão provisória para revisão, não preferência comercial confirmada da cliente.
- BASE-063: read/handle_conversations para owner/manager/attendant; finance não recebe acesso por papel financeiro. Owner/manager gerem policy. Transições humanas exigem versão, responsável atual ou gestor; transferência explícita a membro ativo/verificado. Notas são internas e idempotentes, nunca saída externa.
- BASE-064: xact advisory lock da sessão para controle; session advisory lock na mesma chave em conexão dedicada para futuro dispatcher. Pool dedicado2, sem transação de negócio durante I/O, unlock seguro. Ordem mutex→tenant→conversation; controle só confirma após commit. Cancelamento lógico de intenções é a mudança de control_version; não há ações de saída em009 para cancelar fisicamente.
- BASE-065: consumidor inbox dedicado mantém histórico e processed atômicos, sem I/O externo. available_at/attempt_count/last_error/failed evitam hot-loop/starvation; suspensão adia60s sem esgotar tentativas. Falhas transitórias têm backoff5–300s/máximo5, permanentes falham de forma visível/sanitizada. Desconexão posterior não apaga evento autenticado nem habilita IA.
- BASE-066: pendências e notificações são in_app, sem envio externo à equipe/cliente ou outbox sem handler. Mídias recebidas permanecem referências privadas; API só índice/MIME até download autorizado010. Falhas externas/notificação real e runtime do agente continuam010/016/018.


### Revisão de concorrência do IMP-009

- BASE-067: revalidar o usuário após obter a exclusão também exige recarregar o model SQLAlchemy já presente na sessão. Um teste PostgreSQL reproduziu autorização indevida quando o usuário era desativado durante a espera pelo tenant lock. `UserRepository.get` agora usa `populate_existing=True`; o mesmo cenário passa recusando o controle, sem introduzir lock de usuário ou inverter ordem de locks.
- BASE-068: a sequência do histórico representa a ordem de materialização; o evento v1 não contém horário de envio do WhatsApp. `last_message_at` é monotônico pelo recebimento e não muda com notas. O histórico usa cursor de sequência; a caixa com offset pode deslocar resultados entre páginas quando chegam mensagens novas. IDs UUID5 são correlacionáveis e não são segredos nem mecanismos de autorização.
- BASE-069: o consumidor valida o destinatário contra a conexão histórica autenticada, preservando o backlog quando a configuração atual do canal muda. Criar/reabrir conversa grava evento e auditoria na mesma transação. A CLI também mostra retentativas/adiamentos por metadados seguros, sem payload.


## IMP-010 — Despacho e mensagens

- BASE-070: dividir em010-A texto/despacho/callback e010-B mídia/anexos/download/capability; pai010 permanece aberto até os dois aceites. Não antecipar tabela/URL de mídia em A nem perder o requisito de anexos.
- BASE-071: texto humano exige responsável atual, modo humano aberto, versão e chave UUID idempotente. Mensagem e outbox (somente IDs, retry_safe=False) são atômicas. Intenção automática é port interno com origem/trigger/versão, sem rota pública/runtime de IA.
- BASE-072: SDK Twilio9.12 async já instalado, sem requests/to_thread/retries HTTP. Pesquisa local com sessão fake mostrou que AsyncTwilioHttpClient.timeout não é aplicado em request; prazo externo10s, abaixo do handler20s/lease60s. Timeout após possível efeito é uncertain e não dispara retry. Nenhuma chamada externa na pesquisa.
- BASE-073: estado efetivo de entrega é leitura explícita por ports de Message+Outbox, inclusive lease expirada sem handler. Isso evita trigger/observer genérico e impede mostrar sending indefinidamente após crash. Prova de provedor posterior prevalece sobre incerteza técnica; contradição terminal permanece para conciliação.
- BASE-074: callback assinado e vinculado a conta/ambiente/conexão/mensagem/dispatch pode chegar antes do retorno do envio. Registra fatos sem disputar o mutex que protege o I/O; persiste antes do ACK e nunca regride prova por ordem de chegada. Primeiro envio permite awaiting_authorization com prova inbound; SID aceito comprova outbound sem declarar entrega.
- BASE-075: limite técnico inicial de texto1600 e janela inbound24h são provisórios/conservadores e revalidados no despacho. Janela pode ser reduzida; mensagens outbound/notas não a renovam. Não aceitar templates arbitrários. Política atual/template da conta precisa de validação operacional018: fonte oficial Twilio tentada retornou403 no ambiente; pesquisa não confirmou regra externa atual.

## Criação e reconstituição dos agregados — 29/10/2026

- BASE-076: por decisão explícita do responsável, agregados principais expõem `create(...)` e `reconstitute(...)`, ambos com assinaturas explícitas e tipadas. O domínio concentra as invariantes e a criação do estado inicial válido. A reconstituição recebe os valores persistidos já representados no domínio, preserva IDs/datas/estado e verifica invariantes sem gerar novos IDs, horários ou efeitos. Casos de uso usam `create`; mappers `to_domain` na infraestrutura convertem SQLAlchemy em valores puros e chamam `reconstitute`. O domínio não conhece models, DTOs ou sessões. Validações comuns não são duplicadas: ficam no construtor/`__post_init__` compartilhado pelos dois caminhos. Não criar base genérica, dicionários sem tipos ou `**kwargs` para esconder campos. Aplicado às24 entidades nucleares em29/10, após IMP-010-A, com475 testes PostgreSQL passando, sem criar campos novos ou alterar APIs/schema. Transições existentes usam `replace`; factories especializadas e defaults version0 permanecem.

## IMP-010-B — decisões técnicas delegadas para revisão

- BASE-077: saída inicial de uma mídia por mensagem/POST/SID; JPEG/PNG até5MiB e PDF até16MiB, recebido até10 anexos/32MiB por mensagem. São limites técnicos conservadores, reduzíveis; capacidades/política real da conta continuam validação018. Não anunciar áudio/vídeo/WebP ou múltiplas saídas por um único POST sem validação.
- BASE-078: mídia recebida é arquivo privado de mensagem criado pelo sistema. Permitir autor null exclusivamente em MESSAGE_ATTACHMENT, com origem message/attachment registrada em vínculo/audit; não inventar um membro humano. Upload manual continua com autor e operações específicas de conversa; manage_files não é ampliado. Foto recebida não vira conhecimento/material publicado.
- BASE-079: download streaming parte de API Twilio HTTPS com conta/mensagem/media SID estritos. Até3 redirects HTTPS públicos apenas após resposta confiável, sem BasicAuth após primeiro URL. Resolver valida/fixa IPs públicos, negando privados/reservados/mistos; redirects para IP literal, zona IPv6 ou host numérico alternativo são recusados antes de novo GET, pois podem contornar a resolução DNS do cliente. O resolver criado pelo adapter é fechado. Nenhum GET dentro do webhook/inbox ou sessão SQL do worker. Limites e timeout10s; testes sem rede externa.
- BASE-080: associação recebida e download por IDs são atômicos com nova mensagem. IDs/chaves locais estáveis por origem; GET retry_safe=True com geração/token/lease e gravação idempotente. Estado efetivo de attachment/outbox cobre falha terminal sem observer. Legado/retry usam POST explícito autorizado; GET não cria trabalho.
- BASE-081: upload multipart combina arquivo+intenção e evita drafts adicionais. Material publicado congela versão/arquivo e legenda efetiva, acrescentando “Imagem ilustrativa.” quando indicado. Fingerprint de mídia identifica pedido (legenda crua+seleção ou bytes/metadados), não o texto derivado; texto010-A mantém hash(body). Corpo imutável, checksum e versão/vínculo protegem despacho. Uma mensagem/outbox/dispatch por intenção, sem repetir possível efeito.
- BASE-082: fetch Twilio usa JWT de capacidade com chave própria, até900s e algoritmo/aud/issuer/ambiente fixos; vínculo tenant/conexão/mensagem/dispatch/anexo/arquivo/checksum. Sem cookie/tabela de sessão. Mint durante preflight, URL só ao provedor; endpoint revalida estado/arquivo/publicação e não exige modo atual para envio já iniciado. Configuração ausente bloqueia mídia, sem desabilitar texto.
- BASE-083: query da rota de capacidade é extraída para estado privado e removida do scope antes de access logging do Uvicorn; token não aparece em respostas autenticadas/erros/logs. Fornecer snippet de proxy com access_log desabilitado nessa rota; proxy real ainda pertence à implantação018. Não alegar configuração de VPS já aplicada.
- BASE-084: mídia comercial usa PublishedMediaReader e alvos/propriedade ativos; se canal tem pousada, ela deve coincidir com a origem. Automação interna só compartilha material comercial publicado. Adhoc precisa responsável humano atual; leitura de anexos exige read_conversations e contexto atual. Novos agregados também seguem BASE-076. Nenhuma conta, envio real ou download externo faz parte desta execução.

- BASE-085: a revalidação de mídia precisa consultar o estado relacional atual mesmo quando a sessão já retém o model SQLAlchemy. As leituras de arquivo, material, tenant e pousada usam `populate_existing`; quatro regressões PostgreSQL reproduziram estados obsoletos antes da correção. O fetch comercial consulta novamente o port de publicação após ler os bytes, conferindo versão, arquivo, vigência e prazo da capacidade. Isso não mantém transações abertas durante chamadas externas do worker nem introduz locks na leitura pública.

## IMP-011 — decisões delegadas para revisão do responsável

- BASE-086: manter Chroma previsto no schema, acessado por `AsyncHttpClient` e um servidor separado, inclusive no desenvolvimento por Docker/loopback. Evitar compartilhar um diretório embedded entre API e worker. SDK/server1.5.9 observados; configuração de produção pertence a018. Collection por tenant/perfil/ambiente/geração, definida pelo servidor; embedding_function ausente e nenhum texto duplicado no índice. Prova HTTP local confirmou upsert idempotente/readback exato sem conexão externa. HTTPS exige `chroma_server_ssl_verify=True`; adapter impõe timeout e usa cliente por processo, sem acessar métodos privados do SDK.
- BASE-087: embeddings por adapter `langchain_openai.OpenAIEmbeddings`, com provedor lógico inicial `openai`, endpoint oficial fixo e modelo, revisão, dimensão, métrica e normalização explícitos em perfil imutável. Outros endpoints/provedores exigem adapter/perfil correspondentes; o nome da biblioteca não identifica o espaço vetorial. Não há modelo/dimensão padrão nem herança da configuração do ChatOpenAI. Sem perfil completo, cadastro de documento retorna indisponibilidade antes de armazenar; credencial ausente/falha de fornecedor fica visível no processamento. Testes usam vetores determinísticos ou HTTP sintético; nenhuma chamada paga nesta execução.
- BASE-088: formatos iniciais PDF textual/DOCX/TXT/Markdown até25MiB, texto direto100.000 caracteres, extração até500 páginas/2 milhões de caracteres/2048 trechos, com limites reduzíveis. Parser em subprocesso com timeout/kill/reap; sem OCR/áudio/vídeo. Chunker determinístico inicial1200 caracteres/overlap150, com versão e localizador; token_count permanece desconhecido até haver tokenizer explícito.
- BASE-089: três eventos específicos na outbox existente — extração, lote de indexação e verificação final. Lotes de até32 trechos mantêm cada chamada limitada e não exigem outro worker/fila/framework ETL. Preflight e resultado usam transações curtas; parser, embedding e Chroma rodam fora de sessão SQL. Pronto exige manifesto completo com IDs, hashes e perfil conferidos no índice real, sempre como rascunho.
- BASE-090: uma versão preserva fonte/metadados/perfil; novas versões não trocam a publicação de012. Repetição reutiliza job/chunks/vetores lógicos; geração e lease cercam a conclusão SQL. Geração de execução não altera o hash do conteúdo vetorial imutável, permitindo retomar upserts. Estado efetivo considera outbox da geração para mostrar falha terminal sem observer ou escrita em GET.
- BASE-091: cadastro dedicado de documento combina `Files.upload` e documento/versão/job/outbox na mesma transação; o endpoint genérico de arquivos006 conserva seu contrato. Gestão usa manage_files já concedido a owner/manager. Contexto de pousada e recurso ou serviço passa pelos ports públicos; tenant e campos protegidos não vêm de metadados livres. Uso lógico de caracteres/trechos é idempotente; não inventar custo ou tokens que o fornecedor não informou.
- BASE-092: título identifica o documento lógico e entra só na criação. Nova versão recebe origem/metadados e versão esperada, usando o título do documento existente na resposta; não duplica título em DocumentVersion nem introduz rename neste incremento. Replay idempotente preserva identidade e efeito, podendo mostrar o estado efetivo atual. Renomear o documento pode ser definido em um caso próprio quando necessário.

- BASE-093: mutações de documentos, retry e liquidações do worker seguem a mesma ordem de locks: tenant primeiro, depois os registros da operação. Autorizar usuário/vínculo/piloto depois de aguardar o lock evita aceitar permissão antiga. O worker trava o tenant somente nas transações curtas, sem manter sessão durante I/O. Um job aceito pertence à empresa e não passa a depender de o autor continuar na equipe.
- BASE-094: replay equivalente recupera o documento e seu perfil persistido, mesmo se a seleção atual de embedding mudar ou ficar ausente; essa configuração só governa novo trabalho. Preflight de upload verifica autorização; o caso valida perfil antes de gravar bytes novos. Perfil retired continua disponível aos jobs já vinculados; disabled bloqueia processamento. Novo cadastro exige enabled.
- BASE-095: cada lote assegura o índice antes de calcular embeddings, inclusive após reinício do processo. Inicialização/verificação do índice tem orçamento total de até2s, seguida de embedding8s e upsert8s, dentro do handler20s existente. A consulta do manifesto tem limite próprio; indexed_chunk_count só muda após conferência integral. Listas com filtro de estado efetivo leem janelas limitadas e derivam a origem da versão atual.
- BASE-096: criar o evento da outbox antes de gravar job/registro que referencia seu ID, dentro da mesma transação. Reentrega de etapa já liquidada confirma sucesso sem repetir efeito; não usar cancelled para esse no-op. Retry preserva referências de lotes concluídos e só reenfileira os incompletos. Se a conferência terminou e o ACK falhou, repetir somente a verificação do manifesto, com indexed_chunk_count zero até ela terminar e consumo deduplicado.
- BASE-097: eventos de consumo lógico de conhecimento têm chave, quantidade e timestamp estáveis por versão; occurred_at usa a criação da versão. A auditoria registra os horários reais das etapas/conclusão. Essa contagem não representa tokens, custo do fornecedor ou faturamento. Repetir a conferência depois de pronto não gera outro consumo nem altera o conteúdo do evento existente.

## IMP-012 — decisões delegadas em planejamento

- BASE-098: executar012-A (publicação manual, retirada e recuperação com fontes) e012-B (reindexação/troca de perfil) como dois recortes do mesmo pacote. O pai012 permanece aberto até ambos passarem. Publicação automática, resposta do agente e retenção física não são antecipadas.
- BASE-099: publicação prepara metadados vetoriais e confere o resultado fora de SQL, em lotes duráveis; somente a liquidação protegida troca o ponteiro e os estados no relacional. A versão anterior permanece utilizável até essa troca. Retirada revoga o uso no relacional primeiro; limpeza posterior não concede permissão. Versão substituída/arquivada não volta a publicada por replay de uma tarefa antiga.
- BASE-100: um índice ativo por tenant/ambiente resolve o perfil persistido da pesquisa. Nova configuração de ingestão não muda esse índice; outro perfil exige o corte explícito de012-B. Não escolher o espaço vetorial pela pergunta ou pela configuração atual do ChatOpenAI. O plano deverá migrar a unicidade atual e preservar a distinção de job original/reindexação quando houver vários por versão.
- BASE-101: preservar os contratos/hash imutáveis do manifesto draft de011; publicação usa valores e port próprios para elegibilidade e seu hash. O índice não guarda texto. Busca retorna IDs/metadados e revalida publicação, vigência, escopo e índice no relacional antes de ler/devolver os trechos. Fontes são dados sem autoridade para mudar filtros/permissões. Ausência/possível conflito sem precedência resulta em orientação de revisão, sem alegar detecção semântica universal.
- BASE-102: pesquisa com I/O externo usa autenticação em transação curta e casos prepare/resolve em sessões curtas, fechadas durante embedding/Chroma. Reutilizar AuthenticateAccessToken e o tratamento Bearer existentes; depois do I/O conferir novamente auth_version/expiração, usuário, vínculo, piloto e contexto antes de devolver texto. Comandos de escrita continuam na transação de get_session; não introduzir sessão no domínio/application.
- BASE-103: filtros vetoriais materializam campos controlados de publicação/vigência/escopo/categoria/idioma. Metadados livres continuam filtrados no relacional, sem alterar limites32/64 aprovados. Teto inicial de200 candidatos e até20 fontes; atingir o teto informa retrieval_incomplete, nunca uma alegação de busca exaustiva. Precedência indefinida é verificada antes de cortar a saída, preservando testemunhas do possível conflito.
- BASE-104: revisão de intenção no Document é fence do trabalho pendente, não da publicação em uso. Durante substituição, a busca ainda valida a versão antiga pelo ponteiro atual e pelo job que a publicou com sucesso. Sucesso lógico único por versão independe do índice;012-B pode reindexar a mesma publicação sem republicar a versão. Generation de retry é distinta da revisão lógica, e falha terminal efetiva da outbox também permite retry autorizado.
- BASE-105: a revalidação da busca conserva a propriedade dos módulos: usuário/auth_version por port público de identity, vínculo/piloto por tenancy e alvos por catalog; o repositório de knowledge só consulta os próprios dados. A composição abre uma transação final curta com snapshot coerente para essas leituras após o I/O, antes de carregar texto. Esse é o ponto de decisão da recuperação; runtime015 deverá revalidar fontes antes do despacho, sem prometer impedir revogações posteriores à leitura concluída.
- BASE-106: edição somente de metadados reutiliza a origem pronta da versão mais recente travada e seu perfil/índice persistido; o cliente não escolhe arquivo ou texto, nem as settings atuais trocam o perfil silenciosamente. expected_current_version é o número dessa versão, distinto do ponteiro publicado. A entrada substitui o snapshot completo dos metadados: campos omitidos usam None/objeto vazio, sem herança implícita de PATCH. Exigir fonte ready com verificação efetiva e ACK atual processado; não iniciar retry de fonte pendente/falha como efeito colateral. É uma nova versão/job e exige perfil enabled. Perfil retired permanece utilizável para leitura e trabalhos já aceitos, sem autorizar novo processamento. Índice diferente do ativo retorna reindex_required antes de criar a versão. O pipeline normal processa a nova identidade; não há cópia de bytes/chunks/vetores nem alegação de economia de tokens. Uso lógico por versão pode ser contado uma vez; isso não duplica files.bytes_stored nem representa faturamento.
- BASE-107: adapters de publicação, busca e limpeza recebem índice/perfil puros e abrem somente coleção já existente. Ausência resulta em indisponibilidade/retentativa, sem recriar coleção vazia como se estivesse pronta. O hash de publicação inclui explicitamente o hash-base da ingestão. Índices legados building só avançam após prova do manifesto da fonte e verificação externa; não há promoção geral por migration nem datas de publicação inventadas.
- BASE-108: cada job de publicação/limpeza aponta explicitamente para seu current_event_id, atualizado com a continuação/retry na mesma transação. A projeção de falha consulta a etapa atual, sem busca genérica em payloads nem desfazer sucesso SQL por ACK perdido. Retirada invalida intenções pendentes por estado/revisão; workers as confirmam como no-op. A limpeza aguarda claims de publicação e de ingestão que ainda possam gravar vetores; o comando HTTP não percorre todas as versões nem depende de cancelar fisicamente pedidos externos.

## IMP-012-B — decisões de reindexação e troca de perfil

- BASE-109: `IndexingJob` distingue `kind=source` e `kind=reindex`. Cada versão mantém no máximo um SOURCE com unicidade parcial; cada prova física reindexada associa-se ao par exato versão/índice. SOURCE mantém extração e eventos de lote independentes de A, pode ter vários eventos ativos e não recebe um `current_event_id` arbitrário; REINDEX inicia com evento próprio, sem `extraction_event_id` fictício, e usa cursor/evento corrente sequencial. `get_source_for_version` seleciona a origem; listas de trabalhos por versão podem conter vários resultados e nenhum consumidor escolhe `[0]`.
- BASE-110: uma troca recebe `profile_code` explícito, índice ativo esperado e chave/hash de idempotência. Se o código coincidir com o profile completo configurado no servidor, a composição pode assegurar/criar esse registro global imutável se ausente; outro código exige profile completo já persistido e ENABLED. Mesmo código com conteúdo diferente é conflito; nunca editar ou reativar profile existente. Cria namespace e geração de destino novos, inclusive rebuild explícito do mesmo profile; nunca muta profile de índice nem aceita modelo/dimensão/namespace HTTP. Um trabalho por versão/índice é único; prova pronta no índice alvo é no-op e falha segue somente retry explícito. Cada chamada explícita de reindex de versão grava receipt imutável `tenant+client_request_key -> job_id/request_hash/accepted_generation`; lookup replay precede CAS/profile/job-state e é separado da retry key do job. Vários receipts podem apontar ao mesmo par físico único.
- BASE-111: para upload ou texto novos, primeiro se recupera replay idempotente já aceito; para intenção nova, perfil explicitamente selecionado pela configuração deve corresponder ao índice `ACTIVE` persistido. Se corresponder, usa-se exatamente esse índice, inclusive com geração maior que1; se divergir, retorna `reindex_required` antes de gravar arquivo, versão, job ou uso, sem escolher ativo, `BUILDING` ou fallback silenciosamente. Sem índice ativo, conserva-se o bootstrap de011/012-A. Metadata-only conserva BASE-106: usa a versão SOURCE original como proveniência e o profile/index `ACTIVE` habilitado e pronto para o novo processamento, sem consultar settings atuais.
- BASE-112: uma publicação lógica bem-sucedida continua única por versão e mantém revisão/data `published_at`. Reindex produz records/embeddings novos para o índice/perfil alvo a partir do conteúdo/chunks persistidos; não copia embeddings, modifica records/hash-base antigos ou cria segunda publicação. O hash-base dos registros novos é calculado com a projeção do índice/perfil novos; `publication_hash` do alvo usa esse hash-base e a revisão do sucesso lógico existente.
- BASE-113: a troca cria operação durável com expected-active, idempotência, current event, environment persistido e FKs compostas ao índice alvo/esperado, wake sequence e cursores separados para publicações e SOURCE legado. Cada página examina até32 linhas sob lock tenant-first; o worker não percorre conjunto ilimitado nem mantém SQL durante I/O/espera de claim. No corte, query `NOT EXISTS`/anti-join relacional prova publication lógica única e prova READY/ACK target, sem manifests em Python. Um `EXISTS` global detecta SOURCE/claims criados com UUID anterior ao cursor e reinicia nova sweep bounded. Gate considera claims SOURCE/REINDEX/publication no índice físico antigo. Triggers de publication/retirement/filhos coalescem continuação sem zerar fase/cursor ou perder fanout; cursor e child outbox commitam juntos. Se cobertura/quiescência faltam, mantém old ACTIVE. Uma transação atômica muda estados; não há SQL durante Chroma.
- BASE-114: busca requer simultaneamente a publicação lógica única da versão apontada e prova física SOURCE/REINDEX pronta no índice/perfil `ACTIVE`, com ACK efetivo de verificação processado, records e hashes exatos. O `vector_index_id` histórico do publication job não precisa ser igual ao ativo depois de B; publication sucedido sozinho nunca prova presença física no alvo.
- BASE-115: drafts prontos no perfil antigo não são exigidos na troca global, mas recebem reindexação explícita por versão antes de publicar. Origem válida significa SOURCE READY com verify ACK ou SOURCE FAILED com extraction ACK e manifesto completo; não é necessário falsificar SOURCE READY. Se ACTIVE difere do índice SOURCE, REINDEX física completa pode marcar somente `DocumentVersion.processing_status=READY`/limpar erro, preservando erro/status SOURCE histórico, conteúdo e publicação. Se SOURCE falhou no mesmo índice ACTIVE, pair uniqueness exige retry explícito do SOURCE. Metadata-only após o corte deriva origem do SOURCE original por essa prova de materialização; exige separadamente READY/ACK físico no ACTIVE e usa o perfil ativo habilitado sem settings atuais.
- BASE-116: cleanup físico B é agregado/port `IndexVectorCleanup` separado da limpeza A, com escopo index inteiro ou versão naquele índice. Cutover limpa old index somente não-ACTIVE; versão-on-index em ACTIVE exige prova terminal de inelegibilidade e nenhum retry/claim aceito (DRAFT READY/retentável não basta). Claims físicos conhecidos são aguardados; efeito remoto tardio pode completar no índice capturado e gerar compensação. Intenções distintas coexistem sem unique nonterminal por index. Probe final externo limitado pode identificar no máximo um ID, mas delete exige rebind exato a `VectorRecord` SQL mesmo tenant/index/versão; ID sem record produz mismatch, nunca delete arbitrário. Sucesso prova vazio somente no instante observado; write posterior gera nova intenção. Cleanup não toca outra cópia e A query de claim passa a incluir REINDEX/publication writer conforme scope.
- BASE-117: archive/delete/replace concorrente com REINDEX invalida seu settlement sem mudar SOURCE ou publication lógica; após REINDEX complete, somente `DocumentVersion.processing_status`/erro de processamento pode refletir READY, mantendo conteúdo/status publication/pointer/datas. Callback perdido gera compensação só se seu writer físico foi cercado/obsoleto e não há retry do mesmo par; draft READY ou retryable da mesma versão/índice nunca é limpo só por não ser pointer corrente. Claims tardios permanecem scoped ao índice físico capturado.
- BASE-118: profile code alvo precisa resolver para configuração completa ENABLED na aceitação. RETIRED permite trabalho já pinado, mas não novo catch-up/reindex; corte requer cobertura pronta. DISABLED impede novos processamentos, settlement e corte. A operação permanece visível e retryable; o índice BUILDING e progresso parcial ficam preservados para retry revalidado após reabilitação, sem cleanup automático enquanto ainda puder ser retentado. Limpeza obrigatória B é do índice anterior após cutover, não de destino falho/disabled. Estado do profile antigo não invalida prova histórica SOURCE; somente target governa novo processamento.
- BASE-119: reindex por versão limita lotes vetoriais a32 e chamadas externas a8s, com SQL fechado durante provisionamento/upsert/publicação/readback/delete. Cada versão respeita limite existente de2048 chunks; campanha global enumera/catch-up por cursor durável e evento. Retries seguem current event, generation, claim, ordinal e ACK efetivo; sucesso SQL sobrevive ACK perdido.
- BASE-120: `0019_knowledge_reindex` preflight classifica legado A como SOURCE, preserva IDs/datas/hashes e adiciona constraints/FKs de kind, evento inicial, origem única, operação, receipt de request e cleanup com tenant scope. Não backfill `current_event_id` para SOURCE; REINDEX usa ponteiro sequencial obrigatório. Adiciona estado SOURCE `CANCELLED` para queued nunca executado sem `started_at`. Registra environment da campanha com FK composta ao target/expected-active. Se legado não puder ser classificado, migration falha sem alteração; nenhum publication timestamp, event ou start timestamp é inventado.
- BASE-121: target profile é explicitamente escolhido por código global. Se esse código coincidir com o profile completo configurado no servidor, o registro pode ser assegurado/criado idempotentemente sem parâmetros do cliente; outro profile deve estar persistido. Provisionar ou alterar modelo, dimensão, credenciais ou settings globais segue fora de B. Testes usam Postgres e Chroma locais com embeddings determinísticos, sem provedor pago, runtime de hóspedes, retenção física geral ou frontend.
- BASE-122: publication job efetivamente FAILED/UNCERTAIN pode trocar somente seu destino físico em retry explícito quando revisão, ponteiro esperado e geração continuam correntes e a versão tem REINDEX READY + verify ACK processado no ACTIVE. Preserva job ID, chave/hash da intenção e `publication_revision`; audita `from_index`/`to_index`, incrementa `attempt_generation`, zera cursor físico/verify event e repete todo metadata/readback no destino. Replay do retry retorna sua geração aceita original; job SUCCEEDED nunca muda de índice. Evento/callback anterior conserva o índice de seu prepared payload e não altera geração/job retargeted; compensação só pode limpar o índice físico antigo.
- BASE-123: cutover quiesce SOURCE do índice antigo em páginas <=32; não há source `current_event` único. Claims físicos conhecidos de SOURCE/REINDEX/publication atrasam corte, e `EXISTS` global captura trabalho que caiu atrás do cursor. Queued nunca iniciado pode ser CANCELLED mantendo `started_at=NULL`, projetado como FAILED/`reindex_required` para a versão. Após fencing, nenhum novo trabalho inicia/settles no old index; chamada remota já iniciada pode terminar só no índice capturado, e callback compensa sem mutar geração nova. Retarget explícito do mesmo SOURCE ID só quando não há chunks, records ou claims; identidade já persistida não é recalculada por índice mutável. SOURCEFAILED materializado gera REINDEX só se ACTIVE for índice distinto; no mesmo par usa retry do SOURCE. Prova integral inclui extraction ACK, contagem/ordinais/IDs/hashes e parser/chunker. REINDEX verify pode marcar apenas processing_status READY/limpar erro da versão, mantendo SOURCEFAILED histórico, conteúdo, metadados e publicação intactos. Projeção mostra origem/erro, prova física ACTIVE e publication separadamente.
- BASE-124: IMP-012-B preserva a seleção de origem e o uso do índice/perfil ACTIVE aprovados em BASE-106. Para a origem histórica especificamente, SOURCE FAILED também pode ser usada por metadata-only somente quando extraction ACK e manifesto completo provam a origem imutável e a mesma versão tem prova física READY/verify-ACK no índice ACTIVE; o SOURCE continua FAILED. Essa extensão não autoriza retry implícito, não consulta settings atuais, e não altera `published_at`, publicação lógica, conteúdo ou estado histórico do SOURCE.

## Fluxo de desenvolvimento — revisão de 13/11/2026

- BASE-125: por instrução explícita do responsável, especificação, planejamento,
  implementação, revisão, correção e verificação passam a ser executados por um único
  agente, em sequência, sem subagentes, delegação ou frentes paralelas. Substitui a antiga
  exigência de implementação Luna/max e orquestração pelo principal. Novas skills e tarefas
  devem respeitar esse fluxo; sugestões genéricas de paralelismo não se aplicam. Cada etapa
  ou marco coerente concluído e verificado exige checkpoint, commit e push normal em main,
  com confirmação do remoto antes de avançar. A constitution passa de 2.2.0 para 3.0.0 por
  mudança incompatível de governança; arquitetura e concorrência do produto são preservadas.
  Evidências anteriores permanecem históricas. Não autoriza produção, efeitos pagos ou
  mensagens externas.

## IMP-013 — escolhas de recorte da especificação

- BASE-126: spec de agenda/inventário preparada em `013-inventory-agenda`, dependente de
  IMP-007 já integrado. Inclui consulta semanal/por período, manutenção/uso interno,
  bloqueio temporário operacional com prazo explícito e ajuste protegido de capacidade.
  Criação/confirmação de reservas e o aceite comercial completo de CA-009 continuam em
  IMP-014; contratação autônoma fica em IMP-023. A spec não cria reservas fictícias para
  viabilizar os bloqueios. Como escolhas conservadoras explícitas, adota leitura por
  membros autorizados, gestão por proprietário/gestor e mudança de modo/base somente sem
  alocações existentes (inclusive históricas) e sem vínculos incompatíveis. Essas escolhas
  devem permanecer visíveis no plano e não resolvem DP-009/010/011 nem definem prazos de
  venda ou políticas reais do cliente. Não há código de IMP-013 implementado neste marco.

## IMP-013 — desenho técnico para implementação

As decisões BASE-127–130 são planejamento, não evidência de código implementado. Ver
[plano](../SDD/specs/013-inventory-agenda/plan.md) e seus contratos.

- BASE-127: um agregado ResourceAllocation com create/reconstitute e uma tabela de
  alocações operacionais na futura migration 0020 após 0019; kinds maintenance/internal,
  estados held/blocked/released/expired. Itens/FK/estados comerciais entram em IMP-014,
  na mesma agenda, antes de liberar kind booking. Não criar reservas fictícias nem FK
  para tabela inexistente; preservar o modelo final de schemas.md como alvo incremental.
- BASE-128: escritas mantêm tenant→recursos→alocações em ordem estável, mesma sessão,
  autorização/relógio revalidados e pico por segmento. Exclusão GiST reforça exclusivos.
  Catalog.update_resource continua dono da edição; InventoryChangeGuard obrigatório,
  implementado pela aplicação de reservations, valida histórico/pico sem ORM alheio.
  Mudança de dimensões exige motivo; código não muda e catálogo valida seus serviços.
- BASE-129: leituras projetam vencimento sem inventar persistência; escritas expiram
  vencidos relevantes sob lock. CLI inventory_worker própria varre alocações duráveis,
  sem modificar worker de outbox. Read_agenda nos perfis existentes; manage_agenda em
  owner/manager. Unidade inativa mantém histórico/liberação autorizada com tenant ainda
  válido, mas não aceita nova ocupação. Rotina interna pode expirar sem reativar acesso.
- BASE-130: consultas usam recursos por UUID, default 10/max 20, janela default 7/max 31 dias,
  histórico default 50/max 100 e erro explícito acima de 1000 alocações sobrepostas por
  recurso. Nunca calcular vaga de dados truncados; teto não limita validação de escrita.
  Períodos locais por horário exigem offset válido no fuso da unidade, sem inferir DST.
  Release terminal é no-op; POST novo não promete retry idempotente. Preservar DP-009/010/011,
  ausência de confirmação comercial, execução por um agente e publicação por marcos.


## Planejamento de IMP-014 — 2026-11-14

Decisões técnicas do [plano](../SDD/specs/014-manual-reservations/plan.md), implementadas
e verificadas por marcos em verification.md; não encerram DP009/010/011 nem autorizam pagamentos, tools ou deploy.

- BASE-131: ReservationRequest/Booking e itens versionados; ReservationOperation é comando
  durável202 e recibo scoped por tenant/chave. Worker existente valida ator/claim e conclui
  efeito/resultado/audit/intenção de comunicação juntos; ACK perdido não repete negócio.
- BASE-132: catálogo oferece cobertura de tarifas/políticas por intervalo; gestor declara
  unidades faturáveis e revisa condições, separadas de inventário. Servidor verifica valores,
  fonte, moeda e aritmética; sem fórmula comercial nova. Hash de termos e aceite atualizado
  cercam confirmação/alteração. Pagamento obrigatório sem verificação suportada bloqueia.
- BASE-133: comunicação é intenção durável específica e preparação posterior via fila humana
  do10, mutex conversa→tenant e corpo até1600. Entrega vem do estado existente; resultado
  incerto não provoca reenvio. Notificação interna ganha referência scoped à solicitação.
- BASE-134: booking/reserved usa a mesma agenda com vínculo ao item e exclusão/cálculo
  adaptados; /blocks permanece operacional e não libera reserva. Owner/manager gerem contratos,
  attendant registra solicitações/lê reservas; finance não ganha acesso comercial implícito.
  Execução de todos os marcos sequencial, por um agente, com publicação verificada em main.

- BASE-135: convergência014 reforça o aceite com FK scoped à mensagem atual e CHECK
  JSON/coluna na migration0023, preservando prova manual sem mensagem e validação inbound
  pela aplicação. Auditoria conserva termos e aceites antes/depois por versão. Ausência de
  participantes quando existe limite de hóspedes impede confirmar/alterar compromisso.
  Provas com duas empresas/duas pousadas e rollback multi-recurso são obrigatórias no gate.
  O pedido atual autoriza continuar próximos módulos após fechar014; a antiga referência
  de janela de cinco horas não limita essa nova autorização. Permanecem gates, escopos,
  um agente e publicação de cada etapa, sem produção/efeitos pagos/mensagens externas.

## IMP-015 — recorte da especificação

- BASE-136: um assistente inicial por empresa, versões imutáveis, ativação/pausa explícitas
  e simulação com fontes publicadas/escopo vigente, sem efeitos em canais ou negócio.
  Owner/manager gerem/simulam; histórico fictício não importa conversa real. Modelo sem
  configuração explícita permanece indisponível; D04 segue aberta conforme responsável.
  Testes determinísticos não comprovam fornecedor real. IMP016 integra atendimento e
  IMP023 autonomia comercial; frontend e política de dados permanecem nos próprios pacotes.

- BASE-137 (plano015): simulação tem identidade scoped/chave/hash e fases SQL curtas
  em torno da busca/LLM, sem retry automático de chamada possivelmente cobrada. Revalidação
  de fontes pertence a knowledge e usa publicação/índice/provas vigentes; texto retirado
  não reaparece em resultado histórico. Runtime ChatOpenAI sem tools, uma chamada/timeout
  e schema textual validado, perfil explicitamente configurado e nenhum endpoint por tenant.
  Versões são imutáveis; editar não troca versão ativa. Plano não é evidência implementada.

- BASE-138 (implementação015): quatro tabelas em0024,configuração imutável/pointer ativo scoped,
  simulação preparada em SQL curto e finalizada por snapshot após revalidar claims/fontes.
  Mesmo pedido nunca gera LLM outra vez; crash/rollback preserva estado inconclusivo.
  Run/source/uso Decimal são atômicos; retirar fonte oculta texto histórico em novas consultas.
  Nenhum writer comercial/canal ou tool é montado. Consumo desconhecido é null; custo não
  é inventado. Provider/model/endpoint ainda não definidos; perfil explícito e sem default.

- BASE-139: responsável confirmou em2026-11-15 que retenção/exportação/anonimização/
  exclusão/acesso temporário de suporte ainda não têm política definida. D06/DP015
  permanecem pendentes; não inventar prazo de descarte nem concluir017 sem decisão.
  Desenvolvimento independente de015/016 continua autorizado,sem dados reais/deploy.

## IMP-016 — atendimento integrado

- BASE-140 (spec): trabalho durável por mensagem,uma geração lógica,contexto/histórico
  autorizado,fontes revalidadas até despacho e controle humano efetivo. Coleta progressiva
  cria solicitação habilitada,nunca confirma/bloqueia/cobra. PMV são dados versionados do
  tenant,sem regras globais da Magia do Verde ou número real provisionado. Notificação
  disponível é in_app e retomada explícita existente;DP006/013/014 preservadas. Sem provedor
  LLM/política de dados definidos,desenvolver com configuração explícita/fakes identificados.

- BASE-141 (plano016): mensagem e trigger de agente/outbox são atômicos;receipt persistido
  antes do modelo impede segunda geração em redelivery. Contexto de busca de serviço é
  distinto de JWT humano;conversations valida contexto e cada módulo mantém seus dados.
  Finalização/dispatch cercam controle,versão,regras e fontes. Aviso de handoff tem origem
  restrita e texto fixo,sem permitir negociação em waiting_human. Link de request impede
  duplicação e sobrescrita de revisão humana. Planejamento não comprova integração live.

- BASE-142 (implementação016): migration0025 separa agent_turns da simulação,com snapshots/
  marker/terminais imutáveis e link de request scoped. Inbox/outbox são atômicas;prepare e
  finish SQL cercam modelo sem SQL/mutex. Replay não repete geração;incerteza concilia para
  humano. Uso conhecido/efeitos/recibo atômicos,custo ausente continua desconhecido.
- BASE-143: política por tenant é configurada via API owner/manager com expected_revision,
  catálogo/alvo válidos e audit. Alterar política invalida controle de Agent preservando
  draft/ativo/status. Coleta usa snapshot/revisão humana;agenda usa sweep013 sem mutação.
  Templates de servidor e guard de request/capacidade evitam mensagem operacional antiga.
  Leitura não readquire mutex externo;escrita mantém mutex→tenant. PMV não são defaults.
- BASE-144: corretivas016 reusam prova completa de manifesto012 com correlação SQL correta/
  materialização limitada e protegem inbox recebida antes da intervenção humana mesmo se
  materializada após release. RR e alteração de Agent detectam controle antigo durante
  espera por lock;erro SQL pré-I/O pode repetir preparação,sem repetir efeito possível.
- BASE-145: gate016 local1732 sem skips,CLI/schema aprovados,fornecedores simulados. Isso
  não comprova conta/modelo/deploy reais nem resolve D04/D06/DP015/D10. PMV014 preserva
  atribuição por serviço para IMP024;IMP019 é onboarding SaaS,sem antecipação de relatórios.
  Convergência016 limpa e41 tarefas concluídas;próximo pacote técnico017 preserva D06/DP015.

## IMP-017 — pedidos e suporte autorizado

- BASE-146 (spec017): RF063 autoriza o proprietário a solicitar exportação/encerramento.
  Implementar primeiro o comprovante durável e consultável somente pelo proprietário
  atual, com deduplicação e auditoria atômica. Situação de espera D06/DP015 é explícita;
  não há execução, prazo, pacote de exportação, suspensão, cancelamento ou descarte.
  D06 segue indefinida (BASE139); suporte e execução do ciclo aguardam política. Este
  recorte não conclui017, não libera dados reais/G1 e não autoriza pular para018.

- BASE-147 (decisão do responsável,2026-11-16): aprovada a proposta operacional D06/DP015
  em [DATA_POLICY.md](DATA_POLICY.md),com proprietário **e gestor** autorizando/revogando
  suporte identificado,somente leitura,até2h. Proprietário exporta com reautenticação,
  ZIPCSV/JSON/originais,até7dias,link24h/arquivo7dias. Encerramento exige tratamento
  humano de pendências,para automações,carência30dias+até7dias para exclusão operacional.
  Retenção:contatos/conversas/notas/anexos180dias após última atividade/fim da reserva
  mais recente;documentos vigentes e retirada30dias;snapshotsIA30dias;acesso6meses com
  validação da obrigação;audit12meses;backups30dias. Descarte automático recuperável,
  restauração reaplica exclusões,exceções limitadas/auditadas e só agregados anônimos.
  Fiscal,financeiro e documentos de reserva sujeitos a conservação específica aguardam
  contabilidade/jurídico por tipo antes de descarte. Supera a indefinição operacional
  BASE139/146,sem resolver essas retenções nem declarar017implementado/concluído.

- BASE-148 (implementação017 inicial): migration0026/pedido único tenant+tipo,FKde autoria
  scoped,require_owner com tenantlock anterior a replay,pedido/audit atômicos eGETsem efeitos.
  APIJWT nativa201/200,no-store,transferência preserva autoria e muda autoridade. DisputaPG
  e rollback comprovados;downgrade recusa dados. Gate1770sem skips,Ruff/formato722,mypy678,
  Alembic0026/check sem diferenças. Comprovantes não montam execução;estadoawaiting_policy
  é legado do recorte inicial e não uma nova decisão sobre retenção. BASE147rige os próximos
  recortes;retentores específicos e aceites reais permanecem pendentes.

- BASE-149 (implementaçãoUS3): SupportOperator/Grant e0027,rosterCLI confiável sobre
  identidade existente,concessão/revogação owner/manageraté120min,keyidempotente eepochs
  que impedem ressurreição apósdisable/enable. Primeiro leitor é perfil comercial scoped
  do próprio módulo,comJWTdooperador/sem membershipfictícia,nenhum outro acesso implícito.
  Tenantlock/userrowlock revalidam depois de espera;audit é atômico inclusive emGETantes
  da resposta. SQLprotege facts/revogação;downgrade recusa dados. Gate1814sem skips,
  Ruff/formato734,mypy689,metadata eCLIreal fria/concorrente PASS,Alembic0027/check semdiferenças.
  Só provedores simulados/localPG/Chroma;restante017,retenções específicas,FE005/018/G1pendem.

- BASE-150 (specUS4): implementar exportação de negócio por contratos de cada módulo,
  proprietário reautenticado,confirmações de finalidade/uso único5min,processamento durável
  eZIPprivadoCSV/JSON/originais com manifesto. Preparaçãoaté7dias,acesso24h/arquivo7dias,
  revalidação atual e limpeza recuperável sem ressuscitar cópias. Credenciais/configuração
  de fornecedor/filas técnicas/snapshots internos brutos excluídos,sem falso pacote parcial.
  Suspensão comercial precisa classificação explícita;impedimento legal/segurança nega,
  sem habilitar acesso geral. Retenções específicas e encerramento continuam pendentes;
  só cópias de exportação serão eliminadas neste recorte. Não é validação de produção.

- BASE-151 (implementaçãoUS4): exportação privada0028 implementada por ports públicos
  dos oito módulos, allowlists/normalização próprias e captura SQL REPEATABLE READ curta.
  Proprietário atual reautenticado, provas5min, consumo/job/outbox/audit atômicos, epochs
  e fencing de claim/tentativa; política comercial explícita não habilita acesso geral.
  ZIP limitado com CSV seguro/JSON fiel, manifesto e originais locais verificados; sem
  pacote parcial silencioso. Root privado separado, tombstone contra escrita atrasada,
  cleanup/watchdog durável antes de I/O. Ticket24h limitado à cópia7dias; JWT/header e
  commit da auditoria antes de bytes, provado com falha real de constraint deferred no
  PostgreSQL/HTTP. Gate2024 sem skips, Ruff/formato792/mypy746/131deps aprovados, Alembic
  dev0028/check limpo. Nenhum provedor pago/deploy executado;017 segue parcial, com outros
  leitores/encerramento/descarte e retenções específicas pendentes. A cópia de exportação
  não altera retenção dos dados originais nem executa comprovantes legados0026.

- BASE-152 (specUS5): ampliar suporte com categoria explícita de catálogo da pousada,
  leitura de um tipo de recurso/recurso/serviço conhecido por referência, sem lista ou
  exportação em massa. Grant próprio,proprietário/gestor,operador identificado,até2h,
  autoridade atual/epochs e auditoria antes do conteúdo. Cadastros futuros/inativos são
  legíveis para diagnóstico na pousada ativa;referências não são expandidas. Não inclui
  preços/políticas/mídia adicionais,reservas,arquivos ou credenciais. Grants de perfil
  permanecem independentes. Contrato de leitura pertence a catalog;017 segue parcial.

- BASE-153 (implementaçãoUS5): categoria property_catalog e migration0029 preservam
  consentimento histórico;downgrade não converte grants de catálogo. Leitor público de
  catalog retorna um tipo de recurso/recurso/serviço scoped,sem expandir referências.
  Tenancy revalida JWTauth_version/operador/epoch/grant/pousada/tempo comtenant→user locks
  antes/depois da leitura. API nativa/no-store auditaIDsantesbytes com sessãofunction;
  commitPGdeferred real e espera porrevoke/disable/auth_version provaram negação/rollback.
  Gate2066sem skips,139focais,Ruff/formato798/mypy751/131deps eAlembicdev0029/checkPASS.
  Sem lista/escrita/exportação ou acesso como membro;nenhuma retenção/operação de
  encerramento/descarte de negócio ou fornecedor real foi implementada por esta categoria.

- BASE-154 (specUS6): suporte pode receber categoria própria para consultar uma solicitação
  ou reserva conhecida da pousada,por consentimento de proprietário/gestor até2h. Dados
  atuais de negócio,notas/itens/valores/condições/autoria;sem fonte bruta dos termos,
  snapshots técnicos,expansão de relações,histórico completo,writer/list/export ou acesso
  como funcionário. Port pertence a reservations,autoridade atual/epoch e audit antes de
  conteúdo. Grants anteriores não se ampliam;leitura não resolve retenções/descarte.

- BASE-155 (implementaçãoUS6): categoria property_reservations/CHECK0030,port do dono e
  projeções explícitas de solicitação/reserva atuais,sem fonte bruta de termos e sem
  itens históricos. Tenant→user/versãoJWT/epoch/TTL/pousada revalidados antes/depois;
  helper privado com wrappers fixos conserva catálogo/perfil. API nativa/no-store,
  auditIDs/commit antes do JSON,provado com dois COMMITsdeferred reais. CorridasSQL,
  expiração e negação de criar/confirmar/cancelar com payloads válidos comprovadas.
  Gate2107sem skips,180focais,Ruff/formato805/mypy757/131deps eAlembicdev0030/checkPASS.
  Sem alteração de retenção,descarte,encerramento,fornecedor ou frontend;017segue parcial.

- BASE-156 (specUS7): uniformizar revalidação da versão autenticada da identidade após
  espera no suporte,incluindo perfil,como nas categorias catálogo/reservas. Sessão antiga
  não confirma conteúdo/audit de leitura após substituição;grant não é revogado por isso
  e sessão atual da mesma pessoa pode continuar conforme validade. Sem novo dado,
  categoria,TTL,senha ou token;provasHTTP/PG concorrentes antes de concluir.

- BASE-157 (implementaçãoUS7): perfil recebe versão do JWT do servidor e usa o mesmo
  helper privado de categoria antes/depois da leitura. Tenant→user/refresh/versão/epoch/
  grant/TTL/pousada atuais,sem novo dado,grant,rota ou migration. HTTP real das três
  categorias aguarda lock observado no PostgreSQL;versão antiga nega sem conteúdo/audit,
  novo login usa mesmo grant válido. Expiry durante getperfil nega. Gate2111sem skips,
  130focais/4novasprovas,Ruff/formato806/mypy758/131deps eAlembicdev0030/checkPASS.
  Operação de suporte não muda retenções/descarte/encerramento nem libera017/018/G1.

- BASE-158 (specUS8): suporte recebe categoria própria para versão individual de documento
  explicitamente vinculada à pousada. Conferir par documento/versão; negar versão global,
  outra pousada/empresa/documento e documento excluído. Permitir arquivado/versão anterior
  para diagnóstico, com dados de negócio e texto manual; arquivo/recurso/serviço somente
  IDs. Sem originais, extração/chunks/vetores, metadados livres, erro interno ou fornecedor;
  nenhum writer/list/busca/export ou acesso de funcionário. Contrato pertence a knowledge,
  grants anteriores não ampliados, autoridade atual e auditoria antes do conteúdo.

- BASE-159 (implementaçãoUS8): property_knowledge/CHECK0031 e port do dono fornecem uma
  versão individual com pousada explícita e documento não excluído. Doclock/refresh,
  par/escopo exatos,projeção de negócio/texto manual e referências sem expansão;sem campos
  internos/originais/chunks/vetores. Autoridade atual antes/depois,auditIDs/commit antesJSON,
  quatro waitsHTTPreais e doisCOMMITsdeferred comprovados. SystemClock com construtor
  explícito corrige montagem fria,provada em subprocesso HTTP/OpenAPI sem overrides.
  Gate2163sem skips,195focais,Ruff/formato813/mypy764/131deps eAlembicdev0031/checkPASS.
  Nenhuma retenção,encerramento,descarte de negócio ou operação real foi liberada.

- BASE-160 (specUS9): suporte recebe categoria própria para consultar um canal com pousada
  explícita e a última conexão registrada no ambiente da aplicação, inclusive falha/
  desconectada, ou ausência. Negar canais globais/foraescopo e excluir referências de
  segredos/identificadores privados/configuração/webhook antes da fronteira do módulo.
  Nome/endereço/estado/datas e diagnóstico permitido, sem histórico/list/export/mensagens/
  escrita/envio de teste ou fornecedor. Grants anteriores não ampliados; autoridade atual
  e auditoria antes do conteúdo. Registros locais não atestam funcionamento real.

- BASE-161 (implementaçãoUS9): property_channels/CHECK0032 e port/projeção do dono leem
  um canal com pousada explícita e última conexão do ambiente do servidor. Projeção pura
  exclui campos privados antes da fronteira;sem gateway ou seleção de ambiente pelo
  cliente. Ausência/falha/desconectado diagnosticáveis sem reativação. Autoridade atual/
  auditIDs/commit antesJSON,4waitsHTTP e2COMMITsdeferred reais comprovados;negócios intactos,
  cinco categorias independentes e comandos normais negados. Gate2213sem skips,49provas
  próprias/214regressão,Ruff/formato820/mypy770/131deps eAlembicdev0032/checkPASS. Nenhuma
  retenção/encerramento/descarte/fornecedor real ou gate018/G1 liberado pelo recorte.

- BASE-162 (specUS10): suporte recebe categoria própria para conversa e mensagem conhecidas
  da pousada,com origem comprovada pelo port do dono do canal antes de ler texto. Negar
  canal global/foraescopo e mensagem fora da conversa/origem. Situação/controle/datas e
  texto/nota/legenda consultáveis sem alteração;contato/canal/autor somente referências,
  mídia somente índice/tipo. Excluir referências privadas/identificadores de fornecedor/
  snapshots técnicos antes da fronteira. Sem lista/histórico/export/download/intervenção/
  envio ou modelo/fornecedor. Cinco grants anteriores não ampliados;017segue parcial.


- BASE-163 (implementaçãoUS10): property_conversations/CHECK0033 e port do dono fornecem
  conversa/mensagem conhecidas após boolbridge de channels comprovar pousada pelo canal
  imutável, sem conexão/gateway/lock adicional. IDs/origem exatos, projeções sem privados
  antes da fronteira, body fora de repr e mídia índice/tipo; humanos/encerrados legíveis.
  DoisGETs com identidade atual antes/depois,auditIDs/item_kind e COMMIT antesJSON.
  SeiswaitsHTTP/duasfalhasCOMMITdeferred reais,seiscategorias independentes e comandos
  normais negados;negócio/controle/filas intactos. Gate2309sem skips/720,81s,95provas próprias,
  Ruff/formato829/mypy778/131deps eAlembicdev0033/checkPASS. Nenhuma retenção/encerramento/
  descarte/fornecedor real ou gate018/G1 liberado pelo recorte.


- BASE-164 (specUS11): antes da confirmação de encerramento, proprietário pode consultar
  nove sinais mínimos das pendências existentes: solicitações abertas/reservas pendentes/
  confirmadas;mensagens aguardando envio/incertas/aceitas aguardando entrega;simulações
  ativas/turnos preparados ou em geração/turnos incertos. Abrange empresa/pousadas,sem
  lista/conteúdo/autoridade de suporte. Não deduz conclusão pela data ou prazo vencido.
  Relatório temporário/somenteleitura,por contratos dos donos,não é autorização/quitação;
  falha não vira ausência nem parcial. Confirmação/parada de automações/carência30dias/
  desistência/descarte e retenções específicas continuam em recortes próprios.


- BASE-165 (implementaçãoUS11): relatórioowner apresenta nove sinais por ports/projeções
  puras dos donos de reservas/conversas/agents,EXISTS scopedtenant sem conteúdo ou lista.
  tenant→actoruserlock/refresh/auth_versionint atual antes/depois de leitura;DTOs explícitos/
  GETnativo/no-store/sessionfunction. TrêswaitsHTTP reais e4mudanças pósport comprovam
  reautorização;3falhasport impedem parcial,todas as tabelas/legacyreceipt preservadas.
  Não inferir conclusão por prazo nem quitação por todosfalse. Gate2368sem skips/784,68s,
  59provas próprias,Ruff/formato843/mypy792/131deps/Alembicdev0033checkPASS. Sem nova
  tabela/migration/aggregate,confirmação/parada/carência/descarte/fornecedor real ou018/G1.


- BASE-166 (specUS12): confirmação de encerramento por proprietário reautenticado,com
  declaração humana explícita e checagens atuais dos donos. Negar solicitações abertas/
  reservas pendentes/futuras ou semtérmino e trabalho/envio/IA pendente/incerto;histórico
  passado não é reescrito. Estado próprio interrompe operação normal,comprovante imutável/
  idempotência/carência30dias e exportação restrita vigente,sem suspensão/cancelamento
  comercial. Desistência antesdo fim restaura acesso,mas intenções antigas não retomam
  atendimento. Audit atômico/sem segredos. Sem descarte,retenção jurídica ou018/G1 presumidos.


- BASE-167 (implementaçãoUS12): OwnerClosures reautentica proprietário atual sob locks
  tenant→user/credencial e consulta gates dos donos. Recibo0034 imutável/único ativo,
  Tenant.CLOSING e auditoria atômicos;carência30dias exatos e desistência antes do limite,
  sem renovar prazo ou ressuscitar intenção desistida. Reserva confirmada usa revisão
  ativa/fuso por port público;processing com lease vencida continua bloqueando. Cutoff
  impede novas automações originadas antes da restauração;história inbound preservada
  sem anexos/triggers antigos,providerproof/uncertain preservados. Exportação na carência
  exige receipt ativo/cutoff/owner/pilot e mantém holds/provas/24h/7dias. Dois COMMITs deferred
  e cinco waitsPG reais sem parciais. Gate2534 sem skips/855,05s,25warnings preexistentes,
  Ruff/formato857/mypy841/131deps/Alembicdev0034checkPASS. Modelos/gateways são sintéticos;
  awaiting_disposal não executa descarte nem conclui017/018/G1 ou retenção jurídica.


- BASE-168 (specUS13): preparação da retenção de IA por consulta exclusiva do proprietário
  atual de empresa ativa/habilitada. Seis indicadores por dono/empresa:entradas/resultados
  com30dias atingidos e execuções antigas nãoresolvidas,para simulações/atendimento. Marcos
  distintos de registro/término,fronteiraexata,sem inferir conclusão por timeout. Somente
  metadados/booleans,sem conteúdo/IDs de execução/novas cópias ou efeitos. Reautorização
  apósespera/leitura;closing nega a via normal. Não certifica conteúdo existente,descarte
  ou conformidade;retenção executável/recibosmínimos/holds e017/018/G1 ficam separados.


- BASE-169 (implementaçãoUS13): AgentRetentionReader/projeções puras do dono agents e
  6EXISTS scopedtenant observam entradas/resultados/pendências por marcos próprios de30dias.
  Estado running/prepared/generating/uncertain antigo permanece explícito,finished_atNULL
  não vira resultado;uncertain terminado segue pendente. Owner/TenantACTIVE/pilot/JWTatual,
  Tenant→actorUserlock-refresh e reautorização antes/depois de leitura. GETnativo/no-store/
  sessionfunction,sem conteúdos/IDs de execução/seletores/efeitos/audit/DDL/provider.62provas
  próprias,3waitsPG/4mudanças pósport e snapshotsalltables;gate2596 sem skips/906,15s/25avisos
  preexistentes,Ruff/formato865/mypy849/131deps/Alembicdev0034checkPASS. Consulta não executa
  retenção nem certifica eliminação;recibos mínimos/holds/backup/fornecedor e017/018/G1 pendentes.


- BASE-170 (specUS14): retenção operacional de simulações terminais por30dias de cada
  fato,com entrada/resultado separados,recibo mínimo semconteúdo/hash e proteção contra
  replay/restauração tardia. Impedimento individual administrativo com motivo controlado,
  responsável identificado/revisãofutura,liberação explícita;revisão atrasada não autoriza
  remoção. Processamento automático limitado/recuperável,atomicidade/isolamento/sem modelo,
  consulta cessa resultado vencido mesmo impedido. Preserva uso/exclusões de exportação/
  estado original/negócios;sem apagar operação emvoo,outrasexecuções,backup/fornecedor ou
  inventar retençãofiscal.017/018/G1 continuam pendentes.

- BASE-171 (implementaçãoUS14): migration0035 permiteSQLNULL/markers irreversíveis no
  reciboAgentRun eholds individuais ativos atéliberação. Retenção por30dias de cadafato,
  terminal/recheckTenant→Run,root+sources+audit atômicos;processoSQL próprio bounded1..100,
  txporrun/contagemapósCOMMIT/recuperação,CLI confiável/erros sempayload. APIget-list sob
  READCOMMITTED+Tenantlock observa remoção confirmada;resultado vencido não divulga
  fontes/texto/model/uso capturado,oldkeyexpirada409 e latefinish não restaura nemconta.
  Exportmanifestexclui holds;US13 continua observacional/negócios/UsageEvent preservados.
  Gate2732sem skips/944,41s/26avisos,Ruff877/mypy824/131deps/0035check/API-CLIfriaPASS,
  PG17/Chroma reais,waitsPG eCOMMITdeferred nas3operações. Sem fornecedor/deploy/limpeza
  de backup,fiscal/financeiro/documentos específicos ou fechamento integral017/018/G1.


- BASE-172 (specUS15): retenção operacional de textos/snapshots internos de atendimento
  automático por30dias de cadafato,com recibo mínimo/efeitos/deduplicação preservados.
  Turnosabertos/emgeração/incertos e efeitos técnicos nãoresolvidos não são conciliados
  por idade;comprovação ausente bloqueia limpeza. Impedimento individual administrativo,
  divulgação expirada cessa mesmoheld,nenhuma reconstrução por mensagem/reserva original.
  Provas/contratos por dono antescódigo,sem alterar originais de negócio ou alegar
  backup/fornecedor/fiscal/017completo/018G1. Mesma política aprovada,não nova duração.


- BASE-174 (implementaçãoUS15): AgentTurn guarda scope canônico de metadados e capturas
  opcionais com marcadores monotônicos em0036. RetainTurns comprova efeitos por casos
  públicos dos donos e usa advisorytry antesTenant/conversa/Turn;prepared/generating/
  uncertain,holds ativos e efeitos pendentes preservam armazenamento. Entrada/resultado
  vencem separadamente em30dias;root/fontes/audit atômicos. Ciclo1..100/READCOMMITTED/
  rotação interna/txporitem/countapósCOMMIT,CLI confiável e falha sanitizada. API cessa
  resultado vencido mesmoheld antesI/Oprivado e preserva recorded_status. Evento/
  PreparedTurn/finish/fontes/despacho/reserva antigos não restauram nem repetem uso/
  modelo/efeitos. Callback legítimo atualiza só o dono;novo inbound cria outro turno.
  Manifesto excluiholdtable eUS13 conserva observação deidade/estado. Gate2889sem skips/
  1916,68s/26avisos,Ruff898/mypy844/131deps/head0036check/API-CLIfriaPASS,PG17/Chroma reais
  e transportes simulados. Preserva originais/uso;semdeploy,backup/fornecedor/fiscal ou
  fechamento integral017/018G1. Cadência24/11 agrupa implementação e validação por módulo.


- BASE-175 (specUS16): proprietário atual consulta seis sinais de preparação do conhecimento
  inteiro arquivado/excluído logicamente:existência,prazo30dias,tempo desconhecido,limpeza
  vetorial pendente/falha e origem registrada. Prova durável inequívoca da retirada,sem
  usarupdated_at;inexistência/divergência não inventa prazo. Sem texto/IDs privados/efeitos
  ou acesso global/suporte. Versões substituídas de documento ainda ativo e remoção física
  continuam fora do recorte;políticaBASE147 não muda e017/018G1 não são concluídos.


- BASE-176 (implementaçãoUS16): relatório owner de seisbools por port puro deknowledge e
  consultaSQLúnica/EXISTS semconteúdo. ProvaR58 usa um job inteiro da revisão atual e
  created_at coerente;unknown não inventa prazo. Job/ACK/VectorRecordlocal determinam
  sinais de pendência/falha;origemregistrada não afirma bytes presentes. RC antesJWT e
  owner/Userlocks/auth_version antes-depois preservam leitura atual após espera. DTOGET
  nativo/private-no-store,sem escrita/audit/efeito/provider/DDL/dependência/agregado.
  109provas distintas aprovadas(28novas+81regressões),2esperasPG,Ruff906/mypy852/131deps/
  dev0036check/APIfriaPASS;gate2889 anterior não repetido. Relatório não executa limpeza
  nem certificaeliminação/conclusão017/018G1 ou retençãofiscal.


- BASE-177 (specUS17): primeiro executor de retenção operacional de conhecimento limitado
  a documentos inteiros manuais retirados,30dias da prova durável. Remover dados exclusivos
  elegíveis mantendo recibos/chaves semconteúdo. Capturas/fontes deIA,holds e efeitos não
  comprovados bloqueiam porcontratos dos donos. Referências compartilhadas/reindexação
  não suportadas e originais físicos não são apagados. Preservar deduplicação/antirrestauro,
  auditoria/uso/outbox e observaçãoUS16;sem certificar fornecedor/backup/fiscal/017/018G1.

- BASE-178 (implementaçãoUS17): executor local de conhecimento inteiro manual retirado
  por 30 dias inclusivos da prova R58, até 100 versões sem file. Migration0037 cria recibos,
  chaves e holds sem conteúdo/hash, com remoção/auditoria atômicas e guards irreversíveis
  contra restauração/reuso de IDs e clientkeys. Capturas/fontes de agents, holds, referências
  compartilhadas (incluindo last_vector_record_id), retries e incerteza bloqueiam. R62 aceita
  ausência de VectorRecord ou manifesto SQL completo/canônico/indexado coberto pela limpeza
  atual: SOURCE READY/gen1 e etapas `1+ceil(chunks/32)`, eventos PROCESSED/tentativa1,
  comparações SQL booleanas por chunk, cursor final exato e soma de batches por grupo
  versão/índice, com ACK final após/concomitante ao término. Não presume ausência externa.
  RC/Tenant→Document→Receipt e Tenant.status=status cercam leitores; consultas usam RC
  antesJWT e lock antesconteúdo; exportação conserva RR e snapshot antigo aguardando
  remoção falha40001. CLI confiável bounded/rotação/stop/restart, holds/release/receipt
  metadata-only, contagens pósCOMMIT e erros fixos/saída nãozero. US16 inclui recibos;
  exportação exclui3tabelas administrativas. Aceites integrados registrados em
  [verification.md](../SDD/specs/017-data-lifecycle/verification.md); convergência limpa.
  Preserva uso/outbox/auditoria/compartilhados/índices/perfis e arquivos/ZIPs/prazos próprios.
  Sem nova política jurídica, escolha D04, certificação fornecedor/backup/WAL/fiscal,
  deploy ou conclusão integral017/018G1.


- BASE-179 (specUS18): proprietário atual observa nove sinais de preparação de conversas,
  sem conteúdo ou efeitos. Prazo180dias jáaprovado usa atividade durável observada;
  associação de reserva depende de prova do dono,e conclusão ausente permanece desconhecida.
  Checkout previsto,cancelamento,cache ouupdated_at genérico não inventam conclusão/idade.
  Report não autoriza descarte individual nem apaga contatos/notas/anexos/arquivos,ou
  conclui017/018G1. Autoridade atual após espera e falha semparcial preservam contratos.

- BASE-180 (implementaçãoUS18): GET owner conversation-retention-readiness retorna
  tenant/instante/prazo180 e nove sinais agregados independentes, sem conteúdo/IDs privados.
  Ports dos donos usam três SQL de metadados além da autorização: atividade/origem de
  conversations, estados de mensagens pelo ClosureReader existente e contexto de reserva
  por reservations. Message.created_at inclui notas internas e recebimento na inbox
  anterior à criação; ConversationEvent.occurred_at/control_version/modo/status sustentam
  prova corrente. Cache/updated_at/closed_at não contam idade; fato futuro/ausente/incoerente
  gera unknown e não activity_due daquela conversa. Request/Booking/AgentRequestLink
  scoped observam vínculos diretos/indiretos sem JSON/nomes/preços/períodos. Qualquer contexto
  permanece completion_unknown porque não há marcador operacional completed; cancelled ou
  checkout passado não o substituem. ACTIVE/verified/TenantACTIVEpilot, auth_version int
  exato atual, Tenant/User locks antes-depois e RC antesJWT; JSON nativo private,no-store,
  negação contextual404/autenticação inválida401 e falha sem parcial. US18 concluída/convergida; gate86 sem skips,
  [evidências](../SDD/specs/017-data-lifecycle/verification.md). Sem escrita/audit/fila,
  arquivo/provider/DDL ou descarte. Activity_due não é elegibilidade individual. Preserva
  US1–17/0037, originais/contatos/notas/anexos/ZIPs e prazos próprios, políticaBASE147,
  pendências fiscais, D04 sem escolha e bloqueios017/018G1.

- BASE-181 (specUS19): executar retenção limitada de auditoria canônica de suporte
  tenant-scoped após12meses de calendário desde o fato,com concessão terminada,
  impedimentos individuais,recibos mínimos e recuperação/antirrestauro. Não descarta
  support_grants nem auditoria operacional de reservas/outbox/global. PrazoBASE147
  preservado;spec antes do plano/código,sem eliminação de backup/fornecedor ou017/G1.


- BASE-182 (implementaçãoUS19): migration0038/executor local limitam remoção a oito ações
  canônicas support_grant tenant-scoped, após12meses de calendárioUTC inclusivos/clamped,
  grant terminado e semhold ativo. SQL confere JSON/atores/scope/tempo sem carregar conteúdo;
  fonte desconhecida/incoerente permanece. LedgerglobalUUID/retired com backfill/UPSERT
  id=id RETURNINGretired conserva produtoresRC/RR e impede reuso entre categoria/empresa.
  Receipt de cinco campos semconteúdo,holds controlados irreversíveis e guardasdeferred
  ligam DELETE/marker/retired noCOMMIT;downgrade recusa evidências antesDDL. Sem nova cópia
  audit da remoção;próprio receipt é evidência,hold/release têm categoria administrativa.
  RC/Tenant→Key→Audit→Receipt/Hold→User,txporitem/lotes1..100/cursorrotativo/countpósCOMMIT/
  stop/restart/errofixo. CLI run/hold/release-hold/holds/receipt,semHTTP/dependência nova;
  status due/held/unknown sobrepõe e não certifica elegibilidade. ResponsávelACTIVE/verificado
  na criação,replay/release preservados;revisão nãoexpira hold. Preserva grants/negócio/
  operadores/auditglobal-reservas/outbox/originais/ZIPs. Operador inicia/supervisiona;sem
  deploy/fornecedor/backup/fiscal oufechamento017/018G1. Gate/convergência e aceite são
  registrados em [verification.md](../SDD/specs/017-data-lifecycle/verification.md):
  US19 concluída/convergida,gate123sem skips;demais categorias017 permanecem pendentes.

- BASE-183 (specUS20): estender retenção12meses deauditoria aos dois fatosadministrativos
  decriação/liberação dehold de suporte,parentexplicitamenteliberado eholdprópriorespeitado.
  Prazo desde própriooccurred_at,semreinício porrelease;canonicalidade separada parapreservar
  recibopré-release. Semapagarhold/receiptoufonteoriginal/chain;specantesplano/código.

- BASE-184 (implementaçãoUS20): migration0039_support_hold_audit_ret (arquivo0039_support_hold_audit_retention.py)
  estende executorUS19 aos pares support_audit_retention/support_audit_hold_created e
  support_audit_retention/support_audit_hold_released,mantendo oito pares support_grant. ProvaR67 usa parentID/Tenant/atoresNULL/JSONoperator
  único/created_by-ou-released_by/ordemtemporal/selfrefnegada. Created écanônico mesmo
  antesrelease;prontidão exige parentexplicitamenteliberado. Prazo12mesesUTCclamped/
  inclusivos desde próprioAudit,semreinício porrelease tardio. Holdpróprio/revisãovencida
  bloqueiam;recibopré-release permanece válido,parenthold/receipt efonteausente preservados,
  semrecursão. Funções originais copiadas parahelpers porpg_get_functiondef controlado;
  CREATEORREPLACE mantém OIDs públicos. ScopeSQL delimita10pares;R67a cerca ramoGrant
  porentity_type para nãoemprestar término quandoGrantID=HoldID. Snapshot.grant_ended
  compatível significa fonteoperacionalencerrada. Upgrade semDML;downgradeNOWAIT recusa
  qualquerreceipt/hold/keyretired antesDDL,semhistória restaura corpos/OIDs originais.
  Semnova tabela/port/CLI/rota/configuração;ledger/recibo5campos/holds/RC/locks/ciclo/
  deferredguards/countpósCOMMIT/statusoverlap reutilizados. Nãoapagaparent/recibos nem
  geracópiaaudit daremoção. US20 concluída/convergida,gate82 sem skips emverification.md;
  sem produção/fiscal/backup/fornecedor oufechamento017/018G1. [Contrato](../SDD/specs/017-data-lifecycle/contracts/support-hold-audit-retention.md).

- BASE-185 (specUS21): aplicar12meses de auditoria aos fatos de limpeza de ZIP cuja
  confirmação operacional seja PURGED. Início em PURGING pode receber proteção, mas só
  confirmação durável libera prontidão; ausência física/outbox ACK não substituem prova.
  Preservar Artifact/Job/tokens/outbox/impedimentos e os dez pares anteriores. Prazo do
  próprio fato, sem reinício por confirmação tardia. Spec antes de plano/código.

- BASE-186 (implementaçãoUS21): revision0040_export_cleanup_audit_ret,arquivo0040_export_cleanup_audit_retention.py,
  estende scopeSQL a12pares exatos:10US19/20+tenant_export_artifact/export_purge_started e
  export_purged. R68 prova ArtifactID/Tenant/Job,atoresNULL/JSONapenasjob_idstring e
  tempo coerente com mínimo COALESCE(expires_at,created_at+7diasUTC);purged_at presente≥mínimo.
  Canonicalstarted aceitaPURGING paraReceipt/holdpré-confirmação;prontidão sóPURGED/
  purged_at≤assessment. Holdpróprio/reviewvencida bloqueiam. Audit12mesesUTCcalendário/
  clamped/inclusivos desde própriofato,semreinício porconfirmação;ZIP7diaspreservado.
  NãoexigeJobEXPIRED/currentArtifact/outboxACK. Preserva Artifact/Job/token/todosoutbox/
  .sealed/recibos/holds,semI/O no retentor ourepetição delimpeza/publicação. Corpos0039
  copiadoscontroladamente para3helpers;CREATEORREPLACE preserva3OIDspúblicos,ramolegadode
  prontidão cercadoporentity_type contraUUIDborrowGrant/Hold/Artifact. Snapshot.grant_ended
  compatível significa fonte operacional encerrada. Upgrade semDML;downgradeNOWAIT recusa
  qualquerhistória antesDDL,semhistória restaura corpos/OIDs0039. Semnova tabela/port/CLIargs/
  rota/configuração;somentedescriçãoCLIampliada. US21 concluída/convergida,gate121sem skips
  emverification.md;semprodução/fiscal/backup/fornecedor/fechamento017/018G1.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/export-cleanup-audit-retention.md).

- BASE-187 (specUS22): cercar leitura original e construção pela mesma proteção da cópia,
  verificando selagem antes de ler; cancelamento/timeout não libera proteção enquanto
  I/O real continua. Espera não monopoliza trabalhadores, recursos são recuperados em falha.
  Preserva ZIP7dias/contratos/arquivos, sem lease, descarte ou política nova. Spec antes de código.


- BASE-188 (implementaçãoUS22): guard comum build/read/seal por storage_key, com
  flock LOCK_EX|LOCK_NB e retry assíncrono. ExitStack externo registra ownership de
  directoryFD/lockFD antes do offload retornar. build verifica .sealed/archive.zip antes
  de original.read. run_io usa rawExecutorFuture e contextvars;complete_io protege e
  drena I/O efetivo sob cancelamento repetido/erro/CancelledError. get_bounded e childTask
  original obedecem esse contrato,inclusive shutdown direto de asyncio.run. Workers de
  ZIP/read/seal recebem FD protegido,sem lock aninhado. Timeout cooperativo não comprova
  thread encerrada;cleanup sem finish confirmado permanece PURGING/recuperável. Mantém
  ZIP7dias,formatos/limites/symlinks,sem migration/rota/configuração nova. Não apaga File
  nem cria lease;prova limitada à mesma chave. Aceites/gate em verification.md;próximo
  recorte é admissão durável revalidada entre captura RR e I/O. 017/018G1 ainda parciais.


- BASE-189 (specUS23): registrar uso durável de originais por tentativa/cópia antes de
  leitura,revalidando autoridade e descritores após captura/esperas. Proteção conservadora
  permanece até limpeza confirmada daquela cópia,sem TTL/estado do pedido como liberação.
  Não autoriza descarte de File,cobertura retroativa de versões antigas ou de outros leitores.
  Spec antes de plano/código;política BASE147 e prazos existentes preservados.

- BASE-190 (implementaçãoUS23): revision0041_export_file_leases acrescenta tabela ativa
  de seis fatos tenant/job/artifact/attempt/file/created_at, PK(artifact,file), FKsRESTRICT
  de scopeArtifact e tenantFile, attempt≥1 e índice tenantFile. Port puro ExportOriginalUses
  e adapter knowledge compartilham sessão explícita. Após capturaRR/COMMIT, novaTxRC
  admite sob locks Tenant→Job→Artifact→FilesUUID/populate_existing, com autoridade/claim/
  deadline atuais antes/depois das esperas/inserts, mesmo vazio. Valida todosdescritores
  antesINSERT; lotes≤500 e ONCONFLICTDONOTHING preservam união e created_at anteriores.
  COMMIT da admissão precede buildI/O, sem SQL aberto; falha não inicia leitura.
  Lease não expira por Jobterminal/sucesso/fail/cancel/timeout/ACK/restart. Cleanupfinish
  salvaPURGED, libera somente própriasleases e audita na mesmaTx; rollback/claimlost
  mantêmproteção, watchdog recupera cópia histórica. FenceUS22 permanece inalterado.
  GuardsSQL negam leaseUPDATE/no-op/DELETEpréPURGED, FileUPDATEdescritores protegido e
  DELETE porFK, TRUNCATECASCADE e remoção da âncoraPURGED; fatos0028 preservados.
  DowngradeRC usa ACCESS EXCLUSIVE NOWAIT e recusa leases/âncoras antesDDL. Resetprivilegiado
  sóDB_test emfixtures; sem bypassproduto ou promessa contra DROP/DISABLE TRIGGER.
  Implementação publicada; gateproporcional aprovado/convergência concluída emverification.md.
  Semnovo prazo/política/API/CLI/purgeFile, cobertura retroativa de versões antigas/outros
  leitores, certificação fiscal/backup/provedor ou fechamento017/018G1. Ausênciadeleases
  nãoautoriza descarte. [Contrato](../SDD/specs/017-data-lifecycle/contracts/export-original-uses.md).


- BASE-191 (specUS24): reconhecer cancelamento de leitura comum somente após fim físico,
  sem entregar conteúdo à chamada cancelada. Reusa fundamentoUS22,sem nova admissão,
  exclusão,política ou descarte de originais. Spec antes de plano/código.


- BASE-192 (implementaçãoUS24): FileStorage.get mantém assinatura e explicita término
  físico antes de retorno/erro/cancelamento;LocalFileStorage.get usa run_io sobre o mesmo
  _get,sem assinatura/limites/erros normais novos. Cancelamento/timeout aguardam thread,
  sem bytes ou sucesso à chamada cancelada. Provas focais comuns/bounded/timeout e
  Files.get_content PG/filesystem real,gate30/zero skips. Sem mudar put/delete/scan,
  schema/rotas/handlers,prazo oupolítica;semFilefence/leaseHTTP/Filepurge/retroatividade.


- BASE-193 (specUS25): coordenar I/O pororigem local e revogação explícita que fecha novas
  admissões e drena anteriores,sem apagar payload ou montar rota/worker. Exclusão comum
  continua recuperável emretry;temporários novos entram na coordenação. SemleaseHTTP,
  política/schema/prazo novo ou autorizaçãoFilepurge. Spec antesplano/código.

- BASE-194 (implementaçãoUS25): LocalFileStorage coordena por storage_key get/get_boundedSH
  e put/delete/revokeEX, LOCK_NB/esperaasync, ExitStack/FDownership e run_io até fim real.
  Workers usam rootFD protegido sem nestedlocks; scanners também drenam. Controle estável
  privado .guards/{UUID}/{.lock,.sealed}, dir0700/file0600, dirFD/O_NOFOLLOW/owner/regular/
  nlink=1; raiz caminha por dirFD e lock/guarddir não são removidos. FileAccessRevoker é
  port separado, não montado em composição/rotas/CLI/worker. Revoke persiste intenção/fsync
  antesEX, checagem antes/depoislock fecha novosget/put; sóEX+fimreal confirma drenagem.
  Cancel preserva marker sem sucesso; retry sempre drena. Put admitido pode terminar antes
  da confirmação. Revoke não remove payload; delete comum EX não revoga e reput de chave
  não revogada continua válido. Staging novo inclui key, coletorEX antesFD/open/fstat/
  unlink e recheckstat/cutoff/inode/tipo; legado sem key mantém comportamento anterior sem
  quiescência presumida. Implementação publicada; gateproporcional aprovado/convergência concluída.
  Sem DDL/política/prazo/leaseHTTP/Filepurge. Não resolve registroSQL tardio/antirrestauro,
  corrida reconcileris_tracked→delete, bytesjáemRAM/parser/resposta/subprocessos ou versões
  antigas. Sem certificação backup/provedor/fiscal/017/018G1.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/file-access-fence.md).


- BASE-195 (specUS26): impedir que coleta de órfão apague bytes de registro concorrente,
  inclusive retry do mesmo objeto e perda de conexão do coletor. Observação física antes
  da consulta de cadastro e evidência ainda válida junto à exclusão;grace/contratos atuais.
  SemFilepurge/prazo/política novos. Spec antes de plano/código.

- BASE-196 (implementaçãoUS26): FileMutationCoordinator obrigatório nos três cadastros
  de File e no coletor usa PG advisory xactlock namespaced por storage_key global,
  READ COMMITTED e mesma sessão até COMMIT/rollback do chamador, sem TTL/unlock manual.
  Uploads humanos revalidam TenantContext/permissões e Clock após esperar; received relê
  File antes de retry/registro. ReconcileFiles ordena UUIDs e captura observação física
  ANTES de is_tracked. LocalFileStorage avança .mutation UUID canônico em todo put sobEX,
  inclusive FileExistsError sobre o mesmo inode/mtime/bytes. Controle privado usa escrita
  atômica temp/fsync/replace/fsyncdir e owner/regular/nlink=1/O_NOFOLLOW; estado inválido,
  nonce repetido ou EEXIST de controle falham sem mascarar FileExistsError de payload.
  OrphanFileCandidate é observação técnica descartável; inspectSH não lê payload e
  discardEX só unlink/fsync/True se mutation/dev/inode/mtime e cutoff continuam válidos.
  Ausente/fresco/divergente éFalse; contagem somenteTrue. PGcoord sozinho não cobriria
  conexão do coletor perdida após falsequery; versão física impede que unlink antigo
  apague cadastro posterior, inclusive retryUUID5 do mesmo inode. EX aguarda put real
  de writer cuja conexão SQL morreu e revalida grace. SemSQLsobflock; preserva sessão/
  compensação/staging/CLI/upload201/grace86400s/limites. Código c76b8ce publicado;
  gate123distintos/zero skips aprovado, incluindo55críticos/11,48s (25novos:13FS/12PG).
  Ruff/formato975/mypy916/deps131, dev0041check semdiff e APIfria health/ready/OpenAPI200
  aprovados. Convergência478a0b0 e fechamento US26 concluídos. SemDDL/novoestadoFile/
  política/prazo/leaseTTL/Filepurge. SQL arbitrário/restore/versões antigas, conteúdo já
  copiado em RAM/parser/resposta, fiscal/backups/provedor e017/018G1 não certificados.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/file-mutation-coordination.md).


- BASE-197 (specUS27): novos vínculos de logo,mídia,versão de documento e anexo devem
  admitir somente File atual disponível/compatível da mesma empresa,coordenando com
  seu estado atéfimTx e considerando estado apósespera. Vínculo inalterado e remoção
  opcional preservam histórico;semretificação retroativa. Esta admissão não autoriza
  mudança/descarte deFilejáreferenciado nem monta purger;semnovo prazo/política.

- BASE-198 (implementaçãoUS27): migration0042_file_reference_admission acrescenta função
  VOLATILEprotect_file_reference_admission e quatro triggerszz em brandinglogo/mídiacomercial/
  documentversion/messageattachment. Novo/mudado tenant/File, ou origin de anexo comFile,
  exige RC e FileFORUPDATE atual READY/deleted_atNULL/mesmoTenant/finalidade:brand_logo,
  commercial_media,knowledge; anexo commercial aceita commercial_media, received/upload
  exige message_attachment. Lock dura atéCOMMIT/rollback caller; estado apóswait é atual.
  NULL/ponteiro+tenant inalterados (mais originanexo igual) retornam antesRC, semrevalidar
  histórico. Triggerszz executam após Tenantguard0037; imutabilidade0017 e CHECKs/FKs
  permanecem. Erros23514fixos semPII; semnovoHTTP/DTO/port. Upgrade/downgradeRC usam mesmas
  cinco tabelas ACCESS EXCLUSIVENOWAIT emordem; semDML/backfill oualterar guards/OIDs0041/
  0037. Downgrade remove sófunção/quatrotriggers novos. Código a6bcd80 publicado;
  críticos42distintosPASS/zero skips (25novos+17regressões), Ruff/formato977/mypy917PASS;
  gate85 aprovado/zero skips;convergência57b426f/fechamento US27 concluídos. Não impede FileUPDATE apósreferência:
  futuro purger deve rechecar referências sobFilelock. SemFilepurge/revoke/política/prazo/
  API novos ou certificação retroativa/payload/provedor. SQLprivilegiado/restore/oldversions/
  copiedRAM/fiscal/backup/017/018G1 continuam fora.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/file-reference-admission.md).


- BASE-199 (specUS28): a mudança posterior de disponibilidade/descritor protegido de
  File deve respeitar vínculos existentes de logo,mídia,versão e anexo,considerando
  referências confirmadas após espera. Origem arquivada/terminal ainda referenciada
  continua protegida. Não corrigir dados legados nem executar revogação ou Filepurge;
  elegibilidade e remoção das referências exigem seus próprios contratos.

- BASE-200 (implementaçãoUS28): migration0043_file_business_references acrescenta função
  VOLATILEprotect_file_business_reference e triggerzz BEFOREUPDATEfiles apósguard0041.
  Tupla dos nove campos0041+purpose; no-op retorna antesRC, mudança exigeRC e4EXISTS por
  OLDtenant/File em brandinglogo/commercialmedia/documentversion/messageattachment,
  qualquerestado. Vínculo nega23514file_business_reference_protected; isolamento inválido
  nega23514file_business_reference_requires_read_committed. File jálocked, semTenant ou
  rowlocks nasorigens; VOLATILE observa estado apóswait. Complementa admissão0042;
  DELETE mantémFKs e remoção de vínculo exige fluxo próprio. Doisíndices(tenant,file)
  emcommercial_media/document_versions, semDML/correçãohistórica. Upgrade/downgradeRC
  usam cinco tabelas ACCESS EXCLUSIVENOWAIT naordem0042; downgrade remove sótrigger/função/
  índicesnovos, semalterarOIDs/guards0041–0042. Purpose protegido por vínculo de negócio,
  semampliar purpose-only de lease exclusivaexportação. Código5817518 publicado;
  críticos93distintosPASS/zero skips (46focais+47regressões), Ruff/formato979/mypy918PASS;
  gate113 aprovado/zero skips;convergência25e066a/fechamento US28 concluídos. SemFilepurge/revoker/política/prazo/API novos
  ouprodução; conteúdo copiado/SQLprivilegiado/restore/oldversions/fiscal/backups/provedor/
  017/018G1 não certificados.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/file-business-references.md).


- BASE-201 (specUS29): download privado revalida contexto existente e File após leitura
  física,negando contexto revogado ou descritor divergente antes de devolver bytes.
  HTTP estabelece visão atual antes da autenticação;logos e papéis ainda autorizados
  conservam resultado. Não adiciona nova comparação de auth_version/expJWT pós-I/O,
  revogação contínua de transmissão,Filepurge ou controle de bytes já copiados.

- BASE-202 (implementaçãoUS29): Files.get_content preserva _read/get/hash, depois segunda
  _read após fim físico e comparação de oito fatos tenant/id/storage_key/size/checksum/
  name/mime/purpose. Retorna Fileatual+bytes só estável; semrefetch/retry/fallback ouigualdade
  deMembership. Papéis ainda permitidos/logos válidos preservados. Erros atuais:contexto/
  Fileausente-DELETED404,roleinsuficiente403,divergência/indisponibilidade503; falhaSQL
  genérica semconteúdo. SóGETcontent usa dependencyexistente knowledge_retention_read_committed
  antesJWT,mesmaget_session/function,RCmesmofactoryRR. Upload/metadados/outrosleitores,
  port/DTO/DDL/headers normais intactos; semSQLsobFSguard. Código8f69bc1 publicado;
  novos20HTTPPGFSreaisPASS/16,49s/zero skips,Ruff/formato980/mypy919PASS;gatefinal/
  convergênciaeaff854/fechamento US29 concluídos. SemFilepurge/revoker/policy/prazo novo. Filesrecebe
  ActorUUID, não reautentica JWT exp/auth_version pós-I/O nem garante último byte HTTP/
  revogação de cópiascliente/RAM. Semcertificação017/018G1/backup/provedor/fiscal.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/private-file-revalidation.md).


- BASE-203 (specUS30): ampliar a retenção de auditoria aos doze pares de catálogo
  resource_type/resource/service/commercial_media × created/updated/archived,conforme
  formatos reais dos escritores. Doze meses desde o fato canônico,sem aguardar fim do
  cadastro;nenhum consumidor operacional depende desses eventos. Preservar histórico
  mutável,incoerências e demais categorias,recibos/holds/ledger/rollback existentes;
  sem novo prazo,retentor,Filepurge ou conservação fiscal presumida.

- BASE-204 (implementação US30): migration0044_catalog_audit_retention amplia o executor
  de12 para24 pares com resource_type/resource/service/commercial_media × created/updated/
  archived. Mesma CLI e12 meses calendário UTC desde o fato canônico, inclusive com
  cadastro ativo. Provas SQL exigem objeto/tenant/autoria/cronologia/versão plausíveis e
  formatos exatos; resource/updated admite os dois envelopes reais. Tipos e limites
  antecedem casts; desconhecidos são preservados. Autor não precisa continuar ativo;
  status/file/dimensões históricos não são comparados aos atuais mutáveis. Prontidão
  tem categoria explícita e não aceita prova emprestada de UUID de outra origem.
  Reutiliza recibos de cinco fatos, holds/ledger/RC/deferred/rollback e contagem pós-COMMIT.
  Três predicados públicos conservam OIDs e delegam o escopo anterior aos helpers0043.
  DDL RC/ACCESS EXCLUSIVE NOWAIT, sem DML; downgrade recusa qualquer recibo/hold/chave
  retirada antes de DDL, ou restaura os corpos anteriores e remove apenas funções novas.
  Código8f5da05/gate8a46155 publicados;146 provas distintas sem skips (19novas+91regressões
  SQL/migrações/metadados+36executor/CLI/catálogo/arquitetura), Ruff/formato982/mypy920,
  131 dependências, dev0044 head/check e API fria200 aprovados. Convergência93b6987 e fechamento US30 concluídos. Sentinelas de negócio intactas; sem Filepurge, novo prazo fiscal, produção
  ou conclusão017/018G1/backup/provedor.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/catalog-audit-retention.md).


- BASE-205 (specUS31): incluir a auditoria dos seis pares de regras de preço/políticas
  no executor existente de12 meses desde o fato. Consumidores de negócio usam cadastros
  e snapshots próprios, não esses eventos como recibo de operação. Preservar valores
  históricos, formatos desconhecidos, holds, evidências e dados de negócio. Não define
  retenção fiscal nem permite eliminar preços, textos de políticas ou reservas.

- BASE-206 (implementação US31): migration0045_pricing_audit_retention acrescenta seis
  pares catalog_rate_rule/catalog_policy × created/updated/archived,30 no total. Mesmo
  executor/CLI,12 meses desde o fato canônico, recibos/holds/ledger/RC/deferred e contagem
  após COMMIT. Origem/autoria/empresa/cronologia/versão e formatos exatos são conferidos.
  Rate aceita alvo histórico existente na empresa/propriedade sem exigir igualdade com
  alvo atual; unidade/moeda conhecidas. Policy exige code ASCII1–80 não branco, versão
  canônica e status conhecido. Campos históricos não são comparados aos atuais mutáveis.
  Canonicalidade captura apenas22P02/22P05/22003 como unknown;55000 e demais falhas reais
  continuam erros. Cinco OIDs públicos preservados, três backups de corpos e duas funções
  novas; DDL RC/dez tabelas ACCESS EXCLUSIVE NOWAIT, sem DML/backfill. Downgrade recusa
  qualquer recibo/hold/chave retirada antes de DDL, ou restaura corpos e remove apenas
  os cinco helpers/funções próprios. Código1d51a67/gateda0d04b publicados;171 provas
  distintas sem skips (25novas+110regressões críticas+36complementares), Ruff/formato984,
  mypy921/131 dependências, dev0045 head/check e API fria200 aprovados. Convergência1e2db86 e fechamento US31 concluídos. Preços/textos/reservas/Files preservados, sem Filepurge, prazo
  fiscal novo, produção ou certificação017/018G1/backup/provedor.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/pricing-audit-retention.md).


- BASE-207 (specUS32): descarte efetivo de textos recebidos/notas e cópia inbox após180
  dias de atividade comprovada em conversa fechada, sem qualquer reserva/anexo/saída/
  handoff/captura de IA ou trabalho incompatível. Preservar identidade reutilizável e
  sequência da conversa, recibos mínimos contra replay sem conteúdo/hash original,
  holds e revalidação concorrente. Contatos/arquivos/ZIPs/categorias restantes mantêm
  ciclos próprios; não depende de inventar conclusão de reserva ou prazo fiscal.

- BASE-208 (implementação US32): coreaeab9d7 e0046_conversation_content_ret retiram textos
  inbound e notas internas, junto do payload/hash original da inbox, após180dias da
  última atividade comprovada por Message/Event em Root fechado. Contexto de reserva/
  request inclui contato scoped sem conversation_id; anexos/media/outbound/handoff/
  notificação/captura de IA/inbox incerta/outbox incompatível/exportação ativa bloqueiam.
  ArtifactRESERVED protege mesmo com Job terminal; READYZIP conserva7dias. Ports dos
  donos e provas SQL atuais, controltry→Tenant→Root→fontes/Keys/Inbox NOWAIT+SAVEPOINT,
  RC, epoch escrow/deferred e finalização atômica impedem confirmação parcial. Chaves
  UUID/sequence/client/inbox e Inbox processed/payload{}/hashNULL impedem replay/restore,
  sem conservar body/sender/recipient/hash original. Root reutilizável e sequência
  monotônica permitem conteúdo novo; intake autenticado/autorizado reconhece recibo,
  ReceiveMessage verifica antesparse/apóslocks e nota retirada gera Conflict. Holds
  preservados, revisão não libera. CLI operacional por conversa e recuperação, sem HTTP
  novo/autorun/deploy. Gatea45d0f8 publicado:195 provas distintas sem skips (124PG/HTTP+
  71unitárias/arquitetura),41 integrações novas, Ruff/formato1004/mypy940/131 dependências,
  dev0046 head/check e API fria200 aprovados. Convergência b9d1699 e fechamento US32 concluídos. Contatos/Files/
  reservas preservados nesse recorte. A retirada de anexos elegíveis e a limpeza de
  originais passaram à especificação da BASE-209.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-content-retention.md).


- BASE-209 (especificação US33): próximo vertical017 aplica180diasBASE147 a anexos
  recebidos/prontos/exclusivos de conversas elegíveis, incluindo retirada de cópias e
  limpeza recuperável de originais/metadados. Preserva compartilhamento, reservas,
  capturas, efeitos pendentes, holds anteriores e demais origens. Holds posteriores não
  restauram fontes nem cancelam intenção já confirmada. Downloads/exportações devem
  revalidar e identidades retiradas não podem ser restauradas. SemTTL genérico deFile,
  novo prazo fiscal, fornecedor, backup ou implementação presumida.708 obrigações noSDD;
  plano/tarefas/análise precederão código. US32 fechada/convergida, IMP017 parcial.

- BASE-210 (implementação US33). O core `5086a22` e a revisão Alembic
  `0047_attachment_original_ret` implementam a retirada de originais exclusivos de
  anexos recebidos e `READY`, de 1 a 10 mídias por mensagem em conversas fechadas
  com 180 dias de última atividade comprovada. A prova exige download processado e
  vínculo canônico de inbox, mensagem, anexo e arquivo. Preserva reservas ou solicitações,
  inclusive pelo contato, referências compartilhadas, leases, exportação ativa, holds,
  downloads pendentes ou incertos, saídas, handoffs, notificações e capturas.

  `file_identity_keys` reserva globalmente ID e chave de armazenamento.
  `attachment_original_retirements` guarda 13 campos técnicos por intenção, vinculada
  ao epoch. Preparação, retirada de mensagens e anexos, limpeza da inbox e `File`
  `DELETED` confirmam na mesma transação. Somente após o commit o retentor revoga a
  chave, drena I/O admitido e remove sob exclusão o payload e temporários atribuíveis.
  Nova transação remove nome, hash e demais metadados de `File` e registra `purged_at`.
  Retry e cancelamento preservam a possibilidade de concluir, e a contagem só avança
  após o commit, mesmo quando dois ciclos repetem o I/O. Hold posterior protege
  conteúdo futuro e a intenção confirmada segue recuperável.

  Download privado fixa `READ COMMITTED` antes do JWT e revalida autorização, mensagem,
  anexo e arquivo após I/O. As duas projeções de exportação filtram o original desde a
  retirada lógica. Arquivos ativos, legados sem origem comprovada, de saída, comerciais,
  logos e conhecimento, além de contatos, reservas e ZIPs `READY` por 7 dias, seguem seus
  ciclos próprios. A prova local deixa fora temporários legados sem atribuição, RAM,
  transmissões, backups e cópias do provedor. A CLI de conversas opera retirada e holds.
  A CLI `python -m pousada.attachment_original_retention` oferece `run --status`,
  `run --once` e `receipts`, com início explícito pelo operador, sem nova rota HTTP,
  agendamento ou deploy.

  Gate `6cb9e6d` publicado. Foram aprovados 235 testes distintos, sem skips, com 49
  novos (26 PostgreSQL/HTTP, 9 filesystem e 14 domínio) e 186 regressões e provas de
  arquitetura. Houve um aviso preexistente de depreciação do `BasicAuth` do SDK Twilio.
  O gateway de mídia foi simulado com `FixedMediaFetcher`. Ruff e formato cobriram
  1.019 arquivos, mypy 954
  e 131 dependências foram verificadas. Head e checagem do Alembic em dev na revisão
  0047 e API fria com HTTP 200 aprovados. As US1–35 estão concluídas e convergidas.
  A convergência da US33 foi concluída em `fcf3b44` e o IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/attachment-original-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#t320--gate-proporcional-us33-aprovado-25112026).


- BASE-211 (especificação US34). Após fechamento/convergência US33, ampliar retenção
  de auditoria12 meses aos três pares administrativos channel × created,
  connection_configured e disconnected. Somente autoria/origem/empresa/formato/cronologia
  comprovados; estado atual ativo ou reconfigurado não substitui a prova histórica.
  Holds, retirada/recibo atômicos e identidade global permanecem. Não elimina canais,
  conexões, diagnósticos ou conteúdo, nem escolhe conservação fiscal/fornecedor/backup.
  724 obrigações no SDD; sem códigoUS34 antes de plano/tarefas/análise. IMP017 parcial.

- BASE-212 (implementação US34). O core `6b9f014` e a revisão Alembic
  `0048_channel_audit_retention` incluem `channel × created`,
  `channel × connection_configured` e `channel × disconnected` no executor existente.
  São três pares novos, 33 no total, com 12 meses de calendário em UTC desde
  `occurred_at`. A origem exige canal e conexão históricos por ambiente e versão e
  autoria vinculada a tenant, membro e usuário. O estado, a configuração e o cargo
  atuais podem divergir. A classificação distingue o fechamento implícito da conexão
  predecessora na configuração de uma desconexão. Casos ambíguos são preservados.

  O JSON original deve ter exatamente duas chaves únicas, `provider` e `environment`,
  com valores string `twilio` e um de `development`, `test` ou `production`,
  respectivamente. Entre erros de conversão, apenas SQLSTATE `22P02`, `22P05` e `22003`
  classificam o evento como `unknown`. Falhas de infraestrutura propagam. Os wrappers
  `support_audit_is_target`, `support_audit_is_canonical` e `support_audit_grant_ended`
  preservam assinaturas e OIDs, com cópias exatas dos corpos anteriores. As cinco
  funções de catálogo e preços permanecem intactas. O DDL exige `READ COMMITTED` e
  `ACCESS EXCLUSIVE NOWAIT` em oito tabelas. O downgrade recusa qualquer recibo, hold
  ou chave retirada antes de executar DDL.

  Canais, conexões, segredos, mensagens e demais dados de negócio são preservados.
  Holds, recibos e proteção de identidade continuam aplicáveis. A operação usa a
  CLI e a política existentes, sem nova rota HTTP, agendamento ou deploy.

  Gate `94242db` publicado e confirmado. Foram aprovados 173 testes distintos, sem
  skips ou avisos, sendo 11 testes novos em PostgreSQL real (11,40 s), 145 regressões
  em PostgreSQL (150,76 s) e 17 provas unitárias e de arquitetura (4,38 s). O gateway
  `SyntheticChannelGateway` foi simulado. Ruff e formato cobriram 1.021 arquivos,
  mypy 955 e 131 dependências foram verificadas. Head e checagem do Alembic em dev na
  revisão 0048, API fria com HTTP 200 em `/health`, `/ready` e `/openapi.json`, e
  `--help` da CLI em inicialização a frio aprovados. As US1–33 estão concluídas e
  convergidas. A convergência da US34 foi concluída em `d00dbc1` e o IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/channel-audit-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#t326--gate-us34-aprovado-25112026).


- BASE-213 (especificação US35). Após fechamento/convergência US34, ampliar retirada
  de conversa180dias a textos humanos com entrega/leitura comprovada e envio terminal,
  sem handoff/notificação/reserva/captura ou demais contextos excluídos. Eliminar corpo
  e impressão de conteúdo, manter vínculo técnico mínimo para dedupe/callback sem texto,
  hash de conteúdo ou telefone; chaves retiradas não podem criar novo efeito. Callbacks
  existentes estritamente técnicos preservam seu desenho próprio, fontes incertas impedem
  retirada. Sem novo prazo/autoridade/fornecedor/backup/fiscal.748 obrigações no SDD,
  sem código antes de plano/tarefas/análise; IMP017 parcial.

- BASE-214 (implementação US35). O core `8b193a9` e a revisão Alembic
  `0049_human_dispatch_retention` retiram, após 180 dias da atividade individual mais
  recente comprovada, texto humano em conversa fechada com entrega ou leitura
  comprovada. A prova vincula mensagem, despacho, membro, tenant, conexão e outbox.
  Exige impressão SHA-256 do corpo UTF-8, envio processado sem claim e o conjunto
  completo dos callbacks associados, com testemunha canônica de `delivered` ou `read`.
  Aceitação pelo SDK é insuficiente. Os callbacks técnicos de sete campos, sem
  endereços, conservam o hash do envelope canônico para deduplicação. `inbox_count`
  continua restrito a eventos de entrada. O prazo inclui conclusão do envio,
  recebimento e processamento dos callbacks. Reserva, inclusive pelo contato, captura,
  hold, exportação ativa, handoff, notificação, automação, mídia de saída e fontes
  incertas preservam o conteúdo.

  `dispatch_identity_keys` guarda cinco campos, com ID global, tenant, conexão, SID
  anulável e epoch de retirada. `human_dispatch_retirements` guarda dez campos, com ID
  do despacho, tenant, raiz, epoch, mensagem, outbox, conexão, SID, estado e timestamp
  original do despacho. Instantes de registro e retirada ficam no epoch. Recibos
  excluem texto, impressão de conteúdo, telefone e nome. A remoção de mensagem e
  despacho confirma com chaves e recibo na mesma transação. UPSERT protege ID e
  conexão/SID contra reuso, inclusive sob `REPEATABLE READ`. Restrições diferidas
  protegem o conjunto. As seis funções públicas mantêm OIDs e backups exatos de 0048.
  A migration exige `READ COMMITTED` e `NOWAIT`. O downgrade recusa evidência da US35
  antes do DDL e preserva os epochs das US32 e US33.

  Texto, upload, mídia comercial, nota e callback fixam `READ COMMITTED` antes de JWT
  ou da primeira consulta. Chaves retiradas retornam HTTP 409 antes de armazenamento ou
  fila. Sob advisory lock, o worker verifica recibo antes de ler o corpo. Callback
  autenticado com vínculo exato de conta, tenant, conexão, IDs, SID e identidade de
  contato atual, ou confirmação congruente do SDK com o SID exato, reconhece a retirada
  sem criar inbox, uso, auditoria, prova ou efeito externo. Divergências são recusadas e
  mensagens ativas seguem seu fluxo. A raiz continua disponível para recebimento novo
  legítimo e um epoch posterior reconhece o outbox de despacho anterior comprovado.
  O caso misto exercitou a limpeza de mídia recebida da US33 em filesystem real.
  A operação usa a CLI existente, sem nova API, agendamento ou deploy. A US35
  preservou contatos e reservas. Conservação fiscal, backups e cópias do provedor seguem
  pendentes.

  Gate `8640253` publicado e confirmado. Foram aprovados 195 testes distintos, sem
  skips, com 25 novos em PostgreSQL/HTTP/filesystem, 12 de domínio da fundação e 158
  regressões e provas de arquitetura. O aviso do `BasicAuth` do SDK Twilio é
  preexistente. PostgreSQL 17, Chroma, HTTP, JWT, assinaturas e filesystem foram reais
  e locais. O transporte e a mídia foram simulados com `SyntheticTextSession` e
  `SyntheticReceivedMedia`. A validação com Twilio e LLM reais segue pendente.
  Ruff e formato cobriram 1.030 arquivos, mypy 963 e 131 dependências foram verificadas.
  Head e checagem do Alembic em dev na revisão 0049, API fria com HTTP 200 em `/health`,
  `/ready` e `/openapi.json`, CLI fria com `--help` e `run --status` somente leitura
  com contagens zero em dev, e resolução isolada dos grupos de 5 e 11 FKs passaram.
  As US1–35 estão concluídas e convergidas. A convergência da US35 foi concluída em `df4cbe2` e o
  IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/human-dispatch-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#t337--gate-us35-aprovado-26112026).


- BASE-215 (especificação US36). Fechada US35, aplicar180dias a contato com uma identidade
  e uma conversa fechada cujo conteúdo já foi retirado e sem contextos excluídos, inicialmente
  sem recibos de Dispatch/File. Excluir cadastro/telefone/nome e referências deriváveis do
  telefone nas fontes comprovadas, usando mínimos técnicos opacos sem mapa antigo ou hash
  de telefone. Preservar fatos/atores/datas/motivo e12meses da auditoria, com remapeamento
  estritamente do sujeito e impedimentos respeitados; sem edição genérica. Evento antigo
  não recria, evento novo inicia contexto sem história eliminada, fonte viva mantém reuso.
  Sem prazo adicional pelo expurgo/auditoria, anonimização integral presumida, novo privilégio,
  fornecedor/backup ou conservação fiscal.772 obrigações; plano/tarefas/análise antes código.

- BASE-216 (implementação US36). O core `6b2400f` e a revisão Alembic
  `0050_contact_erasure` aplicam 180 dias desde a última atividade individual comprovada
  a um `Contact`, uma `ContactIdentity` e uma raiz fechada cujo conteúdo já foi
  inteiramente retirado. O expurgo anterior não reinicia o prazo. Reserva ou solicitação,
  inclusive pelo contato, captura, hold ativo, exportação ativa, handoff, notificação,
  recibos ou intenções de arquivo ou despacho, trabalho incerto e referências
  desconhecidas preservam o conjunto.

  A retirada remove os três cadastros, nome, telefone e UUIDs v5 derivados do telefone.
  `contact_erasures` guarda 14 campos e usa um UUID v4 opaco como âncora, com os três
  IDs antigos nulos ao concluir. `contact_opaque_identity_keys` guarda quatro campos e
  reserva UUIDs v4 aposentados, sem FK ao recibo ou mapa para a âncora. Epochs completos,
  chaves retiradas e holds liberados passam ao ramo opaco, exclusivo em relação à
  conversa viva. Chaves de cliente do ramo apagado ficam nulas. As restrições diferidas
  exigem retirada e conclusão atômicas, e a contagem avança após commit.

  Apenas o campo de sujeito provado de um `AuditEvent` pode ser remapeado, preservando
  os fatos e 12 meses da auditoria. Em outbox, apenas `conversation_id` do envelope
  terminal canônico `agents.pilot.message.v1` pode mudar. A detecção de referência
  examina JSON original, incluindo chaves duplicadas e Unicode escapado, e preserva o
  conjunto quando a prova é incerta. A revisão mantém seis OIDs e cópias exatas dos
  corpos anteriores e recusa downgrade com evidência de retirada antes de executar DDL.

  O retentor coordena advisory da raiz, tenant, fontes `NOWAIT` e fence MVCC. A entrada
  reconhece inbox antiga antes de parsear. Vínculos legados vivos são reutilizados, e um
  novo SID pode criar três UUIDs v4 sem história do cadastro removido. Leitores usam
  `READ COMMITTED` antes do JWT ou da primeira consulta e revalidam acesso após espera.
  Escritas de reserva e nota preservam os limites de admissão e replay, inclusive sob
  concorrência e snapshots `REPEATABLE READ` antigos.

  A CLI `python -m pousada.contact_retention` oferece `run --status` somente leitura,
  `run --once --limit 20 [--after-id UUID]` e `receipts --tenant-id UUID --limit 20`.
  O operador inicia a execução. Nenhuma nova rota HTTP, agendamento ou deploy. ZIPs
  `READY` mantêm o prazo de 7 dias. Backups, cópias do provedor e conteúdo externo,
  em memória ou em trânsito ficam fora da prova de retirada local.

  O gate aprovou 293 testes distintos, sem skips, com 33 novos em PostgreSQL/HTTP,
  21 de domínio, 32 unitários/API/arquitetura, 206 regressões PostgreSQL e um caso
  adicional do consumidor de um helper compartilhado. Houve avisos preexistentes do
  `BasicAuth` do SDK Twilio. PostgreSQL e Chroma foram reais e locais, com transporte
  sintético. Ruff e formato cobriram 1.043 arquivos, mypy 975 e 131 dependências foram
  verificadas. Alembic em dev ficou no head 0050 com checagem limpa. A API fria retornou
  HTTP 200 em `/health`, `/ready` e `/openapi.json`, e a CLI de status em dev retornou
  contagens zero, sem mutação. A convergência da US36 foi concluída em `1940ce0`.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/contact-erasure.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md).


- BASE-217 (especificação US37). A política de 12 meses de calendário UTC aplica-se ao
  subconjunto comprovado de auditorias operacionais de conversas: conversation ×
  started/assumed/released/closed/reopened, conversation_content_retention ×
  content_removed/content_hold_created/content_hold_released, conversation_policy × updated.
  Acrescenta nove origens às33 anteriores, sem retirar as fontes de negócio. Provar autoria,
  empresa, revisão, cronologia e testemunhas existentes; conversa alterada depois não
  invalida seu fato histórico. Política cobre versão atual comprovável; referências opacas,
  versões sem testemunha e JSON ambíguo preservam a auditoria. Impedimento ativo/revisão
  vencida e pai não liberado impedem; liberação não reinicia o prazo. Usar operação existente,
  evidência mínima e atomicidade, sem nova autoridade, agendamento, conservação fiscal ou
  fornecedor. US1–36 fechadas após convergência1940ce0, gate293 preservado.796obrigações;
  plano/tarefas/análise precederão códigoUS37. IMP017 permanece parcial.

- BASE-218 (implementação US37). O core `1d1ec52` e a revisão Alembic
  `0051_conversation_audit_ret` incluem nove pares no executor de auditoria, 42 no
  total. Entram `conversation` com `started`, `assumed`, `released`, `closed` e
  `reopened`, `conversation_content_retention` com `content_removed`,
  `content_hold_created` e `content_hold_released`, e `conversation_policy` com
  `updated`. O prazo vigente é de 12 meses de calendário em UTC desde `occurred_at`.

  As provas históricas usam `ConversationEvent`, inbox processada e aposentada para
  ações sistêmicas, epoch concluído ou hold da mesma raiz e tenant. Atualizações de
  política exigem coincidência de versão, modo, autor e instante com a política atual.
  Ator hoje desabilitado ou mudanças posteriores no estado da raiz não invalidam um
  fato comprovado. Política histórica sem prova, referência opaca da US36 sem raiz
  com testemunha suficiente e JSON original duplicado ou desconhecido preservam o
  evento. Erros de conversão `22P02`, `22P05` e `22003` são inconclusivos e falhas
  operacionais propagam. Holds de auditoria ativos, mesmo com revisão vencida, e
  impedimento de conteúdo de origem ainda ativo protegem a auditoria. Liberação
  preserva a contagem a partir de `occurred_at`.

  A prova é independente da regra da US36 e pode ser reavaliada após aposentar
  `AuditKey` na mesma transação. Os três wrappers `support_audit_is_target`,
  `support_audit_is_canonical` e `support_audit_grant_ended` preservam os OIDs e
  delegam os 33 pares anteriores às cópias exatas `support_audit_0050_*`. A seleção
  pública recebe `audit_events`, e o helper novo recebe `TEXT, TEXT`. As seis funções
  da 0050 são preservadas. A migration só altera funções, exige `READ COMMITTED` e
  `ACCESS EXCLUSIVE NOWAIT` e recusa downgrade com recibo, hold ou chave de auditoria
  aposentada antes do DDL. A operação mantém fontes de negócio, modelos, ports,
  autoridade e CLI existentes. O operador continua a iniciar as rodadas explicitamente.

  Gate de 192 testes distintos aprovado, sem skips, com 16 novos em PostgreSQL e 176
  outros. Ruff e formato cobriram 1.045 arquivos, mypy 976 e 131 dependências foram
  verificadas. Head e checagem do Alembic em dev na revisão 0051, API fria com HTTP
  200 em `/health`, `/ready` e `/openapi.json`, help da CLI de auditoria e status
  somente leitura com contagens zero passaram. A validação usou serviços locais e
  transporte sintético, sem retentor mutante em dev, fornecedor real ou deploy. As
  US1–37 estão concluídas e convergidas. A convergência da US37 foi concluída em `4803095` e o
  IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-audit-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md).


- BASE-219 (spec US38). Após fechar US37 com convergência4803095, ampliar retirada
  cadastral para originais recebidos com limpeza física já confirmada. Aplicar180dias
  da atividade de negócio semcarência técnica; conservar recibos/fatos/dedupe sobâncora
  opaca e preservar fontes incertas, holds, reservas e todososlimites anteriores. Semnova
  operação física, autoridade ou prazo.340FR/282AC/198SC=820obrigações; checklist16/16.
  Plano/tarefas/análise antescódigo. Despachos seguem fora da retirada cadastral; fiscal,
  fornecedores, backups e018G1 permanecem pendentes. IMP017 parcial.

- BASE-220 (implementação US38). O core `3918af2` e a revisão Alembic
  `0052_purged_original_erasure` permitem retirar um contato com uma única identidade
  e uma única conversa fechada quando todos os originais recebidos associados têm
  prova terminal de purga. A prova vincula intenção, chave de arquivo, epoch, chave
  de mensagem recebida e download técnico terminal. Exige cronologia coerente e
  ausência das fontes removidas e de referências ao arquivo. Intenções pendentes,
  futuras ou desconhecidas, holds ativos mesmo com revisão vencida, reservas e
  evidência de despacho preservam o conjunto. O prazo continua a ser de 180 dias
  desde a atividade individual comprovada. A purga anterior não reinicia o prazo.

  O recibo do original mantém 13 campos. `conversation_id` torna-se nulo quando o
  epoch passa para a âncora opaca sob retirada cadastral válida. A FK viva de três
  colunas torna-se diferida e a FK estável de duas colunas preserva o vínculo com o
  epoch. `get` retorna intenção viva, projeção terminal ou ausência. A projeção
  `PurgedAttachmentOriginalReceipt` guarda `id`, `tenant_id`, `epoch_id` e `purged_at`.
  `save`, `deactivate_file` e `remove_metadata` rejeitam escritas tardias no ramo opaco.
  A conclusão e o ciclo retornam `already_purged` antes de novo trabalho físico.

  A auditoria de purga exige prova do vínculo e da autoria sistêmica e exatamente
  três chaves únicas nos detalhes JSON originais, `conversation_id`, `file_id` e
  `epoch_id`. A retirada remapeia apenas `details.conversation_id`. Os demais fatos
  e o prazo original de 12 meses são preservados. Os dez pontos públicos de SQL
  mantêm OIDs e cópias exatas em `poce_0051_*`. O guard da transição de epoch e os
  wrappers da US37 são preservados. A manutenção exige `READ COMMITTED` e
  `ACCESS EXCLUSIVE NOWAIT`. O downgrade recusa intenção opaca antes do DDL.

  O gate `e58af0c` foi publicado e confirmado. Foram aprovados 165 testes distintos,
  sem skips, com 20 novos em PostgreSQL e 145 complementares, incluindo seis unitários
  novos. Ruff e formato cobriram 1.048 arquivos, mypy 978 e 131 dependências foram
  verificadas. Head e checagem do Alembic em dev na revisão 0052, API fria com HTTP
  200 em `/health`, `/ready` e `/openapi.json`, help e status somente leitura das CLIs
  de originais e contatos passaram. A operação usa a mesma autoridade e as mesmas
  CLIs, sem novo I/O físico, retentor mutante em dev, fornecedor real ou deploy.
  As US1–37 estão concluídas e convergidas. A convergência da US38 foi concluída em `c335701` e
  o IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/purged-original-contact-erasure.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us38t366--gate-complementar-e-ambiente-26112026).


- BASE-221 (specUS39). ApósconvergênciaUS38c335701, aplicar12meses calendárioUTC à
  auditoria comprovada de limpeza deoriginal recebido, conservando recibos/fontes. Prova
  pode usar sujeito vivo ouopaco, inclusiveevidência daauditoria registrada anteserasure.
  Metadado incerto/duplicado/futuro eholdativoincloverdue preservam; semnovoprazo/IO/
  autoridade/fornecedor.348FR/290AC/204SC=842obrigações; checklist16/16. Plano/tarefas/
  análise antescódigo, nenhumaretiradaUS39 presumida. IMP017 parcial ependências mantidas.

- BASE-222 (implementação US39). O core `64b9153` e a revisão Alembic
  `0053_original_purge_audit` incluem `attachment_original_retirement / purged` como
  43º par do executor, com 12 meses de calendário em UTC desde `occurred_at`, igual
  a `purged_at`. A prova reutiliza intenção terminal, correspondência com o epoch e
  epoch completo da 0052. Exige ator usuário e membro nulos, tenant e UUID canônico
  da intenção, cronologia coerente e JSON original com exatamente três strings sob
  chaves únicas `conversation_id`, `file_id` e `epoch_id`. Duplicatas após decodificação,
  dados extras ou associados de forma ambígua, origem duplicada e provas incompatíveis
  preservam o evento. Falhas de infraestrutura propagam.

  A origem tem raiz viva da empresa ou epoch opaco com `ContactErasure` concluída,
  três IDs cadastrais antigos nulos e cronologia `purged_at ≤ recorded_at ≤ erased_at`.
  A canonicalidade independe de `AuditKey` viva e aceita que a retirada cadastral seja
  posterior à avaliação histórica do recibo de auditoria. Para retirar o evento no
  ramo opaco, `erased_at` deve ser igual ou anterior à avaliação corrente. O gate
  comprovou o fluxo de hold e recibo antes da retirada cadastral, liberação do hold,
  retirada do cadastro e remoção do evento pelo prazo original. Holds ativos
  preservam o evento mesmo com revisão vencida.

  Os três wrappers `support_audit_is_target`, `support_audit_is_canonical` e
  `support_audit_grant_ended` preservam seus OIDs e delegam os 42 pares anteriores
  às cópias exatas `support_audit_0052_*`. As dez funções públicas da 0052, os dados
  de negócio, recibos de originais, retirada cadastral, chaves e purga física são
  preservados. A migration altera funções, exige `READ COMMITTED` e
  `ACCESS EXCLUSIVE NOWAIT` e recusa downgrade com recibo, hold ou chave de auditoria
  aposentada antes do DDL. A operação usa a CLI e a autoridade existentes, com início
  explícito pelo operador, sem novos modelos, ports, rotas HTTP ou I/O físico.

  O gate `05e2eea` foi publicado e confirmado. Foram aprovados 113 testes distintos,
  sem skips, com 18 críticos (16 novos e dois de compatibilidade da US38) e 95
  complementares selecionados, incluindo os 42 pares anteriores. Ruff e formato
  cobriram 1.050 arquivos, mypy 979 e 131 dependências foram verificadas. Head e
  checagem do Alembic em dev na revisão 0053, API fria com HTTP 200 em `/health`,
  `/ready` e `/openapi.json`, help e status somente leitura da CLI de auditoria com
  contagens zero passaram. A validação usou transporte externo simulado, sem retentor
  mutante em dev, fornecedor real ou deploy. As US1–38 estão concluídas e convergidas.
  A convergência da US39 foi concluída em `0814b6b` e o IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/original-purge-audit-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us39t374--gate-complementar-e-ambiente26112026).


- BASE-223 (specUS40). ApósconvergênciaUS390814b6b, executarvertical30dias deconhecimento
  carregado inteiramenteretirado, comuma versão pronta/umoriginal exclusivo comprovados.
  Limpezaextração/indexação/vetores/holds/capturas/leases/fontes incertas preservam conjunto;
  prazonãocontaFilecadastroouexpurgotécnico. Conteúdo eoriginal local eliminadoscomestados
  lógicos/físicos honestos/minimosevidência, semnovoprazo/provider/fiscal/autoridade.
  360FR/300AC/212SC=872obrigações/checklist16PASS;plano/tarefas/análise antescódigo.
  Conhecimentomanual/anexos/ZIP/provedor/backup/018G1conservam contratos;IMP017parcial.

- BASE-224 (implementação US40). O core `3aa7008` e a revisão Alembic
  `0054_knowledge_original_ret` aplicam a retenção a um documento inteiro de upload,
  arquivado ou excluído, com uma única versão v1 `READY`, sem ponteiro de publicação
  e com um `File` de conhecimento exclusivo e `READY`. A prova R62 exige escritores
  e eventos terminais, manifesto comprovado e limpeza vetorial integral concluída.
  O prazo é de 30 dias (720 horas) desde `WholeCleanupJob.created_at`. Holds,
  capturas, leases, compartilhamento e fontes incertas preservam o conjunto.

  A transação lógica registra o recibo e a origem, retira documento, versão e cópias
  exclusivas de SQL e desativa o arquivo. A origem tem quatro campos no SQL e seis
  no domínio. A chave de arquivo passa a ter cinco campos e aceita no máximo um dos
  marcadores de anexo e conhecimento. Após o commit da retirada lógica, o retentor
  físico sela a chave, drena I/O e limpa payload e temporários atribuíveis fora de SQL.
  A exclusão dos metadados de `File` e `purged_at` confirmam na mesma transação final.
  Falhas e cancelamentos preservam a retomada. A contagem avança após o commit.

  A API de metadados de arquivo fixa `READ COMMITTED` antes do JWT. A exportação
  exclui arquivos com qualquer dos dois marcadores. As regras de conhecimento manual,
  anexos recebidos e os 43 pares de auditoria continuam aplicáveis. Cinco funções
  preservam OIDs e cópias exatas `knowledge_original_0053_*`. O downgrade recusa
  origem, marcador ou recibo de upload removido antes do DDL. Em upgrades encadeados
  com arquivos vivos, a 0054 avalia `fk_file_identity_keys_retirement` nominalmente
  em modo `IMMEDIATE` após adquirir os locks e restaura `DEFERRED` antes do DDL, na
  mesma transação. A correção preserva os corpos das migrations anteriores.

  A CLI de conhecimento mantém a retirada lógica. A CLI física
  `python -m pousada.knowledge_original_retention` oferece `run --status` e
  `run --once --limit 20 [--after-document-id UUID]` para início explícito. ZIPs prontos
  conservam seu prazo de sete dias. Backups, cópias externas e dados do fornecedor ficam
  fora da prova local. Conservação fiscal, validação de fornecedor, IMP-018/G1 e o ciclo
  completo do IMP-017 seguem pendentes.

  O gate aprovou 222 testes distintos, sem skips, com 71 críticos e 151 complementares.
  São 131 integrações, 81 unitários e 10 de arquitetura. Parser e Chroma locais foram
  reais, com embeddings determinísticos. Ruff e formato cobriram 1.063 arquivos,
  mypy 991 e 131 dependências foram verificadas. Head e checagem do Alembic em dev na
  revisão 0054 e API fria com HTTP 200 em `/health`, `/ready` e `/openapi.json`
  passaram. As três CLIs avaliadas passaram em processo frio, com ajuda e status
  somente leitura, saída 0 e contagens zero. As US1–41 estão concluídas e convergidas.
  A convergência da US40 foi concluída em `bba9c70` e o IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-original-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md).


- BASE-225 (specUS41). Após fechamentoUS40/convergênciabba9c70/gate222, ampliar a retenção
  de30dias do conhecimento carregado para revisões prontas e consecutivas de metadados do
  mesmo documento que reutilizam um único original exclusivo. Provar todo o conjunto e
  sua história de processamento/publicação/substituição/limpeza; formas incompletas,
  múltiplos originais, compartilhamento entre documentos, holds/capturas/leases/efeitos
  incertos permanecem protegidos. Mesmos mínimos e estados lógico/físico, semnovo prazo,
  autoridade, fornecedor ou fiscal.370FR/308AC/218SC=896obrigações/checklist16PASS.
  Plano/tarefas/análise antescódigo, nenhuma implementaçãoUS41 presumida;IMP017parcial.

- BASE-226 (implementação US41). O core `64c2633` e a revisão Alembic
  `0055_knowledge_metadata_ret` ampliam a retirada a um documento de upload integralmente
  retirado, com 2 a 100 versões de metadados consecutivas da v1 à vN em estado `READY`.
  Todas referenciam o único original do documento e têm o mesmo hash, comprovado
  pelo checksum do arquivo. A criação da v1 precede ou coincide com a do arquivo,
  e as demais versões são criadas a partir desse instante. Os 30 dias continuam
  a contar do marco durável de retirada integral.

  A prova R62 valida todas as fontes. Para cada versão substituída, exige publicação
  própria, sucessora de maior revisão e limpeza direcionada comprovada. A versão
  arquivada com publicação exige vínculo ao marco de limpeza integral. A sequência de
  revisões de publicação deve cobrir de 1 até a anterior à retirada integral. A ordem
  vem das revisões de publicação e admite, por exemplo, v1, v3 e v2. Conjunto incerto,
  compartilhado, com lacunas ou com múltiplos arquivos, holds, capturas e leases continua
  protegido.

  A transação lógica confirma a correspondência exata de todas as versões com suas
  chaves antes do DELETE. A validação final exige ausência das fontes para todos os
  IDs comprovados. As CLIs existentes mantêm a sequência SQL, filesystem e SQL, com
  uma única purga física do original. A 0055 altera três funções, com assinaturas e
  OIDs preservados e cópias exatas `knowledge_0054_*`. O ramo singular preserva a
  semântica da 0054. Conhecimento manual, anexos e os 43 pares de auditoria mantêm suas
  provas. O downgrade permite evidência singular e recusa recibo de upload removido
  com múltiplas chaves antes do DDL.

  A operação usa os modelos, ports, autoridade e CLIs existentes, com início explícito.
  Conservação fiscal, reservas, retirada cadastral de despachos, fornecedor, backups,
  retenção de ZIPs e IMP-018/G1 conservam seus limites. Core publicado e confirmado.
  O gate aprovou 89 testes distintos, sem skips, com 49 críticos e 40 complementares.
  São 52 de integração, 27 unitários e 10 de arquitetura. Ruff e formato cobriram 1.066
  arquivos, mypy 993 e 131 dependências foram verificadas. O upgrade em dev até o
  head 0055 passou, a checagem do Alembic ficou sem novas operações e a API fria
  retornou HTTP 200 em `/health`, `/ready` e `/openapi.json`. As três CLIs avaliadas
  passaram em processo frio, com ajuda e status somente leitura, saída 0 e contagens
  zero. As US1–41 estão concluídas e convergidas. A convergência da US41 foi concluída em `e953e3e`
  e o IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-metadata-original-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md).


- BASE-227 (specUS42). Após fechoUS41/convergênciae953e3e/gate89, ampliar os mesmos30dias
  para documento inteiro com vários originais exclusivos produzidos por novos carregamentos
  e revisões de metadados sobre o último arquivo. Provar todas as versões/origens/efeitos,
  desativar todo o conjunto atomicamente e retomar limpeza por original sem saltos ou
  alegação de conclusão integral com pendências. Compartilhamento entre documentos,
  holds/capturas/leases/incerteza preservam todo o conjunto. Evidência mínima e contratos
  históricos conservados, sem novo prazo, autoridade, fornecedor ou fiscal.380FR/316AC/
  224SC=920obrigações/checklist16PASS. Plano/tarefas/análise antescódigo, nenhuma entrega
  multifile presumida; IMP017 permanece parcial/018G1pendente.

- BASE-228 (implementação US42). O core `ebe483f` e a revisão Alembic
  `0056_knowledge_multi_original`, sucessora da 0055, estendem os 30 dias desde o
  marco durável da retirada integral a um documento com vários originais exclusivos.
  A coorte `READY` agrupa versões consecutivas por arquivo, com cronologia, hash e
  história completa de publicação, substituição e limpeza. A prova retorna todas as
  origens ou nenhuma. A transação lógica exige correspondência exata entre origens e
  intenções, marcadores e chaves de versão. Retira todas as fontes e desativa todos
  os arquivos no mesmo commit. Impedimento em uma origem protege o conjunto inteiro.

  `knowledge_original_retirements` mantém quatro campos, com PK em `file_id` e sem
  unicidade redundante de arquivo. Os índices cobrem documento e arquivo na varredura
  e tenant, documento e arquivo na consulta das origens irmãs. As FKs e unicidades
  escopadas são preservadas. As três funções alteradas mantêm OIDs e cópias exatas
  `knowledge_0055_*`. O downgrade para a 0055 recusa documento com múltiplas origens
  antes do DDL, mesmo com todas purgadas, e admite a evidência de um original com
  várias versões.

  A etapa física mantém o protocolo SQL, filesystem e SQL por arquivo. Origens
  `pending` e `purged` podem coexistir. A contagem só avança após o commit de cada
  confirmação. `--after-document-id` sozinho pula o documento inteiro.
  `--after-file-id` exige o documento e retoma após a origem indicada. O cursor
  retornado marca a última tentativa e volta a nulo ao fim da varredura. A próxima
  varredura pode retomar pendências, cuja confirmação depende de `purged_at`.

  O gate `4fe3374` foi publicado e confirmado. Foram aprovados 110 testes distintos,
  sem skips, com 67 críticos e 43 complementares sem sobreposição. São 57 de
  PostgreSQL/filesystem, 43 de domínio e 10 de arquitetura. O gate acrescentou três
  testes de fronteira, sem correção funcional. Ruff e formato cobriram 1.070 arquivos,
  mypy 996 e 131 dependências foram verificadas. Head 0056 em dev, Alembic sem novas
  operações, HTTP 200 em `/health`, `/ready` e `/openapi.json` na API fria, ajuda e
  status somente leitura das três CLIs e resolução fria do grafo de FKs de 38 tabelas
  passaram. As US1–41 estão concluídas e convergidas. Convergência T403 e fechamento
  T404 da US42 permanecem pendentes. O IMP-017 segue parcial. D04, conservação
  fiscal, reservas específicas, backups, frontend e IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-multi-original-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us42t401--gate-complementar-26112026).


- BASE-229 (specUS43). US42 fechada após gate110 e convergência c041a70 confirmados.
  Retirar na mesma retenção de conteúdo uma única origem manual de encaminhamento,
  resolvida pelo fechamento, e sua notificação interna dirigida jálida até esse marco.
  Aplicam-se os180dias da conversa/cópias aprovados emBASE147; nenhum TTL autônomo de
  notificações. Remover motivo/resumo e motivo livre duplicado no evento, preservando
  fatos técnicos e auditoria, com evidência mínima e irreversibilidade. Proteções de
  reserva/IA/export/holds/efeitos/unknown e cadastro com handoff mantidas.390FR/324AC/
  230SC=944obrigações/checklist16PASS. Plano/tarefas/análise antes de código; nenhuma
  implementaçãoUS43/0057, política fiscal, backup ou conclusãoIMP017 presumida.

- BASE-230 (implementação US43). Fundação `defae04`, core `298a952` e revisão
  Alembic `0057_handoff_content_ret`. Nos dois fluxos, a conversa começa em IA, tem
  um único encaminhamento manual dirigido e fecha em `WAITING_HUMAN` ou após assunção
  em `HUMAN` pelo próprio destinatário. A única notificação interna precisa estar lida
  até o fechamento. Transferência, reabertura, controles extras, auditoria manual ausente
  ou incerta e os impedimentos anteriores preservam o conjunto. Aplicam-se os 180 dias
  da conversa, sem prazo autônomo para notificação.

  No mesmo epoch, a transação retira notificação, encaminhamento com motivo e resumo
  e somente o motivo livre do evento. Evento, fatos técnicos, ator, destinatário,
  auditoria e cadastro permanecem. O recibo de cinco UUIDs identifica tenant, epoch,
  encaminhamento, notificação e evento. A tabela de chaves mantém quatro campos e PK
  `(entity_kind, id)`. UPSERT protege contra reinserção sob `REPEATABLE READ` e admite
  IDs coincidentes em tipos diferentes. O guard diferido exige o conjunto completo.
  Três OIDs e cópias exatas `conversation_content_0056_*` são preservados. Cinco guards
  de `TRUNCATE` protegem a evidência e as provas da 0050, da 0052 e dos 43 pares de
  auditoria permanecem. A retirada de conteúdo conserva o impedimento cadastral.

  GET de notificações e POST de leitura adotam `READ COMMITTED` antes do JWT e mantêm
  rotas, DTOs, `no-store` e autoridade existentes. A CLI de conteúdo segue como
  interface operacional. O registro explícito de `CommercialMedia` resolveu o grafo
  de FKs de 47 tabelas em processo frio sem HTTP.

  Gate `70f8050` publicado e confirmado. Foram aprovados 85 testes distintos, sem
  skips, com 66 em PostgreSQL/HTTP, nove de domínio e dez de arquitetura. São 51
  críticos, incluindo 19 da fundação, e 34 PostgreSQL complementares. O complemento
  executou 44 casos, com dez de arquitetura já contados. Os ajustes de teste cobriram
  a reabertura pelo produtor automático e duas constraints diferidas no catálogo,
  sem correção SQL funcional no gate. Ruff e formato cobriram 1.079 arquivos, mypy
  1.004 e 131 dependências foram verificadas. Head 0057 em dev, checagem Alembic sem
  novas operações, API fria com HTTP 200 em `/health`, `/ready` e `/openapi.json` e
  ajuda e status somente leitura das CLIs de conteúdo, anexo e original de conhecimento
  passaram. As US1–42 estão concluídas. Convergência T413 e fechamento T414 permanecem
  pendentes. IMP-017 segue parcial. D04, conservação fiscal, reservas específicas,
  backups, frontend e IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-content-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us43t411--gate-complementar26112026).


- BASE-231 (specUS44). US43 fechada após gate85 e convergência1fba59a confirmados.
  Retirada cadastral do conjunto jáelegível cujo único impedimento é comprovante manual
  terminalUS43. Mesmos180dias da última atividade, sem espera desde limpeza técnica.
  Retirar três raízes e conservar mínimos/testemunhos técnicos associados à âncora
  opaca jáexistente, sem telefone/hash/conteúdo/mapa dos IDs antigos. Auditoria manual
  presente comprovada e sóreferência do sujeito movida; ausência posterior legítima não
  recria auditoria. Históricos desconhecidos, reservas/AI/exports/holds/dispatch protegidos;
  equipe global não removida.400FR/332AC/236SC=968obrigações/checklist16PASS. Próximo
  plano/tarefas/análise, sem implementaçãoUS44/0058/política fiscal/backup/IMP017 completo.

- BASE-232 (implementação US44). O core `fe669da` e a revisão Alembic
  `0058_handoff_contact_erasure`, sucessora da 0057, admitem a retirada cadastral
  explícita de contato, identidade e conversa após encaminhamento terminal da US43.
  A prova exige recibo e chaves completos, fontes retiradas e auditoria manual viva
  canônica. Origem incerta, reservas, capturas, exportação ativa, despachos e holds
  preservam o conjunto. Os 180 dias contam da última atividade comprovada. A limpeza
  técnica não reinicia o prazo.

  A transação remapeia somente o sujeito da auditoria manual, preservando os detalhes
  JSON originais e identidades globais da equipe. Conserva dois eventos técnicos no
  fluxo direto e três com assunção. Somente essas testemunhas ficam com
  `conversation_id` nulo e marcador privado para o próprio epoch do recibo. Fatos,
  autor, destinatário, revisão e instante são imutáveis, com `reason` nulo. A prova
  opaca independe de raiz, auditoria ou papel atual. Cinco campos de recibo, quatro
  de identidade, 14 de retirada cadastral e seis contadores são preservados.
  `event_count` registra o total original, incluindo testemunhas reancoradas.

  A revisão preserva seis OIDs, cópias exatas `contact_handoff_0057_*` e acrescenta
  dois helpers. O downgrade recusa eventos opacos antes do DDL. O mapper recusa
  eventos opacos e a exportação filtra raízes nulas, sem projetar o marcador. Domínio,
  DTOs, ports, CLI e autorização permanecem.

  Gate `c5541b7` publicado e confirmado. Foram aprovados 93 testes distintos, sem
  skips, com 35 críticos e 58 complementares sem sobreposição. São 83 de
  PostgreSQL/HTTP e dez de arquitetura. Ruff passou, o formato cobriu 1.065 arquivos
  em `src`, `tests` e `migrations`, mypy cobriu 1.006 e 131 dependências foram
  verificadas. Head em dev 0058, checagem do Alembic sem novas operações e API fria
  com HTTP 200 em `/health`, `/ready` e `/openapi.json`. As CLIs cadastral, de conteúdo,
  de anexo e de original de conhecimento passaram em ajuda e status somente leitura.
  Os compositores de cadastro e conteúdo resolveram 291 FKs a frio, sem importar
  `pousada.main`. As US1–43 estão concluídas. Convergência T421 e fechamento T422
  permanecem pendentes. IMP-017 segue parcial. D04, conservação fiscal, reservas
  específicas, backups, frontend, fornecedor real e IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-contact-erasure.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us44t419--gate-complementar26112026).

  Fechamento US44: convergência `ef5899d` publicada/confirmada; T421–422 concluídos,
  gate93 reutilizado. O IMP-017 permanece parcial. Próximo recorte ainda em pesquisa.

- BASE-233 (specUS45). Após fechamento50b2709/convergênciaef5899d/gate93 daUS44,
  especificada a retirada de auditoria manual comprovada e assunção/fechamento opacos.
  Mesmo12meses desde fato; manual vivo pode receber impedimento, mas só é elegível
  após cadastro efetivamente retirado, para preservar a prova daUS44. Outros fatos
  vivos e43origens mantêm suas regras; fonte incerta permanece protegida. História
  de impedimentos anterior ao cadastro e autoria histórica continuam válidas, sem
  exigir as outras auditorias presentes.410FR/340AC/242SC=992/checklist16PASS.
  Próximo plano/tarefas/análise, sem código0059/política nova/fornecedor/backup/018G1.

- BASE-234 (implementação US45). Core `2d8a889` e revisão Alembic
  `0059_handoff_audit_retention`, sucessora da 0058. `conversation / handoff` é o 44º
  par. Assunção e fechamento passam a reconhecer as testemunhas opacas dos dois fluxos
  da US44. Os 43 pares anteriores e os ramos vivos já suportados mantêm suas provas.
  O prazo inclusivo de 12 meses de calendário em UTC conta de `occurred_at` de cada
  fato. Encaminhamento manual com raiz viva admite hold imediato, mesmo antes de
  leitura, fechamento ou recibo da US43. A remoção fica protegida até a retirada
  cadastral completa.

  A prova opaca vincula auditoria, evento técnico e autoria histórica de usuário e
  membro. Valida o JSON original, com duas chaves string no encaminhamento e uma na
  assunção ou fechamento. Ambiguidade ou duplicidade preserva a origem. A prova
  independe de chave de auditoria viva, papel atual e presença das demais auditorias.
  A avaliação histórica aceita `erased_at` posterior ao registro do recibo ou hold.
  Para excluir agora, a retirada cadastral precisa estar concluída na avaliação
  corrente. Hold ativo protege mesmo com revisão vencida. A liberação mantém o prazo
  desde o fato original.

  A 0059 altera apenas funções, preserva três OIDs `conversation_audit_*` e suas
  cópias exatas `conversation_audit_0058_*`, acrescentando um helper de dois
  booleanos. Os wrappers `support_audit_*` continuam intactos. Permanecem os mínimos
  de recibo de auditoria (cinco campos), chave (dois) e hold (dez), além do recibo e
  chave de encaminhamento, `ContactErasure`, evento e epoch, sem payload ou mapa de
  raiz no recibo. O downgrade recusa qualquer recibo, hold ou chave de auditoria
  aposentada antes do DDL, pois a evidência compartilhada não registra a origem.

  Gate `4ae18b5` publicado e confirmado. Foram aprovados 71 testes distintos, sem
  skips, com 24 críticos e 47 complementares sem sobreposição. São 54 de PostgreSQL/HTTP,
  sete unitários e dez de arquitetura. Os testes das revisões 0051 e 0053 isolam a
  revisão em análise, projetam as colunas efetivas e restauram o head ao final.
  Guards e comportamento SQL foram preservados. Ruff passou, o formato cobriu 1.068
  arquivos em `src`, `tests` e `migrations`, mypy 1.008 e 131 dependências foram
  verificadas. Head em dev 0059, Alembic sem novas operações, API fria com HTTP 200
  em `/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura das CLIs
  de auditoria e cadastro e resolução fria de 297 FKs sem HTTP passaram. As US1–44
  estão concluídas. Convergência T429 e fechamento T430 permanecem pendentes. IMP-017
  segue parcial. D04, conservação fiscal, reservas específicas, backups, frontend e
  IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-audit-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us45t427--gate-complementar26112026).

  Correção T431/FR-386 após primeira convergência: reusar helperJWTatual emGETPOST
  notificações apósTenantwait, semnovaAPI/política.8PG/JWTreais+9APIcomfakesaprovados,
  união88distintos comgate71preservado; Ruff/formato1068/mypy1008PASS. RepetirT429
  antesfechoT430, nenhuma alteraçãoSQL0059 ouinterfaceexterna nesta correção.

  FechamentoUS45: correção5fa9189 e reconvergência150b939 publicadas/confirmadas;
  T429–431concluídos,431tarefas. Gatefinal88distintos(62PG/HTTP+7unit+9APIcomfakes+
  10arquitetura), semrepetirsuítesSQL. Próximo recorte ainda em pesquisa/IMP017parcial.

- BASE-235 (specUS46). Após US45fechada2fc6157/convergência150b939/gate88,
  especificada retirada das cópias dos mesmosdoisfluxos simplesUS43 quando a única
  notificação dirigida é lidaapósclose e atéavaliação. Ler nãoé novaatividade de
  negócio e não reinicia180dias; leituraapós vencimento permite próximaavaliação sem
  espera adicional. Fontesfuturas/divergentes/extraN/automáticas/impedidas preservadas;
  mesmoscomprovantes eUS44/45semnovosdados. F1/autoridadeatual T431járesolvida.
  420FR/348AC/248SC=1016/checklist16PASS; próximo plano/tarefas/análise, sem0060
  oupolítica fiscal/fornecedor/backup/018G1 inventados.

- BASE-236 (implementação US46). Core `5d6264a` e revisão Alembic
  `0060_handoff_late_notification`, sucessora da 0059. Nos dois fluxos manuais
  dirigidos já comprovados, a única notificação pode ser lida após o fechamento,
  inclusive depois de vencidos os 180 dias da conversa. A primeira leitura válida
  habilita a próxima avaliação, se todas as outras provas forem satisfeitas. Notificação
  não lida preserva o conjunto. A leitura não reinicia o prazo da conversa.

  A única mudança de elegibilidade troca o limite superior de `read_at` de
  `root.closed_at` para `assessment`, em `handoff_content_live_source(uuid, uuid,
  timestamptz)`. O instante de avaliação precisa ser finito. A função mantém OID,
  `STABLE`, retorno de três UUIDs e cópia exata `handoff_content_0059_live_source`.
  O epoch pendente continua a usar `recorded_at`. Não há novos campos, tabelas,
  helpers, DML ou runtime Python. As proteções de reserva, hold, captura, exportação,
  despacho, automação, múltiplas fontes e evidência incerta permanecem.

  A limpeza atômica preserva os mínimos e o formato do recibo de encaminhamento com
  cinco campos e da tabela de chaves com quatro. O recibo não copia `read_at`.
  Testemunhas cadastrais da US44 e os 12 meses por fato da US45 mantêm seus critérios.
  A revalidação de autoridade JWT da T431 é parte da base preservada. Sob
  `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`, o downgrade recusa qualquer recibo
  ou chave aposentada de encaminhamento ou notificação antes do DDL, pois a evidência
  não distingue leitura antes ou depois do fechamento. Sem essa evidência, restaura
  corpo e OID e remove só a cópia exata da função.

  Gate `64d6689` publicado e confirmado. Foram aprovados 41 testes distintos em
  PostgreSQL/HTTP, sem skips, com 18 críticos e 23 complementares sem sobreposição.
  Dez provas de arquitetura do gate final da US45 foram reutilizadas sem reexecutar
  ou recontar. O gate não exigiu correção funcional SQL. Ruff e formato cobriram
  1.071 arquivos em `src`, `tests` e `migrations`, mypy 1.010 e 131 dependências
  foram verificadas. Head em dev 0060, Alembic sem novas operações, HTTP 200 em
  `/health`, `/ready` e `/openapi.json` na API fria, ajuda e status somente leitura
  das CLIs de conteúdo, cadastro e auditoria e resolução fria de 297 FKs sem HTTP
  passaram. As US1–45 estão concluídas. T438, convergência, e T439, fechamento, estão
  pendentes. IMP-017 segue parcial. D04, conservação fiscal, reservas específicas,
  backups, frontend e IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-late-read-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us46t436--gate-complementar26112026).

  FechamentoUS46: convergênciad5084a5 publicada/confirmada, T438–439concluídos,
  439tarefas/1016obrigações. Gate41PG/HTTPreutilizado, semnovas suítes ouSQL para docs.
  IMP017parcial, próximo recorte ainda em pesquisa.


- BASE-237 (specUS47). ApósUS46fechada/gate41/convergênciad5084a5, especificada
  retirada do fluxo manualdirigido iniciar→encaminhar→assumirpelo destinatário→devolver
  àIA→encerrar. Devolver exige modo humano e resolve o encaminhamento antes do close;
  autores próprios podem diferir. Mesmos180dias/conteúdo/cadastro e12meses/auditoria,
  testemunhos mínimos/impedimentos/atomicidade/opacidade preservados, semnova política.
  430FR/356AC/254SC=1040/checklist16PASS; plano/tarefas/análise antescódigo0061.
  D04/fiscal/reservasespecíficas/backup/018G1 continuam pendentes.

- BASE-238 (implementação US47). Core `060d8a0` e revisão Alembic
  `0061_handoff_release_retention`, sucessora da 0060. O terceiro fluxo exige início
  em IA, encaminhamento manual dirigido, assunção pelo destinatário, devolução à IA
  e fechamento. O encaminhamento é resolvido no instante e pelo ator da devolução.
  O autor autorizado do fechamento pode ser diferente. Continuam a valer os 180
  dias da última atividade de negócio e a leitura até a avaliação conforme a US46.

  A retirada cadastral posterior conserva quatro testemunhas opacas no próprio
  epoch do recibo, de encaminhamento, assunção, devolução e fechamento.
  `event_count` registra os cinco eventos originais. O recibo de cinco UUIDs, a
  chave de identidade de quatro campos, `ContactErasure` de 14 campos, epoch e
  projeção de três UUIDs mantêm os formatos. A auditoria de devolução pode ter sido
  retirada com raiz viva pelos 12 meses vigentes. Ela não é fonte positiva para o
  conteúdo ou cadastro. A auditoria manual continua protegida até a retirada
  cadastral completa. Cada auditoria opaca segue os 12 meses de calendário em UTC
  desde seu próprio fato.

  A 0061 preserva cinco OIDs e cópias exatas `handoff_release_0060_*`, acrescenta
  um helper puro e permite `released` no `CHECK` do ramo opaco. Sem DML ou novos
  campos. O downgrade recusa recibo incompatível, devolução opaca ou chave aposentada
  sem prova compatível antes do DDL e preserva a volta de histórias legadas de
  controle 3 e 4, inclusive opacas. Domínio, ports, DTOs, CLI e autoridade permanecem.

  O gate `bf563e0` foi publicado e confirmado. Foram aprovados 58 testes distintos,
  sem skips, com 32 críticos e 26 complementares, 48 de PostgreSQL/HTTP e dez de
  arquitetura. Ruff e formato cobriram 1.074 arquivos, mypy 1.012 e 131 dependências
  foram verificadas. Head em dev e teste 0061, Alembic sem novas operações, HTTP 200
  em `/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura das CLIs
  de conteúdo, cadastro e auditoria e resolução fria de 297 FKs passaram. Até o
  gate, 444 de 447 tarefas concluídas e 1.040 obrigações registradas. As US1–46 estão
  concluídas. T446, convergência, e T447, fechamento, estão pendentes. IMP-017 segue
  parcial. D04, conservação fiscal, reservas específicas, backups externos, frontend
  e IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-release-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us47t444--gate-complementar26112026).


  Fechamento US47: convergência `5267dd6` publicada e confirmada, T446–447 concluídos.
  São447tarefas e1040obrigações, US1–47 fechadas. Gate58 reutilizado para documentos,
  sem nova suíte ou SQL. Próximo fluxo pesquisado é assunção por membro autorizado
  diferente do destinatário original; US48 ainda exige SpecKit antes de0062. IMP017 parcial.


- BASE-239 (specUS48). ApósUS47 fechada2fa445d/convergência5267dd6/gate58,
  especificados os dois históricos assumidos simples com outro membro autorizado.
  Destinatário original do encaminhamento/notificação e sua leitura continuam próprios;
  assunção não transfere notificação ou privilégio. Mesmos180dias/12meses, três ou quatro
  testemunhos e contagem original4/5, sem dados novos ou política adicional.
  438FR/362AC/258SC=1058/checklist16PASS. Plano/tarefas/análise antes0062;
  D04/fiscal/reservas específicas/backup/FE/018G1/IMP017parcial preservados.

- BASE-240 (implementação US48). Core `6607c89` e revisão Alembic
  `0062_handoff_other_assumer`, sucessora da 0061. Os fluxos de fechamento humano
  e de devolução à IA seguida de fechamento admitem assunção por membro autorizado
  diferente do destinatário original. Encaminhamento e notificação continuam com o
  destinatário original. O novo responsável não ganha acesso à notificação. A prova
  com um segundo `ATTENDANT` retornou `[]` na listagem e HTTP 404 ao tentar marcar
  a notificação como lida.
  A leitura válida pelo destinatário depois dos 180 dias habilita a próxima avaliação
  sem espera adicional, com os demais critérios satisfeitos.

  No fluxo de revisão 4, a raiz fica atribuída ao ator de `ASSUMED`, e o
  encaminhamento é resolvido por `CLOSED`. Na revisão 5, o helper exige o ator de
  `ASSUMED` e preserva a notificação dirigida ao destinatário original. `RELEASED`
  resolve o encaminhamento. O autor autorizado que resolve ou fecha pode ser
  diferente. Os 180 dias continuam a contar da última atividade de negócio e os 12
  meses da auditoria partem de cada fato. A retirada cadastral preserva três ou
  quatro eventos opacos e a contagem original de quatro ou cinco. Recibo de cinco
  UUIDs, chave de quatro campos, `ContactErasure` de 14, epoch, fonte de três UUIDs,
  evento e demais contadores mantêm os formatos.

  A 0062 altera quatro funções existentes, preserva OIDs e cópias exatas
  `handoff_assumer_0061_*`. O downgrade valida cada recibo no próprio epoch e escopo
  vivo ou opaco. Na revisão 3, basta o encaminhamento comprovado com destinatário.
  Nas revisões 4 e 5, exige exatamente o encaminhamento e a assunção comprovados,
  com destinatário e ator iguais. Assunção diferente, prova incerta ou chave
  aposentada sem recibo impede downgrade antes do DDL. Histórias compatíveis podem
  voltar à 0061, inclusive opacas. Sem novos helpers, campos, DDL de tabela ou DML.
  Runtime, modelos, domínio, ports, DTOs, casos de uso e CLIs permanecem.

  Gate `328d1bf` publicado e confirmado. Foram aprovados 43 testes distintos em
  PostgreSQL/HTTP, sem skips, com 31 críticos e 12 complementares. Dez provas de
  arquitetura da US47 foram reutilizadas sem reexecução ou recontagem. Ruff e formato
  cobriram 1.077 arquivos, mypy 1.014 e 131 dependências foram verificadas. Head em
  dev e teste 0062, checagem do Alembic, API fria com HTTP 200 em `/health`, `/ready`
  e `/openapi.json`, ajuda e status somente leitura das três CLIs e resolução fria
  de 297 FKs passaram. Até o gate, 452 de 455 tarefas concluídas e 1.058 obrigações
  registradas. As US1–47 estão concluídas. T454, convergência, e T455, fechamento,
  estão pendentes. IMP-017 segue parcial. D04, conservação fiscal, reservas específicas,
  backups externos, frontend e IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-other-assumer-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us48t452--gate-complementar26112026).


  FechamentoUS48: convergência `1720f9e` publicada e confirmada, T454–455 concluídos.
  US1–48fechadas/455tarefas/1058obrigações; gate43PG/HTTP reutilizado sem nova suíte.
  Próxima candidataUS49manualsemalvo/únicaNreal apenas pesquisada, SpecKit antes0063.
  D04/fiscal/reservas específicas/backup/FE/018G1/IMP017parcial preservados.


- BASE-241 (specUS49). ApósUS48fechada551f50f/coerência29ff5b0/gate43,
  especificado encaminhamento manual sem alvo explícito, com única notificação real
  desde a criação e leitura comprovada, nos três históricos jáconhecidos. Nextra por
  inbound/equipeposteriorpreserva conteúdo/cadastro; fatoAuditvivocanônicoindependeN
  mutável e mantémhold/Receiptlegítimos, maspurgeexigeCERcompleto. Mesmos180dias/12meses,
  mínimos/autoridade/isolamento ependênciasexternas.446FR/368AC/262SC=1076/checklist16PASS.
  Plano/tarefas/análise antes0063; nenhuma nova política ouaceiteintegral017.

- BASE-242 (implementação US49). Core `5e7c1ca` e revisão Alembic
  `0063_handoff_broadcast_retention`, sucessora da 0062. O encaminhamento manual
  pode ter alvo e responsável nulos nos três fluxos comprovados, desde que exista
  exatamente uma notificação `in_app` real da criação, com destinatário próprio e
  leitura válida até a avaliação. O fechamento direto fica em espera. O fechamento
  após assunção fica em modo humano. No terceiro fluxo, a devolução resolve o
  encaminhamento e o fechamento ocorre em IA. A leitura mantém os 180 dias desde a
  atividade de negócio e os mínimos permanecem. A retirada cadastral conserva duas,
  três ou quatro testemunhas e contagem original de três, quatro ou cinco eventos.

  Sem alvo, os detalhes de auditoria exigem somente `control_version` como string.
  Com alvo, exigem também `target_membership_id`. JSON original duplicado, nulo,
  numérico, extra ou divergente preserva a origem. Com a raiz viva, auditoria manual
  é comprovada pelo próprio evento e autoria, independentemente do encaminhamento e
  da notificação atuais, leitura, fechamento, recibo e papel atual. Holds e recibos
  anteriores continuam válidos após nova notificação emitida por nova entrada. A
  notificação extra preserva conteúdo e cadastro. A remoção da auditoria manual exige
  retirada cadastral completa e os 12 meses do próprio fato.

  A 0063 altera seis funções, com OIDs preservados e cópias exatas
  `handoff_bcast_0062_*`. Sem DDL de tabelas, DML, novos campos, helpers ou mudanças
  no runtime Python. O downgrade recusa recibo sem alvo ou incerto no próprio epoch,
  chave aposentada sem recibo e recibo de auditoria ligado à origem sem alvo com raiz
  viva, mesmo com hold liberado. Histórias dirigidas compatíveis nas revisões 3 a 5,
  incluindo outra pessoa na assunção e testemunhas opacas, podem voltar à 0062.

  Gate `889c7c0` publicado e confirmado. Foram aprovados 58 testes distintos em
  PostgreSQL/HTTP, sem skips, com 45 críticos e 13 complementares. Dez provas de
  arquitetura da US47 foram reutilizadas sem reexecução ou recontagem. O caso
  com expectativa incorreta foi corrigido e reexecutado para provar `canonical = true`
  e `parent_ended = false`, classificado como `unknown` para retirada. Nenhuma correção
  SQL funcional. Ruff e formato cobriram 1.080 arquivos, mypy 1.016 e 131 dependências
  foram verificadas. Head em dev e teste 0063, checagem do Alembic, API fria com HTTP
  200 em `/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura das três
  CLIs e resolução fria de 297 FKs passaram. Até o gate, 460 de 463 tarefas e 1.076
  obrigações registradas. As US1–48 estão concluídas. Convergência T462 e fechamento
  T463 estão pendentes. O IMP-017 segue parcial. D04, conservação fiscal, reservas
  específicas, backups externos, frontend e IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-broadcast-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us49t460--gate-complementar26112026).


  FechamentoUS49: convergência `8ac49de` publicada e confirmada, T462–463 concluídos.
  US1–49fechadas/463tarefas/1076obrigações; gate58PG/HTTP reutilizado semnova suíte.
  PróximaUS50Noriginalunread180terminalapenaspesquisada, SpecKit antes0064; mesmoBASE147,
  semforjarleitura/TTLnovo. D04/fiscal/reservas/backup/FE/018G1/IMP017parcial preservados.


- BASE-243 (specUS50). ApósUS49fechada3d5dd93/convergência8ac49de/gate58,
  especificada retirada das mesmascópiasmanuaisterminais comúnicaNoriginal aindaunread,
  aos180diasbusinessBASE147, dirigidaousemalvo/nos3históricos conhecidos. Fecho/resolve
  não exigeleitura; unreadin_appnãoéentregaexternaemtrânsito. Nãoforjarread/clock/autor,
  nemcriarTTLautônomo oucampopessoal noReceipt. Leiturasreais/autoridade/impedimentos/
  CER/auditprópriosmantidos; downgrade não deveinventarhistóriadeleituraausente.
  454FR/374AC/266SC=1094/checklist16PASS; plano/tarefas/análise antes0064.
  D04/fiscal/reservasespecíficas/backup/FE/018G1/IMP017parcial preservados.

- BASE-244 (implementação US50). Core `6f1b539` e revisão Alembic
  `0064_handoff_unread_notification`, sucessora da 0063. Os três fluxos manuais
  terminais, dirigidos ou sem alvo, passam a admitir uma única notificação interna
  original em estado `unread`. A conversa precisa estar fechada e o encaminhamento
  resolvido. A prova exige `read_at` nulo, `updated_at = created_at`, criação finita
  até a avaliação e escopo, destinatário, deduplicação e auditoria original coerentes.
  O caso `read` delega à prova exata da 0063. Os 180 dias continuam a contar da última
  atividade de negócio. Efeitos externos em trânsito continuam protegidos.

  A retirada de cópias mantém o fato de não leitura, sem atualizar aviso ou gravar
  horário, ator ou indicador de leitura. O recibo continua com cinco UUIDs, a chave
  de identidade com quatro campos e `ContactErasure` com 14. Epoch, eventos,
  contadores e projeção de três UUIDs permanecem. A retirada cadastral conserva
  duas, três ou quatro testemunhas opacas e as contagens originais de três, quatro
  ou cinco eventos. Auditoria mantém os 12 meses por fato e os registros históricos
  de hold. Relógios incertos, notificações extras e impedimentos conservam o conjunto.

  A 0064 altera somente `handoff_content_live_source`, com OID preservado, função
  `STABLE`, retorno de três UUIDs e cópia exata `handoff_content_0063_live_source`.
  Sem alterações de tabela, DML, campos, helpers ou runtime. O downgrade recusa
  qualquer recibo ou chave aposentada de encaminhamento e notificação antes do DDL,
  inclusive evidência legada `read`, pois o recibo não registra estado de leitura.

  Gate `edf154b` publicado e confirmado. Foram aprovados 62 testes distintos em
  PostgreSQL/HTTP, sem skips, com 46 críticos e 16 complementares. Foram comprovadas
  seis variantes sem atualização de leitura, além de HTTP 404 quando a retirada
  confirma antes de um POST que aguardava o lock. Três regressões preservaram suas
  asserções usando caso de relógio divergente e consulta de elegibilidade somente
  leitura antes de marcar avisos reais. A proteção `unread` da 0063 e a recusa de
  downgrade com evidência `read` prévia foram comprovadas na revisão pertinente.
  Dez provas de arquitetura da US47 foram reutilizadas sem reexecução ou recontagem.
  Nenhuma correção SQL funcional. Ruff e formato cobriram 1.083 arquivos, mypy 1.018
  e 131 dependências foram verificadas. Head em dev e teste 0064, checagem do Alembic,
  API fria com HTTP 200 em `/health`, `/ready` e `/openapi.json`, ajuda e status somente
  leitura das três CLIs e resolução fria de 297 FKs passaram. Até o gate, 468 de 471
  tarefas e 1.094 obrigações registradas. As US1–49 estão concluídas. Convergência
  T470 e fechamento T471 estão pendentes. IMP-017 segue parcial. D04, conservação
  fiscal, reservas específicas, backups externos, frontend e IMP-018/G1 conservam
  seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-unread-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us50t468--gate-complementar26112026).


  FechamentoUS50: convergência `29e0811` publicada e confirmada, T470–471 concluídos.
  US1–50fechadas/471tarefas/1094obrigações; gate62PG/HTTP reutilizado semnova suíte.
  PróximaUS51grupoNoriginal2..100de1manualbroadcast somente pesquisada; SpecKit antes0065,
  mesmo180BASE147/semnova política. D04/fiscal/reservas/backup/FE/018G1/017parcial mantidos.


- BASE-245 (specUS51). ApósUS50fechada614889f/convergência29e0811/gate62,
  especificado conjunto de2..100notificações internas originais de1manualbroadcast nos
  três históricos terminais conhecidos, READ/UNREADmistos e mesmos180diasBASE147.
  Provar todos os avisos antes de qualquer chave/retirada, mínimos próprios sem novos
  dados pessoais, fatos únicos e contagens originais no cadastro/auditoria. Estado
  parcial não pode reduzir o conjunto a provar; avisos posteriores/unknown protegem.
  Limite100operacional/semTTLnovo. História singular compatível mantida/DOWNincompatível
  antesDDL.1118obrigações/checklist16PASS; SpecKitplano/tarefas/análise antes0065.
  D04/fiscal/reservas específicas/backup/FE/018G1/IMP017parcial mantidos.

- BASE-246 (implementação US51). Core `5a515f8` e revisão Alembic
  `0065_handoff_notification_sets`, sucessora da 0064. Os três fluxos terminais
  admitem um único encaminhamento manual sem alvo com 2 a 100 avisos internos
  originais. Cada aviso tem criação e destinatário comprovados e pode estar lido ou
  não lido. A prova abrange todos os avisos que referenciam a raiz ou o encaminhamento.
  Um aviso extra, tardio, incerto ou um conjunto de 101 protege o grupo inteiro. Os
  180 dias continuam a contar da última atividade de negócio.

  Cada aviso recebe um recibo de cinco UUIDs. A PK passa para `notification_id`,
  saem três unicidades e entram três índices escopados. As duas FKs são preservadas.
  Oito funções mantêm OIDs e cópias exatas `handoff_set_0064_*`. Dois helpers tipados
  comprovam cobertura e ausência do grupo. As chaves só podem ser aposentadas com
  cobertura completa, inclusive em SQL direto. A transação apaga todos os avisos,
  depois o encaminhamento, e redige o motivo do evento uma vez. Referência de outbox
  a qualquer aviso mantém proteção. A prova diferida recusa remoção parcial.

  O cadastro deduplica evento e epoch e a auditoria deduplica o ID do evento antes de
  checar ambiguidade. O prazo de 12 meses continua a contar de cada fato, com holds e
  recibos históricos preservados. O downgrade recusa histórico plural antes do DDL e
  mantém compatibilidade com prova singular `read` ou `unread`, viva ou opaca,
  inclusive assunção por outro membro. Domínio, ports, casos de uso, DTOs, CLI e
  autorização permanecem. A fixture amplia equipe apenas com opção explícita.

  Gate `da76bd1` publicado e confirmado. Resultado final de 59 testes distintos,
  sem skips, com 32 críticos e 17 complementares em PostgreSQL/HTTP e dez de
  arquitetura. Dois problemas iniciais de teste, JWT expirado após salto de relógio
  e nome errado da coluna de ID da auditoria, foram corrigidos e somente os casos
  afetados foram reexecutados. O SQL funcional foi preservado. Ruff e formato
  cobriram 1.086 arquivos, mypy 1.020 e 131 dependências foram verificadas. Head em
  dev e teste 0065, checagem do Alembic sem novas operações, API fria com HTTP 200
  em `/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura das três
  CLIs e resolução fria de 297 FKs passaram. Até o gate, 476 de 479 tarefas e 1.118
  obrigações, com 464 requisitos funcionais, 382 aceites e 272 critérios de sucesso.
  As US1–50 estão concluídas. Convergência T478 e fechamento T479 estão pendentes.
  O IMP-017 segue parcial. D04, conservação fiscal, reservas específicas, backups
  externos, frontend e IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-notification-sets.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us51t476--gate-complementar26112026).


  FechamentoUS51: convergência `d3a146d` publicada/confirmada,T478–479concluídos.
  US1–51fechadas/479tarefas/1118obrigações;gate59reutilizado semtestererun para docs.
  US52avisostardiosnomesmoHmanualbroadcast comorigeminboxcanônica somente pesquisa,
  própriaSpecKit antes0066/semnova política. D04/fiscal/reservas/backup/FE/018G1 mantidos.


- BASE-247 (specUS52). ApósUS51fechadae6eab76/convergênciad3a146d/gate59,
  especificadosavisosposteriores no mesmo manualbroadcast2..100/3flowsterminais, com
  ao menos1original eprova de mensagem recebida própria processadano instanteN.created
  dentroda janelaH.created..H.resolved, não sóintervalo. Recebimento podeantecederH,
  processamento deveocorrerdurantesuaatividade; C5janelaencerraR4resolve. Mesmos180dias/
  estadosREADUNREAD/completude/minimos/fatosúnicos/autoridade/proteções, semTTLnovosdados.
  Reversão nãoinventaorigem ausentedosmínimos; história compatível preservada.
  1136obrigações/checklist16PASS, própriaSpecKitplano/tarefas/análise antes0066.
  D04/fiscal/reservas específicas/backup/FE/018G1/IMP017parcial mantidos.

- BASE-248 (implementação US52). Core `b17660b` e arquivo Alembic
  `0066_handoff_late_notification_sets.py`. O identificador da revisão é
  `0066_handoff_late_notice_sets`, com 29 caracteres dentro do limite de 32, e
  sucede a 0065. Grupos de 2 a 100 avisos do mesmo encaminhamento manual sem alvo,
  nos três fluxos terminais, podem incluir avisos tardios com pelo menos um
  original. Cada aviso tardio exige mensagem, inbox e chave de identidade canônicas.
  O processamento da inbox coincide com a criação do aviso, depois do
  encaminhamento e até sua resolução. O recebimento pode anteceder o encaminhamento
  e continua limitado à última mensagem registrada. No fluxo de volta à IA, a
  devolução encerra a janela. Os 180 dias continuam a contar da atividade de negócio.

  `handoff_content_live_source` mantém um OID e a cópia exata
  `handoff_content_0065_live_source`. Casos originais delegam à revisão anterior.
  O recibo mantém cinco UUIDs e PK por aviso. Cobertura integral, prova terminal,
  retirada cadastral e auditoria permanecem. A mudança é de funções, sem novos helpers,
  campos, DML, modelos, domínio, ports, casos de uso, CLI ou autorização. O downgrade
  recusa qualquer histórico plural antes do DDL, inclusive grupos originais da 0065,
  pois os mínimos não distinguem a origem temporal. Singulares compatíveis permanecem
  reversíveis, inclusive história opaca ou com outra pessoa na assunção.

  Gate `e0b7f9f` publicado e confirmado. Foram aprovados 42 testes distintos em
  PostgreSQL/HTTP, sem skips, com 25 críticos e 17 complementares. A coleta inicial
  falhou por um import de teste e não executou casos PostgreSQL. A falha ficou
  arquivada separadamente e fora da contagem. O import foi corrigido sem alteração
  funcional SQL. A prova negativa da US49 preserva asserções de hold, recibo e
  proteção com relógio incerto. A US52 comprova aviso tardio canônico, retirada
  cadastral e auditoria preservando o registro original do hold. Dez provas de
  arquitetura da US51 foram reutilizadas sem reexecução ou recontagem.

  Ruff e formato cobriram 1.089 arquivos, mypy 1.022 e 131 dependências foram
  verificadas. Head em dev e teste 0066, checagem do Alembic sem novas operações,
  API fria com HTTP 200 em `/health`, `/ready` e `/openapi.json`, ajuda e status
  somente leitura das três CLIs e resolução fria de 297 FKs passaram. Até o gate,
  484 de 487 tarefas e 1.136 obrigações, com 472 requisitos funcionais, 388 aceites
  e 276 critérios de sucesso. As US1–51 estão concluídas. Convergência T486 e
  fechamento T487 estão pendentes. O IMP-017 segue parcial. D04, conservação fiscal,
  reservas específicas, backups, frontend e IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-late-notification-sets.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us52t484--gate-complementar26112026).


  FechamentoUS52: convergência `4347fb7` publicada/confirmada,T486–487concluídos.
  US1–52fechadas/487tarefas/1136obrigações;gate42reutilizado semtestererun para docs.
  US53executorcontínuoexplícito conteúdocadastroauditexistentes somente pesquisa,
  própriaSpecKitantescódigo/semnova política. D04/fiscal/reservas/backup/FE/018G1 mantidos.


- BASE-249 (specUS53). ApósUS52fechada3ad5e7c/convergência4347fb7/gate42,
  especificadoexecutorlocalcontínuo explicitamenteiniciado quecoordena conteúdo→cadastro→
  auditjáelegíveis. MesmosprazosBASE147/autoridades/provas/locks/recibos, limit1..100por
  etapa/progressoindependenteRAM/restartdesdoinício/revalidaestado/contagempósconfirmação.
  Stop/cancel/falha não deixamparcial, erroetapaposteriornãodesfazanterior/independentes
  podemprogredir, saídasócontagensouerrogenérico/statusreadonly. Semgloballease/novodado
  persistido/inícioautomáticoweb/deploy/purgafísica/provider.1154obrigações/checklist16PASS,
  plano/tarefas/análise antescódigo. D04/fiscal/reservas/backup/FE/018G1/017parcialmantidos.

- BASE-250 (implementação US53). O core `e2e7f30` introduz
  `python -m pousada.data_retention run [--once|--status] [--limit 1..100]`.
  Os três ciclos públicos de conteúdo, cadastro e auditoria executam nessa ordem,
  com transações por candidato e cursores independentes em memória. Cada etapa
  reinicia ao atingir seu fim de varredura. Falha fora de um candidato indica
  `failed: 1`, conserva o cursor e permite que as etapas independentes prossigam.
  Contagens refletem commits, e falhas posteriores preservam etapas confirmadas.
  Cancelamento propaga. Parada observada antes da etapa deixa seu resultado `null`.

  `--once` roda uma rodada e `--status` consulta contagens sem mutação. O operador
  inicia o modo contínuo com `run`, com pausa interrompível de um segundo entre
  rodadas. `SIGINT` e `SIGTERM` sinalizam parada, e o processo remove handlers e
  fecha o banco ao sair. O código 0 indica sucesso, 1 indica falha de etapa ou
  operação e 2 indica argumento ou configuração inválida. No modo contínuo a
  indicação de falha persiste até a saída. A CLI publica só contagens em JSON ou
  erros genéricos e reutiliza `JsonLogFormatter`. IDs, cursores, dados pessoais e
  valores de configuração ficam fora da saída.

  A coordenação vive em `composition/data_retention.py`, com apresentação em
  `modules/tenancy/presentation/data_retention_cli.py` e entrada em
  `pousada/data_retention.py`. A revisão `0066_handoff_late_notice_sets` permanece.
  Não há migrations, novas tabelas, autoridade, TTLs, lease global, HTTP,
  agendamento, início automático, purga física, deploy ou efeitos no provedor.
  Os comandos individuais e critérios existentes são preservados.

  Gate `8d65ad4` publicado e confirmado. Foram aprovados 40 testes distintos, sem
  skips, com nove em PostgreSQL e CLI/HTTP, 21 unitários de controle com dublês e
  dez de arquitetura. As provas reais cobrem execução de três etapas, reinício,
  paginação independente, concorrência, falha de commit após conteúdo, cancelamento,
  parada e hold. `--once` foi exercitado em banco de teste dedicado e `--status`
  preservou as linhas. Loop e sinais foram validados em unidade. Nenhuma CLI
  mutante foi executada em desenvolvimento ou produção. As provas SQL da US52
  foram reutilizadas sem reexecutar ou recontar.

  Ruff e formato cobriram 1.094 arquivos, mypy 1.027 e 131 dependências foram
  verificadas. Head em dev e teste 0066, checagem do Alembic sem operações, API fria
  com HTTP 200 em `/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura
  das quatro CLIs e resolução fria de 297 FKs passaram. Até o gate, 492 de 495
  tarefas e 1.154 obrigações, com 480 requisitos funcionais, 394 aceites e 280
  critérios de sucesso. As US1–52 estão concluídas. Convergência T494 e fechamento
  T495 estão pendentes. O IMP-017 segue parcial. D04, conservação fiscal, reservas
  específicas, backups, frontend e IMP-018/G1 conservam seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/coordinated-data-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us53t492--gate-complementar26112026).


  FechamentoUS53: convergência `f8c8322` publicada/confirmada,T494–495concluídos.
  US1–53fechadas/495tarefas/1154obrigações;gate40reutilizado semtestererun para docs.
  US54históricomanualcompleto na primeira retiradaH somente pesquisa, própriaSpecKit
  antescódigo/mesmosprazos. D04/fiscal/reservas/backup/FE/018G1/017parcialmantidos.


- BASE-251 (specUS54). ApósUS53fechada007c435/convergênciaf8c8322/gate40,
  especificadohistóricomanualinteiro noprimeirocorteH, abertura+manualH inicial→controles
  conhecidos→fechofinal, múltiplosH/assume-reassume/transferHativa/release/close/reopen
  manual NOVOmodoAI,100controles-100Noperacionais. Prova inteiraantesanykey/remoção,
  origemNindividual/Hresolver-lastactivitypróprios/mínimossemPII eCERfatosúnicos.
  Auditoria de transferência relevante12meses, oldobservationsválidas/ParentEndedapósCER;
  manutenção recusaforma incompatível mesmorevisão<=5, contratosanteriorespreservados.
  Produtores/autoridade/prazosBASE147inalterados; automatic/priorHcut/unknownprotegem.
  1182obrigações/checklist16PASS, plano/tarefas/análise antescódigo. D04/fiscal/reservas/
  backup/FE/018G1/017parcialmantidos.

- BASE-252 (implementação US54). Core `031b782` e revisão Alembic
  `0067_handoff_manual_history`, sucessora da 0066. A primeira retirada com
  encaminhamento admite cadeia contígua da abertura em IA ao encaminhamento manual
  inicial e fechamento final, com três a 100 controles e um a 100 avisos. São
  comprovados múltiplos encaminhamentos, assunções, reassunções, transferências com
  encaminhamento ativo, devoluções e reaberturas em IA. O alvo original do
  encaminhamento é preservado. O aviso de transferência continua ligado à raiz,
  com referência de encaminhamento nula e instante e deduplicação do produtor real.

  O recibo de cinco UUIDs e a fonte de três permanecem. A cobertura do epoch inteiro
  é obrigatória antes de aposentar qualquer chave de aviso ou encaminhamento distinto.
  A retirada usa os conjuntos exatos, e o cadastro preserva uma testemunha por evento
  das revisões 2 até o fim do epoch. Um novo controle não invalida a prova terminal
  do prefixo. Para a forma nova, controle posterior ao corte impede retirada cadastral.
  O fluxo de limpeza posterior compatível da 0066 permanece.

  A auditoria de transferência é o 45º par. Transferência e encaminhamento de revisão
  posterior à 2 podem comprovar seu próprio prefixo, inclusive com raiz aberta. Holds
  e recibos anteriores conservam datas. A retirada exige os 12 meses do próprio fato
  e cadastro completo para os fatos manuais de encaminhamento e transferência.
  A 0067 preserva 12 OIDs e cópias exatas `handoff_history_0066_*`, acrescenta dois
  helpers puros tipados e altera somente o `CHECK` do ramo opaco para transferência e
  reabertura. Três arquivos de infraestrutura são ajustados. Domínio, ports, casos de
  uso, produtores, CLI, HTTP e campos permanecem. A reversão preserva legados da 0066
  comprovados, inclusive plurais e opacos. Recusa antes do DDL as novas formas
  incompatíveis, incluindo as de cinco e nove controles, e recibos incompatíveis de
  encaminhamento da revisão 8 ou transferência da 4 com raiz aberta antes da retirada.

  O gate `1dbb47d` foi publicado e confirmado. Resultado final de 88 testes distintos,
  sem skips, com 65 críticos e 23 complementares, 78 de PostgreSQL/HTTP, manutenção
  e funções, e dez de arquitetura. Dos 52 principais, 38 exercitam fluxos e proteções
  reais e 14 usam entradas virtuais tipadas. Outros 13 provam manutenção. Uma colisão
  inicial de alias SQL foi corrigida e seis focais repetidos passaram. Ruff e formato
  cobriram 1.097 arquivos, mypy 1.029 e 131 dependências foram verificadas. Head em dev
  e teste 0067, Alembic sem operações, API fria com HTTP 200 em `/health`, `/ready`
  e `/openapi.json`, ajuda e status somente leitura das quatro CLIs e resolução fria
  de 297 FKs passaram. Até o gate, 502 de 505 tarefas e 1.182 obrigações. As US1–53
  estão concluídas. T504, convergência, e T505, fechamento, estão pendentes.
  O gate é local. D04, conservação fiscal, reservas específicas, backups externos,
  frontend e IMP-018/G1 mantêm seus limites. O IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-history-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us54t502--gate-complementar-proporcional-26112026).


  Fechamento US54: convergência `2c015fa` publicada e confirmada; T504–505
  concluídas. US1–54 fechadas, 505 tarefas e 1.182 obrigações; gate de 88 reutilizado
  sem repetição para documentos. Próxima pesquisa: coordenar os ciclos públicos de
  retirada de conhecimento e purga dos originais locais já autorizados, com própria
  Spec Kit antes do código. Mesma política, sem antecipar D04, conservação específica,
  backups, frontend, IMP-018/G1 ou conclusão integral do IMP-017.


- BASE-253 (escopo US55). Após US54 fechada em `4af952e`, especificar a operação
  local explicitamente iniciada que coordena retirada lógica de conhecimento e purga
  recuperável dos originais já autorizados. Reusar os ciclos e critérios existentes,
  mesmos30dias, com contagens e progresso independentes, confirmação durável,
  interrupção segura e falha observada no encerramento. Consulta de estado sem acesso
  a arquivos; operações individuais preservadas. Não ampliar origem ou autoridade,
  antecipar produção, provedor ou conservação específica. Spec Kit antes do código;
  500FR/412AC/292SC=1204 obrigações/checklist16PASS, sem decisão essencial pendente.

- BASE-254 (implementação US55). O core `2b488f2` introduz
  `python -m pousada.knowledge_data_retention run [--once|--status] [--limit 1..100]`.
  Executa a retirada lógica de conhecimento e depois a purga recuperável dos
  originais locais autorizados, pelos dois ciclos públicos. A composição usa
  `composition/knowledge_data_retention.py`, a apresentação usa
  `modules/knowledge/presentation/knowledge_data_retention_cli.py` e a entrada está
  em `pousada/knowledge_data_retention.py`. As operações individuais e a US53
  permanecem.

  Os cursores ficam em memória. A retirada lógica usa um ID e a purga usa o par
  documento e arquivo. Cada etapa reinicia seu cursor no próprio fim de varredura.
  Falhas conservam confirmações anteriores, registram falha na etapa e permitem o
  progresso das pendências independentes já autorizadas. A purga física ocorre fora
  de SQL e só conta depois do commit. Falha ou cancelamento após a exclusão física
  conserva a pendência para nova confirmação sem recriar o arquivo. A parada é
  verificada antes de cada etapa e o cancelamento propaga.

  `run` inicia explicitamente o modo contínuo com pausa interrompível de um segundo.
  `--once` executa uma rodada e `--status` consulta sem instanciar armazenamento.
  O stdout contém apenas contagens JSON das duas etapas. Os códigos são 0 para
  sucesso, 1 para falha observada e 2 para uso ou configuração inválidos. A falha
  observada permanece sinalizada até a saída do modo contínuo. O comando exige
  acesso local de operador. Domínio, ports, casos de uso, produtores, modelos,
  migrations, prazos, origens, autorizações e HTTP mantêm os contratos existentes.

  Gate `5da645a` publicado e confirmado. Resultado final de 47 testes distintos,
  sem skips, com 24 unitários de controle com dublês, 13 integrações em
  PostgreSQL/Chroma/filesystem/HTTP, incluindo 11 novas e duas regressões, e dez de
  arquitetura. O cenário de quatro versões e dois originais usa produtores, worker
  e Chroma reais, com embeddings determinísticos e falhas injetadas. A expectativa
  inicial de hold foi corrigida para seleção zero porque o executor exclui documentos
  impedidos antes de selecioná-los. Os quatro casos do grupo de recuperação passaram
  sem mudança funcional. Ruff e formato cobriram 1.102 arquivos, mypy 1.034 e 131
  dependências foram verificadas.

  Head em dev e teste 0067 preservado, Alembic sem operações, API fria com HTTP 200
  em `/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura das cinco
  CLIs e resolução fria de 472 FKs combinadas e 398 isoladas passaram. O grafo maior
  vem de metadata existente, sem nova relação ou DDL. Até o gate, 510 de 513 tarefas
  e 1.204 obrigações. As US1–54 estão concluídas. Convergência T512 e fechamento
  T513 estão pendentes. O IMP-017 permanece parcial. D04, conservação fiscal, reservas
  específicas, backups e cópias externas, frontend e IMP-018/G1 mantêm seus limites.
  Nenhum retentor mutante rodou em dev ou produção.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/coordinated-knowledge-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us55t510--gate-complementar-proporcional-26112026).


  Fechamento US55: convergência `23fd76b` publicada e confirmada; T512–513
  concluídas. US1–55 fechadas,513tarefas/1.204obrigações;gate47reutilizado sem repetir
  testes para texto. Próxima pesquisa: compor cortes completos de encaminhamento
  manual na mesma conversa após reabertura em IA/novo encaminhamento, com provas e
  cadastro/auditoria integrais. Própria Spec Kit antes do código. Contrato de replay
  e destinatário de despacho preservado, sem novo dado correlacionável, autoridade,
  prazo, provedor ou fase; IMP-017 parcial e pendências externas mantidas.


- BASE-255 (escopo US56). Após US55 fechada em `6250cf2`, compor dois ou mais cortes
  manuais completos da mesma conversa após reabertura em IA e novo encaminhamento.
  Provar prefixos concluídos e trecho atual, atividade histórica imutável do próprio
  sujeito, cobertura integral e testemunha com dono único; concluir cadastro e
  auditoria nos prazos existentes. Notas retiradas sem novos controles mantêm provas
  próprias. Mesmo100controles,1a100avisos por retirada,180dias e12meses por fato.
  Não relaxar contratos de destinatário/replay de despacho, efeitos de IA, fontes
  automáticas, conservação específica, produção ou fase. Spec Kit antes de código;
  508FR/420AC/298SC=1226obrigações/checklist16PASS, sem decisão essencial neste escopo.

- BASE-256 (implementação US56). Core `3ee2d40` e revisão Alembic
  `0068_handoff_history_cuts`, sucessora da 0067. A prova compõe cortes manuais
  completos da mesma conversa após reabertura em IA e novo encaminhamento manual.
  As provas verificaram dois e três cortes. Cada novo corte exige pelo menos uma
  mensagem ou nota. Cortes apenas com encaminhamento e avisos seguem fora do recorte.
  Os prefixos usam inbox, chaves e relógios de seus próprios epochs.

  As três funções públicas de fonte, terminalidade e testemunhas mantêm OIDs e
  cópias exatas `handoff_cuts_0067_*`. `handoff_history_cut_membership` é `STABLE`
  e retorna `event_id`, `control_version` e `owner_epoch_id`. Cada testemunha
  cadastral das revisões 2 até o fim da cadeia tem um único epoch responsável.
  Epochs de notas sem novos controles mantêm suas provas sem assumir testemunhas.
  Os 45 pares de auditoria, seus 12 meses por fato e observações antigas preservam
  os marcos originais, assim como os 180 dias de conteúdo.

  A revisão preserva tabelas, dados, domínio, ports, casos de uso, modelos,
  produtores, CLI e HTTP. O downgrade recusa históricos com múltiplos cortes de
  encaminhamento antes do DDL, inclusive após cadastro retirado. Históricos
  compatíveis de um único corte da 0067 podem voltar, incluindo as revisões de
  controle 3, 4, 5, 9 e 12 comprovadas, lidos ou não lidos, avisos plurais ou
  tardios, assunção por outro membro, notas e observações antigas de auditoria.

  O gate `593fb28` foi publicado e confirmado. Foram executados e aprovados 39 testes
  distintos, sem skips, com 38 críticos e um complementar de captura. Dez provas
  de arquitetura da US55 foram reutilizadas sem nova execução ou contagem. Ruff e
  formato cobriram 1.105 arquivos, mypy 1.036 e 131 dependências foram verificadas.
  Head em dev e teste 0068, Alembic sem novas operações, API fria com HTTP 200 em
  `/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura das cinco
  CLIs e resolução fria de 472 FKs combinadas e 398 isoladas passaram. A documentação
  T520 registra 520 de 522 tarefas e 1.226 obrigações, com 508 requisitos funcionais,
  420 aceites e 298 critérios de sucesso. As US1–55 estão concluídas. T521,
  convergência, e T522, fechamento, estão pendentes. O IMP-017 permanece parcial.
  D04, conservação fiscal, reservas específicas, backups externos, frontend e
  IMP-018/G1 mantêm seus limites. O gate não certifica produção ou CI.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-history-cuts.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md).


  Fechamento US56: convergência `b50150d` publicada e confirmada; T521–522 concluídas,
  US1–56fechadas/522tarefas/1226obrigações. Gate39executados e dez de arquiteturaUS55
  reutilizados, sem nova suíte para docs/fecho. Próximo técnico H/N-only sem nova
  Message após corte completo, com própria Spec Kit. Mesmos180dias/12meses; nenhuma
  nova política, mapa pessoal, autoridade, provedor ou fase. IMP017parcial e
  conservação específica/backups/cópiasexternas/frontend/018G1 continuam pendentes.


- BASE-257 (escopo US57). ApósUS56fechada4b2d880, retirar novo encaminhamento manual
  e avisos sem nova Message/nota depois de corte completo com conteúdo comprovado.
  Aplicar180dias da atividade própria e12meses da auditoria por fato; total de
  mensagens pode repetir quando atendimento avança para novo corte completo.
  Ausência de conteúdo nunca autoriza por si só; provas inteiras/currentwhole,
  idempotência, processo/contagens, dono único/cadastro/auditoria e manutenção são
  obrigatórios. Não forçar nota nem alterar autoridade/PII/contratos de despacho/IA/
  conservação específica/backups/FE/018G1. SpecKitantescódigo;1248obrigações/16checkPASS,
  sem decisão essencial aberta no recorte. Primeiro lote sem corte anterior fora.

- BASE-258 (implementação US57). Core `89d5c2d` e revisão Alembic
  `0069_handoff_zero_msg_cuts`, sucessora da 0068. Um novo corte com encaminhamento
  manual e avisos pode ter zero mensagens após um primeiro corte positivo e
  comprovado. A prova exige fonte integral, impedimentos satisfeitos e recibo
  terminal próprio. Os testes incluem um e dois cortes sem nova mensagem, seguidos
  de corte positivo. A operação não cria conteúdo artificial. Os 180 dias, os 12
  meses por fato e o epoch responsável por cada testemunha permanecem.

  O domínio aceita zero como inteiro estrito, e o snapshot tem um booleano em
  memória para indicar conteúdo de encaminhamento. A seleção usa presença de mensagens
  ou trabalho H/N com corte anterior como filtro preliminar; a elegibilidade continua
  na prova SQL integral. Duas unicidades dos
  epochs vivos e opacos passam a usar sequência e revisão de controle. Assim,
  sequência igual com controle avançado continua a identificar outro corte. O
  `CHECK` de contagem admite zero. Quatro funções mantêm OIDs e cópias exatas
  `handoff_zero_0068_*`. Quatro arquivos de runtime são ajustados, sem nova tabela,
  coluna, helper SQL, método de port, produtor, CLI ou HTTP. O downgrade recusa
  corte zero ou sequência duplicada antes do DDL e preserva múltiplos cortes
  positivos compatíveis da 0068 e legados compatíveis da 0067.

  Gate `d2a91af` publicado e confirmado. Foram executados e aprovados 57 testes
  distintos, sem skips, com 19 unitários, 28 de PostgreSQL/HTTP e manutenção e
  dez de arquitetura. São 44 críticos e 13 complementares, com arquitetura
  executada neste gate. Ruff e formato cobriram 1.109 arquivos, mypy 1.039 e 131
  dependências foram verificadas. Head em dev e teste 0069, checagem do Alembic
  sem operações, API fria com HTTP 200 em `/health`, `/ready` e `/openapi.json`,
  ajuda e status somente leitura das cinco CLIs e resolução fria de 472 FKs
  combinadas e 398 isoladas passaram. A documentação T530 registra 530 de 532
  tarefas e 1.248 obrigações, com 516 requisitos funcionais, 428 aceites e 304
  critérios de sucesso. As US1–56 estão concluídas. T531, convergência, e T532,
  fechamento, estão pendentes. O IMP-017 permanece parcial. D04, conservação fiscal
  e financeira, reservas específicas, backups, cópias externas, frontend e
  IMP-018/G1 mantêm seus limites. Contratos de destinatário e replay de despachos
  e de efeitos de IA permanecem. O gate não certifica produção ou CI.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-zero-message-cuts.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md).


  Fechamento US57: convergência `3329844` publicada e confirmada; T531–532concluídas,
  US1–57fechadas/532tarefas/1248obrigações. Gate57executadosPASS0skip reutilizado para
  texto. Próximo conteúdo de conversa com turno cancelled/context_changed minimizado
  30dias/sem efeitos, cadastro/receiptScope/replay preservados; própria Spec Kit.
  D04/conservaçãoespecífica/backups/cópiasexternas/FE/018G1/dispatchTo mantidos,
  nenhum novo dado, prazo, autoridade ou produção certificada.


- BASE-259 (escopo US58). ApósUS57fechadaaf1fe6a, admitir conteúdo180dias de conversa
  encerrada com todas as tentativas pertinentes cancelled/context_changed, sem efeito
  gerado e cópiasinput/result minimizadas emseusmarcos30dias. Prova própria/gatilho/
  trabalho concluído/clocks explícitos/sem futuro/hold-reserva-export protegidos.
  Não impor tetoRootClose+180 para minimização tardia; não apagar recibo, recriar
  origem ou repetir efeito. Cadastro/receiptScope/auditoria/turnos fora do escopo/
  replay-destinatário de despacho e demais contratos preservados. SpecKitantescódigo,
  1270obrigações/16checkPASS; semdecisãoessencial deD04/política, sem dadoPII/fase nova.

- BASE-260 (implementação US58). Core `bbed6eb` e revisão Alembic
  `0070_cancelled_turn_content`, sucessora da 0069. A retirada de mensagens e cópias
  da inbox após 180 dias exige conversa fechada e prova de toda captura pertinente.
  A origem admitida é turno `cancelled` por `context_changed`, com os dois marcos
  de 30 dias de minimização, outbox piloto própria cancelada e ausência de efeitos
  de atendimento. O relógio explícito permite minimização tardia, como a prova
  dos dias 200 e 201. Raiz, contato, identidade, turno, escopo de recibo, outbox
  técnica e replay são preservados. A retirada cadastral continua protegida.

  Três funções preservam OIDs e cópias `turn_capture_0069_*`. A prova usa um helper
  de cancelamento estrutural sem ciclo com prontidão, fonte ou conclusão de epoch.
  A FK do gatilho passa da mensagem para sua chave de identidade escopada, com
  nova unicidade e dois triggers. Novas capturas bloqueiam a chave, exigem a
  mensagem viva e `READ COMMITTED`. A preparação usa esse isolamento antes da
  primeira consulta e a finalização em `REPEATABLE READ` permanece. O downgrade
  recusa turno sem mensagem original ou chave disponível antes do DDL. Legado
  compatível com mensagem viva pode voltar à 0069.

  Gate `274828b` publicado e confirmado. Foram executados 43 testes distintos,
  todos aprovados sem skips, com 26 de PostgreSQL/Chroma/worker/HTTP, dois de
  manutenção da própria revisão, cinco regressões PostgreSQL e dez de arquitetura.
  O complemento teve 15 casos em 68,98 s. A entrada foi por `Repository` e
  `InboxWorker`, com runtime, embeddings e gateway simulados. Login JWT, GET e
  revogação HTTP foram reais e locais. O retry com leitura atual observou a
  ausência da mensagem antiga e seguiu `handoff` por `no_trusted_sources`, sem
  nova chamada ao modelo. Nenhuma resposta foi produzida nesse retry.

  Ruff e formato cobriram 1.129 arquivos, mypy 1.041 e 131 dependências foram
  verificadas. Dev e teste no head 0070, Alembic sem operações, HTTP 200 em
  `/health`, `/ready` e `/openapi.json` e cinco CLIs em ajuda e status somente
  leitura passaram. A resolução fria passou para 472 FKs combinadas, 398 da
  composição isolada de conhecimento, 557 do worker completo e 18 FKs próprias
  de `AgentTurn` em cada composição `pilot_agents`, `worker` e `turn_retention`.
  Na verificação global isolada, `pilot_agents` precisa registrar
  `file_identity_keys` para `files` e `knowledge_original_retirements`, e
  `turn_retention` precisa registrar `contact_erasures` para a chave de mensagem
  opaca. Essas lacunas auxiliares ficam para investigação via Spec Kit.

  A documentação T540 registra 540 de 542 tarefas e 1.270 obrigações, com 524
  requisitos funcionais, 436 aceites e 310 critérios de sucesso. As US1–57 estão
  concluídas. T541, convergência, e T542, fechamento, estão pendentes. O IMP-017
  permanece parcial. D04, conservação fiscal e financeira, reservas específicas,
  backups, cópias externas, frontend, IMP-018/G1 e destinatário de despacho mantêm
  seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/cancelled-turn-conversation-content.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us58t539--complemento-único-e-gate-26112026).


  FechamentoUS58: convergência `258d98f` publicada e confirmada;542/542tarefas e
  US1–58fechadas/1270obrigações. Gate43PASSzero skips reutilizado para texto. Próximo
  cadastro após turno cancelado/minimizado, preservando recibo/replay sem os antigos
  vínculos, e completude dos registros frios via próprioSpecKit. IMP017parcial,
  semnova política/PII/prazo/autoridade/fornecedor/produção ou fase comercial.


- BASE-261 (escopo US59). Após US58 fechada em `f58dd68`, admitir retirada cadastral
  apenas com conteúdo retirado e coorte inteira cancelled/context_changed sem efeitos
  e com as duas minimizações comprovadas. Mesmos180dias/atividade e impedimentos;
  manter mesma evidência técnica retirando vínculos com os cadastros, sem novoPII,
  hash/mapa/prazo. Replay antigo não recria dados; novo inbound legítimo tem contexto
  independente. Consulta operacional não fabrica agregado nem oferece novo endpoint
  de recibo desvinculado. Impedimentos ativos/overdue protegem; liberados e auditoria
  permanecem. Inicialização local independente exige dependências reais completas;
  registro frio global parcial observado no gateUS58 será tratado em desenho próprio.
  Plano congelará ABI/transição/mapper/filtros/guards/manutenção antes código. D04,
  fiscal/financeiro/reservaespecífica, backup/cópiasexternas/FE/018G1/dispatchTo mantidos;
  nenhumfornecedor real/descarte externo/produção. Spec532FR/444AC/316SC=1292,
  542tarefas históricas e checklist16PASS; próxima plan/tasks/analyze.

- BASE-262 (implementação US59). Core `c273ce2` e revisão Alembic
  `0071_cancelled_turn_erasure`, sucessora da 0070. Após retirar o conteúdo, a
  retirada cadastral exige toda a coorte `cancelled` por `context_changed`, as duas
  minimizações de 30 dias e nenhuma consequência de atendimento. Os 180 dias
  continuam a contar da atividade pertinente. Preservam-se reservas, exportação,
  holds e outras proteções. Corte tardio com prova nos dias 200 e 201 mantém o
  prazo original.

  Contato, identidade e conversa saem. O turno guarda a mesma linha, ID, versões,
  marcas e uso. Só `conversation_id` se torna nulo e as chaves de conversa e
  contato saem de `receipt_scope`, que passa de dez para oito no ramo opaco. A
  outbox segue o remapeamento da 0050. `ContactErasure` conserva 14 campos. A FK
  tripla da 0070 permanece e uma FK estável por tenant e chave de mensagem
  preserva o gatilho. Dois `CHECKs` distinguem os ramos. A prova não tem ciclos
  com a retirada e aceita seu estado pendente legítimo e a conclusão durável.
  O mapper recusa turno opaco e o repositório filtra as leituras vivas, com GET
  HTTP 404 e listagem sem esses turnos.

  Replay administrativo de hold liberado usa o port somente após `Denied` no
  caminho vivo. Com prova da retirada completa, devolve o fato e o ator
  originais, sem nova auditoria. Divergência produz `Conflict`, e novo hold
  para turno opaco é recusado. O guard usa `NOWAIT` no pai antes de filtrar
  raiz, preserva atualizações compatíveis, veda exclusão e exige `READ COMMITTED`
  antes da leitura do `TRUNCATE`, que recusa qualquer histórico. Seis funções
  preservam OIDs e cópias `turn_erasure_0070_*`, com dois helpers e dois novos
  triggers. O downgrade recusa turno opaco antes do DDL e admite turno vivo
  com mensagem presente ou já retirada pela 0070.

  `composition/persistence_models.py` extrai os imports explícitos e
  `MODEL_MODULES` de Alembic `env.py`. Preserva o metadata e resolve as lacunas
  globais identificadas no gate da US58. Cada processo isolado de `pilot_agents`,
  `worker` e `turn_retention` resolveu 570 FKs de 87 tabelas. O registro foi
  importado com `Settings.__init__` e `socket.connect` proibidos e sem importar
  `pousada.main`. A resolução fria combinada foi de 474 FKs, e a de conhecimento
  isolada, 400.

  Gate `c111846` confirmado. Foram executados e aprovados 42 testes distintos,
  sem skips, com 21 cenários principais em PostgreSQL/Chroma/worker/HTTP, quatro
  de manutenção própria, sete regressões PostgreSQL e dez de arquitetura. O
  complemento executou 17 casos em 95,47 s. A entrada usou `Repository` e
  `InboxWorker`, com runtime, embeddings e gateway simulados. Login JWT, GET e
  revogação HTTP foram reais e locais. Ruff e formato cobriram 1.133 arquivos,
  mypy 1.044 e 131 dependências foram verificadas. Head em dev e teste 0071,
  Alembic sem operações, API fria com três HTTP 200 e ajuda e status somente
  leitura de cinco CLIs passaram.

  A documentação T550 registra 550 de 552 tarefas e 1.292 obrigações, com 532
  requisitos funcionais, 444 aceites e 316 critérios de sucesso. As US1–58 estão
  concluídas. T551, convergência, e T552, fechamento, estão pendentes. O IMP-017
  permanece parcial. D04, conservação fiscal e financeira, reservas específicas,
  backups, cópias externas, frontend, IMP-018/G1 e destinatário de despacho mantêm
  seus limites. A prova é local, com os transportes de provedor simulados.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/cancelled-turn-contact-erasure.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us59t549--complemento-único-e-gate-26112026).


  FechamentoUS59: convergência `f62ebb2` publicada/confirmada;552/552tarefas/US1–59
  fechadas/1292obrigações. Gate42PASSzero skips reutilizado para texto. Próximo
  conteúdo de replyautomáticaentregue/lida sempedido/H, RootCI/callbackTo preservados,
  própriaSpecKit antescódigo. Registryfull570/87tables resolvido semSettings-I-O-main;
  nenhuma novaPII/política/prazo/autoridade/fornecedor/produção oufase comercial.


- BASE-263 (escopo US60). Após US59 fechada `ecd4547`, admitir conteúdo de respostas
  automáticas entregues ou lidas, com entrada/resultado minimizados30dias e180dias
  da atividade pertinente, sem pedido ou encaminhamento. Agrupar modelo, política e
  disponibilidade somente de leitura: o código atual lê ocupação, retorna observação
  transitória e usa o mesmo transporte, sem reservar, criar pedido ou operação. A
  classificação imutável distingue famílias depois da minimização. Toda origem e
  confirmação precisa ser própria; nenhum autor humano fictício por reutilizar um
  formato técnico. Preservar identidade/prova/estado registrado da entrega na consulta
  atual sem reconstruir texto, cobertura integral, impedimentos e recuperação. Cadastro
  e CI permanecem para validar To; CER de despachos, D04, fiscal/financeiro/reserva
  específica, auditoria sem prova, backups/cópias externas/FE/018G1 continuam fora.
  Próprio plano define prova, reader e manutenção antescódigo, sem campoPII/hash/mapa
  novo ou liberação comercial. Spec540FR/452AC/322SC=1314/checklist16PASS/552históricas.

- BASE-264 (implementação US60). Core `fb97501` e revisão Alembic
  `0072_agent_reply_content`, sucessora da 0071. Admite respostas automáticas
  `model_reply`, `policy_reply` e `model_availability` somente leitura, com
  entrega ou leitura comprovada, sem pedido, encaminhamento ou outro efeito.
  Entrada e resultado precisam estar minimizados nos dois marcos de 30 dias.
  Os 180 dias partem da atividade comprovada de negócio e transporte. Aceitação
  sem prova terminal e efeitos incertos preservam o conteúdo.

  A transação remove as mensagens de entrada e saída e o despacho, sela a inbox
  e conserva turno, escopo, raiz, contato, identidade, recibos, chaves e epoch.
  A FK de saída usa a chave de mensagem escopada. O guard bloqueia a chave antes
  de confirmar uma nova atribuição com mensagem viva. A finalização em
  `REPEATABLE READ` permanece. Quatro funções preservam OIDs e cópias
  `reply_content_0071_*`, com três helpers e um trigger de saída. Provas históricas
  independem de holds e configuração atuais. Um hold novo protege nova retirada.

  Os aliases neutros reutilizam o recibo de dez campos e preservam a autoria do
  agente sem membro fictício. O reader usa o instante `as_of` do relógio do caso
  de uso e a prova concluída para mostrar estado real de entrega sem fabricar
  mensagem. O JWT atual e o destinatário continuam validados. Cadastro e identidade
  permanecem para comprovar `To` em callbacks. Retirada cadastral e a questão de
  `To` após essa retirada seguem fora do recorte.

  Gate `87be706` confirmado. Foram executados e aprovados 41 testes distintos,
  sem skips, com 25 críticos (22 de PostgreSQL/Chroma/worker, callback normalizado
  e HTTP JWT, mais três de manutenção própria) e 16 complementares (seis PostgreSQL
  de finalização e dez de arquitetura). Callbacks automáticos foram exercitados por
  `NormalizedUpdate` no port. A manutenção da trilha humana usou HTTP sintético
  do SDK e HMAC real. Modelo, embeddings e gateway foram simulados. PostgreSQL,
  Chroma, worker, controles e JWT foram reais e locais. Os ajustes foram de
  expectativa e helpers de teste, sem correção SQL funcional após o upgrade.

  Ruff e formato cobriram 1.136 arquivos, mypy 1.046 e 131 dependências foram
  verificadas. Head em dev e teste 0072, Alembic sem operações, API fria com três
  HTTP 200, cinco CLIs em ajuda e status somente leitura e resolução fria de 474 FKs
  combinadas, 400 de conhecimento e 570 em cada uma das três composições isoladas
  passaram. T560 registra 560 de 562 tarefas e 1.314 obrigações. As US1–59 estão
  concluídas naquele marco. Convergência `e935d46` publicada/confirmada e fechamento
  da US60 concluídos:562/562tarefas/US1–60 no escopo especificado. O IMP-017 permanece
  parcial. D04, conservação fiscal e financeira, reservas específicas,
  backups, cópias externas, frontend e IMP-018/G1 mantêm seus limites. A prova
  local não certifica fornecedor, produção ou CI remota.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/agent-reply-conversation-content.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us60t559--gate-complementar-fechado).


- BASE-265 (escopo US61). Após US60fechada `b96fb9f`, agrupar conteúdo de respostas
  automáticas de modelo/política/disponibilidade só de leitura sempedido/H, com
  cancelamento definitivo antes do envio, rejeição síncrona definitiva ou falha/
  cancelamento confirmado por transporte. Aplicar30/180aprovados, sem inferir que
  erro genérico/timeout/5xx/ausênciaSIDsignifica que não enviou. Distinguir resultado
  e presença/ausência real deconfirmação seminventarID, autoria humana, PII/hash/mapa.
  Cobertura integral antesalteração/atomicidade/recuperação/consulta eautoridade atual/
  replaysemefeitos/callbackorigemTo/holdsnovo-vsproofhistórica/Downcompatpreservados.
  Cadastrocontinua; CER/ToapósCER, D04, fiscalfinanceiro/reservasespecíficas/backups/
  cópiasexternas/FE/018G1 não são resolvidos por este bloco. Próprios plan/tasks/analyze
  antes0073/código, semABI congelada.548FR/460AC/328SC=1336obrigações/checklist16PASS.

- BASE-266 (implementação US61). A revisão `0073_agent_reply_terminal`, sucessora
  da 0072, admite cancelamento antes do POST, rejeição tipada definitiva, falha
  e cancelamento por callback canônico nas três famílias automáticas da US60.
  Mantém os marcos de 30 e 180 dias e a prova de coorte completa. A retirada
  atômica remove duas mensagens e o despacho e sela a inbox. O recibo existente
  admite nulo para SID e estado do provedor conforme o desfecho observado.
  Aposentada a chave de despacho, seu SID fica imutável. A consulta usa o
  relógio atual e devolve a situação preservada, inclusive sem confirmação de
  provedor no cancelamento pré-envio. Cadastro, turno, escopo, replays,
  validação de `To` e proteções da retirada cadastral continuam regidos pela
  política existente.

  O core `98b2e0e` e o gate `51e4268` foram publicados e confirmados.
  Passaram 36 testes distintos, sem skips, com 20 críticos (15 de integração e
  cinco de migração) e 16 complementares (seis de integração e dez de arquitetura).
  Ruff e formato cobriram 1.139 arquivos, mypy 1.048 e 131 dependências foram
  verificadas. Dev e teste estão no head 0073. O Alembic ficou sem operações
  pendentes. Os três endpoints de diagnóstico da API e cinco CLIs em ajuda e
  status somente leitura passaram. As composições frias resolveram 474 FKs
  combinadas, 400 de conhecimento e 570 em cada um dos três processos isolados.
  Modelo, embeddings e gateway foram simulados. PostgreSQL, Chroma, worker,
  controles e JWT foram reais e locais. A validação não inclui produção,
  fornecedor real ou CI remota. A US61 convergiu em `6570248` e está fechada
  e o IMP-017 permanece parcial. D04, conservação fiscal e financeira, reservas
  específicas, backups, cópias externas, frontend e IMP-018/G1 mantêm seus limites.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/agent-reply-terminal-content.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us61t569--complemento-e-gate-fechado).


- BASE-267 (escopo US62). ApósUS61fechada `485dcd0`, agrupar auditorias próprias de
  minimização e criação/liberação de impedimento deTcancelado porcontext_changed
  semefeitos e jádesvinculadoUS59. Aplicar12meses UTCdeCadaFato aprovados, não data
  deER/liberação/limpeza; cadaetapacomorigemprópria. Distinguir origem reconhecida
  para proteger auditoria de término comprovado para retirada. Nãoinventar pessoa
  paraoperador nem depender deAuditirmã/CurrentRole ourecontagemCERP. PreservarT/H/
  I/O/K/E/CER/replay/autoridadeatual/holds/atomicidade/Downcompat, semnovoPII/hash/mapa/
  campo/port/permissão. Demaiscausas/efeitos/auditorias semprova, D04/conservação
  específica/backups-cópiasexternas/FE/018G1/ToapósCER mantidos. Próprio plan/tasks/
  analyze antes0074/código, nenhumaABI congelada.556FR468AC334SC=1358/checklist16PASS.

- BASE-268 (implementação US62). A revisão `0074_turn_audit_retention` inclui
  a minimização de turno e a criação e liberação de seu impedimento na retenção
  de auditoria existente. Conta 12 meses de calendário UTC desde cada fato.
  Reconhece origem canônica com a própria auditoria e os fatos persistidos do
  turno ou impedimento. Admite retirada com o recibo cadastral completo, no
  relógio da avaliação, e preserva impedimentos ativos. Turno, escopo, recibo
  cadastral e replay administrativo permanecem. A revisão altera só funções
  SQL e amplia de 45 para 48 os pares aceitos.

  Core `f5a708c` e gate `3da426f` publicados e confirmados. Passaram 18 testes
  distintos executados, sem skips: 16 críticos, incluindo seis de migração, e
  dois de regressão em PostgreSQL. Os dez testes de arquitetura da US61 foram
  reutilizados. O primeiro upgrade passou com o SQL funcional publicado.
  Modelo, embeddings e gateway foram simulados. PostgreSQL, Chroma, worker e
  controles foram reais e locais, com entrada pelo repositório da inbox.
  Convergência e fechamento seguem pendentes. O IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/opaque-turn-audit-retention.md) e
  [verificação](../SDD/specs/017-data-lifecycle/verification.md#us62t578--gate-fechado-com-reutilização-proporcional).


FechamentoUS62: convergência `a23f38f` publicada/confirmada,581/581tarefas/1358obrigações.
18executadosPASS0skip e10arquiteturaUS61reusados; BASE268/head74/limitespreservados.
PróximocadastroNoSIDcancel-rejecttemprópriaSpecKitantescódigo, SIDNN/Toaindaprotegidos.


- BASE-269 (escopo US63). Após US62 fechada `b7e5121`, completar retirada cadastral
  das três famílias de resposta automática sem encaminhamento/pedido/efeitos, apenas
  cancelamento antes do POST ou rejeição definitiva tipada sem SID da US61, com duas
  minimizações30dias e conteúdo180járetirado, coorte inteira comprovada. Conservar
  os mesmos recibos/fatos e remover associações cadastrais sem novo PII/hash/mapa ou
  contexto fictício; replay sem envio/restauração e impedimentos/fatos originais.
  SIDNN e callbackTo após cadastro permanecem protegidos pela decisão pendente;
  D04/conservação específica/backups/cópiasexternas/FE/018G1 idem. Plan/tasks/analyze
  próprios antescódigo, sem ABI0075 congelada ou nova decisão de prazo/permissão.
  564FR476AC340SC=1380obrigações/checklist16PASS/581tarefas históricas concluídas.

- BASE-270 (implementação US63). A revisão `0075_no_sid_reply_erasure` estende
  o retentor cadastral a cancelamento antes do envio e rejeição definitiva sem
  SID. Exige prova de toda a coorte, dois marcos de minimização, conteúdo já
  retirado e impedimentos liberados. Conserva os recibos e seus fatos técnicos,
  a auditoria original de enfileiramento e o replay sem envio. Os casos com SID
  e a validação de `To` ficam fora do recorte.

  O core `15da9ae` passou em 23 testes críticos e o gate T588 em 27 testes
  complementares. Ruff e formato cobriram 1.145 arquivos e mypy 1.052. Dev
  chegou ao head 0075 sem operações Alembic pendentes. Os três endpoints de
  diagnóstico e cinco CLIs em modo somente leitura passaram. A evidência de
  integração é local. O core simulou modelo, embeddings e gateway. A US63
  convergiu em `574c140` e está fechada. O IMP-017 permanece parcial.
  [Contrato](../SDD/specs/017-data-lifecycle/contracts/no-sid-reply-erasure.md) e
  [aceite do IMP-017](../SDD/specs/017-data-lifecycle/aceite-roadmap.md).

## Decisões de 27/11/2026 para a IMP-017

O responsável aprovou o reconhecimento sem efeitos do aviso assinado relativo a um envio já encerrado e identificável após a retirada do telefone. Escolheu uma FAQ operacional versionada para a prova de descarte. Para registros e documentos fiscais, financeiros e de reservas, decidiu pela preservação integral enquanto a política definitiva aguarda decisão futura. [Política operacional](DATA_POLICY.md#aplicação-ao-piloto).

## Preparação do front-end — 28/11/2026

Por decisão do responsável, o painel será criado em outro repositório com React, Vite,
TypeScript e TanStack Query para o estado das chamadas de API. Haverá camadas exclusivas
`api/`, `pages/` e `components/`. Cada página e componente terá ao menos um hook `.ts`
com sua lógica e uma UI `.tsx` que consome o próprio hook, em uma adaptação de MVVM a React.

O pacote `front-end-init/` reúne o documento de decisões e cópias de consulta do domínio,
SDD e materiais visuais. O cliente HTTP centralizado e os hooks de queries/mutations ficam
na camada de API; o hook local prepara o modelo de apresentação e as ações da UI.
O contrato JWT Bearer sem refresh permanece o do backend. Biblioteca visual, CSS, roteador
e ferramentas complementares ainda serão escolhidos no novo projeto.

Este marco é documental: não implementa FE-001, não conclui IMP-017/018 ou G1 e não
executa deploy. A cópia de SDD preserva o histórico do backend, sem impor sua stack ao React.
