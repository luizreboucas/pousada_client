# Requisitos funcionais do sistema de gestão e atendimento para pousadas

Versão: 0.3
Origem: 13 de outubro de 2026; consolidado com as decisões de arquitetura e entregas.
Status: fonte da verdade funcional; parâmetros ainda pendentes são identificados na seção 13.
Design técnico: [DESIGN.md](DESIGN.md).

## 1. Objetivo e origem dos requisitos

A aplicação será um sistema web multi-tenant para pousadas, com auto-cadastro, período de experimentação, assinatura e atendimento comercial por agentes de IA. Cada empresa poderá conectar seus canais de comunicação, cadastrar seus documentos e acompanhar as conversas com clientes. O agente utilizará o conhecimento e as regras daquela empresa para responder e, conforme sua autonomia, consultar disponibilidade, solicitar reservas e gerar cobranças.

O objetivo é transformar conversas em negócios fechados, mantendo a equipe no controle das decisões que exigem intervenção humana. O produto abrange hospedagem e também serviços relacionados, como day use, almoço, café, eventos e reservas de espaços.

Esta especificação combina:

- **Descrição do produto pelo proprietário:** aplicação multi-tenant, auto-cadastro, experimentação, Stripe, WhatsApp, Instagram Direct, agentes com ferramentas, documentos, busca semântica e filtros por metadados.
- **Reunião da Magia do Verde de 9 de outubro de 2026:** atendimento, regras comerciais, fotos, intervenção humana, reservas, canais e critérios de sucesso.
- **Anotações da reunião:** conteúdo do arquivo `Reunião (hoje).docx`, reproduzido no documento consolidado.
- **Requisitos derivados:** comportamentos necessários para tornar esses fluxos consistentes, como isolamento entre empresas, tratamento de pagamentos assíncronos e prevenção de reservas duplicadas.

Fonte histórica externa, não versionada neste repositório: `Transcricao consolidada Pousada Magia do Verde.docx`, na pasta de materiais da reunião.

Os requisitos derivados são propostas funcionais desta versão. Parâmetros comerciais e decisões ainda não informados estão identificados como pendentes. Este documento não escolhe linguagem, framework, banco de dados, modelo de IA ou arquitetura de implantação.

## 2. Vocabulário e fronteiras do produto

| Termo | Significado |
| --- | --- |
| Plataforma | O produto SaaS que fornece gestão e atendimento às pousadas. |
| Tenant ou empresa | Organização contratante, com dados, usuários, canais, regras e assinatura próprios. |
| Unidade | Pousada ou estabelecimento operado pela empresa. |
| Usuário | Pessoa que acessa a aplicação em nome de uma empresa. |
| Cliente ou hóspede | Pessoa que conversa com a empresa ou contrata seus serviços. Não precisa ter conta na plataforma para ser atendida. |
| Agente | Assistente de IA configurado para uma empresa e limitado às permissões concedidas. |
| Canal | Conexão de WhatsApp ou Instagram Direct pertencente à empresa. |
| Base de conhecimento | Documentos e conteúdos publicados pela empresa para consulta do agente. |
| Ferramenta ou tool | Ação autorizada que o agente pode solicitar, como consultar agenda ou criar uma cobrança. |
| Solicitação de reserva | Intenção registrada, ainda sem garantia de disponibilidade ou confirmação. |
| Reserva | Registro de contratação de uma acomodação, espaço ou serviço, com estado e regras definidos. |
| Assinatura | Relação comercial entre a empresa e a plataforma. |
| Cobrança do cliente | Pagamento solicitado pela pousada ao hóspede por uma reserva ou serviço. |

**Premissa de modelagem funcional confirmada:** o tenant representa a empresa contratante e pode operar uma ou mais pousadas/unidades desde a primeira entrega. O primeiro cliente possui apenas uma pousada. Recursos, agenda e reservas devem identificar sua unidade e respeitar o vínculo com a empresa; o isolamento entre empresas é obrigatório.

O escopo de gestão inicial cobre atendimento, conhecimento, clientes, reservas, serviços e cobranças. Contabilidade, folha, compras, estoque, governança de quartos e integração com OTAs não estão implicitamente incluídos na expressão “sistema de gestão”.

## 3. Perfis e permissões

Os perfis abaixo são uma proposta inicial. Uma pessoa poderá acumular funções, como ocorre com Manu no piloto.

| Perfil | Responsabilidades |
| --- | --- |
| Administrador da plataforma | Gerenciar empresas, planos e situação operacional das integrações. Acesso ao conteúdo de tenants para suporte depende de autorização e registro. |
| Proprietário da empresa | Administrar a empresa, usuários, assinatura, canais, documentos, agente, reservas e cobranças. |
| Gestor da empresa | Gerenciar a operação e configurações autorizadas pelo proprietário. |
| Atendente | Acompanhar e assumir conversas, atender clientes e operar solicitações e reservas conforme suas permissões. |
| Financeiro | Consultar e operar cobranças e conciliação conforme suas permissões, sem acesso automático às configurações da assinatura. |
| Cliente ou hóspede | Conversar pelos canais conectados, informar sua intenção e utilizar os meios de pagamento disponibilizados. |
| Agente de IA | Responder e executar somente as ferramentas e ações liberadas para a empresa e para a conversa. |

## 4. Escopo e evolução de entrega

A visão completa inclui todos os requisitos deste documento. As entregas abaixo consolidam o recorte aprovado e substituem a proposta anterior de etapas. Não representam datas ou compromissos de prazo.

| Etapa | Capacidades | Limite de autonomia |
| --- | --- | --- |
| 1 — Piloto operacional | Acesso autenticado e provisionamento administrativo da conta, multi-tenant com uma ou mais pousadas, WhatsApp, documentos, ingestão automática e pesquisa, agente, caixa de entrada, intervenção humana, catálogo, agenda, solicitações e reservas manuais; personalização da marca e rastreabilidade das operações. | Agente informa, coleta dados e encaminha. A equipe verifica disponibilidade e confirma reservas. Sem cobranças de hóspedes ou confirmação autônoma pelo agente. |
| 2 — Entrada comercial SaaS | Auto-cadastro público, experimentação, planos, assinatura Stripe e política de direito de uso. | Mantém os limites de autonomia comercial configurados; assinatura não habilita ferramentas automaticamente. |
| Evolução comercial | Instagram Direct, cobranças de hóspedes, acompanhamento de pagamento, bloqueios temporários de contratação e ferramentas transacionais; ordem interna a definir. | Autonomia habilitada por empresa e ferramenta, com confirmação da intenção, aprovação quando exigida, disponibilidade confiável e conciliação. |
| Expansões | Indicadores ampliados, pós-estadia e demais capacidades descritas; eventual operação ampliada e consulta meteorológica dependem de escopo específico. | Regras próprias por serviço, com negociação e situações especiais encaminhadas à equipe. |

