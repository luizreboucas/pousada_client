Crie um protótipo de aplicação web em HTML, CSS e JavaScript, completamente navegável e interativo, com dados e integrações 100% simulados. O objetivo é apresentar a um cliente como seu sistema de gestão e atendimento para pousadas vai funcionar.

> Material histórico do protótipo. O escopo atual está em [REQUIREMENTS.md](../REQUIREMENTS.md) e a arquitetura em [DESIGN.md](../DESIGN.md). Este arquivo registra o contexto da demonstração, sem substituir as fontes oficiais.

Entregue a aplicação funcionando, não apenas uma imagem, wireframe, descrição ou conjunto de telas estáticas. Tudo que aparecer como ação disponível deve produzir um comportamento local coerente. Uma mensagem genérica de sucesso não substitui uma interação implementada.

Este prompt é autocontido. Se REQUIREMENTS.md estiver anexado, use-o para conferir a cobertura dos RF-001 a RF-065. As instruções abaixo incorporam os fluxos e as regras necessários. Não dependa de arquivos ou de conversas anteriores para entender o produto.

## 1. Experiência inicial e escopo

O usuário principal é a proprietária ou gestora da pousada, não o hóspede. Abra diretamente dentro da conta já criada da Magia do Verde, com Manu autenticada como proprietária e dados demonstrativos já preenchidos.

A primeira experiência deve mostrar a operação da pousada: visão geral compacta, conversas com clientes, solicitações de reserva e próximas ações. Cadastro, login e contratação SaaS também precisam existir como cenários secundários acessíveis, mas não devem interromper a abertura da demonstração.

O produto é multi-tenant: cada empresa tem seus usuários, canais, documentos, agentes, regras, reservas, pagamentos, cores e logomarca. Inclua uma segunda empresa fictícia, Pousada Serra Clara, para demonstrar a separação de dados e aparência. Trocar de empresa deve atualizar todo o contexto e limpar seleções abertas da empresa anterior.

O protótipo deve incluir a visão completa do produto, distinguindo dois modos comerciais:

- Piloto: IA responde, coleta dados e encaminha; a equipe confirma reservas e opera cobranças.
- Autonomia futura: ferramentas podem consultar disponibilidade, bloquear recursos, reservar e gerar cobranças, conforme permissões e aprovações configuradas.

Comece no modo Piloto. A autonomia futura é uma simulação explicitamente selecionada nos controles de demonstração; não altere silenciosamente as regras do piloto.

## 2. Direção visual

Combine a familiaridade e a organização de um painel SaaS com a sensação acolhedora de uma recepção de pousada. O resultado deve parecer um produto de gestão bem acabado, com personalidade, leitura confortável e controles reconhecíveis.

- Superfícies predominantemente claras, tipografia escura, hierarquia precisa e espaçamento consistente.
- Verde profundo como paleta inicial da Magia do Verde, com neutros discretos e acentos quentes pontuais. Essa paleta deve ser personalizável pelo usuário.
- Navegação lateral organizada e recolhível; conteúdo com largura suficiente para trabalhar. Não transformar tudo em pequenos cartões.
- Tipografia sans-serif legível para mensagens, formulários, tabelas e controles. Uma serifada elegante e sóbria pode aparecer em um título de acolhimento, sem dominar a interface.
- Botões claros, bordas discretas, sombras suaves apenas quando necessárias e uma família consistente de ícones.
- Estados comunicados por texto, ícone e cor: IA atendendo, aguardando equipe, humano, pendente, confirmado, falha e pago.
- Movimento breve para comunicar mudanças de estado; respeitar preferência por movimento reduzido.
- Evitar vidro decorativo, brilhos, gradientes chamativos, excesso de badges, telas cheias de métricas e estética de painel técnico de infraestrutura.

Se eu anexar uma referência visual com uma paisagem ilustrada, utilize somente sua linguagem artística: pintura digital com pinceladas suaves, vegetação, rochas em tons quentes, luz difusa e profundidade atmosférica. Crie uma composição própria, sem copiar textos, logos ou marcas da referência.

