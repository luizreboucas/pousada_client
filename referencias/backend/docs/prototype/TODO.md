# Revisão funcional do protótipo — 14/10/2026

> Material histórico do protótipo. O escopo atual está em [REQUIREMENTS.md](../REQUIREMENTS.md) e a arquitetura em [DESIGN.md](../DESIGN.md). Este arquivo registra o contexto da demonstração, sem substituir as fontes oficiais.

Referências: [REQUIREMENTS.md](../REQUIREMENTS.md), [PROTOTYPE_BRIEF.md](PROTOTYPE_BRIEF.md) e [recepcao.html](../recepcao.html). Esta revisão avalia o **boneco HTML local**, não a implementação do SaaS. Dados, mensagens, processamento, agenda e integrações são simulados no navegador. O recorte aprovado começa com uma conta já criada e concentra a demonstração em Conversas, Agenda, Documentos, Assistente e aparência da pousada.

## Resultado da revisão

O boneco **não cobre todas as regras de negócio**. Ele mostra o caminho principal de atendimento humano e alguns estados da agenda, mas vários requisitos estão apenas representados visualmente ou foram adiados de propósito. Há ainda uma falha no estado local que afeta o próprio recorte atual: ao recarregar, o código reaplica filtros e valores de exemplo, podendo perder recursos, reservas, documentos e personalizações criados durante a demonstração.

| Requisitos | Situação no boneco | Próximo passo |
| --- | --- | --- |
| RF-001–006 — conta, tenant, equipe e empresa | **Parcial.** Há dados de empresas e perfis simulados no código e configuração básica da empresa. O fluxo inicial de cadastro, convites e troca de empresa não integra a navegação atual. Isolamento real exige backend. | Reservar para a trilha SaaS; manter dados locais separados ao simular mais de um tenant. |
| RF-007–012 — trial e assinatura | **Parcial.** A aba Assinatura mostra plano e dias de teste; checkout e eventos Stripe são fictícios. Histórico, limites e inadimplência não estão expostos por completo. | Demonstrar em etapa própria; implementar Stripe e eventos verificáveis no produto real. |
| RF-013–019 — WhatsApp, Instagram e contatos | **Parcial.** A caixa mostra WhatsApp e a configuração mostra uma conexão de exemplo. Não há autorização real, escolha de provedor, migração nem Instagram na primeira entrega. | Provedor inicial Twilio definido; implementar a jornada de conexão real; Instagram fica na etapa posterior aprovada. |
| RF-020–026 — documentos e pesquisa | **Parcial.** Cadastro, estados, publicação e origem da resposta são simulados. TXT/Markdown podem ser lidos localmente; PDF/DOCX recebem texto demonstrativo para revisão. A busca usa palavras-chave, **não gera embeddings nem consulta ChromaDB/pgvector**. O formulário atual oferece apenas parte dos metadados; fotos comerciais não estão na navegação. | Completar a simulação dos metadados úteis e deixar claro o processamento; implementar ingestão, embeddings e pesquisa híbrida na aplicação real. |
| RF-027–033 — agente | **Parcial.** Nome, tom, orientações e ativação aparecem. As respostas de demonstração usam regras e documentos locais, mas não há agente real, execução contínua fora da página nem teste pré-ativação no painel atual. | Mostrar claramente resposta com fonte, dúvida sem fonte e encaminhamento; manter o teste pré-ativação para outra etapa. |
| RF-034–040 — conversas e intervenção humana | **Majoritariamente simulado.** Histórico, filas, assumir, devolver, transferir, responder, nota interna e estados de envio têm ações locais. O painel atual não expõe todos os filtros previstos; concorrência entre atendentes e envio por provedor não são reais. | Validar o roteiro completo no desktop e celular, incluindo falha de envio e retomada da IA. |
| RF-041–048 — recursos, agenda e reservas | **Parcial.** Agenda semanal, bloqueios, solicitações, reserva manual e CRUD básico de recurso estão presentes. O cadastro atual só mostra nome, tipo, capacidade, tarifa e ativo; não expõe descrição, comodidades, fotos, categorias ou unidades equivalentes. Disponibilidade é local, sem concorrência real. | Corrigir persistência, depois completar os detalhes operacionais essenciais do recurso e testar conflitos. |
| RF-049–058 — cobranças de hóspedes e ferramentas | **Fora da primeira entrega.** Há código de simulação herdado, mas Cobranças foi retirado da navegação e ferramentas transacionais do agente estão desabilitadas. | Reabrir somente ao entrar na etapa comercial; separar conta recebedora, cobrança, pagamento e reserva. |
| RF-059–064 — indicadores, administração, dados e pós-estadia | **Fora da primeira entrega.** Existem simulações herdadas sem jornada acessível no painel atual. | Planejar telas e regras em etapa posterior, começando pelos indicadores do piloto. |
| RF-065 — cores e logomarca | **Parcial.** A tela Marca oferece paletas, cores, prévia, logo e restauração. A inicialização atual volta à cor padrão após recarregar, contrariando o comportamento esperado. | Corrigir persistência por tenant e verificar contraste após cada escolha. |

