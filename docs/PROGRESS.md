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
| 4. FE-003: documentos e assistente | Implementação principal verificada; aceite real pendente | `npm run check`: 20 testes, tipagem, lint e build. Cadastro, processamento/publicação e configuração/simulação/ativação verificados em navegador com API sintética. |
| 5. FE-004: catálogo, agenda e reservas | Gravações do piloto validadas localmente | Catálogo, agenda, bloqueios, solicitações e reservas manuais. API e worker reais em desktop e celular. |
| 6. FE-005: equipe, marca, privacidade e suporte | Gravações do piloto validadas localmente | Equipe, marca, privacidade e suporte. API e worker reais em desktop e celular. |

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

## Checkpoint FE-003

- Documentos: listagem e paginação, busca por título/categoria, texto ou upload,
  escopo empresa/pousada, nova versão, leitura dos trechos e histórico, publicação,
  retirada, recuperação de falhas e download privado do original.
- Processamento e publicação são estados separados. A publicação usa a revisão e
  a versão esperadas e mantém a chave da intenção. Um `202` não vira publicado na UI.
- Busca no conhecimento mostra fontes, conflitos e recuperação incompleta retornados.
- Assistente: configuração versionada, regras e perfil público de IA, simulação da
  versão salva, fontes da resposta, encaminhamento, ativação confirmada e pausa.
- A simulação reutiliza a chave após falha de rede; o novo teste verifica que não há
  nova intenção para a mesma pergunta/versão/pousada. Falta de runtime não vira resposta fictícia.
- Cabeçalho apresenta o estado real do assistente e consulta pendências; não inventa
  trial/assinatura. Troca de pousada e saída ficam no menu da conta, mantendo o rodapé
  visual da lateral. O item de navegação é `Agenda`, como no render final do protótipo.
- Corrigida a largura móvel: elementos ocultos para leitores de tela em células de
  tabela não ampliam mais o documento. A tabela mantém seu próprio scroll horizontal.
- Transformações de navegação, nome e listas de versões/trechos ficam nos models.
- QA com API sintética: criar texto, observar fila, aguardar revisão, solicitar publicação,
  observar publicação pendente antes de concluída, salvar configuração, testar com fonte,
  confirmar ativação e observar atualização do cabeçalho. Capturas desktop/celular aprovadas.
- `npm run check`: 20 testes, tipagem, lint e build aprovados. Dados e tokens sintéticos
  foram conferidos como ausentes do bundle de produção.
- Não foram chamados LLM, embeddings, Twilio nem serviços de e-mail reais. Upload,
  novas versões, falhas/retirada e permissões precisam do aceite integrado com o backend.

## Checkpoint FE-004 — cadastros do catálogo

- O menu Catálogo abre os cadastros de categorias, recursos e serviços da pousada
  selecionada. Cada listagem tem paginação. Gestão usa `manage_catalog` e edição e
  arquivamento enviam `expected_version`.
- As consultas propagam cancelamento e usam chaves com sessão, empresa e pousada.
  Em conflito, a lista é atualizada e o rascunho permanece aberto para revisão.
- O contrato OpenAPI da cópia do frontend teve o mesmo SHA-256 do export do backend
  local. Logout e chaves de conversas passaram para `src/hooks/`. O TanStack do
  catálogo fica no model da página e o transporte fica em `src/api/catalog/`.
- `npm run check` passou com tipagem, lint, 25 testes unitários e build.
- `npm run test:e2e`: dois casos passaram com API simulada, em desktop e celular.
  O cenário cobre cadastro, conflito com preservação do rascunho, atualização da
  lista e arquivamento. Os dois casos contra a API real ficaram pendentes de API
  local e conta de teste ativada, conforme o README.

## Checkpoint FE-004 — fotos, tarifas e políticas

- Fotos comerciais usam upload multipart privado no tenant, associação na pousada e
  prévia autenticada. Nova tentativa no mesmo formulário reaproveita o arquivo
  quando o upload já foi aceito e a associação falhou.
