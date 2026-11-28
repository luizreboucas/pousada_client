# Feature Specification: Solicitações e reservas manuais — IMP-014

**Feature Branch**: `main` (contexto `014-manual-reservations`)

**Created**: 2026-11-14

**Status**: Concluída e convergida; evidências em verification.md.

**Input**: Avançar para o módulo 14 após o fechamento de IMP-013. Especificar o pacote
IMP-014 da Entrega 1, com IMP-010 e IMP-013 integrados, usando um único agente e etapas
sequenciais. Fontes: RF-044–048/058, FL-004, RN-001/005/006/010, CA-001/009/010/020.
Esta etapa define o comportamento; não constitui implementação de reservas.

## User Scenarios & Testing

### User Story 1 — Registrar e acompanhar uma solicitação (Priority: P1)

Como integrante autorizado da equipe, preciso registrar o interesse do cliente, os dados
já coletados e o que falta verificar, para organizar o atendimento sem prometer uma vaga
nem transformar uma cotação em contratação.

**Why this priority**: a análise humana depende de uma intenção rastreável, distinguível
de uma reserva confirmada e da ocupação real da agenda.

**Independent Test**: registrar uma solicitação incompleta a partir de uma conversa,
complementá-la, atribuir seu acompanhamento e consultar as pendências; a disponibilidade
continua igual e nenhuma confirmação comercial é comunicada.

**Acceptance Scenarios**:

1. **Given** conversa e contato autorizados, **When** a equipe registra o interesse,
   **Then** a solicitação conserva o vínculo, a pousada escolhida, os dados coletados e as
   pendências, sem bloquear inventário ou criar cobrança.
2. **Given** datas, participantes ou condições ainda incompletos, **When** a equipe salva
   e depois complementa a solicitação, **Then** os dados e pendências ficam visíveis para
   análise, com autoria e histórico, sem apresentar a disponibilidade como garantida.
3. **Given** solicitação pendente, **When** é atribuída a um responsável ou encerrada sem
   contratação, **Then** responsável e resultado ficam visíveis: a atribuição notifica
   o responsável ou a equipe e o encerramento resolve as pendências de análise, sem
   ocupar recurso.
4. **Given** solicitação já registrada e repetição da mesma operação, **When** há uma nova
   tentativa após resposta perdida, **Then** o resultado original é recuperável sem criar
   outra solicitação para aquela operação.
5. **Given** contato, conversa, responsável ou oferta de outro escopo, **When** alguém tenta
   vinculá-los à solicitação, **Then** a associação é recusada sem revelar dados alheios.

### User Story 2 — Criar e confirmar uma reserva manual (Priority: P1)

Como usuário autorizado a contratar em nome da pousada, preciso registrar os itens e
condições aceitos pelo cliente e confirmar a reserva depois das verificações aplicáveis,
para comprometer apenas a capacidade que a empresa pode entregar.

**Why this priority**: materializa o fluxo comercial do piloto, com confirmação humana e
uma agenda única para reservas, manutenção e uso interno.

**Independent Test**: converter uma solicitação completa em reserva pendente e confirmá-la
com recurso, participantes, preço e condições válidos; conferir referência, ocupação e
condições registradas, inclusive em uma disputa da última vaga.

**Acceptance Scenarios**:

1. **Given** uma solicitação válida e intenção explícita de contratar, **When** o humano
   autorizado cria a reserva, **Then** ela recebe referência e situação consultáveis,
   preserva a origem e não duplica a reserva de uma solicitação já convertida.
2. **Given** contato válido sem conversa de origem, **When** a equipe registra uma reserva
   manual autorizada, **Then** a origem manual fica explícita, sem inventar mensagem de
   aceite ou unificar identidades de clientes por semelhança.
3. **Given** reserva com todos os requisitos aplicáveis satisfeitos, **When** o humano
   confirma, **Then** oferta vigente, capacidade, disponibilidade, preço e condições são
   revalidados e a confirmação ocupa a agenda com os itens correspondentes.
4. **Given** preço alterado desde a análise, orçamento ainda não aprovado, dados
   incompletos ou condição de confirmação não verificável, **When** se tenta confirmar,
   **Then** a operação é recusada ou permanece pendente com motivo visível; nenhum valor,
   aceite ou cumprimento de pagamento é presumido.
5. **Given** dois clientes disputando a última unidade, **When** duas confirmações humanas
   são processadas, **Then** no máximo uma é aceita, sem reserva ou ocupação parcial.
