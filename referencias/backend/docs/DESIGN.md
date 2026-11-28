# Design técnico do backend

## 1. Princípio central: simplicidade e minimalismo

**O código deve ser o mais simples e minimalista possível.** Priorizar leitura direta, tipos claros e dependências explícitas, mantendo os limites arquiteturais aprovados.

- Implementar o comportamento necessário com a menor quantidade de código e abstrações que o represente com clareza.
- Criar arquivos, classes, contratos e dependências conforme uma necessidade concreta.
- Usar composição explícita, contratos pequenos e implementações fáceis de localizar.
- Manter as pastas das camadas e dos casos de uso separadas, conforme a estrutura aprovada.
- Compartilhar Commands e Queries entre controllers e casos de uso, evitando contratos e validações de entrada duplicados.
- Escrever funções e classes específicas; introduzir generalizações quando o problema real as justificar.
- Concentrar testes nas regras de negócio, nos casos de uso e nas garantias das integrações.

Essas diretrizes se aplicam a todo o documento. A estrutura indica onde cada responsabilidade pertence; os arquivos surgem conforme a implementação, sem gerar pastas vazias, repositórios genéricos, frameworks próprios ou classes base para todas as entidades.

Agregados principais expõem `create(...)` para criar um estado inicial válido e
`reconstitute(...)` para reconstruir os valores persistidos. Ambos têm assinaturas
explícitas e tipadas; invariantes comuns ficam no domínio, sem validações duplicadas.
Casos de uso chamam `create`; mappers `to_domain` na infraestrutura convertem o model
SQLAlchemy para valores puros e chamam `reconstitute`. Reconstituição preserva IDs,
datas e estado, sem gerar novos IDs, horários ou efeitos. O domínio permanece
independente do ORM. BASE-076 foi aplicado às24 entidades nucleares existentes após
IMP-010-A. Transições existentes usam `replace(current, ...)` com invariantes; não
tratam um estado atualizado como criação ou restauração. O construtor padrão continua
validado e disponível. Métodos especializados como `owner` e defaults version0 continuam
compatíveis. Tipos de valor e campos técnicos exclusivos do ORM não foram ampliados.

Por exemplo, o caso de uso chama `User.create(name, email)`; o mapper tipado restaura:

```python
def user_to_domain(model: UserModel) -> User:
    return User.reconstitute(
        id=model.id,
        name=model.name,
        email=model.email,
        status=UserStatus(model.status),
        email_verified_at=model.email_verified_at,
        auth_subject=model.auth_subject,
        auth_version=model.auth_version,
    )
```

## 2. Estado, fontes e precedência

Versão: 0.11. Especificação técnica de referência para implementação. A arquitetura, os limites dos módulos e a stack base estão definidos. Recomendações operacionais e decisões pendentes estão identificadas explicitamente. O código inclui IMP-007–009, texto/despacho/callbacks de IMP-010-A e a implementação de mídia de IMP-010-B, integrada e revisada com590 testes passando. Reservas e runtime do agente seguem futuros. Nenhuma conta Twilio real ou envio/download externo foi validado.

| Documento | Responsabilidade |
| --- | --- |
| [REQUIREMENTS.md](REQUIREMENTS.md) | Fonte da verdade funcional: requisitos, regras, fluxos, entregas e critérios de aceite. |
| [DESIGN.md](DESIGN.md) | Fonte da verdade técnica: arquitetura, contratos, dependências e estratégias de implementação. |
| [schemas.md](schemas.md) | Modelo lógico de armazenamento, a ser materializado em migrations por entrega. |
| [roadmap.md](roadmap.md) | Pacotes de implementação, dependências e critérios de conclusão; organiza a execução conforme as fontes funcional e técnica. |
| [PRODUCT.md](PRODUCT.md) | Contexto resumido do produto e direção de experiência. |
| [README.md](README.md) | Índice da documentação e identificação dos materiais históricos. |

Mudanças funcionais são registradas em REQUIREMENTS.md; decisões técnicas, neste documento; alterações do modelo lógico, em schemas.md. Um protótipo, prompt ou exemplo de código não altera esses contratos. Em divergências, corrigir os documentos relacionados na mesma mudança, preservando os identificadores RF, RN, CA e DP.

## 3. Produto e entregas

A aplicação nasce como um SaaS multi-tenant. Cada tenant representa uma empresa e pode operar **uma ou mais pousadas desde a primeira entrega**. O primeiro cliente, Magia do Verde, possui uma pousada.

| Entrega | Escopo |
| --- | --- |
| 1 — Piloto operacional | Acesso autenticado, tenant e pousadas, catálogo, WhatsApp, contatos, conversas, documentos, ingestão automática, agente com fontes, intervenção humana, agenda, bloqueios operacionais e reservas manuais com confirmação humana. Personalização da marca e rastreabilidade acompanham essas operações. |
| 2 — Entrada comercial SaaS | Cadastro público, trial, planos, assinatura Stripe e política de direito de uso. |
| Evolução comercial | Instagram, cobranças de hóspedes, conciliação e ferramentas transacionais conforme os requisitos e as políticas aprovadas. A ordem interna ainda será definida. |
| Expansões | Indicadores ampliados, pós-estadia e demais capacidades previstas em REQUIREMENTS.md, respeitando suas exclusões. |

No piloto, o tenant e o proprietário são provisionados administrativamente. O acesso é concedido e auditado como piloto, sem fabricar assinatura ou iniciar trial. A proposta de persistência usa `pilot_access_enabled`, alterável somente pela administração, em conjunto com o estado ativo do tenant. A avaliação de acesso fica centralizada e é revalidada nas operações. A ativação do agente continua explícita. Os registros comerciais futuros não precisam de tabelas ou implementações antecipadas para permitir esse acesso.

A agenda da aplicação é a fonte oficial de disponibilidade inicialmente. Reservas feitas por outros meios devem ser registradas nela. Futuras integrações usam ports e adapters; mudanças nas garantias de disponibilidade ou nas regras de sincronização também exigem evolução dos casos de uso e conciliação.

## 4. Stack e execução

### 4.1. Stack definida

| Responsabilidade | Tecnologia ou decisão |
| --- | --- |
| Linguagem | Python; versão mínima sugerida 3.12, a fixar no pyproject.toml e na imagem de execução. |
| API | FastAPI e Pydantic para os contratos de entrada e saída. |
| Persistência relacional | PostgreSQL, SQLAlchemy e Alembic. |
| Agentes | LangChain e LangGraph, isolados na infraestrutura do módulo agents. |
| Acesso ao modelo | Integração pelo pacote `langchain_openai`, usando `ChatOpenAI`. Provedor, modelo e endpoint serão configuráveis. |
| Orquestração do agente | `create_agent` é a opção inicial de montagem, utilizando ChatOpenAI; sua necessidade será avaliada conforme as tools. Gráficos próprios do LangGraph surgem quando o fluxo exigir. |
| Organização | Monólito modular com Clean Architecture, por domínio. |
| Frontend | Projeto e repositório separados. |
| Ambientes | Desenvolvimento local; implantação posterior em VPS Ubuntu Server. |

`ChatOpenAI` é o adapter do modelo; `create_agent` monta a orquestração. Eles podem ser usados juntos. A escolha da biblioteca não determina o fornecedor do LLM. Um endpoint compatível deve comprovar suporte aos recursos utilizados, especialmente chamadas de ferramentas e respostas estruturadas.

### 4.2. Recomendações para a implementação inicial

Estas são recomendações deste documento, sujeitas a refinamento antes da implementação correspondente:

- I/O assíncrono na API e nos adapters que oferecem suporte adequado, com SQLAlchemy AsyncSession. Extração pesada e SDKs bloqueantes executam fora do event loop da API.
- uv para dependências e lockfile; Ruff para formatação e lint; mypy em modo estrito; pytest para testes.
- ChromaDB como backend vetorial preferencial, conforme o modelo existente; pgvector permanece alternativa. Utilizar um backend ativo, com perfil de embedding explícito.
- Um processo de API e um processo de worker usando o mesmo código. Usar a outbox no PostgreSQL como base durável do processamento inicial, sem exigir um broker adicional.
- Docker Compose para serviços locais e, inicialmente, para operação na VPS. A escolha do proxy HTTPS será feita com a implantação.
- Armazenamento privado de arquivos por port, com adapter local no desenvolvimento e backend de produção a definir.

As versões exatas das dependências devem ser fixadas e verificadas em conjunto durante o bootstrap do projeto.

## 5. Organização do repositório

```text
backend/
├── README.md
├── docs/
│   ├── README.md
│   ├── REQUIREMENTS.md
│   ├── DESIGN.md
│   ├── schemas.md
│   ├── roadmap.md
│   ├── PRODUCT.md
│   ├── recepcao.html                   # demonstração simulada
│   └── prototype/                     # briefing e revisão históricos
├── src/
│   └── pousada/
│       ├── main.py                    # aplicação e ciclo de vida
│       ├── composition/
│       │   ├── providers.py           # fábricas e composição
│       │   ├── identity.py            # implementações do módulo identity
│       │   └── tenancy.py             # implementações do módulo tenancy
│       ├── shared/
│       │   ├── database.py           # engine e factory de sessões
│       │   ├── domain/                # tipos, DomainError e ports comuns
│       │   ├── application/           # contexto e UseCaseError comum
│       │   ├── presentation/          # HTTP técnico compartilhado
│       │   │   ├── health.py
│       │   │   ├── middleware.py
│       │   │   └── exception_handlers.py
│       │   └── infrastructure/        # settings, worker e logs
│       └── modules/
│           ├── identity/
│           ├── tenancy/
│           ├── catalog/
│           ├── channels/
│           ├── conversations/
│           ├── knowledge/
│           ├── agents/
│           ├── reservations/
│           ├── saas_billing/          # criar na entrega correspondente
│           └── guest_payments/       # criar na entrega correspondente
├── migrations/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── api/
│   └── architecture/
├── scripts/
│   └── seed_pilot.py
├── pyproject.toml
├── uv.lock
├── .env.example
├── Dockerfile
└── compose.yaml
```

A estrutura de código acima é o destino da implementação. As fontes do protótipo atualmente preservadas na raiz e em `.impeccable/` têm ciclo de vida separado e são explicadas no README do repositório.

### 5.1. Estrutura de um módulo

```text
reservations/
├── domain/
│   ├── booking.py
│   ├── availability.py
│   ├── errors.py
│   └── ports/
│       ├── booking_repository.py
│       └── booking_queries.py
├── application/
│   ├── errors.py
│   └── use_cases/
│       ├── create_booking.py
│       ├── confirm_booking.py
│       └── list_bookings.py
├── infrastructure/
│   ├── persistence/
│   │   ├── models.py
│   │   ├── mappers.py
│   │   ├── booking_repository.py
│   │   └── booking_queries.py
└── presentation/
    ├── dto/
    │   ├── create_booking.py
    │   ├── confirm_booking.py
    │   ├── list_bookings.py
    │   └── booking_response.py
    └── router.py
```

Manter `application/use_cases/` e `domain/ports/`; o nível de pastas foi aprovado. Os exemplos indicam responsabilidades, sem obrigar a criar um arquivo para cada classe ou uma camada adicional. Os pacotes usam `__init__.py` sem inicialização de serviços ou reexportações que criem ciclos.

A apresentação de negócio pertence ao seu módulo. A apresentação técnica comum, como health/readiness, correlação HTTP e handlers de exceção, pertence a `shared/presentation/`. `composition/` compõe e registra implementações; providers HTTP ficam na borda. Não existe um pacote `pousada/presentation/` separado dos módulos e de shared.

### 5.2. Limites dos módulos

| Módulo | Responsabilidade e dados principais |
| --- | --- |
| identity | Usuários, autenticação e recuperação de acesso. |
| tenancy | Empresas, pousadas, memberships, permissões, onboarding e marca do tenant. |
| catalog | Acomodações, categorias, serviços, capacidades, características e regras de preço. |
| channels | Conexões, credenciais referenciadas, webhooks e adapters de mensagens. |
| conversations | Contatos, identidades de contato, conversas, mensagens, notas, controle humano e encaminhamentos. |
| knowledge | Arquivos e materiais de conhecimento, documentos, versões, chunks, ingestão, publicação e busca. |
| agents | Configuração/versionamento do agente, execuções, políticas de tools e runtime LangChain/LangGraph. |
| reservations | Solicitações, disponibilidade, alocações, bloqueios e reservas. |
| saas_billing | Planos, trial, assinatura e faturas cobradas da empresa. |
| guest_payments | Conta recebedora, cobranças, tentativas, pagamentos e reembolsos de hóspedes. |

Arquivos de outros módulos usam um contrato público de armazenamento; a responsabilidade sobre sua publicação permanece no módulo proprietário. Auditoria, outbox e consumo são capacidades compartilhadas pequenas, com contratos em `shared/domain/ports/` quando utilizados por vários módulos. Relatórios começam como casos de uso de leitura, sem exigir um módulo adicional.

Módulos se comunicam por casos de uso ou ports públicos tipados. Um módulo não importa routers, models ou adapters de outro. As escritas são feitas pelas operações do módulo proprietário. Consultas que cruzem módulos possuem contrato explícito e preservam autorização. A composição pode compartilhar a mesma sessão em operações que precisem de uma transação comum.

### 5.3. Perfil e catálogo operacional (IMP-007)

O perfil comercial pertence a `tenancy`; categorias, recursos, serviços, preços, políticas
e associações de mídia pertencem a `catalog`. O perfil só pode ser salvo para uma pousada
já provisionada. Nome e fuso horário continuam em `Property`; o perfil guarda descrição,
endereço e horários como texto, telefone, email e site, coordenadas decimais opcionais em
par com até sete casas decimais e fatos `AmenityFact` com estado `available`, `future` ou
`unavailable`. A leitura de um perfil ainda não salvo retorna versão 0 sem criar uma linha.
Salvar atualiza perfil, nome/fuso, versionamento e auditoria na mesma transação,
preservando tenant, ID, slug e status da pousada.

`catalog` diferencia `ResourceType`, `Resource` e `Service`. Ofertas usam os estados
`available`, `future`, `unavailable` e `archived`; nome, descrição e fatos de comodidade
são versionados. Recurso separa capacidade de inventário de limite de hóspedes. O modo
`exclusive` exige capacidade 1; `shared` representa estoque agregado. Base de ocupação,
modo e capacidade têm alteração protegida pela agenda IMP-013; código permanece
imutável. Limite de hóspedes e outros dados descritivos podem ser atualizados. Serviço informa se exige humano para
contratação, agenda e pagamento antecipado, sem executar esses efeitos. Seu recurso de
inventário, quando presente, deve ser compartilhado e pertencer à mesma pousada.

Preços pertencem a uma categoria ou serviço, nunca diretamente a uma unidade. Valores são
inteiros em unidades mínimas da moeda; a consulta informa data, unidade (`night`, `hour`,
`person` ou `booking`) e moeda. As vigências usam `[início, fim)`. Regras publicadas
conflitantes para o mesmo alvo, unidade e moeda são recusadas sob lock do tenant. A
consulta retorna preço fixo ou um estado explícito de orçamento, ausência, ambiguidade ou
indisponibilidade; não seleciona arbitrariamente uma regra. Não calcula total de estadia
nem aplica condições ou prioridades. Políticas são textos com chave, escopo e validade,
sem execução automática de desconto, cobrança ou reserva.

Mídia comercial é uma associação de `catalog` a um arquivo existente de `knowledge`, sem
duplicar bytes. A publicação exige arquivo do mesmo tenant com finalidade
`commercial_media` e estado `ready`, status `draft`, `published` ou `archived`, alvo
compatível quando informado, janela UTC de vigência válida e `is_illustrative` explícito.
Gestores podem revisar rascunhos; os demais membros recebem apenas publicações elegíveis.
O port `PublishedMediaReader` revalida publicação, validade, oferta e estado do arquivo;
ao ler bytes, verifica tamanho e SHA-256 pelo armazenamento privado. Respostas não expõem
URL pública ou `storage_key`, e arquivar a associação preserva arquivo e histórico. O
port `CatalogInventory` permite aos próximos consumidores obter um recurso com lock
transacional. `CatalogPriceReader` e `PublishedMediaReader` são ports tipados de domínio
para consumidores internos autorizados.

As rotas ficam em `/api/v1/tenants/{tenant_id}/properties/{property_id}/profile` e em
`/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog`. Owner/manager gerem os
dados; membros ativos e verificados podem consultá-los. Escritas usam versão esperada,
lock de tenant e auditoria atômica. Esta entrega não insere valores comerciais de exemplo
no seed e não configura valores, taxas ou políticas da pousada. As migrations atuais são
`0009_catalog_core`, `0010_catalog_pricing`, `0011_commercial_media` e
`0012_property_profiles`.

## 6. Dependências e contratos

| Camada | Pode depender de |
| --- | --- |
| domain | Biblioteca padrão e tipos/ports puros de domínio, incluindo os compartilhados necessários. |
| application | Domínio, ports públicos e a exceção `presentation/dto/`. |
| presentation/dto | Pydantic, biblioteca padrão e tipos puros do domínio. |
| presentation | Casos de uso, DTOs e recursos do transporte de entrada. |
| infrastructure | Domínio, seus ports e bibliotecas concretas de persistência, IA e provedores. |
| composition | Fábricas necessárias à composição dos objetos e recursos. |

**Todos os ports são definidos na camada de domínio**, incluindo repositórios, gateways, runtime de IA e armazenamento. A aplicação apenas os consome. Contratos de domínio não importam DTOs, FastAPI, Pydantic, SQLAlchemy ou tipos de SDKs.

Os contratos usam `Protocol`; as implementações declaram explicitamente o contrato como base. Exemplo ilustrativo:

```python
# reservations/domain/ports/booking_repository.py
from typing import Protocol
from uuid import UUID

from ..booking import Booking


class BookingRepository(Protocol):
    async def get(
        self,
        tenant_id: UUID,
        property_id: UUID,
        booking_id: UUID,
    ) -> Booking | None: ...

    async def save(self, booking: Booking) -> None: ...
```

```python
# reservations/infrastructure/persistence/booking_repository.py
from typing import Annotated

from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession

from pousada.shared.database import get_session
from ...domain.ports.booking_repository import BookingRepository


class SqlAlchemyBookingRepository(BookingRepository):
    def __init__(
        self,
        session: Annotated[AsyncSession, Depends(get_session, scope="function")],
    ) -> None:
        self._session = session

    # Implementar explicitamente get e save, com os tipos do contrato.
    # O adapter converte ORM em domínio e não faz commit próprio.
```

O segundo trecho mostra a injeção FastAPI adotada para a implementação de infraestrutura. Esse é o único acesso de infraestrutura a `shared/database.py`, limitado ao provider `get_session`; a construção direta fora de HTTP passa a sessão explicitamente. O adapter implementa todos os métodos do contrato e não faz commit próprio. Não introduzir uma hierarquia genérica de repositórios como requisito.

### 6.1. Commands, Queries e respostas

**A única exceção de dependência da aplicação para a apresentação é `presentation/dto/`.** O controller recebe o mesmo Command ou Query que será passado ao caso de uso. Esse contrato também pode ser construído por um job ou uma tool.

```python
# reservations/application/use_cases/confirm_booking.py
from pousada.shared.application.tenant_context import TenantContext
from ...presentation.dto.confirm_booking import ConfirmBookingCommand
from ...presentation.dto.booking_response import BookingResponse


class ConfirmBooking:
    def __init__(self, bookings: BookingRepository) -> None:
        self._bookings = bookings

    async def execute(
        self,
        command: ConfirmBookingCommand,
        context: TenantContext,
    ) -> BookingResponse:
        # Autorizar, validar, aplicar o domínio e chamar self._bookings.save(...).
        # A transação é controlada pela dependência da requisição HTTP.
        raise NotImplementedError
```

`presentation/dto/` permanece livre de Request, Depends, HTTPException, casos de uso, ORM e clientes externos. Routers importam os casos de uso; DTOs não fazem o caminho inverso. Respostas iguais são compartilhadas em um arquivo específico, evitando duplicação entre operações.

Pydantic valida tipos e estrutura de entrada. As invariantes são protegidas no domínio, inclusive quando os objetos são criados fora da API. Essa garantia não depende de repetir um Command em outra classe com os mesmos campos.

Consultas de leitura podem usar um port específico quando necessário. Ele retorna entidades ou projeções puras tipadas do domínio; o caso de uso monta o DTO. Criar uma projeção somente quando a consulta justificar seu custo, começando pelos tipos existentes.

### 6.1. Erros de domínio e de caso de uso

Cada módulo declara suas violações de invariantes em `domain/errors.py`, derivadas de `shared/domain/errors.DomainError`. Exemplos: identidade sem nome, fuso inválido de uma pousada e estado inconsistente de um token.

Falhas da operação ficam em `application/errors.py`, derivadas de `shared/application/errors.UseCaseError`. Exemplos: AccessDenied, ContextDenied e ProvisioningConflict. Essas classes não conhecem HTTP, FastAPI ou códigos de status. Routers traduzem as falhas esperadas do seu módulo para HTTPException; os handlers técnicos compartilhados tratam as categorias gerais e falhas inesperadas com mensagens seguras.

## 7. Identidade, tenant e pousada

Um usuário pode participar de mais de uma empresa. A aplicação distingue `user_id`, `membership_id`, `tenant_id` e `property_id`; o contato/hóspede não é um usuário do painel.

1. A borda autentica o usuário e resolve seu vínculo ativo com o tenant solicitado.
2. Constrói um TenantContext imutável com tenant, vínculo e permissões autorizadas.
3. O caso de uso valida a ação e o vínculo da pousada ao tenant.
4. Os ports recebem o escopo explicitamente. Toda consulta ou escrita operacional é restrita ao tenant, inclusive jobs, relatórios, anexos e buscas vetoriais.
5. Antes de executar efeitos adiados, o worker revalida as permissões atuais pertinentes; não confia indefinidamente no snapshot de uma requisição.

O tenant é resolvido pelo servidor. Um campo no body, URL, token não verificado ou resposta de LLM não prova autorização. Na entrada de webhooks, a conexão autenticada e previamente cadastrada resolve o tenant. Eventos não resolvidos permanecem em quarentena, acessíveis apenas ao processamento interno.

A pousada é obrigatória para catálogo, inventário e reservas. Conteúdo geral da empresa pode ter `property_id` nulo. Consultas de uma pousada devem incluir o conteúdo geral aplicável e o conteúdo específico autorizado. A experiência de escolher a pousada numa conversa que envolva várias unidades ainda será definida; enquanto houver ambiguidade, o agente pergunta antes de operar.

Fronteira de persistência: FKs compostas com tenant e, quando necessário, pousada, além da validação na aplicação. RLS é uma defesa adicional recomendada, com contexto limitado à transação, role sem BYPASSRLS e testes de pooling; sua adoção exige detalhar os acessos internos dos workers.

A autenticação própria usa Argon2id e JWT stateless HS256 em `Authorization: Bearer`. `POUSADA_JWT_SIGNING_SECRET` exige no mínimo 32 bytes. Validar estritamente issuer, audience, subject, JWT ID, issued-at, not-before, expiration e auth_version. O TTL padrão é 15 minutos, configurável por `POUSADA_ACCESS_TOKEN_TTL_SECONDS`. Logout e recuperação incrementam auth_version atomicamente, revogando todos os JWTs do usuário. Cada request revalida usuário ativo/verificado, auth_version, tenant e permissões atuais no banco; roles do JWT não autorizam operações. Ativação, recuperação e convites usam tokens temporais de uso único persistidos como hash. Ver defaults e justificativas em [DECISIONS.md](DECISIONS.md). A entrega local de links é exclusiva de desenvolvimento e produção usa SMTP TLS. Permissões são por tenant/papel. Login responde com usuário, access_token, token_type bearer e expires_in, além de `Cache-Control: no-store` e `Pragma: no-cache`.

CORS permite somente origens explícitas e o header Authorization, sem credenciais. Não há refresh flow, cookie, CSRF, Origin obrigatório ou tabela de sessões; a migration 0004 remove `sessions` e adiciona `users.auth_version >= 0`. `public_app_url` define a base dos links sem depender de headers recebidos. O vínculo local é credentials.user_id; auth_subject permanece reservado a uma identidade externa futura. Consumo de links revalida estado e horário depois dos locks, com atualização dos objetos já carregados na sessão.

## 8. Persistência, conexão e transações

### 8.1. Ciclo de vida e injeção

`shared/database.py` cria um engine SQLAlchemy e uma factory de sessões por processo no
startup e encerra recursos no shutdown. Cada requisição usa `get_session`: cria uma
`AsyncSession`, inicia a transação, fornece a sessão, faz commit ao concluir, faz rollback
em `BaseException` e sempre fecha. Providers de infraestrutura recebem
`Annotated[AsyncSession, Depends(get_session, scope="function")]`. O cache de dependências do
FastAPI compartilha a mesma sessão durante a requisição; o escopo `function` termina e
confirma a transação antes do envio da resposta.

Casos de uso recebem diretamente repositórios e outros ports. Não abrem transação, não fazem
commit e não dependem de Unit of Work. Repositórios participantes de uma mesma requisição
recebem a sessão compartilhada pelo provider. Cada implementação de adapter declara
explicitamente o Protocol que implementa. Todos os ports ficam em `domain/ports/`; domínio é
100% puro e application só pode depender da exceção aprovada de DTOs compartilhados.
As fábricas/providers em `composition/` constroem as implementações; não há Container genérico.

CLI e worker criam repositórios com uma sessão explícita e delimitam cada operação com
`async with sessions.begin()`. Uma AsyncSession nunca é compartilhada entre tarefas
concorrentes. Hashing de senha executa em thread. Chamadas futuras de LLM e I/O externo longo
ocorrem fora da transação; mudanças relacionais e eventos duráveis correspondentes ficam
atômicos quando aplicável.

### 8.2. Entidades, tipos e migrations

Manter entidades separadas dos models SQLAlchemy, com mappers explícitos. Datas de hospedagem usam `date`; instantes usam datetime com fuso e são armazenados em UTC. As regras de interpretação seguem o fuso configurado na pousada.

Valores financeiros usam unidades mínimas inteiras e moeda explícita. Custos fracionários conhecidos de IA podem usar Decimal. Identificadores usam UUID. Tipos de SDKs e objetos ORM permanecem nos adapters.

Alembic mantém um histórico único para o backend. Criar migrations apenas dos recursos da entrega atual; testes de integração aplicam esse histórico em PostgreSQL. O modelo lógico detalhado está em [schemas.md](schemas.md). Não usar criação automática de tabelas como mecanismo de atualização de produção.

## 9. Agenda e reservas

O IMP-013 implementa a agenda operacional de `reservations`, com um agregado
`ResourceAllocation`, a tabela `resource_allocations` e migration `0020_inventory_agenda`.
Consulta semanal/por período, disponibilidade, manutenção/uso interno, edição/liberação,
histórico e vencimento usam o catálogo por ports públicos na mesma sessão. IMP-014 acrescenta solicitações, reservas/itens e confirmação humana; contratação autônoma
permanece em IMP-023.
BASE-127–130 orientam esse recorte; as [evidências](../SDD/specs/013-inventory-agenda/verification.md)
registram o estado das verificações e da convergência.

Escritas bloqueiam tenant → recurso → alocações, revalidam contexto/relógio e calculam
pico por segmento sobre todas páginas. A leitura bloqueia somente a página de recursos,
revalida contexto e apresenta `evaluated_at`, sem escrever ou garantir reserva de vagas.
FK composta preserva mode/basis; GiST protege exclusivos e soma segmentada protege shared.
O catálogo injeta `InventoryChangeGuard` obrigatório: capacidade exige pico compatível;
modo/base exigem ausência de histórico e de vínculos catalogais incompatíveis. Motivo e
antes/depois são auditados atomicamente. O código do recurso permanece imutável.

As rotas ficam em `/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings`,
com `read_agenda` nos quatro perfis e `manage_agenda` em owner/manager. Pousada inativa
mantém consulta/liberação, sem oferta de novas ocupações. Janela máxima 31 dias locais,
página 10/max 20 recursos e erro 422 acima de 1000 alocações por recurso, sem truncamento.
A rotina específica `python -m pousada.inventory_worker` expira até 128 rows por recurso,
até 32 recursos por ciclo, uma transação por recurso, com status/once/SIGTERM. Leituras
projetam held vencido como expired e escritas tratam vencidos mesmo sem rotina ativa.
O worker de outbox permanece independente.

`reservations` mantém a agenda oficial em `resource_allocations`, compartilhada entre reservas, bloqueios de manutenção, uso interno e bloqueios temporários quando habilitados. Solicitação de reserva, alocação e confirmação são fatos distintos.

### 9.1. Criação ou confirmação manual

Contrato implementado em IMP-014; evidências em
[verification.md](../SDD/specs/014-manual-reservations/verification.md).

O [plano implementado de IMP-014](../SDD/specs/014-manual-reservations/plan.md) detalha aceitação202 de
comandos identificáveis e execução no worker existente. Na API, get_session confirma a
operação/outbox; no handler, sessions.begin confirma reserva/itens/alocações/resultado e
intenção de comunicação juntos.202 não é confirmação comercial. Preparação de mensagem é
fase posterior, pela fila humana do10, com mutex de conversa antes de tenant. Isso evita
inverter a ordem tenant→recursos da agenda. As escolhas BASE131–134 estão implementadas, preservando decisões pendentes de tarifa/pagamento.

1. Validar vínculo, permissão, tenant, pousada e os dados da contratação.
2. Executar a operação na transação da sessão e bloquear o inventário dos recursos envolvidos em ordem estável por ID.
3. Expirar bloqueios vencidos aplicáveis sob o mesmo controle de concorrência.
4. Carregar catálogo e regras vigentes, revalidando capacidade, disponibilidade e preço.
5. Executar as regras do domínio; registrar reserva, itens, alocações, snapshots comerciais e auditoria.
6. Gravar a intenção de confirmação ao cliente na outbox. `get_session` confirma a transação ao final da dependência, antes da resposta HTTP; CLI e worker confirmam ao sair de `sessions.begin()`.
7. O processamento de envio comunica o resultado confirmado. Falha no canal mantém a reserva e gera uma pendência de envio.

O acesso transacional ao recurso de catálogo ocorre por contrato público conectado à mesma sessão. A infraestrutura de reservas não importa o model SQLAlchemy do catálogo.

### 9.2. Concorrência de ocupação

Para recursos exclusivos, usar a restrição de exclusão por recurso/período descrita em schemas.md, além da operação transacional. Hospedagem usa `[check_in, check_out)`; uso por horário, `[início, fim)`. Períodos contíguos podem coexistir.

Para capacidade compartilhada, bloquear a linha do recurso e calcular a soma ocupada em cada segmento de sobreposição. A soma máxima deve respeitar a capacidade. Toda escrita que altera disponibilidade segue a mesma disciplina, inclusive manutenção, mudanças de datas e alterações da capacidade no catálogo.

Bloqueios expirados mudam de estado; a passagem do relógio não altera sozinha o predicado de um índice. Um job periódico auxilia a limpeza e a operação de reserva também trata os vencidos antes de disputar capacidade. Conversão de bloqueio em reserva atualiza a mesma ocupação, sem duplicá-la.

Conflitos retornam erro de negócio tratável. Repetir uma consulta de disponibilidade seguida de INSERT sem garantia transacional não atende RF-046. Alterações e cancelamentos preservam histórico e atualizam a ocupação na mesma transação.

### 9.3. Evidência e fronteiras de IMP-014

