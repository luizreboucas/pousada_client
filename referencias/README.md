# Referências para o novo front-end

Este diretório preserva o contexto do backend e do protótipo para consulta no novo
repositório. As convenções React estão no [documento principal](../README.md).

## Conteúdo

| Caminho | Material |
| --- | --- |
| [backend/docs/](backend/docs/README.md) | Requisitos, design do backend, modelo lógico, produto, decisões, política de dados e roadmap. |
| [backend/SDD/](backend/SDD/) | Especificações, contratos, evidências e configuração histórica do Spec Kit do backend, incluindo arquivos ocultos. |
| [backend/docs/postman/](backend/docs/postman/README.md) | OpenAPI exportado, coleção Postman, ambiente com segredos vazios e roteiros HTTP por tela do piloto. |
| [backend/docs/recepcao.html](backend/docs/recepcao.html) | Protótipo navegável para consultar a experiência apresentada ao cliente. |
| [backend/docs/prototype/](backend/docs/prototype/) | Briefing, prompt e revisão histórica da demonstração. |
| [backend/assets/](backend/assets/) | Imagens disponíveis no projeto; inclui a referência de paisagem fornecida pelo usuário. |
| [backend/.impeccable/](backend/.impeccable/) e [backend/first.html](backend/first.html) | Fontes editáveis do protótipo e estudos de layout anteriores. |
| [backend/design-references/](backend/design-references/) | Referências de design usadas na preparação original. |
| [backend/AGENTS.md](backend/AGENTS.md) | Instruções históricas do projeto de origem, preservadas para contextualizar SDD. |
| [snapshot.json](snapshot.json) | Repositório de origem, commit de base, data e SHA-256 de cada arquivo copiado. |

O snapshot inclui as decisões documentais desta preparação; o commit de base identifica
o código existente antes dela. As cópias são estáticas. Para atualizar o contexto no futuro,
conferir a versão da API e as fontes atuais do backend.

## Consultar o protótipo

Abrir `backend/docs/recepcao.html` no navegador. Ele usa dados fictícios e integrações
simuladas, com estado local; não representa uma sessão autenticada na API real.
As fontes do HTML estão em `backend/first.html` e `backend/.impeccable/`.

Se for necessário reconstituir o HTML para estudo, o comando histórico, executado em
`backend/`, é `python .impeccable/build-redesign.py`. Isso regenera apenas a demonstração
copiada, sem criar a aplicação React. Não é necessário executar esse comando para iniciar
o novo front-end.

## Limites do material

- Os documentos e as especificações oferecem o contexto de DDD: vocabulário, limites,
  estados, invariantes e casos de uso. A implementação Python dos agregados não foi copiada.
- O diretório `SDD/` é histórico do backend. Não mover suas configurações e instruções
  automaticamente para a governança do front-end.
- Código Python, testes do backend, migrations, arquivos privados, `.env`, credenciais e
  histórico Git não fazem parte desta pasta. Links históricos para esses arquivos devem
  ser consultados no repositório de origem, na revisão indicada pelo manifesto.
- A única imagem encontrada em `assets/` é a referência de paisagem. Fotos de acomodações,
  logomarca definitiva e imagens carregadas localmente durante uma demonstração não estão
  disponíveis como arquivos do repositório. Referências herdadas a `assets/acolhimento.png`
  nas fontes antigas não têm esse arquivo correspondente no projeto de origem.
- O OpenAPI e a coleção Postman foram copiados da documentação já publicada do backend.
  O guia identifica a revisão de geração e os testes efetivamente realizados. Conferir
  `GET /openapi.json` da API alvo antes de gerar tipos e implementar endpoints; esta
  preparação não executou os roteiros HTTP novamente.

As instruções operacionais arquivadas em `backend/` pertencem ao projeto de origem.
As regras do novo repositório devem ser definidas para React/Vite/TypeScript, seguindo
a separação de responsabilidades descrita no documento principal.
