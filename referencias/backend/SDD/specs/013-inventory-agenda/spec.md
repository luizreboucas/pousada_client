# Feature Specification: Agenda e proteção do inventário — IMP-013

**Feature Branch**: `main` (contexto `013-inventory-agenda`)

**Created**: 2026-11-13

**Status**: Ready for planning

**Input**: Iniciar a spec do módulo 13 conforme o roadmap, com um único agente e etapas
sequenciais. Pacote IMP-013, Entrega 1, dependente de IMP-007 já integrado. Fontes:
RF-043/046, RN-001/005/006/010, CA-001/009/020; DESIGN §9; schemas §§10/13.2;
BASE-056 e BASE-125. Esta etapa especifica o comportamento; não implementa a agenda.

## User Scenarios & Testing

### User Story 1 — Consultar a agenda oficial da pousada (Priority: P1)

Como integrante autorizado da equipe, preciso consultar uma semana ou período e saber
quais recursos estão ocupados, bloqueados ou disponíveis, para orientar o atendimento
sem prometer uma vaga com base em documentos ou numa consulta antiga.

**Why this priority**: a equipe precisa de uma fonte operacional única antes de contratar.

**Independent Test**: consultar uma pousada com um chalé exclusivo, um estoque compartilhado
e bloqueios operacionais; comparar os períodos e quantidades exibidos com a ocupação real.

**Acceptance Scenarios**:

1. **Given** uma pousada com recursos e ocupações, **When** a equipe consulta sete dias
   consecutivos ou outro período explícito, **Then** recebe os recursos, seus estados,
   ocupações sobrepostas e capacidade livre por segmento, inclusive os trechos sem ocupação.
2. **Given** um chalé com inventário 1 e limite de 4 hóspedes e um estoque de 5 unidades,
   **When** consulta disponibilidade, **Then** hóspedes não são contados como unidades de
   inventário e a quantidade pedida é comparada com a capacidade livre de todo o período.
3. **Given** estadias de 10 a 12 e de 12 a 14 do mesmo mês, **When** consulta a agenda,
   **Then** o dia de saída da primeira não conflita com o dia de entrada da segunda;
   a mesma regra vale para faixas horárias com término e início coincidentes.
4. **Given** um recurso futuro, indisponível ou arquivado, **When** consulta a agenda,
   **Then** seu estado não aparece como oferta disponível, mesmo sem ocupações.
5. **Given** recursos de outra empresa ou pousada, **When** tenta consultar ou associar
   esses identificadores, **Then** o acesso incompatível é recusado sem revelar dados alheios.

### User Story 2 — Bloquear e liberar recursos para a operação (Priority: P1)

Como gestor autorizado, preciso bloquear recursos para manutenção ou uso interno e
corrigir ou liberar esses períodos mantendo o histórico, para que a equipe não venda
capacidade que a pousada não pode oferecer.

**Why this priority**: bloqueios operacionais já fazem parte do piloto e disputam as
mesmas vagas que as futuras reservas.

**Independent Test**: criar um bloqueio, consultar seu efeito, alterar período/quantidade
e liberá-lo; verificar conflitos, autorização e conservação do histórico.

**Acceptance Scenarios**:

1. **Given** um recurso disponível da pousada, **When** um gestor cria bloqueio de
   manutenção ou uso interno com período, quantidade e motivo, **Then** a ocupação fica
   visível na mesma agenda e reduz a capacidade sem criar uma reserva ou cobrança.
2. **Given** um recurso exclusivo já ocupado, **When** outro bloqueio sobrepõe o período,
   **Then** a operação é recusada por conflito, sem modificar a ocupação anterior.
3. **Given** um estoque compartilhado com capacidade 5, **When** bloqueios usam 3 e 2 vagas
   no mesmo trecho, **Then** ambos são aceitos e uma vaga adicional é recusada.