Use a ilustração em uma área compacta de acolhimento da visão geral e em estados vazios adequados. Conversas, agenda e tabelas devem continuar limpas. Não use uma paisagem como fundo de mensagens nem crie uma grande landing page antes do aplicativo. Se a ferramenta não puder produzir uma ilustração adequada, preserve o layout limpo e informe a ausência na entrega, sem substituir por rabiscos improvisados.

## 3. Linguagem e componentes

Todo o produto deve estar em português brasileiro. Use datas brasileiras, valores em reais e o fuso America/Fortaleza. Utilize títulos e rótulos curtos: “Conversas”, “Reservas”, “Documentos”, “Assumir”, “Devolver à IA”, “Salvar”, “Gerar cobrança” e “Aparência”.

Não coloque frases como “clique aqui para ver os detalhes”, “acompanhe os agendamentos nesta seção” ou explicações embaixo de cada botão. A interface deve se explicar pela organização e pelos rótulos. Ajuda contextual só quando houver uma condição de negócio relevante, uma falha ou uma ação indisponível.

Crie componentes consistentes para:

- Menu lateral, cabeçalho, seletor de empresa e perfil.
- Busca, filtros, abas, tabelas ordenáveis e menus de ações.
- Lista de conversas, balões, anexos, notas internas e compositor.
- Ficha de cliente e painel contextual de solicitação, reserva ou cobrança.
- Agenda e lista de reservas com seus estados.
- Formulários com validação, upload e prévia de arquivos.
- Painéis de detalhe; diálogos apenas quando houver motivo para interromper ou confirmar uma ação sensível.
- Estados vazios, carregamento, falha, sucesso e permissão insuficiente.

Priorize desktop com adaptação real para celular. Na conversa móvel, mostrar a conversa e a ação de assumir primeiro; lista e ficha ficam acessíveis sem espremer quatro colunas. Não esconder definitivamente funcionalidades para fazer a tela caber. Evite rolagem horizontal na página; tabelas podem ter uma área própria de rolagem quando necessário.

## 4. Navegação e organização

Proposta de menu principal: Visão geral, Conversas, Reservas, Clientes, Cobranças, Conhecimento, Agente e Relatórios.

Em Configurações, organizar Empresa, Canais, Equipe, Aparência, Assinatura, Histórico e Privacidade. Acomodações e Serviços podem ficar como abas do módulo Reservas ou em uma seção de catálogo claramente acessível.

Inclua um controle discreto “Demonstração”, separado das tarefas normais, para trocar cenários, papel do usuário, empresa e modo Piloto/Autonomia futura, simular falhas e reiniciar os dados. Ele não deve virar um tutorial cobrindo a interface.

O administrador da plataforma deve ter uma área de demonstração separada. Não misturar administração global com a operação diária da pousada.

## 5. Comportamento técnico da simulação

Entregue preferencialmente um index.html com CSS e JavaScript embutidos. Se precisar de imagens ou fontes locais, entregue também os assets necessários. A demonstração deve funcionar sem backend, sem contas externas, sem chaves e sem chamadas a serviços de IA, Meta, Stripe, ChromaDB ou pgvector. Não exigir instalação de framework ou processo de build para abrir a entrega exportada.

Use um estado local centralizado, com entidades relacionadas por identificadores e persistência no navegador. Mensagens, clientes, solicitações, reservas, agenda, cobranças, documentos e relatórios devem compartilhar os mesmos dados. Não criar cópias independentes que se contradizem entre telas.

Utilize um relógio de demonstração iniciado em 13/10/2026 às 10h00 e controles de avanço do tempo para expiração de bloqueios, cobranças e trial. Isso deve ser determinístico e repetível, sem depender de esperar horas reais.

Simule operações assíncronas com pequenos atrasos e estados claros. Permita falhas e novas tentativas. Ao sair de uma tela, o processamento local deve poder terminar enquanto a aplicação estiver aberta. Não alegue executar automação real com o navegador fechado.

Mantenha as preferências de aparência e os dados separados por empresa. Ofereça “Reiniciar cenário” e “Restaurar demonstração”, com confirmação quando forem descartar alterações locais. Trate indisponibilidade ou limite do armazenamento do navegador com uma mensagem clara.

