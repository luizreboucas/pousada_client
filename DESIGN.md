# Referência visual do frontend

A autoridade é o resultado final de `recepcao.html`, fornecido pelo responsável e
apresentado ao cliente. A implementação React deve preservar sua composição, medidas,
ícones, textos aplicáveis e adaptação ao celular. Não há proposta de redesign.

- Superfícies claras, fundo `#F1F5F8`, marca `#1E5F91`, destaque `#A85E31`.
- Navegação lateral final com 216 px (248 px nos tokens iniciais), cabeçalho de
  64 px no desktop e 56 px no celular, rodapé de status discreto.
- Conversas em três colunas: lista 310 px, histórico flexível, contexto 272 px.
- Fonte de corpo do sistema; display Georgia somente onde aparece no HTML original.
- CSS e traçados SVG extraídos do HTML por `scripts/sync-prototype.mjs`; ajustes de
  integração ficam em `src/styles/application.css`.
- Cada página tem UI `.tsx` e hook `.model.tsx`/`.model.ts`, conforme o README.
- Dados e estados devem ser os da API. Não copiar trial, assinatura, nomes, mensagens,
  contagens ou sucesso simulados para o produto real.
- Na falta de dados, apresentar estados vazios, carregamento e falhas no mesmo sistema
  visual. Não substituir falha por registros de demonstração.
