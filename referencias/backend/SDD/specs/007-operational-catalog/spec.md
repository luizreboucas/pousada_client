# Feature Specification: Catálogo operacional — IMP-007

**Feature Branch**: work (contexto007-operational-catalog)
**Created**: 2026-10-28
**Status**: Ready for planning
**Input**: roadmap IMP-007; RF-006/026/041/042, RN-001/006, CA-001/020; IMP-006 publicado. Configuração comercial real continua DP-009/011.

## User Scenarios & Testing

### User Story 1 — Perfil e ofertas por pousada (Priority: P1)

Como gestor, preciso apresentar os dados da pousada e suas categorias/recursos, diferenciando o que existe do que é futuro ou indisponível.

**Why this priority**: dados operacionais sustentam atendimento e agenda.
**Independent Test**: editar perfil de pousada já provisionada e cadastrar categoria/recurso em uma unidade; outra empresa/unidade não pode ser associada indevidamente.

**Acceptance Scenarios**:
1. **Given** gestor verificado, **When** salva perfil comercial da pousada, **Then** nome/fuso/descrição/endereço/localização/contatos/horários/itens disponíveis ou não ficam vinculados à unidade e auditados.
2. **Given** categoria/recurso disponível, futuro ou indisponível, **When** consulta, **Then** estado é explícito e não promete oferta inexistente.
3. **Given** recurso ou categoria de outra empresa/unidade, **When** tenta associar/alterar, **Then** falha sem modificar dados alheios.
4. **Given** duas edições da mesma versão, **When** salvas concorrentemente, **Then** uma vence sem perda silenciosa da outra edição.

### User Story 2 — Inventário e contratação claros (Priority: P1)

Como gestor, preciso distinguir unidade individual, estoque agregado e limite de hóspedes para preparar a agenda sem confundir suas capacidades.

**Why this priority**: capacidade incorreta compromete futuras reservas.
**Independent Test**: cadastrar um chalé exclusivo com inventário1 e hóspedes4 e um conjunto equivalente com estoque5; consultar os valores separados e recusar associação de outra pousada.

**Acceptance Scenarios**:
1. **Given** unidade exclusiva, **When** cadastrada, **Then** capacidade de inventário é1, independentemente dos hóspedes permitidos.
2. **Given** estoque agregado, **When** cadastrado, **Then** quantidade simultânea e hóspedes por unidade são campos separados.
3. **Given** serviço com vagas limitadas, **When** vinculado, **Then** seu recurso compartilhado pertence à mesma pousada; serviço sem inventário não vira acomodação.
4. **Given** operação autorizada da agenda futura, **When** obtém recurso pelo contrato de bloqueio, **Then** mantém exclusão transacional com outras escritas naquele recurso.

### User Story 3 — Serviços, preço e políticas vigentes (Priority: P1)

Como gestor, preciso configurar como cada serviço é contratado, com preço explícito ou orçamento humano e condições vigentes.

**Why this priority**: o atendimento não deve inventar preço ou fechar serviço que exige humano.
**Independent Test**: cadastrar serviço de orçamento, outro de preço fixo e suas políticas; consultar em data determinada sem selecionar arbitrariamente preços conflitantes.

**Acceptance Scenarios**:
1. **Given** serviço configurado, **When** consultado, **Then** informa agendamento, exigência humana para contratar, cobrança antecipada e uso de inventário, sem efetuar reserva ou cobrança.
2. **Given** preço fixo vigente, **When** consulta data/unidade/moeda explícitas, **Then** retorna valor em unidades mínimas e sua origem.
3. **Given** orçamento, ausência ou ambiguidade de preço, **When** consulta, **Then** apresenta estado correspondente sem preço inventado.
4. **Given** regras de preço/política em períodos contíguos ou conflitantes, **When** publicadas/consultadas, **Then** respeita vigência e recusa conflito sem precedência autorizada.

### User Story 4 — Publicar e acessar materiais autorizados (Priority: P2)

Como gestor, preciso associar fotos/materiais a uma pousada e seus itens, revisar e publicar com legenda, validade e aviso ilustrativo.

**Why this priority**: compartilhar material errado ou não publicado prejudica o atendimento.
**Independent Test**: associar arquivo comercial pronto, publicar e ler como atendente; negar rascunho/vencido/arquivo alheio ou de outra finalidade.

**Acceptance Scenarios**:
1. **Given** arquivo comercial pronto do tenant, **When** associado, **Then** aponta à pousada e no máximo uma categoria/recurso/serviço compatível, sem duplicar bytes.
2. **Given** material publicado e vigente, **When** atendente autorizado consulta/baixa, **Then** recebe bytes originais e indicação ilustrativa, sem caminho público.
3. **Given** material rascunho/vencido/arquivado ou arquivo indisponível/alheio, **When** solicitado para compartilhamento, **Then** não fica disponível ao atendente/agente.
4. **Given** exclusão de item/material, **When** concluída, **Then** arquiva sem apagar referências/histórico ou bytes usados por outros alvos.

### Edge Cases

- Duas pousadas do mesmo tenant; preço não é capacidade; hóspedes não são unidades de estoque.
- Categorias arquivadas, recursos sem categoria, moeda/unidade incompatíveis, preço gratuito explícito, vigência sem limites e intervalos contíguos.
- Modificação de dimensões de inventário antes da agenda; consumidor futuro deve ter contrato claro de lock e atualização controlada.
- Upload comercial sem associação não é órfão; mesmo arquivo pode ter várias associações; estado e checksum são revalidados no acesso.
- Pousada/tenant/vínculo inativos e mudanças concorrentes não autorizam leitura/escrita alheias.

