# Inicialização do front-end

Decisões registradas em 28/11/2026 para iniciar o repositório próprio do painel web.
Este pacote reúne o contexto do produto, as referências visuais e as convenções de
implementação. A aplicação React está sendo implementada nesta raiz.

## Executar e retomar

Requer Node.js 22.12 ou superior. Execute `npm ci` e `npm run dev`; o frontend abre em
`http://localhost:3000`, origem prevista nos padrões de CORS do backend. A API usa
`http://127.0.0.1:8000` por padrão; configure `VITE_API_BASE_URL` conforme `.env.example`
para outra origem, sem acrescentar `/api/v1`. Nenhuma variável `VITE_*` pode conter segredos.

Use `npm run check` para tipagem, lint, testes e build. `npm run contracts:generate`
regenera os tipos a partir do OpenAPI copiado. `node scripts/sync-prototype.mjs` extrai
os estilos e ícones originais de `recepcao.html` sem alterá-lo.

Para testes de navegador, instale o Chromium com `npx playwright install --no-shell chromium`
e execute `npm run test:e2e`. O cenário simulado roda em desktop e celular com
respostas HTTP controladas pelo teste e um Vite exclusivo em `localhost:4317`.
O workflow `Frontend CI` executa essa regressão e `npm run check` em push e pull request.
Para executar também o cenário integrado com o Vite em `localhost:3000`,
inicie a API de desenvolvimento, configure `VITE_API_BASE_URL` se necessário e defina
`E2E_EMAIL`, `E2E_PASSWORD`, `E2E_TENANT_ID` e `E2E_PROPERTY_ID` no ambiente do
processo. Use uma conta ativada e uma pousada de teste. O cenário integrado faz login
e consulta catálogo, agenda, reservas e configurações. Se `localhost:3000` estiver
em uso, defina `E2E_PORT` com uma porta livre e inclua a origem correspondente
no CORS do backend. As credenciais pertencem ao processo de teste e ficam fora
das variáveis `VITE_*`.

Para a prova sem provedores da IMP-018, provisione dois tenants fictícios recém-criados
sem assistente e sem canal, com a mesma conta proprietária já ativada. Use a API
em `http://127.0.0.1:<porta>`, indique o tenant e a pousada de desktop nas variáveis
acima e defina `E2E_OFFLINE_MOBILE_TENANT_ID` e `E2E_OFFLINE_MOBILE_PROPERTY_ID`
para o segundo tenant. Com `E2E_PILOT_OFFLINE=isolated`, execute
`npm run test:e2e -- pilot-offline.real.spec.ts --workers=1`. A prova grava a primeira
versão e simula uma pergunta em cada tenant. Use tenants novos a cada ensaio.