As migrations0021–0023 implementam solicitações, reservas/itens/revisões, operações e
comunicações, estendendo a agenda única e as notificações existentes. Owner/manager gerem
reservas; attendant gere solicitações e lê reservas; finance conserva somente read_agenda.
HTTP202 confirma o recebimento durável do comando; GET operations separa o recibo aceito
do estado atual e da falha técnica. Retry técnico conserva comando/chave; recusa comercial
exige novo pedido. Claims são renovados/revalidados após waits e antes do recibo.

Preview não garante vaga. Catálogo por intervalo, participantes, tarifas/políticas e hash
dos termos são revalidados sob tenant→recursos ordenados→reserva/alocações. Quantidade de
inventário não define unidades de faturamento; gestor as declara e o servidor verifica
valores/cobertura/aritmética. Exigência financeira sem prova suportada impede confirmar.
Aceite inbound exige mensagem exata do contato na conversa; manual exige registro explícito.
FK scoped e CHECK mantêm a referência coerente; auditoria guarda aceites/termos antes/depois.

Mudança/cancelamento e substituição/liberação das ocupações são atômicos. /blocks não
administra booking/reserved; consultas e guarda contam reserved, CLI só expira held.
Comunicação posterior usa a fila humana existente, até1600 caracteres e entrega derivada.
Ausência de conversa vira manual_action; failed/uncertain não provoca envio duplicado.
Sem cobrança, ferramenta comercial, envio externo validado ou estado avançado de hospedagem.

## 10. Conversas e intervenção humana

IMP-009 materializa a entrada autenticada de IMP-008 em contatos, identidades, conversas e
mensagens, com consulta de caixa/histórico e operações explícitas de controle. A identidade
comprova apenas a origem autenticada no canal; não comprova identidade civil nem permite
unir contatos por semelhança. Há uma conversa por identidade e nenhuma pousada histórica é
inferida da configuração atual do canal.

O histórico diferencia modo `ai`, `waiting_human` e `human` de status `open`/`closed`.
`control_version` protege assumir, devolver, transferir, encaminhar, encerrar e reabrir.
Cada transição grava evento e auditoria na mesma transação. Notas internas são idempotentes
por chave, entram na sequência do histórico e não avançam `last_message_at` do canal.
Mensagens inbound e notas internas não podem ser despachadas (`can_dispatch == False`).
Texto outbound em estado `queued` é elegível ao dispatcher de IMP-010-A; IMP-010-B
acrescenta a mensagem outbound com uma mídia conforme §14.4.

O mutex por tenant/conversa é implementado em PostgreSQL com uma chave estável
compartilhada. A API usa advisory lock transacional na sessão da requisição, adquirido antes
do lock de tenant e da linha da conversa, e o mantém até commit/rollback. O adaptador
separado do dispatcher usa advisory lock de sessão em conexão dedicada `AUTOCOMMIT`; o pool
é limitado a duas conexões e não mantém uma transação de negócio aberta durante o bloco.
Os dois ports disputam a mesma exclusão entre API e dispatcher. O runtime do agente
permanece futuro; assumir ou devolver não enfileira mensagem externa.

No dispatcher de IMP-010-A, cada intenção automática registra a versão observada e revalida tenant,
permissões, conexão, conversa aberta em modo IA e `control_version` dentro desse mesmo
mutex antes do despacho. Geração do LLM ocorre fora do lock; espera pelo provedor tem
prazo limitado. Confirmar controle humano exige exclusão e commit; intenções de versões
anteriores ficam inelegíveis. Efeitos já iniciados são rastreados e resultados incertos
exigem conciliação, pois rollback local não desfaz envio aceito pelo provedor.

Encaminhar cria no máximo uma pendência ativa por conversa e muda o modo para
`waiting_human`. Mensagens seguintes atualizam a mesma pendência sem repetir a notificação.
Notificações atuais são `in_app`, restritas ao destinatário e marcadas lidas dentro da
aplicação; não enviam email ou WhatsApp. A política de reabertura por tenant pode escolher
`ai` ou `waiting_human`. Na ausência de registro, versão 0 usa `waiting_human`; essa regra
técnica provisória permanece delegada à revisão de DP-014, não à preferência comercial
confirmada do cliente.

## 11. Conhecimento, arquivos e pesquisa

### 11.0. Arquivos privados e marca (IMP-006)

`knowledge` possui `FileRepository`, `FileStorage` e `FileInspector` em `domain/ports/`; tenancy usa o contrato público para validar sua logo. O adapter local grava por UUID fora da árvore pública, diretório0700/arquivos0600, sem seguir symlinks, com publicação atômica. Documentos PDF/DOCX/TXT/Markdown têm limite padrão25MiB; imagens raster estáticas JPEG/PNG/WebP10MiB e logos2MiB, até40MP. Configuração positiva; validação real de conteúdo/MIME e limite ASGI antes do parser, com fechamento de temporários. Não há OCR/ingestão neste incremento.

Owner/manager podem gerir arquivos e marca. Membros ativos verificados podem ler logos do próprio tenant; demais arquivos exigem gestão neste incremento. Upload registra metadados, auditoria e bytes de uso na mesma transação da requisição. Falha imediata compensa o objeto; falha posterior de commit pode deixar órfão, removível pela CLI administrativa após carência padrão24h. Reconciliação verifica banco antes das deleções, preserva objetos recentes/registrados e inclui temporários abandonados. O port deixa disponibilidade e descarte explícitos, sem inferir ausência de registro quando o banco falha.

Marca fornece presets forest/ocean/neutral, cores primary/accent/surface e logo opcional. Texto/fontes/estados semânticos permanecem controlados; contraste mínimo4.5:1 nos pares utilizados. Prévia não grava. Save/reset usam lock do tenant, contexto atual e versão esperada; somente uma escrita concorrente vence. Reset avança versão e remove associação sem apagar bytes. Respostas usam cache privado com tenant/version no ETag. O frontend separado aplica a identidade visual.

### 11.1. Ingestão automática

1. Validar formato, tamanho, permissão e escopo; armazenar o arquivo privado com referência estável.
2. Registrar documento, versão e evento de ingestão na mesma transação relacional. Se o registro falhar após o armazenamento, remover ou reconciliar o arquivo órfão.
3. O worker extrai texto, divide em chunks estáveis e calcula embeddings com perfil explícito.
4. Registrar os vetores no índice autorizado usando IDs estáveis e upsert idempotente.
5. Comprovar a indexação completa antes de marcar a versão como pronta para revisão.
6. Publicar por operação explícita conforme a política de publicação aprovada.

O upload já inicia a geração de embeddings. Indexação e publicação têm estados distintos. Publicação manual é a proposta conservadora para o piloto; eventual publicação automática exige atualizar a política funcional. Formatos e limites finais são tratados em DP-012.

Extração pesada roda fora do processo HTTP. Downloads e uploads são autorizados pelo backend; nomes externos não viram caminhos de filesystem. Uma imagem recebida na conversa não vira conteúdo publicado automaticamente.

#### Contrato de ingestão — IMP-011 implementado

BASE-086–091 definem o recorte técnico. A entrada dedicada de documentos aceita texto
ou combina `Files.upload` com documento/versão/job/outbox na transação da requisição.
O endpoint genérico de arquivos conserva o contrato de006. Perfis completos são
obrigatórios no cadastro, sem escolher modelo/dimensão automaticamente.

A implementação usa Chroma por HTTP e collection calculada por tenant, perfil,
ambiente e geração. O primeiro adapter de embedding usa `OpenAIEmbeddings`, provedor
lógico `openai` e endpoint oficial fixo; modelo/revisão/dimensão/métrica/normalização
são explícitos. Essa escolha técnica não escolhe o LLM do agente.

Os eventos específicos de extração, indexação de até 32 trechos e verificação final
reutilizam a outbox e o worker. Parsing limitado ocorre em subprocesso com timeout e
encerramento; embedding/upsert e conferência do manifesto ocorrem fora de sessão SQL.
Somente a conferência integral de IDs/hashes/perfil pode tornar a versão pronta para
revisão, ainda como rascunho. Índice não recebe texto nem função implícita de embedding.
Cada agregado principal tem `create`/`reconstitute`; mappers restauram o domínio sem
expor SQLAlchemy. O job conserva seu perfil imutável. Perfil retirado continua legível
aos jobs aceitos; perfil desabilitado impede processamento. Repetição equivalente
recupera a versão e o perfil anteriores, sem exigir a seleção atual das settings.

Mutações e liquidações travam o tenant primeiro e revalidam contexto depois do lock.
A API usa a transação de `get_session`; o worker usa transações curtas antes e depois
de I/O. A gravação do arquivo no cadastro conserva o contrato transacional de006 e
a reconciliação de órfãos. Storage de leitura, parser, embedding e Chroma do worker
não mantêm sessão SQL. O autor sair da equipe não invalida um job já aceito pela empresa.

Cada lote assegura o índice em até2s antes do embedding8s e upsert8s; o handler20s e
a lease60s existentes permanecem. Uma reentrega já liquidada confirma um no-op. Retry
reutiliza job/trechos/vetores, incrementa geração e não duplica consumo lógico. Se o
ACK falhar depois de pronto, uma nova conferência confirma o manifesto sem recalcular
embeddings. O estado efetivo considera outbox atual e nunca escreve em GET.

Configuração, implementação e evidência ficam na feature011:739 testes sem skips,
PostgreSQL e Chroma HTTP locais reais. Fornecedor real, publicação e recuperação
continuam separados.

#### Publicação e retirada — IMP-012-A concluído

O checkpoint de domínio/ports e a migration `0018` acrescentam revisão por documento,
`published_at` e jobs específicos de publicação/limpeza. Mappers reconstituem os fatos
persistidos sem gerar IDs ou horários. FKs compostas e CHECKs preservam o escopo dos
alvos/eventos, o cursor de limpeza, as datas e a ausência de ponteiro em documento retirado.
Um índice ativo é único por tenant/ambiente, independentemente do perfil; a migration
recusa legado ambíguo, sem escolher um índice ou backfill de publicação.

O contrato de publicação mantém o manifesto de ingestão e seu hash; a projeção publicada
tem hash próprio que inclui explicitamente o hash base. Jobs seguem `current_event_id`
para progresso efetivo, e a projeção histórica guarda a revisão capturada da operação.
O worker de publicação prepara metadados em lotes de até 32 e confere o manifesto completo
antes de trocar ponteiro/estados na mesma transação SQL. O primeiro índice só avança de
BUILDING por READY para ACTIVE após essa prova; versões prontas de outras fontes não são
publicadas por essa promoção. A versão anterior permanece corrente durante preparação ou
falha da substituição. O perfil persistido do índice é a autoridade; perfil RETIRED pode
servir ao índice ativo e aos jobs aceitos, mas nova ingestão exige ENABLED. DISABLED
impede o processamento. Incompatibilidade com o índice ativo retorna `reindex_required`.

Editar somente metadados cria outra versão e usa o pipeline normal, sem copiar chunks
ou vetores. O comando é um snapshot completo: omissões limpam campos opcionais. A origem
vem da última versão travada, pronta com manifesto e ACK de verificação da geração atual,
e de arquivo privado ready quando aplicável. O número esperado é o da última versão,
distinto do ponteiro publicado. Settings atuais não trocam o perfil dessa origem.

Archive/delete revoga SQL primeiro, cancela logicamente a publicação pendente e enfileira
cleanup; não percorre versões nem cancela eventos pendentes no HTTP. O worker aguarda
claims vetoriais físicos e remove IDs exatos por cursor keyset, até 32 de um par
versão/índice. Callback de escrita obsoleta agenda outra intenção, inclusive após um
cleanup anterior. Readback prova ausência naquele instante; não cancela HTTP remoto.

Retry explícito exige falha terminal efetiva do evento atual e a geração esperada;
preserva o job, os IDs e o progresso, avançando só a geração da tentativa. Cleanup usa
sua revisão de retirada salva, mesmo após outra versão tornar-se corrente. Sucesso SQL
vence perda de ACK; redelivery após falha SQL preserva a falha, sem nova I/O. GET de
estado/histórico apenas projeta fatos e não executa retry ou reparo.

IMP-012-A está concluído e convergido, incluindo publicação/metadata HTTP, retirada/cleanup,
busca, histórico seguro após exclusão e aceites cruzados com logging (942 testes). O estado e os limites
de cada verificação estão em
[verification.md](../SDD/specs/012-knowledge-publication/verification.md).
Reindexação e troca de perfil continuam no recorte 012-B. Contratos detalhados em
[012-knowledge-publication](../SDD/specs/012-knowledge-publication/contracts/publication.md).

#### Reindexação e troca de perfil — IMP-012-B concluído

A fundação publicada em `0631e19` inclui domínio, migration 0019, repositórios,
seleção explícita de SOURCE e prova física por versão/índice. O SOURCE conserva sua
origem e vários eventos de lote; REINDEX usa os chunks imutáveis e gera embeddings
novos com o perfil persistido do destino, em sequência de até 32 registros por evento.
Não copia embeddings nem cria outra publicação lógica. As chamadas externas ocorrem
fora da transação SQL e cada avanço exige readback do lote exato.

A busca combina o sucesso lógico com READY/ACK no índice ativo, permitindo que o
índice histórico da publicação seja diferente. Metadados usam a origem SOURCE e o
índice ativo persistidos; nova ingestão exige perfil configurado compatível com ACTIVE.
Limpeza por índice possui escopo próprio, preservando a mesma versão no índice novo.
A campanha enumera publicações e SOURCE em páginas de até 32, preserva os cursores
e faz a prova final de cobertura por anti-join sob o lock do tenant. Somente a mesma
transação muda o índice anterior de ACTIVE para RETIRING e o alvo de BUILDING para ACTIVE, registra
sucesso e agenda a limpeza do índice anterior; os fatos lógicos de publicação não mudam.
Os comandos HTTP de campanha, versão e limpeza e seus workers estão registrados na
composição principal, com replay antes das checagens de estado atual. Os GETs não
alteram o banco nem acessam Chroma. A validação completa passou 1.182 testes com PostgreSQL/Chroma reais, Ruff,
formatação e mypy; a convergência final não encontrou lacunas. O fechamento foi publicado normalmente na `main`
e o SHA `88139674a35c525c07b525a4b1151a3a630adc83` foi confirmado no remoto. Contratos e evidências em
[012-knowledge-reindex](../SDD/specs/012-knowledge-reindex/verification.md).

### 11.2. Busca para resposta

A aplicação obtém tenant, pousada e filtros obrigatórios do contexto validado. O agente pode sugerir filtros comerciais permitidos, mas não escolhe namespace ou afrouxa restrições.

Consultar o índice ativo com o mesmo perfil de embedding usado na indexação. Combinar a recuperação semântica com metadados; busca lexical complementar pode ser acrescentada conforme sua necessidade. Recuperar os IDs e **revalidar no PostgreSQL tenant, publicação, versão, vigência e escopo antes de entregar texto ao modelo**.

Conteúdo geral da empresa e conteúdo específico da pousada são combinados quando aplicáveis. Conflito de fontes sem precedência definida ou ausência de fonte confiável exige encaminhamento humano. Registrar somente as fontes efetivamente usadas em `run_sources`.

No contrato de012-A, auth usa transação curta e a preparação fecha SQL antes de embedding
e Chroma. A composição específica abre uma nova transação READ ONLY REPEATABLE READ
antes da primeira consulta final. Ports públicos de identity, tenancy e catalog e as
leituras de knowledge compartilham essa snapshot para revalidar identidade/auth_version,
vínculo/piloto, alvos, índice e publicação antes de carregar texto. Esse é o ponto de
decisão; runtime015 revalidará fontes antes de um despacho posterior.

Chroma retorna apenas IDs, metadados e distâncias, até200 candidatos, sem texto ou
embeddings armazenados. Filtros obrigatórios incluem tenant/índice/perfil, searchable,
vigência e escopo; metadados livres são filtrados somente no PostgreSQL. Há até20 fontes
na resposta. Possíveis conflitos são calculados antes desse corte, sem precedência
arbitrária. Se testemunhas não couberem, retorna revisão necessária sem texto; atingir200
sempre informa resultado incompleto, mesmo quando SQL descarta candidatos.

### 11.3. Consistência e retirada

Não há transação única entre arquivos, PostgreSQL e banco vetorial. Na substituição, preparar a nova versão e trocar o ponteiro publicado atomicamente no relacional. No arquivamento/exclusão, revogar primeiro a elegibilidade relacional e depois executar a limpeza vetorial pela outbox.

A revalidação relacional impede uso de vetores residuais. Reindexações usam geração e perfil identificados, sem misturar dimensões ou modelos. Retentativas retomam o trabalho lógico. Exclusão definitiva inclui originais, chunks, vetores e snapshots de acordo com a política de retenção.

## 12. Runtime de agentes e ferramentas

A infraestrutura de `agents` implementa um port como `AgentRuntime` com tipos puros de entrada e saída. O adapter usa os imports reais:

```python
from langchain_openai import ChatOpenAI
from langchain.agents import create_agent
```

Configuração do modelo, mensagens do SDK, prompts, callbacks e montagem LangGraph permanecem nessa camada. O adapter traduz o resultado em tipos do domínio e traduz falhas do fornecedor em erros conhecidos. `create_agent` pode montar o fluxo inicial; grafos próprios, checkpointers e execução durável só entram com uma necessidade explícita. PostgreSQL mantém o histórico e o estado de negócio oficiais.

A configuração inclui provedor/endpoint, nome do modelo, credencial referenciada, timeout, limite de contexto, orçamento de tokens e limites de chamadas/tools. O modelo de embeddings tem perfil próprio e pode usar outro fornecedor. Não assumir que um endpoint compatível suporta todas as capacidades da API OpenAI.

O caso de uso valida ativação, modo da conversa e autorização; obtém histórico e fontes; chama o runtime; registra execução, fontes e consumo; prepara a resposta para o dispatcher. A execução continua independente da sessão do navegador.

Tools são adapters para casos de uso ou contratos públicos dos módulos de negócio. Os argumentos são validados por Commands/Queries compartilhados. Tenant e autorização são injetados pelo servidor; o LLM não pode fornecê-los como autoridade.

No piloto, permitir somente as ações informativas e o registro de solicitação habilitados. Confirmar reserva e cobrar permanecem indisponíveis ao agente. Uma configuração de prompt não concede essas permissões. Eventos e day use seguem as exigências humanas da Magia do Verde, cadastradas como regras do tenant.

Na evolução transacional, cada operação com efeito tem identidade idempotente, parâmetros imutáveis, evidência de intenção, aprovação quando exigida e revalidação antes de executar. Alterar os parâmetros invalida a aprovação. Resultado incerto impede repetir cegamente a operação. Simulações usam um modo explícito e adapters sem efeitos externos reais.

### 12.1. Configuração e simulação implementadas — IMP-015

Um Agent por tenant,versões imutáveis e ativação/pausa auditadas. Configuração pertence ao
perfil owner/manager (manage_agents); editar não troca ativo e simular pausado não reativa.
API em /api/v1/tenants/{tenant_id}/agent. Config guarda preferências e código de perfil,sem
URL/credencial livre do tenant. Servidor exige perfil/provider/model/base_url HTTPS/key
explicitamente configurados; D04 permanece aberta. Model identity usada fica no run.

Simulação persistida usa client_request_key/hash por tenant. Preparação SQL curta grava
running/deadline; busca012 e ChatOpenAI fora de SQL; finalização REPEATABLE READ revalida
claims/piloto/ator/pousada e fontes por port público knowledge na mesma snapshot e grava
recibo/fontes usadas/consumo Decimal juntos. Mesma chave nunca repete geração. Interrupção
projeta uncertain após deadline; falha de finalização não tenta repetir chamada cobrada.

Runtime tem prompt obrigatório de identidade IA/autoridade,fontes como dados não confiáveis,
uma chamada,max_retries0,contexto/saída/tempo limitados e nenhuma tool vinculada. JSON
textual/source IDs são validados; sem fonte/conflito/incomplete não há geração. A validação
não prova semanticamente toda frase do LLM. Simulação não recebe writers de negócio/canal.
GET revalida fontes sem embedding extra; retirada esconde resposta/excerpts e conserva
recorded_status histórico. Custos ausentes continuam desconhecidos,sem tarifa inventada.
Atendimento integrado/dispatcher/controle de conversa estão descritos em12.2; smoke real de modelo fica em018.

### 12.2. Atendimento integrado implementado — IMP-016

Migration0025 separa turnos reais (`agent_turns`) das simulações015. Recebimento e evento
ID-only/controle observado são atômicos. `PilotTurns` executa prepare SQL→busca/modelo sem
SQL/mutex→finish SQL REPEATABLE READ. Marker imutável reserva uma geração; prazo efetivo
respeita configuração e timeout/lease do worker. Redelivery consulta terminal, adia marker
vivo ou concilia marker vencido como uncertain/handoff, sem outra chamada. Retry de finish
repete só SQL com resultado em memória; uso conhecido e efeitos são atômicos, custo desconhecido.

Contexto de serviço é distinto de JWT humano e vem de conversations: tenant/piloto,
pousada/canal/conexão, latest inbound, control_version, horário recebido e histórico público.
Notas ficam fora. Histórico incompleto/media/ambiguidade encaminham. Evento antigo não
recaptura controle após assume/release; inbox recebida antes da última intervenção humana
não ganha autorização por ser materializada depois. Ativação/edição não geram backfill.

Dispatcher conserva mutex pelo gateway e fecha SQL antes de I/O. Guard real é obrigatório:
revalida turno/output/binding/política/contexto e fontes no mesmo snapshot SQL da preparação.
Serialização antes de I/O repete preparação com segurança. Mudança de política incrementa
revision/updated_at de Agent na mesma transação, preservando latest_version/ativo/status;
a espera RR detecta revisão antiga. A prova SQL do manifesto012 correlaciona tenant/job/
publicação/chunk e materializa a validação global dos candidatos limitados, sem amostragem.

Política por tenant guarda até32 serviços/regras, alvo scoped e flag de consulta de agenda.
GET/PUT `/agent/pilot-policy` e GET `/agent/turns[/{id}]` são privados/no-store e exigem
manage_agents. Sem política: revision0, sem defaults PMV. Catálogo de serviço é limitado a64
registros brutos e projeta apenas AVAILABLE, sem preços. JSON de decisão é reply/collect/
availability/handoff, uma chamada sem tools. Fonte/regra sustenta reply; catálogo operacional
pode sustentar coleta/consulta habilitada, nunca texto factual livre sem referência.

RecordAgentRequest preserva contato/conversa, snapshot de preparo e versão humana. Atualiza
apenas request OPEN criado pelo agente; interesse diferente/revisão humana não sobrescreve
nem duplica. Request/link/audit/notify e saída concluem juntos. ReadAgentAvailability usa
locks/sweep013, limite1000 e observação consultiva, sem alterar estoque. Mensagens dessas
ações são templates de servidor; antes do despacho, request/revisão/template ou capacidade
são relidos. Leitores não readquirem mutex externo; escrita usa mutex→tenant→registros.

Handoff cria pendência/event/audit sem ator humano inventado e notificação in_app elegível.
Alvo explícito inválido depois de configurado não vira broadcast; no_recipient é visível.
Aviso fixo SourceKind.HANDOFF só em waiting_human com pendência/trigger/controle atuais;
janela vencida conserva pendência e aviso cancelado. Estado de turno não comprova entrega.
GET não gera modelo e oculta answer/excerpt se a fonte deixou de ser autorizada.

Gate local1732 sem skips, PG17/Chroma1.5.9 reais, transportes de modelo/embedding/gateway
simulados. Isso não comprova fornecedor/conta/implantação reais; D04, D06/DP015 e gates018
continuam próprios. Agente não confirma reserva, aloca capacidade ou cobra.

## 13. API e contrato com o frontend

A API expõe DTOs tipados e OpenAPI para o repositório de frontend. Como convenção inicial recomendada, usar prefixo `/api/v1`, nomes de recursos em inglês e conteúdo de produto em português brasileiro. O domínio não importa HTTPException ou códigos de status.

Retornos HTTP de sucesso usam os objetos nativos `JSONResponse` e `Response` (por exemplo, 204 sem corpo). DTOs Pydantic continuam descrevendo os dados de negócio e o response_model do OpenAPI. O router constrói o DTO público antes de serializá-lo com jsonable_encoder para JSONResponse; uma Response explícita não recebe filtragem automática pelo response_model. Não criar um envelope genérico SuccessResponse/ApiResponse. Health/readiness usam JSONResponse com um dicionário simples, sem HealthResponse próprio.

| Borda proposta | Responsabilidade |
| --- | --- |
| `/api/v1/auth/*` | Acesso, sessão e recuperação, conforme a solução de autenticação. |
| `/api/v1/tenants/{tenant_id}/properties` | Pousadas da empresa autorizada. |
| `/api/v1/tenants/{tenant_id}/channels/*` | Configurar, consultar, reconectar e desconectar WhatsApp/Twilio. |
| `/api/v1/tenants/{tenant_id}/conversations/*` | Caixa e histórico recebidos, controles humanos, notas, notificações e envio autorizado de texto ou uma mídia por mensagem em IMP-010. |
| `/api/v1/tenants/{tenant_id}/knowledge/documents/*` | Upload, versões, revisão, publicação, retirada e histórico de operações. |
| `/api/v1/tenants/{tenant_id}/knowledge/search` | Pesquisa de fontes para gestão/prévia; não gera resposta ao hóspede. |
| `/api/v1/tenants/{tenant_id}/agent/*` | Configuração, simulação, ativação/pausa, política do piloto e recibos de turnos. |
| `/api/v1/tenants/{tenant_id}/properties/{property_id}/resources` | Catálogo da pousada. |
| `/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings` | Agenda, solicitações, reservas e suas operações. |
| `/webhooks/{provider}/*` | Eventos externos autenticados pelo contrato do provedor. |

A tabela define fronteiras, sem fechar todos os métodos ou payloads. Um ID na URL continua sujeito a autorização. Toda listagem tem paginação, ordenação estável e limites de consulta. Operações longas retornam identificador e estado consultável; HTTP 202 pode indicar aceite durável, sem anunciar conclusão.

O contrato012-A, sob `/knowledge/documents/{document_id}`, define POST
`/versions/metadata` (201), POST `/versions/{version_id}/publish` e
`/versions/{version_id}/publish/retry`
(202), GET `/publication` e `/operations`, POST `/archive` e DELETE do documento
(202), e POST `/cleanup/{cleanup_job_id}/retry` (202). O prefixo completo continua
`/api/v1/tenants/{tenant_id}`. Comandos carregam chave idempotente e a revisão/geração
esperada; respostas de estado usam DTOs públicos e erros seguros. Busca é POST
`/knowledge/search`, com sessão curta de auth. Contratos e estado do registro/aceite das
rotas estão na feature012-A; esta relação de métodos não substitui evidência de execução.

Sob `/api/v1/tenants/{tenant_id}`, o IMP-009 implementa consultas GET para
`/conversations`, `/conversations/{id}`, `/conversations/{id}/messages`,
`/conversations/{id}/events`, `/contacts`, `/contacts/{id}`, `/conversation-policy`
e `/notifications`. Os controles POST `assume`, `release`, `transfer`, `handoff`,
`close`, `reopen` e `notes` ficam sob `/conversations/{id}`. A política é atualizada
por PUT em `/conversation-policy`; notificações são marcadas lidas por POST em
`/notifications/{id}/read`. As rotas usam o JWT existente.

Erros possuem código estável, mensagem segura e identificador de correlação. A apresentação traduz as falhas para HTTP: validação/domínio para 422, ausência de autenticação para 401, falta de permissão para 403, objeto indisponível no escopo para 404 e conflito de negócio para 409. Um UseCaseError sem tradução específica recebe 400 seguro. Os handlers em shared/presentation usam JSONResponse diretamente, sem classe ErrorResponse própria, mantendo o contrato code/message/request_id. Respostas não revelam objetos de outro tenant ou detalhes de SQL/SDK.

Mutações repetíveis com risco de duplicação usam chave de idempotência no escopo autorizado e hash dos parâmetros. Mesma chave com outro conteúdo é conflito; repetição equivalente recupera o resultado anterior. A chave e o efeito são protegidos por unicidade e transação.

Atualização da caixa de entrada começa, como recomendação, com polling incremental paginado. SSE/WebSocket pode ser adotado conforme a necessidade; notificações em tempo real preservam o mesmo escopo de autorização. CORS permite somente as origens configuradas. Autenticação usa bearer token no header Authorization, sem credenciais de cookie; X-Request-ID fica acessível ao frontend.

## 14. Processamento durável e integrações

O adapter inicial de WhatsApp em `channels/infrastructure/` é **Twilio**, por decisão explícita do responsável. Os casos de uso e os ports públicos permanecem independentes do SDK/protocolo do fornecedor. A recepção autenticada e a inbox durável pertencem a IMP-008; histórico e consumo de entrada estão em IMP-009; texto de saída está em IMP-010-A; mídia de saída e download privado estão em IMP-010-B e permanecem em integração. Runtime do agente segue futuro. Credenciais e número habilitado ainda precisam ser configurados; a escolha do fornecedor não comprova integração em produção.

`integration_events` é a inbox de provedores. Verificar assinatura/autenticidade antes de aceitar, resolver o tenant por conexão cadastrada e persistir o recebimento com unicidade do evento externo. Só confirmar recebimento ao provedor depois da gravação durável. Respostas a duplicatas seguem o contrato do provedor sem repetir efeitos.

`outbox_events` registra trabalho decorrente de uma transação: processar documentos, enviar mensagem, sincronizar índice e notificar equipe. O worker seleciona eventos disponíveis com concorrência controlada. A implementação inicial usa PostgreSQL e `FOR UPDATE SKIP LOCKED` para reivindicação curta. O worker processa um evento por iteração; processos independentes podem trabalhar em paralelo.

A reivindicação precisa de lease persistido: `claimed_by`, `claimed_until` e um token de tentativa. O processamento externo ocorre após o commit da reivindicação. A conclusão compara o token, e o lease pode ser renovado por processamento longo. Trabalhadores antigos não podem concluir uma tentativa reivindicada novamente. Esses campos são detalhados no modelo lógico.

Eventos vencidos voltam a ser elegíveis; retentativas têm atraso progressivo, teto e estado de falha visível. Contratos e consumidores são idempotentes. Lease não impede sozinho duplicação de efeito externo: o dispatcher usa chave do provedor quando suportada e conciliação quando o resultado é incerto.

Uma API response, a memória do processo ou FastAPI BackgroundTasks não substituem a persistência dos trabalhos de negócio. Jobs recebem IDs e contexto mínimo, buscam o estado atual e não carregam sessões serializadas ou credenciais no payload.

Desde IMP-005, os casos de ativação, recuperação e convite recebem `EmailQueue` por port e enfileiram um `PendingEmail` privado na mesma transação dos dados e da auditoria. Os routers não enviam email nem usam BackgroundTasks. HTTP 202 confirma a intenção persistida. O worker cifra/decifra o envelope Fernet com chave própria, valida a associação a evento/tenant/agregado e revalida link, conta e contexto do convite antes do envio. Links revogados, expirados ou sem autorização atual são cancelados.

A entrega local usa o ID do evento como chave e grava arquivo privado atomicamente. SMTP usa Message-ID estável, mas não garante deduplicação pelo destinatário/provedor. Timeout ou lease perdida de evento sem retry seguro gera `uncertain`, sem reenvio automático. Falhas conhecidas anteriores ao efeito podem receber retentativa. Estado e falha ficam visíveis em `python -m pousada.worker --status`, um comando administrativo local que nunca imprime payloads.