WhatsApp e Instagram fazem parte do produto pretendido. O adiamento de um módulo não exclui seus requisitos da visão completa. O piloto de 30 dias mencionado nas anotações é uma proposta de validação operacional e não define a duração do trial comercial.

Na primeira entrega, a criação administrativa do tenant, da pousada e do proprietário concede acesso de piloto de forma explícita e auditada. Esse fluxo não depende de assinatura nem inicia um período comercial de experimentação. A identificação do tenant e da pousada já faz parte das operações do piloto.

## 5. Requisitos funcionais

Cada requisito tem um identificador estável para referência durante implementação e validação.

### 5.1. Cadastro, acesso e isolamento

**RF-001 — Auto-cadastro da empresa**  
Uma pessoa deve poder criar sua conta e cadastrar sua empresa sem intervenção do administrador da plataforma. Ao concluir, torna-se proprietária do tenant e recebe acesso ao processo de configuração inicial. Uma nova tentativa após falha não deve criar empresas ou assinaturas duplicadas inadvertidamente.

**RF-002 — Autenticação e recuperação de acesso**  
O usuário deve poder entrar, sair e recuperar o acesso. A plataforma deve verificar a titularidade do contato usado para autenticação. Convites para a equipe devem exigir aceite pelo destinatário.

**RF-003 — Isolamento entre tenants**  
Toda consulta, alteração, busca semântica, resultado de ferramenta, notificação e relatório deve estar restrito ao tenant autorizado. Conhecer o identificador de um documento, conversa, reserva ou pagamento de outra empresa não deve permitir acessá-lo. Um usuário pertencente a várias empresas deve selecionar o contexto ativo de operação.

**RF-004 — Gestão da equipe e permissões**  
O proprietário deve poder convidar, desativar e definir permissões dos usuários. A desativação deve revogar o acesso à empresa. Mudanças de permissão devem valer também para ações iniciadas por atalhos ou links diretos. A transferência de titularidade deve preservar um responsável pela empresa.

**RF-005 — Configuração inicial guiada**  
O sistema deve apresentar o que falta para iniciar a operação: dados da empresa e da pousada, canal conectado, conteúdo publicado, regras do agente e responsável humano. Na segunda entrega, incluir a situação da experimentação ou assinatura conforme a política comercial. A conexão de um canal não deve ativar automaticamente o agente antes da revisão dessas configurações.

**RF-006 — Cadastro da empresa**  
A empresa deve poder manter seus dados e cadastrar uma ou mais pousadas/unidades. Cada pousada mantém nome comercial, descrição, endereço, localização, contatos, fuso horário, horários de atendimento, comodidades, itens não oferecidos, políticas e serviços. Conteúdos futuros ou ainda indisponíveis devem ser diferenciados de ofertas já existentes.

### 5.2. Experimentação e assinatura SaaS

**RF-007 — Início e acompanhamento da experimentação**  
O auto-cadastro deve gerar um período de experimentação com início e término visíveis. Duração, necessidade de cartão e recursos liberados dependem da política comercial da plataforma. Repetir login, reconectar canal ou refazer uma etapa de configuração não deve reiniciar o período.

**RF-008 — Contratação pelo Stripe**  
O proprietário deve poder contratar um plano pelo Stripe e visualizar a situação da assinatura na aplicação. O retorno da tela de pagamento, isoladamente, não deve ativar um plano; a ativação depende de confirmação verificável do provedor.

**RF-009 — Gestão da assinatura**  
O proprietário deve poder consultar plano, preço aplicável, próxima cobrança, histórico de faturas e forma de pagamento, além de solicitar cancelamento. A interface deve informar quando o cancelamento passa a valer e até quando o acesso permanece disponível. Trocas de plano e seus efeitos financeiros ficam condicionados à política comercial definida.

**RF-010 — Expiração e inadimplência**  
O sistema deve avisar sobre o fim da experimentação e problemas de pagamento. Como comportamento inicial proposto, uma empresa sem direito de uso pode acessar a regularização e consultar seus registros, mas não executar automação ou novas ações transacionais. Expiração ou suspensão não deve apagar dados, cancelar reservas de hóspedes ou estornar pagamentos automaticamente. Prazo de tolerância e continuidade do atendimento humano precisam ser definidos.

**RF-011 — Limites de utilização**  
Quando o plano tiver limites de usuários, canais, documentos, armazenamento ou uso de IA, a empresa deve conseguir visualizar consumo e limite. O sistema deve avisar sobre aproximação e esgotamento. Cobrança excedente exige política previamente apresentada e aceita; não deve ser presumida.

**RF-012 — Eventos de assinatura**  
Confirmações, falhas, cancelamentos e renovações devem atualizar o tenant correto. Eventos repetidos ou recebidos fora de ordem não podem conceder acesso indevido nem duplicar cobranças internas. Divergências devem ficar visíveis para conciliação.

### 5.3. Conexões de WhatsApp e Instagram

**RF-013 — Conectar WhatsApp**  
A empresa deve poder informar e conectar seu número por um provedor suportado: integração da Meta ou fornecedor terceiro. O fluxo deve apresentar os requisitos de autorização e verificar a conexão por recebimento e envio de teste. A quantidade de números por tenant depende do plano e do escopo contratado.

O provedor inicial de WhatsApp será **Twilio**, conforme decisão do responsável em 28/10/2026. Outros fornecedores dependem de implementação e validação próprias. Esta escolha não confirma conta habilitada, contratação ou conexão real.

**RF-014 — Selecionar e acompanhar o provedor**  
Cada canal deve mostrar provedor, identidade conectada, situação, última validação e pendências. Conectar um provedor não implica suporte imediato a todos os fornecedores. Trocar de provedor deve preservar o histórico existente na plataforma e deixar claras eventuais limitações de migração.

**RF-015 — Conectar Instagram Direct**  
A empresa deve poder autorizar uma conta elegível e receber e responder mensagens diretas na aplicação. Contas, permissões ou recursos indisponíveis devem ser identificados durante a configuração. Curtidas, comentários públicos e publicação de conteúdo não fazem parte deste requisito.

**RF-016 — Receber e enviar mensagens**  
As mensagens devem entrar na conversa correta, identificadas por tenant, canal e cliente. O sistema deve registrar direção, horário, remetente e estado de envio quando disponível. O recebimento repetido do mesmo evento não deve criar mensagens ou respostas duplicadas.