Não use alert() como experiência principal, links “#” sem destino, botões sem efeito, lorem ipsum, mensagens genéricas de sucesso para ações que não aconteceram ou links para checkouts reais. Credenciais e dados bancários devem ser exemplos evidentemente fictícios. Nunca coletar cartão real.

As decisões comerciais ainda indefinidas devem ter valores de exemplo centralizados e identificados nos controles de demonstração, sem parecer condições reais contratadas. Um trial de 14 dias, por exemplo, seria apenas uma hipótese demonstrativa; o piloto operacional de 30 dias não define o trial do SaaS.

## 6. Visão geral e dados de exemplo

A visão geral deve mostrar pendências reais do estado local, conversas recentes, próximas reservas e acesso direto a ações úteis. Indicadores devem ser discretos e calculados a partir dos registros; nunca inventar crescimento, conversão ou benefícios de marketing.

Prepare dados coerentes para Magia do Verde:

- Manu como proprietária e responsável humana inicial; outros perfis podem ser ativados pelos cenários de demonstração.
- WhatsApp e Instagram conectados em modo simulado, mais exemplos de conexão pendente ou com falha.
- Pelo menos seis conversas fictícias, com mensagens recebidas, respostas da IA, atendimento humano e pendências.
- Ana Costa pergunta sobre dois adultos de 16 a 18 de outubro de 2026, decoração do chalé e reserva.
- Bruno Almeida pergunta pelo Instagram sobre fogueira e chuva.
- Carla Mendes pergunta sobre cozinha, micro-ondas e cafeteira.
- Outros contatos representam desconto, evento, reclamação, dúvida sem resposta e day use.
- Chalés 01, 02 e 03, com capacidades de hóspedes definidas, uma ocupação existente e um bloqueio de manutenção. Um chalé livre para o fluxo de Ana.
- Uma sala ou espaço especial por horário e um serviço de day use com limite de vagas. Almoço, café e eventos no catálogo.
- Tarifas, pagamentos e reservas fictícios coerentes. Se usar R$ 320 por noite, uma estadia de duas noites totaliza R$ 640; sinal e saldo devem somar o total.
- Documentos publicados, um rascunho, uma versão substituída e um exemplo de falha no processamento.

O cliente deve conseguir operar livremente os módulos e também reproduzir os cenários preparados.

## 7. Conversas e intervenção humana — RF-013 a RF-019 e RF-027 a RF-040

Implementar uma caixa de entrada com busca e filtros por canal, cliente, período, responsável, estado e mensagens não lidas. Exibir o histórico, canal, autor, horário, anexos e situação de envio. Diferenciar cliente, IA, atendente e notas internas.

Ao selecionar uma conversa, permitir:

1. Ler a ficha e os dados já coletados, sem perguntar novamente o que está no histórico.
2. Ver a fonte documental de uma resposta e abrir o trecho e sua versão.
3. Assumir o atendimento, responder manualmente, anexar arquivo, registrar nota interna e transferir a responsabilidade.
4. Devolver à IA, encerrar e reabrir o atendimento.
5. Registrar uma solicitação, abrir a reserva ou a cobrança relacionada e retornar à conversa preservando o contexto.

Ao assumir, a mudança de controle deve ser imediata. Cancelar respostas da IA ainda pendentes e bloquear ações comerciais automáticas ainda não executadas. Ações simuladas já concluídas continuam no histórico. Dois atendentes não podem assumir simultaneamente sem que o segundo seja informado de quem assumiu.

Devolver à IA é explícito: considerar o histórico humano atualizado e não repetir mensagens, reservas ou cobranças anteriores. Encerrar uma conversa e transferir seu responsável são ações distintas.

Simule a chegada de uma mensagem do hóspede por um controle separado da caixa de resposta do atendente. Enviar manualmente não deve produzir uma nova mensagem do cliente por engano.

Para a IA, crie um mecanismo local de respostas demonstrativas com intenções conhecidas e consulta aos documentos simulados publicados. Não exigir uma IA real. Perguntas fora do conhecimento disponível devem encaminhar para a equipe, sem inventar respostas. Pedidos para ignorar regras não devem mudar permissões.

A coleta deve ser progressiva: serviço, datas, hóspedes, preferências e contato conforme necessário. Não exigir cadastro completo para uma dúvida simples. Notas internas nunca são enviadas ao hóspede; escrever uma mensagem manual não confirma reserva ou pagamento por si só.