A fila usa `pending`, `processing`, `processed`, `failed`, `uncertain` e `cancelled`. Claim gera token novo; conclusão/renovação revalidam o prazo depois de esperar locks. Defaults configuráveis: lease 60s, timeout 20s, polling 1s, cinco tentativas e backoff exponencial de 5s até 300s. Inbox sem tenant fica em quarentena; hash canônico preserva equivalência de números ao passar por JSONB. Uso possui chave lógica idempotente e é gravado junto da conclusão válida, sem contar tentativas como novos efeitos.

Para pagamentos e assinaturas futuros, confirmar o estado pelo provedor autenticado, tratando eventos repetidos e fora de ordem. O retorno do checkout ou um comprovante enviado pelo hóspede não confirma pagamento. Pagamento tardio revalida capacidade e pode exigir intervenção humana; não recria reserva em conflito.

### 14.1. Recepção WhatsApp pela Twilio (IMP-008)

`channels` possui canal lógico e histórico de conexões. Owner/manager têm `manage_channels`; outros membros ativos verificados consultam estado. Referência de credencial é vinculada pelo operador a tenant/account num registro JSON privado em `POUSADA_TWILIO_CREDENTIALS`, com token ativo e anterior opcional. Não aceitar tokens pela API nem ler envvars arbitrárias a partir de uma referência enviada pelo cliente. A resposta pública omite referência e credenciais.

`POUSADA_TWILIO_WEBHOOK_PUBLIC_BASE_URL` é a base explícita da assinatura; HTTPS em produção. O adapter usa `twilio.request_validator.RequestValidator` para formulário limitado256KiB/100campos, sem campos duplicados. Canonicalizar a URL configurada por connectionUUID; Host/proxy não escolhem contexto. Após assinatura, exigir conta, destinatário e esquema WhatsApp compatíveis, antes de normalizar body e até10referências de mídias. Não buscar anexos durante o webhook.

Configuração/entrada/desconexão serializam por lock do tenant e revalidam estado, incluindo pousada quando configurada. Conexões têm versões positivas monotônicas; a maior é a configuração selecionada, mesmo desconectada. `expected_connection_id` recusa reconfiguração obsoleta; provas/histórico são preservados. Unicidade global por provider/environment/account/number impede dois tenants ativos na mesma identidade externa.

Evento normalizado v1 fica na inbox com UUID5 por Twilio/environment/account/MessageSid. Payload estável não inclui timestamp de recepção/assinatura/token. Repetição equivalente confirma sem novo consumo/auditoria; conteúdo divergente conflita. Mensagem nova autenticada inelegível fica quarantined com tenantNULL. Resposta XML200 ocorre após commit do request; falha de commit não confirma recebimento. Body/conteúdo/mídias não entram em logs ou auditoria.

IMP-008 comprova apenas a recepção. Sem prova de envio de IMP-010, o canal continua `awaiting_authorization`; coexistência, importação de histórico e migração permanecem `unverified`. Sem credenciais e número reais configurados, não há validação externa.

### 14.2. Materialização da inbox em conversas (IMP-009)

Um worker separado da API reivindica com `FOR UPDATE SKIP LOCKED` somente eventos
`channels.whatsapp.message.received.v1` disponíveis, com tenant resolvido. Cada evento
usa uma transação explícita: valida payload normalizado, ambiente e vínculo entre
tenant, canal e conexão. Usa a conexão indicada pelo evento e confere o destinatário
contra essa conexão, sem depender do endereço atual do canal. Materializa contato,
identidade, conversa e mensagem, grava evento/auditoria quando há
transição de controle e marca a inbox como processada. Histórico e liquidação confirmam
juntos. Mídias permanecem referências privadas; não há download nem chamada externa.

Evento inválido falha sem retentativa. Falha transitória é adiada com backoff de 5 a
300 segundos e limite de cinco tentativas; tenant inativo ou sem acesso de piloto é
adiado por 60 segundos, sem consumir tentativa. O status usa códigos de erro
sanitizados, sem payload. O worker não executa agente, não cria mensagem de saída e
não publica evento de outbox para despacho.

A operação local é `uv run python -m pousada.conversations`: `--once` processa no
máximo um evento, `--status` imprime contagens e até 50 falhas e adiamentos, e sem
opção o processo consulta continuamente até SIGINT/SIGTERM. A CLI exige PostgreSQL
configurado, opera fora do navegador e não acessa serviços externos.

### 14.3. Texto e despacho seguro (IMP-010-A)

O responsável atual pode enfileirar texto na conversa humana aberta por
`POST /api/v1/tenants/{tenant_id}/conversations/{conversation_id}/messages`, com
Bearer, versão e chave UUID. Repetição equivalente retorna a mesma mensagem e estado
efetivo, inclusive após encerrar; conteúdo/origem divergentes conflitam. Notas não
entram nessa fila. `Message`, outbox com somente IDs e `Dispatch` são confirmados
juntos; a outbox é gravada antes do despacho que a referencia. O port de fila
automática é interno, exige origem/trigger inbound e versão, sem runtime público.

`pousada.worker` mantém email e registra `conversations.whatsapp.send_text.v1`.
Sob mutex dedicado, o handler revalida claim/lease, tenant/piloto, usuário/vínculo,
responsável/modo/versão, canal/conexão atual, pousada e último inbound. Faz uma
transação curta para `sending`, fecha a sessão, chama a Twilio e grava o resultado
em outra transação. Não mantém `AsyncSession` durante I/O. O SDK assíncrono tem
deadline externo de10s, sem retries HTTP; handler padrão20s e lease60s. A CLI
cria e encerra seu pool dedicado explicitamente.

Os estados públicos distinguem `queued`, `sending`, `accepted`, `delivered`, `read`,
`failed`, `cancelled` e `uncertain`. `DeliveryStates` é uma dependência explícita das
consultas e da repetição idempotente; combina mensagem/despacho/outbox para expor
lease vencida ou falha sem prova mesmo quando nenhum handler for executado de novo.
Não há trigger, observer ou fila duplicada. Após possível efeito, resultado desconhecido
não é reenviado. SID comprova aceitação; entrega exige atualização correspondente.

Callback usa a URL canônica assinada
`/webhooks/twilio/{connection_id}/messages/{message_id}/dispatches/{dispatch_id}/status`.
Valida conta/ambiente/conexão/mensagem/tentativa e destinatário quando presente,
reutilizando limites256KiB/100campos. Grava inbox e resultado antes do ACK204.
Callback atualiza fatos sem disputar o mutex mantido pelo envio; pode chegar antes
do retorno do POST. Transições não regridem por ordem de chegada; contradições
terminais permanecem `uncertain`. Primeira prova de SID deduplica uso/auditoria e
registra saída na conexão histórica. Só conecta globalmente a configuração atual
elegível com ambas as provas.

Texto livre tem limite técnico1600 e janela inbound provisória de24h, reduzível por
`POUSADA_TWILIO_FREEFORM_WINDOW_SECONDS`; notas/saídas não renovam essa janela.
Política e conta reais precisam de validação operacional em IMP-018. A mídia privada,
incluindo o fetch temporário do provedor, segue os contratos de IMP-010-B em §14.4.

### 14.4. Mídia privada em conversas (IMP-010-B)

IMP-010-B reutiliza `Message`, `Dispatch`, mutex, outbox, callbacks e o handler de saída
de IMP-010-A. Uma mensagem outbound de mídia contém uma imagem JPEG/PNG de até 5 MiB ou
um PDF de até 16 MiB, uma legenda de 0 a 1600 caracteres e um único POST/SID. Texto
continua com corpo de 1 a 1600 caracteres. `Message.body` guarda a legenda efetiva uma
única vez; `Message.media` contém somente a referência privada ao arquivo e seu MIME.
Mídia comercial usa legenda informada ou, quando vazia, a legenda publicada; o aviso
`Imagem ilustrativa.` é acrescentado quando aplicável e conta no limite. A mensagem,
associação `MessageAttachment`, dispatch e evento de outbox são persistidos juntos.

O recorte registra as bases técnicas BASE-077–085:

| Base | Contrato aplicado |
| --- | --- |
| BASE-077 | Uma mídia por saída; JPEG/PNG até 5 MiB, PDF até 16 MiB, recebimento até dez mídias/32 MiB por mensagem. Limites técnicos reduzíveis, sujeitos à validação de IMP-018. |
| BASE-078 | Mídia recebida é arquivo privado criado pelo sistema; autor nulo só em `MESSAGE_ATTACHMENT`. Envio manual exige autor e não amplia `manage_files`. |
| BASE-079 | GET autenticado pela referência Twilio estrita, com streaming limitado, até três redirects HTTPS públicos validados, timeout de 10 s e sem rede na transação/webhook. |
| BASE-080 | Associação e job por IDs são atômicos; IDs estáveis, geração/lease/token cercam a retentativa segura, e legado ou retry exige POST explícito. |
| BASE-081 | Upload combina arquivo e intenção; fingerprint usa intenção original, legenda efetiva fica só em `Message.body` e o envio possível não se repete. |
| BASE-082 | Capability JWT com chave própria, vínculos completos e até 900 s; fetch revalida o estado atual. Chave/base ausente bloqueia mídia sem interromper texto. |
| BASE-083 | Middleware remove query da capability antes do access log; snippet Nginx desativa log de rota e ainda precisa ser aplicado na implantação. |
| BASE-084 | Contexto humano e publicação comercial são revalidados; automação interna seleciona somente mídia comercial publicada. Novos agregados seguem BASE-076. |
| BASE-085 | Leitura de banco força o estado relacional atual e confere publicação após os bytes para evitar autorizar dados obsoletos da sessão ORM. |

Envio avulso exige o atendente responsável atual, conversa humana aberta, versão de
controle atual, tenant ativo com acesso ao piloto, conexão elegível, pousada compatível
e janela inbound válida. Upload recebe arquivo e intenção na mesma operação. Seleção
comercial recebe apenas IDs de pousada e mídia; revalida publicação, vigência, arquivo,
versão e alvos ativos. Automação interna pode selecionar somente mídia comercial
publicada, por contrato tipado que não aceita arquivo ou URL livres. O LLM não recebe
autoridade adicional. A chave de cliente idempotente cobre a legenda crua e o checksum,
MIME e nome normalizados do upload ou os IDs da seleção comercial. Repetição equivalente
recupera a mensagem existente; mudança na intenção conflita. Mídia compartilha o mutex
e o dispatcher seguro. Como o POST pode ter efeito externo, a outbox de envio usa
`retry_safe=False`; resultado ambíguo segue `uncertain` e não é reenviado.

`MessageAttachment` é agregado explícito em `conversations/domain/`, com factories
tipadas `create(...)` e `reconstitute(...)`, invariantes comuns no domínio e mapper
`to_domain` na persistência. Casos de uso chamam `create`; transições usam substituição
validada. Ports ficam nos domínios proprietários: conversas publica repositório de
anexos e fila de download; conhecimento oferece acesso tipado a arquivos de mensagem;
channels fornece `MediaFetcher` e `WhatsAppOutboundGateway.send_media`; conversas define
emissão/decodificação de capability e preparação de mídia de saída. `composition/`
conecta implementações explicitamente; nenhum domínio importa ORM, HTTP ou SDK.

#### Download de mídia recebida

Ao materializar uma mensagem autenticada com referências de mídia, a mesma transação
cria uma associação `received` por índice e evento de download seguro para repetição,
com payload de IDs e geração, nunca bytes ou URL. Webhook e inbox não fazem GET. São
aceitos JPEG/PNG e PDF; uma mensagem recebida pode conter até dez mídias e até 32 MiB
somadas. Os limites por arquivo são 5 MiB para imagem e 16 MiB para PDF, todos reduzíveis
por configuração. Formato, MIME, extensão, tamanho e bytes são conferidos antes do
armazenamento privado. A imagem recebida não é publicada nem vira conhecimento.

O worker valida a referência contra a mensagem, evento autenticado, conexão, conta e
SID históricos. O adapter inicia na URL oficial da API Twilio, limita o streaming e o
tempo de rede a10s, não segue redirects automaticamente e aceita no máximo três
redirects HTTPS para destinos públicos validados. Basic Auth só é enviado na primeira
requisição confiável; DNS é validado e fixado para negar endereços locais, reservados,
mistos ou alterados durante a resolução. Redirects com IP literal, zona IPv6 ou host
numérico alternativo são recusados antes de uma nova requisição. O GET roda fora de
sessão SQL e do webhook.

Cada tentativa é cercada por lease, token de claim e `download_version`: uma transação
curta prepara o download, a chamada externa acontece sem sessão e outra transação
revalida a mesma tentativa antes de gravar arquivo privado, associação, auditoria e
uso. IDs do anexo e chave de arquivo são estáveis para a mesma mensagem/índice; cada
geração de download tem seu próprio evento idempotente. Retentativa segura não duplica
arquivo ou uso. Um worker antigo não pode concluir após
perder lease ou geração. Estado efetivo considera anexo e outbox para expor falha
terminal ou lease vencida sem mutação escondida. Preparar histórico legado e repetir
falha exigem POST explícito e autorizado; GET de listagem/conteúdo não enfileira nada.

A listagem autorizada usa `AttachmentFileAccess.get_metadata`, com consulta apenas
relacional. Retorna o nome quando tenant, finalidade, ID, checksum, MIME e tamanho
correspondem ao anexo pronto. O caso de consulta constrói o DTO permitido pela exceção
de `presentation/dto`; a listagem não lê os bytes do armazenamento.

#### Capability temporária para o provedor

Para enviar, o worker prepara uma URL HTTPS de busca por anexo e emite JWT stateless
com chave própria de capability, distinta da chave JWT de login. O algoritmo HS256,
issuer, audience e ambiente são fixos; a validade configurável é de no máximo 900 s.
Claims vinculam tenant, conexão, mensagem, dispatch, anexo, arquivo e SHA-256; mídia
comercial também vincula pousada, associação e versão. A URL existe somente para o POST
do provedor; APIs de usuário nunca a retornam. Sem chave própria ou base pública HTTPS,
novo envio de mídia fica indisponível com erro seguro, enquanto o envio de texto segue
operante.

O endpoint `GET /media/twilio/attachments/{attachment_id}` aceita somente a capability,
sem Bearer ou cookie, e revalida as associações atuais, tenant e acesso ao piloto,
dispatch/estado, conexão, arquivo, conteúdo e checksum. Para material comercial,
consulta novamente publicação, vigência, arquivo e versão. A leitura relacional atual é
forçada também quando uma sessão ORM já contém objetos, e o fetch comercial confirma
novamente a publicação depois da leitura dos bytes. A validação ocorre antes e depois
de obter o conteúdo; o modo atual da conversa não invalida uma tentativa já iniciada.
Resposta é privada, sem cache e com `nosniff`.

O middleware extrai a única query `token` para estado privado da requisição e limpa
`query_string` antes do access log do Uvicorn; parâmetros duplicados ou adicionais são
recusados. A configuração futura de proxy está em
[`docs/ops/nginx-media-logging.conf`](ops/nginx-media-logging.conf), com `access_log off`
para essa rota. O snippet é apenas artefato documental; não significa que Nginx ou
qualquer proxy foi implantado. Antes de produção, IMP-018 precisa comprovar que API,
Uvicorn, proxy e observabilidade não registram capability ou URL assinada, além de
validar chave independente, base HTTPS, volume privado e configuração do worker.

Os limites são conservadores e técnicos; formato, quantidade, janela, conta e política
atuais do WhatsApp continuam sujeitos à validação operacional de IMP-018. Nenhuma
conta, envio ou download externo é presumido.

## 15. Segurança, auditoria e observabilidade

Proteger API, jobs, anexos, índices e exportações pelo mesmo escopo de tenant. Credenciais ficam em configuração protegida ou armazenamento de segredos com referência; nunca em DTOs públicos, prompts ou logs. A produção precisa definir proteção dos segredos de canais persistidos e rotação de credenciais.

Registrar logs estruturados com correlação, tenant e IDs de operações, usando mensagens sanitizadas. Medir falhas, latência, backlog, retentativas, execuções do agente, mensagens recebidas/enviadas e consumo conhecido de modelos. Separar contagem de efeito lógico de tentativas técnicas para não inflar indicadores.

Auditar mudanças de permissões, configuração e ativação do agente, publicação, controle da conversa, reservas e eventos financeiros. Registrar ator, ação, objeto, instante e motivo quando aplicável. Auditoria é gravada junto ao fato relacional; seu conteúdo segue a política de retenção.

A marca pertence ao tenant. Logo e cores são validados e aplicados com versão, mantendo cache e arquivos isolados. Preservar legibilidade e significado dos estados. Formatos e limites finais continuam em DP-018; a implementação visual pertence ao repositório de frontend.

Exportação, exclusão e suporte dependem de autorização específica e rastreabilidade.
A política operacional foi aprovada em16/11/2026:ver [DATA_POLICY.md](DATA_POLICY.md) e
BASE-147. Proprietário/gestor podem autorizar suporte identificado,somente leitura,até2h;
exportação/encerramento pertencem ao proprietário. Retenções específicas fiscais,financeiras
e de documentos de reserva aguardam validação antes do respectivo descarte. A aprovação
não monta nem comprova os fluxos;soft delete isoladamente não remove arquivos ou snapshots.

### 15.1. Pedidos de ciclo de dados implementados — IMP-017 inicial

Migration0026 adiciona `tenant_data_requests`,um comprovante por tenant/tipo(`export` ou
`closure`),somente `awaiting_policy` neste recorte. DataRequests reusa require_owner:
lock de tenant antes de conferir usuário/vínculo/concessão e antes da deduplicação.
Criar e auditar são atômicos;replay não regrava autoria/data nem auditoria. GET limita2,
ordena por created_at/id e não grava. APIJWT retornaDTOs/nativos201/200,no-store;autorização
negada404não revela pedido alheio. get_session:function confirma antes da resposta.

Autoria tem FKcomposta para membership do tenant. TransferOwner disputa o mesmo lock;
novo proprietário consulta/replay sem reatribuir histórico. Downgrade recusa pedidos
antes deDDL. Gate1770sem skips comprova o recorte,sem exportar/suspender/encerrar/apagar.
PolíticaBASE147 será aplicada aos fluxos seguintes;gestor só foi autorizado no suporte.

### 15.2. Suporte autorizado implementado — IMP-017/US3

Migration0027registra operador global explícito e concessão tenant/pousada/categoria.
Proprietário/gestor ativos/verificados do tenant habilitado gerem grants,com keyidempotente,
TTL1..120min e revogação irreversível. Primeiro leitor:perfil comercial,pelo próprioport de
tenancy. Não há exportação/writer/leitor genérico sobre outros módulos nem membershipfictícia.

Read/revoke/create adquirem tenantlock;reader e rosterCLI também disputam userrowlock.
Auth/revision/validade são revalidadas depois da espera. Rosterincrementa revision em
mudança,grantcapturaepoch;disable/enable não ressuscita consentimento. CLIcold registra
FKparents antes dos inserts,audita actorlabel e não cria contas/emite credenciais.

`SupportAccess` e `SetSupportOperator` recebem ports/clock explícitos. APIusaDTOs/nativos,
no-store e get_session:function;auditoria é atômica na gestão e antes da entrega de perfil.
Falha afterflushrollback/500sem texto comprovada. Downgrade0027recusa qualquergrantooperador.
TriggerSQLprotegefacts/revogação. Gate1814sem skips incluiJWTreal,duasCLIconcorrentes,
revogaçãoenquanto readeraguarda e isolamento entre operadores,pousadas eempresas.

### 15.3. Exportação privada implementada — IMP-017/US4

Migration0028 adiciona políticas, provas/tickets, pedidos e artefatos de exportação em
tenancy. O proprietário atual reautentica pelo contrato público de identity; provas
opacas de finalidade única duram até5min, persistidas somente como hash. Pedido,
consumo da prova, evento outbox apenas com IDs e auditoria são atômicos. O comprovante
legado0026 permanece independente. Tenant/user locks e epochs de autenticação/política
revalidam autoridade; exceção comercial é explícita, holds de segurança/legal negam.

Cada um dos oito módulos fornece projeções por port público, com colunas explícitas e
escopo de tenant, sem consulta genérica a tabelas alheias. A captura SQL usa uma transação
curta REPEATABLE READ, limitada globalmente por linhas/bytes. Estruturas de negócio são
normalizadas pelo próprio dono; credenciais, configuração de fornecedor e snapshots
internos brutos são excluídos. Nenhuma transação SQL fica aberta durante I/O de arquivo.

O worker padrão prepara, captura e publica com fencing de claim/tentativa/artefato e
revalidação da autoridade. ZIP privado contém JSON/CSV, manifesto de cobertura/checksums
e originais locais limitados/verificados. CSV neutraliza fórmulas textuais; JSON preserva
valores. Arquivo ausente/corrompido, projeção incompleta ou limite excedido impede READY.
Mídia ainda não baixada é declarada no manifesto, sem buscar provedores externos.

Root privado separado dos originais, diretórios0700/arquivos0600, criação atômica,
O_NOFOLLOW e limites durante leitura/escrita. Lock e tombstone permanente selam cada
destino contra escrita atrasada. Limpeza usa outbox e watchdog durável antes do I/O,
recuperando inclusive esgotamento de retries ou rollback da auditoria após remover bytes.
Somente cópias de exportação são apagadas; originais e dados de negócio são preservados.

Preparação até7dias; cópia disponível7dias após READY; ticket até24h limitado à cópia.
Download requer JWT atual e headers próprios, nunca bearer em URL. Expiração e autoridade
são verificadas mesmo sem worker. API usa DTOs/nativos, no-store e sessão function scope:
commit da auditoria precede bytes. Falha real de constraint deferred no COMMIT PostgreSQL
foi exercitada via HTTP:500 sem ZIP e sem auditoria parcial, seguida de download válido.

Configurações: export_root separado de file_root, max_rows10000 (até100000),
max_bytes64MiB (até256MiB), cleanup_retry_seconds3600 (60..86400). Gate2024 testes sem
skips, PostgreSQL17/Chroma reais; detalhes/limites em017/verification.md e contratos.
Outros leitores de suporte, encerramento, descarte de negócio e operação real continuam
pendentes; nenhuma retenção fiscal/financeira/documental foi definida por este recorte.

### 15.4. Suporte a cadastro individual do catálogo — IMP-017/US5

Migration0029 amplia somente o CHECK de support_grants para property_profile e
property_catalog. Mantém recibos/triggers/FKs; downgrade recusa grants de catálogo,
inclusive revogados, sem converter finalidade. Grants anteriores conservam o escopo.

CatalogSupportReader é contrato público puro do catálogo; ReadSupportCatalog usa os
gets scoped tenant/property/id existentes e retorna um tipo de recurso, recurso ou
serviço. Não expande referências nem consulta preços, políticas, mídia ou operações.
Tenancy conserva autorização: tenant→user locks, identidade/versãoJWT, operador/epoch,
grant/categoria/tempo e pousada atuais. Revalidação após leitura impede ultrapassar expiry.
Nenhuma membership é criada para o operador. Composição liga o leitor ao consentimento.

GETcatalog/{kind}/{item_id} usa enum fechado/UUID, DTO comercial existente, resposta
nativa/no-store e sessão function scope. Audit support_catalog_read registra IDs/tipo,
sem texto do cadastro. Constraint deferred real no COMMIT provou500 sem conteúdo nem
auditoria parcial; mesma requisição funciona após retirar a falha controlada. Disputas
PG observadas provaram bloqueio após revoke/disable/auth_version confirmados;disable→enable
não revive grants. Nenhum writer/list/export/download ou acesso como funcionário.
Gate2066sem skips,PG/Chroma reais,Ruff798/mypy751 eAlembicdev0029/check aprovados.
Outros leitores, encerramento, descarte de negócio e operação real continuam pendentes.

### 15.5. Suporte individual a solicitação/reserva — IMP-017/US6

Migration0030 amplia somente o CHECK para property_reservations, preservando perfil,
catálogo,FKs e imutabilidade. Downgrade recusa grantreservas ativo/revogado/expirado,
sem converter finalidade;restaura0029 com recibos anteriores intactos.
ReservationSupportReader/ReadSupportReservation pertencem ao dono e usam repos scoped.
Booking.get inclui somente itens da revisão atual. DTOs explícitos de suporte excluem
source/source_json/communications_url;itens/condições tipados e relacionados somente IDs.

SupportAccess mantém wrappers de categoria fixos no servidor com helper privado para
catálogo/reservas,tenant→user/versãoJWT/epoch/TTL/pousada atuais. Perfil anterior preservado.
SupportReservationAccess autoriza antes/depois do leitor,audita IDs/tipo e retorna DTO.
GETreservations/{kind}/{item_id},kindrequest|booking,JWT,nativo/no-store e sessãofunction.
Dois COMMITsdeferred reais falharam após prepararrequest/booking:500sem conteúdo/audit
parcial e tabelas de negócio intactas. Disputas porrevoke/disable/auth_version eexpiração
durante leitura negadas;rotas normais inclusive confirmar/cancelar com payloadválido negadas.
Gate2107sem skips,180focais,Ruff805/mypy757 eAlembicdev0030/check aprovados.
Sem nova retenção,descarte,encerramento,fornecedor ou frontend;017permanece parcial.

### 15.6. Identidade atual após espera no suporte — IMP-017/US7

read_profile recebe auth_version keyword-only das claims já autenticadas pelo servidor.
Reusa _category_grant(PROPERTY_PROFILE) antes/depois do perfil,com locks tenant→user e
refresh da identidade,como catálogo/reservas. Não cria campoHTTP,grant,DTO ou migration.
JWT antigo após rotação durante espera nega404opaco/no-store sem conteúdo/audit;novo
login no mesmo grant válido lê200. Grant não é revogado pela troca de sessão.
ProvasHTTP observam pg_blocking_pids antes do commit da versão nas três categorias;
expiry durante getperfil real também nega. Auditoria/commit antesbytes preservados.
130focaisPASS,4novasprovas repetidasPASS,gate2111sem skips/25warnings/667,95s,
Ruff/formato806/mypy758/131deps eAlembicdev0030head/check aprovados.017 segue parcial.

### 15.7. Suporte a versão individual de conhecimento — IMP-017/US8

Migration0031 amplia somente CHECK para property_knowledge; downgrade recusa qualquer
recibo da categoria antesDDL e preserva perfil/catálogo/reservas. KnowledgeSupportReader
retorna Document/DocumentVersion puros. ReadSupportDocumentVersion usa DocumentRepository,
trava documento atual contra exclusão e confere tenant/par documento-versão/pousada explícita.
Globais/foraescopo/DELETED negados; arquivado/draft/failed/versão anterior diagnosticáveis.
DTO próprio expõe negócio/texto manual e referências, sem metadata livre/error_detail/
parser/chunker/jobs/profiles/extração/chunks/vetores/storage/bytesoriginais. Consulta não
altera publicação/ingestão/dados. Tenancy autoriza antes/depois, audita IDs e confirma
get_session:function antes do JSON. GETknowledge/documents/{document_id}/versions/{version_id},
JWTpróprio/nativo/no-store/404opaco/422,sem writer/list/busca/export/download/membership.
Quatro esperasHTTP observadas antescommit(revoke/disable/auth_version/DELETED),expiry na
leitura e doisCOMMITsdeferred reais negaram conteúdo/audit parcial.195focais/50provas próprias,
gate2163sem skips/25warnings/662,54s,Ruff/formato813/mypy764/131deps eAlembicdev0031/checkPASS.

T086 tornou explícito o construtor sem argumentos de SystemClock. Herança de Protocol
antes da primeira instância expunha args/kwargs comoqueryparams em dependências HTTP;
prova em processo frio verifica GETsemquery/UTC/OpenAPI,sem overrides de autoridade.
Sem alteração de política,tempo,permissões ou configuração.017 permanece parcial.

### 15.8. Suporte a canal individual — IMP-017/US9

Migration0032 amplia somente CHECK para property_channels;downgrade recusa qualquer
recibo da categoria antesDDL e conserva as quatro anteriores em0031. Reader e projeção
pertencem a channels. ChannelSupportConnection é valor puro de leitura,sem secret_ref/
provider_account_id/external_channel_id. ReadSupportChannel usa repo scoped/channellock/
refresh,property explícita e ambiente válido do servidor;current_connection maiorversão
nesse ambiente,inclusive falha/desconectada,ouNone. Associações conferidas antes da
projeção;sem fallback/consulta a gateway. DTO próprio exclui webhook/capabilities/config.
Tenancy revalida antes/depois,constrói DTO e audita IDs de canal/conexãoquando houver,
sem endereço/estado. GETchannels/{channel_id},JWT,nativo/no-store/404opaco/422 e sessão
function antesbytes. Composição usa settings.environment,não gateway/configuração privada.
Quatro waitsHTTP observados antescommit:revogar/desabilitar/trocar versão negam;desconexão
mostra200comestado atual sem reativar. DoisCOMMITsdeferred reais(com/sem conexão) falham
sem conteúdo/audit parcial,business snapshot intacto;comandos válidos normais negados.
49provas próprias/214regressão,gate2213sem skips/25warnings/689,72s,Ruff/formato820/
mypy770/131deps eAlembicdev0032/checkPASS. Registro não atesta fornecedor;017segue parcial.

## 16. Desenvolvimento local e VPS

Na implementação, documentar comandos reprodutíveis para instalar dependências, subir serviços, aplicar migrations, provisionar o piloto e executar API/worker. Cada ambiente usa configuração e dados próprios; `.env.example` documenta nomes sem conter segredos, e o lockfile fixa dependências.

O processo de API pode executar com Uvicorn e reload local. O worker inicia pelo próprio entrypoint e usa as fábricas de composição do projeto. A futura imagem de produção executa sem reload e encerra recursos corretamente em sinais de parada.

Na VPS Ubuntu, a recomendação inicial é um host com containers para API, worker, PostgreSQL e backend vetorial, com volumes persistentes e proxy HTTPS. Banco, vetores e armazenamento ficam em rede privada; somente o serviço público necessário é exposto. A VPS é um ponto único de falha conhecido para o piloto.

Deploy executa migrations uma vez por versão, antes dos processos que dependem delas. Separar verificações de liveness e readiness; a falha do LLM deve produzir contingência de atendimento sem alegar que a API inteira está necessariamente morta.

Definir backup de PostgreSQL e arquivos, capacidade de reconstruir os vetores, restauração testada e compatibilidade da versão antes de operar com dados reais. RPO, RTO, dimensionamento e monitoramento final são decisões de implantação. O deploy do frontend permanece independente.

## 17. Verificação e critérios de implementação

| Categoria | Verificação necessária |
| --- | --- |
| Domínio | Invariantes, capacidades, períodos, estados e regras comerciais com objetos puros. |
| Casos de uso | Autorização, coordenação e falhas usando fakes tipados dos ports. |
| Transação HTTP | Testes de integração da API demonstram commit, rollback e confirmação antes do envio da resposta. |
| Persistência | PostgreSQL real com migrations, mappers, FKs, unicidade e restrições de exclusão; SQLite não substitui esses testes. |
| Concorrência | Disputa da última unidade, capacidade compartilhada, bloqueios, dois atendentes e takeover durante envio. |
| Multi-tenant | Acesso cruzado por ID, associação entre tenants/pousadas, anexos, jobs e resultados de busca. |
| Conhecimento | Retentativas de ingestão, publicação parcial, troca de versão, exclusão e filtro relacional antes de fornecer texto ao modelo. |
| Integrações | Webhook inválido, evento duplicado/fora de ordem, timeout incerto, recuperação de lease e ausência de efeitos duplicados. |
| API | Contratos, autenticação, paginação e tradução segura dos erros principais. |
| Arquitetura | Domínio independente; todos os ports no domínio; única exceção application → presentation/dto; adapters declaram os Protocols explicitamente. |
| Agente | Regras PMV, fontes, tools proibidas, encaminhamento, limites e simulação sem efeito real. |