6. **Given** reserva com acomodação e serviços, **When** é confirmada, **Then** cada item
   mantém seu alvo e condições; serviço com vagas disputa seu inventário compartilhado e
   serviço sem inventário não consome a capacidade de uma acomodação.

### User Story 3 — Alterar e cancelar sem perder histórico (Priority: P1)

Como usuário autorizado, preciso corrigir datas, recursos, participantes ou itens e cancelar
uma reserva quando necessário, preservando o combinado e a agenda anterior se houver falha.

**Why this priority**: a operação diária exige corrigir compromissos com a mesma proteção
contra excesso de capacidade usada na confirmação.

**Independent Test**: alterar uma reserva confirmada, provocar uma alteração incompatível
e cancelá-la; conferir referência preservada, histórico, capacidade liberada e ausência de
reembolso automático.

**Acceptance Scenarios**:

1. **Given** reserva confirmada, **When** uma alteração válida é aceita, **Then** a mesma
   referência passa a refletir os novos itens e condições, a ocupação anterior é substituída
   sem contagem duplicada e o histórico do acordo anterior continua consultável.
2. **Given** novo período ou recurso sem capacidade, preço sem validação ou falha antes da
   conclusão, **When** se tenta alterar, **Then** a reserva e a ocupação anteriores permanecem
   íntegra e integralmente válidas, sem liberação antecipada de vagas.
3. **Given** duas edições da mesma versão, **When** uma conclui antes da outra, **Then** a
   edição obsoleta é recusada e não sobrescreve silenciosamente a decisão já aceita.
4. **Given** reserva pendente ou confirmada cancelável, **When** o humano cancela com motivo,
   **Then** o estado e histórico são preservados e somente as suas ocupações são liberadas;
   nenhuma cobrança é reembolsada automaticamente.
5. **Given** cancelamento já concluído, **When** a mesma operação é repetida, **Then** o
   resultado permanece o mesmo, sem nova liberação, auditoria ou comunicação lógica.
6. **Given** reserva cancelada, **When** alguém tenta confirmá-la ou editá-la como ativa,
   **Then** a reativação implícita é recusada; uma nova contratação exige operação explícita.

### User Story 4 — Comunicar o resultado e recuperar operações (Priority: P1)

Como responsável pelo atendimento, preciso saber se a reserva foi concluída e se o cliente
recebeu a comunicação, para corrigir falhas sem duplicar a contratação nem anunciar sucesso
antes da hora.

**Why this priority**: confirmação comercial e entrega de mensagem são resultados distintos;
perder uma resposta de rede não autoriza repetir uma reserva ou um envio incerto.

**Independent Test**: confirmar uma reserva, provocar falha na comunicação e repetir a
operação de confirmação; a reserva permanece única e confirmada, com entrega pendente ou
incerta visível e histórico consultável.

**Acceptance Scenarios**:

1. **Given** solicitação sem confirmação, **When** seu andamento é comunicado ao cliente,
   **Then** a mensagem informa que a equipe verificará disponibilidade e condições, sem
   representar a solicitação como uma reserva garantida.
2. **Given** confirmação concluída, **When** o resultado é disponibilizado para envio,
   **Then** existe uma intenção de comunicação recuperável com a referência e condições
   efetivamente confirmadas; falha antes da conclusão não comunica sucesso comercial.
3. **Given** reserva já confirmada e falha de canal ou ausência de conversa utilizável,
   **When** o envio não pode ser concluído, **Then** a reserva continua confirmada e a
   equipe vê uma pendência de comunicação, sem confirmação fictícia de entrega.
4. **Given** resposta perdida ou resultado externo incerto, **When** a equipe consulta ou
   tenta recuperar a operação, **Then** encontra o resultado persistido ou a necessidade
   de conciliação; não é criada outra reserva nem executado envio cego.
5. **Given** alteração ou cancelamento concluído, **When** o cliente é informado,
   **Then** a comunicação corresponde à mudança aceita, permanece rastreável e respeita
   as regras de acesso e do canal no momento do envio.

### Edge Cases

- Cotação sem aceite não se torna reserva; uma solicitação encerrada sem contratação
  não libera nem ocupa capacidade que nunca lhe pertenceu.
- Acomodação exclusiva com inventário 1 e limite de quatro hóspedes continua consumindo
  uma unidade; participantes e vagas de inventário são validados separadamente.
- Itens de pousadas diferentes não podem compor uma mesma reserva, ainda que pertençam
  à mesma empresa. Contato ou conversa de outra empresa não pode ser reutilizado.