4. **Given** um bloqueio existente, **When** sua alteração disputada ou nova faixa não
   puder ser aceita, **Then** a alteração falha por inteiro e a ocupação original permanece.
5. **Given** um bloqueio ativo, **When** o gestor o libera, **Then** sua quantidade deixa
   de consumir capacidade, com autor, motivo e histórico preservados; repetir a liberação
   não libera vagas de outra ocupação nem gera uma segunda transição.
6. **Given** um integrante sem permissão de gestão ou com acesso revogado, **When** tenta
   criar, alterar ou liberar um bloqueio, **Then** nenhuma mudança é efetivada.

### User Story 3 — Disputar capacidade e tratar vencimentos (Priority: P1)

Como responsável pela operação, preciso que duas ações simultâneas nunca consumam a mesma
última vaga e que bloqueios temporários vencidos deixem de impedir novas ocupações.

**Why this priority**: disponibilidade consultada não garante capacidade no momento da escrita.

**Independent Test**: disputar a última vaga com duas operações independentes, em recursos
exclusivos e compartilhados, e repetir com um bloqueio temporário no instante de vencimento.
A disputa entre operações da aplicação é um cenário de teste, não paralelização do desenvolvimento.

**Acceptance Scenarios**:

1. **Given** a última vaga de um recurso, **When** duas operações de ocupação simultâneas
   pedem essa vaga, **Then** no máximo uma conclui; a outra recebe conflito tratável e
   nenhuma gravação parcial permanece.
2. **Given** capacidade 5, ocupação de 3 vagas das 10h às 11h e de 3 das 11h às 12h,
   **When** um bloqueio de 2 vagas é solicitado das 10h às 12h, **Then** é aceito;
   um bloqueio de 3 é recusado, pois o limite é avaliado em cada trecho sobreposto.
3. **Given** um bloqueio temporário operacional com vencimento explícito, **When** chega
   o vencimento, **Then** a consulta já não o conta como capacidade ocupada e uma nova
   ocupação pode usar suas vagas sem depender da execução prévia da rotina periódica.
4. **Given** uma rotina de expiração atrasada ou repetida, **When** o sistema retoma o
   tratamento de vencimentos, **Then** cada bloqueio vencido tem seu estado atualizado,
   sem reviver ocupações nem alterar bloqueios de outro escopo.
5. **Given** falha antes da conclusão de uma operação, **When** seu resultado é consultado,
   **Then** não existe ocupação aceita pela metade nem auditoria de sucesso sem alteração.

### User Story 4 — Ajustar inventário sem invalidar a agenda (Priority: P2)

Como gestor do catálogo, preciso ajustar a capacidade de um recurso com segurança,
para refletir a operação sem desfazer compromissos ou reinterpretar seu histórico.

**Why this priority**: o catálogo mantém essas dimensões imutáveis desde IMP-007 até a
existência da proteção comum de inventário prevista neste pacote.

**Independent Test**: aumentar e reduzir capacidade compartilhada enquanto existem
bloqueios; disputar uma redução com uma nova ocupação e conferir o resultado consolidado.

**Acceptance Scenarios**:

1. **Given** capacidade 5 e pico de 4 vagas ainda ocupadas, **When** o gestor reduz para 3,
   **Then** a mudança é recusada e as alocações existentes são preservadas.
2. **Given** o mesmo recurso, **When** a capacidade aumenta para 6 ou diminui para 4,
   **Then** a alteração válida aparece nas próximas consultas sem modificar o histórico.
3. **Given** uma redução de capacidade disputando com nova ocupação, **When** ambas são
   processadas, **Then** o resultado final respeita a capacidade aceita; uma operação
   incompatível falha sem desfazer a outra operação já concluída.
4. **Given** mudança de modo exclusivo/compartilhado ou de ocupação por datas/horários,
   **When** existem alocações históricas ou vínculos de serviço incompatíveis, **Then** a
   mudança é recusada, sem converter ou apagar esses registros; sem tais impedimentos,
   a alteração só é aceita se continuar atendendo às regras do catálogo.