## Requirements

### Functional Requirements

- **FR-001**: Gerir perfil comercial das pousadas já provisionadas, preservando sua identidade/empresa e distinguindo itens disponíveis/futuros/não oferecidos.
- **FR-002**: Gerir categorias, recursos e serviços por pousada com nomes/descrições/comodidades e estados disponível/futuro/indisponível/arquivado.
- **FR-003**: Autorizar gestão por owner/manager e leitura por membros ativos verificados, sem cruzar tenant/pousada; auditar mudanças.
- **FR-004**: Separar inventário de hóspedes: unidade exclusiva tem inventário1; estoque compartilhado tem quantidade positiva e limite de hóspedes por unidade distinto.
- **FR-005**: Distinguir ocupação por diária ou horário e publicar leitura/bloqueio transacional do recurso para a agenda, sem criar reservas/alocações agora.
- **FR-006**: Serviço registra agendamento, inventário opcional da própria pousada, orçamento/preço fixo, exigência humana para contratar e cobrança antecipada informativa.
- **FR-007**: Preço tem alvo explícito, unidade, moeda, valor inteiro em unidades mínimas e vigência; recursos usam preço da categoria ou orçamento se não classificados.
- **FR-008**: Consulta de preço distingue fixo/orçamento/ausente/ambíguo/indisponível, sem escolher primeira regra conflitante nem calcular condição comercial não aprovada.
- **FR-009**: Impedir regras de preço/política publicadas incompatíveis no mesmo alvo/chave/unidade/moeda/vigência, inclusive sob escrita concorrente.
- **FR-010**: Armazenar políticas textuais com escopo e validade explícitos; textos não autorizam desconto, cobrança ou reserva autônoma.
- **FR-011**: Proteger edições com versão esperada e conclusão atômica de dados/auditoria; exclusão arquiva e preserva histórico.
- **FR-012**: Associar arquivo comercial pronto do próprio tenant a uma pousada e no máximo um item compatível, com legenda/validade/indicação ilustrativa.
- **FR-013**: Compartilhamento só libera material publicado/vigente com arquivo pronto e alvo disponível; gestor pode revisar rascunho no seu contexto.
- **FR-014**: Acesso a bytes reutiliza armazenamento privado, revalida escopo/estado/checksum e não expõe chave/caminho público; arquivar associação não apaga bytes.
- **FR-015**: Todas as listagens têm limite/paginação e ordenação estável; erros são seguros e usam correlação existente.

### Key Entities

- **Perfil de pousada**: dados comerciais/endereço/localização/contatos/horários e fatos de comodidades, associados à unidade provisionada.
- **Categoria e recurso**: oferta comercial e inventário individual/agregado com capacidades e forma de ocupação.
- **Serviço**: contratação informativa, preço/orçamento, exigências e inventário opcional.
- **Regra de preço**: alvo, unidade/moeda/valor e vigência; fonte do preço consultado.
- **Política comercial**: texto com chave/escopo/estado e validade, sem execução implícita.
- **Material comercial**: associação privada de arquivo publicado a um escopo, com legenda/aviso ilustrativo.

## Success Criteria

- **SC-001**: Zero leitura/escrita/vínculo entre empresas ou pousadas incompatíveis nos cenários verificados.
- **SC-002**: Inventário1/hóspedes4 e estoque5/hóspedes4 permanecem distintos nos dados e contrato público.
- **SC-003**: Consulta de preço retorna a única regra aplicável ou estado explícito sem valor inventado; fronteiras de vigência são reproduzíveis.
- **SC-004**: Escritas concorrentes da mesma versão ou regras conflitantes têm uma vencedora e erro seguro na outra.
- **SC-005**: Material publicado retorna bytes/checksum originais; zero compartilhamento de material inelegível nos cenários verificados.
- **SC-006**: CRUD não cria reserva/cobrança/alocação e arquivamento preserva referências/bytes históricos.

## Assumptions and scope

- Valores reais, temporadas, crianças, cancelamentos e pagamentos continuam configuração do responsável em DP-009/011; não criar tarifas/taxas/defaults comerciais ou inferi-las de documentos.
- Preço simples por categoria ou serviço, sem condições/prioridade/combinação sazonal. Recurso sem categoria só pode exigir orçamento; pode ser classificado para ter preço fixo. Intervalos usam início incluído/fim excluído.
- Dimensões de inventário (modo/base/capacidade) ficam imutáveis depois da criação neste incremento; IMP-013 introduz alteração controlada com alocações. Nome/estado/limite de hóspedes continuam editáveis com versão. Isso evita uma guarda fictícia para reservas ainda inexistentes.
- Políticas são dados textuais publicados e vigentes, não motor de penalidades/descontos. Casos de piloto como eventos/day use exigindo humano são configuráveis por tenant, sem hardcode da Magia do Verde para todos.
- Perfil comercial fica em tenancy; regras/ofertas/materiais em catalog. Não incluir cadastro público de tenant/unidade, cobrança, agenda, ETL ou IA neste pacote.
- Testes de domínio/casos e PostgreSQL real obrigatórios para escopo, FKs, versão, concorrência/locks, regras vigentes e atomicidade; filesystem real temporário para bytes privados. Sem serviço externo.