- Períodos contíguos são válidos; datas locais e horários com offset seguem o fuso da
  pousada. Horário inexistente, ambíguo sem desambiguação ou fora dos limites aceitos é recusado.
- Vencimento de bloqueio durante espera não cria direito de confirmação; a vaga é
  disputada novamente. Bloqueio operacional não é convertido silenciosamente em reserva.
- Alteração com vários recursos é aceita por inteiro ou preserva todos os itens anteriores;
  o próprio inventário da reserva não é contado duas vezes na revalidação.
- Oferta futura, indisponível ou arquivada e pousada inativa impedem novo compromisso;
  consulta histórica e cancelamento autorizado continuam possíveis com contexto vigente.
- Mudança de tarifa ou política depois de uma confirmação não reescreve o acordo antigo;
  uma alteração contratual aceita registra sua nova versão e as condições anteriores.
- Serviço sem inventário não ocupa vaga fictícia; serviço com inventário usa o recurso
  vinculado e as dimensões válidas da própria pousada.
- Mesma operação repetida com conteúdo incompatível é recusada. Operação de outro
  escopo não é recuperável por quem apenas conheça sua referência.
- Falha na comunicação não desfaz a reserva; entrega incerta não é tratada como falha
  conclusiva que autorize repetição automática do envio.
- Condição de pagamento desconhecida não é interpretada como dispensa de pagamento.
  Cancelar não afirma que houve reembolso nem encerra uma obrigação financeira.

## Requirements

### Functional Requirements

- **FR-001**: Validar empresa, vínculo, identidade, pousada e permissão em toda consulta,
  mutação e comunicação adiada. Impedir associações entre empresas e entre pousadas
  incompatíveis, inclusive por referência direta e em novas tentativas.
- **FR-002**: Registrar solicitação com contato, pousada, origem, dados coletados,
  preferências, participantes quando conhecidos, ofertas pretendidas, responsável quando
  atribuído e pendências; preservar o vínculo com a conversa quando essa for a origem.
- **FR-003**: Permitir consultar, complementar, atribuir e encerrar solicitações com
  situação e histórico visíveis. Solicitação e mera cotação não ocupam inventário,
  não criam cobrança nem demonstram aceite da contratação.
- **FR-004**: Permitir ao humano autorizado criar reserva manual pendente, por solicitação
  ou diretamente para contato válido, com referência única no escopo, pousada e origem
  explícitas; uma solicitação pode originar no máximo uma reserva neste recorte.
- **FR-005**: Exigir intenção explícita de contratar, itens completos e condições
  verificáveis antes de confirmar; registrar o aceite por evidência disponível e sua
  origem, sem fabricar mensagem ou tomar uma pergunta de preço como contratação.
- **FR-006**: Vincular cada item a uma acomodação/recurso ou serviço da própria pousada,
  com descrição, quantidade, participantes pertinentes, período aplicável, preço, moeda
  e condições registradas. Atribuir a unidade física antes de ocupar uma acomodação.
- **FR-007**: Revalidar oferta vigente, participantes, capacidade, disponibilidade, preço
  e políticas ao confirmar ou alterar compromisso. Usar os dados operacionais vigentes
  ou orçamento humano explicitamente aprovado, sem inferência a partir de documentos
  descritivos e sem selecionar preço ambíguo ou indisponível como se fosse válido.
- **FR-008**: Preservar condições e preços aceitos em cada versão do compromisso, incluindo
  origem e aprovação quando humana; total e moeda devem ser consistentes com todos os
  itens e ajustes explicitamente registrados. Alteração posterior do catálogo não muda
  retroativamente uma reserva confirmada.
- **FR-009**: Aplicar as condições explícitas de confirmação, com aprovação humana no
  piloto. Se houver exigência de pagamento ou outra condição sem verificação autorizada
  disponível, manter pendência e recusar confirmação; não inventar prazo, tarifa,
  política de dispensa, prova de pagamento ou condição comercial ausente.
- **FR-010**: Ao confirmar, registrar reserva, itens, ocupações, condições e auditoria como
  um único resultado: sem sucesso parcial. Manter uma agenda comum com manutenção e uso
  interno; o vínculo entre ocupação comercial e seu item é obrigatório e consistente.
- **FR-011**: Impedir excesso de capacidade sob disputa entre confirmações, alterações,
  bloqueios, vencimentos, cancelamentos e ajuste de capacidade. Recursos exclusivos
  consomem uma unidade por alocação; compartilhados respeitam o pico de cada segmento.