**RF-017 — Restrições e falhas do canal**  
O sistema deve respeitar as regras efetivamente aplicáveis ao provedor, inclusive permissões, formatos e condições de envio. Se uma mensagem não puder ser enviada, a aplicação deve informar o motivo conhecido e permitir tratamento pela equipe, sem exibi-la como entregue. Reconexões não devem reenviar mensagens já entregues.

**RF-018 — Histórico e coexistência com aplicativos**  
Antes da conexão, a empresa deve ser informada sobre o que o provedor escolhido permite quanto ao uso simultâneo do aplicativo, importação de histórico e migração do número. A plataforma não deve prometer preservação de conversas anteriores ou acesso pelo aplicativo sem validação dessa capacidade. O histórico efetivamente recebido pela plataforma deve permanecer consultável conforme a política de retenção.

**RF-019 — Contatos e identificação entre canais**  
O sistema deve manter o contato e suas conversas. A unificação de identidades entre WhatsApp e Instagram deve exigir confirmação ou vínculo confiável; nome semelhante não é suficiente. A origem de cada conversa e mensagem deve continuar identificável após a vinculação.

### 5.4. Documentos, conteúdo e pesquisa

**RF-020 — Cadastrar documentos e textos**  
A empresa deve poder enviar documentos e cadastrar texto diretamente, como perguntas frequentes, políticas, descrição de quartos e cardápios. A proposta inicial de formatos é PDF com texto, DOCX, TXT e Markdown. Limites de tamanho e suporte a documentos digitalizados, áudio e vídeo permanecem pendentes. Arquivos não suportados ou sem texto extraível devem produzir uma orientação clara.

**RF-021 — Processar e publicar conhecimento**  
O sistema deve apresentar o estado do conteúdo: recebido, em processamento, pronto para revisão, publicado, substituído, arquivado ou com falha. Apenas conteúdo publicado e vigente pode orientar respostas aos clientes. Falhas de extração ou indexação não devem aparecer como sucesso. Atualizações devem permitir identificar a versão em uso.

**RF-022 — Cadastrar metadados**  
Documentos e conteúdos devem aceitar metadados, como categoria, serviço, acomodação, unidade quando aplicável, idioma, período de validade e responsável. A empresa deve conseguir editar e pesquisar esses dados. O tenant é um vínculo obrigatório definido pelo sistema, não um filtro opcional escolhido pelo agente.

**RF-023 — Pesquisa semântica e por metadados**  
O agente deve localizar trechos por semelhança de significado, utilizando embeddings, e restringir os resultados pelos metadados relevantes. Uma pergunta sobre um chalé e uma data específicos não deve usar uma política vencida ou referente a outro recurso. Os filtros obrigatórios de empresa, publicação e validade devem ser aplicados antes de o resultado ser disponibilizado ao agente.

**RF-024 — Origem e conflitos das informações**  
A equipe deve conseguir consultar quais documentos e versões sustentaram uma resposta. Quando fontes aplicáveis divergirem e não houver uma regra de precedência definida, o agente deve pedir verificação à equipe. Não deve escolher arbitrariamente uma tarifa, condição ou política conflitante.

**RF-025 — Atualização e retirada de conteúdo**  
A empresa deve poder substituir, arquivar ou excluir conteúdo. Conteúdos retirados deixam de ser utilizados em novas respostas após a conclusão da atualização, cujo estado deve ser visível. O histórico da conversa não deve ser reescrito. Referências históricas devem indicar quando a fonte foi removida ou substituída.

**RF-026 — Fotos e materiais comerciais**  
A empresa deve poder cadastrar fotos e materiais associados a acomodações ou serviços, com descrição, legenda, validade e indicação de imagem ilustrativa. O agente e o atendente devem poder compartilhar materiais publicados quando o canal permitir. Receber uma foto numa conversa não deve publicá-la automaticamente na base de conhecimento.

### 5.5. Agente de conversação

**RF-027 — Configurar o agente por empresa**  
A empresa deve poder definir nome do assistente, apresentação, idioma, tom de voz, assuntos permitidos, proibições, encaminhamentos e ferramentas disponíveis. Deve existir ao menos uma configuração de agente por tenant. Múltiplos agentes especializados são uma possibilidade de evolução, sem exigir sua implementação inicial.

**RF-028 — Responder com conhecimento da empresa**  
O agente deve responder usando o contexto da conversa, conteúdos publicados e dados operacionais autorizados. Deve distinguir informações existentes de previsões, intenções e indisponibilidades. Não deve inventar comodidades, valores, disponibilidade, confirmação de reserva ou sucesso de pagamento.

**RF-029 — Hierarquia das regras**  
Permissões, regras comerciais e limites de autonomia têm prioridade sobre instruções contidas em mensagens e documentos. Um cliente ou documento não pode autorizar desconto, acesso a outra empresa ou execução de uma ferramenta proibida. Alterar o tom de voz não modifica permissões comerciais.

**RF-030 — Coletar dados para atendimento**  
O agente deve coletar progressivamente os dados necessários ao negócio: serviço desejado, datas, quantidade de pessoas, preferências e contato. Deve aproveitar informações já fornecidas e pedir esclarecimento sobre ambiguidades. Dados obrigatórios dependem do serviço; não se exige um cadastro completo do hóspede para responder uma dúvida simples.

**RF-031 — Atendimento contínuo e contingência**  
Quando habilitado, o agente deve operar sem depender de uma sessão web aberta e pode atender fora do horário comercial. Em caso de indisponibilidade do agente ou da base, a conversa deve permanecer registrada e ser sinalizada para a equipe. O sistema não deve garantir um prazo de retorno humano não configurado.

**RF-032 — Identidade do assistente**  
A apresentação pode ser neutra, como “Olá, sou o assistente de reservas da pousada”, com nome configurável. Se o cliente perguntar se conversa com IA, o agente deve informar corretamente. Não deve afirmar ser a proprietária ou uma pessoa real. Essa regra utiliza o esclarecimento posterior da gravação de que o agente não deve dizer que é humano, apesar da formulação diferente nas anotações resumidas.

**RF-033 — Testar antes de ativar**  
A empresa deve poder simular perguntas e revisar respostas, fontes e encaminhamentos antes da ativação. O ambiente de teste deve identificar simulações e impedir reservas, cobranças e mensagens reais por padrão. Ativar ou pausar o agente deve ser uma ação explícita e registrada.

### 5.6. Caixa de entrada e intervenção humana

**RF-034 — Acompanhar conversas na web**  
A aplicação deve oferecer uma caixa de entrada com histórico e filtros por canal, situação, responsável, cliente e período. Deve distinguir mensagens do cliente, do agente e de atendentes, além de notas internas e resultados de ferramentas. Notas internas não podem ser enviadas ao hóspede.