O andamento, as verificações e o próximo passo estão em [docs/PROGRESS.md](docs/PROGRESS.md).
O [roteiro manual local](https://github.com/luizreboucas/agente_pousada/blob/main/docs/testes-manuais-locais.md)
reúne a prontidão verificada dos dois repositórios, preparação de dados, passos e
resultados esperados por jornada e o modelo para registrar a execução;
reservas exigem contato fictício existente, que o seed padrão da API não cria.
A [rodada executada em 03/12](https://github.com/luizreboucas/agente_pousada/blob/main/docs/resultados-testes-locais-2026-12-03.md)
registra 18 casos locais aprovados, cinco parciais e os bloqueios de integrações,
com fixture fictícia e evidências das telas e da API reais.
O [vídeo atual da Pousada Jardim das Águas](https://github.com/luizreboucas/agente_pousada/blob/main/docs/video-demonstracao-jardim-das-aguas.md)
mostra catálogo, reserva humana e assistente com fontes reais; sem voz, com as pendências da Twilio/WhatsApp e do aceite em vermelho.
Cada etapa é registrada em commit na `main` e enviada ao remoto
`https://github.com/luizreboucas/pousada_client.git`, conforme autorização do responsável.

## 1. Decisões da stack

| Item | Decisão |
| --- | --- |
| Aplicação | React com Vite, usando o template `react-ts`. |
| Linguagem | TypeScript com `strict` habilitado. UI usa `arquivo.tsx`; lógica usa `arquivo.model.tsx` quando utiliza TanStack ou precisa de TSX, e `arquivo.model.ts` nos demais casos. |
| Estado das chamadas de API | TanStack Query para React (`@tanstack/react-query`): queries, mutations, cache, carregamento, erros e invalidação. |
| Integração HTTP | Uma camada exclusiva em `src/api/`, com cliente HTTP centralizado e funções tipadas por contexto do domínio. |
| Páginas | Uma camada exclusiva em `src/pages/`, organizada por área funcional e por página. |
| Componentes | Uma camada exclusiva em `src/components/`, organizada por área funcional e por componente. |
| Lógica e apresentação | Cada página e cada componente tem uma UI `arquivo.tsx` e seu hook em `arquivo.model.tsx` ou `arquivo.model.ts`. Chamadas de TanStack ficam no hook; a UI consome apenas o modelo retornado. |
| Modelo de organização | MVVM adaptado a React: dados/contratos e serviços representam o Model; o hook representa o ViewModel; o JSX representa a View. |
| Repositório | Separado do backend; consome sua API pública e preserva o vocabulário e as fronteiras do domínio. |

TanStack Query gerencia o estado remoto e orquestra as chamadas por meio das funções
de `api/`. O transporte HTTP fica no cliente dessa camada. Isso evita espalhar `fetch`,
headers e tratamento de resposta pelas telas. Para começar, recomenda-se `fetch` nativo;
Axios não é uma dependência necessária.

As decisões acima atendem à definição da stack de D-09 do roadmap. Roteador, biblioteca
visual, solução de CSS, biblioteca de formulários, gerenciador de pacotes e ferramentas
de testes ainda serão escolhidos no novo repositório. A escolha de TanStack Query não
implica adotar TanStack Router, Table, Form ou outras bibliotecas da família.

## 2. Como levar este pacote ao novo repositório

1. Copiar a pasta `front-end-init/` inteira para a raiz do repositório do front-end.
2. Ler este documento e o [índice das referências](referencias/README.md).
3. Usar os requisitos e contratos como contexto para especificar FE-001.
4. Criar a aplicação Vite na raiz do novo repositório, mantendo este pacote como referência.
5. Implementar uma primeira jornada completa com API real antes de ampliar as telas.

O material em `referencias/backend/` é uma cópia de consulta. Sua estrutura preserva os
caminhos dos documentos e dos materiais visuais. As instruções Python, os planos de backend
e os registros de publicação ali presentes pertencem ao projeto de origem; não definem
a stack, o destino de arquivos nem a política de publicação do novo repositório React.

DDD e SDD têm funções diferentes: os documentos descrevem o domínio e seus limites;
`SDD/` preserva as especificações e o histórico do processo de desenvolvimento do backend.
Esse histórico não é uma implementação de domínio em TypeScript nem inicializa o Spec Kit
do front-end. Se esse processo for adotado no novo projeto, sua governança deverá refletir
a arquitetura aqui definida.

## 3. Fontes e precedência

| Fonte | Uso no front-end |
| --- | --- |
| [REQUIREMENTS.md](referencias/backend/docs/REQUIREMENTS.md) | Comportamento, regras, permissões, fluxos e critérios de aceite. |
| [DESIGN.md](referencias/backend/docs/DESIGN.md) | Contratos e arquitetura do backend; integração, autorização e limites operacionais. |
| [schemas.md](referencias/backend/docs/schemas.md) | Vocabulário, relações e contexto do domínio; não é contrato HTTP. |
| [roadmap.md](referencias/backend/docs/roadmap.md) | Escopo, dependências e critérios de FE-001 a FE-008. |
| [DECISIONS.md](referencias/backend/docs/DECISIONS.md) e [DATA_POLICY.md](referencias/backend/docs/DATA_POLICY.md) | Decisões aprovadas, substituições e política de dados. |
| [PRODUCT.md](referencias/backend/docs/PRODUCT.md) | Público, experiência e direção visual. |
| [SDD/specs/](referencias/backend/SDD/specs/) | Especificações, contratos e evidências das entregas do backend. |
| [OpenAPI exportado](referencias/backend/docs/postman/backend.openapi.json) e [roteiros Postman](referencias/backend/docs/postman/README.md) | Métodos, DTOs, exemplos e cenários HTTP de FE-001 a FE-005 para iniciar a integração. |
| [recepcao.html](referencias/backend/docs/recepcao.html) | Referência de navegação e layout com dados e integrações simulados. |
| [Referência visual](referencias/backend/assets/references/landscape-ui-reference.png) | Linguagem de ilustração e composição. |
| Este documento | Stack e convenções do novo front-end. |

O comportamento de negócio segue os requisitos e as decisões atuais; os contratos de
integração devem ser conferidos no OpenAPI da versão do backend que será consumida.
Documentos antigos de SDD e o HTML podem conter escolhas substituídas. O protótipo orienta
a experiência, mas não comprova disponibilidade de endpoints ou de integrações.

Manter os IDs RF, RN, CA, DP e FE nas especificações do front-end. Uma lacuna de contrato
deve ser resolvida com o backend, sem inventar rotas ou considerar uma simulação como
sucesso real. Este pacote não certifica prontidão para produção nem executa deploy.

## 4. Estrutura de implementação

```text
src/
├── app/
│   ├── main.tsx                   # Bootstrap
│   ├── providers.tsx              # Composição dos providers
│   ├── query-client.ts            # Configuração do QueryClient
│   ├── routes.tsx                 # Composição das rotas
│   ├── config.ts                  # Configuração pública validada
│   └── session/                   # Identidade e contexto ativo
├── api/
│   ├── http-client.ts             # Único ponto de transporte HTTP
│   ├── api-error.ts               # Erro tipado e normalização técnica
│   ├── contracts/                 # Tipos do contrato público OpenAPI
│   ├── identity/
│   │   └── identity.api.ts
│   ├── tenancy/
│   │   └── tenancy.api.ts
│   └── conversations/
│       └── conversations.api.ts   # Funções de endpoints
├── pages/
│   └── conversations/
│       └── ConversationsPage/
│           ├── ConversationsPage.model.tsx
│           └── ConversationsPage.tsx
├── components/
│   ├── common/
│   │   └── Button/
│   │       ├── Button.model.ts
│   │       └── Button.tsx
│   ├── layout/
│   │   └── AppLayout/
│   │       ├── AppLayout.model.ts
│   │       └── AppLayout.tsx
│   └── conversations/
│       └── ConversationCard/
│           ├── ConversationCard.model.ts
│           └── ConversationCard.tsx
├── hooks/                         # Lógica de UI compartilhada, quando necessária
├── types/                         # Tipos de apresentação compartilhados
├── utils/                         # Funções puras compartilhadas
└── assets/                        # Recursos visuais da aplicação
```

A árvore exemplifica a organização. Criar somente os arquivos necessários à jornada
em implementação, mantendo o par obrigatório de hook e UI. Outros contextos entram em
`api/`, `pages/` e `components/` conforme o escopo: `catalog`, `reservations`, `knowledge`,
`agents`, `channels`, `tenancy` e `identity`.

## 5. Responsabilidade de cada camada

### `api/`: transporte HTTP

- O cliente HTTP centraliza URL base, autenticação, headers, serialização, cancelamento
  com `AbortSignal`, leitura das respostas e normalização de falhas de rede/HTTP.
- As funções `*.api.ts` conhecem métodos, rotas, parâmetros e DTOs. Recebem explicitamente
  o escopo necessário à operação; não acessam o tenant por uma variável global mutável.
- Os hooks compartilhados de TanStack Query e suas chaves de cache ficam em `hooks/`.
- Essa camada não importa páginas ou componentes e não renderiza mensagens, navegação
  ou notificações de produto. O hook da tela decide como apresentar cada resultado.
- Respeitar respostas reais, inclusive `204`, arquivos/binários e erros. Não impor um
  envelope genérico de sucesso nem supor que toda resposta contém JSON.

### `pages/`: composição de jornadas

O hook da página lê parâmetros de rota e contexto autorizado, coordena queries e mutations,
controla filtros, paginação, seleção e formulários, prepara dados de apresentação e expõe
ações. Ele compõe os hooks compartilhados e os serviços necessários.

A UI chama seu hook, renderiza o modelo retornado e conecta callbacks a eventos. Ela pode
compor componentes, fazer renderização condicional e usar `.map()` para produzir JSX.
Transformações de dados, validações, efeitos e decisões da jornada ficam no hook.

### `components/`: unidades reutilizáveis de interface

Cada componente recebe props e as entrega ao próprio hook. O hook resolve valores derivados,
callbacks e comportamento; a UI renderiza o resultado. Componentes simples também mantêm
esse par, mesmo quando seu hook apenas adapta props. Não criar estado artificial para
justificar um hook.

Componentes visuais recebem dados e ações por props como padrão. Componentes que realmente
precisem buscar dados fazem isso no seu hook, consumindo a camada `api/`. Um componente
não importa páginas nem hooks privados de outro componente.

### Regra obrigatória do par

| Arquivo | Pode conter | Não deve conter |
| --- | --- | --- |
| `Nome.model.tsx` | Hook com chamadas de TanStack Query, queries/mutations, estado, efeitos, validações, navegação e callbacks; também é a extensão usada quando a lógica precisa de TSX. | Renderização da página ou do componente. |
| `Nome.model.ts` | Hook com estado, efeitos, validações, conversões, navegação e callbacks, quando não usa TanStack nem precisa de TSX. | Chamadas de TanStack Query, JSX ou renderização de elementos. |
| `Nome.tsx` | Uma chamada ao próprio hook, JSX, composição, condições de renderização, iteração para JSX e ligação de eventos. | `fetch`, chamadas diretas a serviços, `useQuery`, `useMutation`, `useState`, `useEffect` ou regras da jornada. |

Os dois arquivos têm o mesmo nome-base. Escolher apenas uma extensão para o model:
`Nome.model.tsx` ou `Nome.model.ts`. O hook exportado mantém o prefixo `use`, como
`useNome`, independentemente do nome do arquivo.

TanStack Query permite chamar seus hooks em arquivos `.ts`; usar `.model.tsx` para
essa lógica é uma convenção deste projeto, não uma exigência da biblioteca. Essa extensão
não transfere a lógica para a UI: `useQuery`, `useMutation` e demais hooks de TanStack
continuam no model, diretamente ou por composição de hooks compartilhados.

Na UI, imports de componentes filhos, estilos e tipos continuam permitidos. Toda lógica
de comportamento entra pelo hook correspondente. Tipos de props e tipos de retorno podem
ficar no arquivo `.model.ts`/`.model.tsx` ou em um terceiro `*.types.ts`; testes e estilos são arquivos adicionais.

Bootstrap, registro de rotas e composição de providers em `app/` são infraestrutura React.
Qualquer tela, layout ou componente visual usado por essa infraestrutura mantém o par.
Não criar um componente visual dentro de outro arquivo de UI para contornar a convenção.

### Exemplo mínimo de componente

`components/common/Button/Button.model.ts`:

```ts
import type { ComponentPropsWithoutRef } from 'react';

export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  isLoading?: boolean;
};

export function useButton({
  isLoading = false,
  disabled = false,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return {
    label: isLoading ? 'Aguarde…' : children,
    buttonProps: {
      ...rest,
      type,
      disabled: disabled || isLoading,
      'aria-busy': isLoading,
    },
  };
}
```

`components/common/Button/Button.tsx`:

```tsx
import { useButton } from './Button.model';
import type { ButtonProps } from './Button.model';

export function Button(props: ButtonProps) {
  const vm = useButton(props);

  return <button {...vm.buttonProps}>{vm.label}</button>;
}
```

O exemplo demonstra a convenção; não é um design system pronto. Hooks de páginas seguem
a mesma fronteira, retornando dados, estados de exibição e ações como `onRetry` e `onSubmit`.

### Fluxo de dependências

```text
Evento na UI → ação exposta pelo próprio hook → query/mutation no model
             → função de endpoint → cliente HTTP → backend
Resposta → cache do TanStack Query → hook prepara o ViewModel → UI renderiza
```

Evitar imports circulares. Hooks compartilhados de interface não conhecem páginas.
Tipos do contrato permanecem na borda de integração; modelos de apresentação podem
adaptá-los sem reconstruir os agregados Python nem duplicar regras transacionais.

## 6. Regras para TanStack Query e estados

- Um `QueryClient` por instância da aplicação, criado fora do ciclo de renderização e
  disponibilizado por `QueryClientProvider`. Configuração comum em `app/query-client.ts`.
- Leitura usa queries; escrita usa mutations. Evitar buscar dados de servidor com
  `useEffect` e copiar esses dados para `useState` ou para outro store global.
- Query keys incluem todo parâmetro que altera o resultado: identidade da sessão,
  tenant, pousada quando aplicável, ID, filtros, ordenação, paginação ou intervalo.
  Nunca colocar o token na chave. Exemplo conceitual: `['session', sessionKey, 'tenant',
  tenantId, 'property', propertyId, 'agenda', { from, until, page }]`.
- Habilitar queries somente após resolver autenticação e contexto. Repassar o `signal`
  do TanStack Query até o transporte para permitir cancelamento.
- Após uma mutation confirmada, atualizar ou invalidar apenas os dados afetados no mesmo
  escopo. Uma alteração de reserva pode invalidar detalhe, lista, solicitações e agenda.
- Mutations não têm repetição automática como padrão. Operações com idempotência usam
  o contrato de cada endpoint; uma nova tentativa da mesma intenção preserva a chave
  correspondente, quando exigida. Desabilitar o botão não substitui idempotência no servidor.
- Para queries, limitar repetição a falhas transitórias de leitura e não repetir `401`,
  `403`, `404`, `409` ou `422` automaticamente. Configurar `staleTime`, coleta de cache,
  refetch e eventual polling conforme cada jornada, sem valores universais presumidos.
- Atualizações em tempo real devem usar capacidades existentes da API. Polling controlado
  pode ser usado quando necessário; WebSocket e SSE dependem de contrato disponível.
- Como padrão inicial, aguardar a confirmação do servidor para ações críticas, como
  assumir conversa, enviar mensagem, publicar conteúdo e confirmar reserva. O rascunho
  local pode aparecer como pendente, sem antecipar confirmação ou entrega.
- Distinguir carregamento inicial, vazio, erro, atualização em segundo plano e escrita
  pendente. Uma falha de refetch pode preservar dados anteriores **do mesmo contexto**.
- Estado local de UI — modal, seleção, campo e rascunho — fica nos hooks React. Filtros
  navegáveis podem usar a URL. Sessão/contexto compartilhado pode começar com Context;
  um novo store global exige necessidade concreta.

## 7. Integração, autenticação e isolamento

O backend atual usa `/api/v1/...`, JWT em `Authorization: Bearer`, sem refresh flow e sem
autenticação por cookie. O login informa `expires_in`. O logout revoga os tokens do usuário
conforme o contrato atual. Não implementar renovação automática ou presumir cookie de sessão.

Como convenção inicial, manter o token em memória, centralizado na sessão. Recarregar a
aplicação exige novo login enquanto não houver outra decisão explícita. Não persistir tokens
em `localStorage` ou `sessionStorage` por conveniência. Em `401`, interromper operações
autenticadas, limpar sessão/cache e conduzir ao login; `403` apresenta falta de permissão
sem tratar toda recusa como expiração de sessão.

Ao sair ou trocar usuário/tenant/pousada, bloquear a renderização do contexto anterior,
cancelar leituras em andamento, desmontar a jornada anterior, limpar seleção/rascunhos e
remover os caches do escopo encerrado. Mutations em voo podem já ter sido recebidas pelo
servidor: seus callbacks só atualizam a UI se ainda pertencerem à sessão e ao contexto
de origem. Nunca reaproveitar dados anteriores como placeholder entre empresas.

Os IDs selecionados no navegador não concedem autorização. O servidor continua responsável
por isolamento, vínculo, permissões, disponibilidade, concorrência e estados válidos.
O front-end sinaliza ações permitidas, mas deve tratar revogação e conflitos retornados pela API.

O cliente normaliza o erro público atual (`code`, `message`, `request_id`) junto do status
HTTP. Falhas sem esse formato, indisponibilidade de rede e cancelamento precisam de caminhos
próprios. Mostrar orientação segura e, quando útil, o identificador da requisição; não exibir
stack traces nem tentar montar erros de campos que o contrato não fornece. Em `409`, buscar
o estado atual e orientar a nova tentativa sem anunciar que a ação foi concluída.

Os DTOs TypeScript devem refletir o OpenAPI da versão alvo. Recomenda-se geração de tipos
durante o desenvolvimento, conferindo contratos de erro e respostas binárias à parte.
Esta pasta inclui o snapshot OpenAPI e a coleção Postman publicados pelo backend; conferir
a revisão indicada no guia Postman e comparar com `GET /openapi.json` da instância alvo.
Um cliente TypeScript ainda deverá ser gerado ou implementado no novo repositório.
Tipagem estática não valida respostas em runtime. Datas, fusos, valores monetários, paginação, enums, limites e
uploads devem preservar o significado de cada contrato, sem conversões implícitas do navegador.

A URL pública da API pode ser configurada por `VITE_API_BASE_URL`, com uma convenção única
para o prefixo `/api/v1`. Variáveis `VITE_*` entram no bundle e não podem conter segredos.
CORS deve permitir a origem explícita do painel e os headers exigidos; o contrato atual
usa requisições sem credenciais de cookies. Arquivos privados passam pelos endpoints
autorizados; um link de download não recebe automaticamente o Bearer mantido em memória.

## 8. Domínio e experiência que precisam ser preservados

- Uma empresa pode ter uma ou mais pousadas. `tenant_id` e `property_id` não são sinônimos.
- Conversas distinguem IA, espera pela equipe e atendimento humano. Nota interna,
  mensagem ao hóspede, intenção de envio e entrega confirmada têm significados distintos.
- Solicitação de reserva, bloqueio, reserva confirmada e estado financeiro são diferentes.
  A confirmação humana e a disponibilidade dependem do servidor.
- Documentos distinguem processamento, revisão, publicação, falha e retirada. O front-end
  apresenta os estados reais e as fontes disponíveis, sem simular processamento concluído.
- A marca pertence ao tenant. Prévia, salvamento e restauração devem respeitar suas
  permissões, limites de arquivo e contrato de cores; preservar contraste e estados semânticos.
- Regras específicas da Magia do Verde são configuração daquele tenant, não constantes
  universais do aplicativo.
- Interface em português do Brasil, responsiva, com navegação por teclado, foco visível,
  rótulos acessíveis e estados que não dependem apenas de cor.

O [HTML navegável](referencias/backend/docs/recepcao.html), os
[estudos anteriores](referencias/backend/.impeccable/mocks/decision/) e a
[referência de paisagem](referencias/backend/assets/references/landscape-ui-reference.png)
orientam navegação, hierarquia e linguagem visual. O pacote inclui as imagens encontradas
no projeto; fotos comerciais e logomarca definitiva precisam ser fornecidas ou obtidas pelos
fluxos reais. Não copiar dados de demonstração para produção nem portar o estado global
do protótipo como arquitetura do aplicativo React.

## 9. Sequência inicial de trabalho

1. **FE-001:** criar Vite/React/TypeScript, configurar qualidade e TanStack Query, cliente
   HTTP, sessão, seleção de contexto, navegação e tratamento de falhas. Adotar o par
   hook/UI desde a primeira página e o primeiro componente.
2. **FE-002:** caixa de entrada, histórico e atendimento humano, incluindo erros e disputas.
3. **FE-003:** documentos e configuração/simulação do agente, com seus estados reais.
4. **FE-004:** catálogo, agenda, solicitações, bloqueios e reservas manuais.
5. **FE-005:** equipe, marca, privacidade e suporte, respeitando as capacidades já disponíveis.

Executar os pacotes em sequência, conferindo as dependências do roadmap. A preparação
deste documento não conclui FE-001 nem altera o status das entregas do backend.
Cadastro público/trial/Stripe, canais adicionais e cobranças seguem FE-006 em diante,
quando suas dependências estiverem liberadas; não entram automaticamente no primeiro painel.

## 10. Critérios de revisão de cada incremento

- Cada página e componente tem sua UI `Nome.tsx` e seu hook em `Nome.model.tsx` quando
  usa TanStack ou precisa de TSX, ou `Nome.model.ts` nos demais casos. A UI consome apenas
  o próprio hook para comportamento e não conhece transporte HTTP ou TanStack Query diretamente.
- Todas as chamadas passam por `api/`; contratos, query keys e invalidações respeitam
  sessão, tenant e pousada. Logout, troca de contexto e respostas tardias são verificados.
- A jornada trata carregamento, vazio, falha, permissão, conflito e sucesso confirmado,
  incluindo a operação principal no celular e por teclado.
- Tipagem, lint e build passam. Os testes necessários verificam comportamento relevante:
  por exemplo, troca de tenant durante uma leitura, sessão expirada, conflito de reserva
  e falha de envio. Não criar testes apenas para espelhar JSX ou a existência de arquivos.
- O que foi validado com mock permanece identificado. Integração real deve registrar a
  versão da API usada e os fluxos efetivamente exercitados.

O primeiro marco de FE-001 deve demonstrar acesso autenticado, resolução de contexto e
uma leitura real da API com todos os estados necessários, usando a arquitetura deste documento.