- **FR-012**: Aplicar períodos com início incluído e fim excluído, datas de estadia locais
  e horários interpretados no fuso da pousada; recusar períodos incompatíveis. Tratar
  bloqueios vencidos antes de disputar vagas, sem ressuscitar ocupações expiradas.
- **FR-013**: Alterar datas, recursos, serviços, participantes e demais condições editáveis
  com proteção contra edição obsoleta, nova validação e histórico. Falha mantém íntegros
  os itens, valores e ocupações anteriores; sucesso preserva a referência da reserva.
- **FR-014**: Cancelar reserva pendente ou confirmada conforme condições aplicáveis,
  registrando autor, motivo e momento e liberando apenas suas ocupações no mesmo resultado.
  Cancelamento repetido não gera efeitos adicionais; cancelada não é reativada implicitamente.
- **FR-015**: Manter independência entre reserva, ocupação, solicitação, pagamento e entrega
  da comunicação. Cancelar não reembolsa, confirmar não declara pagamento e reservar
  serviço sem inventário não cria ocupação artificial.
- **FR-016**: Tornar repetíveis com segurança as operações de registro, criação,
  confirmação, alteração e cancelamento: a mesma operação identificável devolve resultado
  consistente sem duplicar efeito lógico. Conteúdo incompatível não reutiliza a operação
  anterior; timeout exige consulta/conciliação antes de executar novamente.
- **FR-017**: Registrar de forma recuperável a intenção de comunicação do resultado na
  mesma conclusão da operação correspondente. Confirmar ao cliente somente depois dos
  requisitos satisfeitos; reenvio ou repetição não duplica a confirmação lógica.
- **FR-018**: Mostrar situação de entrega pendente, falha ou incerta separadamente da
  situação comercial. Falha de canal, destinatário indisponível ou ausência de conversa
  utilizável mantém a reserva e produz pendência tratável pela equipe.
- **FR-019**: Disponibilizar consultas e histórico autorizados de solicitações, reservas,
  itens, versões, condições, autoria, operações e comunicação, preservando referência
  estável e dados de outros escopos. Não registrar dados de hóspedes ou segredos
  desnecessários em logs operacionais.
- **FR-020**: Reutilizar o catálogo, contatos/conversas, agenda e comunicação já integrados,
  preservando os bloqueios operacionais e seus históricos. Este pacote não habilita
  confirmação autônoma do agente, cobrança/reembolso, check-in/check-out ou no-show.

- **FR-021**: Registrar pendência/notificação recuperável à equipe ou ao responsável
  autorizado ao receber ou atribuir uma solicitação, preservando o contexto e evitando
  duplicação em novas tentativas. O andamento comunicado ao cliente deve indicar que
  ainda haverá verificação humana, sem prometer confirmação.

### Key Entities

- **Solicitação de reserva**: intenção em análise, vinculada ao cliente, pousada e origem,
  com dados coletados, responsável e pendências; não é uma garantia de vaga.
- **Reserva**: compromisso identificado por referência, com contratante, pousada,
  situação, itens, condições aceitas, autoria e histórico de confirmação/cancelamento.
- **Item da reserva**: recurso ou serviço contratado, quantidade e participantes, período
  quando aplicável e condições de preço/descrição conservadas por versão.
- **Ocupação comercial**: consumo da agenda comum, vinculado ao item correspondente;
  distinta de solicitação, de pagamento e de bloqueio operacional.
- **Condições e aceite**: evidências das condições de contratação e de sua aprovação,
  com preço/moeda e origem verificáveis, sem presunção de pagamento.
- **Operação e comunicação**: resultado recuperável de uma ação e estado de sua entrega,
  que permitem distinguir sucesso comercial, pendência e resultado incerto.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Nos cenários de solicitação e cotação sem contratação, 100% mantêm a
  disponibilidade anterior, têm pendência/notificação recuperável para análise e geram
  zero reservas confirmadas ou cobranças.
- **SC-002**: Em cada disputa da última vaga, no máximo uma confirmação é aceita; nos
  cenários compartilhados e com vários itens, nenhuma operação excede a capacidade
  de qualquer recurso ou conclui parcialmente.
- **SC-003**: Toda reserva confirmada testada possui referência, origem, intenção de
  contratar, itens e condições verificáveis; preços ambíguos ou requisitos sem prova
  impedem confirmação em 100% dos respectivos cenários.