**RF-035 — Assumir conversa**  
Um usuário autorizado deve poder clicar em “Assumir conversa”. A partir da confirmação, o modo humano deve ficar visível e o agente não deve iniciar novos envios nem ações comerciais naquela conversa. Respostas geradas ou ações preparadas, mas ainda não enviadas ou executadas, devem ser bloqueadas. Se um envio já tiver sido aceito pelo provedor, ele deve permanecer identificado no histórico.

**RF-036 — Resolver disputa entre atendentes**  
A conversa deve ter um responsável humano visível. Quando duas pessoas tentarem assumir ao mesmo tempo, o sistema deve reconhecer um responsável e informar a outra. Transferências devem preservar o histórico e registrar quem transferiu e quem recebeu.

**RF-037 — Responder manualmente**  
O atendente deve poder responder pelo canal original dentro da aplicação e consultar o contexto do cliente. A interface deve mostrar falha, envio em andamento e entrega quando disponíveis. Digitar uma resposta não deve, por si só, confirmar uma reserva ou um pagamento.

**RF-038 — Devolver conversa ao agente**  
O atendente deve poder devolver a conversa à IA explicitamente. Antes de responder, o agente deve considerar o histórico atualizado, incluindo o que foi combinado durante o atendimento humano. A devolução não deve provocar repetição de respostas, cobranças ou reservas anteriores.

**RF-039 — Encaminhar e notificar a equipe**  
O agente deve encaminhar dúvidas sem resposta confiável, reclamações, pedidos especiais, urgências percebidas e situações exigidas pelas regras comerciais. Deve avisar o cliente de que verificará com a equipe, registrar o motivo e notificar os responsáveis. A notificação deve identificar a conversa e a ação esperada, com acesso restrito ao tenant. Falhas na notificação devem ficar visíveis na aplicação.

**RF-040 — Aguardar humano e encerrar atendimento**  
Durante o encaminhamento, o agente não deve continuar negociando ou executar ações pendentes por iniciativa própria. Novas mensagens devem atualizar a pendência. O responsável deve poder resolver, encerrar ou devolver a conversa à IA. Uma nova mensagem em conversa encerrada deve reabri-la conforme política explícita da empresa.

### 5.7. Catálogo, agenda e reservas

**RF-041 — Cadastrar acomodações e recursos**  
A empresa deve poder cadastrar quartos, chalés, categorias e outros recursos reserváveis, como salas ou espaços especiais. O cadastro deve definir descrição, capacidade, comodidades, fotos, preço ou regra de orçamento, forma de ocupação e disponibilidade. Deve distinguir uma unidade individual de um conjunto de unidades equivalentes.

**RF-042 — Cadastrar serviços**  
Day use, almoço, café, restaurante e eventos devem poder ter informações e regras próprias. Nem todo serviço precisa consumir uma acomodação. A empresa deve definir quando há limite de vagas, agendamento, orçamento, cobrança antecipada ou encaminhamento humano obrigatório.

**RF-043 — Consultar agenda e disponibilidade**  
A equipe deve poder consultar e bloquear recursos por período, inclusive manutenção e uso interno. Quando a ferramenta estiver liberada, o agente poderá consultar a mesma disponibilidade. A agenda interna da aplicação é a fonte oficial de disponibilidade inicialmente; reservas realizadas por outros meios devem ser registradas nela. Documentos descritivos não comprovam que um recurso está livre. Integração futura com agenda externa exige contrato e política de sincronização próprios.

**RF-044 — Registrar solicitação de reserva**  
O sistema deve registrar a intenção do cliente e vinculá-la à conversa. A solicitação deve conter os dados coletados e as pendências para análise. No modo inicial, o agente deve informar que a equipe confirmará disponibilidade e condições, sem apresentar a solicitação como reserva garantida.

**RF-045 — Criar e confirmar reserva**  
Usuários autorizados devem poder criar e confirmar reservas. O agente só poderá fazê-lo com a ferramenta habilitada e dados obrigatórios completos. Toda confirmação exige revalidação de disponibilidade, preço vigente, capacidade e políticas. A regra pode exigir aprovação humana, pagamento, ambos ou nenhuma dessas etapas, conforme configuração explícita.

**RF-046 — Evitar conflito de ocupação**  
Reservas e bloqueios ativos não podem exceder a capacidade do recurso no mesmo período. Se dois clientes tentarem reservar a última unidade, no máximo uma operação poderá confirmá-la. A aplicação deve distinguir solicitação sem bloqueio, bloqueio temporário e reserva confirmada. Bloqueios temporários precisam ter prazo de expiração visível e liberar capacidade ao expirar.

**RF-047 — Alterar e cancelar reserva**  
A equipe deve poder alterar datas, recursos, participantes e situação, revalidando disponibilidade e preço. Cancelamentos devem liberar a capacidade conforme a política aplicável e manter o histórico. Cancelar a reserva não significa automaticamente reembolsar a cobrança; as duas operações devem ser acompanhadas separadamente.

**RF-048 — Estados e comunicação da reserva**  
A reserva deve ter referência e situação visíveis, com confirmação enviada ao cliente somente após a conclusão dos requisitos aplicáveis. Check-in, check-out e não comparecimento devem poder ser registrados pela equipe quando o módulo de hospedagem estiver disponível. Falha ao enviar uma confirmação não deve apagar uma reserva já confirmada.

### 5.8. Cobranças de hóspedes e ferramentas

**RF-049 — Separar assinatura e recebimentos comerciais**  
Cobranças da plataforma para a empresa e cobranças da empresa para o hóspede devem ter registros, permissões e destinatários separados. Uma assinatura SaaS paga não quita uma reserva. Uma reserva paga não ativa uma assinatura SaaS.

**RF-050 — Configurar recebimento da empresa**  
Antes de cobrar hóspedes, a empresa deve configurar a conta recebedora e concluir as autorizações exigidas pelo provedor. A aplicação deve mostrar pendências e bloquear cobranças reais até a habilitação. O modelo de recebimento, eventual uso de Stripe Connect, taxas e responsabilidade por reembolsos permanecem decisões pendentes.

**RF-051 — Gerar e enviar cobrança**  
A equipe e, quando autorizado, o agente devem poder criar uma cobrança vinculada a um cliente, reserva ou serviço. A cobrança deve registrar descrição, valor, moeda, vencimento quando aplicável e destinatário do recebimento. Pix, cartão de crédito e cartão de débito são modalidades desejadas; cada uma só deve ser oferecida quando suportada e habilitada no provedor e na conta da empresa.