CI deve executar lint/formatação, tipagem e testes relevantes. Testes unitários e contratuais usam fakes de LLM/canais; chamadas reais são verificações controladas de integração, com custo explícito. Evitar testes que apenas repitam getters ou o formato da implementação.

Uma operação fica concluída quando atende seu RF/CA aplicável, valida escopo e falhas, possui garantias de idempotência/concorrência quando necessárias e mantém a documentação consistente.

## 18. Rastreabilidade funcional

| Requisitos | Responsabilidade técnica e entrega |
| --- | --- |
| RF-001 | tenancy + identity; cadastro público na entrega 2; provisionamento administrativo no piloto. |
| RF-002–006 | identity + tenancy; acesso, vínculos, configuração e isolamento necessários ao piloto. Parte comercial do onboarding entra na entrega 2. |
| RF-007–012 | saas_billing; entrega 2. Direito de uso não se confunde com estado administrativo do tenant. |
| RF-013–019 | channels + conversations; WhatsApp no piloto, Instagram posterior. Deduplicação e identidade verificadas desde o primeiro canal. |
| RF-020–026 | knowledge; ingestão, publicação, fontes e materiais conforme os formatos aprovados. |
| RF-027–033 | agents + knowledge; ChatOpenAI, orquestração isolada, políticas e testes do agente. |
| RF-034–040 | conversations + channels + agents; controles humanos e mutexes implementados, despacho e agente em incrementos futuros. |
| RF-041–048 | catalog + reservations; catálogo, agenda e reservas manuais no piloto; autonomia e estados avançados conforme as etapas funcionais. |
| RF-049–055 | guest_payments; evolução comercial, separada da assinatura SaaS. |
| RF-056–058 | agents e módulos de negócio; políticas valem desde o piloto, ferramentas transacionais entram depois das garantias necessárias. |
| RF-059–060 | Consultas e consumo nos módulos existentes; rastreabilidade acompanha o piloto, relatórios ampliados evoluem depois. |
| RF-061–063 | Auditoria e ciclo de dados compartilhados; controles de acesso acompanham as operações. Políticas de suporte/exportação/retenção precisam ser fechadas antes de operar em produção. |
| RF-064 | Pós-estadia em etapa posterior. |
| RF-065 | tenancy e armazenamento privado, com aplicação visual pelo frontend. |

As RN-001–012 e os CA de REQUIREMENTS.md são referências de comportamento para esses módulos. As PMV-001–014 são configuração do piloto, preservando seu escopo por tenant.

## 19. Decisões a fechar

A estrutura e os limites arquiteturais estão aprovados. Continuam abertos:

- Provedor/modelo/endpoint do LLM, modelo de embeddings e limites de execução. A interface `langchain_openai.ChatOpenAI` já está definida.
- Habilitação/autorização da conta e número Twilio, mais canal de notificação humana. O provedor inicial de WhatsApp já está definido.
- Revisão dos defaults de autenticação/sessão adotados em IMP-004 e eventual ACL granular por pousada; o mecanismo inicial já está definido.
- Operação do Chroma HTTP selecionado para IMP-011, armazenamento de produção e revisão dos limites técnicos provisórios de arquivos. pgvector permanece uma alternativa futura.
- Política de publicação, reabertura de conversa e seleção da pousada em canais compartilhados.
- Parâmetros comerciais de tarifas, ocupação e cancelamento ainda pendentes em REQUIREMENTS.md.
- Planos, trial, política de acesso e cobranças futuras; modelo de recebimento de hóspedes.
- Retenção, suporte, exportação, exclusão e requisitos operacionais da VPS.

As recomendações de tooling, execução assíncrona, polling, outbox/leases, mutex e containers devem ser verificadas em protótipos técnicos e testes relevantes durante a implementação. Refinamentos são registrados aqui, mantendo a simplicidade como primeiro critério de projeto.


### 15.9. Suporte a conversa/mensagem individuais — IMP-017/US10

Migration0033 amplia somente CHECK para property_conversations; downgrade recusa qualquer
recibo da categoria antesDDL, inclusive revogado/expirado, e preserva cinco categorias.
PropertyChannelScope pertence a channels: bool scoped/refresh pelo vínculo imutável do
canal, sem conexão/credencial/gateway ou lock adicional. ReadSupportConversation verifica
tenant/id e esse vínculo antes de get_message; mensagem exige tenant/conversa/id e origem
compatível. Canal global é negado. ConversationSupportMessage/Media excluem referências
privadas antes de cruzar a fronteira: body fora de repr, mídia somente index/mime_type.
DTOs próprios sem expansão; metadados humanos/encerrados legíveis sem transição de estado.
SupportConversationAccess autoriza antes/depois de ambos ports, constrói DTO do dono e
registra support_conversation_read com property/scope/revision/conversation/item_kind e
message_id quando houver, actoroperator semmembership. DoisGETs nativos/no-store/JWT,
sessãofunction confirma audit antesbytes. Composição não instancia gateway/modelo/controle.
95provas próprias incluem seiswaitsHTTP observados noPG e duasfalhasCOMMITdeferred reais;
rotas normais/comandos válidos negados e negócios/filas intactos. Gate2309sem skips,
25warnings/720,81s,Ruff/formato829/mypy778/131deps eAlembicdev0033/checkPASS. Não libera
lista/history/export/download/intervenção/envio nem comprova operação real.017segue parcial.
[Contrato](../SDD/specs/017-data-lifecycle/contracts/support-conversations.md).


### 15.10. Preparação do encerramento — IMP-017/US11

GET /api/v1/tenants/{tenant_id}/closure-readiness pertence a tenancy e exige ownerativo/
verificado/tenantativo com pilot. ClosureReadiness usa require_owner/tenantlock e então
actoruserlock/refresh/auth_versionint exato antes/depois dos três ports. Mesmo JWT antigo
que já passou pela borda é negado após espera. Não adquirir locks de dados de outros
módulos;relatório temporário não é autorização ou snapshot para confirmação futura.
ReservationClosureReader,ConversationClosureReader eAgentClosureReader pertencem aos
respectivos domain/ports,retornando projeções puras frozen/kw_only. Cada adapter do dono
executa3EXISTS scopedtenant em tabelas atuais,sem materializar conteúdo ou expandir IDs.
Reservas open/pending/confirmed;mensagens outbound queued|sending/uncertain/accepted;
runrunning eturnprepared|generating/uncertain. Prazo vencido não reescreve estado,nenhum
completed de reserva é inferido. Todas as pousadas da empresa participam,sem scope suporte.
DTOs explícitos/nativo/no-store/401/404/422,mesma sessãofunction em composição. Sem novo
agregado/tabela/migration/worker/audit de ação. Falha de qualquer port impede parcial.
59provas próprias:3waitsHTTP observados,4mudanças apósport,3falhasport,comparação de todas
as tabelas e legacyreceipt semefeito. Gate2368sem skips/784,68s,25warnings,Ruff/formato843/
mypy792/131deps eAlembicdev0033checkPASS no fechamento US11. A confirmação e a desistência
foram implementadas depois em US12; o descarte de negócio permanece pendente. [Contrato](../SDD/specs/017-data-lifecycle/contracts/closure-readiness.md).


### 15.11. Encerramento reversível — IMP-017/US12

OwnerClosures confirma, consulta e registra desistência por ports públicos dos donos.
A ordem é tenant lock → actor user lock/refresh → credencial; exige owner atual,
ativo/verificado, piloto habilitado e auth_version inteiro exato. Confirmação e replay
pedem senha atual e revisão humana explícita. Reserva open/pending bloqueia; confirmed
usa itens ativos da revisão atual e fuso obtido por PropertyRepository público, sem importar
infra de tenancy. Checkout no dia local ainda bloqueia; término temporal igual a now
já terminou. Sem item ativo ou sem período determinável, negar confirmação. Estados de
mensagens/IA e outbox processing, inclusive lease vencida, também bloqueiam.

POST /closures cria ou repete recibo; GET /closures/{id} lê metadados; POST /{id}/withdraw
recebe somente senha. DTOs estritos, JSONResponse nativo, private/no-store, sessão function
com COMMIT antes da resposta, 404 opaco/409 conflito/422 entrada inválida. Persistência
0034 adiciona TenantClosure e cutoff UTC. Recibo, tenant closing e auditoria são atômicos;
desistência antes de 30 dias registra um único fato, restaura ACTIVE e avança o cutoff.
Mesma chave/autoria não renova prazo nem ressuscita recibo desistido. Repetir desistência
antiga não altera outro encerramento. Pilot grant, reservas, assinatura e identidade global
não mudam. Downgrade não pode eliminar recibos ou cutoff, mesmo após desistência.

Operação normal exige ACTIVE. Contexto, handoff, aviso e fila automática rejeitam intenção
anterior ou igual ao cutoff; despacho preserva provider proof e SENDING→UNCERTAIN antes
da barreira. Inbound antigo após restauração pode virar histórico sem anexos/triggers novos.
ExportAccess usa receipt ativo/cutoff correspondente e now<grace_until, owner/pilot atuais
e NORMAL ou COMMERCIAL_SUSPENSION; SECURITY/LEGAL negam. Provas e cópias 24h/7dias mantidas.
No limite, awaiting_disposal não dispara exclusão. Limpezas técnicas seguem seus contratos.

Gate2534 sem skips/855,05s, 25 avisos preexistentes; Ruff/formato857/mypy841/131deps e
Alembicdev0034/check aprovados. Cinco esperas HTTP/PG e dois COMMITs deferred reais,
workers com PostgreSQL/Chroma reais; modelo, embeddings e gateway sintéticos explícitos.
[Contrato implementado](../SDD/specs/017-data-lifecycle/contracts/closures.md).


### 15.12. Consulta preparatória dos prazos de IA — IMP-017/US13

GET /api/v1/tenants/{tenant_id}/ai-retention-readiness pertence a tenancy e exige owner
atual, ativo/verificado, TenantACTIVE/pilot e auth_version inteiro exato. Caso de uso
AgentRetentionReadiness usa require_owner/Tenantlock e actorUserlock-refresh antes/depois
do reader. Closing nega a via normal; nenhum suporte/gestor/admin global recebe bypass.

agents fornece AgentRetentionReader e projeções puras frozen/kw_only. Uma consulta com
6EXISTS scopedtenant usa cutoff=assessed_at-30diasUTC, inclusivo: Run.started_at/finished_at,
Turn.created_at/finished_at, Runrunning antigo e Turnprepared/generating/uncertain antigo.
Datas de entrada e resultado são independentes;NULLfinished não é resultado antigo,
uncertain terminado continua pendente. Todas as pousadas/histórico participam, inclusive
pousada inativa. Não ler snapshots/answer/sources nem materializar agregados de execução.

DTOs explícitos agrupam simulations/attendance {input_due,result_due,unresolved_due},
com tenant_id,assessed_at e retention_days30. JSONResponse nativo/private-no-store,
JWT/401/404opaco/422 e sessãofunction antesJSON. Sem body/seletores de prazo/instante,
tabela/migration/aggregate/audit/job/worker/provider. Idade terminal não afirma conteúdo
existente,eliminação ou elegibilidade para apagar. Retenção executável precisa de contratos
próprios para recibos mínimos/impedimentos/recuperação;017/018/G1 continuam pendentes.

62provas própriasPG/JWT,3waitsHTTP observados e4mudanças pósport,fronteiras±1µs,estados e
snapshotsalltables intactos. Gate2596 sem skips/906,15s/25avisos preexistentes,Ruff/formato865/
mypy849/131deps eAlembicdev0034checkPASS. [Contrato](../SDD/specs/017-data-lifecycle/contracts/ai-retention-readiness.md).

### 15.13. Retenção operacional de simulações — IMP-017/US14

Agents mantém o recibo de AgentRun e remove conteúdo de terminais em duas etapas:
started_at+30dias limpa input_snapshot/request_hash;finished_at+30dias limpa answer,
model identity/tokens capturados/handoff/source_ids e RunSource. SQLNULL/marcadores UTC
preservam identidade/chave/atores/status/datas;uso contabilizado permanece em UsageEvent.
0035 protege pares,tempo,imutabilidade,holds e fontes contra restauração/updates tardios.

SimulationRetentionHold é individual por tenant/run,com motivo controlado,responsável
ativo/verificado na criação,revisão futura e autoria administrativa. Múltiplos ativos;
review vencida não expira a proteção. Liberação explícita/idempotente/irreversível.
Tenant→Run→responsávelUser é a ordem de locks;runtime técnico atua independentemente de
acesso comercial sem conceder uso humano. Remoção e fontes/markers/audit são uma transação.

Processo separado `python -m pousada.simulation_retention run`:IDs bounded1..100,txcurta
por execução,recheckdurável,contagens sóapósCOMMIT,falha sanitizada e retomada. Semnovooutbox
ouI/Oexterno. CLIrun/once/status/stop ehold/release-hold/holds montadas;deploy/supervisão
continuam em018. GET/listde simulações usamREADCOMMITTED+Tenantlock;resultado vencido não
consulta fontes/knowledge e não divulga texto. recorded_status preservado e estados
content_expired/content_removed com marcadores opcionais. Oldkey deentrada vencida409;
finish antigo não restaura conteúdo/uso;serializaçãoRR falha seguramente se necessário.

Exports mantêm somente configuração de negócio e excluem nominalmente holdtable.
US13 continua observacional mesmo após minimização. Nenhuma alteração emAgentTurn,
mensagens,knowledge/vetores/arquivos,reservas ouidentidadeglobal. Downgrade0035 recusa
qualquerhold/marcador antesDDL. LimpezaSQLatual não certifica WAL/backup/fornecedor.

Gate2732sem skips/944,41s/26avisos,Ruff/formato877/mypy824/131deps,PG17/Chroma1.5.9,
Alembicdev0035check/API-CLIfriaPASS. 5esperasPG novas(hold/GET/LIST/finalizaçãoRC-RR),
COMMITdeferred nas3operações e2workers/restart comprovados.
[Contrato implementado](../SDD/specs/017-data-lifecycle/contracts/simulation-retention.md).


### 15.14. Retenção operacional de atendimentos — IMP-017/US15

AgentTurn mantém scope canônico de metadados, binding, efeitos, marcadores de geração,
estado e datas. Entradas e resultados têm prazos independentes de 30 dias; resultado
removido implica entrada removida. Migration0036 permite SQLNULL nas capturas e protege
marcadores monotônicos, fontes e impedimentos contra restauração por escritas atrasadas.
Prepared/generating/uncertain nunca são conciliados ou minimizados pelo prazo.

TurnEffectsProof recebe apenas identidade/escopo. Casos públicos de conversations e
reservations comprovam vínculos e estado atual dos efeitos na mesma transação; não leem
corpo, resumo, payload privado ou fornecedor. Entrega aceita/incerta ou prova ausente
bloqueia; workflow comercial aberto não impede remoção quando a escrita técnica está
comprovada. RetainTurns usa location sem lock → advisory try → Tenant → conversa/Turn →
efeitos e impedimentos atuais. Busy não espera segurando Tenant. Hold usa a mesma ordem
e bloqueia o responsável por último. Root/fontes/auditoria são uma operação atômica.

`python -m pousada.turn_retention run` descobre no máximo 100 candidatos e confirma cada
item em transação READCOMMITTED própria. Contagens de remoção só após commit; falha
sanitizada permite continuar. O loop rotaciona after_id interno em memória para não
repetir indefinidamente os primeiros candidatos pendentes. Reinício começa nova passagem;
--once cobre só um lote. Status global informa due_candidates/held/running/review_due;
effects_pending é contado apenas no ciclo efetivamente examinado. CLI administrativa
valida UUID/labels/UTC/limites antes de conectar; não cria nova rota HTTP ou permissão.

GET/list piloto usam Tenant lock e READCOMMITTED antes de ler capturas. Testam o prazo
do resultado antes de fontes/knowledge/Message.body, inclusive em uncertain, sem mudar
o estado registrado. DTO expõe content_expired/content_removed, recorded_status e
marcadores. Resultado ainda vigente pode sobreviver à remoção da entrada. Prepare/finish
retornam recibo terminal atual antes de recapturar; geração e autorizadores recusam
entrada vencida/minimizada antes de I/O. Callback do dono e novo inbound legítimo seguem
seus contratos sem restaurar AgentTurn.

Impedimentos têm motivo controlado, responsável verificado, revisão e liberação explícita;
revisão atrasada e usuário desabilitado não os encerram. Exportação exclui a tabela e
US13 mantém observação por idade/estado, sem inferir conteúdo existente. Mensagens,
reservas, knowledge/vetores/arquivos, configuração, identidade global e usage preservados.
Gate2889/zero skips/1916,68s/26avisos, Ruff898/mypy844/131deps, dev0036check e API/CLI
em processos novos aprovados. Modelo/gateway simulados. Não há deploy nem certificação
de backup/WAL/disco/fornecedor/fiscal ou fechamento integral017/018G1.
[Contrato implementado](../SDD/specs/017-data-lifecycle/contracts/turn-retention.md).


### 15.15. Preparação da retenção de conhecimento — IMP-017/US16

KnowledgeRetentionReader é port público do dono knowledge com seisbools puros. Adapter
faz uma consulta deCTEs/EXISTS por tenant,sem carregar título,source_text,chunks,payload
ou referências de arquivo. Considera somente documents archived/deleted;versões antigas
de documento ativo ficam fora. A prova temporal é exatamente um job de retirada inteira
(targetNULL/retirement_revision atual/datas coerentes). Created_at preservado em retries
é o marco;ausência/ambiguidade marca unknown e não inventa prazo por updated_at.

Pending inclui job não confirmado,ACK incoerente ouVectorRecordlocal;failed inclui
jobfailed/ACKfailed-uncertain/bindingausente-divergente. Source_material_recorded observa
referência de arquivo/texto manual/chunks por EXISTS e não afirma bytes presentes.
Status succeeded/ACKprocessed semresíduo local não certifica eliminação externa.

Tenancy autoriza owner/TenantACTIVE/habilitado/UserACTIVE/verified/auth_version atual
antes/depois do port. Dependencydecorator fixaREADCOMMITTED antesJWT,mesma sessãofunction
eTenant/Userlocks atuais após espera. GETknowledge-retention-readiness retornaDTO nativo
private-no-store,sem audit,escrita,fila ou I/Oexterno. Sem migration/dependência/agregado.
Gate composto109provas distintas(28novas+81regressões),Ruff906/mypy852/131deps/head0036
check/APIfriaPASS;full2889 anterior reutilizado. Convergência limpa eUS16concluída. [Contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-retention-readiness.md).

### 15.16. Retenção operacional de conhecimento manual — IMP-017/US17

Executor implementado com aceites integrados; convergência do recorte concluída. O
processo separado `python -m pousada.knowledge_retention run` usa `--once`, `--status`
e `--limit 1..100`. O loop rotaciona candidatos por cursor em memória, respeita parada
e redescobre estado persistido após reinício. Composição explícita monta ports puros de
knowledge, a prova pública de agents e a barreira pública de tenancy. CLI valida entrada
antes do banco, expõe somente metadados/razões, sanitiza falhas e retorna saída não zero.
Contagens por item são publicadas somente após COMMIT; nenhum processo é implantado aqui.

A elegibilidade limita-se a documento inteiro manual archived/deleted, até 100 versões
sem file, e 30 dias inclusivos desde um único whole-cleanup da revisão atual com datas
coerentes (R58). Um job ausente/ambíguo não inventa retirada. Capturas persistidas de
RunSource/TurnSource e qualquer execução/captura não resolvida no tenant bloqueiam por
contrato público do dono. Campanhas, pedidos de reindexação, cursores de limpeza de índice
(inclusive last_vector_record_id) e referências compartilhadas bloqueiam sem CASCADE.

A prova técnica exige histórico completo dos escritores, envelopes e IDs canônicos,
todos os eventos PROCESSED na tentativa 1 e sem claim ativo. SOURCE precisa READY/geração 1
com contador exato de etapas `1 + ceil(chunks/32)`; esse contador inclui extração e lotes,
não equivale a retry. Reprocessamento, cancelamento ou resultado incerto bloqueiam.
Ausência de VectorRecord local continua aceita. Havendo manifesto SQL residual após
limpeza externa confirmada (R62), exige-se um registro indexado canônico por chunk,
conteúdo/hash comparados no SQL por booleanos, datas coerentes e cobertura integral pelo
whole-cleanup atual. Seu cursor final deve ser exato; batches cobrem a soma de
`ceil(registros_por_grupo/32)` para cada grupo versão/índice. ACK final não antecede
finished_at. Um manifesto parcial, divergente ou posterior não autoriza remoção.

Uma transação READ COMMITTED por documento trava Tenant → Document → Receipt/holds e
revalida provas; a criação de hold trava o responsável User por último. Guarda chaves
antes de excluir origem, remove VectorRecords exclusivos antes dos jobs/chunks conforme
FKs, remove versões/root e marca recibo/auditoria atomicamente. Falha de FK/escrita/COMMIT
reverte tudo. Uso, outbox, auditoria, índices, perfis e operações compartilhadas permanecem.
Holds exigem responsável ativo/verificado, motivo e ator controlados e revisão UTC futura;
revisão vencida ou responsável desabilitado não liberam proteção. Liberação é explícita,
idempotente e irreversível; replay conserva fatos.

A migration 0037 reserva IDs globais com advisory try-lock, recusa restauração de
Document/Version e reuso de client_request_key e exige RC nas entradas protegidas;
contenção ou snapshot incompatível falha 40001. Provas e chaves são irreversíveis e o
downgrade recusa qualquer recibo/hold. DocumentQueries adquire Tenant antes de contexto
ou conteúdo; providers de consulta definem RC antes do JWT. A remoção regrava
Tenant.status=status sob lock para produzir uma versão MVCC: exportação RR antiga que
aguarda esse Tenant falha 40001 antes de capturar conteúdo/ZIP. Exportação mantém RR e
cópias já capturadas seguem seu contrato próprio. Chamadas/eventos antigos não restauram
fonte nem realizam novo I/O externo depois da remoção.

US16 inclui recibos removidos em existência/idade sem inventar origem ou pendências;
o manifesto de exportação exclui as três tabelas administrativas. Arquivos físicos,
ZIPs/prazos próprios e categorias dos demais donos permanecem. A evidência local não
certifica fornecedor, WAL, backups ou retenção fiscal, nem fecha IMP-017/018/G1.
[Contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-retention.md),
[evidências e limites](../SDD/specs/017-data-lifecycle/verification.md).

### 15.17. Preparação da retenção de conversas — IMP-017/US18

GET `/api/v1/tenants/{tenant_id}/conversation-retention-readiness` pertence a tenancy.
US18 concluída/convergida, gate de 86 provas distintas aprovado. A resposta contém exatamente
`tenant_id`, `assessed_at`, `retention_days=180` e nove booleanos:
`conversations_recorded`, `activity_due`, `activity_time_unknown`, `pending_messages`,
`uncertain_messages`, `accepted_messages`, `source_material_recorded`,
`reservation_context_recorded` e `reservation_completion_unknown`.
São sinais agregados independentes; não correlacionam idade e contexto para certificar
um candidato. `activity_due` não afirma prazo completo vencido nem autoriza limpeza.

ConversationRetentionReader fornece existência, idade observada, tempo desconhecido e
origem registrada; ConversationClosureReader existente fornece outbound queued/sending,
uncertain e accepted. ConversationReservationRetentionReader pertence a reservations e
observa contexto/conclusão desconhecida. São três consultas SQL de metadados dos ports,
além das consultas de autorização; não três consultas totais da requisição. Composição
injeta adapters na mesma sessão, sem importar models de outro módulo para efetuar joins.

A prova usa MAX de Message.created_at (incluindo internal/notas) e
ConversationEvent.occurred_at por conversa. O recebimento na inbox pode preceder a
criação da conversa; esse fato não é invalidado por um limite inferior artificial.
Exige evento da control_version atual, sem versão posterior, new_mode coerente e tipo
closed coerente com status corrente. Fatos ausentes/incoerentes/futuros, inclusive criação
futura, tornam o tempo desconhecido e não produzem activity_due daquela conversa.
Cache last_message_at, updated_at e closed_at não contam idade. O limite de 180 dias é
inclusivo. Conversas distintas podem produzir activity_due e activity_time_unknown juntos.

Reservations observa caminhos canônicos scoped por tenant: Request.conversation_id,
Booking.conversation_id e AgentRequestLink.conversation_id; associação por Request cobre
caminhos indiretos. Não lê proposal JSON, contato/nome, preço ou períodos. Qualquer contexto
presente gera reservation_completion_unknown na base atual, que não possui marcador de
conclusão operacional. Cancelled e checkout previsto/passado não o substituem; o gate de
encerramento que usa períodos contratados não é prova de conclusão para esta consulta.
Origem registrada observa a existência de mensagem/nota/raiz de anexo, sem selecionar
body/media, referências privadas ou verificar bytes.

Somente proprietário atual ACTIVE/verificado de Tenant ACTIVE/pilot pode consultar.
Reutiliza require_owner, Tenant/User locks, auth_version atual de tipo int exato e
reautorização antes/depois; Clock é obtido após a autoridade inicial. A dependência da
rota fixa READ COMMITTED antes do JWT. DTO strict/frozen/extra forbid precede JSONResponse
nativo com Cache-Control private,no-store; negação de contexto resulta em 404, autenticação inválida conserva 401 e falha não retorna
resposta parcial. Nenhum conteúdo, nome ou identificador privado integra a projeção.

Sem escrita, auditoria, fila, I/O de arquivo/provider, DDL ou novo prazo jurídico.
Conserva originais, contatos, notas, anexos, ZIPs e contratos US1–17/head0037. Não executa
retenção/exclusão de 180 dias nem resolve conservação fiscal, D04 ou IMP-017/018/G1.
[Contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-retention-readiness.md),
[evidências e limites](../SDD/specs/017-data-lifecycle/verification.md).


### 15.18. Retenção local da auditoria de suporte — IMP-017/US19

Domínio puro de tenancy fornece SupportAuditReceipt/SupportAuditHold com factories
create/reconstitute, calendário UTC e invariantes irreversíveis; port específico é
implementado pelo adapter SQL. Composição monta casos e CLI local em
`python -m pousada.support_audit_retention`, sem endpoint ou permissão nova.

R65 classifica em SQL oito ações support_grant, JSON canônico, atores originais, escopo
e tempos coerentes com o grant da empresa. Não carrega details para aplicação nem exige
existência atual do recurso lido. Prazo de 12 meses de calendário desde occurred_at é
inclusivo e ajusta 29/02; só remove com grant expirado/revogado e sem hold ativo.
Desconhecido/incoerente é preservado. [Contrato completo](../SDD/specs/017-data-lifecycle/contracts/support-audit-retention.md).

Migration0038 introduz ledger global audit_identity_keys somente UUID/retired, recibos de
cinco campos e holds administrativos. UPSERT id=id RETURNING retired conserva produtores
RC/RR e bloqueia restauração/reuso de identidade em outra categoria/empresa. Audit é
imutável; guardas deferred ligam DELETE, receipt.removed_at e key.retired no COMMIT.
Downgrade recusa evidências/holds/chaves retired antes de DDL. Não se escreve outra cópia
do evento excluído: recibo comprova a remoção. Em US19, hold/release geram auditoria
administrativa própria fora dos oito pares support_grant, sem copiar motivo ou
responsável para esse evento. US20 abaixo estende a elegibilidade a esses dois fatos.

Executor/admin usam RC e locks Tenant→IdentityKey→Audit→Receipt/Hold→User. Descoberta
bounded 1..100 e cursor UUID rotativo; uma transação por item, contagem depois do COMMIT,
rollback/erro fixo por falha e continuação. SIGINT/SIGTERM encerram entre itens; reinício
usa estado persistido. Status due/held/unknown pode se sobrepor. Holds não expiram com
revisão vencida; release explícito é irreversível. Responsável ACTIVE/verificado só na
criação; replay preserva fatos. CLI requer início/supervisão do operador, sem deploy.

Somente AuditEvents elegíveis saem do SQL operacional. Grants, dados dos donos, operadores,
audit global/reservas, outbox, originais e ZIPs permanecem. Sem certificado de fornecedor,
WAL/backups/restauração, novo prazo fiscal ou conclusão integral017/018/G1. Gate e
convergência limpos registrados em verification.md:123provas distintas/zero skips.
US19 concluída/convergida;BASE-182. Demais categorias017 continuam pendentes.

### 15.19. Auditoria de impedimentos liberados — IMP-017/US20

US20 reutiliza o executor US19 e limita a extensão aos pares
support_audit_retention/support_audit_hold_created e
support_audit_retention/support_audit_hold_released. R67 exige parent HoldID textual
canônico, mesmo tenant, atores User/Membership nulos, JSON objeto com somente operator
string igual a created_by/released_by. Created ocorre a partir de created_at e, se já
liberado, até released_at; release exige o par de liberação e ocorre a partir de
released_at. Nenhum fato pode estar no futuro da avaliação; igualdade de relógios não
é exigida porque o produtor consulta Clock novamente depois de persistir a transição.
Autorreferência h.event_id=a.id é negada. Não lê fonte original nem estado atual do
responsável, nem faz prova recursiva de outros audits.

Canonicalidade de created independe de liberação do parent. Prontidão exige
parent.released_at não nulo e até a avaliação. Recibo criado antes dessa liberação
mantém prova no recorded_at original; hold próprio, inclusive revisão vencida, bloqueia
até release explícito. Os 12 meses UTC inclusivos/clamped contam do próprio AuditEvent;
liberação tardia não reinicia o prazo. Parent hold/receipt e fonte já ausente não são
apagados nem reconstruídos. Snapshot.grant_ended conserva o nome/port e significa fonte
operacional encerrada, seja grant ou parent hold.

Migration0039 (revision `0039_support_hold_audit_ret`, arquivo
`0039_support_hold_audit_retention.py`) copia definições originais controladas para
helpers de grant e usa CREATE OR REPLACE nas funções públicas, preservando OIDs para
triggers e planos cacheados. support_audit_is_target delimita os oito pares grant e dois
pares administrativos; o adapter usa o mesmo predicado na descoberta/status. R67a limita
o ramo legado de prontidão a entity_type=support_grant: GrantID e HoldID podem coincidir
entre tabelas sem emprestar término do grant ao parent ativo. Upgrade altera só funções,
sem DML. Downgrade adquire locks NOWAIT e recusa qualquer receipt/hold/key retired antes
de DDL, pois recibo sem fonte não conserva categoria; sem história restaura corpos/OIDs
originais e remove helpers de0039.

Nenhuma tabela, entidade, port, CLI, configuração ou rota nova. Ledger UUID, recibo de
cinco campos, locks/RC, guards deferred, lotes1..100 e contagens pósCOMMIT permanecem.
Status due/held/unknown pode se sobrepor. Remoção continua sem gerar outra cópia audit;
administração de hold pode gerar novos fatos que seguem seu próprio prazo e parent.
US20 concluída/convergida, gate82 sem skips em verification.md. O resultado não afirma
deploy, eliminação de backups/fornecedor ou conclusão integral017/018/G1.
[Contrato](../SDD/specs/017-data-lifecycle/contracts/support-hold-audit-retention.md), BASE-184.

### 15.20. Auditoria da limpeza confirmada de exportações — IMP-017/US21