- **SC-004**: Em todas as alterações rejeitadas e falhas antes da conclusão, os itens,
  valores e ocupações anteriores permanecem válidos; toda alteração aceita conserva
  referência e histórico e recusa edição obsoleta.
- **SC-005**: Todo cancelamento válido libera exatamente a ocupação daquela reserva,
  conserva histórico e gera zero reembolsos automáticos; repetições não liberam vagas
  nem comunicam cancelamento outra vez como nova operação.
- **SC-006**: Em todos os cenários de resposta perdida ou repetição, existe no máximo uma
  reserva por operação e por solicitação convertida; a equipe recupera o resultado ou
  uma pendência explícita sem repetir cegamente o efeito.
- **SC-007**: Em 100% das falhas ou incertezas de comunicação testadas, a situação da
  reserva permanece consistente e a equipe identifica a pendência; nenhuma mensagem
  de sucesso comercial resulta de operação que não foi concluída.
- **SC-008**: Nos cenários com duas empresas e duas pousadas, todas as associações
  incompatíveis são recusadas e os inventários permanecem independentes; contiguidade,
  participantes versus vagas e períodos no fuso da pousada mantêm o resultado esperado.

## Assumptions

### Fontes e dependências

- [Roadmap IMP-014](../../../docs/roadmap.md#imp-014--solicitações-e-reservas-manuais-completas)
  define o recorte e depende de IMP-010 e IMP-013, integrados na main. IMP-013 foi fechado
  com 1.257 testes e convergência limpa em `80d3f64`; essa evidência pertence ao módulo 13.
- [REQUIREMENTS §5.7](../../../docs/REQUIREMENTS.md#57-catálogo-agenda-e-reservas), RF-058,
  FL-004 e CA-009/010/020 são as fontes de comportamento. A arquitetura e o armazenamento
  serão planejados conforme [DESIGN §9](../../../docs/DESIGN.md#9-agenda-e-reservas) e
  [schemas §10](../../../docs/schemas.md#10-catálogo-agenda-e-reservas).
- A implementação pertence à raiz do repositório, pai de SDD/. A experiência visual
  pertence ao outro repositório; esta feature prepara o backend do fluxo manual.

### Recorte e escolhas explícitas

- Solicitação vinda de atendimento conserva a conversa e o contato. Reserva direta
  admite origem manual e contato válido sem conversa, como previsto no modelo oficial;
  isso não define importação, sincronização ou processo de conciliação de canais externos.
- Reservas deste recorte têm situação pendente, confirmada ou cancelada, com referência
  e histórico preservados. Solicitação e bloqueio são situações distintas. A confirmação
  exige ação humana explícita; não cria bloqueio comercial implicitamente nem converte
  manutenção ou uso interno em contratação. Habilitar ferramentas transacionais pertence
  a IMP-023.
- Cotação e confirmação podem exigir revisão do humano. Preço fixo só é aceito quando
  válido para os dados da contratação; oferta de orçamento usa valor explicitamente
  aprovado com origem rastreável. Nenhuma tarifa, desconto, regra de crianças/estadia
  mínima ou fórmula comercial nova é estabelecida por esta spec.
- Condições necessárias devem estar explícitas e verificáveis. DP-009 (pagamento e
  reembolso), DP-010 (procedimento para reservas externas) e DP-011 (tarifas e demais
  regras comerciais) permanecem abertos nas fontes. Falta de decisão não vira política
  padrão nem autorização para ignorar requisito; os dados operacionais e o plano devem
  manter pendências e impedir confirmação incompatível.
- A definição das permissões específicas será registrada no plano a partir dos papéis
  existentes e do acesso mínimo necessário; ler agenda não concede automaticamente o
  direito de confirmar, alterar ou cancelar uma contratação.
- A confirmação produz comunicação durável para origem utilizável e pendência explícita
  quando ela faltar. Restrições de acesso/canal e resultado incerto seguem o envio seguro
  existente, sem prometer entrega ou criar um provedor de comunicação alternativo.
- Estados avançados de uso de serviços/hospedagem, check-in, check-out e no-show ficam em
  IMP-025; pagamentos em IMP-022; autonomia transacional em IMP-023; atendimento automático
  integrado em IMP-016. Não fechar esses pacotes nem CA-010 além do recorte manual.
- Planejamento, implementação, revisão e verificações serão sequenciais por um único
  agente, com commit/push normal em main a cada marco verificado. Esta spec/checklist
  são preparação; nenhum teste de reserva ou implementação de IMP-014 é reivindicado aqui.