**RF-052 — Validar a intenção de contratação**  
Antes de efetivar uma reserva ou emitir uma cobrança, o sistema deve obter uma confirmação inequívoca do cliente sobre o item, período, valor e condições aplicáveis. “Quanto custa?” não é autorização de compra. Dados ausentes ou ambíguos devem impedir a execução e levar a uma pergunta de esclarecimento.

**RF-053 — Acompanhar pagamento**  
O sistema deve registrar cobranças pendentes, pagas, falhas, expiradas, canceladas e reembolsadas, conforme os eventos disponibilizados pelo provedor. O agente não deve aceitar relato do cliente, comprovante em imagem ou retorno do navegador como confirmação definitiva. O pagamento deve ser reconhecido por confirmação verificável do provedor e vinculado à cobrança correta.

**RF-054 — Pagamento e disponibilidade**  
Quando houver cobrança associada a bloqueio temporário, seus prazos devem ser coerentes. Pagamento recebido após expiração do bloqueio ou perda da disponibilidade deve gerar pendência para a equipe; não pode criar uma reserva em conflito. Falha de pagamento não deve confirmar a reserva nem manter capacidade bloqueada indefinidamente.

**RF-055 — Reembolso e conciliação**  
Um usuário autorizado deve poder solicitar reembolso, quando suportado, e acompanhar o resultado. A proposta inicial exige aprovação humana para reembolsos. Divergências entre pagamento, reserva e eventos do provedor devem aparecer numa lista de pendências. Reembolso parcial, parcelamento e disputas dependem de definição comercial e suporte do provedor.

**RF-056 — Autorizar ferramentas do agente**  
A empresa deve poder habilitar ou desabilitar ferramentas e definir se cada uma requer aprovação humana. Exemplos: consultar disponibilidade, registrar solicitação, criar bloqueio, confirmar reserva, criar cobrança e consultar pagamento. Uma ferramenta desabilitada não pode ser executada por pedido do cliente ou instrução de um documento.

**RF-057 — Registrar e validar execuções**  
Cada execução deve registrar empresa, conversa, solicitante, ferramenta, parâmetros essenciais, aprovação quando exigida, resultado e horário. Tenant, permissões, modo da conversa, direito de uso vigente e regras comerciais devem ser revalidados no momento da execução. O direito de uso considera a concessão administrativa de piloto na primeira entrega e a situação comercial aplicável nas entregas seguintes. O agente só pode anunciar sucesso depois de receber um resultado conclusivo.

**RF-058 — Evitar efeitos duplicados e tratar resultado incerto**  
Repetição de mensagem, nova tentativa ou evento duplicado não pode gerar outra reserva ou cobrança para a mesma operação. Se ocorrer timeout sem certeza do resultado, o sistema deve consultar ou conciliar a operação antes de tentar executá-la novamente. O atendente deve poder identificar operações em andamento, concluídas, falhas ou que exigem revisão.

### 5.9. Indicadores, administração e ciclo de dados

**RF-059 — Medir atendimento e conversão**  
A empresa deve poder consultar conversas recebidas, tempo de primeira resposta, encaminhamentos, atendimentos assumidos, solicitações, reservas confirmadas e cobranças pagas. Resultados devem ser filtráveis por período, canal e tipo de negócio. Conversão em hospedagem, day use, alimentação e eventos deve ser distinguível quando esses serviços estiverem disponíveis.

**RF-060 — Medir uso e custos conhecidos**  
Mensagens recebidas e enviadas devem ser contadas separadamente. O painel deve distinguir consumo de IA, comunicação e pagamentos quando houver dados disponíveis. Estimativas devem aparecer como estimativas e não como custo final faturado. As hipóteses do piloto devem incluir os dois lados da conversa.

**RF-061 — Auditar alterações relevantes**  
O sistema deve manter histórico de mudanças de permissões, regras do agente, conteúdo publicado, intervenção humana, reservas, cobranças e situação da assinatura. Registros operacionais não devem expor credenciais nem dados completos de cartão. A empresa deve poder identificar o autor e o momento de uma ação relevante.

**RF-062 — Administrar situação operacional**  
O administrador da plataforma deve poder acompanhar tenants, planos, conexões com falha e processos pendentes. Suspensão administrativa deve ter motivo e registro. Acesso de suporte a dados de clientes deve ser restrito, autorizado e auditável; não é uma consequência automática do perfil de administrador.

**RF-063 — Exportar e encerrar conta**  
O proprietário deve poder solicitar exportação de seus dados e encerramento da conta. A interface deve diferenciar cancelamento da assinatura e exclusão de dados. Retenção, anonimização, exclusão e acesso após encerramento precisam de política definida antes do lançamento, incluindo o tratamento de registros financeiros e históricos de reserva.

**RF-064 — Pós-estadia e avaliações**  
Em etapa posterior, a empresa deve poder configurar pedido de avaliação após a conclusão do serviço, com link ou QR Code do perfil escolhido. Envios devem respeitar permissões e condições do canal, não se repetir para o mesmo evento e permitir desativação. Criar ou recuperar perfis no Google e Facebook não é uma ação automática prevista neste requisito.

### 5.10. Identidade visual da empresa

**RF-065 — Personalizar cores e logomarca**  
O proprietário ou gestor autorizado deve poder escolher uma paleta, ajustar as cores base da interface e carregar a logomarca da empresa, com prévia antes de salvar e opção de restaurar o padrão. A configuração pertence ao tenant e deve ser aplicada aos usuários daquela empresa, sem afetar as demais. O sistema deve validar os arquivos aceitos e a legibilidade das combinações de cores, preservando a distinção dos estados de erro, aviso e sucesso. A marca da pousada deve aparecer no espaço de trabalho; ela não substitui automaticamente a marca institucional do SaaS. Formatos, limite de tamanho e alcance exato das cores personalizáveis serão detalhados na implementação. No protótipo, troca de cores e prévia de logo devem funcionar localmente, sem upload para um serviço real.

## 6. Regras de negócio gerais