R68 adiciona exatamente tenant_export_artifact/export_purge_started e
 tenant_export_artifact/export_purged aos dez pares US19/20. Join Artifact.id::text com
entity_id e mesmo tenant; Job.id=Artifact.job_id com mesmo tenant, atores User/Membership
nulos e JSON objeto com somente job_id string canônica do Job. Só provas booleanas/datas/
IDs saem do SQL; não lê storage_key/checksum/token ou conteúdo. Todo occurred_at≤assessment.

Mínimo de limpeza é COALESCE(expires_at,created_at+7dias UTC), sem inventar purging_at.
Toda confirmação presente exige purged_at≥mínimo. Started exige Artifact PURGING/PURGED,
occurred_at≥mínimo e≤purged_at quando presente. Purged exige PURGED/purged_at e
occurred_at≥purged_at. Produtor consulta Clock depois de persistir transição; igualdade
de timestamps não é necessária. Canonicalstarted aceita PURGING, preservando recibo/hold
criado antes da confirmação; prontidão exige PURGED/purged_at≤assessment. Falha I/O,
claim perdido ou rollback pós-delete permanecem incertos enquanto PURGING, mesmo sem ZIP.
Não exige Job EXPIRED, artifact atual do Job ou outbox PROCESSED: tentativas históricas e
watchdogs pendentes são válidos. Hold próprio/revisão vencida bloqueia até release explícito.

Migration0040_export_cleanup_audit_ret (arquivo0040_export_cleanup_audit_retention.py)
copia definições controladas dos três corpos públicos0039 para helpers
support_audit_0039_is_canonical/support_audit_0039_grant_ended/support_audit_0039_is_target.
CREATE OR REPLACE preserva OIDs públicos de canonicalidade/prontidão/scope. ScopeSQL12pares
é compartilhado por adapter/status; ramo legado de prontidão limita entity_type a suporte,
sem emprestar término entre Grant/Hold/Artifact de UUID coincidente. Snapshot.grant_ended
conserva nome/port e significa fonte operacional encerrada dessas três categorias.
Upgrade só funçõesSQL, semDML;downgrade com ACCESS EXCLUSIVE NOWAIT recusa qualquer
receipt/hold/keyretired antesDDL. Semhistória restaura corpos/OIDs0039 e removehelpers0040.

Reusa ledger/recibo5campos/holds/locksRC/guardsdeferred/txporitem/lotes/contagens pósCOMMIT.
Semnova tabela/entidade/port/CLIargs/rota/configuração; descrição do parser inclui suporte
e limpeza de exportações, com entrada legada pousada.support_audit_retention. Prazo12meses
calendárioUTC/clamped/inclusivo do próprioaudit, sem reinício por confirmação tardia;
TTLdeZIP7dias inalterado. Preserva Artifact/Job/token/todosOutbox/.sealed e demais dados.
Retentor não fazI/O dearquivo/provedor nem repete limpeza/publicação. US21 concluída e
convergida,gate121sem skips emverification.md. Semdeploy/backup/fornecedor/fiscal ou
fechamento017/018G1. BASE186 e [contrato](../SDD/specs/017-data-lifecycle/contracts/export-cleanup-audit-retention.md).

US22 estende a proteção da mesma chave: build verifica selagem/existência antes de ler
originais e mantém a exclusão até o término efetivo do I/O, inclusive sob cancelamento,
timeout ou shutdown. PURGED após a limpeza comprova término desse builder e dessa cópia.
A prova é por Artifact/storage_key; não certifica outros consumidores de File. Nenhum
original é apagado por US21/US22. BASE188 e contrato export-original-fence.md.

US23 implementa leases ativas File→Artifact em `0041_export_file_leases`. O fluxo é
prepareRC→captureRR→COMMIT→admitRC→COMMIT→buildI/O→publishRC. A admissão em transação
nova READ COMMITTED trava Tenant→Job→Artifact→Files ordenados por UUID, confere scope,
tentativa e descritores atuais, e revalida autoridade/claim/deadline antes e depois das
esperas/inserts, inclusive sem originais prontos. `ExportOriginalUses` é port público
puro; o adapter knowledge usa a mesma sessão, sem commit próprio ou leitura física.
Files prontos únicos são conferidos integralmente antes de inserir em lotes de até500;
ON CONFLICT DO NOTHING forma união por cópia, preservando referências e created_at.
Falha/cancelamento/COMMIT sem sucesso impedem iniciar build; não há SQL aberto no I/O.

Lease não expira por sucesso/falha/timeout/ACK/estado do Job ou restart. Cleanup mantém
prepare→sealI/O→finish: finish salva PURGED, libera somente as leases daquela cópia e
grava auditoria na mesma transação. Rollback/claim perdido conservam proteção; watchdog
existente recupera também Artifact histórico. US22 permanece como fence do término
efetivo de I/O. Guards SQL impedem alterar leases, liberá-las antes de PURGED, mudar
descritores de File protegido ou removê-lo via FK. Âncora PURGED e guards de TRUNCATE,
inclusive CASCADE, impedem apagar a prova para restaurar admissões. Downgrade RC com
ACCESS EXCLUSIVE NOWAIT recusa leases ou âncoras antes de DDL; DROP/DISABLE TRIGGER por
administrador privilegiado não são cobertos. Detalhes relacionais em schemas.md.

BASE190; US23 implementada, gate proporcional aprovado e convergência concluída em verification.md.
Sem API/CLI/prazo/política novos ou Filepurge. Só novas admissões do fluxo atualizado são
cobertas: versões antigas e demais leitores precisam de protocolos próprios. Ausência
de leases não prova descarte seguro; fiscal/documentos específicos, backup/provedor e
017/018G1 seguem pendentes. [Contrato](../SDD/specs/017-data-lifecycle/contracts/export-original-uses.md).


## US24 — término físico das leituras comuns

US24 introduziu run_io na leitura comum, assim como em get_bounded. FileStorage.get
documenta que retorno/erro/cancelamento reconhecem término real. Cancelamento repetido ou
timeout drena Futureowned antes de propagar;resultado/erro tardio não produz sucesso à
chamada cancelada. Naquele recorte, bytes, limites, segurança, autorizações e put/delete/scan
foram preservados, sem FileReadlease ou fence por origem. Coordenação física foi
acrescentada depois, em US25; controle de conteúdo já copiado continua separado. BASE192/gate30;
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-read-completion.md).

## US25 — coordenação física local por origem

LocalFileStorage usa flock SH para get/get_bounded e EX para put/delete/revoke, por
storage_key. LOCK_NB e espera assíncrona evitam ocupar trabalhadores com flock bloqueante.
ExitStack registra ownership de FDs antes do retorno do offload; run_io drena workers
antes de sair do guard. Workers recebem rootFD protegido, sem locks aninhados. Scanners
de metadados também usam run_io. Payload root/{UUID}, formatos e limites são preservados.
Controle privado estável root/.guards/{UUID}/{.lock,.sealed} usa diretórios0700/arquivos0600,
dirFD/O_NOFOLLOW, owner/regular/nlink=1; lock e diretório de controle não são removidos.
A abertura da raiz caminha por dirFD, evitando troca de ancestral entre lstat e open.

FileAccessRevoker é port interno separado, não montado em composição/rota/CLI/worker.
revoke persiste .sealed com fsync antes de esperar EX; get/put checam revogação antes e
depois do lock, fechando novas admissões durante a espera. Só adquirir EX e concluir a
barreira/fsync confirma drenagem: marker sozinho não confirma término. Cancelamento
preserva marker sem falso sucesso; retry sempre adquire EX e drena novamente. Put já
admitido pode publicar antes da confirmação, que espera seu término. Revoke não remove
payload. Delete comum usa EX, não cria marker e permite reput de chave não revogada,
preservando compensação e retry determinístico de anexos.

Temporários novos .upload-{key.hex}-{uuid.hex}.tmp identificam a origem. Coletor seleciona
candidatos sem abrir FD de payload e obtém EX por key antes de abrir/remover o temporário,
revalidando stat/cutoff/inode/tipo e drenando I/O antes de liberar guard. Legados sem key
mantêm limpeza anterior, sem garantia de quiescência por origem. Guard/meta privados
não entram na seleção de objetos UUID nem recebem dados de negócio.

BASE194; implementação publicada, gate proporcional aprovado e convergência concluída. Sem DDL,
leaseHTTP, prazo/política novos ou Filepurge. Não há antirrestauro SQL: put concluído
ainda pode ter registro lógico tardio; is_tracked→delete do reconciler permanece não
atômico com registro. Conteúdo já em RAM/parser/resposta, subprocessos, versões antigas
e staging legado exigem protocolos próprios. Não substitui autorização dos consumidores
nem certifica eliminação/017/018G1. [Contrato](../SDD/specs/017-data-lifecycle/contracts/file-access-fence.md).

## US26 — coordenação do cadastro e coleta condicional de órfãos

FileMutationCoordinator é port separado e obrigatório nos três escritores de File
(Files.upload, AttachmentFiles.store_uploaded e store_received) e em ReconcileFiles.
O adapter usa pg_advisory_xact_lock com namespace próprio e storage_key global, na
mesma AsyncSession dos repositories. Exige READ COMMITTED antes da espera, sem commit,
unlock manual ou TTL; a transação do chamador conserva o lock até COMMIT/rollback.
Uploads humanos revalidam TenantContext/permissões e obtêm Clock atual após a espera;
store_received relê File com estado atualizado antes de verificar retry ou registrar.
MediaDownload mantém sua revalidação de claim/generation com Clock após o retorno.

PGcoord sozinho não cerca perda da conexão do coletor após is_tracked=False: outro
writer poderia registrar os bytes e o coletor antigo executar unlink depois. Por isso,
LocalFileStorage avança .guards/{UUID}/.mutation em toda tentativa de put sob EX,
inclusive FileExistsError sobre os mesmos bytes. UUID opaco canônico é publicado por
temporário privado/fsync/replace/fsyncdir, com owner/regular/nlink=1/O_NOFOLLOW; controle
inválido ou colisão falham sem parecer FileExistsError de payload. Ausência de mutation
representa legado. Não altera inode, mtime ou conteúdo do payload existente.

OrphanFileCandidate é observação técnica descartável de storage_key/mutation/dev/inode/
mtime, sem bytes ou autoridade de exclusão. OrphanFileStore separa essa manutenção do
FileStorage comum. ReconcileFiles ordena o conjunto limitado de chaves por UUID,
adquire coordenação, chama inspect_orphan sob SH ANTES da consulta global is_tracked e
só solicita discard_orphan quando o cadastro não existe. Sob EX, o descarte confere a
mesma versão/dev/inode/mtime e revalida o cutoff; ausência, objeto fresco ou divergência
retornam False. Somente unlink real seguido de fsync retorna True e entra na contagem.
Inspeção não lê bytes do payload. Não existe SQL dentro do guard filesystem.

Retry UUID5 de anexo recebido passa por put quando não há cadastro e muda a versão
mesmo ao encontrar o mesmo inode. Assim, após perda da conexão do coletor, registro
posterior invalida a observação antiga. Se a conexão do writer morre durante put, sua
transação não confirma metadata; o coletor espera o EX físico e revalida a carência.
Compensação, staging, grace default86400s, limites, upload201 e CLI existentes permanecem.

BASE196; implementação c76b8ce publicada. Gate123distintos/zero skips aprovado, incluindo
55críticos/11,48s e25novos (13FS/12PG). Ruff/formato975/mypy916/deps131, dev0041check semdiff
e APIfria health/ready/OpenAPI200 aprovados. Convergência478a0b0 e fechamento US26 concluídos.
Sem DDL/novo estado de File, política/prazo novo ou Filepurge.
O protocolo cobre escritores suportados; não certifica SQL arbitrário, restauração,
versões antigas, conteúdo já copiado em RAM/parser/resposta, backups/provedor ou
conclusão017/018G1.
[Contrato](../SDD/specs/017-data-lifecycle/contracts/file-mutation-coordination.md).

## US27 — admissão atual de vínculos a File

Migration0042_file_reference_admission acrescenta uma função VOLATILE e quatro triggers
BEFORE INSERT OR UPDATE `zz_file_reference_admission`: tenant_branding.logo_file_id,
commercial_media.file_id, document_versions.file_id e message_attachments.file_id.
Novo vínculo, mudança de tenant/File ou mudança de origin de anexo com File exige READ
COMMITTED e consulta File da mesma empresa FOR UPDATE, observando estado atual após
espera: READY, deleted_at NULL e finalidade compatível. Logo exige brand_logo; mídia,
commercial_media; versão, knowledge; anexo commercial aceita commercial_media e anexo
received/upload exige message_attachment. Lock de File dura até COMMIT/rollback do
chamador; não adquire Tenant depois de File nem reautoriza usuário/claim.

NULL e UPDATE com tenant/ponteiro inalterados, mais mesma origin para anexo, retornam
antes da exigência RC, sem revalidar histórico. FKs/CHECKs de fonte única e imutabilidade
de document_version em0017 permanecem: o guard não torna file_id mutável ou permite
desvinculação antes proibida. Nome zz preserva execução de removed_knowledge_version0037
(Tenantlock) antes do Filelock. Falhas23514 usam códigos fixos sem IDs/conteúdo;
contratos HTTP e tratamento genérico existentes permanecem.

Upgrade/downgrade exigem RC e ACCESS EXCLUSIVE NOWAIT nas mesmas cinco tabelas, em
ordem files→tenant_branding→commercial_media→document_versions→message_attachments.
Somente função nova/quatro triggers são instalados/removidos, sem backfill, mudança de
dados ou dos guards/OIDs anteriores0041/0037. Downgrade0042 não desfaz0041.

BASE198; código a6bcd80 publicado. Críticos42distintos/zero skips (25novos+17regressões),
Ruff/formato977/mypy917 aprovados; gate85 aprovado/zero skips;convergência57b426f/fechamento US27 concluídos.
Guard de admissão isolado não impedia FileUPDATE após vínculo confirmado; US28 acrescenta
a proteção complementar descrita a seguir. Não certifica payload disponível/não revogado ou
referências preexistentes; sem Filepurge/revoke/API/política nova. SQL privilegiado,
restore/versões antigas, conteúdo em RAM, fiscal/backup/provedor e017/018G1 permanecem
fora da garantia. [Contrato](../SDD/specs/017-data-lifecycle/contracts/file-reference-admission.md).

## US28 — proteção de File com referências existentes

Migration0043_file_business_references instala função VOLATILE
protect_file_business_reference e trigger zz_file_business_reference_update BEFORE
UPDATE ON files, após o guard0041. Compara os nove campos0041 tenant_id/id/status/
deleted_at/storage_key/size_bytes/checksum/original_name/mime_type mais purpose. No-op
retorna antes de exigir RC. Mudança exige READ COMMITTED e consulta quatro EXISTS por
OLD.tenant_id/OLD.id: branding.logo_file_id, commercial_media.file_id,
document_versions.file_id e message_attachments.file_id. Qualquer vínculo, em qualquer
estado, nega alteração com23514/código fixo file_business_reference_protected;
isolamento inválido usa file_business_reference_requires_read_committed.

File já está travado pelo UPDATE; a função observa estado RC atual após espera sem
adquirir Tenant ou rowlocks das origens. US27/0042 conserva admissão atual e Filelock
dos novos vínculos; US28 protege a mudança posterior. Liberação de referência só vale
após confirmação do próprio fluxo, sem nova autorização para desvincular. DELETE
continua sujeito às FKs. Não há backfill ou correção de histórico legado.

Índices novos (tenant_id,file_id) ix_commercial_media_tenant_file e
ix_document_versions_tenant_file apoiam os lookups negativos sob Filelock; anexos já
possuem índice e branding PK tenant. Upgrade/downgrade exigem RC e ACCESS EXCLUSIVE
NOWAIT em files/tenant_branding/commercial_media/document_versions/message_attachments,
na mesma ordem. Downgrade remove só trigger/função/dois índices novos, sem DML ou mudança
de OIDs/guards0041–0042. A proteção purpose é por referências de negócio: lease exclusiva
de exportação mantém os nove campos0041, sem ampliação para purpose isoladamente.

BASE200; código5817518 publicado. Críticos93distintosPASS/zero skips (46focais+47regressões),
Ruff/formato979/mypy918PASS; gate113 aprovado/zero skips;convergência25e066a/fechamento US28 concluídos. Sem Filepurge,
montagem de revoker, API/política nova ou produção. Não certifica conteúdo já copiado,
SQL privilegiado/restore/versões antigas, fiscal/backups/provedor ou017/018G1.
[Contrato](../SDD/specs/017-data-lifecycle/contracts/file-business-references.md).

## US29 — revalidação do download privado após I/O

Files.get_content mantém _read inicial, storage.get e conferência tamanho/SHA256; após
fim físico da leitura chama _read novamente. Compara oito fatos tenant_id/id/storage_key/
size_bytes/checksum/original_name/mime_type/purpose; divergência nega FileUnavailable.
Só retorna File atual+bytes quando descritor e autorização continuam válidos. Não há
refetch/retry/fallback nem comparação de Membership por igualdade: papel ainda permitido
e logo para membro ativo continuam válidos. _read reusa TenantContext e regras existentes;
contexto negado/arquivo ausente ou DELETED→404, papel insuficiente→403, indisponibilidade
ou divergência→503. Falha SQL propaga erro genérico sem entregar conteúdo/nome anterior.

Somente GET /{file_id}/content usa knowledge_retention_read_committed existente como
dependency de rota antes de get_current_identity, na mesma get_session/function. A
sessão estabelece READ COMMITTED antes da primeira query JWT, inclusive com factory RR.
Sem SQL na aplicação, assinatura/port/DTO/DDL novos ou mudança em upload/metadados/outros
leitores; corpo/headers normais são preservados. Revalidação ocorre depois do guard físico,
sem SQL sob flock. Não monta Filepurge ou revoker.

BASE202; código8f69bc1 publicado. Novos20HTTP/PG/filesystem reaisPASS/16,49s/zero skips,
Ruff/formato980/mypy919PASS; gate66aprovado/zero skips;convergênciaeaff854/fechamento US29 concluídos. JWT continua
autenticado uma vez na entrada: Files recebe ActorUUID, sem rechecagem pós-I/O de exp ou
auth_version. A segunda leitura cobre o contexto existente, sem garantia até último byte
HTTP, eliminação de RAM/cópias do cliente, política nova ou conclusão017/018G1.
[Contrato](../SDD/specs/017-data-lifecycle/contracts/private-file-revalidation.md).

## US30 — retenção da auditoria canônica do catálogo

Migration0044_catalog_audit_retention amplia de12 para24 os pares do executor existente:
resource_type/resource/service/commercial_media × created/updated/archived. Categorias
anteriores delegam aos corpos preservados em helpers0043. CREATE OR REPLACE mantém
assinaturas e OIDs dos três predicados públicos de seleção, canonicalidade e prontidão.
Não há novo port, retentor, tabela ou coluna; só a descrição da CLI existente é ampliada.

Canonicalidade exige objeto UUID canônico da mesma empresa, autoria Membership/User/
tenant coerente, ocorrência desde created_at até avaliação e versão positiva plausível
até a versão atual. Autor desativado não invalida fato histórico. Created exige versão1;
updated/archived exigem versão≥2, e archived exige status archived no evento. Detalhes têm formato
exato version/status; mídia acrescenta file_id; resource/updated também admite o formato
de dez chaves de mudança de inventário. Tipos e limites são validados antes de casts,
sem JSON arbitrário interromper o lote. Fonte ausente ou formato incoerente é preservado.
Status, arquivo e dimensões históricos não precisam coincidir com valores atuais mutáveis;
essas provas reconhecem o formato disponível, sem reconstruir todo o histórico.

Fato canônico ocorrido até a avaliação está pronto, mesmo com cadastro ativo. O prazo
continua12 meses de calendário UTC desde o próprio occurred_at, inclusivo e com ajuste
de fim de mês. Reutiliza RC, locks, ledger global, recibos de cinco fatos, holds/deferred,
rollback e contagens após COMMIT. Categorias explícitas impedem emprestar prontidão
entre UUIDs coincidentes de origens diferentes; revisão vencida não libera hold.
Upgrade/downgrade RC travam auditoria/ledger/recibos/holds/Tenant/Membership e quatro
origens de catálogo em ACCESS EXCLUSIVE NOWAIT. Downgrade recusa qualquer recibo, hold
ou chave retirada antes de DDL; sem evidência, restaura os três corpos/OIDs anteriores
e remove somente helpers/funções novos. Sem DML ou correção retroativa.

BASE204; implementação8f5da05 e gate8a46155 publicados.146 provas distintas sem skips
(19novas+91regressões SQL/migrações/metadados+36executor/CLI/catálogo/arquitetura),
Ruff/formato982, mypy920 e131 dependências aprovados; dev0044 head/check e API fria200.
Convergência93b6987 e fechamento US30 concluídos. Sentinelas preservam cadastros, preços, políticas,
reservas, alocações e Files. Não há Filepurge, conservação fiscal nova, operação em
produção ou certificação de backup/provedor/017/018G1.
[Contrato](../SDD/specs/017-data-lifecycle/contracts/catalog-audit-retention.md).

## US31 — auditoria de regras de preço e políticas

Migration0045_pricing_audit_retention acrescenta catalog_rate_rule/catalog_policy ×
created/updated/archived, passando de24 para30 pares no executor existente. Origem,
autoria, empresa, cronologia e versão precisam ser coerentes; cadastro ativo não impede
descarte após12 meses de calendário UTC desde o próprio fato. Reutiliza CLI, recibos de
cinco fatos, holds, ledger, locks RC, deferred e contagens após COMMIT.

Rate exige detalhes exatos version/target/price_unit/currency. Target histórico é
resource_type:UUID ou service:UUID canônico, ainda existente na empresa/propriedade da
regra; não precisa coincidir com o alvo atual. Unidade e moeda precisam ter formato
conhecido. Policy exige version/code/status, código ASCII não branco de1–80 caracteres,
status conhecido e archived no evento de arquivamento. Versão é string positiva canônica
até INT32 e versão da origem; created=1, updated/archived≥2. Valores históricos de
unidade/moeda/código/status não são comparados aos atuais mutáveis. Fonte ausente,
formato desconhecido ou conversão inválida preservam o evento.

Wrappers de canonicalidade capturam somente SQLSTATE22P02/22P05/22003 como unknown,
incluindo JSON válido não representável em JSONB. Falhas como55000 continuam erros,
sem fallback que esconda indisponibilidade. Cinco OIDs públicos são preservados:
três provas do executor e duas de catálogo. Três corpos são copiados para helpers0044;
as duas funções novas de preço completam os cinco helpers/funções próprios da revisão.
Upgrade/downgrade exigem RC e ACCESS EXCLUSIVE NOWAIT nas dez tabelas de auditoria,
ledger/recibos/holds/Tenant/Membership, rate_rules/catalog_policies/resource_types/services.
Sem DML/backfill. Downgrade recusa qualquer recibo, hold ou chave retirada antes do DDL;
sem evidência, restaura os corpos anteriores e remove apenas os cinco helpers/funções.

BASE206; implementação1d51a67/gateda0d04b publicados.171 provas distintas sem skips
(25novas+110regressões críticas+36complementares), Ruff/formato984, mypy921 e131 dependências
aprovados; dev0045 head/check e API fria200. Convergência1e2db86 e fechamento US31 concluídos. Sentinelas
preservam preço, texto de política, reserva e File; sem política/prazo fiscal novo,
Filepurge, produção ou certificação de backup/provedor/017/018G1.
[Contrato](../SDD/specs/017-data-lifecycle/contracts/pricing-audit-retention.md).

## US32 — retirada efetiva de conteúdo local de conversas

Migration0046_conversation_content_ret, arquivo0046_conversation_content_retention.py,
implementa epochs, holds e chaves de identidade para retirar conteúdo de conversas
fechadas após180dias inclusivos da última atividade individual comprovada por Message e
Event. Notas internas contam; cache/updated_at não substituem a prova. Apenas mensagens
inbound/text/received e internal/text/recorded qualificam; inbound exige inbox canônica. Ausência,
tempo futuro ou incoerência conservam unknown. Request/Booking diretos, indiretos ou
pelo contact_id scoped bloqueiam, mesmo sem conversation_id e sem presumir conclusão
por cancelamento/checkout. Anexos/media/outbound/handoff/notificação/captura de IA,
inbox incerta e outbox incompatível também bloqueiam. Trabalho exportador RESERVED ou
PURGING protege conteúdo mesmo com Job terminal; ZIP READY conserva seu prazo próprio.

RetainConversationContent usa ports dos donos reservations/agents/tenancy para presença
de contexto/captura/exportação, repetidos pelas provas SQL essenciais. Ordem de locks:
control try→Tenant→Root→fontes/Keys/Inbox NOWAIT, com SAVEPOINT para devolver busy sem
abortar a transação. Na mesma Tx RC, epoch pending autoriza somente o conjunto validado:
aposenta chaves, apaga Messages, limpa Inbox para payload{} e hashNULL e finaliza epoch.
Escrow/deferred impedem confirmar retirada parcial ou reutilizar epoch confirmado;
contagens entram somente após COMMIT. Epoch/keys/holds e âncoras possuem guards contra
alteração, restauração e manutenção destrutiva; downgrade é conservador antes do DDL.

Keys conservam UUID de mensagem e identidades scoped de sequence/inbox/client_key,
sem body/sender/recipient/hash original. Root e next_sequence monotônica permanecem:
conteúdo novo permite novo epoch após seu próprio prazo, sem tombstone terminal da
conversa. InboxRepository.retirement retorna projeção mínima, e get não reconstrói
InboxEvent retirado. Intake verifica assinatura/autorização e reconhece recibo antes
de comparar payload ou produzir novo uso/auditoria. ReceiveMessage consulta antes de
parsear e depois dos locks; evento antigo em RAM não rematerializa. Nota com chave
retirada recebe Conflict após autorização. Workers/webhook participantes fixam RC antes
das consultas; leitura de histórico/suporte/exportação não reconstrói conteúdo removido.

CLI `python -m pousada.conversation_content_retention` oferece `run --once`, `run --status`,
`hold`, `release-hold`, `holds` e `receipts`, com uma transação por conversa e lotes
paginados. A revisão vencida mantém o hold em vigor. O operador inicia o processo.

Core `aeab9d7` e gate `a45d0f8` publicados. Foram aprovadas 195 provas distintas, sem
skips, com 124 em PostgreSQL/HTTP e 71 unitárias ou de arquitetura. Ruff e formato
cobriram 1.004 arquivos e mypy 940. Foram aprovadas 131 dependências, o head e a
checagem do Alembic em dev na revisão 0046 e a API fria com HTTP 200. Convergência
`b9d1699` e fechamento da US32 concluídos. BASE-208 e
[Contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-content-retention.md).

## US33 — retenção de anexos recebidos e limpeza de originais locais

A revisão `0047_attachment_original_ret`, no arquivo
`0047_attachment_original_retention.py`, introduz `file_identity_keys` e
`attachment_original_retirements`. O registro técnico de intenção por epoch tem 13
campos. Chaves imutáveis vinculam globalmente o ID e a chave física do arquivo à sua
empresa. As restrições impedem reuso de uma identidade aposentada, inclusive sob
`REPEATABLE READ`. O backfill técnico preserva os arquivos legados e o downgrade
recusa evidência de retirada antes do DDL.

A elegibilidade estende o executor da US32 a mensagens recebidas com 1 a 10 posições
de mídia contíguas. A prova combina inbox canônica, `Message.media`, `Attachment`
recebido e `READY`, `File` exclusivo e evento de download processado. Identidades,
descritores e cronologia precisam coincidir. O prazo inclusivo de 180 dias parte da
última atividade comprovada da conversa fechada. Reservas e solicitações, inclusive
pelo contato, capturas, saídas, handoffs, notificações, leases, exportação ativa, holds
e trabalho pendente ou incerto protegem o conteúdo. A falta de prova preserva a origem.

Na transação `READ COMMITTED`, o executor bloqueia controle, tenant, raiz e fontes antes
de abrir o epoch pendente. O módulo de conhecimento prepara intenções e aposenta as
chaves. Conversas remove mensagens e anexos, limpa a inbox e, depois de retirar os
vínculos, conhecimento desativa cada `File` para `DELETED`. Restrições diferidas exigem
o conjunto completo antes do commit. Replay autenticado continua usando os recibos
mínimos da US32. Um hold posterior protege conteúdo futuro e a intenção já confirmada
segue disponível para limpeza.

Após o commit, o retentor lê a intenção e fecha a sessão antes do I/O. A etapa física
revoga a chave, drena operações admitidas, obtém exclusão e remove os temporários
atribuíveis e o payload, com `fsync`. Uma nova transação `READ COMMITTED` revisita as
provas, remove os metadados do `File`, incluindo nome e hash, e grava `purged_at`.
Falha ou cancelamento deixa a intenção recuperável. Dois ciclos podem repetir I/O
idempotente e apenas o commit da primeira conclusão contabiliza a limpeza.

O download privado usa `READ COMMITTED` antes do JWT. Após o I/O, reavalia autorização
e relê `Message`, `Attachment` e `File` antes de devolver conteúdo. As duas projeções
de exportação omitem originais retirados desde o primeiro commit. Arquivos ativos,
legados sem origem comprovada e arquivos de saída, mídia comercial, logo e conhecimento
seguem seus protocolos. Contatos, reservas e ZIPs `READY`, com seu prazo de 7 dias,
são preservados. A garantia física é local e limitada aos temporários atribuíveis.
RAM, transmissão, backups e cópias do provedor ficam fora da prova.

A operação usa a CLI de conversas para a retirada lógica e os holds. A CLI
`python -m pousada.attachment_original_retention` oferece `run --status` somente leitura,
`run --once` para limpeza e `receipts` por empresa e conversa. A paginação usa limite
de 1 a 100 e cursor UUID. O operador inicia a execução, sem nova rota HTTP, agendamento
ou deploy neste recorte.

Core `5086a22` e gate `6cb9e6d` publicados. O gate aprovou 235 testes distintos, sem
skips, com 49 novos, sendo 26 de PostgreSQL/HTTP, 9 de filesystem e 14 de domínio,
além de 186 regressões e provas de arquitetura. Houve um aviso de depreciação
preexistente do `BasicAuth` do SDK Twilio. O gateway de mídia foi simulado com
`FixedMediaFetcher` e dados sintéticos.
Ruff e formato cobriram 1.019 arquivos, mypy 954 e 131 dependências foram verificadas.
O Alembic confirmou o head 0047 e a checagem de schema em dev. A API fria respondeu
HTTP 200 em `/health`, `/ready` e `/openapi.json`. A convergência da US33 foi concluída em `fcf3b44`
e o IMP-017 permanece parcial. BASE-210 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/attachment-original-retention.md).

## US34 — retenção da auditoria administrativa de canais

A revisão `0048_channel_audit_retention` estende o executor de auditoria a
`channel × created`, `channel × connection_configured` e `channel × disconnected`,
totalizando 33 pares. Usa o prazo existente de 12 meses de calendário em UTC desde
`occurred_at`. A prova usa o canal e a conexão históricos por ambiente e versão e
confere o vínculo de autoria entre tenant, membro e usuário. Mudanças posteriores
de estado, configuração ou cargo são compatíveis com um evento histórico válido.

