# Produto

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Para o protótipo de demonstração: HTML, CSS e JavaScript com dados e integrações inteiramente simulados. Para o backend: FastAPI, SQLAlchemy, PostgreSQL, Alembic, LangChain/LangGraph e integração por langchain_openai.ChatOpenAI, com provedor/modelo a escolher. Arquitetura e recomendações operacionais estão em [DESIGN.md](DESIGN.md); o frontend terá outro repositório.

Para o frontend, decisão de 28/11/2026: React com Vite e TypeScript, TanStack Query para
estado remoto, camada exclusiva de API e camadas de páginas/componentes com hook `.ts`
e UI `.tsx` por unidade. As convenções e referências portáteis estão em
`front-end-init/README.md`, na raiz do repositório de origem. A aplicação será criada no
repositório próprio; roteador, biblioteca visual e solução de CSS continuam pendentes.

## Users

Proprietários, gestores e atendentes de pousadas que respondem clientes, acompanham negociações e confirmam reservas e cobranças. O piloto utiliza a Magia do Verde como contexto de operação. Manu é a responsável humana inicial.

O primeiro protótipo é apresentado ao cliente contratante como se sua conta já existisse. A prioridade é a experiência dentro da pousada; cadastro, trial e contratação SaaS ficam para uma demonstração posterior.

## Product Purpose

Centralizar o atendimento comercial da pousada e permitir que um agente responda com base nos documentos e regras da empresa, enquanto a equipe acompanha e assume conversas quando necessário. Sucesso é gerar negócios em hospedagem, day use e outros serviços habilitados.

## Positioning

O mecanismo central conecta a conversa do cliente ao conhecimento e à operação da própria empresa: fontes dos documentos, intervenção humana e ferramentas autorizadas de reservas e cobrança. Cada empresa tem contexto, canais, regras e dados isolados, e pode operar uma ou mais pousadas desde a primeira entrega.

## Operating Context

Uso em navegador e no celular. Os clientes finais conversam por WhatsApp e Instagram Direct; a equipe opera pelo painel web. O agente funciona sem uma sessão web aberta. Na demonstração, mensagens recebidas, respostas do agente, reservas e pagamentos são simulações navegáveis.

## Capabilities and Constraints

- Caixa de entrada com canais identificados, contexto do cliente e atendimento por IA ou humano.
- Assumir e devolver conversa explicitamente, preservando o histórico.
- Upload que inicia automaticamente extração, divisão em trechos e geração de embeddings; ChromaDB preferencial e pgvector como alternativa na aplicação real.
- Consulta do conteúdo publicado, vigente e pertencente à empresa; apresentação de fontes à equipe.
- Solicitação de reservas com confirmação humana no piloto; autonomia transacional é uma fase futura configurável.
- Cobrança do hóspede separada da assinatura SaaS da empresa.
- O protótipo não envia mensagens, não calcula embeddings reais, não cobra nem cria reservas externas.
- A empresa pode escolher cores base e carregar sua logomarca, com prévia e restauração do padrão. No protótipo, essas ações são locais e simuladas.
- Dados fictícios, valores de exemplo e modo de demonstração devem ser identificáveis.
- Navegação e principais ações da versão futura devem ter efeitos locais coerentes, com opção de reiniciar a demonstração.

## Brand Commitments

Idioma português do Brasil. Nome comercial do SaaS ainda não definido. Magia do Verde é a empresa de exemplo, não necessariamente a marca da plataforma.

Direção escolhida pelo usuário: combinar o acolhimento de Recepção próxima com a organização do painel SaaS convencional. Navegação reconhecível, superfícies claras, boa hierarquia e textos curtos. Evitar instruções redundantes como “clique para ver os detalhes” ou descrições do que cada botão já comunica.

Referência aprovada para ilustrações: paisagem pintada com vegetação, rochas em tons quentes, luz suave e profundidade atmosférica. Usar essa linguagem em artes próprias da aplicação, sem reproduzir a marca, os textos, as métricas ou os logotipos do site mostrado na referência. A identidade visual da pousada deve ser personalizável por tenant.

## Evidence on Hand

- [REQUIREMENTS.md](REQUIREMENTS.md): fonte funcional, regras específicas do piloto e casos de aceite.
- [DESIGN.md](DESIGN.md): arquitetura e especificação técnica do backend.
- [schemas.md](schemas.md): modelo lógico dos dados e banco vetorial.
- Transcrição e anotações da reunião de 9 de outubro de 2026, disponíveis na pasta de origem.
- [Protótipo de recepção](recepcao.html) e materiais históricos em [prototype/](prototype/). Estudos estáticos anteriores são preservados em `.impeccable/mocks/decision/`, na raiz do repositório.
- [Referência visual fornecida pelo usuário](../assets/references/landscape-ui-reference.png).
- A logomarca definitiva da pousada ainda não foi fornecida para o protótipo.

## Product Principles

- Mostrar o atendimento e a ação concreta que a equipe pode realizar.
- Manter claro quem controla cada conversa e o que exige confirmação humana.
- Conectar informação, solicitação de reserva e pagamento sem confundir seus estados.
- Tornar o protótipo compreensível para quem opera uma pousada, sem expor infraestrutura técnica.
- Preservar regras do piloto e distinguir capacidades atuais de autonomia futura.

## Accessibility & Inclusion

Interface responsiva, leitura clara, navegação por teclado e estados que não dependam apenas de cor, conforme os requisitos funcionais.
