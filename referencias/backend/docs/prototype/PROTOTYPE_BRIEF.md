# Exploração do protótipo da aplicação

> Material histórico do protótipo. O escopo atual está em [REQUIREMENTS.md](../REQUIREMENTS.md) e a arquitetura em [DESIGN.md](../DESIGN.md). Este arquivo registra o contexto da demonstração, sem substituir as fontes oficiais.

Data: 13 de outubro de 2026  
Etapa: direção visual escolhida, antes de fechar telas e casos de uso.

## Foco confirmado

Apresentar a experiência do cliente contratante dentro de uma conta de pousada já criada, usando a Magia do Verde como empresa demonstrativa. O usuário substituiu a proposta anterior de duas trilhas por esse foco inicial. Cadastro, experimentação e assinatura não abrem a demonstração.

O artefato futuro será um HTML navegável e interativo, com dados e integrações mockados. Esta etapa ainda não autoriza tratar todos os fluxos como definidos nem construir o aplicativo completo.

## Cena principal a demonstrar

Um hóspede pergunta pelo WhatsApp. A IA responde com base no material da pousada, mostra à equipe a fonte consultada e coleta a intenção de reserva. Ao precisar de uma confirmação, encaminha para Manu, que assume a conversa e continua o atendimento. A equipe consulta a agenda semanal, verifica os chalés e demais recursos e registra a reserva manualmente.

## Alternativas de entrada a comparar

- Pela conversa: caixa de entrada em destaque, com cliente e ações comerciais ao lado.
- Pela rotina da pousada: pendências do dia e agenda, abrindo o atendimento contextual.
- Pela demonstração guiada: cenários reiniciáveis que conduzem o cliente por uma situação real, com opção de explorar livremente o painel.

Essas alternativas foram apresentadas como estudos estáticos. O usuário escolheu uma combinação de Recepção próxima e painel SaaS convencional, conforme a direção abaixo.

## Direção escolhida

- **Estrutura:** organização familiar de um SaaS, com navegação lateral para Conversas, Agenda, Documentos e Assistente. Operação já iniciada, sem cadastro na abertura.
- **Sensação:** acolhimento de Recepção próxima, superfícies claras e azuis, com contraste definido e identidade da pousada no espaço de trabalho. A marca e as cores continuam personalizáveis.
- **Texto:** títulos e rótulos curtos, como “Conversas”, “Assumir”, “Agenda”, “Acomodações”, “Documentos” e “Marca”. Remover frases que apenas explicam o botão ou indicam onde a seção está.
- **Imagens:** paisagens ilustradas com aparência de pintura, vegetação, tons quentes e luz atmosférica, como a referência anexada pelo usuário. A arte deve ocupar áreas de acolhimento ou estados vazios sem atrapalhar listas, leitura de mensagens e operações.
- **Tipografia:** hierarquia clara; uma voz mais expressiva pode aparecer em títulos de acolhimento, mantendo controles e dados em fonte de leitura prática.
- **Personalização:** tela “Aparência” para escolher paleta, ajustar cores base e carregar logo, com prévia, salvar e restaurar padrão. No HTML futuro, mudança de cores e preview do arquivo funcionam localmente.
- **Demonstração:** apresentar identidade configurada para a Magia do Verde e permitir experimentar outra paleta ou logo, sem criar outra empresa nem executar upload externo.

Referência visual: [paisagem e linguagem de ilustração](../../assets/references/landscape-ui-reference.png). Ela orienta estilo e composição; seus textos e marcas não são conteúdo da aplicação.

## Diretrizes da simulação

- Ações produzem efeitos locais consistentes; nenhuma conexão ou operação financeira real.
- Distinguir IA, aguardando equipe e atendimento humano.
- Mostrar processamento automático dos documentos e a origem de uma resposta, com linguagem de produto.
- Não colocar nomes de tabelas, embeddings, ChromaDB ou credenciais no fluxo principal do cliente.
- Manter a confirmação humana de reservas e a proibição de desconto no cenário inicial.
- Proibir promessa de fogueira sem condição e de clima garantido.
- Separar o estado da reserva do estado de pagamento.
- Usar valores e clientes fictícios identificados como demonstração; permitir reiniciar o cenário.
- Prever uso no desktop e no celular, com a tarefa principal acessível em ambos.

## Ferramentas e situação da preparação

- Hallmark e Impeccable foram lidos para orientar hierarquia, variedade de composição e acabamento.
- Impeccable foi atualizado para 4.5.2 a pedido do usuário.
- Open Design 0.22.2 foi encontrado instalado; sua conexão MCP foi registrada e conferida com sucesso.
- As ferramentas Open Design ainda não foram disponibilizadas no snapshot deste chat. Não houve geração pelo plugin, login Cloud nem consumo de uma execução solicitado por esta conversa.
- O fluxo do plugin pede um novo chat quando uma conexão registrada não puder ser carregada no chat atual. Ao retomar, usar este briefing e os arquivos PRODUCT.md, REQUIREMENTS.md e schemas.md.

## A decidir antes da implementação

Direção visual e possibilidade de personalização estão definidas. Ainda falta acertar a fronteira entre a operação atual do piloto e a demonstração de autonomia futura. Nome e marca do SaaS permanecem em aberto.