### Edge Cases

- Período vazio, invertido, sem limite ou com tipo incompatível com o recurso; quantidade
  nula, negativa, fracionária ou maior que a capacidade. Nenhum deles cria ocupação.
- Estadia usa datas locais da pousada; faixa horária identifica instantes e é apresentada
  no fuso da pousada. Um horário local inexistente ou ambíguo sem desambiguação explícita
  é recusado, sem escolher silenciosamente um instante.
- Um bloqueio que começa antes da consulta e termina dentro dela, ou que cobre todo o
  período consultado, deve ser incluído. O fim de um período não ocupa seu limite final.
- Vencimento exatamente no instante avaliado já significa bloqueio vencido. Expiração
  não depende do fuso do computador ou de manter a tela aberta.
- Recurso arquivado ou indisponível depois de bloqueado conserva o histórico e permite
  liberação autorizada; não pode receber nova ocupação enquanto estiver inelegível.
- Dois gestores editam a mesma versão; uma edição obsoleta não sobrescreve a outra.
- Serviço sem inventário não gera ocupação fictícia. Serviço com vagas usa o recurso
  compartilhado da própria pousada; categoria não substitui um recurso concreto.
- Ocupações liberadas, expiradas ou concluídas são históricas e não consomem capacidade.
- Bloqueio definitivo de manutenção não expira automaticamente. Bloqueio temporário
  exige prazo informado; não há prazo comercial universal presumido.

## Requirements

### Functional Requirements

- **FR-001**: Autorizar cada leitura e escrita pelo contexto autenticado, vínculo ativo,
  tenant, pousada e permissão; recusar referências de escopo incompatível sem revelar
  dados de outras empresas ou unidades, inclusive quando os identificadores forem válidos.
- **FR-002**: Consultar a agenda de uma pousada por semana de sete dias ou período explícito,
  com filtro de recurso, ordenação estável e resultados limitados/paginados. Informar
  limites e continuação, sem omitir ocupações e apresentar falsamente um trecho como livre.
- **FR-003**: Apresentar, para cada recurso consultado, estado de oferta, forma de ocupação,
  capacidade total e livre por segmento, natureza/estado/período/quantidade das ocupações
  e prazo dos bloqueios temporários. Separar capacidade de inventário de limite de hóspedes.
- **FR-004**: Responder se uma quantidade positiva cabe em todo o período pedido, a partir
  do catálogo e da agenda operacional; não tratar documentos ou uma leitura anterior
  como garantia de disponibilidade nem criar ocupação por consultar.
- **FR-005**: Aplicar início incluído e fim excluído, aceitando períodos contíguos. Estadias
  são interpretadas como datas locais e faixas horárias como instantes no fuso da pousada;
  recusar períodos vazios, invertidos, ilimitados ou incompatíveis e horários indeterminados.
- **FR-006**: Permitir criação autorizada de bloqueios de manutenção e uso interno com
  recurso da própria pousada, motivo, quantidade inteira positiva e período válido;
  recurso exclusivo consome exatamente uma unidade, independentemente do limite de hóspedes.
- **FR-007**: Manter uma única contabilização de ocupação para bloqueios operacionais e
  alocações de reservas quando habilitadas; não admitir agendas independentes que possam
  vender a mesma capacidade. Natureza e estado da ocupação permanecem explícitos.
- **FR-008**: Na aceitação de toda escrita que afete disponibilidade, revalidar autorização,
  estado do recurso, ocupações vigentes e capacidade de cada segmento afetado. Nunca
  exceder capacidade sob disputa entre criação, alteração, liberação, expiração ou ajuste
  de inventário; retornar conflito de negócio tratável para a operação incompatível.
- **FR-009**: Alterar período/quantidade e liberar bloqueios com proteção contra edição
  obsoleta, preservando identidade e histórico. Falha de alteração conserva a ocupação
  anterior; liberação repetida não produz efeitos adicionais.