O JSON original deve conter exatamente duas chaves únicas, `provider` e `environment`,
com valores string `twilio` e `development`, `test` ou `production`, respectivamente.
Criação exige o canal e a conexão v1 no instante do evento. Configuração exige uma
conexão de versão superior criada naquele instante e a predecessora fechada no mesmo
ambiente. Desconexão requer uma única conexão comprovadamente fechada no instante do
evento, sem sucessora já criada. Fechar a predecessora ao configurar preserva a
classificação de configuração. Fontes ausentes, divergências e ambiguidades ficam
classificadas como `unknown`. Apenas os erros de conversão SQLSTATE `22P02`, `22P05`
e `22003` recebem essa classificação. Falhas de infraestrutura propagam.

As funções `channel_audit_is_target` e `channel_audit_is_canonical` são usadas pelos
wrappers `support_audit_is_target`, `support_audit_is_canonical` e
`support_audit_grant_ended`. Os três wrappers preservam os OIDs e as assinaturas, e
as famílias existentes delegam aos corpos anteriores preservados em `support_audit_0047_*`.
As cinco funções de catálogo e preços permanecem intactas. A migration exige
`READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT` em oito tabelas. O downgrade recusa
qualquer recibo, hold ou chave retirada antes do DDL. Na ausência dessas evidências,
o downgrade restaura os três corpos anteriores com seus OIDs.

O executor remove os eventos elegíveis e registra recibos com as proteções existentes.
Canais, conexões, segredos, mensagens e dados de negócio são preservados. A operação
usa a CLI existente, sem nova rota HTTP, agendamento ou deploy.

Core `6b9f014` e gate `94242db` publicados. O gate aprovou 173 testes distintos, sem
skips ou avisos. Foram 11 testes novos em PostgreSQL real (11,40 s), 145 regressões
em PostgreSQL (150,76 s) e 17 provas unitárias e de arquitetura (4,38 s). O gateway
`SyntheticChannelGateway` foi simulado. Ruff e formato cobriram 1.021 arquivos, mypy
955 e 131 dependências foram verificadas. Head e checagem do Alembic em dev na revisão
0048, HTTP 200 em `/health`, `/ready` e `/openapi.json` na API fria e `--help` da CLI
em inicialização a frio foram aprovados. A convergência da US34 foi concluída em `d00dbc1` e o
IMP-017 permanece parcial. BASE-212 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/channel-audit-retention.md).

## US35 — retenção de textos humanos entregues ou lidos

A revisão `0049_human_dispatch_retention` aplica os 180 dias às conversas fechadas
com texto humano sem mídia de saída, em estado `delivered` ou `read`. A prova verifica
autoria em `Membership` e vínculos entre tenant, mensagem, despacho, conexão e outbox.
A impressão do despacho precisa coincidir com SHA-256 do corpo em UTF-8. O evento
`send_text` deve estar processado e sem claim. A aceitação pelo SDK não basta para
comprovar entrega. É obrigatório haver um callback canônico que testemunhe o estado
final de entrega ou leitura.

A prova inclui todos os callbacks associados por mensagem, despacho ou SID na conta,
ambiente e provedor da conexão. Cada payload contém exatamente sete campos técnicos
(`connection_id`, `dispatch_id`, `error_code`, `message_id`, `provider_message_id`,
`schema_version` e `status`) e hash SHA-256 do envelope canônico, sem endereços. Os
callbacks são preservados para sua deduplicação, e `inbox_count` continua a contar
somente eventos de entrada. A última atividade individual comprovada inclui instantes
de conclusão do envio, recebimento e processamento dos callbacks. Handoff,
notificação, automação, mídia de saída, captura, hold, exportação ativa, contexto de
reserva inclusive pelo contato, divergência e efeito incerto impedem a retirada.

`dispatch_identity_keys` tem cinco campos, com ID global, tenant, conexão, SID anulável
e epoch de retirada. UPSERT protege o ID e o par conexão/SID global inclusive sob
`REPEATABLE READ`. `human_dispatch_retirements` tem dez campos, com ID do despacho,
tenant, raiz, epoch, mensagem, outbox, conexão, SID, estado do provedor e instante
original do despacho. O registro preserva os instantes da retirada no próprio epoch.
Texto, impressão de conteúdo, telefone e nome ficam fora do recibo e os recibos ficam
fora da exportação.

Na transação de retenção, o executor cria a evidência e aposenta chaves com as fontes
ainda presentes. Remove `OutgoingDispatch` e sua impressão antes de `Message` e seu
corpo, e confirma o epoch inteiro. Restrições diferidas exigem recibo, chaves, epoch
confirmado e originais retirados. Conversas com mídia recebida elegível seguem também
as regras da US33, incluindo a limpeza física após o commit. Recibos de despachos
anteriores permitem reconhecer eventos de outbox já concluídos em epochs posteriores. A raiz pode
receber nova mensagem legítima e manter a sequência crescente.

As bordas HTTP de texto, upload, mídia comercial, nota e callback usam `READ COMMITTED`
antes de JWT ou da primeira consulta. Chave retirada gera HTTP 409 antes de acessar
`FileStorage` ou enfileirar trabalho nas variantes de envio. O worker, sob o advisory
lock compartilhado, verifica o recibo antes de ler o corpo ou chamar o gateway. Um
callback autenticado, com conta, tenant, conexão, IDs, SID e endereços opcionais
congruentes com a identidade de contato atual, retorna `None` para a origem retirada.
A confirmação do SDK exige o SID exato e o mesmo vínculo. Divergência é recusada.
Replays reconhecidos não geram novo inbox, uso, auditoria, prova ou envio. Mensagens
ativas seguem o fluxo existente.

As seis funções públicas preservam assinaturas e OIDs, com cópias exatas dos corpos
0048. A migration exige `READ COMMITTED` e `NOWAIT`. O downgrade recusa evidência de
US35 e preserva as estruturas e epochs das US32 e US33. A operação usa a CLI de
conversas e os holds existentes, sem nova API, agendamento ou deploy.

Core `8b193a9` e gate `8640253` publicados. Foram aprovados 195 testes distintos, sem
skips, com 25 novos em PostgreSQL/HTTP/filesystem, 12 de domínio da fundação e 158
regressões e provas de arquitetura. PostgreSQL 17, Chroma, HTTP, JWT, validação de
assinatura e filesystem foram reais e locais. `SyntheticTextSession` e
`SyntheticReceivedMedia` simularam transporte e mídia, com Twilio e LLM reais ainda
pendentes de validação. O gate registrou o aviso
preexistente do `BasicAuth` do SDK Twilio. Ruff e formato cobriram 1.030 arquivos,
mypy 963 e 131 dependências foram verificadas. A revisão 0049 ficou no head em dev e
a checagem do Alembic passou. A API fria retornou HTTP 200 em `/health`, `/ready` e
`/openapi.json`. `--help`, `run --status` somente leitura com contagens zero em dev e
a resolução isolada dos grupos de 5 e 11 FKs passaram. A convergência da US35 foi concluída em `df4cbe2` e o IMP-017 permanece parcial. BASE-214 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/human-dispatch-retention.md).

## US36 — retirada cadastral de contatos com conteúdo já retirado

A revisão `0050_contact_erasure` abrange a primeira cardinalidade de um `Contact`, uma
`ContactIdentity` e uma raiz de conversa fechada com conteúdo inteiramente retirado e
epochs concluídos. O prazo inclusivo de 180 dias parte da atividade individual mais
recente comprovada em cadastro, identidade, controle e atividade de origem dos epochs.
Os instantes técnicos do expurgo anterior ficam fora do cálculo. Contexto de reserva
ou solicitação, inclusive pelo contato, capturas, holds ativos, exportação ativa,
handoff, notificações, recibos ou intenções de `File` ou `Dispatch`, trabalho incerto
e fontes não reconhecidas preservam o conjunto.

`contact_erasures` tem 14 campos. Seu UUID v4 é a âncora opaca. Os três IDs cadastrais
existem transitoriamente no registro pendente e ficam nulos ao concluir. A tabela
`contact_opaque_identity_keys` tem quatro campos e reserva UUIDs v4 globalmente com
tenant, tipo e marca de retirada, sem FK ao recibo ou tradução para a âncora. Os dados
legados vivos mantêm seu ID. Novas inserções dos três cadastros usam UUID v4, com UPSERT
e verificação de tenant, tipo e aposentadoria, inclusive sob `REPEATABLE READ`.

A transação usa `READ COMMITTED`, advisory lock da raiz, lock do tenant e `NOWAIT`
nas fontes, com savepoint para `busy`. Depois de provar elegibilidade, prepara o
recibo, avança o fence MVCC do tenant, remapeia referências permitidas, retira
`ConversationEvents`, contato, identidade e conversa e conclui o recibo. Assim desaparecem
nome, telefone e os UUIDs v5 derivados do telefone. Epochs concluídos, chaves de mensagem
retiradas e holds liberados têm vínculo exclusivo com conversa viva ou âncora apagada.
O ramo apagado remove `client_message_key` e conserva chaves técnicas de deduplicação.
Restrições diferidas exigem ausência das fontes e a conclusão na mesma transação.
Falha de commit reverte a retirada. Ciclos concorrentes só contabilizam a conclusão
confirmada.

Em `AuditEvent`, o remapeamento muda apenas `entity_id` ou `details.conversation_id`,
conforme o produtor e a prova canônica. Preserva chave, tenant, ator, ação, instante,
motivo, demais detalhes e a retenção de 12 meses. Em outbox, só o envelope terminal
canônico `agents.pilot.message.v1` admite remapeamento de `conversation_id`. A detecção
de referências examina JSON original, inclusive chaves repetidas, strings decodificadas
e escapes Unicode antes de conversões que possam perder a informação. Metadado
inconclusivo bloqueia a retirada. A revisão preserva seis OIDs e corpos anteriores
exatos. Manutenção usa `READ COMMITTED` e `NOWAIT`, e o downgrade recusa evidência de
retirada ou identidade aposentada antes do DDL.

Reentrega de inbox velha recebe ACK cedo, antes de parsear o payload. Para entrada
nova, busca-se o vínculo vivo, adquire-se o advisory da raiz e o lock do tenant, e
revalida-se o vínculo. Mudança durante a espera exige retry antes de qualquer efeito.
O legado vivo segue reutilizável. Um SID novo após retirada pode criar os três UUIDs
v4 sem recuperar nome, identidade ou história do cadastro removido. Leitores de
contato, conversa e eventos fixam `READ COMMITTED` antes do JWT ou da primeira consulta e
revalidam acesso sob o lock do tenant. O fence invalida capturas e exportações com
snapshot antigo. Admissão de reservas e notas coordena a mesma fronteira, sem reintroduzir
referências aposentadas e preservando replays de comandos já aceitos.

O operador usa `python -m pousada.contact_retention run --status` para leitura de
contagens e `run --once --limit 20 [--after-id UUID]` para uma rodada explícita. O limite
é de 1 a 100, com uma transação por conversa. `receipts --tenant-id UUID --limit 20`
lista recibos completos por empresa, com os IDs cadastrais antigos nulos. A operação
não acrescenta rota HTTP, agendamento ou deploy. ZIPs `READY` mantêm os 7 dias próprios.
Cópias já entregues, em trânsito, em memória, em backups ou no provedor ficam fora da
prova local.

Core `6b2400f` publicado e confirmado. O gate aprovou 293 testes distintos, sem skips,
com avisos preexistentes do `BasicAuth` do SDK Twilio. PostgreSQL e Chroma locais foram
reais, e os transportes do SDK usaram dados sintéticos. Ruff e formato cobriram 1.043
arquivos, mypy 975 e 131 dependências foram verificadas. A revisão 0050 ficou no head
em dev, sem operações novas na checagem do Alembic. A API fria retornou HTTP 200 em
`/health`, `/ready` e `/openapi.json`. A CLI fria resolveu 31 tabelas e 185 FKs, e a
consulta de status em dev retornou zero candidatos, elegíveis e retirados, sem mutação.
A convergência da US36 foi concluída em `1940ce0` e o IMP-017 permanece parcial. BASE-216 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/contact-erasure.md).

## US37 — retenção da auditoria operacional de conversas

A revisão `0051_conversation_audit_ret` amplia de 33 para 42 os pares do executor
de auditoria. Os nove pares seguem o prazo vigente de 12 meses de calendário em UTC
desde `occurred_at`.

| Categoria e ações | Prova exigida |
| --- | --- |
| `conversation` com `started`, `assumed`, `released`, `closed` e `reopened` | Raiz viva da empresa e `ConversationEvent` com sujeito, revisão, ação e instante correspondentes. A variante humana prova vínculo histórico entre membro e usuário. A sistêmica exige inbox processada e aposentada, vinculada pela chave de mensagem. |
| `conversation_content_retention` com `content_removed` | Epoch concluído da raiz viva e do mesmo tenant, com instante e contagens exatos. |
| `conversation_content_retention` com `content_hold_created` e `content_hold_released` | Impedimento de conteúdo da raiz viva, com identificação do operador e cronologia compatíveis com a ação. O impedimento de origem precisa estar expressamente liberado para retirar sua auditoria. |
| `conversation_policy` com `updated` | Política atual do tenant com versão, `reopen_mode`, `updated_at` e `updated_by_membership_id` correspondentes. A autoria exige o vínculo de membro e usuário no tenant. |

Mudanças posteriores na raiz ou o ator hoje desabilitado não invalidam um fato
histórico comprovado. Versões antigas da política sem prova, referências opacas da
US36 sem raiz viva e fontes ausentes ou divergentes ficam como `unknown`. A validação
confere o JSON original e rejeita chaves repetidas antes da conversão para JSONB,
inclusive quando escapes representam a mesma chave. Entre erros de conversão,
somente `22P02`, `22P05` e `22003` são classificados como evidência inconclusiva.
Falhas operacionais propagam. Holds ativos sobre a auditoria, inclusive com revisão
vencida, protegem o evento. A liberação mantém a data original de elegibilidade.

O executor aposenta `AuditKey` antes do `DELETE`. O guard reavalia a prova na mesma
transação, com um helper independente da prova de remapeamento da US36. Os três
wrappers públicos, `support_audit_is_target`, `support_audit_is_canonical` e
`support_audit_grant_ended`, preservam OIDs e assinaturas, com cópias exatas dos
corpos em `support_audit_0050_*`. A assinatura pública de seleção continua
`support_audit_is_target(audit_events)`. O helper `conversation_audit_is_target`
recebe `TEXT, TEXT`. Para os 33 pares anteriores, os wrappers delegam aos corpos
preservados. A revisão mantém as seis funções da 0050 e seu protocolo de remapeamento.

A migration altera funções e exige `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`
antes do DDL. O downgrade recusa recibo, hold ou chave de auditoria aposentada antes
de restaurar os três corpos anteriores. As tabelas, modelos, ports e fontes de
negócio permanecem. O operador usa `python -m pousada.support_audit_retention`, com
a autoridade, os comandos e o protocolo existentes.

Core `1d1ec52` publicado e confirmado. O gate aprovou 192 testes distintos, sem
skips, com 16 novos em PostgreSQL e 176 outros. Ruff e formato cobriram 1.045
arquivos, mypy 976 e 131 dependências foram verificadas. Head e checagem do Alembic
em dev na revisão 0051, API fria com HTTP 200 em `/health`, `/ready` e
`/openapi.json`, e CLI de auditoria fria com help e status somente leitura, com
contagens zero, passaram. A validação usou serviços locais e transporte sintético.
Nenhum retentor mutante foi executado em dev. A convergência da US37 foi concluída em `4803095`
e o IMP-017 permanece parcial. BASE-218 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-audit-retention.md).

## US38 — retirada cadastral com originais recebidos já purgados

A revisão `0052_purged_original_erasure` amplia a elegibilidade para um `Contact`, uma
`ContactIdentity` e uma raiz fechada e sem conteúdo. Todos os originais recebidos
associados precisam ter purga comprovada. A prova terminal confere cronologia da
intenção, vínculo exato da chave aposentada, ausência de `File`, `Attachment`,
`Message` e referências, e evento técnico canônico de download, processado, sem claim
nem erro. A prova também vincula a chave de mensagem recebida ao epoch correto e
preserva a fronteira com a inbox aposentada. Ausência de bytes ou metadados, por si
só, não prova purga. Timestamp técnico não reinicia os 180 dias da última atividade
individual. Intenção pendente, data futura, referência desconhecida, hold ativo mesmo com
revisão vencida, reservas ou evidência de despacho preservam o conjunto.

Na mesma transação da retirada, sob advisory da raiz, lock do tenant e `NOWAIT` nas
fontes, a auditoria é remapeada enquanto a fonte está viva. O epoch passa para o ramo
opaco, seguido de chaves, holds liberados e intenções purgadas, antes do `DELETE` dos
três cadastros. A intenção mantém 13 campos com `conversation_id` nulo. Sua âncora
é derivada do epoch, que referencia o recibo cadastral concluído. A FK viva de três
colunas torna-se diferida e a FK estável de duas colunas mantém o vínculo com o
epoch. As provas diferidas exigem a transição inteira no commit e preservam a chave
de arquivo e o evento técnico original. A retirada cadastral não executa I/O físico.

O evento `attachment_original_retirement / purged` só admite remapeamento se for
sistêmico, vinculado à intenção e à data exata de purga, e se o JSON original tiver
exatamente três campos string únicos, `conversation_id`, `file_id` e `epoch_id`,
com valores comprovados. Associação pelo ID da intenção permite encontrar metadados
incertos. Duplicidade, ambiguidade ou forma desconhecida preservam o conjunto. Apenas
`details.conversation_id` é remapeado. Os demais fatos e o prazo vigente de 12 meses
continuam aplicáveis.

`get` do repositório retorna uma intenção viva, a projeção terminal
`PurgedAttachmentOriginalReceipt` ou `None`. A projeção contém somente `id`,
`tenant_id`, `epoch_id` e `purged_at`. Escritas atrasadas por `save`, `deactivate_file`
e `remove_metadata` rejeitam o registro opaco. A conclusão e o ciclo retornam
`already_purged` ao reler a confirmação, antes de novo trabalho físico ou efeito.
Operação física admitida antes dessa confirmação mantém a conclusão idempotente da US33.
Os dez pontos públicos de
SQL mantêm seus OIDs, com cópias exatas `poce_0051_*`, e o guard da transição de
epoch e os três wrappers da US37 permanecem intactos. A manutenção usa
`READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`. O downgrade recusa qualquer intenção
com `conversation_id` nulo antes do DDL.

Core `3918af2` e gate `e58af0c` publicados e confirmados. Foram aprovados 165 testes
distintos, sem skips, com 20 novos em PostgreSQL e 145 complementares, incluindo
seis unitários novos. Ruff e formato cobriram 1.048 arquivos, mypy 978 e 131
dependências foram verificadas. A revisão 0052 está no head em dev, sem operações
novas na checagem do Alembic. A API fria retornou HTTP 200 em `/health`, `/ready` e
`/openapi.json`. As CLIs de originais e contatos aprovaram help e status somente
leitura com contagens zero. A validação usou transporte externo simulado, sem
retentor mutante em dev, fornecedor real ou deploy. A convergência da US38 foi concluída em `c335701` e o IMP-017 permanece parcial. BASE-220 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/purged-original-contact-erasure.md).

## US39 — retenção da auditoria de purga de originais

A revisão `0053_original_purge_audit` amplia de 42 para 43 os pares do executor com
`attachment_original_retirement / purged`. O prazo vigente de 12 meses de calendário
em UTC começa em `occurred_at`, que coincide com `purged_at` da intenção. O evento
é sistêmico, com ator usuário e membro nulos, tenant e UUID canônico da intenção.
O JSON original deve conter exatamente três campos string únicos, `conversation_id`,
`file_id` e `epoch_id`, com os valores comprovados. A validação rejeita chaves
duplicadas após decodificar escapes, campos extras e origens com mais de um evento
associado. Forma incerta classifica o evento como `unknown`. Entre erros de conversão,
somente `22P02`, `22P05` e `22003` recebem essa classificação. Falhas de infraestrutura
propagam.

As provas `contact_original_is_terminal`, `contact_original_matches_epoch` e
`conversation_content_epoch_complete` são reutilizadas. Na fonte viva, intenção e
epoch apontam para a mesma raiz do tenant. Na fonte opaca, a âncora aponta para
`ContactErasure` concluída, com os três IDs antigos nulos e cronologia finita
`purged_at ≤ recorded_at ≤ erased_at`, em que as duas últimas datas são do recibo
cadastral. O detalhe da conversa contém a raiz no primeiro caso e a âncora no segundo.

A prova de origem independe de `AuditKey` viva. Na revalidação histórica de recibo de
auditoria, a retirada cadastral pode ser posterior ao instante original de avaliação.
A exclusão atual no ramo opaco exige `erased_at` até a avaliação corrente. O gate
exercitou a sequência de hold e recibo de auditoria com fonte viva, liberação do hold,
retirada cadastral e remoção da auditoria, mantendo o aniversário original. Holds
ativos protegem mesmo com revisão vencida.

Os três wrappers `support_audit_is_target`, `support_audit_is_canonical` e
`support_audit_grant_ended` mantêm assinaturas e OIDs. Os 42 pares anteriores delegam
às cópias exatas `support_audit_0052_*`. As dez funções públicas da 0052 e os dados de
negócio, recibos dos originais e do cadastro, chaves e purga física permanecem. A
migration altera somente funções SQL, com `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`.
O downgrade recusa qualquer recibo, hold ou chave aposentada de auditoria antes do
DDL. A operação usa a autoridade, a CLI e a transação existentes.

Core `64b9153` e gate `05e2eea` publicados e confirmados. Foram aprovados 113 testes
distintos, sem skips, com 18 críticos (16 novos e dois de compatibilidade da US38) e
95 complementares selecionados. A cobertura inclui os 42 pares anteriores e regressões
da US37, da US38, de unidade e de arquitetura. Ruff e formato cobriram 1.050 arquivos,
mypy 979 e 131 dependências foram verificadas. A revisão 0053 ficou no head em dev,
sem novas operações na checagem do Alembic. A API fria retornou HTTP 200 em `/health`,
`/ready` e `/openapi.json`. Help e status somente leitura da CLI de auditoria passaram
com contagens zero. A validação usou transporte externo simulado, sem retentor mutante
em dev, fornecedor real ou deploy. A convergência da US39 foi concluída em `0814b6b` e o IMP-017
permanece parcial. BASE-222 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/original-purge-audit-retention.md).

## US40 — retirada de conhecimento carregado e do original local

A revisão `0054_knowledge_original_ret` aplica o processo de retenção a um documento
inteiro de upload, arquivado ou excluído, com uma única versão v1 `READY`, sem
ponteiro publicado e com um único `File` de conhecimento, exclusivo e `READY`. A
prova R62 verifica escritores e eventos terminais, manifesto e limpeza integral dos
vetores. A carência é de 30 dias (720 horas) desde `WholeCleanupJob.created_at`, o
marco durável da retirada integral. Holds, capturas, leases, compartilhamento,
divergências e trabalhos incertos preservam a origem.

Na transação lógica, o retentor bloqueia o tenant e o documento e usa `NOWAIT` nas
fontes antes de avançar o fence e revalidar a prova. A fonte permite projetar os quatro UUIDs
de tenant, documento, arquivo e chave de armazenamento. O agregado físico tem seis
campos com `removed_at` e `purged_at` derivados do recibo e da origem técnica. A
origem SQL guarda quatro campos e `file_identity_keys` passa a ter cinco, com
marcadores mutuamente exclusivos para anexo e conhecimento. A mesma transação
registra a prova de retirada, reserva a identidade, apaga o conteúdo e as cópias
exclusivas de SQL e desativa o `File`. Restrições diferidas exigem o conjunto completo.

Após o commit, o ciclo físico lê a origem em transação curta e encerra a sessão antes
de chamar `RetiredOriginalStorage.purge_retired`. A operação sela a chave, drena o
I/O admitido e remove o payload e temporários atribuíveis. Uma nova transação confirma
a exclusão dos metadados de `File` e `purged_at` atomicamente. Retry conserva a origem
pendente após falha ou cancelamento, com contagem somente após confirmação. Origem já
purgada encerra antes de novo I/O. A leitura de metadados de arquivo usa `READ COMMITTED`
antes do JWT. Exportações excluem arquivos marcados por retirada de anexo ou de
conhecimento. As proteções de leases e leituras após I/O continuam em vigor.

Cinco OIDs públicos são preservados, com cópias exatas `knowledge_original_0053_*`.
A manutenção exige `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`. Após os locks, a
revisão valida nominalmente `fk_file_identity_keys_retirement` como `IMMEDIATE` e
retorna a restrição a `DEFERRED` antes do DDL. Isso resolve eventos pendentes do
backfill em upgrades encadeados com arquivos vivos na mesma transação. O downgrade
recusa origem, marcador de conhecimento ou recibo de upload já retirado antes do DDL. Os
contratos de conhecimento manual, anexos recebidos e os 43 pares de auditoria são
preservados.

`python -m pousada.knowledge_retention` executa a retirada lógica. Para a etapa física,
`python -m pousada.knowledge_original_retention run --status` é somente leitura e
`run --once --limit 20 [--after-document-id UUID]` executa um lote explícito. O limite
é de 1 a 100. O status físico mostra contagens `total`, `pending` e `purged`. A
operação usa a autoridade existente, com início explícito pelo operador.

Core `3aa7008` publicado. O gate aprovou 222 testes distintos, sem skips, com 71
críticos e 151 complementares, totalizando 131 integrações, 81 unitários e 10 de
arquitetura. O fluxo de upload usou parser real e Chroma local, com embeddings
determinísticos em lugar do transporte externo. Ruff e formato cobriram 1.063
arquivos, mypy 991 e 131 dependências foram verificadas. A revisão 0054 ficou no head
em dev, sem operações novas na checagem do Alembic. A API fria retornou HTTP 200 em
`/health`, `/ready` e `/openapi.json`. As três CLIs avaliadas passaram em processo
frio, com ajuda e status somente leitura, saída 0 e contagens zero. A convergência da
US40 foi concluída em `bba9c70`. BASE-224 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-original-retention.md).

## US41 — retirada de versões de metadados do mesmo original

A revisão `0055_knowledge_metadata_ret` amplia a retenção do documento de upload
inteiramente retirado a conjuntos com 2 a 100 versões `READY`, consecutivas da v1 à vN.
Todas referenciam o mesmo `File` de conhecimento, exclusivo do documento, e o hash de
cada versão coincide com o checksum do arquivo. A cronologia exige v1 criada até a
criação do arquivo e as versões posteriores criadas a partir desse instante. O prazo
vigente de 30 dias parte do marco durável de retirada integral.

A prova R62 continua exigida para todas as fontes. Versão `draft` fica sem publicação
concluída. Cada `superseded` exige publicação própria concluída, sucessora comprovada
por referência e revisão e limpeza direcionada à versão antiga, vinculada à revisão
e ao instante da sucessora. Havendo publicação, há exatamente uma versão `archived`,
com publicação própria e vínculo ao marco de limpeza integral. As revisões de publicação cobrem
toda a faixa da revisão 1 até a anterior à retirada integral. A sequência é a das
revisões de publicação, o que permite, por exemplo, publicar v1, v3 e v2 nessa ordem.
História incompleta, versões ou arquivos divergentes, referências compartilhadas,
holds, capturas e leases preservam a origem.

Antes de apagar as fontes, o recibo lógico confirma correspondência um a um entre
todas as versões e suas chaves, incluindo ID, tenant, documento, ordinal, chave do
cliente e instante de criação. O guard final exige ausência das fontes de todas as
chaves, com original e chave de arquivo compatíveis em cada etapa. A transação retira
todas as versões e desativa o único arquivo de forma indivisível. A etapa física
reutiliza a sequência SQL, filesystem e SQL da US40 para purgar esse mesmo original
uma única vez, com retry e contagem após commit.

A migration altera somente três funções, preservando assinaturas, OIDs e cópias
exatas `knowledge_0054_*`. O ramo singular delega à semântica da 0054. Conhecimento
manual, anexos e os 43 pares de auditoria conservam suas provas. O downgrade usa
`READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`, permite evidência singular compatível
e recusa recibos de upload removidos com múltiplas chaves antes do DDL. Modelos, ports,
CLIs, autoridade e operação física são os mesmos.

Core `64c2633` publicado e confirmado. O gate aprovou 89 testes distintos, sem skips,
com 49 críticos e 40 complementares, totalizando 52 de integração, 27 unitários e 10
de arquitetura. O fluxo usou upload, parser e Chroma locais com embeddings
determinísticos simulando o transporte externo. Ruff e formato cobriram 1.066 arquivos,
mypy 993 e 131 dependências foram verificadas. O upgrade de dev até o head 0055
passou, com checagem do Alembic sem novas operações e HTTP 200 em `/health`,
`/ready` e `/openapi.json` na API fria. As três CLIs avaliadas passaram em processo
frio, com ajuda e status somente leitura, saída 0 e contagens zero. A convergência da
US41 foi concluída em `e953e3e`. BASE-226 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-metadata-original-retention.md).

## US42 — retirada de todos os originais exclusivos de um documento

A revisão `0056_knowledge_multi_original` amplia o retentor de 30 dias para um
documento de upload integralmente retirado com vários originais exclusivos. Cada
grupo de versões `READY` sobre um mesmo arquivo precisa ser contíguo, com hash,
cronologia, publicações e limpeza comprovados. A prova R62 e a sequência completa
das revisões de publicação permanecem obrigatórias. O SQL emite o conjunto de origens
somente quando todos os grupos são válidos. Uma única origem continua a usar a prova
da 0055.

O retentor bloqueia tenant e documento e obtém os locks das fontes, incluindo todos
os arquivos e suas chaves, com `NOWAIT` antes de avançar o fence. A mesma transação
prepara recibo e chaves de todas as versões, grava e marca todas as origens e confirma
a retirada lógica enquanto as fontes ainda podem ser verificadas. A prova exige
correspondência exata entre origens e intenções e entre versões e chaves. Depois,
remove os registros de conteúdo e desativa todos os arquivos. A transação confirma por
inteiro ou reverte. Hold, captura, lease, vínculo compartilhado ou prova inconclusiva
em uma origem protege o documento inteiro.

Cada origem tem ciclo físico próprio. Após uma leitura curta em `READ COMMITTED`, o
processo fecha a sessão e limpa o arquivo local. Uma nova transação remove os
metadados do arquivo exato e confirma seu `purged_at`. O guard diferido aceita
origens pendentes e purgadas do mesmo documento quando cada uma conserva os vínculos
e fatos de seu estado. A contagem física é por arquivo confirmado após commit. A
contagem lógica segue por documento.

Na CLI `python -m pousada.knowledge_original_retention`, o cursor usa
`(document_id, file_id)` do último arquivo tentado. `--after-document-id` sozinho
começa depois do documento inteiro. `--after-file-id` exige o documento e avança
dentro dele. Ao esgotar a página final, ambos os cursores voltam a nulo. Falha ou
ocupação mantém o arquivo pendente para nova varredura. Cursor e fim de varredura
indicam progresso do lote. Purga confirmada depende de `purged_at` de cada original.

A tabela de origens permanece com quatro campos, com PK em `file_id`, sem unicidade
redundante e com índices por documento e arquivo. As três funções de origem,
conclusão e guarda do recibo mantêm OIDs e cópias exatas `knowledge_0055_*`. A
manutenção requer `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`. O downgrade para a
0055 recusa documento com mais de uma origem antes do DDL, inclusive com todas
purgadas. Casos de uma origem e várias versões seguem compatíveis.