- Tarifas aceitam um alvo (categoria ou serviço), moeda, unidade e vigência por
  data. O formulário usa unidades monetárias mínimas e limita o valor ao maior
  inteiro seguro do navegador. Valores maiores recebidos ficam sinalizados, com
  edição desabilitada para evitar arredondamento.
- Políticas e fotos podem ter escopo geral ou um alvo. Suas vigências são instantes
  UTC, com fim exclusivo. Edição e arquivamento usam a versão esperada.
- `npm run check` passa com tipagem, lint, 31 testes unitários e build.
- Playwright passou em quatro casos com API simulada nos dois tamanhos de tela.
  A prova comercial cobre criação de tarifa e política, upload, nova tentativa de
  associação sem novo upload e prévia privada da foto. Os dois casos de leitura
  contra a API real aguardam ambiente e conta de teste.

## Checkpoint FE-004 — agenda e operações de reserva

- Agenda semanal por pousada com paginação, disponibilidade e manutenção de
  bloqueios. Conflito atualiza a agenda e mantém a orientação e o rascunho.
- Solicitações abertas/encerradas e criação de reserva a partir de solicitação.
  Reserva manual tem prévia, criação, confirmação, alteração e cancelamento.
  Acompanhamento de HTTP 202 usa consulta por operação, chave da intenção e
  recuperação técnica quando o servidor a permite.
- Comunicação tem estado separado. A prova em navegador confirma que falha de
  envio mantém a reserva confirmada. As provas de agenda e reserva passaram em
  desktop e celular com respostas simuladas.
- `npm run check`: tipagem, lint, 34 testes unitários e build aprovados.
- Leituras de agenda e reservas passaram contra a API local. O aceite integrado
  das gravações pertence ao piloto da IMP-018. A condição de pagamento exibida
  vem do contrato de reservas.

### Mapa de aceite antes da implementação de agenda e reservas

| Entrega | Aceite da FE-004 | Verificação planejada |
| --- | --- | --- |
| Agenda semanal, paginação, consulta de capacidade e bloqueios | Pousada e recurso coerentes. Conflito orienta e atualiza a agenda. | Conferir cursores, período e escopo no HTTP, atualização após conflito e leitura da semana em celular. |
| Solicitações e formulários de reserva com prévia, revisão e aceite | Distinguir solicitação, bloqueio, confirmação e condição financeira. | Exercitar prévia, HTTP 202, estado consultado da operação e versão/hash esperados. |
| Acompanhamento de reserva e comunicação | Reserva confirmada permanece visível quando a mensagem falha. | Simular resultado confirmado com falha de entrega em desktop e celular e preparar essa prova contra o backend e worker. |

### Mapa de aceite antes da implementação da FE-005

| Entrega | Aceite da FE-005 | Verificação planejada |
| --- | --- | --- |
| Convites, papéis e situação de vínculo | Revogação produz efeito na interface e no backend. | Conferir controles do proprietário, revalidação de contexto e respostas de recusa. |
| Tema, logo, prévia e restauração | Marca segue o tenant. Validar contraste, formatos e teclado. | Prévia oficial com cores do servidor, leitura privada do logo, atualização do cabeçalho e foco nos controles. |
| Exportação e encerramento | Usuário distingue encerramento de exclusão e vê estado confirmado. | Conferir nova autenticação, download privado, carência e consulta do recibo quando o contexto operacional fica indisponível. |
| Concessão, listagem e revogação de suporte | Acesso depende de concessão explícita. | Verificar identidade do operador, pousada, escopo, prazo e estado retornado. |


## Checkpoint FE-005 — equipe, marca, privacidade e suporte

- Equipe tem convites com estado do servidor, revogação, mudança de papel/situação
  e transferência de titularidade. A autorização é reconsultada após uma alteração.
- Marca aplica o tema por empresa. A prévia usa o contrato de contraste, o logo é
  privado e o envio aceita JPG, PNG e WebP. Restauração e gravação usam versão.
- Exportação confirma a senha antes do pedido e novamente antes do ZIP. O acesso
  temporário segue os headers do contrato. A UI mantém senha e tokens fora do URL.