- **FR-010**: Concluir mudança de ocupação e sua auditoria como uma única operação;
  uma falha não deixa sucesso parcial. Registrar autor/contexto, ação, recurso, alterações,
  motivo e momento sem registrar conteúdo de hóspedes desnecessário.
- **FR-011**: Aceitar bloqueio temporário apenas no escopo operacional autorizado, com
  vencimento explícito, visível e posterior à criação. No instante do vencimento, parar
  de contabilizar sua
  ocupação; tratar o estado vencido antes de aceitar escrita disputando suas vagas.
- **FR-012**: Atualizar estados vencidos também por rotina recuperável e repetível, sem
  depender de navegador aberto; o atraso dessa rotina não impede consulta correta ou nova
  ocupação. Bloqueio não temporário permanece até liberação explícita.
- **FR-013**: Permitir alteração controlada de capacidade pelo gestor autorizado, usando a
  mesma proteção da agenda. Recusar valor não positivo, capacidade exclusiva diferente de
  1 e redução abaixo da ocupação ativa em qualquer segmento; preservar o valor anterior
  em falha. Alterar o catálogo não pode contornar essa validação.
- **FR-014**: Recusar mudança de modo ou base de ocupação quando houver alocações, inclusive
  históricas, ou vínculos incompatíveis. Sem esses impedimentos, aceitar apenas dimensões
  válidas conforme as regras do catálogo, preservando identidade e código do recurso.
- **FR-015**: Impedir nova ocupação de recurso futuro, indisponível, arquivado ou de pousada
  inativa, preservando a consulta histórica e a liberação autorizada. Serviço com vagas
  usa seu inventário compartilhado da própria pousada; serviço sem inventário não o consome.
- **FR-016**: Distinguir solicitação, bloqueio temporário, bloqueio operacional e reserva
  confirmada. Não criar solicitação, reserva, cobrança ou confirmação ao operar a agenda;
  alocação de natureza reserva exige item de reserva compatível quando esse fluxo existir.
- **FR-017**: Preservar o contrato de ocupação para IMP-014/023: toda futura reserva disputa
  a mesma capacidade e converter um bloqueio em ocupação confirmada não pode duplicar a
  ocupação nem ressuscitar bloqueio vencido. A conversão comercial não é habilitada aqui.

### Key Entities

- **Pousada**: unidade autorizada cuja identidade e fuso orientam recursos e períodos.
- **Recurso de inventário**: unidade exclusiva ou estoque compartilhado do catálogo, com
  capacidade, limite de hóspedes distinto, estado e ocupação por datas ou horários.
- **Alocação**: ocupação identificada de recurso, com natureza, estado, quantidade, período,
  motivo, contexto de autoria e vencimento quando temporária; conserva seu histórico.
- **Disponibilidade**: leitura da capacidade livre por segmento e da elegibilidade do
  recurso para a quantidade/período solicitados; não é promessa de reserva.
- **Registro de alteração**: evidência de quem mudou bloqueio ou inventário, quando e por
  qual motivo, vinculada ao resultado efetivamente concluído.

## Success Criteria

### Measurable Outcomes

- **SC-001**: A equipe consegue consultar uma semana e um período personalizado com 100%
  das ocupações sobrepostas dos cenários de aceite, incluindo trechos livres e recursos
  indisponíveis corretamente identificados, sem informações de outra empresa ou pousada.
- **SC-002**: Em disputas da última vaga entre duas operações independentes, no máximo uma
  conclui. Em recursos compartilhados, o pico ocupado nunca excede a capacidade aceita,
  inclusive em disputa com mudança de capacidade.
- **SC-003**: Nos casos de sobreposição parcial, total e períodos contíguos, a disponibilidade
  por segmento corresponde à ocupação esperada; inventário 1/hóspedes 4 continua inventário 1.
