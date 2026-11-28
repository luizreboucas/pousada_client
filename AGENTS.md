# Instruções do frontend

- Trabalhar na branch `main`. Fazer commit local ao concluir cada etapa coerente,
  com verificações e próximo passo em `docs/PROGRESS.md`. O responsável autorizou
  push normal para `https://github.com/luizreboucas/pousada_client.git`, branch `main`,
  após cada etapa. Não usar force push nem sobrescrever trabalho remoto.
- Stack e arquitetura: `README.md`. UI `Nome.tsx`; hook `useNome` em
  `Nome.model.tsx` quando usa TanStack ou precisa de TSX, e `Nome.model.ts` nos demais casos.
  Comportamento fica no model; transporte HTTP somente em `src/api/`.
- `recepcao.html` é o protótipo visual aprovado. Preservar HTML original e reproduzir
  seu resultado final em React, incluindo CSS, ícones, proporções e comportamento responsivo.
  Não substituir a aplicação por iframe ou pelo JavaScript global do protótipo.
- Contratos: `referencias/backend/docs/postman/backend.openapi.json`. Fonte original:
  `/Users/luizreboucas/projects/agentes_pousada`. Consultar a API sem alterar esse projeto.
- Implementar os pacotes FE-001–FE-005 em ordem. Demais funções dependem de backend futuro;
  não simular sucesso, sessão, IA, pagamento ou envio na aplicação real.
- Tokens somente em memória. Isolar sessão/tenant/pousada no cache, cancelar leituras
  e ignorar escritas tardias após troca de contexto ou encerramento da sessão.
- Dados de demonstração pertencem apenas às verificações. Registrar quando uma prova usa
  API simulada. Nunca copiar `.env`, segredos ou tokens do backend.
- Antes de retomar, ler `docs/PROGRESS.md`, conferir `git status` e os commits recentes.