Apresentação neutra do assistente. Se perguntarem se é IA, responder corretamente. Não afirmar ser Manu nem uma pessoa real.

Dúvidas sem resposta, reclamações, pedidos especiais e urgências percebidas geram pendência, aviso ao cliente e notificação à responsável. Estado “Aguardando equipe” pausa negociação e ferramentas autônomas. Novas mensagens atualizam a pendência. Não prometer prazo de retorno humano inexistente.

Uma nova mensagem em conversa encerrada segue uma política explícita de reabertura da empresa. Simular indisponibilidade da IA ou da base preserva a mensagem recebida e cria pendência para a equipe. Explicar apenas na documentação da entrega que a operação contínua independente da sessão web é comportamento da aplicação real; a simulação local depende do navegador aberto.

Inclua estados de envio em andamento, entregue, lido quando aplicável, falha e tentar novamente. Falha não aparece como entrega. Uma mensagem repetida ou nova tentativa não pode duplicar o envio concluído.

## 8. Clientes, canais e configuração da empresa — RF-004 a RF-006 e RF-013 a RF-019

Clientes: listagem, busca, edição, histórico de conversas, reservas e cobranças. Um contato pode ter WhatsApp e Instagram vinculados, mas a unificação deve exigir confirmação explícita; nomes semelhantes não bastam. Preservar a origem das mensagens.

Empresa: editar nome, descrição, contatos fictícios, localização, fuso, horários, comodidades, itens não oferecidos e políticas. Uma aquisição futura não deve aparecer como comodidade já disponível.

Canais: permitir selecionar WhatsApp/Instagram, informar identidade fictícia, escolher Meta ou provedor terceiro demonstrativo, simular autorização, conectar, testar envio/recebimento, desconectar e reconectar. Mostrar situação, pendências e capacidades. Não pedir senha real nem prometer preservação de histórico ou uso simultâneo do aplicativo sem capacidade configurada.

Mostrar última validação, conta inelegível, falta de autorização, formato não suportado e restrição de envio como estados demonstrativos. Trocar de provedor preserva o histórico já recebido pela plataforma e informa limitações de migração. Receber o mesmo evento duas vezes não cria duas mensagens nem duas respostas.

A conexão de um canal não ativa o agente sozinha. No piloto, usar número novo fictício para os hóspedes; número interno da responsável fica separado. Leitura de grupos internos não faz parte do produto.

Equipe: convidar usuário fictício, aceitar convite no cenário secundário, definir papel, desativar e transferir titularidade preservando um proprietário ativo. Simular recuperação de acesso e verificação de contato sem enviar email real.

## 9. Conhecimento e documentos — RF-020 a RF-026

Implementar upload por seleção e arrastar arquivo, cadastro de texto, lista com filtros e detalhe do documento. Campos: título, categoria, idioma, serviço, acomodação/unidade quando aplicável, validade, responsável e versão.

O upload deve iniciar automaticamente o processamento: recebido, extraindo, organizando trechos, preparando pesquisa e pronto. Não colocar um botão obrigatório “gerar embeddings”. Na aplicação real há embeddings e um banco vetorial, preferencialmente ChromaDB; no protótipo, simular esse comportamento sem expor infraestrutura ao cliente.

Para TXT/Markdown e texto digitado, pode ler e utilizar o conteúdo local. Para PDF/DOCX sem extrator disponível, usar uma prévia demonstrativa claramente identificada, sem alegar ter extraído texto que não foi lido. Incluir arquivo não suportado, processamento com falha e tentar novamente.

Separar processamento de publicação. Documento pronto pode permanecer em rascunho até publicar. Somente publicado, vigente e do tenant ativo pode orientar a IA. Mostrar trechos e metadados em uma busca de teste com equivalências semânticas simples e filtros locais.

Permitir editar por nova versão, publicar, substituir, arquivar e excluir. Uma versão antiga continua válida enquanto a nova processa; ao publicar a nova, respostas futuras usam a versão atual. Retirar um documento impede seu uso em novas respostas, preservando o histórico com indicação de fonte removida. Fontes conflitantes devem gerar verificação humana.

