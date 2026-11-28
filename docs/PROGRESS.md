# Continuidade do frontend

## Objetivo autorizado

Construir o frontend React/Vite/TypeScript do piloto com UI fiel a `recepcao.html`,
TanStack nos hooks `.model`, API real e commits locais por etapa na branch `main`.
O responsável autorizou push de cada etapa para
`https://github.com/luizreboucas/pousada_client.git`, branch `main`.

## Etapas

| Etapa | Situação | Evidência |
| --- | --- | --- |
| 0. Preservar contexto, protótipo e convenções | Concluída | Protótipo copiado sem alterações; OpenAPI conferido com o código atual da API. |
| 1. Fundação Vite, contratos tipados e cliente HTTP | Concluída | `npm run check`: tipagem, lint, 8 testes e build aprovados. |
| 2. FE-001: sessão, acesso, contexto e layout | Implementada; aceite com API real pendente | `npm run check` aprovado com 12 testes. Login e contexto verificados no navegador com API sintética; desktop/celular sem overflow. |
| 3. FE-002: caixa de entrada e atendimento | Implementação principal verificada; aceite real pendente | `npm run check` aprovado com 19 testes. Prova em navegador com API sintética para assumir/enviar/nota/devolver, desktop e celular. |
| 4. FE-003: documentos e assistente | Próxima | Conforme roadmap e contratos. |
| 5. FE-004: catálogo, agenda e reservas | Pendente | Conforme roadmap e contratos. |
| 6. FE-005: equipe, marca e privacidade | Pendente | Conforme roadmap e contratos. |

## Verificado

- O OpenAPI exportado é idêntico ao gerado de `create_app(Settings(_env_file=None))`
  no backend: 150 caminhos, 185 operações e 289 schemas.
- As respostas reais de erro usam `code`, `message` e `request_id`; o OpenAPI não
  descreve adequadamente esses erros, inclusive o `422` customizado.
- Os padrões do backend permitem `http://localhost:3000`; usar essa origem no Vite.
- O protótipo usa dados simulados. Não portar esses dados para a aplicação real.
- O HTML original está preservado em `recepcao.html` e em `referencias/backend/docs/recepcao.html`.
- Remoto autorizado: `https://github.com/luizreboucas/pousada_client.git`, branch `main`.
  Não foi executado teste de ponta a ponta com provedores reais.

## Como retomar

1. Ler `AGENTS.md` e `README.md`.
2. Conferir `git status --short --branch` e `git log -5 --oneline`.
3. Seguir a primeira etapa não concluída acima e atualizar este documento no mesmo commit.

## Checkpoint da fundação

- Vite/React/TypeScript strict e TanStack instalados com `package-lock.json`.
- React Router em modo declarativo; CSS original e SVGs extraídos sem alterar o HTML.
- Cliente HTTP centralizado com Bearer em memória, JSON/FormData/blob, `204`, erros públicos,
  AbortSignal e rejeição de respostas tardias de contexto encerrado.
- O gerador OpenAPI trata o `JsonValue` recursivo com alias TypeScript equivalente;
  o snapshot original permanece intacto.
- Testes verificam headers/cancelamento, `204`, erro `422`, `401` versus `403`, respostas
  tardias de sessão anterior, upload/download e critérios de repetição.
- A identidade final do protótipo é azul (`firstDeliveryTheme`), aplicada pelo JavaScript;
  os tokens iniciais verdes não representam o resultado final apresentado ao cliente.
- Próximo: sessão, login/ativação/recuperação, seleção de contexto e layout responsivo.

## Checkpoint FE-001

- Login, solicitação de ativação/recuperação, confirmação de senha e aceite de convite.
- Rotas dos links reais de e-mail suportadas: `/auth/activation/confirm`,
  `/auth/recovery/confirm` e `/invitations/accept`, com `?token=`.
- Seleção somente de empresas/pousadas retornadas pela API e autorização explícita
  por `/context`; identidade e contexto são revalidados periodicamente.
- Sessão em memória, expiração por `expires_in`, saída com tentativa de revogação,
  limpeza integral de cache/contexto e bloqueio de respostas tardias.
- Navegação lateral, cabeçalho, foco de conteúdo, teclado do menu móvel e suporte a
  identidade personalizada já salva. A versão zero usa a referência visual aprovada.
- Verificado em navegador: login inválido/sucesso, seleção automática dos únicos
  vínculos, entrada no painel, capturas 1440×900 e 390×844, sem overflow horizontal
  e sem chaves em localStorage. API usada: fixture de QA, nunca o backend real.
- Capturas locais ignoradas pelo Git em `output/playwright/fe001-*.png`.
- As áreas de reservas/documentos/assistente/configurações mostram indisponibilidade
  até seus incrementos; não simulam dados ou operações.
- Falta aceite contra backend real com conta ativada e operação dos provedores.
- Próximo: FE-002, preservando exatamente a composição final da caixa de entrada.

### Ajuste após a inspeção visual

O link de salto não tinha estilo no HTML exportado e deslocava o layout em 21 px.
Agora fica oculto até receber foco. A primeira captura móvel também havia ocorrido
durante a transição da lateral; a confirmação espera a posição final. Verificados:
menu aberto/fechado, Escape e retorno ao botão, conteúdo começando no topo do viewport.

## Checkpoint FE-002

- Caixa de entrada com contatos, canais, busca local nas conversas carregadas, filas,
  paginação e prévias consultadas pela API sem dados fictícios na aplicação.
- Histórico paginado com polling, versão de controle, assumir/devolver, transferência,
  encerrar/reabrir, notas internas, anexos de saída e download autenticado de mídia.
- O rascunho preserva a chave da mesma intenção após falha de rede; conflito recarrega
  o estado e mantém o texto. Respostas tardias após saída/troca de contexto são ignoradas.
- Estados `queued`, `accepted`, `delivered`, `read`, `uncertain` e falhas têm rótulos distintos.
- Capturas comparadas ao protótipo em 1440×900 e 390×844. CSS e ícones vêm do original;
  diferenças de conteúdo refletem o contrato real. Corrigido contraste da mensagem humana
  que herdava texto branco sobre fundo claro no CSS exportado.
- Prova em navegador com fixture: assumir, resposta na fila, nota interna, devolver à IA,
  lista e conversa móveis, detalhes com Escape e ausência de overflow horizontal.
- `npm run check`: 19 testes, tipagem, lint e build aprovados.
- Limites da verificação: transferência, anexos e paginação precisam de aceite com
  backend real. Os provedores externos não foram chamados.
- Lacunas do contrato: membros retornam IDs/perfil, sem nome/e-mail; o seletor de transferência
  usa perfil e identificação curta. A lista de conversas não retorna prévia nem contagem
  de não lidas; a prévia usa consulta limitada do histórico e não há contagem inventada.
- A caixa de entrada é da empresa, conforme o endpoint de conversas; a seleção de pousada
  não cria um filtro HTTP inexistente. Agenda/reservas usarão `property_id` explícito.
- Próximo: FE-003 (documentos e assistente), depois FE-004 e FE-005. Antes de marcar o
  piloto como aceito, executar os fluxos com API/worker e serviços reais configurados.