- Encerramento mostra pendências, carência, recibo e desistência. O proprietário pode
  reabrir o endereço do recibo após entrar novamente, mesmo que a empresa esteja
  fora da seleção operacional.
- Suporte usa concessão explícita por operador, pousada, escopo e prazo. A lista
  mostra o estado retornado e a revogação exige confirmação.
- `npm run check` passou com 36 testes unitários, tipagem, lint e build. A suíte
  Playwright passou em 12 casos simulados, incluindo desktop e celular.
- Validação automatizada cobre a perda de permissões no painel e em link direto,
  prévia da marca pelo teclado, concessão/revogação e retomada do recibo.
- A consulta de exportações e encerramentos é por protocolo. O painel mantém o
  protocolo no endereço do recibo, que pode ser reaberto depois do login.

## Prova integrada local

- PostgreSQL 17 e Mailpit foram executados em um projeto Compose isolado. A API e
  o worker rodaram em Ubuntu no WSL porque o armazenamento do backend usa
  `fcntl`. O OpenAPI servido correspondeu ao snapshot do backend.
- A conta fictícia foi ativada com e-mail entregue pelo worker real ao Mailpit.
  `npm run test:e2e` passou nos 14 casos. Os dois casos integrados fizeram login
  pelo frontend e leram catálogo, agenda, reservas, equipe, concessões e
  pendências de encerramento em desktop e celular. Os outros 12 casos usaram
  respostas simuladas, incluindo as gravações de reserva e de privacidade.
- O backend permaneceu com a árvore Git limpa. É possível repetir a prova
  configurando as variáveis `E2E_*` do README para uma conta de teste ativa.

## Dependências para continuar

- O aceite integrado do piloto pertence à IMP-018. Fluxos de provedores reais,
  como mensagens do WhatsApp, embeddings e simulação com LLM, exigem ambiente
  de teste com as integrações correspondentes.
- FE-006 depende de IMP-019/020 e do contrato verificável de cadastro, trial e
  assinatura. O roadmap do backend mantém essas entregas como planejadas.
  FE-007 e FE-008 também dependem de pacotes de backend ainda planejados.

## IMP-018 — gravações do piloto

A suíte `e2e/imp018.real.spec.ts` passou nos seis casos de desktop e celular com API,
PostgreSQL, worker e Mailpit reais. Validou gravação de catálogo, agenda, bloqueios,
solicitação, alteração e disputa de reserva, marca, convite, revogação de membro,
suporte, exportação ZIP, carência e desistência do encerramento. O roteiro e a
matriz de evidências estão em `agente_pousada/SDD/specs/018-pilot-acceptance/`.

O G1 ainda precisa de canal e modelos autorizados, validação na VPS e avaliação
do cliente. A comunicação de reserva foi verificada no estado real de ação
manual do piloto local.

## IMP-018 — preparação sem provedores

`pilot-offline.real.spec.ts` passou em desktop e celular com tenants novos,
PostgreSQL e API reais em Compose. A FE-002 exibiu a caixa sem conversas e sem
canal. A FE-003 exibiu a indisponibilidade do índice, salvou a primeira versão do
assistente em estado pausado e executou a simulação com `runtime_not_configured`.
A criação segue o contrato de revisão inicial zero. `npm run check` passou com
tipagem, lint, 36 testes e build.

O workflow `Frontend CI` inclui `npm ci`, a checagem do projeto e 12 casos de
navegador com respostas controladas. Os comandos passaram em contêiner Linux
com Node 24. A execução hospedada fica pendente da publicação do workflow.
As provas reais de canal, publicação e resposta com fonte continuam em T007.

## Preparação dos testes manuais em 03/12/2026

- Frontend atualizado por `git pull --ff-only` de `57d2f5c` para `f9b62c3`; API
  de `b75f00df` para `46b4cce6`. Nenhum conflito ou alteração de comportamento.
- `npm ci --no-audit --no-fund` concluído; `npm run check` aprovado com 36 testes,
  tipagem, lint e build. Node 24.12.0. `npm run test:e2e --
  '.*\.mock\.spec\.ts' --workers=1` passou nos 12 casos desktop/celular com
  respostas simuladas, após instalar o Chromium exigido pelo lock atual.
  A primeira tentativa falhou por ausência do executável, antes dos passos de UI.