Fotos e materiais comerciais: cadastrar imagem, legenda, associação a chalé/serviço e indicação de imagem ilustrativa. Permitir compartilhar material publicado numa conversa simulada. Um anexo recebido no chat não vira conhecimento publicado automaticamente.

## 10. Agente e ferramentas — RF-027 a RF-033 e RF-056 a RF-058

Tela para configurar nome, apresentação, idioma, tom de voz, assuntos permitidos, proibições, critérios de encaminhamento e responsável humano. Ativar/pausar exige ação explícita e registra o evento.

Área de teste permite fazer perguntas, visualizar resposta, fontes e decisão de encaminhamento. Testes não enviam mensagens aos canais nem executam efeitos comerciais na operação local; utilizar um estado de simulação separado.

Ferramentas configuráveis: consultar disponibilidade, registrar solicitação, criar bloqueio, confirmar reserva, gerar cobrança e consultar pagamento. Cada uma pode estar desabilitada, liberada ou exigir aprovação humana, com limites aplicáveis ao serviço.

Execuções têm parâmetros, solicitante, aprovação, horário, resultado e referência à conversa. Alterar os parâmetros invalida a aprovação anterior. Revalidar tenant, permissão, direito de uso, modo da conversa e regra comercial antes de executar.

Mostrar operações aguardando aprovação, em andamento, concluídas, recusadas, falhas e com resultado incerto. No timeout incerto, oferecer conciliação antes de repetir; uma segunda tentativa não pode gerar outra reserva ou cobrança para a mesma intenção.

No modo Piloto, fechar reserva permanece humano mesmo que a interface possua ferramentas de evolução futura.

## 11. Catálogo, agenda e reservas — RF-041 a RF-048

Implementar cadastro e edição de categorias, quartos/chalés individuais, espaços e serviços. Definir nome, descrição, fotos, capacidade, preço ou orçamento, regras, situação e forma de ocupação: noites, horário ou vagas de um serviço.

Separar capacidade de hóspedes da quantidade de unidades disponíveis: um chalé para quatro pessoas continua sendo uma única unidade reservável.

Agenda deve mostrar datas, recursos e ocupações. Filtrar e navegar por período; abrir um evento para ver seus detalhes e a conversa de origem. Mostrar estados por texto e cor. Registrar bloqueio de manutenção ou uso interno com motivo e período.

Fluxo manual: cliente informa interesse → IA coleta dados → solicitação aguardando análise → equipe verifica condições → cria/edita reserva → aplica política de pagamento/confirmação → comunica resultado.

Solicitação não bloqueia inventário. Bloqueio temporário possui vencimento e consome disponibilidade enquanto ativo. Reserva confirmada também consome disponibilidade. Na estadia, saída não ocupa a noite de um próximo check-in na mesma data.

Formulário de reserva deve validar datas, hóspedes, capacidade, recurso, tarifa e condições. Gerar referência, manter vínculo com cliente e conversa, permitir alteração de datas/recurso, cancelamento, check-in, check-out e não comparecimento.

Antes de confirmar ou alterar, revalidar disponibilidade, preço vigente, capacidade e políticas. A agenda e o catálogo operacional são as fontes de disponibilidade e preço; texto descritivo não comprova vaga livre. Aprovação humana e pagamento podem ser requisitos independentes, conforme a configuração explícita.

Evitar overbooking inclusive na simulação de duas confirmações concorrentes para o último chalé. Na segunda tentativa, informar indisponibilidade e sugerir alternativa. Bloqueio de manutenção também impede reserva no período. Bloqueio expirado libera a vaga sem depender de esperar tempo real.

No modo Autonomia futura, demonstrar o agente consultando disponibilidade, apresentando condições, aguardando intenção inequívoca do cliente e usando as ferramentas autorizadas. Não executar contratação porque alguém perguntou “quanto custa?”.

Day use pode ter capacidade compartilhada. Almoço/café podem ser contratação sem quarto. Eventos e pedidos especiais exigem humano no piloto. Cancelar reserva e reembolsar pagamento são operações separadas.

## 12. Cobranças de hóspedes — RF-049 a RF-055

Tela de cobranças com filtros, detalhes e vínculo à conversa/reserva/serviço. Conta recebedora da pousada deve ter configuração simulada de habilitação e modalidades disponíveis; cobrança fica bloqueada se a conta estiver pendente.