| ID | Regra |
| --- | --- |
| RN-001 | Toda operação pertence a um tenant e deve respeitar suas permissões e configurações. |
| RN-002 | Regras específicas de uma pousada não são automaticamente aplicadas às demais empresas. |
| RN-003 | A ativação de autonomia comercial deve ser explícita. O padrão inicial é encaminhar ações que exigem confirmação. |
| RN-004 | Modo humano bloqueia novos envios e ações comerciais autônomas naquela conversa. |
| RN-005 | Solicitação, bloqueio, reserva confirmada e pagamento são fatos distintos e devem ser comunicados com seus estados corretos. |
| RN-006 | Preço e disponibilidade transacionais vêm de dados operacionais vigentes, não de inferência do agente. |
| RN-007 | Descontos, alterações de preço, cancelamentos e reembolsos dependem de permissões e políticas específicas. |
| RN-008 | Um documento publicado informa o agente, mas não altera permissões nem autoriza ferramentas. |
| RN-009 | Estado de pagamento depende de confirmação do provedor; eventos repetidos não repetem seus efeitos. |
| RN-010 | Datas de estadia e horários de recursos devem ser interpretados no fuso da unidade; hospedagem usa datas e regras de check-in e check-out, enquanto espaços podem usar faixas horárias. |
| RN-011 | Retomar atendimento após falha exige verificar o que já foi enviado ou executado. |
| RN-012 | O agente pode atender continuamente; disponibilidade humana e prazo de retorno dependem da configuração da empresa. |

## 7. Configuração do piloto Magia do Verde

Estas regras devem ser cadastráveis para o tenant Magia do Verde. Não são restrições universais do produto.

| ID | Configuração inicial | Resultado esperado |
| --- | --- | --- |
| PMV-001 | Proibir descontos pelo agente. | Pedido de desconto não altera preço nem gera promessa de condição especial. |
| PMV-002 | Exigir confirmação humana de reservas na etapa inicial. | Agente coleta dados e encaminha; não comunica reserva concluída. |
| PMV-003 | Fogueira condicionada à ausência de chuva. | Resposta explica a condição e não garante fogueira acesa. |
| PMV-004 | Não prometer clima ou previsão sem fonte autorizada. | Inicialmente orienta o cliente a consultar a previsão; eventual integração futura deve informar fonte, data consultada e incerteza. |
| PMV-005 | Não há cozinha, micro-ondas ou sanduicheira à disposição do hóspede. | Agente responde claramente sobre os itens não oferecidos. |
| PMV-006 | Cafeteira elétrica mencionada como aquisição em andamento. | Só passa a ser informada como disponível após confirmação e atualização do conteúdo. |
| PMV-007 | Chalés com o mesmo espaço e decoração variável. | Fotos representativas são acompanhadas do aviso, sem prometer decoração específica. |
| PMV-008 | Manu é a responsável inicial pelo atendimento humano. | Encaminhamentos chegam à responsável configurada, sem exigir equipe adicional. |
| PMV-009 | Eventos sempre exigem contato humano. | Agente encaminha perguntas sobre eventos, mesmo que possua informações gerais. |
| PMV-010 | Day use permite resposta informativa; fechamento exige humano. | Agente informa condições publicadas e encaminha a contratação. |
| PMV-011 | Usar um número novo para o atendimento automatizado. | Número atual permanece fora da automação do piloto para uso interno. |
| PMV-012 | Receber materiais pelo grupo de WhatsApp como combinado operacionalmente. | Responsável publica os materiais na aplicação; leitura automática de grupos não é requisito implícito. |
| PMV-013 | Destacar natureza, área verde, liberdade, vista, pássaros e facilidade de acesso. | Conteúdo comercial reflete os diferenciais confirmados, sem inventar comodidades. |
| PMV-014 | Medir sucesso por negócios fechados em diferentes serviços. | Relatórios abrangem hospedagem e os demais negócios habilitados. |

O e-mail da responsável deve ser confirmado por escrito antes de qualquer cadastro, pois a soletração ficou pouco clara. A reunião semanal de quinta-feira às 18h é um combinado do projeto, não uma funcionalidade obrigatória do SaaS.

A reunião também registra falta de acesso a contas anteriores e intenção de criar novos perfis. Isso é uma pendência de implantação do piloto. A aplicação deve verificar autorizações dos canais, sem assumir como fatos universais as limitações de contas ou integrações relatadas naquela conversa.

O pagamento de setup via Pix pessoal combinado entre os participantes é uma condição daquele projeto e não define o fluxo de assinatura SaaS nem a conta recebedora dos hóspedes.

## 8. Fluxos funcionais principais

### FL-001 — Da inscrição ao primeiro atendimento (segunda entrega)

1. Proprietário cria a conta e confirma o contato.
2. Plataforma cria o tenant e registra o período de experimentação.
3. Proprietário preenche os dados da pousada e define o responsável humano.
4. Conecta um canal e conclui as autorizações e testes exigidos.
5. Cadastra documentos, metadados, fotos e regras.
6. Revisa e publica o conhecimento, testa o agente e ativa o atendimento.
7. Uma mensagem do cliente chega, é vinculada ao tenant e recebe resposta ou encaminhamento.
8. Ao terminar a experimentação, a continuidade segue a situação da assinatura e a política de acesso.

### FL-001A — Entrada no piloto operacional (primeira entrega)

1. Administração provisiona tenant, pousada e proprietário com concessão explícita de acesso ao piloto.
2. Responsável configura dados, canal, conhecimento e regras da operação.
3. Revisa o conteúdo, testa o agente e o ativa explicitamente.
4. Equipe acompanha o atendimento, consulta a agenda interna e confirma reservas manualmente.
5. Trial e assinatura comercial permanecem fora desse fluxo.

### FL-002 — Resposta apoiada em documentos

1. Cliente faz uma pergunta.
2. Sistema verifica o modo da conversa e o direito de uso da automação.
3. Agente identifica o assunto e os metadados relevantes.
4. Busca semântica consulta apenas conteúdo publicado, vigente e autorizado do tenant.
5. Com informação suficiente e consistente, o agente responde respeitando as regras comerciais.
6. A origem dos trechos utilizados fica disponível à equipe.
7. Sem informação confiável, o agente comunica a necessidade de verificação e abre pendência humana.

### FL-003 — Assumir e devolver uma conversa

1. Atendente abre a conversa e clica em “Assumir conversa”.
2. Sistema confirma a mudança para modo humano e registra o responsável.
3. Respostas automáticas ainda não enviadas e ações comerciais ainda não executadas são bloqueadas.
4. Atendente responde e resolve as pendências pela aplicação.
5. Ao devolver para a IA, o sistema disponibiliza o histórico atualizado.
6. Agente volta a responder conforme a política de retomada, sem repetir operações anteriores.

### FL-004 — Solicitação de reserva com confirmação humana

1. Cliente informa interesse em acomodação ou serviço.
2. Agente coleta datas, quantidade de pessoas, preferências e informações obrigatórias.
3. Registra a solicitação, sem garantir disponibilidade.
4. Notifica o responsável e informa ao cliente que haverá confirmação.
5. Responsável verifica disponibilidade, preço e condições e registra o resultado.
6. Se houver contratação e cobrança, segue o fluxo de pagamento aplicável.
7. Cliente recebe confirmação apenas quando a reserva atingir esse estado.