- API também passou em 35 testes focais, head Alembic0080 e comparação dos
  contratos. API8000, Vite3000 e worker nativos iniciados; GETs reais de
  health/ready/painel/Mailpit e CORS para `http://localhost:3000` aprovados.
  Isso não repete as provas integradas anteriores de gravação ou atendimento.
- [Roteiro manual mantido na API](https://github.com/luizreboucas/agente_pousada/blob/main/docs/testes-manuais-locais.md):
  23 casos locais e oito condicionados às integrações, com pré-condições,
  resultados esperados e modelo de evidências. Nenhum desses casos manuais foi
  aprovado nesta preparação. Não houve alteração de código da aplicação.
- Massa local insuficiente para a bateria completa: uma empresa, duas pousadas,
  um usuário e zero contatos/conversas. O formulário de reserva exige contato
  existente; a API pública não oferece cadastro manual de contato e o seed não
  cria esse dado. Preparar fixture fictícia isolada antes de testar reservas,
  segunda empresa para isolamento e operador/tenant próprios conforme o caso.
- Twilio, LLM, embeddings/índice e avaliação da cliente seguem pendentes para
  fechamento do piloto. Próximo passo: provisionar a massa e executar a primeira
  rodada manual com registro dos resultados. Deploy não integra este pedido.

## Execução do roteiro local em 03/12/2026

O responsável pediu a execução. Com frontend `46a86de` e API `5bcfc67d`, o agente
operou o navegador e fez verificações HTTP auxiliares contra a API/worker,
PostgreSQL e Mailpit reais. Nenhuma resposta de negócio simulada ou integração
paga nesta rodada. A fixture criou somente tenants/identidades/contato fictícios.

- 18 casos locais aprovados; cinco parciais, sem falha funcional observada nos
  caminhos concluídos. M01/M03/M14 tiveram confirmações pela API e ainda precisam
  dos formulários de ativação/recuperação/aceite na UI. M04 não injetou resposta
  atrasada durante troca de contexto. M22 cobriu erro e retomada de leitura,
  faltando offline/perda da resposta de gravação.
- Cadastro, foto privada, agenda, bloqueio e conflito, solicitação, reserva com
  prévia, alteração, confirmação, disputa pela última unidade, comunicação em ação
  manual e cancelamento demonstrados. Desativação de membro com sessão aberta,
  menor permissão, marca, suporte, exportação ZIP e encerramento com desistência
  também passaram nos caminhos registrados.
- Em 390×844 foram exercitados login/contexto, categoria, bloqueio/liberação,
  reserva confirmada/cancelada, prévia da marca e teclado. Não houve aparelho físico.
- API, Vite e worker permanecem ativos; a sessão fictícia foi revogada. Reservas
  de teste canceladas, bloqueios liberados, suporte revogado e operador desabilitado,
  marca restaurada, encerramento retirado e assistente pausado. Credenciais não
  versionadas; não houve mudança de código nem repetição dos gates amplos.
- [Relatório, capturas e manifesto da massa](https://github.com/luizreboucas/agente_pousada/blob/main/docs/resultados-testes-locais-2026-12-03.md).
  Próximo passo: concluir os cinco casos parciais e liberar os oito testes externos.
  Atendimento real e G1 seguem sem aceite; não houve deploy.

## Vídeo de demonstração em 03/12/2026

Gravada a UI real em oito capítulos, com dados fictícios, API/worker/PostgreSQL e
Mailpit reais: entrada/contexto, catálogo, agenda/reserva com prévia e aceite
humano, comunicação manual, equipe/marca/privacidade, recuperação com entrega na
caixa local, WhatsApp sem canal e assistente sem modelo/índice. As pendências do
piloto são explicadas na narração. O Mailpit já existia; não houve código novo.

[Vídeo, texto e legendas](https://github.com/luizreboucas/agente_pousada/blob/main/docs/video-demonstracao-piloto.md):
4min40, H.264/AAC, 1366×858, aproximadamente9,4MiB; decode completo, áudio e quadros
conferidos. Captura editada para leitura, com links de acesso ocultados na caixa de
e-mail. Reservas fictícias canceladas e sessões revogadas ao terminar. Sem SMTP
externo, envio WhatsApp ou LLM real validados; cinco casos parciais e G1 mantidos.
Nenhuma nova suíte ampla para esta entrega de mídia/documentação e nenhum deploy.


## Revisão do vídeo sem voz em 03/12/2026

A pedido do responsável, o vídeo canônico da API foi substituído por uma versão
sem voz, com a explicação completa em 42 entradas de legenda sincronizadas.
Mesmas cenas e pendências, oito capítulos, 4min40, H.264, 1366×858, 4,85MiB.
Zero streams de áudio, decode integral e quadros de legenda conferidos.
[Assistir à versão atual](https://github.com/luizreboucas/agente_pousada/blob/main/docs/video-demonstracao-piloto.md).
Sem alteração de produto, nova suíte de código, mudança de aceite ou deploy.


## Embeddings locais e bootstrap do primeiro documento — 05/12/2026

Durante a prova real da API/Hermes/E5 local, o primeiro documento pronto ficava
impedido de publicar porque a UI exigia active_index_ready mesmo sem índice ACTIVE.
A guarda agora exige essa prova somente quando active_index_id existe, conservando
permissão, confirmação humana, estado pronto e bloqueio de índice ativo incompleto.
Três cenários de regressão cobrem bootstrap, ACTIVE incompleto e ACTIVE pronto.

Snapshot OpenAPI e TS regenerados: somente providerhuggingface acrescentado ao enum.
`npm run check` aprovou tipagem,lint,39 testes ebuild. A prova por Playwright usou API,
PostgreSQL,worker,Chroma,encoder E5 eHermes reais, sem respostas interceptadas: publicação
inicial, busca equivalente, resposta14h com fonte, retirada/encaminhamento e nova FAQ
fictícia publicada com resposta10h. Atendimento manteve-se pausado; sem WhatsApp ou deploy.
[Documentação/evidências da API](https://github.com/luizreboucas/agente_pousada/blob/main/docs/embeddings-locais.md).

Modelo/serviço/ingestão pertencem ao backend. Constituição não exigiu mudança.
Descoberta secundária: botãoPublicar ainda aparece no documento retirado, embora o
servidor recuse documento inativo; melhoria para priorização. Sem expansão deste marco.
Próximo passo: commit/push normal e conferir remoto; sessão do cliente com materiais
reais ainda depende das liberações registradas no piloto.

API deste marco publicada e remoto confirmado em`54e00ac6`; o perfil local e a
FAQ fictícia estão disponíveis para continuar os testes do assistente pausado.

## Vídeo da pousada fictícia Jardim das Águas — 05/12/2026

Nova massa de demonstração isolada no backend: chalé com tarifa de R$ 320,
reserva humana confirmada, guia em português publicado e três respostas reais do
Hermes com fonte. Gravação da UI real em 3min42, seis capítulos, sem áudio, com
legendas e avisos de pendência em vermelho: configuração Twilio/WhatsApp e
materiais/aceite da cliente. Resposta e fonte ficaram juntas na tomada final;
nenhuma conversa WhatsApp simulada.
[Vídeo atual e evidências](https://github.com/luizreboucas/agente_pousada/blob/main/docs/video-demonstracao-jardim-das-aguas.md).

Tenant por CLI, ativação/recuperação pelo Mailpit e contato puro por factory/mapper;
demais operações filmadas pela UI. Massa e acesso local privado disponíveis para
demonstração. Uma tomada de busca avulsa retornou ao login e foi excluída, com
causa não investigada; o vídeo não fecha cenários de sessão/falhas ou G1.
Sem mudança de código, novo teste amplo ou deploy. SHA do vídeo e revisão de mídia
ficam na documentação da API, publicada e com remoto confirmado em `b94dc66b`.
Próximo passo: configurar Twilio/WhatsApp e concluir o aceite com os materiais reais.