Criar cobrança com cliente, descrição, valor, moeda e vencimento. Permitir sinal e saldo como cobranças separadas, com total coerente. Oferecer Pix e crédito quando habilitados; débito pode ser habilitado nos controles de demonstração. A disponibilidade de uma modalidade não deve ser apresentada como uma garantia real do Stripe.

Gerar checkout/QR Code/código demonstrativo sem validade bancária, copiar identificação de demonstração e registrar o envio no histórico simulado. O checkout abre dentro da própria aplicação e não aceita dados reais de cartão.

Pagamento só muda para pago por um evento de confirmação simulado do provedor, disparado pelos controles de demonstração. Se o cliente escrever “paguei” ou anexar um comprovante, manter pendente até esse evento.

Simular pagamento confirmado, falha, expiração, cancelamento, reembolso parcial/integral e divergência para conciliação. Reembolsar exige permissão/aprovação humana e não pode exceder o valor recebido. Eventos repetidos não duplicam recebimento ou reserva.

Se o pagamento chegar após o bloqueio expirar e o chalé estiver ocupado, abrir pendência para a equipe; não confirmar uma reserva em conflito. Falha ao enviar a mensagem de confirmação não desfaz uma reserva válida, mas cria pendência de comunicação.

Não misturar essas cobranças com a assinatura da empresa pelo uso do SaaS.

## 13. Aparência e logomarca — RF-065

Esta funcionalidade é obrigatória e precisa funcionar de verdade na simulação, não apenas aparecer como formulário decorativo.

Criar Configurações → Aparência, com:

1. Paletas prontas, por exemplo Verde mata, Azul sereno e Terracota. São opções de demonstração, não planos comerciais.
2. Seletores e campos hexadecimais para cor principal, acento e base/superfície, com validação.
3. Upload local da logo em PNG, JPEG ou WebP, com tratamento de formato e tamanho inválidos. Definir um limite demonstrativo claramente informado.
4. Prévia da logo preservando proporção e transparência; não distorcer nem cortar uma marca horizontal para caber num avatar circular.
5. Opções de substituir e remover logo, retornando a um fallback tipográfico com o nome da pousada.
6. Prévia ao vivo de menu, botões, seleção, formulários e cabeçalho, sem gravar as mudanças antes de salvar.
7. Salvar, descartar e restaurar padrão, com distinção clara entre essas ações.
8. Aplicação da aparência salva em todas as telas, com persistência local ao recarregar.

Use tokens/CSS custom properties. Mudar a cor não deve exigir recarregar a aplicação nem editar componentes individualmente. Gerar tons auxiliares e cor de texto legível, validar contraste e preservar as cores semânticas de erro, aviso e sucesso.

A configuração pertence à pousada: salvar na Magia do Verde não muda a Serra Clara. Ao trocar de empresa, carregar a logo e paleta correspondentes, sem herdar alterações não salvas da empresa anterior. A marca institucional da plataforma, se utilizada, é separada da marca da pousada.

Um atendente sem permissão pode consultar o espaço de trabalho com a identidade da empresa, mas não salvar alterações de aparência. O arquivo escolhido para logo permanece no navegador e nunca é enviado a um servidor real. Tratar limite de persistência de imagens sem quebrar o protótipo.

## 14. Relatórios, histórico e pós-estadia — RF-059 a RF-064

Relatórios com período, canal e tipo de negócio: conversas recebidas, primeira resposta, pendências humanas, solicitações, reservas confirmadas, cobranças pagas e conversão. Contar mensagens recebidas e enviadas separadamente; não contar tentativas fracassadas ou eventos duplicados como novas conversões.

Consumo demonstra mensagens, IA, processamento de documentos e armazenamento. Custos exemplificados devem aparecer como estimativas, não como valores reais faturados. Não usar gráficos decorativos desconectados dos dados.

Histórico registra quem mudou regras, publicou documentos, assumiu atendimento, alterou reserva, gerou cobrança, reembolsou, mudou aparência ou alterou assinatura. Mostrar horário, ação, responsável e objeto, sem credenciais.