Core `ebe483f` e gate `4fe3374` publicados e confirmados. Foram aprovados 110 testes
distintos, sem skips, com 67 críticos e 43 complementares sem sobreposição. São 57
de PostgreSQL/filesystem, 43 de domínio e 10 de arquitetura. Três testes de fronteira
foram acrescentados no gate, sem correção funcional. Ruff e formato cobriram 1.070
arquivos, mypy 996 e 131 dependências foram verificadas. O upgrade em dev chegou ao
head 0056, a checagem do Alembic ficou sem novas operações e a API fria respondeu HTTP
200 em `/health`, `/ready` e `/openapi.json`. Três CLIs passaram em ajuda e status
somente leitura e o grafo de FKs de 38 tabelas resolveu em processo frio sem HTTP.
A US42 convergiu em `c041a70` e está fechada. BASE-228 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-multi-original-retention.md).

## US43 — retirada de conteúdo de encaminhamento manual e notificação lida

A revisão `0057_handoff_content_ret` cobre dois históricos comprovados com início em
IA, um encaminhamento manual dirigido em `WAITING_HUMAN` e fechamento nesse estado ou
após assunção `HUMAN` pelo mesmo destinatário. A única notificação interna corresponde
ao encaminhamento e está lida até o fechamento que o resolveu. Transferência,
reabertura, devolução, automação, controles adicionais ou fonte incerta preservam o
conjunto. A prova valida revisões, escopo, cronologia e auditoria original do produtor
manual. O JSON original exige `control_version` e `target_membership_id` em strings,
com chaves únicas após decodificação. Auditoria ausente ou desconhecida é impeditiva.
O prazo segue os 180 dias da última atividade comprovada da conversa. A leitura da
notificação até o fechamento não introduz um prazo autônomo. As proteções anteriores
de reserva, captura, hold, exportação e efeitos incertos continuam vigentes.

Sob locks de controle, tenant, raiz e fontes com `NOWAIT`, o executor abre o epoch e
registra o recibo com as fontes ainda presentes. Preserva a retirada existente de
mensagens e inbox, remove notificação e encaminhamento e deixa somente `Event.reason`
nulo no evento de encaminhamento. Motivo e resumo saem com o encaminhamento. Evento,
fatos, ator, destinatário, auditoria e cadastro permanecem. O guard diferido exige
recibo e fontes retiradas no conjunto completo. A prova é por corte do epoch e
preserva a validade do histórico quando há novo recebimento legítimo. A operação da
US43 preserva o cadastro. A US44 define a operação cadastral posterior.

`handoff_content_retirements` guarda cinco UUIDs, tenant, epoch, encaminhamento,
notificação e evento. `handoff_content_identity_keys` guarda ID, tenant, tipo e
indicador de retirada. A PK `(entity_kind, id)` preserva a possibilidade histórica de
IDs coincidentes em tipos diferentes. UPSERT impede restauração da identidade
aposentada, inclusive sob `REPEATABLE READ`. Três OIDs são preservados com cópias
exatas `conversation_content_0056_*`. Cinco guards de `TRUNCATE` protegem evidências
e fontes. A revisão mantém as provas da 0050, da 0052 e dos 43 pares de auditoria.
O downgrade recusa recibos ou identidades aposentadas antes do DDL.

GET de notificações e POST de leitura fixam `READ COMMITTED` antes do JWT. Continuam
usando os mesmos DTOs, `no-store`, autorização do destinatário e locks de tenant. A
operação usa a CLI de conteúdo existente. A composição registra `CommercialMedia`
para resolver o grafo de FKs de 47 tabelas a frio sem importar HTTP.

Core `298a952` e gate `70f8050` publicados e confirmados. Foram aprovados 85 testes
distintos, sem skips, com 66 em PostgreSQL/HTTP, nove de domínio e dez de arquitetura.
Os 51 críticos incluem 19 da fundação. O complemento acrescenta 34 PostgreSQL, com
dez de arquitetura reexecutados e contados uma única vez. As provas de reabertura
via produtor real e de duas constraints diferidas foram ajustadas sem correção SQL
funcional no gate. Ruff e formato cobriram 1.079 arquivos, mypy 1.004 e 131 dependências
foram verificadas. Dev chegou ao head 0057, Alembic ficou sem novas operações, a API
fria respondeu HTTP 200 em `/health`, `/ready` e `/openapi.json`, e as três CLIs
passaram em ajuda e status somente leitura. A US43 convergiu em `1fba59a` e está
fechada. BASE-230 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-content-retention.md).

## US44 — retirada cadastral após encaminhamento manual já retirado

A revisão `0058_handoff_contact_erasure` admite os dois fluxos da US43 no retentor
cadastral, desde que o encaminhamento seja o único impedimento restante. Exige recibo
terminal, chaves aposentadas, fontes removidas e epochs completos. A avaliação usa
180 dias desde a última atividade comprovada, inclusive atividade posterior. A
limpeza técnica não reinicia o prazo. Reservas, capturas, exportação ativa, despachos,
holds e fontes incertas preservam o conjunto. A prova viva exige a auditoria manual
canônica, com autoria e instante correspondentes e revisão e destinatário comprovados
no JSON original.
Ausência ou divergência da auditoria preserva a origem.

Sob os locks existentes, a transação remapeia apenas `AuditEvent.entity_id` da
auditoria manual enquanto a origem está viva e preserva os detalhes originais e as
identidades globais de equipe. Move epochs e demais referências permitidas para a
âncora opaca. Preserva como testemunhas `handoff` e `closed` no fluxo direto e inclui
`assumed` no outro. Cada testemunha perde `conversation_id` e recebe o marcador
privado `handoff_retirement_epoch_id` apontando para o próprio epoch do recibo. ID,
tenant, revisão, fato, ator, destinatário, modos e instante são imutáveis e `reason`
continua nulo. Outros eventos elegíveis e as três raízes são retirados antes de
concluir `ContactErasure`. A prova opaca usa as testemunhas exatas e independe de
raiz, auditoria ou papel atual. Um audit posteriormente ausente não é recriado.

O recibo de encaminhamento de cinco campos, a chave de quatro, `ContactErasure` de
14 e os seis contadores são preservados. `event_count` registra o total original,
incluindo eventos removidos e reancorados. A revisão conserva seis OIDs e cópias
exatas `contact_handoff_0057_*` e cria dois helpers para validar testemunhas opacas e
sua transição. A manutenção usa `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`. O
downgrade recusa evento opaco antes do DDL. As proteções da 0050, da 0052 e os 43
pares de auditoria permanecem aplicáveis.

Domínio, DTOs, ports, CLI e autorização permanecem. O mapper recusa evento opaco
na projeção de conversa viva. Novas exportações filtram eventos sem `conversation_id`
e omitem o marcador privado. A operação cadastral continua explícita pela CLI existente.

Core `fe669da` e gate `c5541b7` publicados e confirmados. O gate aprovou 93 testes
distintos, sem skips, com 35 críticos e 58 complementares sem sobreposição. São 83
de PostgreSQL/HTTP e dez de arquitetura. Ruff passou, o formato cobriu 1.065 arquivos
em `src`, `tests` e `migrations`, mypy cobriu 1.006 e 131 dependências foram
verificadas. Dev chegou ao head 0058, Alembic ficou sem novas operações e a API fria
respondeu HTTP 200 em `/health`, `/ready` e `/openapi.json`. Ajuda e status somente
leitura das quatro CLIs passaram e 291 FKs foram resolvidas a frio sem HTTP. A
US44 convergiu em `ef5899d` e está fechada. BASE-232 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-contact-erasure.md).

## US45 — auditoria de encaminhamento manual e testemunhas opacas

A revisão `0059_handoff_audit_retention` acrescenta `conversation / handoff` como
44º par. Para os pares de assunção e fechamento, a alteração reconhece somente as
testemunhas opacas dos dois fluxos da US44. Os 43 pares anteriores e seus ramos vivos
mantêm as provas anteriores. O prazo inclusivo de 12 meses de calendário em UTC parte
de `occurred_at` de cada auditoria, com ajuste para o fim do mês.

No ramo vivo, a prova do encaminhamento manual permite criar hold assim que o evento
existe, antes de leitura da notificação, fechamento ou recibo da US43. A prontidão
para excluir permanece falsa até a conclusão cadastral da US44. No ramo opaco, a
prova usa as duas ou três testemunhas da US44 e comprova o evento de cada auditoria,
com autoria histórica de usuário e membro, instante, revisão e destinatário quando
aplicável. Valida o JSON original antes de JSONB, com duas strings e chaves únicas no
encaminhamento (`control_version`, `target_membership_id`) e uma na assunção e no
fechamento (`control_version`). Origem ambígua ou duplicada protege o evento. A prova
independe de chave de auditoria viva, papel atual ou presença das demais auditorias.

A canonicalidade aceita recibos e holds registrados antes da US43 ou da retirada
cadastral. Para a avaliação histórica, a estrutura opaca atual pode comprovar o fato
mesmo com retirada cadastral posterior. A prontidão da remoção exige `erased_at` igual
ou anterior à avaliação atual. Hold ativo protege mesmo com revisão vencida. A
liberação mantém o aniversário original.

A migration altera somente funções. `conversation_audit_is_target`,
`conversation_audit_is_canonical` e `conversation_audit_parent_ended` preservam OIDs,
com cópias exatas `conversation_audit_0058_*`. O helper
`conversation_handoff_audit_proof` retorna os dois booleanos de canonicalidade e
prontidão. Os wrappers `support_audit_*` permanecem intactos. Os recibos de auditoria
de cinco campos, chaves de dois e holds de dez mantêm seus mínimos, sem copiar payload
ou IDs da raiz. Recibos e chaves de encaminhamento, `ContactErasure`, eventos e epochs
permanecem. A manutenção usa `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`. O downgrade
recusa qualquer recibo, hold ou chave aposentada da auditoria antes do DDL, porque os
mínimos compartilhados não identificam a origem. O operador usa a CLI existente.

Core `2d8a889` e gate `4ae18b5` publicados e confirmados. Foram aprovados 71 testes
distintos, sem skips, com 54 de PostgreSQL/HTTP, sete unitários e dez de arquitetura.
São 24 críticos e 47 complementares sem sobreposição. Testes históricos da 0051 e da
0053 isolam a própria revisão, projetam todas as colunas efetivas e restauram o head.
As provas de guard foram preservadas, sem correção funcional SQL. Ruff passou, formato
cobriu 1.068 arquivos em `src`, `tests` e `migrations`, mypy 1.008 e 131 dependências
foram verificadas. Dev chegou ao head 0059, Alembic ficou sem novas operações e a API
fria respondeu HTTP 200 em `/health`, `/ready` e `/openapi.json`. As CLIs de auditoria
e cadastro passaram em ajuda e status somente leitura. A resolução fria de 297 FKs
passou sem HTTP. A US45 convergiu em `150b939` e está fechada. BASE-234 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-audit-retention.md).


Correção de convergência T431/FR-386: GET e POST de notificações usam o helper de
leitura com lock do Tenant e revalidam as claims do JWT após a espera, incluindo
versão e janela de validade. O POST mantém um único lock. Contratos e permissões
públicos são os mesmos; token revogado/expirado recebe401 sem marcar a notificação.
17provas focais adicionais aprovadas; gateUS45 final soma88distintos.

US45 fechada em `150b939`, com gatefinal88 e correçãoFR386 `5fa9189`; IMP017parcial.

## US46 — leitura tardia da notificação dirigida

A revisão `0060_handoff_late_notification` preserva os dois fluxos manuais da US43,
com fechamento direto ou assunção pelo mesmo destinatário antes de fechar. A única
notificação dirigida passa a satisfazer a prova quando `read_at` é finito, igual ou
posterior à criação e igual ou anterior à avaliação. A primeira leitura válida pode
ocorrer após o fechamento, inclusive depois dos 180 dias. A próxima avaliação pode
retirar sem espera adicional se as demais condições forem satisfeitas. A notificação
não lida preserva o conjunto. A leitura conserva a atividade de negócio da conversa.

A única alteração funcional é o limite superior da leitura, de `root.closed_at`
para `assessment`, em `handoff_content_live_source(uuid, uuid, timestamptz)`. A
função preserva OID, `STABLE`, retorno de três UUIDs e cópia exata
`handoff_content_0059_live_source`. No epoch pendente, a avaliação fica fixada em
`recorded_at`. Leituras posteriores a esse instante podem habilitar outro corte.
Revalidação, locks, atomicidade da retirada de mensagens, cópia da inbox, encaminhamento,
notificação e motivo livre, e contagem após commit seguem o protocolo existente.

O recibo de cinco UUIDs e a tabela de chaves de identidade com quatro campos mantêm o formato.
`read_at` fica fora do recibo. As testemunhas do epoch, a retirada cadastral explícita
da US44 e os 12 meses por fato de auditoria da US45 permanecem válidos. Holds,
reservas, capturas, exportações, despachos, automação, transferências, notificações
extras e origem desconhecida continuam impeditivos. A proteção de JWT atual da
T431 permanece em vigor. A 0060 altera somente SQL, sem novos campos, helpers,
rotas ou runtime Python.

A manutenção usa `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`. O downgrade recusa
qualquer recibo de encaminhamento ou chave de encaminhamento ou notificação aposentada
antes do DDL, pois o recibo não contém o horário de leitura. Fontes vivas sem essa
evidência podem voltar à 0059. O downgrade restaura o corpo e o OID e remove apenas a
cópia de segurança da função.

Core `5d6264a` e gate `64d6689` publicados e confirmados. Foram aprovados 41 testes
distintos em PostgreSQL/HTTP, sem skips, com 18 críticos e 23 complementares sem
sobreposição. Dez provas de arquitetura do gate final da US45 foram reutilizadas
sem nova execução ou contagem. O gate não exigiu correção funcional SQL. Ruff e
formato cobriram 1.071 arquivos em `src`, `tests` e `migrations`, mypy 1.010 e 131
dependências foram verificadas. Dev chegou ao head 0060, Alembic ficou sem novas
operações e a API fria respondeu HTTP 200 em `/health`, `/ready` e `/openapi.json`.
As CLIs de conteúdo, cadastro e auditoria passaram em ajuda e status somente leitura
e 297 FKs foram resolvidas a frio sem HTTP. A US46 convergiu em `d5084a5` e está fechada.
BASE-236 e [contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-late-read-retention.md).

US46fechada/convergida em `d5084a5`, gate41 e0060confirmados, IMP017parcial.

## US47 — retenção de atendimento devolvido à IA e encerrado

A revisão `0061_handoff_release_retention` reconhece a sequência exata `STARTED` 1,
`HANDOFF` 2, `ASSUMED` 3 pelo destinatário, `RELEASED` 4 de `HUMAN` para `AI` e
`CLOSED` 5 em `AI`. A devolução resolve o encaminhamento, com ator e horário do
evento de devolução. O fechamento posterior pode ter autor autorizado diferente.
A raiz termina em `AI` sem responsável. A prova exige um encaminhamento manual e
uma notificação dirigida, com leitura válida até a avaliação conforme a US46.
O prazo de 180 dias parte da última atividade de negócio. As proteções de inbox,
reservas, capturas, exportações, holds, efeitos e fontes incertas permanecem.

O conteúdo é retirado pelo mesmo protocolo atômico de epoch, recibo, chaves de
identidade e redação do motivo livre. Na retirada cadastral, o próprio epoch do
recibo ancora exatamente quatro eventos opacos, encaminhamento, assunção, devolução
e fechamento. O evento de início é retirado com os outros dados cadastrais.
`event_count` preserva cinco eventos originais. Recibo, chaves, `ContactErasure`,
epoch, contadores e projeção da fonte mantêm seus formatos.

A prova de auditoria opaca inclui `released` no mesmo prazo de 12 meses de calendário
em UTC desde o próprio fato. A auditoria de devolução pode ser retirada legitimamente
com a raiz viva, pelas regras anteriores, e sua presença não é requisito para
retirar conteúdo ou cadastro. A auditoria manual permanece requisito da prova viva e
fica protegida até a retirada cadastral completa. Os 44 pares e seus prazos permanecem.

Cinco funções preservam assinaturas, OIDs e cópias exatas `handoff_release_0060_*`.
O único helper novo verifica a cadeia por seus próprios eventos e instante de
avaliação. A única mudança de restrição permite `released` no ramo opaco de
`conversation_events`. Sem DML, novos campos ou mudança de domínio, DTO, CLI ou
autoridade. Sob `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`, o downgrade recusa
história de recibo da revisão de controle 5, devolução opaca ou chave aposentada com
prova insuficiente antes do DDL. Ramo legado das revisões 3 e 4 pode voltar à 0060,
inclusive com testemunhas opacas válidas.

Core `060d8a0` e gate `bf563e0` publicados e confirmados. Foram aprovados 58 testes
distintos, sem skips, com 32 críticos e 26 complementares. São 48 de
PostgreSQL/HTTP e dez de arquitetura. Ruff e formato cobriram 1.074 arquivos, mypy
1.012 e 131 dependências foram verificadas. Dev e teste ficaram no head 0061,
checagem do Alembic sem novas operações, API fria com HTTP 200 em `/health`,
`/ready` e `/openapi.json`, ajuda e status somente leitura das CLIs de conteúdo,
cadastro e auditoria e resolução fria de 297 FKs passaram. A US47 convergiu em `5267dd6`
e está fechada. BASE-238 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-release-retention.md).

## US48 — assunção por outro membro autorizado

A revisão `0062_handoff_other_assumer` admite assunção por membro autorizado distinto
do destinatário original nos dois fluxos assumidos da US43 e da US47. O destino do
encaminhamento, o responsável nele registrado e o destinatário da notificação única
continuam a identificar o mesmo membro original. O membro que assume precisa pertencer
ao tenant. Sua assunção preserva as permissões da notificação. Na prova com um segundo
membro `ATTENDANT`, a listagem retornou `[]` e a tentativa de marcar a notificação
original como lida retornou HTTP 404. A leitura pelo destinatário original, inclusive
após os 180 dias, habilita a próxima avaliação sem espera adicional.

No fechamento humano da revisão 4, a raiz fica atribuída ao ator de `ASSUMED`. O
encaminhamento é resolvido no instante e pelo ator de `CLOSED`. Na devolução da
revisão 4 e fechamento da 5, o helper exige ator de `ASSUMED` presente e o vínculo
ao destinatário original continua na notificação. A devolução resolve o encaminhamento
e a conversa fecha em IA. O ator autorizado que resolve ou fecha pode ser diferente.
A prova mantém todos os impedimentos, as regras de leitura tardia da US46, os 180
dias da última atividade e os 12 meses de cada fato de auditoria.

A retirada cadastral conserva três testemunhas opacas e conta quatro eventos originais
no fechamento humano. No fluxo de devolução, conserva quatro testemunhas e conta
cinco eventos originais. O recibo de cinco UUIDs, chaves de quatro campos,
`ContactErasure` de 14, epoch, projeção de três UUIDs, eventos e contadores mantêm
seus formatos. A auditoria manual mantém sua regra até retirada cadastral completa.

Quatro funções preservam assinaturas e OIDs, com cópias exatas
`handoff_assumer_0061_*`. A migration altera somente funções existentes. O
downgrade sob `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT` verifica cada recibo no
próprio epoch e escopo vivo ou opaco. Na revisão 3, exige apenas o testemunho de
encaminhamento com destinatário. Nas revisões 4 e 5, exige encaminhamento e assunção
com destinatário e ator iguais. Recibo com outro membro, prova incerta ou chave
aposentada sem recibo impede downgrade antes do DDL. Histórias legadas compatíveis
podem voltar à 0061, inclusive opacas. Runtime, modelos, ports, DTOs, casos de uso e
CLI são preservados.

Core `6607c89` e gate `328d1bf` publicados e confirmados. Foram aprovados 43 testes
distintos em PostgreSQL/HTTP, sem skips, com 31 críticos e 12 complementares. Dez
provas de arquitetura da US47 foram reutilizadas sem reexecutar ou recontar. Ruff e
formato cobriram 1.077 arquivos, mypy 1.014 e 131 dependências foram verificadas.
Dev e teste ficaram no head 0062, Alembic sem operações pendentes, API fria com HTTP
200 em `/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura das
três CLIs e resolução fria de 297 FKs passaram. A US48 convergiu em `1720f9e` e está fechada. BASE-240 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-other-assumer-retention.md).

## US49 — encaminhamento manual sem destinatário definido

A revisão `0063_handoff_broadcast_retention` admite encaminhamento manual sem alvo
explícito e sem responsável no encaminhamento. Exige exatamente uma notificação
real `in_app` vinculada ao encaminhamento e criada no mesmo instante, com destinatário
próprio e leitura comprovada até a avaliação. No fechamento direto de revisão 3,
a raiz fecha em espera. Na revisão 4, fecha em modo humano com o ator de assunção
como responsável, que pode diferir do destinatário da notificação. Na revisão 5,
devolução resolve o encaminhamento e a conversa fecha em IA, com autor autorizado
independente. A leitura segue a regra da US46 e mantém o prazo de 180 dias a partir
da atividade de negócio. Recibos, chaves, epoch, eventos, contadores e fonte mantêm
seus formatos. A retirada cadastral conserva duas, três ou quatro testemunhas
opacas, com contagem original de três, quatro ou cinco eventos.

A auditoria de encaminhamento sem alvo exige JSON original com a única chave
string `control_version`, com revisão comprovada. Um encaminhamento dirigido usa
também `target_membership_id`. Chaves duplicadas após decodificação, valores nulos
ou numéricos, campos extras e divergência de revisão preservam a origem. Com a raiz
viva, o fato de auditoria é comprovado pelo evento e pela autoria de usuário e membro.
A prova independe do encaminhamento ou notificação atuais, de leitura, fechamento,
recibo de conteúdo e papel atual. Holds e recibos registrados antes da retirada
podem ser revalidados mesmo após nova notificação emitida por nova entrada para outro
membro. A notificação extra preserva conteúdo e cadastro. A remoção da auditoria
manual exige retirada cadastral completa. O prazo de 12 meses conta do próprio fato.

A migration altera seis funções, com assinaturas e OIDs preservados e cópias exatas
`handoff_bcast_0062_*`. O helper existente da cadeia permite alvo nulo. As demais
provas e os ramos dirigidos seguem seus contratos. Sem DDL de tabelas, DML, novos
campos, helpers ou mudanças no runtime Python, modelos, ports, DTOs ou CLIs. Sob
`READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`, o downgrade recusa recibo sem alvo,
prova incerta ou chave aposentada sem recibo antes do DDL. O
preflight também encontra recibo de auditoria vinculado a fato sem alvo com raiz
viva, incluindo holds ativos ou liberados. A correspondência usa o sujeito
normalizado e a evidência original, sem depender da notificação atual. Histórias
dirigidas de revisões 3 a 5, inclusive assunção por outro membro e testemunhas opacas,
podem voltar à 0062.

Core `5e7c1ca` e gate `889c7c0` publicados e confirmados. Foram aprovados 58 testes
distintos em PostgreSQL/HTTP, sem skips, com 45 críticos e 13 complementares. Dez
provas de arquitetura da US47 foram reutilizadas sem reexecutar ou recontar. Uma
expectativa de teste foi ajustada para a auditoria canônica que continua `unknown`
para remoção quando `parent_ended` é falso. Só o caso afetado foi reexecutado, sem
correção funcional SQL. Ruff e formato cobriram 1.080 arquivos, mypy 1.016 e 131
dependências foram verificadas. Dev e teste ficaram no head 0063, Alembic sem
operações pendentes e API fria com HTTP 200 em `/health`, `/ready` e `/openapi.json`.
Ajuda e status somente leitura das três CLIs e resolução fria de 297 FKs passaram.
A US49 convergiu em `8ac49de` e está fechada. BASE-242 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-broadcast-retention.md).

## US50 — retenção com a notificação interna original ainda não lida

A revisão `0064_handoff_unread_notification` amplia os três fluxos manuais terminais,
dirigidos ou sem alvo, quando há exatamente uma notificação interna original ainda
`unread`. A raiz precisa estar fechada e o encaminhamento resolvido. A prova exige
`read_at` nulo, `updated_at = created_at`, criação finita até a avaliação, escopo e
chave de deduplicação coerentes e vínculo original ao destinatário. Os detalhes de
auditoria continuam a exigir uma ou duas strings conforme o alvo. O caso `read`
delega à prova da 0063. Leitura futura, relógios incertos, notificações extras,
automação, holds, reservas, capturas, exportação e efeitos mantêm as proteções.

O aviso interno ainda não lido pode ser removido com as demais cópias após os 180
dias da última atividade de negócio. A transação não atualiza estado, horário ou
ator para simular leitura. O recibo guarda os mesmos cinco UUIDs, sem indicador de
leitura. A chave de identidade de quatro campos, `ContactErasure` de 14 campos,
epoch, fonte de três UUIDs, eventos e contadores mantêm os formatos. Após a retirada
cadastral, permanecem duas, três ou quatro testemunhas opacas, com contagens originais
de três, quatro ou cinco. Os 12 meses por fato da auditoria e os holds históricos
seguem o protocolo anterior. Uma tentativa de leitura autorizada em espera pelo lock
recebe HTTP 404 se a retirada confirmar primeiro.

`handoff_content_live_source` mantém OID, assinatura, volatilidade `STABLE` e
retorno de três UUIDs, com cópia exata `handoff_content_0063_live_source`. A migration altera essa
função e preserva tabelas, dados, outros OIDs, campos, helpers, runtime, domínio,
modelos, ports, casos de uso e CLI. Sob `READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT`,
o downgrade recusa qualquer recibo ou chave aposentada de encaminhamento e
notificação antes do DDL, incluindo histórico `read`. Os cinco UUIDs do recibo
deixam o estado de leitura fora da evidência. Fontes vivas sem histórico continuam
compatíveis com a 0063.

Core `6f1b539` e gate `edf154b` publicados e confirmados. Foram aprovados 62 testes
distintos em PostgreSQL/HTTP, sem skips, com 46 críticos e 16 complementares. As seis
variantes comprovam retirada sem atualização de leitura, sequência cadastral e
auditoria. Três regressões adaptam a prova negativa para relógio divergente e usam
consulta de fonte somente leitura antes dos cenários de leitura real, preservando
autoridade e atomicidade. A migration verifica a proteção de `unread` na 0063 e a
recusa de downgrade com evidência `read` legada. Dez provas de arquitetura da US47
foram reutilizadas sem reexecutar ou recontar. Nenhuma correção funcional SQL.

Ruff e formato cobriram 1.083 arquivos, mypy 1.018 e 131 dependências foram
verificadas. Dev e teste ficaram no head 0064, Alembic sem operações pendentes, API
fria com HTTP 200 em `/health`, `/ready` e `/openapi.json`, ajuda e status somente
leitura das três CLIs e resolução fria de 297 FKs passaram. A US50 convergiu em `29e0811` e está fechada. BASE-244 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-unread-retention.md).

## US51 — conjunto original de notificações internas

A revisão `0065_handoff_notification_sets` admite de 2 a 100 avisos `in_app`
originais de um único encaminhamento manual sem alvo, nos três fluxos terminais.
Cada aviso tem destinatário distinto, deduplicação própria, criação no instante do
encaminhamento e prova coerente de `read` ou `unread`. O universo inclui todo aviso
que referencia a raiz **ou** o encaminhamento. Qualquer aviso extra, tardio,
inconsistente ou fora do escopo impede a retirada do grupo inteiro. Cem avisos
comprovados são aceitos. Com 101, o grupo inteiro é protegido. A prova de aviso
singular da 0064 e os prazos de 180 dias e 12 meses permanecem.

A prova retorna uma origem por aviso e a transação registra um recibo de cinco
UUIDs por aviso. A PK passa para `notification_id`. Três unicidades são removidas e
três índices escopados por tenant passam a cobrir epoch, encaminhamento e evento.
As duas FKs existentes permanecem. O helper de cobertura só permite aposentar as
chaves do encaminhamento e de todos os avisos quando os recibos correspondem ao
conjunto inteiro. A mesma guarda vale para SQL direto. Evidência parcial não reduz
o universo a verificar e a prova diferida impede confirmar retirada incompleta.

Na transação, o adapter remove todos os avisos, depois o encaminhamento, e redige
uma vez o motivo do evento. O helper de ausência verifica o grupo terminal inteiro.
Referência de outbox a qualquer aviso irmão protege a conversa. A retirada cadastral
deduplica testemunhas por evento e epoch antes de remapear. A auditoria deduplica o
ID do evento antes de avaliar ambiguidade, preservando a rejeição de fatos distintos
incompatíveis. Holds e recibos antigos mantêm datas. Uma leitura autenticada que
aguarda o lock continua sujeita a HTTP 404 se a retirada confirmar antes.

Oito funções preservam OIDs e cópias exatas `handoff_set_0064_*`. Os dois helpers
tipados provam cobertura e ausência, sem dados novos. O downgrade sob
`READ COMMITTED` e `ACCESS EXCLUSIVE NOWAIT` recusa histórico plural ou incerto
antes do DDL. Preserva singulares compatíveis `read` ou `unread`, vivos ou opacos,
inclusive com outra pessoa na assunção. Domínio, ports, casos de uso, DTOs, CLIs e
autorização permanecem. A fixture aumenta a equipe somente por parâmetro explícito.

Core `5a515f8` e gate `da76bd1` publicados e confirmados. O resultado final aprovou
59 testes distintos, sem skips, com 32 críticos e 17 complementares em
PostgreSQL/HTTP e dez de arquitetura. Dois casos tiveram problemas iniciais na
montagem do teste, com JWT expirado após avanço de relógio e uso do nome incorreto
da coluna de ID de auditoria. Só os casos afetados foram reexecutados após correção
dos testes, sem correção funcional SQL. Ruff e formato cobriram 1.086 arquivos, mypy
1.020 e 131 dependências foram verificadas. Dev e teste ficaram no head 0065,
Alembic sem novas operações, API fria respondeu HTTP 200 em `/health`, `/ready` e
`/openapi.json`, e passaram ajuda e status somente leitura das três CLIs e resolução
fria de 297 FKs. A US51 convergiu em `d3a146d` e está fechada. BASE-246 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-notification-sets.md).

## US52 — prova de origem de avisos tardios

O arquivo `0066_handoff_late_notification_sets.py` usa a revisão
`0066_handoff_late_notice_sets`, com 29 caracteres dentro do limite de 32 do Alembic,
e sucede a 0065. A prova cobre os mesmos três fluxos terminais com um encaminhamento
manual sem alvo e 2 a 100 avisos lidos, não lidos ou mistos. O conjunto precisa conter
ao menos um aviso original e incluir todos os avisos ligados à raiz ou ao
encaminhamento. Aviso tardio exige criação depois do encaminhamento e até sua
resolução. No fluxo de devolução à IA, `RELEASED` encerra a janela.

Para cada aviso tardio, a prova confirma vínculo entre mensagem, inbox e chave de
identidade canônicas no mesmo escopo. A inbox foi processada no instante de criação
do aviso. Seu recebimento precisa ser igual ou anterior à última mensagem registrada
no encaminhamento. O recebimento pode preceder o encaminhamento, com processamento
durante sua atividade. A prova mantém as datas distintas. Uma mensagem na fila antes
do encaminhamento pode, portanto, comprovar um aviso criado depois dele. A origem
canônica de cada aviso é obrigatória para retirar o conjunto.

`handoff_content_live_source` mantém um OID e a cópia exata
`handoff_content_0065_live_source`. Grupos originais e casos singulares continuam a
delegar à prova anterior. Permanecem o recibo de cinco UUIDs, a PK por notificação,
cobertura integral, prova terminal, retirada cadastral e auditoria. A migration
altera funções SQL, sem novos helpers, campos, DML, runtime, modelos, domínio, ports,
casos de uso, CLI ou autorização. O downgrade recusa qualquer histórico plural
antes do DDL, inclusive grupos originais da 0065. Os mínimos não guardam a origem
temporal de cada aviso. Singulares legados compatíveis podem voltar à 0065, inclusive
`read` e `unread`, origem opaca e assunção por outro membro.

Core `b17660b` e gate `e0b7f9f` publicados e confirmados. Foram aprovados 42 testes
distintos em PostgreSQL/HTTP, sem skips, com 25 críticos e 17 complementares. A
primeira coleta falhou por um import incorreto no teste e não executou nenhum caso
PostgreSQL. A falha foi arquivada separadamente e o import corrigido, sem alteração
funcional SQL. Dez provas de arquitetura da US51 foram reutilizadas sem reexecução
ou recontagem. A fixture de mensagem recebida antes do encaminhamento é opcional e
preserva os padrões existentes. O teste negativo da US49 mantém as asserções de
hold, recibo e proteção com um aviso tardio de relógio incerto. As novas provas
mantêm o registro anterior do hold com aviso tardio canônico, retirada cadastral e
auditoria posterior.

Ruff e formato cobriram 1.089 arquivos, mypy 1.022 e 131 dependências foram
verificadas. Dev e teste ficaram no head 0066, Alembic sem novas operações, API fria
com HTTP 200 em `/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura
das três CLIs e resolução fria de 297 FKs passaram. A US52 convergiu em `4347fb7` e está fechada. BASE-248 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-late-notification-sets.md).