- **SC-004**: No vencimento de cada bloqueio temporário testado, suas vagas podem ser usadas
  pela próxima operação válida mesmo com a rotina periódica parada; consultas não mostram
  esse bloqueio como ocupação ativa e processamento repetido não altera o resultado.
- **SC-005**: Zero mudanças parciais nos cenários de falha; bloqueios rejeitados conservam
  a ocupação anterior e toda mudança aceita mantém autoria e histórico consultáveis.
- **SC-006**: Redução abaixo do pico ativo e edições obsoletas são recusadas em todos os
  cenários de aceite; aumento ou redução válida refletem-se na próxima consulta.
- **SC-007**: Datas de estadia e horários preservam o período no fuso da pousada, inclusive
  contiguidade e casos de horário ambíguo/inexistente, sem ajuste silencioso de datas.
- **SC-008**: Consultar e gerir bloqueios operacionais gera zero reservas, cobranças ou
  confirmações comerciais; a capacidade de uma pousada permanece independente das demais.

## Assumptions

### Fontes e dependências

- [Roadmap IMP-013](../../../docs/roadmap.md#imp-013--agenda-e-proteção-concorrente-do-inventário)
  delimita o pacote; [REQUIREMENTS §5.7](../../../docs/REQUIREMENTS.md#57-catálogo-agenda-e-reservas)
  define RF-043/046, RN-006/010 e CA-009/020. CA-009 é atendido aqui na proteção comum de
  capacidade; seu cenário comercial completo de confirmação depende de IMP-014.
- [DESIGN §9](../../../docs/DESIGN.md#9-agenda-e-reservas) e
  [schemas §§10/13.2](../../../docs/schemas.md#132-proteção-da-agenda) orientam o plano técnico.
  IMP-007 está integrado (`68ba66d`) e oferece o catálogo e acesso transacional ao recurso.
  Não criar catálogo ou armazenamento de arquivos alternativos.
- A raiz de implementação futura é a raiz do repositório, um nível acima de `SDD/`.
  Esta spec e seu checklist são documentos de preparação, não evidência de implementação.

### Recorte e escolhas explícitas

- O backend oferece os dados da agenda semanal; a interface visual pertence ao outro
  repositório. Sete dias consecutivos começam na data explicitamente solicitada, sem
  presumir domingo/segunda-feira como política da empresa.
- Reutilizar acesso autenticado e verificado e concessão vigente ao piloto. Como padrão
  inicial coerente com IMP-007, membros ativos autorizados consultam; proprietário/gestor
  gerem bloqueios e dimensões de inventário. Não ampliar silenciosamente permissões dos
  demais perfis; nomes de permissões e contratos serão definidos no plano.
- Bloqueio temporário neste recorte é operacional e explícito, sem cobrança ou contratação
  automática. Não impor prazo padrão de venda nem habilitar tools comerciais. Bloqueios
  de manutenção/uso interno não precisam fingir um item de reserva para existir.
- Dimensões de modo/base só mudam sem alocações existentes e sem incompatibilidade de
  catálogo; a capacidade pode mudar com alocações respeitando o pico ativo. Isso evita
  migração implícita de compromissos e histórico. A decisão é conservadora, não uma regra
  de conversão comercial aprovada.
- RF-044/045/047/048, clientes/conversas, itens, snapshots de preço, criação/alteração/
  cancelamento e confirmação de reservas pertencem a IMP-014. Não criar reservas mínimas
  fictícias para testar a agenda nem declarar o módulo 14 concluído.
- DP-009 (pagamento), DP-010 (procedimento para registrar reservas externas) e DP-011
  (tarifas/regras comerciais) permanecem pendentes em suas fontes. A agenda interna já
  é a fonte oficial; sincronização com canais externos não faz parte deste pacote.
- No planejamento, prever verificação de disputa e integridade no ambiente real exigido
  pela constitution. Desenvolver e executar os comandos em sequência, por um único agente,
  sem novos marcadores de paralelismo, com commit/push em main de cada etapa verificada.