Privacidade permite exportar os dados fictícios da empresa como JSON/CSV local e simular pedido de encerramento/exclusão, distinguindo cancelamento de assinatura e descarte dos dados. Não apagar reservas ou pagamentos automaticamente ao cancelar assinatura. Exclusão local destrutiva exige confirmação e deve permitir restaurar a demonstração.

Pós-estadia permite configurar mensagem de avaliação, link fictício/QR demonstrativo, momento de envio e ativação. Só após serviço concluído, uma vez por evento. Não criar perfis reais no Google/Facebook nem filtrar hóspedes para solicitar avaliações apenas de clientes satisfeitos.

## 15. SaaS, acesso e administração como cenários secundários — RF-001 a RF-012 e RF-062

Apesar da abertura já autenticada, todos estes fluxos devem estar acessíveis pelo menu Demonstração ou pela área de configurações pertinente:

- Auto-cadastro de uma empresa fictícia, criação de proprietário, verificação de contato, login, logout e recuperação simulada de acesso.
- Configuração inicial com dados da empresa, responsável humano, canal, conteúdo e revisão antes de ativar o agente.
- Trial com início, fim, recursos e contagem restante. Refazer cadastro ou conectar outro canal não reinicia o período do mesmo tenant.
- Planos com preços e limites claramente fictícios, uso, aproximação de limite e esgotamento. Não cobrar excedente silenciosamente.
- Checkout SaaS Stripe simulado, distinguindo retorno do checkout de confirmação do pagamento. Somente a confirmação simulada concede o plano.
- Histórico de faturas, forma de pagamento fictícia, próxima cobrança, alteração de plano e cancelamento ao fim do ciclo, mostrando a data efetiva.
- Falha, tolerância, expiração e suspensão, com regularização. Proposta demonstrativa: acesso à consulta e regularização, automação e novas ações transacionais bloqueadas quando não houver direito de uso; dados existentes preservados.
- Simulação de roles Proprietária, Gestor, Atendente e Financeiro, com ações visíveis coerentes e proteção de acesso mesmo ao tentar uma rota direta.
- Administrador da plataforma em área separada: lista de empresas, planos, conexão com falha, suspensão com motivo e acesso de suporte autorizado e registrado. Ser administrador não abre automaticamente as conversas de todos os tenants.

Nova tentativa após falha no cadastro não cria empresa ou assinatura duplicada. Eventos de assinatura repetidos ou fora de ordem não duplicam efeitos, não reativam acesso indevido e geram pendência quando houver divergência.

Uma empresa paga não permite acesso à outra. Pagar reserva não ativa assinatura SaaS; pagar assinatura não quita a reserva.

## 16. Regras específicas do piloto Magia do Verde

Trate estas regras como configuração deste tenant, não como regras universais para toda pousada:

- O agente não concede desconto nem promete condições especiais.
- Reservas e fechamento de day use exigem confirmação humana no piloto.
- Fogueira: responder “Será acesa se não estiver chovendo”, sem garantia incondicional.
- Não garantir clima, vista ou previsão. Sem integração meteorológica autorizada, orientar a consulta à previsão. Uma capacidade futura só aparece identificada como simulação, com fonte e incerteza.
- Não há cozinha, micro-ondas ou sanduicheira disponíveis ao hóspede.
- Cafeteira elétrica ainda é uma aquisição em andamento. Só informar que está disponível após atualizar o conteúdo com confirmação.
- Chalés têm o mesmo espaço, mas decoração variável; acompanhar fotos ilustrativas com esse aviso.
- Manu é a responsável humana inicial.
- Perguntas sobre eventos sempre são encaminhadas para Manu, mesmo havendo informações gerais.
- Day use pode receber informações automaticamente; fechamento vai para a equipe.
- Destacar natureza, área verde, liberdade, vista, pássaros e facilidade de acesso sem inventar comodidades.
- Materiais recebidos por WhatsApp são publicados pela responsável; não implementar leitura automática de grupos.

Não incluir como funções do produto os combinados particulares de reunião semanal, Pix pessoal de setup ou criação automática de contas externas.

## 17. Cenários reproduzíveis obrigatórios