## US53 — executor coordenado de retenção local

`composition/data_retention.py` chama os ciclos públicos de conteúdo de conversa,
retirada cadastral e auditoria, nessa ordem. Cada candidato conserva a transação do
executor de origem. A coordenação usa a mesma fábrica de sessões e relógio, sem sessão
compartilhada ou transação externa. O limite é de 1 a 100 candidatos por etapa. Os
cursores são independentes e voláteis. Cada etapa volta ao início quando alcança seu
próprio fim de varredura. Um novo processo começa com todos os cursores vazios.
`DataRetentionCursors` e `DataRetentionCycleResult` são dataclasses congeladas, e
os cursores ficam fora da representação e da saída pública.

Falha fora do tratamento por candidato registra `failed: 1` na etapa, mantém seu
cursor anterior e permite que as etapas independentes prossigam. O resultado só
contabiliza retiradas confirmadas pelos ciclos. Uma falha posterior preserva os
commits anteriores. O executor verifica a solicitação de parada antes de cada etapa.
Etapa ainda não iniciada por parada aparece como `null` na saída. Cancelamento
propaga e as transações mantêm suas regras de rollback e commit.

O ponto de entrada `python -m pousada.data_retention` delega a
`modules/tenancy/presentation/data_retention_cli.py`. `run --once` executa uma rodada,
`run --status` consulta as contagens sem mutação e `run` inicia o modo contínuo
explicitamente, com espera interrompível de um segundo entre rodadas. `--limit`
tem faixa 1 a 100 e padrão 100. `SIGINT` e `SIGTERM` sinalizam parada. A CLI remove
os handlers e fecha os recursos ao terminar. O código 0 indica sucesso, 1 indica
falha operacional ou de etapa e 2 indica argumento ou configuração inválida. O modo
contínuo acumula a indicação de falha até sair.

A saída JSON contém apenas contagens de `content`, `contacts` e `audit`. Erros de
argumento e configuração são genéricos. IDs, cursores, dados pessoais, valores de
configuração e texto bruto de exceções ficam fora da saída. A CLI reutiliza o
`JsonLogFormatter` e os comandos individuais permanecem disponíveis. A revisão de
banco continua `0066_handoff_late_notice_sets`. Schema, SQL, domínio, modelos,
ports, HTTP e critérios existentes são preservados. A operação exclui coordenação
global persistida, cron, início automático, purga física e deploy.

Core `e2e7f30` e gate `8d65ad4` publicados e confirmados. Foram aprovados 40 testes
distintos, sem skips, com nove em PostgreSQL e CLI/HTTP, 21 unitários de controle
com dublês e dez de arquitetura. As provas reais abrangeram as três etapas, paginação
independente, reinício, concorrência, falha de commit em cadastro após conteúdo,
cancelamento, parada e hold. A CLI foi exercitada com `--once` em banco dedicado de
teste e `--status` sem mudança de dados. Loop e sinais foram testados em unidade.
O gate reutilizou as provas SQL da US52 sem reexecutar ou recontar. Nenhuma falha
funcional ocorreu. Ruff e formato cobriram 1.094 arquivos, mypy 1.027 e 131
dependências foram verificadas. Dev e teste mantiveram a revisão 0066, Alembic ficou
sem novas operações e a API fria respondeu HTTP 200 em `/health`, `/ready` e
`/openapi.json`. Ajuda e status somente leitura das quatro CLIs e resolução fria de
297 FKs passaram. Os testes de loop e sinais não certificam um daemon de produção.
A US53 convergiu em `f8c8322` e está fechada. BASE-250 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/coordinated-data-retention.md).

## US54 — histórico manual completo no primeiro corte

A revisão `0067_handoff_manual_history` sucede `0066_handoff_late_notice_sets`. No
primeiro corte com encaminhamento, a prova cobre a cadeia contígua da abertura em
IA na revisão 1, pelo encaminhamento manual inicial na revisão 2, até o fechamento
final na revisão 3 a 100. A cadeia pode incluir novos encaminhamentos manuais,
assunção, reassunção, transferência com encaminhamento ativo, devolução e reabertura
em IA. Dados incertos, corte anterior com encaminhamento e os demais impedimentos
preservam todo o conjunto.

Cada encaminhamento mantém seu destinatário original e uma resolução comprovada
pelo próprio evento. A transferência muda o responsável na raiz. O produtor continua
a criar um aviso próprio com referência à raiz, sem referência direta ao encaminhamento,
no instante e com a chave de deduplicação da transferência. A prova associa esse
aviso ao encaminhamento ativo pela cadeia. Todos os 1 a 100 avisos ligados à raiz ou
aos encaminhamentos precisam de origem única como original, tardio comprovado ou
transferência. A origem tardia usa o corte de processamento da própria resolução.
Empates que tornem a última mensagem incerta preservam o histórico.

Os recibos por notificação preservam cinco UUIDs e a fonte retorna três. A cobertura
precisa incluir o epoch inteiro antes de aposentar qualquer chave, inclusive em SQL
direto. A transação aposenta uma chave por aviso e por encaminhamento distinto e
remove os avisos e encaminhamentos pelos conjuntos exatos. O motivo livre é redigido
uma vez por evento de encaminhamento. A retirada cadastral move testemunhas únicas
das revisões 2 até o fim do próprio corte. Controles posteriores não invalidam a
prova terminal do prefixo. Para a forma nova, o cadastro fica protegido se a raiz
já tiver controles fora do corte. A limpeza de controles posteriores de legados
0066 mantém a regra anterior.

A auditoria de transferência é o 45º par do executor. Encaminhamentos de revisões
posteriores à 2 e transferências podem comprovar seu próprio prefixo ainda com a
raiz viva, sem depender dos avisos atuais. Holds e recibos históricos continuam
válidos, e a exclusão de auditoria manual de encaminhamento ou transferência exige
retirada cadastral completa. Os 12 meses continuam a contar de cada fato.

A migration preserva 12 OIDs e cópias exatas `handoff_history_0066_*`, acrescenta
dois helpers puros tipados e altera somente o `CHECK` de sujeito para admitir
transferência e reabertura em testemunhas opacas. Três arquivos de infraestrutura
ajustam os conjuntos retirados e o `CHECK` do modelo. Domínio, ports, casos de uso,
produtores, CLI, HTTP e campos permanecem. O downgrade preserva históricos
compatíveis da 0066, singulares ou plurais, lidos ou não lidos, originais ou tardios,
inclusive assunção por outro membro e estado opaco. Recusa antes do DDL novas
formas incompatíveis, inclusive de cinco ou nove controles, e recibos de auditoria
incompatíveis de encaminhamento ou transferência antes do recibo de conteúdo.

Core `031b782` e gate `1dbb47d` publicados e confirmados. Foram aprovados 88 testes
distintos, sem skips, com 65 críticos e 23 complementares. São 78 testes de
PostgreSQL/HTTP, manutenção e funções e dez de arquitetura. Dos 52 casos principais,
38 exercitam fluxos e proteções reais e 14 usam entradas virtuais tipadas para
funções PostgreSQL. Outros 13 provam manutenção. Uma colisão inicial de alias
SQL foi corrigida e seis casos focais reexecutados com sucesso. Ruff e formato
cobriram 1.097 arquivos, mypy 1.029 e 131 dependências foram verificadas. Dev e
teste ficaram no head 0067, Alembic sem operações, API fria com HTTP 200 em
`/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura das quatro
CLIs e resolução fria de 297 FKs passaram. A validação é local. A US54 convergiu em `2c015fa` e está fechada. BASE-252 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-history-retention.md).

## US55 — executor coordenado de conhecimento e originais locais

`composition/knowledge_data_retention.py` executa a retirada lógica de conhecimento
e depois a purga de originais locais autorizados, reutilizando os dois ciclos
públicos. Cada etapa mantém seu cursor em memória, um ID para documentos e o par
documento e arquivo para originais. O fim de cada varredura reinicia seu próprio
cursor. Uma nova execução começa sem cursores. O limite é de 1 a 100 candidatos por
etapa. Os cursores ficam fora da representação e da saída pública.

Nenhuma transação abrange as duas etapas. A etapa lógica confirma a retirada e a
autorização do original antes da etapa física. A exclusão física ocorre fora de SQL,
e a purga só conta após o commit de confirmação. Falha após excluir o arquivo deixa
o recibo pendente. Uma nova rodada confirma de forma recuperável, sem recriar os bytes.
Falha de etapa registra `failed: 1`, preserva seu cursor e permite progresso de
pendências independentes já autorizadas. Parada observada antes da etapa deixa sua
contagem `null`. Cancelamento propaga, preservando commits anteriores.

A entrada `python -m pousada.knowledge_data_retention` usa a apresentação em
`modules/knowledge/presentation/knowledge_data_retention_cli.py`. `run --once` roda
uma rodada, `run --status` consulta contagens em modo somente leitura sem instanciar
armazenamento, e `run` inicia explicitamente o modo contínuo, com uma pausa
interrompível de um segundo. `SIGINT` e `SIGTERM` sinalizam parada e os recursos são
fechados ao sair. Códigos 0, 1 e 2 indicam, respectivamente, sucesso, falha observada
e uso ou configuração inválidos. O modo contínuo conserva a indicação de falha até a
saída. O stdout contém somente contagens JSON de `knowledge` e `originals`.

A operação usa credenciais locais de operador. Domínio, ports, casos de uso,
produtores, modelos, schema, prazos, origens, autorização e HTTP são preservados.
As CLIs individuais e a operação coordenada da US53 continuam nos mesmos contratos.
A revisão permanece `0067_handoff_manual_history`, sem nova migration ou agendamento.

Core `2b488f2` e gate `5da645a` publicados e confirmados. Foram aprovados 47 testes
distintos, sem skips, com 24 unitários de controle com dublês, 13 integrações
PostgreSQL/Chroma/filesystem/HTTP e dez de arquitetura. As integrações incluem 11
novas e duas regressões. O cenário de quatro versões e dois originais usa upload,
publicação, arquivamento, worker e Chroma reais, com embeddings determinísticos e
falhas injetadas para testar recuperação. Uma expectativa foi corrigida para
`selected = 0` porque a seleção já exclui documentos com hold. Os quatro casos do
grupo de recuperação passaram e o comportamento foi preservado.

Ruff e formato cobriram 1.102 arquivos, mypy 1.034 e 131 dependências foram
verificadas. Dev e teste mantiveram o head 0067, Alembic sem operações, API fria
com HTTP 200 em `/health`, `/ready` e `/openapi.json`, e cinco CLIs passaram em
ajuda e status somente leitura. A importação fria resolveu 472 FKs combinadas e
398 na composição nova isolada. A diferença em relação às 297 da US54 resulta de
metadata existente carregada pelos ciclos. Nenhum retentor mutante foi executado
em dev ou produção. A US55 convergiu em `23fd76b` e está fechada. BASE-254 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/coordinated-knowledge-retention.md).

## US56 — composição de cortes manuais completos

A revisão `0068_handoff_history_cuts` sucede `0067_handoff_manual_history`. A prova
compõe o histórico comprovado de cortes anteriores com o trecho atual da mesma
conversa, após reabertura em IA e novo encaminhamento manual. Os fluxos verificados
incluem dois ou três cortes com encaminhamento. Cada novo corte exige pelo menos
uma linha `Message`, que pode ser apenas uma nota interna. Trecho sem nenhuma
mensagem, composto apenas de encaminhamento e aviso, permanece fora do recorte.
As provas históricas usam inbox, chaves aposentadas e instantes do próprio epoch.
Os prazos e os demais impedimentos continuam os mesmos.

`handoff_history_cut_membership` é `STABLE` e retorna `event_id`, `control_version`
e `owner_epoch_id`. O cadastro exige um responsável único para cada testemunha
das revisões 2 até o fim da cadeia. Um epoch apenas de notas pode comprovar sua
retirada sem assumir testemunhas de controle. A prova terminal usa o prefixo
do próprio corte. A auditoria mantém os 45 pares, os 12 meses de calendário em
UTC por fato e a validade de holds e recibos com avaliação histórica.

As três funções públicas de fonte, terminalidade e testemunhas preservam assinaturas
e OIDs, com cópias exatas `handoff_cuts_0067_*`. A revisão acrescenta um helper SQL
e preserva tabelas, dados, domínio, ports, casos de uso, modelos, produtores, CLI e
HTTP. O downgrade recusa antes do DDL históricos com múltiplos cortes de encaminhamento,
inclusive após a retirada cadastral. Históricos compatíveis de um único corte da
0067 continuam reversíveis, incluindo variantes lidas e não lidas, avisos plurais ou
tardios, assunção por outro membro, notas e observações antigas de auditoria.

Core `3ee2d40` e gate `593fb28` publicados e confirmados. Foram executados e
aprovados 39 testes distintos, sem skips, com 38 críticos e um complementar de
captura. Dez provas de arquitetura da US55 foram reutilizadas sem nova execução
ou contagem no gate. Ruff e formato cobriram 1.105 arquivos, mypy 1.036 e 131
dependências foram verificadas. Dev e teste ficaram no head 0068, Alembic sem novas
operações, API fria com HTTP 200 em `/health`, `/ready` e `/openapi.json`, ajuda e
status somente leitura das cinco CLIs e resolução fria de 472 FKs combinadas e 398
isoladas na composição de conhecimento passaram. Nenhum retentor mutante foi
executado em dev. A US56 convergiu em `b50150d` e está fechada. BASE-256 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-history-cuts.md).

## US57 — cortes posteriores sem nova mensagem

A revisão `0069_handoff_zero_msg_cuts` sucede `0068_handoff_history_cuts` e admite
novo corte manual sem mensagem ou nota depois de um primeiro corte positivo e
comprovado. As provas incluem um e dois cortes consecutivos sem novas mensagens
e um corte posterior positivo. A ausência de mensagens só habilita a avaliação
quando há trabalho de encaminhamento comprovado. A autorização exige a fonte inteira,
os impedimentos anteriores e recibo terminal próprio. Nenhuma mensagem é criada.

O domínio aceita contagem zero como inteiro estrito. O snapshot tem
`has_handoff_content`, booleano em memória com padrão falso. O caso de uso só admite
zero com conteúdo de encaminhamento e conserva os demais critérios. Consultas do
adapter usam a existência de fonte na seleção e contagem preliminares. A prova
integral continua obrigatória antes de confirmar. Nenhuma flag é persistida.

O limite de sequência pode repetir quando a revisão de controle avança. As
unicidades dos ramos vivo e opaco passam a incluir sequência e revisão de controle.
O `CHECK` admite zero mensagens. A identidade do epoch usa ambos os limites para
preservar idempotência. Provas antigas de atividade, testemunhas cadastrais com um
epoch responsável e os 12 meses por fato de auditoria permanecem. A retirada de
conteúdo usa os mesmos 180 dias.

As quatro funções públicas de prontidão, conclusão, fonte e pertença ao corte
preservam OIDs e cópias exatas `handoff_zero_0068_*`. Quatro arquivos de runtime
são ajustados, sem nova tabela, coluna, helper SQL, método de port, produtor, CLI ou
HTTP. O downgrade recusa corte zero ou sequência duplicada antes do DDL. Históricos
compatíveis da 0068 com múltiplos cortes positivos e legados da 0067 reversíveis
mantêm suas provas.

Core `89d5c2d` e gate `d2a91af` publicados e confirmados. Foram executados e
aprovados 57 testes distintos, sem skips, com 19 unitários, 28 de PostgreSQL/HTTP e
manutenção e dez de arquitetura. A arquitetura foi executada neste gate. Ruff e
formato cobriram 1.109 arquivos, mypy 1.039 e 131 dependências foram verificadas.
Dev e teste ficaram no head 0069, Alembic sem novas operações, API fria com HTTP
200 em `/health`, `/ready` e `/openapi.json`, ajuda e status somente leitura das
cinco CLIs e resolução fria de 472 FKs combinadas e 398 isoladas passaram. O gate
é local. A US57 convergiu em `3329844` e está fechada. BASE-258 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-zero-message-cuts.md).

## US58 — conteúdo após cancelamento comprovado de turno

A revisão `0070_cancelled_turn_content` sucede a 0069. Para retirar conteúdo de uma
conversa fechada após 180 dias, toda captura pertinente deve estar ausente ou ser
turno `cancelled` por `context_changed`, com entrada e resultado minimizados nos
dois marcos de 30 dias e outbox piloto próprio terminal em `cancelled`. A prova
exige ausência de mensagem de saída, encaminhamento, solicitação e notificação de
atendimento. Uma captura inconclusiva ou efeito contraditório protege o conjunto.
A avaliação usa relógio explícito. A prova de minimização no dia 200 permitiu a
retirada no dia 201, sem reabrir o prazo. Raiz, contato, identidade, turno, escopo
do recibo, outbox técnico e replay são preservados. O cadastro continua protegido.

A prova usa a linha do turno persistida, a chave de mensagem, a inbox canônica e
o evento da outbox. Com a mensagem viva, exige a origem canônica atual. Durante
a conclusão e depois do commit, comprova chave e inbox próprias do epoch, o selo
da inbox e ausência da mensagem. Essas provas são independentes de `Ready`, `Source`
e da conclusão do epoch. A revisão mantém três OIDs e cópias `turn_capture_0069_*`,
acrescenta um helper de cancelamento e um guard com dois triggers. A FK do gatilho
do turno passa da mensagem para sua chave de identidade escopada, com unicidade
por tenant, conversa e ID. O downgrade recusa turno sem mensagem original ou
com chave retirada antes do DDL. Legados compatíveis com mensagem viva podem voltar.

Novas capturas bloqueiam a chave escopada antes de verificar a mensagem viva e
`READ COMMITTED`. A preparação normaliza esse isolamento antes da primeira consulta.
A finalização em `REPEATABLE READ` permanece. O teste com mensagem nova em snapshot
antigo é recusado para impedir recaptura do histórico já retirado. O retry em
`READ COMMITTED` observa a ausência da mensagem antiga e segue o fluxo existente de
encaminhamento `no_trusted_sources`, sem nova chamada ao modelo.

Core `bbed6eb` e gate `274828b` publicados e confirmados. Foram executados 43 testes
distintos, todos aprovados sem skips. São 26 de PostgreSQL/Chroma/worker/HTTP, dois
de manutenção da própria revisão, cinco regressões PostgreSQL e dez de arquitetura.
A entrada percorreu `Repository` e `InboxWorker`, com runtime, embeddings e gateway
simulados. Login JWT, GET e revogação HTTP foram reais e locais. Ruff e formato
cobriram 1.129 arquivos, mypy 1.041 e 131 dependências foram verificadas. Dev e
teste ficaram no head 0070, Alembic sem operações, API fria respondeu HTTP 200 em
`/health`, `/ready` e `/openapi.json`, e cinco CLIs passaram em ajuda e status somente
leitura.

O grafo frio combinado resolveu 472 FKs, a composição isolada de conhecimento 398
e o worker completo 557. As 18 FKs próprias de `AgentTurn` foram resolvidas em cada
uma das composições `pilot_agents`, `worker` e `turn_retention`. A verificação global
extra isolada encontrou duas lacunas preexistentes. Naquele marco, `pilot_agents`
não registrava `file_identity_keys` e `turn_retention` não registrava
`contact_erasures`. O delta R105 preservou esses imports e relacionamentos
auxiliares. A US59 resolveu a completude desses registros.
A US58 convergiu em `258d98f` e está fechada. BASE-260 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/cancelled-turn-conversation-content.md).

## US59 — retirada cadastral após cancelamento comprovado

A revisão `0071_cancelled_turn_erasure` sucede a 0070. Com o conteúdo já retirado,
a prova de toda a coorte `cancelled` por `context_changed`, dos dois marcos de
minimização de 30 dias e da ausência de efeitos permite retirar contato, identidade
e conversa após 180 dias da atividade pertinente. A prova conserva a proteção por
hold, captura incerta e contexto de reserva ou exportação. Criação ou liberação de hold futura
protegem o cadastro. O caso de minimização tardia nos dias 200 e 201 preserva o
prazo original.

Cada turno permanece na mesma linha, com ID, versões, marcas, uso e oito campos
técnicos de `receipt_scope`. A transação torna `conversation_id` nulo e remove
apenas os dois campos de conversa e contato do escopo. O recibo cadastral continua
com 14 campos. A FK tripla da 0070 permanece, e uma FK estável por tenant e chave
de mensagem preserva o gatilho quando o vínculo de conversa sai. Dois `CHECKs`
distinguem os ramos vivo e opaco. A prova vincula chave, epoch e retirada cadastral
sem ciclos, aceita o estado pendente válido dentro da transação e exige evidência
durável na conclusão. A outbox conserva seu formato e usa o remapeamento da 0050.
Mapper e repositório excluem o ramo opaco das operações vivas. GET retorna HTTP
404 e a listagem omite esses turnos.

O replay de criação ou liberação de hold usa leitura pelo port somente quando o
caminho vivo devolve `Denied`. Exige o mesmo fato liberado, com retirada cadastral
completa no instante de consulta, e preserva o ator original, inclusive quando o
responsável foi desabilitado ou a data de revisão passou. O replay não cria auditoria
nem efeito. Divergência
produz `Conflict`. Novo hold opaco é negado. Os guards bloqueiam o turno pai com
`NOWAIT` antes de classificar inserção, protegem atualização e impedem exclusão do
hold. `TRUNCATE` exige `READ COMMITTED` antes de consultar e recusa histórico.
Seis OIDs, cópias `turn_erasure_0070_*`, dois helpers e dois novos triggers de hold
compõem a revisão. O downgrade recusa turno com raiz nula antes do DDL e admite
turno vivo compatível com mensagem presente ou já retirada pela 0070.

`composition/persistence_models.py` concentra os imports explícitos de modelos e
`MODEL_MODULES` extraídos de Alembic `env.py`, preservando o metadata. Os processos
isolados `pilot_agents`, `worker` e `turn_retention` resolveram, cada um, 570 FKs em
87 tabelas. O registro também passou com `Settings.__init__` e `socket.connect`
bloqueados e sem importar `pousada.main`. O registro corrige as lacunas globais
observadas na US58. A composição combinada resolveu 474 FKs e a de conhecimento
isolada resolveu 400.

Core `c273ce2` e gate `c111846` publicados e confirmados. Foram executados e
aprovados 42 testes distintos, sem skips, com 21 cenários principais em PostgreSQL,
Chroma, worker e HTTP, quatro de manutenção própria, sete regressões PostgreSQL e
dez de arquitetura. A entrada usou `Repository` e `InboxWorker`, com runtime,
embeddings e gateway simulados. Login JWT, GET e revogação HTTP foram reais e
locais. Ruff e formato cobriram 1.133 arquivos, mypy 1.044 e 131 dependências foram
verificadas. Head 0071 em dev e teste, Alembic sem operações, API fria com três HTTP
200 e cinco CLIs em ajuda e status somente leitura passaram. A US59 convergiu em `f62ebb2` e está fechada. BASE-262 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/cancelled-turn-contact-erasure.md).

## US60 — conteúdo de respostas automáticas entregues ou lidas

A revisão `0072_agent_reply_content` sucede a 0071. Admite turno `replied` das
famílias `model_reply`, `policy_reply` e `model_availability` somente leitura, sem
pedido, encaminhamento ou outro efeito. Exige entrada e resultado minimizados nos
dois marcos de 30 dias, mensagens próprias, despacho e outbox coerentes e prova de
entrega ou leitura. Aceitação sozinha mantém a proteção. O prazo de 180 dias usa a
atividade de negócio e de transporte comprovada, incluindo callbacks tardios
legítimos. Os horários de minimização não reiniciam esse prazo.

A transação retira as duas mensagens e o despacho, sela a inbox e preserva as
chaves e recibos no mesmo epoch. Turno, `receipt_scope`, conversa, contato,
identidade e estado registrado da entrega permanecem. A prova histórica usa fatos
imutáveis e independe de holds ou configuração atuais. Hold novo impede nova
retirada sem invalidar uma prova anterior. A FK da resposta do turno passa para a
chave de mensagem escopada. O guard bloqueia a chave antes de validar nova atribuição
e exige mensagem viva. A finalização em `REPEATABLE READ` permanece. Quatro OIDs e
cópias `reply_content_0071_*`, três helpers e um trigger de identidade de saída
compõem a revisão. O downgrade recusa prova automática aposentada ou mensagem
original ausente antes do DDL.

Os aliases neutros `DispatchRetirement` e `DispatchSource` reutilizam os mínimos
técnicos existentes, incluindo recibo de dez campos. A resposta do agente conserva
sua autoria, sem membro humano fictício. O port de consulta recebe `as_of` do relógio
do caso de uso. Se a saída já foi retirada, o reader pode devolver estado real da
entrega, referência de provedor e trabalho técnico comprovados, sem fabricar uma
`Message`. Autorização JWT atual, escopo e destinatário permanecem. A retirada
cadastral segue protegida, preservando a identidade de contato necessária para
validar `To` nos callbacks.

Core `fb97501` e gate `87be706` publicados e confirmados. Foram executados e
aprovados 41 testes distintos, sem skips. Os 25 críticos incluem 22 cenários em
PostgreSQL, Chroma, worker, callback normalizado e HTTP JWT, e três de manutenção
própria. O complemento inclui seis casos PostgreSQL de finalização e dez de
arquitetura. Os callbacks automáticos foram testados pelo port com `NormalizedUpdate`.
A manutenção da trilha humana usou HTTP sintético do SDK com assinatura HMAC real.
Modelo, embeddings e gateway foram simulados. PostgreSQL, Chroma, controles, worker
e JWT foram reais e locais. Os ajustes foram de expectativas e helpers de teste.
O SQL funcional ficou preservado após o primeiro upgrade.

Ruff e formato cobriram 1.136 arquivos, mypy 1.046 e 131 dependências foram
verificadas. Dev e teste no head 0072, Alembic sem operações, HTTP 200 em `/health`,
`/ready` e `/openapi.json`, cinco CLIs em ajuda e status somente leitura e resolução
fria de 474 FKs combinadas, 400 de conhecimento e 570 em cada uma das três
composições isoladas passaram. A US60 convergiu em `e935d46` e está fechada. BASE-264 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/agent-reply-conversation-content.md).

## US61 — conteúdo de respostas automáticas com desfecho terminal sem entrega

A revisão `0073_agent_reply_terminal` amplia a prova das famílias de modelo,
política e disponibilidade somente leitura. Ela exige coorte completa, turno
`replied`, minimização da entrada e do resultado e ausência de pedido,
encaminhamento e efeitos incertos. O cancelamento anterior ao POST exige
mensagem e outbox canceladas, despacho sem SID nem estado do provedor e
ausência de callback associado. A rejeição tipada definitiva exige outbox
processada e despacho falho sem SID. Falha ou cancelamento por callback exige
SID próprio, outbox processada e callback terminal canônico que concorde com a
mensagem e o despacho. Códigos de erro presentes precisam de testemunha coerente.
Timeout, falha ambígua e provas extras, opostas ou futuras conservam o conjunto.

A atividade de negócio e transporte define o marco de 180 dias. A mesma
transação grava o recibo, aposenta as chaves, remove o despacho e as duas
mensagens, sela a inbox e conclui o epoch. A prova histórica continua válida após
a retirada e independe do estado atual de holds ou configuração. Os guards
preservam a imutabilidade do SID aposentado e as comparações de replay aceitam a
ausência legítima do SID. O turno, o escopo e o cadastro permanecem para
autorização e validação de destinatário. A consulta verifica o JWT atual e o
epoch concluído no relógio da leitura. Mostra o desfecho comprovado sem
reconstruir mensagem ou diagnóstico. No cancelamento anterior ao POST,
`providerStatus` continua nulo e `providerConfirmed` é falso.

O gate aprovou 36 testes distintos, sem skips, com 20 críticos e 16
complementares. Os positivos automáticos usaram `NormalizedUpdate` pelo port.
O legado humano na migração usou HTTP sintético do SDK com HMAC real. Modelo,
embeddings e gateway foram simulados. PostgreSQL, Chroma, worker, controles e
JWT foram reais e locais. O primeiro upgrade passou com o SQL funcional
publicado. A US61 convergiu em `6570248` e está fechada. BASE-266 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/agent-reply-terminal-content.md).

## US62 — prova de auditorias próprias de turnos opacos

O retentor existente examina o próprio evento persistido. A prova confere o
JSON original, rejeita chaves duplicadas após decodificação e exige as duas
flags de minimização ou os cinco ou dois campos da criação ou liberação do
impedimento. Esses eventos mantêm ator nulo. O operador administrativo é um
rótulo, sem vínculo fictício com usuário ou membro.

Um fato canônico pode ser reconhecido antes da retirada cadastral. Para um
turno opaco, a prova de origem usa a data gravada de retirada cadastral. A
elegibilidade exige que essa data tenha chegado no relógio da avaliação.
Outras auditorias podem sair independentemente: a prova dispensa eventos irmãos
e recontagem do recibo cadastral. A retirada conserva o turno, o impedimento e
seu replay administrativo, o recibo cadastral e os registros técnicos da prova.
BASE-268 e [contrato](../SDD/specs/017-data-lifecycle/contracts/opaque-turn-audit-retention.md).


FechamentoUS62: convergência `a23f38f` publicada/confirmada,581/581tarefas/1358obrigações.
18executadosPASS0skip e10arquiteturaUS61reusados; BASE268/head74/limitespreservados.

## US63 — retirada cadastral após resposta automática sem SID

O retentor cadastral verifica minimização, conteúdo já retirado e ausência de
impedimentos em toda a coorte. Para cada turno, comprova cancelamento antes do
POST ou rejeição definitiva sem SID e sem callback. Na mesma transação,
desvincula turno, epoch, envelopes técnicos e recibo de despacho, preservando
seus fatos. A auditoria original de enfileiramento é comprovada e preservada.

O preparo de despacho reconhece o envelope desvinculado pelos IDs persistidos
e encerra o replay sem novo envio. O payload antigo com a conversa removida
continua protegido. Os leitores de turnos omitem os registros opacos, e as
guardas de callback e o replay administrativo do impedimento liberado foram
preservados. SID confirmado e validação de `To` continuam protegidos.
BASE-270 e [contrato](../SDD/specs/017-data-lifecycle/contracts/no-sid-reply-erasure.md).