As RN-001–012 aparecem apenas como **comportamento local ilustrativo** onde há fluxo correspondente. O boneco exemplifica separação de solicitação e reserva (RN-005), consulta de disponibilidade operacional (RN-006) e bloqueio da IA ao assumir (RN-004), mas não comprova segurança multi-tenant, deduplicação, concorrência ou confirmação de provedores. As regras específicas PMV-001–006 e PMV-008 têm exemplos de conteúdo e encaminhamento; PMV-007 e PMV-009–014 carecem de demonstração completa porque fotos, serviços, canais e relatórios foram retirados do recorte.

## TODO para a próxima sessão

### P0 — Concluir o recorte já prometido

- [ ] Corrigir a inicialização em `.impeccable/redesign-ui.js`: aplicar o enxugamento **somente na primeira criação dos dados de demonstração**. Não truncar `conversations`/`reservations`, filtrar `resources`/`docs`, adicionar novamente a nota da equipe ou sobrescrever `appearance` em cada carregamento. Preservar os dados criados e editados até a pessoa escolher restaurar a demonstração.
- [ ] Testar persistência após recarga: criar/editar/excluir recurso; registrar solicitação e reserva; publicar documento; alterar cor e logo; recarregar e confirmar que cada resultado permanece e pertence apenas à pousada ativa.
- [ ] Percorrer o roteiro principal: pergunta do hóspede → resposta com fonte ou encaminhamento → Manu assume → consulta agenda → confirma solicitação → reserva aparece na agenda e na conversa. Verificar que “solicitação”, “bloqueio” e “reserva confirmada” nunca usam o mesmo rótulo.
- [ ] Validar a agenda e o formulário por tipo de recurso: chalé por diária, Sala Jardim por horário e day use por vagas. Testar sobreposição, capacidade, bloqueio de manutenção, edição e cancelamento, inclusive no celular.

### P1 — Completar a demonstração funcional sem ampliar o escopo

- [ ] Expandir o cadastro de acomodações e recursos com descrição, comodidades, regras, fotos e categoria, mantendo o formulário inicial curto. Indicar quando uma foto é ilustrativa e a decoração varia (RF-041, PMV-007).
- [ ] Expor no documento os metadados necessários ao exemplo de busca — categoria, recurso ou serviço, validade e versão — e demonstrar que fonte vencida ou referente a outro recurso não orienta a resposta (RF-021–025). Identificar a busca como simulação, já que embeddings e banco vetorial ainda não existem.
- [ ] Tornar visível no atendimento a falha de envio, a pendência humana e a origem da resposta; validar notas internas, transferência e devolução para a IA sem repetir mensagem (RF-024, RF-034–040).
- [ ] Verificar a tela Marca em duas empresas fictícias: salvar uma paleta e logo em uma, recarregar e confirmar que a outra conserva a própria identidade (RF-065, CA-019).
- [ ] Revisar exemplos da Magia do Verde para desconto, fogueira, clima, itens indisponíveis, cafeteira, eventos e day use, sem fazer a IA prometer confirmação comercial (PMV-001–010).

### P2 — Próximas trilhas, fora do recorte atual

- [ ] Definir o fluxo SaaS de cadastro, trial, plano, Stripe, equipe e permissões (RF-001–012).
- [ ] Conectar/validar WhatsApp real pela Twilio; depois incluir Instagram Direct (RF-013–019).
- [ ] Implementar extração real, processamento imediato, embeddings e pesquisa semântica com filtros obrigatórios de tenant/publicação/validade; ChromaDB é a preferência documentada, pgvector é alternativa (RF-020–025).
- [ ] Projetar cobranças de hóspedes, conta recebedora, ferramentas aprovadas, eventos de pagamento, conciliação e proteção contra duplicações (RF-049–058).
- [ ] Planejar indicadores de conversão por serviço, custos, administração, exportação e pós-estadia (RF-059–064).

## Critério para encerrar a próxima sessão

Abrir `recepcao.html` com dados limpos, completar o roteiro principal no desktop e no celular, recarregar a página e reencontrar exatamente os recursos, reservas, documentos e aparência alterados. O que estiver apenas simulado deve continuar identificado como demonstração para não sugerir uma integração ativa.

**Fonte de edição (caminhos a partir da raiz do repositório):** `docs/recepcao.html` é gerado por `.impeccable/build-redesign.py` a partir de `first.html`, `.impeccable/first-source.js`, `.impeccable/redesign-ui.js` e `.impeccable/redesign.css`. Alterações funcionais duráveis devem ser feitas nessas fontes e depois regeneradas.