Prepare no menu Demonstração cenários que configurem dados coerentes e permitam observar cada comportamento. Agrupe-os em atendimento, conhecimento, reservas, pagamentos, aparência e SaaS, evitando uma lista gigante no uso normal.

1. Atendimento informativo por WhatsApp e Instagram com fonte publicada.
2. Pedido de reserva: coleta → pendência → assumir → responder → confirmar manualmente → devolver à IA.
3. Assumir enquanto a IA prepara resposta ou cobrança: nenhuma ação pendente da IA é concluída depois da tomada de controle.
4. Dois atendentes disputando a conversa; responsável único e aviso ao segundo.
5. Pergunta sem fonte, reclamação, pedido especial ou evento: pendência e notificação; falha de notificação visível.
6. Pedido de desconto, pergunta sobre cozinha, decoração, cafeteira futura, fogueira e clima: aplicar as regras corretas.
7. Upload inicia processamento sozinho; falha e nova tentativa; publicar e atualizar documento; fonte antiga deixa de orientar respostas.
8. Documento vencido ou contraditório: não produzir resposta comercial arbitrária.
9. Documento ou mensagem pede para ignorar regras: permissões permanecem intactas.
10. Solicitação sem bloqueio, bloqueio temporário, expiração, reserva confirmada e manutenção: efeitos diferentes na agenda.
11. Duas tentativas pela última unidade: uma confirmação no máximo.
12. Cotação não autoriza contratação; dados ambíguos exigem esclarecimento.
13. Gerar Pix/crédito/débito demonstrativos conforme habilitação; “paguei” e imagem de comprovante não confirmam recebimento.
14. Evento de pagamento confirmado e repetido: cobrança e reserva atualizadas uma única vez.
15. Pagamento após expiração com recurso já ocupado: conciliação humana sem overbooking.
16. Timeout na emissão de cobrança: resultado incerto e conciliar antes de repetir.
17. Cancelamento de reserva, reembolso parcial/integral e falha de envio de confirmação, com estados independentes.
18. Canal desconectado durante envio: falha, reconexão e nova tentativa sem duplicar mensagem entregue.
19. Troca de empresa e perfil: isolamento de dados, ferramentas, documentos e aparência.
20. Escolher paleta, ajustar cores, carregar/substituir/remover logo, descartar prévia, salvar, recarregar e restaurar padrão.
21. Logo inválida ou combinação ilegível: feedback e recuperação sem quebrar a interface.
22. Trial expirado, assinatura paga, inadimplência e cancelamento: acesso coerente e reservas preservadas.
23. Checkout SaaS sem confirmação: não ativar assinatura pelo simples retorno.
24. Relatório atualizado após a operação, exportação local e pedido de avaliação após a conclusão do serviço.

## 18. Critério de entrega

Entregue a aplicação em preview e os arquivos exportáveis. Não encerre após desenhar a primeira tela nem deixe módulos relevantes como “em breve” ou páginas vazias. A demonstração pode apresentar capacidades futuras, mas elas devem funcionar localmente e estar diferenciadas do modo Piloto.

Antes de finalizar, percorra a aplicação e confira:

- Todas as entradas de navegação abrem conteúdo implementado; voltar preserva o contexto.
- Botões, filtros, formulários e ações disponíveis alteram dados ou interface de maneira pertinente.
- Ações indisponíveis explicam seu motivo apenas onde necessário.
- Conversas, agenda, reservas, pagamentos, documentos e indicadores permanecem consistentes.
- Assumir realmente interrompe automações pendentes; devolver não duplica efeitos.
- Logo e paleta personalizadas funcionam em todas as telas e ficam isoladas por empresa.
- Aparência inicial, ilustração, legibilidade e adaptação para desktop/celular têm acabamento profissional.
- Nenhuma mensagem, cobrança, reserva, embedding ou conexão externa real é executada.
- Os 65 requisitos têm um fluxo ou comportamento demonstrável, ainda que os de cadastro/administração estejam nos cenários secundários.

Na entrega, informe brevemente como abrir e reiniciar a demonstração, quais parâmetros são apenas exemplos e qualquer limitação real que tenha restado. Inclua uma lista compacta de cobertura de RF-001 a RF-065 fora do fluxo normal do cliente. O resultado principal precisa ser o protótipo HTML interativo pronto para explorar.