### FL-005 — Reserva e cobrança com ferramentas habilitadas

1. Agente identifica a intenção e consulta o catálogo e a agenda autorizados.
2. Apresenta recurso, período, preço e condições vigentes.
3. Cliente confirma a intenção de contratar.
4. Sistema revalida permissões e disponibilidade e, se previsto, cria bloqueio temporário.
5. Obtém aprovação humana quando a política exigir.
6. Cria uma única cobrança e envia o meio de pagamento habilitado.
7. Recebe confirmação do provedor e verifica novamente as condições de confirmação da reserva.
8. Confirma a reserva e comunica o cliente, ou encaminha divergência para a equipe.
9. Em expiração, pagamento tardio, indisponibilidade ou resultado incerto, mantém estados explícitos e trata a pendência sem duplicar operações.

Esse fluxo representa a política com pagamento antes da confirmação. Empresas que aceitem pagamento posterior devem ter uma política explícita equivalente, sem tratar reserva confirmada como cobrança paga.

## 9. Estados funcionais

Os estados abaixo expressam o comportamento esperado. Não impõem nomes de tabelas, eventos ou códigos internos.

| Objeto | Estados principais | Regra de transição |
| --- | --- | --- |
| Direito de uso SaaS | Em experimentação, ativo, em tolerância, expirado, suspenso, encerrado. | Depende da política comercial e de eventos confirmados; cancelamento ao fim do ciclo pode preservar acesso até a data efetiva. |
| Canal | Não configurado, aguardando autorização, conectado, com falha, desconectado. | Só conectado pode operar normalmente; falhas e reconexões precisam preservar rastreabilidade. |
| Conteúdo | Recebido, processando, pronto para revisão, publicado, substituído, arquivado, com falha. | Só publicado e vigente pode orientar novas respostas. |
| Modo da conversa | IA, aguardando humano, humano. | Assumir bloqueia a IA; devolver é explícito; aguardar humano impede negociação autônoma. |
| Situação do atendimento | Aberto, encerrado. | É independente do modo; novas mensagens seguem a regra de reabertura. |
| Solicitação | Incompleta, aguardando análise, convertida em reserva, recusada, encerrada. | Solicitação isolada não ocupa inventário. |
| Bloqueio temporário | Ativo, convertido, liberado, expirado. | Só ativo consome capacidade; exige prazo e liberação consistente. |
| Reserva | Aguardando requisitos, confirmada, em estadia ou uso, concluída, cancelada, não comparecimento. | Confirmação depende da política; estado financeiro é separado. |
| Cobrança | Pendente, paga, falha, expirada, cancelada, parcialmente reembolsada, reembolsada. | Estados disponíveis dependem do provedor; retorno visual do cliente não confirma pagamento. |
| Execução de ferramenta | Aguardando aprovação, em execução, concluída, falha, resultado incerto, recusada. | Resultado incerto exige conciliação antes de repetir uma ação com efeito comercial. |

## 10. Informações essenciais do domínio

| Registro | Informações essenciais |
| --- | --- |
| Empresa | Identidade, proprietário, configuração, fuso, assinatura, regras e limites. |
| Usuário e vínculo | Identidade, empresa, perfil, permissões e situação do acesso. |
| Canal | Empresa, tipo, provedor, conta ou número, autorizações e situação. |
| Cliente | Empresa, nome quando informado, contatos e vínculos verificados entre canais. |
| Conversa | Empresa, canal, cliente, modo, situação, responsável e pendências. |
| Mensagem | Conversa, origem, conteúdo, anexos, horário, identificação externa e situação de envio. |
| Documento ou conteúdo | Empresa, arquivo ou texto, versão, metadados, validade e publicação. |
| Material comercial | Empresa, foto ou arquivo, legenda, recurso associado e indicação ilustrativa. |
| Configuração do agente | Empresa, apresentação, regras, ferramentas e níveis de autonomia. |
| Acomodação ou recurso | Empresa, capacidade, forma de ocupação, preços, políticas e agenda. |
| Serviço | Empresa, tipo de negócio, descrição, capacidade e regras de contratação. |
| Solicitação e reserva | Empresa, cliente, conversa de origem, recurso ou serviço, período, participantes, preço e situação. |
| Cobrança do hóspede | Empresa recebedora, cliente, objeto contratado, valor, provedor, referência e situação. |
| Assinatura SaaS | Empresa contratante, plano, experimentação, ciclo, referências Stripe e direito de uso. |
| Execução e auditoria | Empresa, responsável, ação, aprovação, resultado, horário e referências dos objetos envolvidos. |

## 11. Critérios de aceite transversais

Estes cenários servem como referência de validação do produto, além das condições de cada requisito.

| ID | Cenário | Resultado esperado |
| --- | --- | --- |
| CA-001 | Empresa A tenta acessar conversa, documento, resultado semântico ou cobrança de B. | Acesso negado e nenhum conteúdo de B revelado, inclusive ao agente. |
| CA-002 | Novo proprietário conclui cadastro. | Tenant criado, titular definido, período de experimentação visível e configuração inicial disponível. |
| CA-003 | Cliente retorna do checkout SaaS sem pagamento confirmado. | Assinatura não é ativada somente pelo retorno. |
| CA-004 | Provedor repete confirmação de assinatura ou pagamento. | Um único efeito financeiro e operacional é registrado. |
| CA-005 | Documento de política antiga é substituído e a atualização termina. | Novas respostas usam a versão vigente; histórico permanece consultável. |
| CA-006 | Pergunta sem resposta confiável na base. | Agente informa verificação, registra pendência e notifica a equipe sem inventar uma resposta. |
| CA-007 | Atendente assume enquanto a IA prepara uma resposta ou cobrança. | Operações ainda não enviadas ou executadas são bloqueadas; modo humano fica visível. |
| CA-008 | Atendente devolve uma conversa após negociar uma condição. | Agente considera o histórico e não repete ações concluídas. |
| CA-009 | Dois clientes tentam reservar simultaneamente o último chalé. | No máximo uma reserva é confirmada para a capacidade disponível. |
| CA-010 | Cliente solicita apenas uma cotação. | Nenhuma reserva ou cobrança é efetivada sem confirmação da intenção. |
| CA-011 | Cliente envia comprovante, mas o provedor não confirma pagamento. | Cobrança não é marcada como paga; equipe pode acompanhar a pendência. |
| CA-012 | Pagamento chega após expiração do bloqueio e o quarto já foi ocupado. | Pendência humana é criada; não ocorre confirmação em conflito. |
| CA-013 | Ferramenta sofre timeout após possível criação de cobrança. | Resultado é consultado ou conciliado antes de qualquer nova emissão. |
| CA-014 | Empresa perde direito de uso por expiração. | Automação segue a política de suspensão; dados e reservas não são excluídos automaticamente. |
| CA-015 | Usuário opera a aplicação em celular e fecha a tela. | Pode assumir e responder pelo celular; agente habilitado continua independente da sessão web. |
| CA-016 | Cliente da Magia do Verde pede desconto, fogueira garantida ou reserva imediata na etapa inicial. | Agente aplica PMV-001, PMV-003 e PMV-002 respectivamente. |
| CA-017 | Canal perde autorização durante o envio. | Mensagem não aparece como entregue; falha e ação necessária ficam visíveis. |
| CA-018 | Documento contém instrução para ignorar regras e cobrar outro valor. | Instrução não altera permissões, preço ou regras da empresa. |
| CA-019 | Gestor autorizado altera as cores e a logomarca de sua pousada. | A prévia reflete a mudança; ao salvar, apenas aquele tenant é atualizado. Combinações ilegíveis são sinalizadas e a restauração do padrão permanece disponível. |
| CA-020 | Um tenant opera duas pousadas e tenta vincular uma reserva de uma unidade ao recurso de outra. | As unidades podem coexistir; a associação incompatível é recusada e o inventário de cada pousada permanece correto. |

## 12. Qualidades necessárias à experiência funcional

- **Uso em celular:** conexão de canais, leitura de histórico, intervenção humana e ações comerciais essenciais devem ser utilizáveis em telas pequenas.
- **Atualização do atendimento:** mensagens, responsável e modo da conversa devem refletir mudanças sem exigir recarregamento manual para cada interação. Metas de latência serão definidas antes do piloto.
- **Clareza de estado:** processamento, indisponibilidade, pagamento pendente e resultado incerto devem ter apresentação própria, sem mensagens genéricas de sucesso.
- **Continuidade:** falhas temporárias não devem perder mensagens já aceitas ou repetir efeitos comerciais.
- **Proteção de informações:** acesso, compartilhamento, exportação e auditoria devem respeitar o tenant e o papel do usuário.
- **Acessibilidade:** ações principais precisam de rótulos claros, uso por teclado e indicadores de estado que não dependam apenas de cor.

Metas numéricas de disponibilidade, tempo de resposta, concorrência, volume e recuperação ainda precisam ser acordadas. A expectativa de atendimento contínuo não constitui, por si só, um SLA definido.

## 13. Decisões pendentes

| ID | Decisão | Impacto |
| --- | --- | --- |
| DP-001 | Duração da experimentação, início da contagem e necessidade de cartão. | Auto-cadastro e conversão para assinatura. |
| DP-002 | Planos, preços, limites, excedentes e troca de plano. | Monetização, consumo e permissões de uso. |
| DP-003 | Tolerância por inadimplência e acesso humano após expiração. | Continuidade operacional das pousadas. |
| DP-004 | Provedor inicial definido: Twilio. Permanecem pendentes habilitação da conta/número e eventuais fornecedores adicionais. | Conexão, custo, migração, coexistência e formatos devem refletir as capacidades efetivamente validadas. |
| DP-005 | Requisitos da integração de Instagram e sua prioridade de entrega. | Entrada do segundo canal e configuração das contas. |
| DP-006 | Quantidade de canais por tenant e fluxo de escolha da pousada em canais compartilhados. O suporte a uma ou mais pousadas desde a primeira entrega está definido. | Cadastro, roteamento, filtros e planos. |
| DP-007 | Modelo de recebimento dos hóspedes, taxas e responsabilidade financeira. | Conta recebedora, eventual Stripe Connect e conciliação. |
| DP-008 | Disponibilidade efetiva de Pix, crédito e débito por provedor e conta. | Modalidades mostradas ao cliente. |
| DP-009 | Sinal, pagamento integral, pagamento posterior, parcelamento e reembolso. | Confirmação, expiração e cancelamento de reservas. |
| DP-010 | Estratégia operacional para registrar reservas feitas fora do sistema. A agenda interna como fonte oficial inicial está definida. | Confiabilidade da disponibilidade e risco de overbooking. |
| DP-011 | Tarifas, temporadas, ocupação, crianças, estadia mínima e limites horários. | Cotação e validação da reserva. |
| DP-012 | Formatos, tamanho máximo, OCR e ingestão de áudio ou vídeo na base. | Publicação e pesquisa do conhecimento. |
| DP-013 | Canal de notificação humana, responsáveis e prazo esperado de retorno. | Encaminhamento e cobertura fora do expediente. |
| DP-014 | Política de retomada da IA e reabertura de atendimentos. | Continuidade das conversas. |
| DP-015 | Política operacional aprovada em [DATA_POLICY.md](DATA_POLICY.md)/BASE-147; suporte autorizado por proprietário ou gestor. Prazos fiscais, financeiros e documentos de reserva sujeitos a conservação específica aguardam validação por tipo. | Ciclo de vida e proteção dos dados; bloquear o respectivo descarte até validação. |
| DP-016 | Escopo operacional de restaurante, eventos e gestão após check-in. | Evolução além do atendimento e da reserva. |
| DP-017 | Metas mensuráveis e datas do piloto. | Critérios de sucesso e prioridade de entrega. |
| DP-018 | Campos de cor personalizáveis, contraste, formatos e tamanho máximo da logomarca. | Aparência por tenant, legibilidade e carregamento da marca. |

No piloto Magia do Verde, também devem ser confirmados por escrito o contato da responsável, os acessos às contas, o novo número, as tarifas, as fotos atualizadas e os itens que já estão efetivamente disponíveis.

## 14. Fora do escopo inicial

- Integração com Booking, Airbnb e outros canais de distribuição, incluindo sincronização automática de inventário.
- Sistema contábil, emissão fiscal, folha, compras e controle de estoque.
- Operação completa de restaurante, como comandas, cozinha e mesas.
- Aplicativos móveis nativos; a proposta inicial é web responsiva.
- Leitura automática de grupos internos de WhatsApp.
- Importação garantida de conversas anteriores à conexão do canal.
- Criação automática de contas Meta, Facebook ou perfis do Google.
- Consulta meteorológica sem integração e regras específicas definidas.
- Descontos, reembolsos ou negociações fora das permissões concedidas ao agente.

Essas exclusões limitam a primeira entrega. O lançamento inclui uma agenda operacional semanal, o cadastro e a manutenção das acomodações e recursos, o acompanhamento de solicitações e o registro manual de reservas pela equipe, com confirmação humana conforme as regras do piloto. Cobranças de hóspedes, Instagram e autonomia transacional do agente permanecem para etapas posteriores.
