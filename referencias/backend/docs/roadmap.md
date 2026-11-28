# Roadmap de implementação

## 1. Objetivo e fontes

Transformar a especificação em **pacotes pequenos de implementação**, da fundação executável até as entregas funcionais completas. Cada pacote pode servir de entrada para uma feature no GitHub Spec Kit instalado pelo responsável.

Um pacote deste roadmap é uma entrega verificável e pode atravessar vários módulos da aplicação. Seus IDs `IMP-*` e `FE-*` identificam trabalho, não novos diretórios de domínio.

| Fonte | Uso neste roadmap |
| --- | --- |
| [REQUIREMENTS.md](REQUIREMENTS.md) | Comportamento, entregas, RF, RN, PMV, CA e decisões funcionais pendentes. |
| [DESIGN.md](DESIGN.md) | Arquitetura, stack, simplicidade, dependências e garantias técnicas. |
| [schemas.md](schemas.md) | Modelo lógico e integridade de dados; criar migrations por pacote. |
| [PRODUCT.md](PRODUCT.md) | Contexto da experiência e do piloto. |

O roadmap organiza a execução e não substitui essas fontes. O estado de cada pacote está na tabela; a documentação não comprova sua implementação. Atualizar os estados conforme a execução: `Planejado → Em andamento → Em revisão → Concluído`; usar `Bloqueado` com motivo e decisão necessária.

O código deve continuar o mais simples e minimalista possível, com tipos claros, dependências explícitas, ports no domínio, casos de uso em `application/use_cases/` e DTOs compartilhados conforme o DESIGN.md.

## 2. Como usar cada pacote com o Spec Kit

A base do Spec Kit está inicializada em `SDD/`, com integração Codex. As instruções de ambiente, constitution e uso estão em [SDD.md](SDD.md). Este roadmap fornece o recorte de trabalho; cada feature é especificada separadamente, a partir de um pacote autorizado e desbloqueado.

Para cada execução:

1. Escolher um ID cuja fase esteja liberada e cujas dependências estejam concluídas e integradas.
2. Ler sua ficha e os RF/CA citados nas fontes. Verificar o código existente antes de criar classes ou contratos.
3. Usar o objetivo, as entregas e o aceite como entrada da especificação da feature. Resolver as decisões pendentes que afetem o recorte.
4. Gerar plano e tarefas usando o fluxo da versão/integração do Spec Kit instalada. O plano técnico segue DESIGN.md; uma feature não redefine a arquitetura por conta própria.
5. Implementar, verificar e revisar o pacote. Registrar os resultados e as dependências que ficaram disponíveis para os próximos.
6. Integrar na principal e atualizar o status neste roadmap com o commit ou PR correspondente. Só então liberar consumidores que dependem do resultado integrado.

Exemplo de instrução reutilizável:

```text
Especifique somente o pacote <ID> de docs/roadmap.md.
Use o objetivo, o escopo, os critérios de aceite e as dependências desse pacote.
Confira os requisitos citados em docs/REQUIREMENTS.md e siga docs/DESIGN.md
e docs/schemas.md para o plano técnico.
Reaproveite o que já existir; preserve a simplicidade e os contratos aprovados.
Não antecipe os pacotes seguintes nem invente decisões funcionais pendentes.
Execute com um único agente, uma etapa por vez, sem delegação nem paralelismo.
Publique cada etapa verificada com commit e push em main.
Ao concluir, registre verificações, limitações e o commit/PR da entrega.
```

Se um pacote precisar ser menor, dividir em subfeatures identificadas, por exemplo `IMP-014-A` e `IMP-014-B`, mantendo o pacote pai aberto até seu aceite completo. Os IDs do roadmap não precisam coincidir com a numeração de diretórios ou features gerada pelo Spec Kit.

## 3. Gates das entregas

| Gate | Condição para liberar a etapa seguinte |
| --- | --- |
| G0 — Base integrada | IMP-001 a IMP-005 concluídos. Contratos fundamentais, transações, autorização e processamento durável disponíveis. |
| G1 — Piloto validado | IMP-018 concluído, frontend do piloto integrado e validação do fluxo real pelo cliente registrada e avaliada pelo responsável. A entrada comercial SaaS começa após essa avaliação. |
| G2 — Entrada comercial pronta | IMP-019, IMP-020 e FE-006 concluídos; cadastro, trial, assinatura e restrições de acesso funcionando com eventos verificáveis. |
| G3 — Escopo funcional consolidado | IMP-026 concluído, incluindo os pacotes comerciais, frontend correspondente e validação dos requisitos de suas entregas. |

Gates são marcos de verificação, não novas features. As dependências nas tabelas são técnicas; o gate da fase também deve estar satisfeito. Planejamento e esclarecimento de uma etapa futura podem ocorrer antes, sem antecipar sua liberação ou inventar políticas.

## 4. Pacotes do backend

As dependências listadas são diretas; suas dependências transitivas também se aplicam. A entrega 1 cobre o piloto, a entrega 2 cobre o SaaS comercial e a evolução corresponde às capacidades posteriores previstas nos requisitos.

| ID | Pacote de implementação | Fase | Dependências | Status |
| --- | --- | --- | --- | --- |
| IMP-001 | Fundação executável do backend | Base | — | Concluído |
| IMP-002 | Persistência transacional e composição | Base | IMP-001 | Concluído |
| IMP-003 | Empresas, pousadas e provisionamento do piloto | Base | IMP-002 | Concluído |
| IMP-004 | Acesso autenticado, equipe e autorização | Base | IMP-003 | Concluído |
| IMP-005 | Outbox, inbox, auditoria e worker | Base | IMP-003 | Concluído |
| IMP-006 | Arquivos privados e identidade visual do tenant | Entrega 1 | IMP-004, IMP-005 | Concluído |
| IMP-007 | Catálogo e regras comerciais operacionais | Entrega 1 | IMP-006 | Concluído |
| IMP-008 | Conexão WhatsApp e recepção durável | Entrega 1 | IMP-004, IMP-005 | Concluído |
| IMP-009 | Histórico de conversas e controle humano | Entrega 1 | IMP-008 | Concluído |
| IMP-010 | Envio de mensagens e despacho seguro | Entrega 1 | IMP-006, IMP-009 | Concluído |
| IMP-011 | Ingestão automática de documentos | Entrega 1 | IMP-006, IMP-007 | Concluído |
| IMP-012 | Publicação, recuperação e fontes do conhecimento | Entrega 1 | IMP-011 | Concluído (A e B implementados, validados e convergidos; 1.182 testes; main 8813967) |
| IMP-013 | Agenda e proteção concorrente do inventário | Entrega 1 | IMP-007 | Concluído (40 tarefas; 1.257 testes reais; convergido; código main 753ace3) |
| IMP-014 | Solicitações e reservas manuais completas | Entrega 1 | IMP-010, IMP-013 | Concluído (48 tarefas; 1.342 testes reais, zero skips; convergido) |
| IMP-015 | Agente configurável e simulação com fontes | Entrega 1 | IMP-010, IMP-012 | Concluído (31 tarefas;1.412 testes,zero skips;convergido) |
| IMP-016 | Atendimento automatizado integrado do piloto | Entrega 1 | IMP-014, IMP-015 | Concluído (41 tarefas;1.732 testes sem skips;convergência limpa;providers simulados) |
| IMP-017 | Suporte autorizado e ciclo de dados | Entrega 1 | IMP-006, IMP-011, IMP-014 | Aceite do roteiro local demonstrado no backend até a revisão 0080. Foram comprovados o descarte das cópias e dos telefones do roteiro e a preservação da reserva. Validação em operação pertence à IMP-018/G1. [Aceite e pendências](../SDD/specs/017-data-lifecycle/aceite-roadmap.md). |
| IMP-018 | Preparação operacional e validação do piloto | Entrega 1 | IMP-016, IMP-017, FE-002, FE-003, FE-004, FE-005 | Aguardando o frontend do piloto. Em 27/11/2026 o responsável confirmou que seu repositório ainda não existe. |
| IMP-019 | Cadastro público, onboarding e trial | Entrega 2, após G1 | IMP-018 | Planejado |
| IMP-020 | Stripe, planos, limites e direito de uso | Entrega 2, após G1 | IMP-019 | Planejado |
| IMP-021 | Segundo canal: Instagram Direct | Evolução, após G2 | IMP-018 | Planejado |
| IMP-022 | Cobranças e pagamentos manuais de hóspedes | Evolução, após G2 | IMP-018 | Planejado |
| IMP-023 | Ferramentas transacionais com aprovação | Evolução, após G2 | IMP-016, IMP-020, IMP-022 | Planejado |
| IMP-024 | Indicadores, consumo e administração operacional | Evolução, após G2 | IMP-020, IMP-022 | Planejado |
| IMP-025 | Conclusão de serviços e pós-estadia | Evolução, após G2 | IMP-018 | Planejado |
| IMP-026 | Validação integrada do escopo completo | Evolução, após G2 | IMP-021, IMP-023, IMP-024, IMP-025, FE-006, FE-007, FE-008 | Planejado |

IMP-001 a IMP-004 estão integrados. Evidências e decisões estão em [DECISIONS.md](DECISIONS.md) e nas verificações de cada feature em SDD/specs/. O estado atual usa composição explícita, transação por requisição e JWT Bearer, conforme BASE-029–036; a revisão integrada tem 80 testes passando em PostgreSQL real. Os commits e resultados anteriores permanecem como histórico nas verificações das features. IMP-005 também está concluído: outbox/inbox/usage, worker e email durável verificados com 115 testes; [evidências](../SDD/specs/005-durable-events/verification.md). G0 está liberado. IMP-006 concluiu arquivos/marca com178 testes; IMP-008 concluiu configuração/recepção durável Twilio com250 testes integrados. Ver evidências por feature; não há conexão externa validada. IMP-007 foi integrado e publicado em `68ba66d`, com 325 testes; [evidências](../SDD/specs/007-operational-catalog/verification.md). IMP-009 foi integrado e publicado em `ff09237`, com 388 testes; [evidências](../SDD/specs/009-conversation-control/verification.md). IMP-010-A concluiu texto/despacho/callbacks com461 testes reais; [evidências](../SDD/specs/010-safe-message-dispatch/verification.md). O IMP-010-B concluiu mídias privadas com590 testes, Ruff/formato/mypy e CLI reais; [evidências](../SDD/specs/010-message-media/verification.md). O pai IMP-010 está concluído. O ajuste create/reconstitute de BASE-076 foi aplicado com475 testes passando; [evidências](../SDD/specs/010-domain-lifecycle/verification.md). IMP-011 foi integrado e publicado em `3525021`, com739 testes sem skips; [evidências](../SDD/specs/011-document-ingestion/verification.md). IMP-012 está concluído e convergido com1.182 testes completos; [evidências B](../SDD/specs/012-knowledge-reindex/verification.md). IMP-013 tem [spec revisada](../SDD/specs/013-inventory-agenda/spec.md) e checklist 16/16, além do [plano técnico](../SDD/specs/013-inventory-agenda/plan.md); [tarefas sequenciais](../SDD/specs/013-inventory-agenda/tasks.md) geradas; US1–US4 concluídas, com1.257 testes reais e convergência limpa; [evidências](../SDD/specs/013-inventory-agenda/verification.md).

### IMP-001 — Fundação executável do backend

**Objetivo:** executar uma API mínima e verificar o projeto localmente desde o primeiro incremento.

**Entregar:** pyproject e lockfile, versão do Python, FastAPI com lifespan, settings validados, healthcheck, convenção de erros, estrutura inicial de testes e CI de lint/tipagem/testes. Documentar os comandos realmente disponíveis. Criar apenas os pacotes necessários ao incremento.

**Fronteira de alteração:** entrada da aplicação, tooling, configuração e CI. Este pacote define os comandos e versões comuns que as demais frentes reutilizarão.

**Aceite:** instalação reproduzível em ambiente limpo, API inicia e encerra corretamente, configuração inválida é identificada e CI executa os checks. Nenhuma credencial real versionada.

**Referências:** DESIGN §§1, 4–6, 13, 16–17. É infraestrutura habilitadora dos RF, sem declarar funcionalidade de negócio pronta.

### IMP-002 — Persistência transacional e composição

**Objetivo:** fornecer os recursos transacionais comuns sem esconder dependências.

**Entregar:** engine/factory de sessões por processo, Alembic e banco de teste, transação por operação com commit/rollback/encerramento em `get_session`, composição por fábricas/providers e `Depends` na borda HTTP. Casos de uso consomem ports; CLI/worker delimitam cada operação com `sessions.begin()`. Definir como os módulos registrarão seus models/migrations.

**Fronteira de alteração:** composition, infraestrutura de banco, ports comuns necessários e fixtures de integração. Ports específicos de negócio são criados por seus respectivos pacotes.

**Aceite:** testes em PostgreSQL demonstram commit, rollback e isolamento entre sessões; o domínio não importa ORM ou FastAPI. Casos de uso podem ser montados fora de uma Request.

**Referências:** DESIGN §§6 e 8; schemas §§2 e 13. Não criar repositório genérico ou todas as tabelas futuras.

### IMP-003 — Empresas, pousadas e provisionamento do piloto

**Objetivo:** provisionar uma empresa com uma ou mais pousadas e um proprietário inicial, sem assinatura fictícia.

**Entregar:** tenants, properties, identidade/vínculo mínimo do proprietário, seed administrativo idempotente, concessão protegida de acesso ao piloto, tipos de contexto e contratos públicos para identificar tenant/pousada. A ativação comercial fica fora deste incremento.

**Fronteira de alteração:** domínio/persistência de tenancy e a identidade mínima necessária ao provisionamento; registrar sua autoria para que IMP-004 evolua esses mesmos tipos.

**Aceite:** repetir o provisionamento não duplica dados; duas pousadas coexistem no mesmo tenant; associações entre tenants são recusadas; suspensão/encerramento prevalecem sobre acesso de piloto. O seed não inicia trial.

**Referências:** RF-003, RF-005–006; CA-001 e CA-020; DESIGN §§3, 7–8; schemas §4.

### IMP-004 — Acesso autenticado, equipe e autorização

**Objetivo:** operar o piloto com usuários autenticados e permissões verificadas pelo backend.

**Entregar:** solução de autenticação escolhida, login/logout/recuperação e confirmação de titularidade; convites, aceite, revogação, perfis, transferência de titularidade e seleção de contexto. Validar tenant, membership, pousada e ação no caso de uso, inclusive em links diretos e operações adiadas.

**Fronteira de alteração:** identity, vínculos/permissões de tenancy e providers de autenticação. Publicar o contrato de sessão/contexto para o frontend e demais pacotes.

**Aceite:** usuário sem vínculo não acessa dados; revogação produz efeito; a empresa preserva proprietário válido; domínio permanece independente do provedor de autenticação. Testar as proteções correspondentes ao mecanismo escolhido.

**Referências:** RF-002–006; CA-001; DESIGN §7. Fechar D-01 antes de implementar o mecanismo concreto.

### IMP-005 — Outbox, inbox, auditoria e worker

**Objetivo:** persistir trabalho e eventos relevantes sem depender da memória do processo HTTP.

**Entregar:** contratos comuns necessários, outbox/inbox e auditoria relacional, worker executável, reivindicação com lease/token, retentativas, falha visível e consumo idempotente. Configurar logs com correlação e tenant e a estrutura dos eventos de uso. Fakes devem permitir testar handlers sem provedores reais.

**Fronteira de alteração:** capacidades transversais em shared e composição do worker. Módulos futuros escrevem seus eventos pela mesma transação, usando esse contrato.

**Aceite:** queda após reivindicação permite recuperação; token antigo não conclui tentativa nova; efeito lógico e métricas não se duplicam em retentativa. Suspensão e contexto são revalidados onde aplicável; logs não expõem segredos.

**Referências:** RF-003, RF-058, RF-060–061; DESIGN §§14–15; schemas §12. Auditoria específica de uma operação é adicionada com a operação correspondente.

### IMP-006 — Arquivos privados e identidade visual do tenant

**Objetivo:** fornecer armazenamento autorizado para documentos, anexos e marca.

**Entregar:** FileStorage por Protocol, adapter local de desenvolvimento, metadados, upload/download autorizados, limites configurados, referências privadas e limpeza de órfãos. Criar endpoints de cores/logo, prévia, salvar e restaurar padrão com validação de legibilidade e versão por tenant.

**Fronteira de alteração:** capacidade pública de arquivos em knowledge e configuração de marca em tenancy. Compartilhar o port de armazenamento somente onde necessário; outras frentes não duplicam a infraestrutura.

**Aceite:** arquivos e configurações de A não podem ser acessados por B; upload inválido falha sem aparentar sucesso; alteração de marca é auditada e afeta somente o tenant correto.

**Referências:** RF-003, RF-020, RF-026, RF-065; CA-001 e CA-019; DESIGN §§11 e 15. Fechar os limites pertinentes em D-02/D-06.

### IMP-007 — Catálogo e regras comerciais operacionais

**Objetivo:** cadastrar o que a pousada oferece, com escopo e regras de contratação claros.

**Entregar:** CRUD de categorias, acomodações/recursos, serviços, descrições, comodidades, capacidades, preços e políticas vigentes. Associar mídias usando o contrato de arquivos já integrado em IMP-006. Publicar o contrato de leitura e bloqueio transacional necessário à agenda.

**Fronteira de alteração:** catalog. Preço, capacidade de hóspedes e capacidade de inventário são conceitos distintos. Manter regra de orçamento para serviços que exigem humano.

**Aceite:** recurso pertence a uma pousada válida; catálogo diferencia disponível/futuro/indisponível; moeda e unidades de preço são explícitas; preço e capacidade são consultáveis por contrato público; fotos são acessadas somente no escopo autorizado.

**Referências:** RF-006, RF-026, RF-041–042; CA-020; DESIGN §§5 e 9; schemas §10. D-05 define os parâmetros reais do piloto.

### IMP-008 — Conexão WhatsApp e recepção durável

**Objetivo:** conectar o WhatsApp pela Twilio e aceitar eventos autênticos sem perda ou duplicação.

**Entregar:** canais/conexões, credenciais protegidas por referência, verificação/configuração e estado da conexão, webhook autenticado, resolução do tenant e inbox durável. Normalizar eventos recebidos para um contrato público estável, consumido por IMP-009. Documentar limites de coexistência e histórico do provedor escolhido.

**Fronteira de alteração:** channels e seu adapter Twilio para WhatsApp; utilizar a inbox de IMP-005. Persistir o evento normalizado antes de acionar consumidores de atendimento. A escolha do fornecedor está definida; contas e credenciais reais continuam fora da implementação local.

**Aceite:** evento inválido é recusado; conexão resolve um único tenant; duplicata não gera novo trabalho lógico; recebimento só é reconhecido após persistência. Testes contratuais usam fakes; a validação externa com Twilio exige conta/número habilitados e credenciais configuradas, conforme D-03.

**Referências:** RF-013–018; CA-001 e CA-017; DESIGN §§7 e 14; schemas §6. Ainda não declarar atendimento completo sem IMP-009/IMP-010.

### IMP-009 — Histórico de conversas e controle humano

**Objetivo:** organizar contatos e mensagens e permitir assumir/devolver/transferir uma conversa.

**Entregar:** contatos e identidades verificadas, histórico paginado, notas internas, filtros e pendências, modo IA/aguardando humano/humano e situação aberta/encerrada. Consumir o evento normalizado de WhatsApp. Implementar control_version, concorrência entre atendentes e o port/mecanismo de exclusão que o dispatcher reutilizará.

**Fronteira de alteração:** conversations e sua integração de entrada. Publicar os contratos de controle/histórico e notificação usados pelo envio e pelo agente.

**Aceite:** mensagem repetida não duplica o histórico; notas internas não são elegíveis a envio externo; dois atendentes não assumem silenciosamente; devolução preserva contexto e auditoria. Identidades de canais distintos não são unificadas por semelhança de nome.

**Referências:** RF-019, RF-034–036, RF-038–040; CA-001, CA-007–008; DESIGN §10. Fechar a política de reabertura de D-03.

### IMP-010 — Envio de mensagens e despacho seguro

**Objetivo:** responder pela aplicação e despachar mensagens com controle confiável da conversa.

**Entregar:** envio humano, anexos e materiais permitidos, outbox de saída, estados e callbacks do provedor. Implementar dispatcher automático reutilizável, serializado com assumir/devolver e com revalidação de control_version e permissões. Tratar falha, timeout e resultado incerto sem reenviar cegamente.

**Fronteira de alteração:** aplicação de conversations, adapter de saída de channels e composição dos contratos já publicados. Evitar uma segunda implementação de controle concorrente.

**Aceite:** assumir impede novo despacho automático após sua confirmação; envio já iniciado permanece rastreável; falha não aparece como entregue; reconexão não repete mensagens já aceitas. Testar API e worker concorrentes.

**Referências:** RF-016–018, RF-035, RF-037–040, RF-058; CA-007–008 e CA-017; DESIGN §§10 e 14.

A execução de IMP-010 está dividida em dois incrementos verificáveis. IMP-010-A entrega texto humano, intenção automática interna, dispatcher e callbacks; IMP-010-B entrega anexos/materiais, publicação temporária privada para o provedor e acesso autorizado às mídias recebidas. O pacote pai só fica concluído após ambos; anexos não são retirados do aceite. Artefatos de A: `SDD/specs/010-safe-message-dispatch/`; B: `SDD/specs/010-message-media/`. Ambos foram integrados e revisados, com590 testes sem skips na regressão final de B. Conta/política reais seguem validação operacional de IMP-018.

### IMP-011 — Ingestão automática de documentos

**Objetivo:** transformar upload/texto em chunks e embeddings automaticamente, com estado verificável.

**Entregar:** documentos e versões, metadados de tenant/pousada/recurso/serviço, extração dos formatos aprovados, chunking, perfil de embedding, adapter vetorial e jobs idempotentes. Usar arquivos/outbox existentes. Criar índices e registrar sincronização sem publicar conteúdo parcialmente processado.

**Fronteira de alteração:** knowledge; revisitar somente a configuração necessária de worker/storage. Arquivos e catálogo são consumidos por contratos públicos.

**Aceite:** upload dispara ingestão sem outro clique; falha de extração/indexação é visível; reinício retoma IDs estáveis; somente indexação completa chega a pronto para revisão. Testar o backend vetorial escolhido com embeddings determinísticos de teste.

**Referências:** RF-020–023, RF-025; DESIGN §11; schemas §9. Decisões D-02 definem formatos, perfil e backend; as credenciais reais são necessárias para o smoke test operacional de IMP-018.

### IMP-012 — Publicação, recuperação e fontes do conhecimento

**Objetivo:** entregar ao agente somente conhecimento publicado, vigente e autorizado.

**Entregar:** revisão/publicação, substituição, arquivamento, retirada de uso e reindexação; busca semântica/metadados e eventual complemento lexical conforme a necessidade. Revalidar candidatos no relacional antes de devolver texto. Publicar o contrato de busca com tipos puros e fontes/versionamento.

**Fronteira de alteração:** knowledge. Deixar as regras de publicação no caso de uso e a implementação do banco vetorial no adapter.

**Aceite:** versão antiga ou de outro tenant/pousada não chega ao modelo; conteúdo geral e específico aplicável coexistem; retirada funciona mesmo com limpeza vetorial pendente; conflitos de fontes são apresentados ao chamador sem seleção arbitrária.

**Referências:** RF-021–026; CA-001, CA-005–006 e CA-018; DESIGN §11; schemas §§9.3–9.5.

### IMP-013 — Agenda e proteção concorrente do inventário

**Estado:** implementado e convergido, com [40 tarefas concluídas](../SDD/specs/013-inventory-agenda/tasks.md)
e 1.257 testes reais sem skips. Agenda, bloqueios, expiração e guarda de inventário
estão integrados; [evidências e fechamento](../SDD/specs/013-inventory-agenda/verification.md).

**Objetivo:** oferecer disponibilidade confiável para a equipe e os casos de uso de reserva.

**Entregar:** consulta semanal/por período, alocações, bloqueios de manutenção/uso interno e regras de ocupação exclusiva/compartilhada. Implementar locks, restrições de exclusão e limites de capacidade. Tratar bloqueios temporários no nível necessário às operações habilitadas, deixando o fluxo de contratação autônoma para IMP-023.

**Fronteira de alteração:** reservations; consumir o catálogo por contrato público e compartilhar a transação quando necessário. Alterações de capacidade também usam a disciplina comum de disputa do inventário.

**Aceite:** testes reais de concorrência impedem exceder capacidade; períodos contíguos são válidos; fusos e datas seguem a pousada; bloqueio vencido não mantém ocupação indefinidamente.

**Referências:** RF-043 e RF-046; CA-009 e CA-020; RN-006 e RN-010; DESIGN §9; schemas §§10 e 13.2.

### IMP-014 — Solicitações e reservas manuais completas

**Objetivo:** executar o fluxo comercial do piloto com confirmação humana.

**Entregar:** coletar/registrar solicitação e pendências, vincular contato/conversa, criar/confirmar/alterar/cancelar reserva, itens e snapshots de condições/preço. Atualizar alocações e auditoria atomicamente e enviar confirmação via outbox. Publicar a interface usada pelas tools futuras.

**Fronteira de alteração:** application/domain de reservations e adapters de integração necessários com catálogo e conversas. Na API, `get_session` controla commit/rollback; CLI e workers usam `sessions.begin()` por operação. Casos de uso não decidem o commit.

**Aceite:** solicitação não bloqueia inventário por si; confirmação revalida capacidade/preço; operações repetidas não duplicam reserva; cancelamento libera ocupação sem inventar reembolso. Falha de envio não desfaz uma reserva confirmada.

**Referências:** RF-044–048 e RF-058; FL-004; CA-009–010 e CA-020; DESIGN §9. Estados avançados de uso serão completados por IMP-025.

[IMP-014](../SDD/specs/014-manual-reservations/spec.md) concluído e convergido:21 requisitos,
22 cenários,48 tarefas (44 iniciais e quatro corretivas),1.342 testes completos com
PostgreSQL/Chroma reais, zero skips, Ruff/formato/mypy e Alembic aprovados. Evidências em
[verification.md](../SDD/specs/014-manual-reservations/verification.md). As quatro jornadas
incluem histórico de aceite scoped, isolamento em duas empresas/duas pousadas e rollback
multi-recurso. Gateway de mensagens fake; nenhum envio externo ou pagamento validado.

### IMP-015 — Agente configurável e simulação com fontes

**Objetivo:** configurar e testar o agente antes de deixá-lo responder ao público.

**Entregar:** configuração/versionamento, ativação/pausa explícitas, runtime via langchain_openai.ChatOpenAI, limites de execução e consulta às fontes por contrato público. Usar create_agent/LangGraph conforme necessário. Simulação retorna resposta, fontes, consumo e sugestão de encaminhamento, com adapters sem efeitos externos.

**Fronteira de alteração:** agents e composição do runtime. Prompts, SDKs e objetos de LangChain permanecem na infraestrutura; entrada/saída do port são tipos puros.

**Aceite:** regra de permissão vence instrução em documento/mensagem; faltam fontes ou há conflito → encaminhamento; simulação não envia WhatsApp, confirma reserva ou cobra. O modelo pode ser substituído por fake tipado nos testes.

**Referências:** RF-027–033, RF-056–058 e RF-060; CA-006, CA-016 e CA-018; DESIGN §12. Modelo/endpoint real permanece uma escolha em D-04.

### IMP-016 — Atendimento automatizado integrado do piloto

**Objetivo:** fechar o fluxo mensagem recebida → resposta fundamentada ou intervenção humana, independente do navegador.

**Entregar:** acionamento durável do agente por mensagem, composição de busca/agenda/solicitação, registro das fontes e envio pelo dispatcher. Registrar encaminhamento/notificação autorizados, acompanhar falha e respeitar retomada. Cadastrar as regras PMV como dados do tenant.

**Fronteira de alteração:** integração pública entre agents, conversations, knowledge, channels e reservations; concentrar composição em fábricas/providers. Cada módulo preserva a propriedade de seus dados.

**Aceite:** cenário completo de hóspede e Manu funciona; assumir invalida ações preparadas; devolver considera o histórico; agente coleta solicitação sem confirmar reserva; repetição de evento não repete resposta/solicitação. Testar as PMV aplicáveis, com todos os efeitos comerciais autônomos bloqueados.

**Referências:** RF-027–040, RF-044, RF-056–058; FL-002–004; CA-006–008, CA-015–018; PMV-001–014 conforme o serviço habilitado.

### IMP-017 — Suporte autorizado e ciclo de dados

Política operacional D06/DP015 aprovada em16/11/2026 ([DATA_POLICY.md](DATA_POLICY.md),BASE-147):
proprietário ou gestor autoriza suporte somente leitura até2h. Pedidos0026 e suporte0027
ao perfil comercial integrados; exportação privada0028 pelo proprietário reautenticado,
oito contribuições por contrato público, ZIP/manifesto/originais, downloadJWT auditado,
ticket24h/cópia7dias e limpeza recuperável somente da cópia. Suporte0029 lê um cadastro
de catálogo por categoria explícita/port próprio,sem lista/escrita/expansão de referências.
Suporte0030 lê solicitação/reserva individual por categoria própria,com itens/condições
atuais e sem fonte bruta dos termos ou expansão. Identidade atual após espera revalidada
também no perfil,com provasHTTPnas três categorias e novo login no mesmo grant válido.
Suporte0031 lê uma versão de documento com pousada explícita,texto manual e referências
sem expansão;globais/DELETED/campos internos/originais negados. Suporte0032 lê canal
com pousada explícita/última conexão do ambiente,sem dados privados antes da fronteira
ou consulta ao fornecedor. Suporte0033 lê conversa/mensagem conhecidas, com vínculo de
pousada comprovado por channels antes de texto e projeção sem referências privadas.
Sem expansão/download/history/intervenção/envio. Gate2309 sem skips com PostgreSQL/Chroma
reais;inclui falha real no COMMIT antes de ZIP e JSON de negócio. US1–9concluídas/convergidas;
US10concluída/convergida. US11implementada:relatórioowner com nove sinais de pendências
porcontratos de reservas/conversas/agents,sem efeito ou certificado de quitação. Gate2368sem
skips/head0033 preservado no fechamento US11. US12 implementa confirmação e desistência
com senha, recibo0034, carência30dias, barreira de retomada e exportação restrita;gate2534
sem skips/head0034/check aprovado;US12concluída/convergida. Demais leitores de suporte,
retenção e descarte de negócio ainda exigem Spec Kit e implementação.
US13 observa prazos de IA por seis indicadores sem conteúdo ou efeitos,com autoridade
atual antes/depois;gate2596 sem skips/head0034check;US13concluída/convergida. A consulta
não executa retenção ou certifica descarte. US14 implementa remoção operacional de
simulações terminais/holds/recuperação/antirreplay;gate2732 sem skips/head0035check,
convergência limpa. US15 implementa retenção de atendimentos terminais,provas por dono,
impedimentos/cessação de divulgação e antirreplay;gate2889 sem skips/head0036check.
US15 concluída/convergida. US16 consulta preparação de conhecimento retirado sem conteúdo.
US17 implementa retenção operacional de documentos inteiros manuais elegíveis, recibos,
proteções e antirrestauro em0037, com aceites integrados e convergência limpa. A prova
R62 admite manifesto SQL completo coberto pela limpeza atual; uploads, capturas/holds,
referências compartilhadas e incerteza bloqueiam. Arquivos físicos/ZIPs mantêm contratos.
US18 implementa a consulta owner de nove sinais sobre conversas/atividade/contexto de
reserva, sem conteúdo ou efeitos; US18 concluída/convergida, gate86 sem skips.
Idade observada não é autorização de descarte; cancelamento/checkout previsto não prova
conclusão de reserva. Os recortes não substituem validação de produção.
A US33 concluiu a retirada de anexos recebidos elegíveis e a limpeza recuperável dos
originais locais. As US1–35 estão concluídas e convergidas. A US34 implementa a retenção
dos três pares de auditoria administrativa de canais. O gate de 173 testes está aprovado
e a convergência da US34 foi concluída em `d00dbc1`. A US35 implementa a retirada de
textos humanos com entrega ou leitura comprovada. O gate de 195 testes passou e a
convergência da US35 foi concluída em `df4cbe2`. A US36 implementa a retirada local de
um contato com uma única identidade e uma única conversa fechada cujo conteúdo já foi
retirado. O gate de 293 testes passou e a convergência da US36 foi concluída em
`1940ce0`. A US37 amplia para 42 pares o executor de auditoria com nove ações
operacionais de conversas. O gate de 192 testes passou e a convergência da US37 foi
concluída em `4803095`. A US38 amplia a retirada cadastral a originais recebidos já
purgados com prova terminal. O gate de 165 testes passou e a convergência da US38 foi
concluída em `c335701`. A US39 inclui auditoria de purga comprovada de originais como
43º par do executor. O gate de 113 testes passou e a convergência da US39 foi concluída em
`0814b6b`. A US40 estende a retirada a documento de upload de conhecimento com uma única
versão v1 pronta e um original exclusivo. O gate de 222 testes passou e a
convergência da US40 foi concluída em `bba9c70`. A US41 acrescenta a retirada de
versões consecutivas de metadados do mesmo original exclusivo. O gate de 89 testes
passou e a convergência da US41 foi concluída em `e953e3e`. A US42 estende o retentor
a um documento com vários originais exclusivos. O gate de 110 testes passou e a
US42 convergiu em `c041a70` e está fechada. A US43 retira cópias de um encaminhamento
manual dirigido com notificação interna lida até o fechamento, nas duas sequências
comprovadas. O gate de 85 testes passou e a US43 convergiu em `1fba59a`, com fechamento
concluído. A US44 admite a retirada cadastral explícita após esses dois fluxos,
preservando as testemunhas técnicas. Seu gate aprovou 93 testes. A US44 convergiu em
`ef5899d` e está fechada. A US45 estende o executor à auditoria de encaminhamento
manual e às testemunhas opacas dos dois fluxos. Seu gateSQL aprovou71testes; a correçãoFR386 somou17, totalizando88distintos.
A US45 convergiu em `150b939` e está fechada. A US46 cobre leitura tardia da única
notificação dirigida nos mesmos dois fluxos. O gate aprovou 41 testes e a US46 foi
fechada. A US47 inclui a devolução à IA antes do fechamento e fechou com gate de 58
testes. A US48 amplia os fluxos de assunção a outro membro autorizado. O gate aprovou
43 testes e a US48 convergiu em `1720f9e` e está fechada. A US49 passa a cobrir
encaminhamento manual sem alvo definido com uma única notificação real. Seu gate de
58 testes foi aprovado e a US49 fechou em `8ac49de`. A US50 passa a admitir a única
notificação interna original ainda não lida nos fluxos terminais. O gate aprovou
62 testes; a convergência `29e0811` e o fechamento da US50 estão concluídos. A US51
estende a retirada a conjuntos comprovados de notificações originais. O gate aprovou
59 testes. A US51 convergiu em `d3a146d` e está fechada. A US52 inclui avisos tardios
com origem comprovada. O gate aprovou 42 testes e a US52 convergiu em `4347fb7`, com
fechamento concluído. A US53 implementa a CLI coordenada dos retentores existentes.
O gate aprovou 40 testes. A US53 convergiu em `f8c8322` e está fechada. A US54 inclui
históricos manuais completos no primeiro corte com encaminhamento. O gate aprovou
88 testes. A US54 convergiu em `2c015fa` e está fechada. A US55 coordena a retirada
lógica de conhecimento e a purga dos originais locais já autorizados. O gate aprovou
47 testes. A US55 convergiu em `23fd76b` e está fechada. A US56 compõe múltiplos
cortes manuais completos da mesma conversa. O gate executou e aprovou 39 testes.
A US56 convergiu em `b50150d` e está fechada. A US57 admite cortes posteriores sem
nova mensagem após um corte positivo comprovado. O gate aprovou 57 testes.
A US57 convergiu em `3329844` e está fechada. A US58 permite retirar conteúdo após
cancelamento comprovado de todos os turnos pertinentes, com minimização e ausência
de efeitos. O gate aprovou 43 testes. A US58 convergiu em `258d98f` e está fechada.
A US59 admite retirada cadastral após essa prova, com conteúdo já retirado e
escopo técnico dos turnos preservado. O gate aprovou 42 testes. A US59 convergiu em
`f62ebb2` e está fechada. A US60 admite retirar conteúdo de respostas automáticas com
entrega ou leitura comprovada. O gate aprovou 41 testes e a US60 convergiu em
`e935d46`, com fechamento concluído em `b96fb9f`. A US61 inclui cancelamento antes
do envio, rejeição definitiva e falha ou cancelamento por callback comprovados.
O gate aprovou 36 testes. A US61 convergiu em `6570248` e está fechada.
A US62 inclui três auditorias próprias de turnos opacos. O gate aprovou 18 testes
e a US62 fechou após a convergência `a23f38f`. A US63 admite retirada cadastral após
desfecho automático sem SID comprovado. O gate aprovou 50 testes e a US63
convergiu em `574c140` e está fechada.
Em 27/11/2026 a convergência do roteiro local reuniu as provas do backend por critério, inclusive a FAQ no ciclo automático e o telefone do encaminhamento resolvido. A validação operacional na VPS integra a IMP-018/G1. [Mapa de aceite](../SDD/specs/017-data-lifecycle/aceite-roadmap.md).
Para o piloto, preservar todos os registros e documentos fiscais, financeiros e de reservas. A política definitiva de conservação fica para decisão futura. O aceite da IMP-017 exige comprovar a preservação e o descarte das demais classes aplicáveis. [Decisões vigentes](DATA_POLICY.md#aplicação-ao-piloto).

**Objetivo:** permitir operação com dados reais mediante políticas explícitas de acesso e descarte.

**Entregar:** concessão temporária/auditada de suporte, pedidos de exportação/encerramento, retenção/anonimização/exclusão e tratamento de arquivos, mensagens, chunks, vetores e snapshots. Distinguir desativar acesso, encerrar conta e apagar dados. Cada módulo participa por contrato próprio.

**Fronteira de alteração:** tenancy e casos de uso de ciclo de dados dos módulos existentes, sem tornar administrador global um leitor irrestrito.

**Aceite:** somente responsável autorizado solicita/consulta exportação; suporte exige concessão válida; descarte deixa de fornecer conteúdo e cobre cópias relevantes; registros que devam ser retidos seguem a política documentada. Reservas não desaparecem por suspensão administrativa.

**Referências:** RF-003 e RF-061–063; CA-001; DESIGN §§7, 11 e 15; DP-015. D-06 deve estar resolvida antes da conclusão.

### IMP-018 — Preparação operacional e validação do piloto

**Objetivo:** colocar o piloto completo em condição verificável de operação na VPS, com o frontend do outro repositório.

**Entregar:** imagem/compose, configurações reais, HTTPS, rede privada, migrations e seed documentados, health/readiness, logs e métricas básicas, backup/restauração e runbook de falhas/reprocessamento. Validar contrato OpenAPI e navegação principal com FE-002–005. Fazer smoke tests controlados de canal, LLM, embeddings e notificações.

**Fronteira de alteração:** deploy, operação e integração. Corrigir falhas nos respectivos pacotes, sem criar um segundo backend específico para a demonstração.

**Aceite:** os critérios de piloto da seção 8 passam; restauração é exercitada; agente funciona com navegador fechado; teste com cliente é registrado e avaliado pelo responsável. A liberação de infraestrutura/contas e dados reais depende das escolhas de D-10.

**Referências:** RF do piloto, CA-001 e CA-005–020 aplicáveis; FL-001A; DESIGN §§16–17. Este pacote compõe G1, não introduz trial ou assinatura.

### IMP-019 — Cadastro público, onboarding e trial

**Objetivo:** permitir que uma empresa entre no SaaS sem provisionamento administrativo.

**Entregar:** cadastro idempotente, confirmação do contato, empresa/proprietário/pousadas, onboarding e trial com início/fim/política explícitos. Evoluir a avaliação de acesso existente e tratar migração do piloto sem fabricar histórico financeiro.

**Fronteira de alteração:** identity, tenancy e início de saas_billing conforme os contratos já existentes. O acesso do piloto continua funcionando de forma controlada durante a transição.

**Aceite:** repetir cadastro não duplica tenant/vínculo; reconectar canal não reinicia trial; usuário acompanha as pendências do onboarding; isolamento vale desde a primeira operação pública.

**Referências:** RF-001–007; CA-001–002 e CA-014; FL-001. Gate G1 e decisões comerciais D-07 são obrigatórios.

### IMP-020 — Stripe, planos, limites e direito de uso

**Objetivo:** cobrar a assinatura SaaS e aplicar sua política operacional sem confundir pagamentos de hóspedes.

**Entregar:** planos/preços imutáveis, checkout/portal conforme a solução escolhida, faturas, webhooks, cancelamento e transição de estados. Implementar limites/consumo, avisos, tolerância, expiração e controle central de direito de uso aplicado às entradas HTTP e aos jobs.

**Fronteira de alteração:** saas_billing e pontos de aplicação da política de acesso nos módulos existentes. Concluir mudanças em composition e guards antes de iniciar os trabalhos dependentes.

**Aceite:** retorno do checkout não ativa plano; duplicatas/eventos fora de ordem não ampliam acesso; assinatura não reinicia trial; suspensão não apaga dados ou cancela reservas; uso repetido não infla consumo.

**Referências:** RF-007–012, RF-049 e RF-060–062; CA-003–004 e CA-014; DESIGN §§3, 14–15. Definir D-07 antes dos fluxos financeiros reais.

### IMP-021 — Segundo canal: Instagram Direct

**Objetivo:** incluir Instagram mantendo os contratos comuns de atendimento.

**Entregar:** autorização de conta elegível, adapter de recepção/envio/estados e validação de permissões/restrições do canal. Preservar origem e vínculo confiável das identidades de contato, sem reconstruir a caixa de entrada.

**Fronteira de alteração:** adapter e configuração de Instagram em channels, mais a integração dos contratos existentes. Alterações nos contratos comuns são coordenadas e mantêm WhatsApp compatível.

**Aceite:** receber/responder pelo canal correto; revogação de autorização produz falha visível; contato não é mesclado por nome; contas inelegíveis têm tratamento claro. Comentários públicos e publicação de conteúdo ficam fora deste pacote.

**Referências:** RF-015–019; CA-001 e CA-017; DP-005. Fase liberada após G2.

### IMP-022 — Cobranças e pagamentos manuais de hóspedes

**Objetivo:** permitir cobrança pela equipe com recebimento e conciliação próprios da pousada.

**Entregar:** conta recebedora e habilitação, cobrança, tentativas, links/modalidades suportadas, webhooks verificáveis, resultado incerto, conciliação e reembolso com aprovação humana. Integrar prazos de cobrança/bloqueio, intenção do cliente e registro comercial sem confirmar reserva em conflito.

**Fronteira de alteração:** guest_payments e contratos de integração com reservas/canais. Não reutilizar a assinatura SaaS como cobrança do hóspede.

**Aceite:** comprovante/retorno visual não confirma pagamento; repetição não gera dívida duplicada; pagamento tardio abre pendência se perder capacidade; reembolso e cancelamento têm estados independentes.

**Referências:** RF-049–055 e RF-058; CA-004 e CA-010–013; schemas §11. Fechar D-08; fase liberada após G2.

### IMP-023 — Ferramentas transacionais com aprovação

**Objetivo:** habilitar autonomia comercial apenas depois de existir operação manual confiável.

**Entregar:** políticas por ferramenta, confirmação inequívoca da intenção, aprovação sobre parâmetros imutáveis, bloqueio temporário, confirmação de reserva/cobrança por tools e conciliação. Revalidar tenant, direito de uso, controle da conversa, capacidade e política no instante da execução.

**Fronteira de alteração:** agents e adapters para casos de uso públicos de reservations/guest_payments. Reaproveitar as operações manuais; uma tool não cria outro caminho de escrita.

**Aceite:** alteração de parâmetros invalida aprovação; pergunta de preço não efetiva contratação; ferramenta proibida não executa; timeout exige conciliar antes de repetir; o agente só comunica sucesso conclusivo.

**Referências:** RF-045–046 e RF-052–058; FL-005; CA-007 e CA-010–014; DESIGN §12. Habilitação por tenant e ferramenta é explícita; defaults do piloto permanecem humanos.

### IMP-024 — Indicadores, consumo e administração operacional

**Objetivo:** produzir indicadores a partir dos fatos já registrados nas operações.

**Entregar:** consultas por período/canal/serviço, conversas recebidas, tempo de primeira resposta, encaminhamentos, reservas, pagamentos e consumo conhecido. Incluir visão administrativa de conexões/processos/tenants com suspensão auditada e acesso de suporte conforme concessão.

**Fronteira de alteração:** casos de leitura dos módulos proprietários e agregação com contratos explícitos. Criar um novo módulo de relatórios só se as necessidades reais justificarem.

**Aceite:** tentativas repetidas não contam como novas conversões; inbound/outbound são distinguíveis; estimativa não parece custo faturado; filtros e exportações respeitam tenant/permissão. Hospedagem e demais serviços são distinguíveis.

**Referências:** RF-059–063; PMV-014; DESIGN §15; schemas §12. Métricas básicas de operação já devem existir no piloto, sem esperar por este pacote.

### IMP-025 — Conclusão de serviços e pós-estadia

**Objetivo:** registrar a conclusão do atendimento contratado e permitir pedido de avaliação autorizado.

**Entregar:** check-in/check-out/conclusão/não comparecimento conforme o serviço, configuração de pedido de avaliação, link/QR Code, agendamento durável e deduplicação por conclusão. Respeitar condições do canal e permitir desativação.

**Fronteira de alteração:** estados/casos de uso de reservations e envio programado pelos contratos existentes. Coordenar alterações de modelos e contratos com IMP-023 se houver sobreposição.

**Aceite:** conclusão gera no máximo o envio lógico previsto; cancelamento/desativação impede novo disparo elegível; estado financeiro continua separado; o sistema não cria ou recupera perfis Google/Facebook automaticamente.

**Referências:** RF-048 e RF-064; RN-005 e RN-011; DESIGN §§14–15. Fase liberada após G2.

### IMP-026 — Validação integrada do escopo completo

**Objetivo:** verificar o produto completo habilitado pelos requisitos e registrar sua condição operacional.

**Entregar:** regressão de todas as entregas, testes de recuperação/concorrência/isolamento, integração das interfaces FE-006–008, procedimentos de implantação e matriz RF/CA com evidências. Tratar lacunas nos pacotes proprietários e confirmar decisões/limites ainda pendentes.

**Fronteira de alteração:** integração e documentação operacional, com correções direcionadas aos módulos responsáveis.

**Aceite:** RF-001–065 têm evidência nas entregas correspondentes; CA-001–020 aplicáveis passam; pagamentos, assinaturas e reservas continuam independentes; restore/reprocessamento e contingência são exercitados. Exclusões de REQUIREMENTS.md continuam excluídas.

**Referências:** REQUIREMENTS integral; DESIGN §§17–19. Este pacote encerra G3 e não autoriza novas expansões funcionais.

## 5. Pacotes do frontend em outro repositório

Estes pacotes fazem parte da entrega do produto, mas **não geram código de frontend neste repositório**. Usar suas fichas no repositório próprio, respeitando OpenAPI e os contratos do backend. Em 28/11/2026 foram definidos React com Vite, TypeScript, TanStack Query e a separação API/pages/components com hook/UI por unidade. As convenções estão em `front-end-init/README.md`, na raiz do repositório de origem. Biblioteca visual, CSS e roteador continuam pendentes, conforme D-09.

| ID | Pacote de implementação | Fase | Dependências | Status |
| --- | --- | --- | --- | --- |
| FE-001 | Fundação web, sessão e contexto de empresa/pousada | Entrega 1 | IMP-004 | Planejado |
| FE-002 | Caixa de entrada e atendimento humano | Entrega 1 | FE-001, IMP-010 | Planejado |
| FE-003 | Documentos e configuração/teste do agente | Entrega 1 | FE-001, IMP-012, IMP-015 | Planejado |
| FE-004 | Catálogo, agenda e reservas manuais | Entrega 1 | FE-001, IMP-014 | Planejado |
| FE-005 | Equipe, marca, privacidade e suporte | Entrega 1 | FE-001, IMP-006, IMP-017 | Planejado |
| FE-006 | Cadastro público e assinatura SaaS | Entrega 2 | FE-001, IMP-020 | Planejado |
| FE-007 | Canais adicionais, pagamentos e autonomia | Evolução | FE-001, IMP-021, IMP-022, IMP-023 | Planejado |
| FE-008 | Indicadores, administração e pós-estadia | Evolução | FE-001, IMP-024, IMP-025 | Planejado |

### FE-001 — Fundação web, sessão e contexto de empresa/pousada

**Entregar:** projeto web separado com tooling escolhido, layout/navegação, cliente da API, sessão, seleção de tenant/pousada, tratamento seguro de erros e estados responsivos. Compartilhar os contratos OpenAPI; limpar o contexto ao trocar de empresa.

**Aceite:** usuário só visualiza o contexto autorizado; expiração/revogação da sessão é tratada; navegação por teclado e celular funcionam. Publicar componentes e convenções que as outras frentes possam reutilizar.

**Referências:** RF-002–006 e requisitos transversais de experiência; DESIGN §§7 e 13. Stack e convenções frontend definidas em `front-end-init/README.md`; escolhas complementares permanecem identificadas em D-09.

### FE-002 — Caixa de entrada e atendimento humano

**Entregar:** histórico, filtros, anexos, responsável, assumir/devolver/transferir, mensagens e notas, atualizações sem recarregar a página inteira e falhas de envio. Adaptar lista/conversa/contexto ao celular.

**Aceite:** modo e responsável corretos após disputa; nota não é enviada ao hóspede; falha não aparece como entrega; fluxo humano pode ser operado por teclado e celular. O fechamento da tela não interrompe o agente do backend.

**Referências:** RF-019 e RF-034–040; CA-007–008, CA-015 e CA-017.

### FE-003 — Documentos e configuração/teste do agente

**Entregar:** upload/texto, progresso de ingestão, metadados, revisão/publicação/retirada, fontes, configuração do agente, teste em simulação, ativação e pausa. Usar os estados reais retornados pelo backend.

**Aceite:** processamento automático é visível; conteúdo sem publicação não parece ativo; teste não dispara ações reais; fonte e falhas são consultáveis. As regras PMV aparecem como configuração do tenant, sem hardcode global.

**Referências:** RF-020–033; CA-005–006, CA-016 e CA-018.

### FE-004 — Catálogo, agenda e reservas manuais

**Entregar:** cadastro de categorias/recursos/serviços, fotos e capacidade; agenda semanal, bloqueios, solicitações e formulários de criar/confirmar/alterar/cancelar reserva. Distinguir solicitação, bloqueio, confirmação e estado financeiro.

**Aceite:** conflito retorna orientação e agenda atualizada; pousada e recurso são coerentes; reserva confirmada continua visível se a mensagem de confirmação falhar; operação principal funciona em celular.

**Referências:** RF-026 e RF-041–048; CA-009–010 e CA-020. Estados avançados são adicionados com o backend correspondente.

### FE-005 — Equipe, marca, privacidade e suporte

**Entregar:** convites/perfis e situação do vínculo, aparência com prévia/restauração, pedidos de exportação/encerramento e concessão de suporte conforme a política. Expor confirmação e estado real das operações de dados.

**Aceite:** permissões revogadas produzem efeito na interface e no backend; marca segue o tenant; usuário distingue encerramento e exclusão; suporte não recebe acesso implícito. Validar contraste, formatos e operação por teclado.

**Referências:** RF-004, RF-061–063 e RF-065; CA-001 e CA-019.

### FE-006 — Cadastro público e assinatura SaaS

**Entregar:** inscrição, confirmação e onboarding públicos, situação de trial, planos, checkout/gestão de assinatura, faturas, limites, tolerância e regularização. Respeitar o direito de uso indicado pela API.

**Aceite:** retorno do checkout aguarda confirmação verificável; falhas não simulam ativação; usuário entende o acesso disponível e a data efetiva de cancelamento. Este pacote, com IMP-019/020, completa G2.

**Referências:** RF-001 e RF-005–012; CA-002–004 e CA-014.

### FE-007 — Canais adicionais, pagamentos e autonomia

**Entregar:** configuração/estado do Instagram, conta recebedora, cobranças/tentativas/pagamentos, reembolso aprovado, pendências de conciliação e controle de ferramentas/aprovações. Separar assinatura SaaS de recebimentos comerciais.

**Aceite:** pagamento incerto não parece pago; prazo/bloqueio e ação exigida são claros; alteração de parâmetros invalida aprovação; autonomia precisa de habilitação explícita. Subdividir em subfeatures de canal, pagamentos e políticas se necessário.

**Referências:** RF-015, RF-049–058; CA-004 e CA-010–014.

### FE-008 — Indicadores, administração e pós-estadia

**Entregar:** consultas e filtros de resultados/consumo, administração autorizada, diagnóstico operacional e configuração/acompanhamento dos pedidos de avaliação.

**Aceite:** métricas são provenientes dos dados reais e distinguem estimativas; suporte e administração respeitam concessões; envio de avaliação tem estado e desativação visíveis.

**Referências:** RF-059–064; PMV-014. Com FE-007, participa do aceite completo de IMP-026.

## 6. Sequência de execução

Desde 13/11/2026, o responsável determinou um único agente e uma etapa por vez, sem
subagentes ou frentes paralelas (BASE-125, constitution 3.0.0). A independência entre pacotes
indica elegibilidade, não autorização para execução simultânea. O frontend permanece em
outro repositório e não deve ser iniciado sem escopo autorizado.

### 6.1. Dependências e ordem

Selecionar um pacote autorizado cuja fase e dependências estejam liberadas. Concluir
especificação, plano, tarefas e implementação conforme o recorte autorizado, publicando
cada etapa verificada em `main`. Só liberar consumidores após integrar suas dependências.

Preservar as precedências: IMP-003 antes de IMP-004; IMP-009 antes do dispatcher IMP-010;
IMP-011 antes de IMP-012; IMP-013 antes de confirmar reservas em IMP-014; operação manual
antes de ferramentas transacionais. Gates G1–G3 continuam obrigatórios.

### 6.2. Regras de execução sequencial

- Um agente mantém o contexto da feature, implementa, revisa, corrige e verifica.
- Reutilizar um checkout adequado; não dividir trabalho em worktrees ou subagentes.
- Revisar os contratos públicos antes de implementar consumidores e mudanças transversais.
- Integrar migrations em sequência sobre a principal; verificar upgrade e integridade reais.
- Executar comandos e testes em sequência. A concorrência do produto conserva suas
  garantias: nunca compartilhar AsyncSession entre tarefas concorrentes da aplicação.
- Gerar tarefas ordenadas, sem novos marcadores `[P]` ou exemplos de execução paralela.
  Marcadores em artefatos históricos não autorizam execução simultânea.
- Registrar checkpoint, evidências e próximo passo; fazer commit e push normal em `main`
  após cada etapa concluída e verificada, confirmando o remoto antes de avançar.
- Preservar alterações alheias e distinguir trabalho publicado, local e pendente na retomada.

## 7. Decisões que bloqueiam recortes específicos

Especificar o que já estiver definido e resolver a decisão antes de implementar seu mecanismo concreto. Fakes permitem testes de contrato; não provam uma integração real nem liberam a produção.

| ID | Decisão necessária | Pacotes afetados / momento limite |
| --- | --- | --- |
| D-01 | Definida para IMP-004 e atualizada por BASE-032–035: Argon2id, JWT Bearer stateless, ativação/recuperação por contato e papéis por tenant; sem ACL granular por pousada. Ver DESIGN §7 e DECISIONS. | Implementação/verificação em IMP-004; FE-001 deve usar Authorization: Bearer e respeitar o contexto atual. |
| D-02 | BASE-086–091 definem Chroma HTTP, perfil explícito e extração limitada para011. Modelo/dimensão/credencial reais dependem de configuração; formatos adicionais/OCR e publicação seguem012/DP-012. | IMP-006 e IMP-011/012 conforme o recorte; DP-012. |
| D-03 | Twilio definida como provedor inicial de WhatsApp. Faltam credenciais/habilitação real, notificação humana e reabertura/retomada. | IMP-008–010 e IMP-016; DP-004, DP-006, DP-013 e DP-014. |
| D-04 | Provedor/modelo/endpoint do ChatOpenAI, limites e capacidades reais de tools. | IMP-015/016 e smoke tests de IMP-018. Interface da biblioteca já definida. |
| D-05 | Tarifas, temporadas, hóspedes/crianças, ocupação, cancelamento e tratamento de reservas externas. | IMP-007, IMP-013/014; DP-009–011. |
| D-06 | Política operacional de dados aprovada em DATA_POLICY.md/BASE-147; retenções específicas e obrigação de logs aguardam validação pertinente. Formatos de logo/personalização continuam em DP-018. | IMP-006, IMP-017 e FE-005; DP-015 e DP-018, antes de dados reais/descarte correspondente. |
| D-07 | Trial, planos/preços, limites, tolerância e efeitos do cancelamento. | IMP-019/020 e FE-006; DP-001–003. |
| D-08 | Conta recebedora, taxas, meios habilitados, sinal/saldo e política de reembolso. | IMP-022/023 e FE-007; DP-007–009. |
| D-09 | Stack definida em 28/11/2026: React/Vite/TypeScript, TanStack Query, API centralizada e hook `.ts` + UI `.tsx` por página/componente; convenções em `front-end-init/README.md`. Sessão deve respeitar JWT Bearer sem refresh do backend. Roteador, biblioteca visual, CSS e ferramentas complementares continuam pendentes. | FE-001 no repositório próprio; conferir OpenAPI e validar integração/sessão sem alterar o status do pacote por esta preparação. |
| D-10 | VPS, domínio/HTTPS, backup/restauração, metas de latência/volume e critérios do piloto. | IMP-018; DP-017 e DESIGN §16. |
| D-11 | Permissões e conta elegível de Instagram; escopo e regras de pós-estadia/serviços. | IMP-021 e IMP-025; DP-005 e DP-016. |

Os IDs D-* são checkpoints deste planejamento, ligados às DP funcionais quando aplicável. Não substituem nem renumeram as pendências em REQUIREMENTS.md. Não introduzir integrações OTA, sistema contábil, operação completa de restaurante, apps nativos ou meteorologia sem novo escopo aprovado.

## 8. Critérios comuns de conclusão e de piloto

Um pacote só passa a Concluído quando:

- Seu comportamento e critérios de aceite estão demonstrados por verificações relevantes, com RF/CA rastreáveis.
- Seu caminho principal e suas falhas respeitam tenant, pousada, permissões, transações e idempotência aplicáveis.
- Tipagem, lint e testes necessários passam; não há teste vazio ou que apenas espelhe a implementação.
- Contratos públicos e migrations foram integrados, com a documentação atualizada quando houver mudança.
- Fakes de teste são identificados e não simulam sucesso de uma integração real em produção.
- O commit/PR integrado e qualquer pendência residual estão registrados. Gerar uma especificação, um plano ou um tasks.md não conclui o pacote.

Para IMP-018/G1, verificar especificamente:

1. Provisionar tenant com uma pousada e testar outro com duas, sem misturar dados/inventário.
2. Conectar o WhatsApp escolhido, receber mensagem e responder pelo canal correto.
3. Enviar documento, acompanhar ingestão automática, revisar/publicar e obter resposta com fonte vigente.
4. Sem fonte confiável, encaminhar à equipe e tornar falhas de notificação visíveis.
5. Assumir durante uma resposta preparada, impedir novo despacho automático, responder manualmente e devolver com contexto atualizado.
6. Consultar a semana, registrar solicitação e confirmar reserva manual, tratando disputa pela última unidade.
7. Alterar a marca somente do tenant correto e operar os caminhos principais no celular.
8. Exercitar revogação de acesso, exportação/encerramento autorizado, falha de canal/modelo/índice, restart do worker e restauração de backup.
9. Demonstrar que o agente continua com o navegador fechado e que não cobra nem confirma reservas autonomamente.
10. Registrar avaliação do cliente e critérios de sucesso sem presumir que o trial comercial já começou.

## 9. Cobertura do escopo funcional completo

| Requisitos | Pacotes responsáveis |
| --- | --- |
| RF-001 | IMP-019 e FE-006; provisionamento inicial em IMP-003. |
| RF-002–006 | IMP-003/004, IMP-019 e FE-001/005/006, respeitando as entregas. |
| RF-007–012 | IMP-019/020 e FE-006. |
| RF-013–019 | IMP-008–010, IMP-021 e FE-002/007. |
| RF-020–026 | IMP-006/007, IMP-011/012 e FE-003/004. |
| RF-027–033 | IMP-015/016 e FE-003. |
| RF-034–040 | IMP-009/010/016 e FE-002. |
| RF-041–048 | IMP-007/013/014/023/025 e FE-004/007/008; estados avançados na etapa correspondente. |
| RF-049–055 | IMP-020/022/023 e FE-006/007; assinatura e recebimentos independentes. |
| RF-056–058 | IMP-005/010/015/016/022/023 e FE-003/007. |
| RF-059–060 | Registro desde IMP-005 e nas operações; visão completa em IMP-024 e FE-008. |
| RF-061–063 | IMP-004/005/017/020/024 e FE-005/006/008, conforme política e entrega. |
| RF-064 | IMP-025 e FE-008. |
| RF-065 | IMP-006 e FE-005. |

IMP-018 verifica o recorte do piloto; IMP-026 verifica a cobertura consolidada. As RN-001–012, PMV-001–014 e CA-001–020 acompanham os pacotes aplicáveis, sem implementar exclusões de escopo como se fossem requisitos.

## 10. Checkpoint e próximo passo

Core `15da9ae` e gate T588 da US63 aprovados. O head em dev e teste é
`0075_no_sid_reply_erasure`. Passaram 23 testes críticos e 27 complementares.
As US1–63 estão concluídas e convergidas. O IMP-017 permanece parcial. A comparação dos critérios
originais com a política e as evidências está registrada no
[aceite do IMP-017](../SDD/specs/017-data-lifecycle/aceite-roadmap.md).

Registro histórico da US62. Core `f5a708c`, gate `3da426f`, convergência
`a23f38f` e fechamento `b7e5121`. Head 0074, 18 testes executados sem skips
e 581 tarefas concluídas.

Registro histórico da US61. Core `98b2e0e`, gate `51e4268`, convergência `6570248`
e fechamento `485dcd0`. Head 0073, 36 testes sem skips e 572 tarefas concluídas.

Registro histórico da US60. Core `fb97501`, gate `87be706`, convergência `e935d46`
e fechamento `b96fb9f`. Head 0072, 41 testes executados sem skips e 562 tarefas
concluídas.

Registro histórico da US59. Core `c273ce2`, gate `c111846`, docs `5996774` e
convergência `f62ebb2` publicados e confirmados. Head em dev e teste 0071, 42 testes
executados sem skips, 570 FKs em 87 tabelas por processo isolado e fechamento
`ecd4547`.

Registro histórico da US58. Core `bbed6eb`, gate `274828b`, docs `236f74c` e
convergência `258d98f` publicados e confirmados. Head em dev e teste 0070, 43
testes executados sem skips e fechamento `f58dd68`. As lacunas de registro frio
isolado desse marco foram corrigidas pela US59.

Registro histórico da US57. Core `89d5c2d`, gate `d2a91af` e convergência `3329844`
publicados e confirmados. Head em dev e teste `0069_handoff_zero_msg_cuts`, gate de
57 testes executados sem skips e fechamento `af1fe6a`.

Registro histórico da US56. Core `3ee2d40`, gate `593fb28` e convergência `b50150d`
publicados e confirmados. Head em dev e teste `0068_handoff_history_cuts`, gate de
39 testes executados sem skips, dez de arquitetura reutilizados e fechamento
`4b2d880`.

Registro histórico da US55. Core `2b488f2`, gate `5da645a` e convergência `23fd76b`
publicados e confirmados. Head em dev e teste `0067_handoff_manual_history`, gate de
47 testes sem skips e fechamento `6250cf2`.

Registro histórico da US54. Core `031b782`, gate `1dbb47d` e convergência `2c015fa`
publicados e confirmados. Head em dev e teste `0067_handoff_manual_history`, gate de
88 testes sem skips e fechamento `4af952e`.

Registro histórico da US53. Core `e2e7f30` e gate `8d65ad4` publicados e confirmados,
40 testes distintos sem skips, head em dev `0066_handoff_late_notice_sets`,
convergência `f8c8322` e fechamento `007c435`.

Registro histórico da US52. Core `b17660b` e gate `e0b7f9f` publicados e confirmados,
42 testes distintos em PostgreSQL/HTTP sem skips, head em dev
`0066_handoff_late_notice_sets`, convergência `4347fb7` e fechamento `3ad5e7c`.

Registro histórico da US51. Core `5a515f8` e gate `da76bd1` publicados e confirmados,
59 testes distintos sem skips, head em dev `0065_handoff_notification_sets`,
convergência `d3a146d` e fechamento `e6eab76`.

Registro histórico da US50. Core `6f1b539` e gate `edf154b` publicados e confirmados,
62 testes distintos em PostgreSQL/HTTP sem skips, head em dev
`0064_handoff_unread_notification`, convergência `29e0811`, fechamento `614889f` e
resumo `5e7fadb`.

Registro histórico da US49. Core `5e7c1ca` e gate `889c7c0` publicados e confirmados,
58 testes distintos em PostgreSQL/HTTP sem skips, head em dev
`0063_handoff_broadcast_retention` e convergência concluída em `8ac49de`.

Registro histórico da US48. Core `6607c89` e gate `328d1bf` publicados e confirmados,
43 testes distintos em PostgreSQL/HTTP sem skips, head em dev
`0062_handoff_other_assumer` e convergência concluída em `1720f9e`.

Registro histórico da US47. Core `060d8a0` e gate `bf563e0` publicados e confirmados,
58 testes distintos sem skips, head em dev `0061_handoff_release_retention`, convergência
`5267dd6` e fechamento `2fa445d`.

Registro histórico da US46. Core `5d6264a` e gate `64d6689` publicados e confirmados,
41 testes distintos em PostgreSQL/HTTP sem skips, head em dev
`0060_handoff_late_notification` e convergência concluída em `d5084a5`.

Registro histórico da US45. Core `2d8a889` e gate SQL `4ae18b5` publicados e
confirmados. A correção de autoridade `5fa9189` acrescentou 17 provas às 71 do gate,
totalizando 88 distintas. Head em dev `0059_handoff_audit_retention` e convergência
concluída em `150b939`.

Registro histórico da US44. Core `fe669da` e gate `c5541b7` publicados e confirmados,
93 testes distintos sem skips, head em dev `0058_handoff_contact_erasure` e convergência
concluída em `ef5899d`.

Registro histórico da US43. Core `298a952` e gate `70f8050` publicados e confirmados,
85 testes distintos sem skips, head em dev `0057_handoff_content_ret` e convergência
concluída em `1fba59a`.

Registro histórico da US42. Core `ebe483f` e gate `4fe3374` publicados e confirmados,
110 testes distintos sem skips, head em dev `0056_knowledge_multi_original` e
convergência concluída em `c041a70`.

Registro histórico da US41. Core `64c2633` publicado e confirmado, gate de 89 testes
distintos sem skips, head em dev `0055_knowledge_metadata_ret` e convergência
concluída em `e953e3e`.

Registro histórico da US40. Core `3aa7008` publicado, gate de 222 testes distintos
aprovados sem skips, head em dev `0054_knowledge_original_ret` e convergência
concluída em `bba9c70`.

Registro histórico de 26/11/2026, US39. Core `64b9153` e gate `05e2eea` publicados e
confirmados. O gate aprovou 113 testes distintos, sem skips. Head em dev
`0053_original_purge_audit` e convergência concluída em `0814b6b`.

Registro histórico de 26/11/2026, US38. Core `3918af2` e gate `e58af0c` publicados e
confirmados. O gate aprovou 165 testes distintos, sem skips. Head em dev
`0052_purged_original_erasure` e convergência concluída em `c335701`.

Registro histórico de 26/11/2026, US37. Core `1d1ec52` publicado e confirmado. O gate
aprovou 192 testes distintos, sem skips. Head em dev `0051_conversation_audit_ret` e
convergência concluída em `4803095`.

Registro histórico de 26/11/2026, US36. Core `6b2400f` publicado e confirmado.
O gate aprovou 293 testes distintos, sem skips, com avisos preexistentes do
`BasicAuth` do SDK Twilio. Head em dev `0050_contact_erasure` e convergência
concluída em `1940ce0`.

Registro histórico de 26/11/2026, US35. Core `8b193a9` e gate `8640253` publicados e
confirmados. O gate aprovou 195 testes distintos, sem skips. Head em dev
`0049_human_dispatch_retention` e convergência concluída em `df4cbe2`.

Registro histórico de 25/11/2026, US34. Core `6b9f014` e gate `94242db` publicados e
confirmados. O gate aprovou 173 testes distintos, sem skips ou avisos. Head em dev
`0048_channel_audit_retention` e convergência concluída em `d00dbc1`.

Registro histórico de 25/11/2026, US33. Core `5086a22` e gate `6cb9e6d` publicados e
confirmados. O gate aprovou 235 testes distintos, sem skips. Head em dev
`0047_attachment_original_ret` e convergência da US33 concluída em `fcf3b44`.

Registro histórico de 25/11/2026, US32. Core `aeab9d7` e gate `a45d0f8` publicados e
confirmados. Retirada após 180 dias de textos recebidos, notas e cópia da inbox, com
epoch, holds e chaves contra replay. Gate de 195 provas distintas, sem skips. Ruff
cobriu 1.004 arquivos, mypy 940 e 131 dependências foram verificadas. Head e checagem
do Alembic em dev na revisão 0046 e API fria com HTTP 200 aprovados. Convergência
`b9d1699` concluída. Naquele marco, a US33 estava especificada pela BASE-209.

Registrohistórico25/11/2026US31: código1d51a67 e gateda0d04b publicados e confirmados. Seis pares
adicionais de auditoria de preços/políticas,30 totais,12 meses por fato e classificação
segura de JSON legado. Gate171 distintos/zero skips,Ruff984/mypy921/131 dependências,
dev0045head/check/API fria200. US1–31 fechadas/convergidas. Naquele marco, US32 estava somente especificada;
implementação e gate atuais estão acima. Negócio e arquivos preservados naquele recorte.

Registrohistórico25/11/2026US30: código8f5da05 e gate8a46155 publicados e confirmados. Retenção dos
12 novos pares de catálogo no executor comum,24 pares totais,12 meses desde o fato.
Gate146 distintos/zero skips,Ruff982/mypy920/131 dependências, dev0044/head/check e
API fria200. US1–29 fechadas; US30 implementada, convergência93b6987 e fechamento US30 concluídos.
PróximoT294 converge, T295 continuidade017 pelo Spec Kit. Nenhum cadastro, preço,
política, reserva ou File apagado. Fiscal, backup/provedor e demais descartes pendentes.

Registrohistórico25/11/2026US29: código8f69bc1 publicado; download privado reavalia contexto/File após
get/hash e só retorna File atual+bytes com descritor estável. Somente GETcontent fixa RC
antesJWT, sem alterar upload/metadados/outrosleitores/port/DDL. Novos20HTTPPGFSreaisPASS/
16,49s/zero skips,Ruff/formato980/mypy919PASS; gate66aprovado/zero skips;convergênciaeaff854/fechamento US29 concluídos.
US1–28 fechadas/convergidas, head0043 preservado. SemFilepurge/revoker/política nova ou
reautenticação JWT pós-I/O, garantia do último byte/cópiascliente ouconclusão017/018G1.

Registrohistórico25/11/2026US28: migration0043_file_business_references publicada em5817518; mudança
de descritores/disponibilidade/purpose de File nega enquanto houver vínculo nas quatro
origens, em qualquer estado. Complementa admissão0042, sem corrigir legado ou remover
vínculos. Críticos93distintosPASS/zero skips (46focais+47regressões), Ruff/formato979/
mypy918PASS; gate113 aprovado/zero skips;convergência25e066a/fechamento US28 concluídos. US1–28 fechadas/convergidas.
Sem Filepurge/revoker/política nova/produção; conteúdo copiado, versões antigas,
fiscal/backups/provedor e017/018G1 permanecem pendentes ou fora da garantia.

Registrohistórico25/11/2026US27: migration0042_file_reference_admission publicada em a6bcd80;
novos vínculos de logo/mídia/versão/anexo admitem somente File atual READY, mesma empresa
e finalidade compatível, sob RC/Filelock atéfimTx. NULL/ponteiros inalterados preservam
histórico e regras existentes. Críticos42distintosPASS/zero skips (25novos+17regressões),
Ruff/formato977/mypy917PASS; gate85 aprovado/zero skips;convergência57b426f/fechamento US27 concluídos. US1–27 fechadas;T277continuidade pendente.
File já referenciado ainda pode mudar: futuro purger deve rechecar referências soblock.
Sem Filepurge/revoke/API/política nova ou certificação retroativa/provedor/017/018G1.

Registrohistórico25/11/2026US26: código c76b8ce publicado; coordenação PG READ COMMITTED por chave,
na mesma sessão até COMMIT/rollback, nos três cadastros de File e no coletor de órfãos.
Versão física avança em todo put, inclusive FileExistsError; observação anterior à
consulta de metadata e descarte EX condicional cercam registro concorrente e perda de
conexão do coletor. Críticos55PASS/11,48s/zero skips, incluindo25novos (13FS/12PG),
Gate proporcional123distintos/zero skips aprovado; Ruff/formato975, mypy916,131deps,
dev0041check semdiff e APIfria health/ready/OpenAPI200. Convergência478a0b0 e fechamento US26
concluídos;US1–26 fechadas/convergidas,270/270tarefas/580obrigações. Head0041 preservado,
sem DDL, Filepurge ou política/prazo novos. Próximas dependências incluem antirrestauro
SQL, SQL arbitrário/restauração, versões antigas e conteúdo já copiado; fiscal,
backup/provedor e017/018G1 seguem pendentes.

Registrohistórico25/11/2026US25: gate126/zero skips,Ruff971/mypy912/131deps/dev0041check/APIfria200;
coordenação física por origem implementada/publicada, com leituras
compartilhadas e gravação/exclusão/revogação exclusivas. Revogação fecha novas admissões
e drena I/O anterior sem apagar payload; port interno não montado. Gate126 aprovado e
convergência concluída. US1–25 fechadas/convergidas,262tarefas/560obrigações;
head0041, sem DDL novo. Próximas dependências técnicas incluem antirrestauro SQL e corrida
de registro/reconciler, conteúdo já copiado e versões antigas. Não há Filepurge ou nova
política/prazo; fiscal/documentos específicos, backup/provedor e017/018G1 seguem pendentes.

Registrohistórico25/11/2026US24:getcomum comtérmino físico implementado/gate30sem skips,Ruff969/
mypy910/131deps/dev0041check/APIfria200;US24fechada/convergida,254tarefas/540obrigações;
próxima frente técnica é fencepororigem de leituras/escritas/revogação,semFilepurge.

Registrohistórico25/11/2026US23: proteção durável de novas exportações montada;gate113distintos/zero
skips,Ruff969/mypy910/131deps,dev0041head/check/APIfria200. US22concluída/convergida;
US23fechada/convergida,248/248tarefas/530obrigações. Próximo recorte selecionado:
término efetivo das leituras comuns FileStorage.get,antes de protocolos próprios dos
consumidores. SemFilepurge/cobertura retroativa ou017/018G1 concluídos. Histórico abaixo.

Registrohistórico25/11/2026US21: executor cobre12pares, incluindo auditoria de limpeza de ZIP com
ArtifactPURGED confirmado e holds próprios. Gate121sem skips,Ruff960/mypy902/131deps,
dev0040_export_cleanup_audit_rethead/check/APIfria/statusreadonly aprovados;
232/232tarefas/490obrigações satisfeitas no escopo especificado,convergência limpa.
Próximo recorte017 selecionado:proteger a leitura dos arquivos originais pelo mesmo lock
e .sealed do ZIP,antes de qualquer leitura e até término efetivo de I/O/threads,mesmo
sob cancelamento. Esse protocolo precede leases duráveis e descarte de Files;nenhumFile
será apagado nesse primeiro recorte. Requer novo spec→plan→tasks antes código.
Preserva Artifact/Job/token/outbox/originais;demaisretentores/fiscal/backup/fornecedor/
017/018G1 ainda pendentes. HistóricoUS20abaixo.

Atual25/11/2026US20:executorUS19estendido aos2audits deimpedimentos,parentliberado ehold
própriorespeitado,sem apagarestruturasoperacionais. Gate82sem skips,Ruff958/mypy901/
131deps/dev0039_support_hold_audit_rethead/check/APIfria/statusreadonly aprovados;
225/225tarefas/470obrigações satisfeitas no escopo especificado,convergência limpa.
Próximo recorte017:auditoria da limpeza de cópiasZIP com ExportArtifact PURGED confirmado,
12meses desde o própriofato,proteções próprias e sem apagar Artifact/Job/tokens/outbox.
Ausência física ouPURGING não comprova limpeza. Exige novo spec→plan→tasks antes código.
HistóricoUS19abaixo;demaisretentores/backup/fornecedor/fiscal/017/018G1 ainda pendentes.

Atual25/11/2026:US19 implementa retenção limitada de oito ações canônicas de auditoria
support_grant,12meses-calendário/recibos/holds/ledgerUUID/cicloCLI. Gate123distintos/zero
skips,Ruff956/mypy900/131deps/dev0038check/APIfria aprovados;218/218tarefas e450obrigações
satisfeitas no escopo especificado,convergência limpa. Demais auditorias/negócio/grants/
arquivos permanecem. Próximo recorte017 selecionado:auditoria decriação/liberação de
impedimentos de suporte,prazo12meses desde o própriofato,parenthold liberado e nenhum
hold próprioativo;preservarhold/receiptoperacionais. Exige spec→plan→tasks antes código.
HistóricoUS18abaixo.

IMP-001–016 estão integrados. IMP-017 permanece parcial: US1–18 concluídas/convergidas,
esquema0037 preservado. US18 entrega a consulta preparatória de conversas por 180 dias,
com gate86 sem skips e convergência limpa. São208/208tarefas e182FR/145AC/99SC
(426obrigações) satisfeitas no escopo especificado;isso não conclui todoIMP017.
Resultados e limitações atuais estão em
[verification.md](../SDD/specs/017-data-lifecycle/verification.md). Próximo recorte017:
especificar a retenção operacional limitada da auditoria de suporte tenant-scoped,
12meses de calendário após registro,com classificação estrita,impedimentos,recibos e
recuperação. Não inclui auditoria de reservas,outbox/global ou limpeza genérica da tabela;
exige spec→plan→tasks/análise antes de qualquer código de descarte. Nove sinais independentes não
certificam elegibilidade individual; reservas associadas continuam sem conclusão
operacional comprovada naquele marco. A consulta preparatória da US18 não habilitava
a retirada de conversas, contatos, notas ou anexos.
Os gates e marcos abaixo preservam a história dos recortes anteriores. Gate2732 sem skips/
944,41s/26avisos,PostgreSQL17/Chroma1.5.9 dedicado reais,providers/modelos sintéticos.
Head0035/check aprovado. Gate2596/head0034 é a evidência histórica anterioràUS14.
Artefatos em SDD/specs/017-data-lifecycle/ e evidências em
[IMPLEMENTATION_LOOP.md](IMPLEMENTATION_LOOP.md). Encerramento/desistência com carência30dias,
barreira de retomada/exportação restrita e consulta dos prazos de IA estão implementados.
Relatórios preparatórios não concedem autoridade para encerrar/apagar. A consulta de IA
observa marcos de entrada/término e pendências;awaiting_disposal não executa exclusão.
US14 implementada:retenção operacional de simulações terminais,recibo mínimo/holds,
CLI/ciclo recuperável,cessação de divulgação e antirreplay. Gate2732 sem skips/944,41s/
26avisos,Ruff/formato877/mypy824/131deps/head0035check/API-CLIfriaPASS;convergência limpa.
US15 implementada:retenção de textos/snapshots de atendimento automático,recibos/efeitos
preservados,impedimentos próprios e cessação de divulgação;gate2889/zero skips/26avisos/
1916,68s,Ruff898/mypy844/131deps/head0036check/API-CLIfriaPASS. US15 concluída/convergida;
originais/uso preservados. US17 agora executa o recorte manual elegível do conhecimento
retirado com recibos mínimos/holds; convergência limpa. O relatório US16 mantém seus
contratos, sem inferir descarte físico ou carregar conteúdo.
Não apagar operações em trânsito/identidade global ou inventar prazo fiscal. Retenções
fiscais/financeiras/documentos de reserva aguardam validação por tipo;seu descarte segue
bloqueado. D06/DP015 operacional já aprovada,não pedi-la novamente nem concluir017 pelo
recorte. Backup/fornecedores e operação real dependem de IMP018.

D04 (LLM) segue sem escolha. IMP018/G1 depende de017,frontend,infra/contas/validação real e
D10, não somente de testes simulados. Fases comerciais permanecem após G1/G2. Fluxo único:
specify→plan→tasks→implement→converge,commit/push main e confirmação remota por marco.

Referência do fluxo da ferramenta: [GitHub Spec Kit — quickstart oficial](https://github.com/github/spec-kit/blob/main/docs/quickstart.md). A sintaxe dos comandos e o armazenamento do contexto dependem da versão e da integração instaladas pelo responsável.


US16 implementa consulta preparatória do conhecimento inteiro retirado:prova temporal
confiável/unknown,seis sinais semconteúdo,pendências vetoriais e origemregistrada.
109provas distintas aprovadas;head0036/check preservado e APIfriaPASS;convergência limpa
eUS16concluída. Nenhum descarte
físico adicional ou integração de fornecedor é inferido;017 permanece parcial.


### IMP-017 — incrementos US22/US23

Implementada proteção efetiva das leituras originais/ZIP pela exclusão da mesma cópia,
com espera assíncrona, ownership dos descritores e conclusão real de I/O antes de reconhecer
cancelamento/timeout. Não altera prazo7dias ou contratos públicos. US23 implementa leases
duráveis File→Artifact em0041: novas admissões revalidam dados e autorização atuais após
captura; só a confirmação PURGED da própria cópia libera suas referências atomicamente.
Falha, reinício e término do pedido conservam proteção. Gate proporcional aprovado;convergência
US23 concluída em verification.md; nenhuma conclusão de aceite é presumida.
Não há política/prazo/API/CLI novos ou Filepurge. Versões antigas e outros leitores de
File ainda precisam de seus protocolos; ausência de leases não autoriza descarte.
Fiscal/documentos específicos, backup/provedor e conclusão017/018G1 seguem pendentes.


### IMP-017 — incremento US24

Leituras comuns locais reconhecem cancelamento sóapós término real,com contratos normais
preservados;gate30/zero skips,convergência concluída. Não cria fence/leaseHTTP ouretentor.
A coordenação por origem foi implementada em US25, descrita a seguir; demais protocolos
de consumidores/retentores e017/018G1 permanecem pendentes.

### IMP-017 — incremento US25

Implementada coordenação física local por origem com revogação interna que fecha novas
leituras/gravações e aguarda operações anteriores sem remover payload. Exclusão comum
continua não terminal. Temporários novos participam da barreira; legados permanecem fora
da garantia por origem. Port de revogação não montado em rota/composição/CLI/worker.
Gate126 aprovado e convergência concluída. Sem DDL/política/prazo novos ou Filepurge;
antirrestauro SQL, corrida de registro/reconciler, conteúdo já copiado, versões antigas
e demais limites permanecem explícitos. BASE194 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-access-fence.md).

### IMP-017 — incremento US26

Implementados coordenação transacional por chave nos três cadastros de File e no
coletor existente, com revalidação humana/Clock e releitura do cadastro recebido após
espera. Coletores ordenam UUIDs e observam o objeto antes da consulta de metadata.
Todo put muda versão privada, mesmo quando encontra bytes existentes; descarte sob EX
confere versão/dev/inode/mtime e carência atuais. A proteção cobre o coletor cuja conexão
SQL foi perdida e um writer que registra depois o mesmo inode, sem SQL sob flock.

Código c76b8ce publicado, gate123distintos/zero skips aprovado, incluindo55críticos;
convergência478a0b0 e fechamento US26 concluídos. Sem DDL/novo estado de File, API/CLI/prazo novo ou Filepurge.
SQL arbitrário, restauração, versões antigas, conteúdo copiado e demais categorias
continuam fora do aceite. BASE196 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-mutation-coordination.md).

### IMP-017 — incremento US27

Implementada admissão atual dos quatro vínculos a File em0042: logo, mídia comercial,
versão de documento e anexo exigem estado/finalidade/empresa atuais sob RC/Filelock para
novo ponteiro; origem de anexo alterada também revalida. Histórico inalterado, CHECKs e
imutabilidade0017 permanecem. Código a6bcd80 publicado; críticos42distintosPASS/zero skips,
gate85 aprovado/zero skips;convergência57b426f/fechamento US27 concluídos. Futuro purger ainda precisa conferir
referências sob Filelock; não há Filepurge/revoke ou nova API/política. BASE198 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-reference-admission.md).

### IMP-017 — incremento US28

Implementada proteção de File com vínculos existentes nas quatro origens de negócio,
inclusive arquivadas/terminais: mudança dos nove campos0041+purpose exige RC e nega com
referência atual sob Filelock. Admissão0042 complementa a proteção; histórico não é
corrigido e remoção de vínculo depende do fluxo próprio. Dois índices apoiam lookups.
Código5817518 publicado, críticos93distintosPASS/zero skips; gate113aprovado/zero skips;convergência25e066a/
fechamento US28 concluídos. Sem Filepurge/revoker/política nova ou produção; contrato purpose-only
de lease exclusiva de exportação preservado. BASE200 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-business-references.md).

### IMP-017 — incremento US29

Download privado revalida contexto e descritor de File após término físico e hash, sem
fallback/refetch. GETcontent usa RC antesJWT; logos e papéis ainda permitidos mantêm
resultado. Código8f69bc1 publicado,20 novosHTTPPGFSreaisPASS/zero skips; gate66aprovado/zero skips;
convergênciaeaff854/fechamento US29 concluídos. Upload/metadados/outrosleitores ehead0043 preservados.
SemFilepurge/revoker/policy nova ou garantia contínua de JWT/últimobyte/cópiascliente.
BASE202 e [contrato](../SDD/specs/017-data-lifecycle/contracts/private-file-revalidation.md).

### IMP-017 — incremento US30

Implementado descarte de auditoria canônica de criação/alteração/arquivamento de tipos
de recurso, recursos, serviços e mídias comerciais:12 pares novos,24 no total, no mesmo
executor/CLI e prazo de12 meses desde o fato. Cadastro ativo não bloqueia; incoerências
e formatos desconhecidos permanecem. Recibos/holds/ledger e categorias anteriores
preservados, sem alterar cadastros, preços, políticas, reservas ou arquivos.

Código8f5da05 e gate8a46155 publicados;146 provas distintas sem skips, Ruff982/mypy920,
131 dependências, dev0044 head/check e API fria200 aprovados. Convergência93b6987 e fechamento US30 concluídos; US1–30 fechadas. Sem Filepurge, novo prazo fiscal, produção ou conclusão
017/018G1. BASE204 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/catalog-audit-retention.md).

### IMP-017 — incremento US31

Implementado descarte de auditoria canônica de criação/alteração/arquivamento de regras
de preço e políticas: seis pares novos,30 no total, no mesmo executor/CLI de12 meses.
Alvo histórico ainda existente e formatos válidos são reconhecidos sem exigir igualdade
com campos atuais mutáveis; desconhecidos/holds preservam eventos. Preços, textos de
políticas, reservas e arquivos permanecem intactos.

Código1d51a67 e gateda0d04b publicados;171 provas distintas sem skips (25novas+110regressões
críticas+36complementares), Ruff984/mypy921/131 dependências, dev0045 head/check e API
fria200 aprovados. Convergência1e2db86 e fechamento US31 concluídos; US1–31 fechadas. Sem Filepurge,
novo prazo fiscal, produção ou conclusão017/018G1. BASE206 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/pricing-audit-retention.md).

### IMP-017 — incremento US32

Implementada retirada efetiva de texto recebido/notas e payload/hash da inbox após180dias
de atividade comprovada em conversa fechada estritamente elegível. Contexto de reserva
também pelo contato, anexos/saídas/handoffs/notificações/capturas/incerteza/exportação
ativa protegem. Epoch e chaves preservam evidência sem texto/hash original; Root continua
reutilizável, sequência cresce e replay não restaura conteúdo. CLI supervisionada com
holds/recibos/recuperação, sem HTTP novo, autorun ou deploy.

Coreaeab9d7/gatea45d0f8 publicados;195 provas distintas sem skips (124PG/HTTP+71unitárias/
arquitetura),41 integrações novas, Ruff1004/mypy940/131 dependências, dev0046 head/check e
API fria200 aprovados. US1–32 fechadas e convergência US32 `b9d1699` concluída.
Contatos, arquivos e reservas preservados nesse recorte. BASE-208 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-content-retention.md).

### IMP-017 — incremento US33

Implementadas a retirada de anexos recebidos elegíveis após 180 dias e a limpeza local
recuperável de seus originais. Uma transação registra a intenção por epoch, retira as
cópias de conversa e desativa o arquivo. Após o commit, o retentor revoga e drena a
chave, limpa o payload e os temporários atribuíveis e confirma em nova transação a
remoção dos metadados. Reservas, inclusive pelo contato, compartilhamento, leases e
trabalho pendente ou incerto protegem a origem. A CLI de conversas mantém a retirada
lógica e os holds. A CLI de originais oferece `run --status`, `run --once` e `receipts`
sob operação explícita, sem nova rota HTTP, agendamento ou deploy.

Core `5086a22` e gate `6cb9e6d` publicados. Foram aprovados 235 testes distintos, sem
skips, com 49 novos (26 PostgreSQL/HTTP, 9 filesystem e 14 domínio) e 186 regressões
e provas de arquitetura. O gate registrou um aviso preexistente de depreciação do
`BasicAuth` do SDK Twilio. O gateway de mídia foi simulado com `FixedMediaFetcher`.
Ruff e formato cobriram
1.019 arquivos, mypy 954 e 131 dependências foram verificadas. Alembic em dev com
head e checagem 0047 e API fria com HTTP 200 aprovados. A convergência da US33 foi concluída em `fcf3b44` e o IMP-017 continua parcial. BASE-210,
[contrato](../SDD/specs/017-data-lifecycle/contracts/attachment-original-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#t320--gate-proporcional-us33-aprovado-25112026).

### IMP-017 — incremento US34

O executor de auditoria passa a cobrir três pares administrativos de canais, 33 no
total. O prazo existente de 12 meses em UTC conta desde `occurred_at`. Canal, conexão
histórica por ambiente e versão e autoria comprovam a origem, mesmo com mudança
posterior de configuração, estado ou cargo. A prova distingue o fechamento implícito
da conexão predecessora de um evento de desconexão. Evidência incompleta ou ambígua e
holds preservam o evento. Canais, conexões, segredos e mensagens são preservados.
A operação usa a CLI existente, sem nova rota HTTP, agendamento ou deploy.

Core `6b9f014` e gate `94242db` publicados e confirmados. Foram aprovados 173 testes
distintos, sem skips ou avisos, com 11 testes novos e 145 regressões em PostgreSQL
real e 17 provas unitárias e de arquitetura. O gateway foi simulado com
`SyntheticChannelGateway`. Ruff e formato cobriram 1.021 arquivos, mypy 955 e 131
dependências foram verificadas. Head e checagem do Alembic em dev na revisão 0048,
API fria com HTTP 200 e `--help` da CLI em inicialização a frio aprovados. A
convergência da US34 foi concluída em `d00dbc1`. BASE-212,
[contrato](../SDD/specs/017-data-lifecycle/contracts/channel-audit-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#t326--gate-us34-aprovado-25112026).


### IMP-017 — incremento US35

A US35 aplica os 180 dias a textos enviados por humanos em conversas fechadas com
callback canônico de entrega ou leitura e envio processado. O prazo considera a
atividade mais recente comprovada, incluindo envio e callbacks. Contexto de reserva,
inclusive pelo contato, captura, holds, exportação ativa, handoff, notificação,
automação, mídia de saída e fontes incertas protegem o conteúdo. Um epoch confirma
recibo técnico e remoção do corpo e da impressão do texto na mesma transação.
Chaves retiradas e o recibo técnico impedem novo efeito em replays. A operação usa
a CLI de conversas e a limpeza local da US33 para mídia recebida elegível, sem nova
API, agendamento ou deploy.

Core `8b193a9` e gate `8640253` publicados e confirmados. Foram aprovados 195 testes
distintos, sem skips, com 25 novos em PostgreSQL/HTTP/filesystem, 12 de domínio da
fundação e 158 regressões e provas de arquitetura. O gate registrou o aviso preexistente do
`BasicAuth` do SDK Twilio. O transporte e a mídia usaram `SyntheticTextSession` e
`SyntheticReceivedMedia`. Ruff e formato cobriram 1.030 arquivos, mypy 963 e 131
dependências foram verificadas. Head e checagem do Alembic em dev na revisão 0049,
API fria com HTTP 200 e CLI fria com `--help` e `run --status` somente leitura passaram.
A convergência da US35 foi concluída em `df4cbe2`. BASE-214,
[contrato](../SDD/specs/017-data-lifecycle/contracts/human-dispatch-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#t337--gate-us35-aprovado-26112026).


### IMP-017 — incremento US36

A US36 retira cadastro, identidade e raiz local com cardinalidade única, conversa
fechada e conteúdo inteiramente retirado. Aplica 180 dias à última atividade individual
comprovada, sem prazo adicional após o expurgo de conteúdo. Contexto de reserva, capturas,
holds, exportação ativa, handoff, notificações, recibos ou intenções de arquivo ou
despacho e evidência incerta protegem o conjunto. A retirada elimina nome, telefone e
UUIDs v5 previsíveis. A âncora opaca permite preservar evidências técnicas elegíveis
e fatos de auditoria até o prazo vigente de 12 meses, com remapeamento do sujeito comprovado.

O operador usa a CLI de contatos para status somente leitura, uma rodada explícita ou
recibos por empresa. O escopo preserva ZIPs prontos pelo prazo de 7 dias. Cópias externas,
backups e dados do provedor ficam fora da prova local. O incremento usa a política
existente e não acrescenta HTTP, agendamento ou deploy.

Core `6b2400f` publicado e confirmado. Foram aprovados 293 testes distintos, sem skips,
com avisos preexistentes do `BasicAuth` do SDK Twilio. PostgreSQL e Chroma foram reais e
locais, com transporte sintético. Ruff e formato cobriram 1.043 arquivos, mypy 975 e
131 dependências foram verificadas. Head e checagem do Alembic em dev na revisão 0050,
API fria com HTTP 200 e `run --status` somente leitura com contagens zero passaram.
A convergência da US36 foi concluída em `1940ce0`. BASE-216,
[contrato](../SDD/specs/017-data-lifecycle/contracts/contact-erasure.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md).


### IMP-017 — incremento US37

O executor aplica o prazo vigente de 12 meses de calendário em UTC desde `occurred_at`
a nove pares adicionais de auditoria operacional de conversas, 42 no total. A prova
usa eventos de conversa, inbox aposentada, epoch, impedimento ou versão atual da
política. Formato incerto, política antiga sem prova e referência opaca sem testemunha
preservam o evento. Holds ativos, mesmo com revisão vencida, e impedimento de conteúdo
ainda em vigor protegem a auditoria. A liberação preserva o aniversário original.

A revisão altera funções SQL e preserva os OIDs das três interfaces públicas de
seleção e prova. As fontes de negócio, as regras de remapeamento da US36, a CLI e
a autoridade operacional são preservadas.

Core `1d1ec52` publicado e confirmado. Foram aprovados 192 testes distintos, sem
skips, com 16 novos em PostgreSQL e 176 outros. Ruff e formato cobriram 1.045 arquivos,
mypy 976 e 131 dependências foram verificadas. Head e checagem do Alembic em dev na
revisão 0051, API fria com HTTP 200, help da CLI e status somente leitura com contagens
zero passaram. A convergência da US37 foi concluída em `4803095`. BASE-218,
[contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-audit-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md).


### IMP-017 — incremento US38

A retirada cadastral admite originais recebidos quando todos têm purga comprovada
e a cardinalidade de um contato, uma identidade e uma conversa fechada continua
elegível. O prazo de 180 dias parte da atividade individual. A purga anterior não
reinicia o prazo e o recorte não executa novo I/O físico. Intenções pendentes, futuras
ou desconhecidas, holds ativos inclusive com revisão vencida, reservas e evidência
de despacho protegem o conjunto.

Os recibos de originais mantêm 13 campos e passam a usar a âncora do epoch opaco.
Auditoria de purga preserva os fatos e o prazo vigente de 12 meses, com remapeamento
apenas da referência de conversa comprovada. As CLIs e a autoridade operacional
permanecem. Core `3918af2` e gate `e58af0c` publicados e confirmados. Foram aprovados
165 testes distintos, sem skips, com 20 novos em PostgreSQL e 145 complementares,
incluindo seis unitários novos. Ruff e formato cobriram 1.048 arquivos, mypy 978 e
131 dependências foram verificadas. Head e checagem do Alembic em dev na revisão 0052,
API fria com HTTP 200 e help e status somente leitura das duas CLIs passaram.
A convergência da US38 foi concluída em `c335701`. BASE-220,
[contrato](../SDD/specs/017-data-lifecycle/contracts/purged-original-contact-erasure.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us38t366--gate-complementar-e-ambiente-26112026).


### IMP-017 — incremento US39

A auditoria de purga comprovada de originais entra como 43º par do executor. O prazo
de 12 meses de calendário em UTC conta desde o instante original da purga. A prova
reconhece raiz viva ou epoch opaco com retirada cadastral completa, preservando a
validade do recibo de auditoria criado antes da retirada. Fonte incerta ou duplicada
e hold ativo, mesmo com revisão vencida, protegem o evento. O incremento altera
funções SQL. Recibos de original, cadastro, chaves e purga física permanecem sob seus
contratos. A operação usa a CLI e a autoridade existentes.

Core `64b9153` e gate `05e2eea` publicados e confirmados. Foram aprovados 113 testes
distintos, sem skips, com 18 críticos e 95 complementares selecionados. Ruff e formato
cobriram 1.050 arquivos, mypy 979 e 131 dependências foram verificadas. Head e checagem
do Alembic em dev na revisão 0053, API fria com HTTP 200 e help e status somente
leitura da CLI de auditoria passaram. A convergência da US39 foi concluída em `0814b6b`. BASE-222,
[contrato](../SDD/specs/017-data-lifecycle/contracts/original-purge-audit-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us39t374--gate-complementar-e-ambiente26112026).


### IMP-017 — incremento US40

A retirada abrange um documento de upload inteiramente arquivado ou excluído, com uma
versão v1 pronta e um original exclusivo. Aplica 30 dias desde o marco durável da
retirada integral e exige prova R62 de limpeza vetorial já concluída. Holds, capturas,
leases e compartilhamento protegem a origem. A operação confirma a retirada lógica
antes de iniciar a limpeza física em CLI explícita, fora da transação SQL. A exclusão
dos metadados e a confirmação da purga ocorrem juntas em nova transação.

Core `3aa7008` publicado. O gate aprovou 222 testes distintos, sem skips, com 71
críticos e 151 complementares. O upgrade encadeado com arquivos vivos foi exercitado
após a correção da validação de uma FK diferida. Ruff e formato cobriram 1.063
arquivos, mypy 991 e 131 dependências foram verificadas. Head e checagem do Alembic em
dev na revisão 0054, API fria com HTTP 200 e ajuda e status somente leitura das três
CLIs em processo frio passaram. A convergência da US40 foi concluída em `bba9c70`. BASE-224,
[contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-original-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md).

### IMP-017 — incremento US41

O mesmo retentor passa a aceitar um documento integralmente retirado com 2 a 100
versões `READY` consecutivas, ligadas a um original exclusivo. O prazo de 30 dias
parte do marco durável da retirada integral. São exigidos o conjunto de chaves exato
e a história completa de publicação, substituição e limpeza por versão. A retirada
SQL é indivisível e a etapa física continua a purgar um único original. O recorte
preserva a regra singular da US40, os contratos de conhecimento manual e anexos e a
operação explícita pelas CLIs existentes.

Core `64c2633` publicado e confirmado. O gate aprovou 89 testes distintos, sem skips,
com 49 críticos e 40 complementares. Ruff e formato cobriram 1.066 arquivos, mypy
993 e 131 dependências foram verificadas. Head e checagem do Alembic em dev na
revisão 0055, API fria com HTTP 200 e ajuda e status somente leitura das três CLIs em
processo frio passaram. A convergência da US41 foi concluída em `e953e3e`.
BASE-226, [contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-metadata-original-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md).

### IMP-017 — incremento US42

O mesmo prazo de 30 dias desde a retirada integral abrange documento com vários
originais exclusivos. A prova precisa cobrir todas as versões, origens e efeitos.
A retirada lógica confirma todo o conjunto em uma transação. A etapa física segue
por arquivo e permite retomar pendências. O cursor de documento e arquivo marca o
último tentado. Ao fim da varredura, a próxima pode voltar aos arquivos pendentes.

Core `ebe483f` e gate `4fe3374` publicados e confirmados. O gate aprovou 110 testes
distintos, sem skips, com 67 críticos e 43 complementares. Ruff e formato cobriram
1.070 arquivos, mypy 996 e 131 dependências foram verificadas. Head em dev 0056,
checagem do Alembic, API fria com três HTTP 200, ajuda e status somente leitura das
três CLIs e resolução fria de FKs passaram. A convergência e o fechamento estão
pendentes. D04, conservação fiscal e reservas específicas, backups, frontend e
IMP-018/G1 continuam pendentes nos respectivos escopos. BASE-228,
[contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-multi-original-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us42t401--gate-complementar-26112026).

### IMP-017 — incremento US43

O prazo de 180 dias da conversa abrange cópias de um encaminhamento manual dirigido e
sua notificação interna lida até o fechamento. Os dois fluxos elegíveis começam em
IA e permitem fechamento direto ou assunção pelo mesmo destinatário antes de fechar.
Prova inconclusiva, transferência, reabertura e os impedimentos anteriores preservam
o conteúdo. A transação remove encaminhamento e notificação e deixa nulo somente o
motivo do evento de encaminhamento. Fatos, atores, auditoria e cadastro permanecem.

Core `298a952` e gate `70f8050` publicados e confirmados. O gate aprovou 85 testes
distintos, sem skips, com 51 críticos e 34 integrações complementares. Ruff e formato
cobriram 1.079 arquivos, mypy 1.004 e 131 dependências foram verificadas. Head em dev
0057, checagem do Alembic, API fria com três HTTP 200 e ajuda e status somente leitura
das três CLIs passaram. A US56 convergiu em `b50150d` e está fechada. D04, conservação
fiscal, reservas específicas, backups, frontend e IMP-018/G1 conservam seus escopos.
BASE-230, [contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-content-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us43t411--gate-complementar26112026).

### IMP-017 — incremento US44

A retirada cadastral explícita pode remover contato, identidade e conversa após um
dos dois fluxos comprovados da US43, com o prazo original de 180 dias da última
atividade. Dois ou três eventos técnicos são vinculados ao próprio epoch opaco.
Recibos, fatos de auditoria e identidades de equipe são preservados. Auditoria manual
ausente antes da retirada e os impedimentos anteriores protegem o cadastro. API e
novas exportações omitem eventos técnicos opacos.

Core `fe669da` e gate `c5541b7` publicados e confirmados. O gate aprovou 93 testes
distintos, sem skips, com 35 críticos e 58 complementares. Ruff passou, o formato
cobriu 1.065 arquivos, mypy 1.006 e 131 dependências foram verificadas. Head em dev
0058, checagem do Alembic, API fria com três HTTP 200, ajuda e status somente leitura
das quatro CLIs e resolução fria de 291 FKs passaram. A US44 convergiu em `ef5899d` e está fechada. D04, conservação fiscal, reservas específicas, backups, frontend e
IMP-018/G1 conservam seus escopos. BASE-232,
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-contact-erasure.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us44t419--gate-complementar26112026).

### IMP-017 — incremento US45

O executor inclui o 44º par, auditoria de encaminhamento manual, e as testemunhas
opacas de assunção e fechamento dos dois fluxos da US44. O prazo inclusivo de 12
meses de calendário em UTC parte do fato original. Manual vivo comprovado admite
hold imediato e fica protegido até a retirada cadastral completa. A prova aceita
recibos e holds históricos e preserva as testemunhas e os mínimos técnicos.

Core `2d8a889` e gate `4ae18b5` publicados e confirmados. O gate aprovou 71 testes
distintos, sem skips, com 24 críticos e 47 complementares. Ruff passou, o formato
cobriu 1.068 arquivos em `src`, `tests` e `migrations`, mypy 1.008 e 131 dependências
foram verificadas. Head em dev 0059, checagem do Alembic, API fria com três HTTP 200,
ajuda e status somente leitura das duas CLIs e resolução fria de 297 FKs passaram.
A correçãoFR386 acrescentou17provas, total88; US45 convergiu em `150b939` e está fechada. D04, conservação fiscal, reservas
específicas, backups, frontend e IMP-018/G1 conservam seus escopos. BASE-234,
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-audit-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us45t427--gate-complementar26112026).

### IMP-017 — incremento US46

A única notificação dirigida pode ser lida após o fechamento, inclusive depois dos
180 dias, com elegibilidade na próxima avaliação que satisfaça as demais provas.
O prazo continua a contar da última atividade de negócio. A 0060 muda somente o
limite superior da leitura na prova de origem. Os mínimos técnicos, limites de
acesso e contratos cadastral e de auditoria permanecem.

Core `5d6264a` e gate `64d6689` publicados e confirmados. O gate aprovou 41 testes
distintos em PostgreSQL/HTTP, sem skips, com 18 críticos e 23 complementares. Ruff e
formato cobriram 1.071 arquivos em `src`, `tests` e `migrations`, mypy 1.010 e 131
dependências foram verificadas. Head em dev 0060, checagem do Alembic, API fria com
três HTTP 200, ajuda e status somente leitura das três CLIs e resolução fria de
297 FKs passaram. A US46 convergiu em `d5084a5` e está fechada. D04, conservação
fiscal, reservas específicas, backups, frontend e IMP-018/G1 conservam seus escopos.
BASE-236, [contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-late-read-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us46t436--gate-complementar26112026).

### IMP-017 — incremento US47

O fluxo elegível inclui assunção pelo destinatário antes da devolução à IA e do
fechamento. A devolução resolve o encaminhamento e o fechamento pode ter outro
autor autorizado. O conteúdo segue os 180 dias da atividade original e a leitura
da notificação até a avaliação. O cadastro preserva quatro testemunhas opacas, com
contagem dos cinco eventos originais. Cada auditoria segue seu prazo de 12 meses.

Core `060d8a0` e gate `bf563e0` publicados e confirmados. O gate aprovou 58 testes
distintos, sem skips, com 32 críticos e 26 complementares, 48 em PostgreSQL/HTTP e
dez de arquitetura. Ruff e formato cobriram 1.074 arquivos, mypy 1.012 e 131
dependências foram verificadas. Head 0061 em dev e teste, checagem do Alembic, API
fria com três HTTP 200, ajuda e status somente leitura de três CLIs e resolução fria
de 297 FKs passaram. A US47 convergiu em `5267dd6` e está fechada. D04, conservação
fiscal, reservas específicas, backups, frontend e IMP-018/G1 conservam seus escopos.
BASE-238, [contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-release-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us47t444--gate-complementar26112026).

### IMP-017 — incremento US48

Os dois históricos com assunção admitem outro membro autorizado. A notificação
continua dirigida ao destinatário original, cuja leitura válida pode habilitar a
retirada depois dos 180 dias sem espera adicional. A operação mantém os estados e
mínimos técnicos, três ou quatro testemunhas opacas e contagem original quatro ou
cinco. O prazo da auditoria continua de 12 meses por fato.

Core `6607c89` e gate `328d1bf` publicados e confirmados. O gate aprovou 43 testes
distintos em PostgreSQL/HTTP, sem skips, com 31 críticos e 12 complementares. As dez
provas de arquitetura da US47 foram reutilizadas sem recontagem. Ruff e formato
cobriram 1.077 arquivos, mypy 1.014 e 131 dependências foram verificadas. Head 0062 em
dev e teste, checagem do Alembic, API fria com três HTTP 200, ajuda e status somente
leitura das três CLIs e resolução fria de 297 FKs passaram. A US48 convergiu em `1720f9e`
e está fechada. D04, conservação fiscal, reservas específicas, backups externos,
frontend e IMP-018/G1 conservam seus escopos. BASE-240,
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-other-assumer-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us48t452--gate-complementar26112026).

### IMP-017 — incremento US49

Os três fluxos podem ter encaminhamento manual sem alvo e uma única notificação
real lida até a avaliação. A prova preserva os 180 dias da atividade de negócio.
Notificações adicionais bloqueiam conteúdo e cadastro, mesmo quando o fato de
auditoria manual continua canônico. Cada auditoria conserva os 12 meses do próprio
fato. O incremento usa os mínimos técnicos existentes.

Core `5e7c1ca` e gate `889c7c0` publicados e confirmados. O gate aprovou 58 testes
distintos em PostgreSQL/HTTP, sem skips, com 45 críticos e 13 complementares. Dez
provas de arquitetura da US47 foram reutilizadas sem recontagem. Ruff e formato
cobriram 1.080 arquivos, mypy 1.016 e 131 dependências foram verificadas. Head 0063
em dev e teste, checagem do Alembic, API fria com três HTTP 200, ajuda e status
somente leitura das três CLIs e resolução fria de 297 FKs passaram. A US49 convergiu em `8ac49de` e está fechada. D04, conservação fiscal, reservas específicas, backups
externos, frontend e IMP-018/G1 conservam seus escopos. BASE-242,
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-broadcast-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us49t460--gate-complementar26112026).

### IMP-017 — incremento US50

A única notificação interna original ainda `unread` pode sair junto ao conteúdo dos
três fluxos manuais terminais, após 180 dias da última atividade de negócio. A retirada
mantém o fato de não leitura. Notificações lidas conservam as regras anteriores, e
notificações extras, fontes incertas e impedimentos continuam protegidos. Os mínimos
técnicos, a retirada cadastral e os 12 meses por fato de auditoria permanecem.

Core `6f1b539` e gate `edf154b` publicados e confirmados. O gate aprovou 62 testes
distintos em PostgreSQL/HTTP, sem skips, com 46 críticos e 16 complementares. Dez
provas de arquitetura da US47 foram reutilizadas sem recontagem. Ruff e formato
cobriram 1.083 arquivos, mypy 1.018 e 131 dependências foram verificadas. Head 0064
em dev e teste, checagem do Alembic, API fria com três HTTP 200, ajuda e status
somente leitura das três CLIs e resolução fria de 297 FKs passaram. A US50 convergiu em `29e0811` e está fechada. D04, conservação fiscal, reservas específicas, backups
externos, frontend e IMP-018/G1 conservam seus escopos. BASE-244,
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-unread-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us50t468--gate-complementar26112026).

### IMP-017 — incremento US51

O retentor aceita um grupo comprovado de 2 a 100 notificações originais de um
encaminhamento manual sem alvo nos três fluxos terminais. O prazo de 180 dias
continua a partir da atividade de negócio. A prova cobre todos os avisos ligados
à conversa ou ao encaminhamento, com retirada indivisível. Aviso extra ou incerto
ou grupo acima de 100 protege o conjunto. A retirada cadastral e a auditoria
preservam a contagem de cada fato, mesmo com recibos por aviso.

Core `5a515f8` e gate `da76bd1` publicados e confirmados. Resultado final de 59
testes distintos, sem skips, com 49 PostgreSQL/HTTP e dez de arquitetura. Ruff e
formato cobriram 1.086 arquivos, mypy 1.020 e 131 dependências foram verificadas.
Head 0065 em dev e teste, checagem do Alembic, API fria com três HTTP 200, ajuda e
status somente leitura das três CLIs e resolução fria de 297 FKs passaram.
A US51 convergiu em `d3a146d` e está fechada. D04, conservação fiscal, reservas
específicas, backups externos, frontend e IMP-018/G1 conservam seus escopos.
BASE-246, [contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-notification-sets.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us51t476--gate-complementar26112026).

### IMP-017 — incremento US52

Grupos de 2 a 100 avisos de um encaminhamento manual sem alvo passam a admitir
avisos tardios comprovados, com pelo menos um original. Cada aviso tardio exige
mensagem recebida canônica processada em seu instante de criação. A devolução
encerra a janela no fluxo que retorna à IA. Impedimentos, cobertura integral,
provas terminais e prazos preservam as regras anteriores.

Core `b17660b` e gate `e0b7f9f` publicados e confirmados. Resultado final de 42
testes distintos em PostgreSQL/HTTP, sem skips, com 25 críticos e 17 complementares.
Dez provas de arquitetura da US51 foram reutilizadas sem recontagem. Ruff e formato
cobriram 1.089 arquivos, mypy 1.022 e 131 dependências foram verificadas. Head 0066
em dev e teste, checagem do Alembic, API fria com três HTTP 200, ajuda e status
somente leitura das três CLIs e resolução fria de 297 FKs passaram. A US52 convergiu em `4347fb7` e está fechada. D04, conservação fiscal, reservas específicas, backups,
frontend e IMP-018/G1 conservam seus escopos. BASE-248,
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-late-notification-sets.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us52t484--gate-complementar26112026).

### IMP-017 — incremento US53

A CLI de início explícito coordena os ciclos de conteúdo, cadastro e auditoria, com
cursores voláteis independentes, status somente leitura e transações dos retentores
existentes. O comando pode rodar uma rodada ou continuamente, sem alterar prazos,
autorização, impedimentos ou recibos. Purga física, execução automática e deploy
seguem fora do recorte.

Core `e2e7f30` e gate `8d65ad4` publicados e confirmados. Resultado de 40 testes
distintos, sem skips, com nove PostgreSQL/CLI/HTTP, 21 unitários de controle e dez
de arquitetura. Ruff e formato cobriram 1.094 arquivos, mypy 1.027 e 131 dependências
foram verificadas. Head 0066 em dev e teste, checagem do Alembic, API fria com três
HTTP 200, ajuda e status somente leitura das quatro CLIs e resolução fria de 297 FKs
passaram. A US53 convergiu em `f8c8322` e está fechada. D04, conservação fiscal,
reservas específicas, backups, frontend e IMP-018/G1 conservam seus escopos.
BASE-250, [contrato](../SDD/specs/017-data-lifecycle/contracts/coordinated-data-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us53t492--gate-complementar26112026).

### IMP-017 — incremento US54

O primeiro corte com encaminhamento admite histórico manual comprovado da abertura
ao fechamento final, com até 100 controles e 100 avisos. Assunções, transferências
com encaminhamento ativo e reaberturas em IA podem compor a cadeia. A prova exige
cobertura do epoch inteiro antes de aposentar chaves. A retirada cadastral preserva
testemunhas do próprio corte, e a transferência entra como 45º par de auditoria.

Core `031b782` e gate `1dbb47d` publicados e confirmados. Resultado de 88 testes
distintos, sem skips, com 78 de PostgreSQL/HTTP, manutenção e funções e dez de
arquitetura. Ruff e formato cobriram 1.097 arquivos, mypy 1.029 e 131 dependências
foram verificadas. Head 0067 em dev e teste, checagem do Alembic, API fria com três
HTTP 200, ajuda e status somente leitura das quatro CLIs e resolução fria de 297 FKs
passaram. A US54 convergiu em `2c015fa` e está fechada. D04, conservação fiscal,
reservas específicas, backups externos, frontend e IMP-018/G1 conservam seus escopos.
BASE-252, [contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-history-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us54t502--gate-complementar-proporcional-26112026).

### IMP-017 — incremento US55

Uma CLI de início explícito coordena retirada lógica de conhecimento e purga local
dos originais já autorizados. Os dois ciclos mantêm cursores independentes, os mesmos
critérios de elegibilidade e confirmação após commit. A purga física permanece
recuperável e a consulta de estado evita acesso aos arquivos. As CLIs individuais e
o coordenador da US53 permanecem disponíveis.

Core `2b488f2` e gate `5da645a` publicados e confirmados. Resultado final de 47
testes distintos, sem skips, com 24 unitários de controle, 13 integrações e dez de
arquitetura. Ruff e formato cobriram 1.102 arquivos, mypy 1.034 e 131 dependências
foram verificadas. Head 0067 em dev e teste, checagem do Alembic, API fria com três
HTTP 200, ajuda e status somente leitura das cinco CLIs e grafo frio de FKs
passaram. A US55 convergiu em `23fd76b` e está fechada. D04, conservação fiscal,
reservas específicas, backups externos, frontend e IMP-018/G1 mantêm seus escopos.
BASE-254, [contrato](../SDD/specs/017-data-lifecycle/contracts/coordinated-knowledge-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us55t510--gate-complementar-proporcional-26112026).

### IMP-017 — incremento US56

O retentor passa a compor cortes manuais completos da mesma conversa após reabertura
em IA e novo encaminhamento. Cada novo corte exige uma mensagem ou nota. A prova
cadastral identifica um epoch responsável por testemunha sem duplicar fatos. Os
180 dias de conteúdo e os 12 meses de auditoria por fato preservam os marcos vigentes.

Core `3ee2d40` e gate `593fb28` publicados e confirmados. Foram executados e aprovados
39 testes distintos, sem skips, com 38 críticos e um complementar. Dez provas de
arquitetura da US55 foram reutilizadas sem nova contagem. Ruff e formato cobriram
1.105 arquivos, mypy 1.036 e 131 dependências foram verificadas. Head 0068 em dev
e teste, checagem do Alembic, API fria com três HTTP 200, ajuda e status somente
leitura das cinco CLIs e resolução fria de FKs passaram. A US56 convergiu em `b50150d` e está fechada. D04, conservação fiscal, reservas específicas, backups externos,
frontend e IMP-018/G1 mantêm seus escopos. BASE-256,
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-history-cuts.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md).

### IMP-017 — incremento US57

Cortes posteriores podem retirar encaminhamento manual e avisos sem nova mensagem
quando há um primeiro corte positivo comprovado. A fonte inteira e um recibo
próprio são obrigatórios. A sequência pode repetir com revisão de controle avançada.
Os 180 dias de conteúdo, os 12 meses de auditoria e as demais proteções permanecem.

Core `89d5c2d` e gate `d2a91af` publicados e confirmados. Foram executados e aprovados
57 testes distintos, sem skips, com 19 unitários, 28 de PostgreSQL/HTTP e manutenção
e dez de arquitetura. Ruff e formato cobriram 1.109 arquivos, mypy 1.039 e 131
dependências foram verificadas. Head 0069 em dev e teste, checagem do Alembic, API
fria com três HTTP 200, ajuda e status somente leitura das cinco CLIs e resolução
fria de FKs passaram. A US57 convergiu em `3329844` e está fechada. D04, conservação
fiscal e financeira, reservas específicas, backups, cópias externas, frontend e
IMP-018/G1 mantêm seus escopos. BASE-258,
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-zero-message-cuts.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md).

### IMP-017 — incremento US58

Conversa fechada com turno pertinente cancelado pode ter conteúdo retirado após 180
dias quando toda a coorte tem prova de mudança de contexto, minimização nos dois
marcos de 30 dias, trabalho cancelado e ausência de efeitos. Turno, escopo de recibo,
cadastro, outbox técnica e replay permanecem. A FK do gatilho usa a identidade da
mensagem, e a preparação de nova captura exige a mensagem viva sob `READ COMMITTED`.

Core `bbed6eb` e gate `274828b` publicados e confirmados. Foram executados 43 testes
distintos, todos aprovados sem skips. Ruff e formato cobriram 1.129 arquivos, mypy
1.041 e 131 dependências foram verificadas. Head 0070 em dev e teste, checagem do
Alembic, API fria com três HTTP 200 e ajuda e status somente leitura das cinco CLIs
passaram. As FKs focais passaram, com lacunas de metadata global em dois imports
isolados. A US58 convergiu em `258d98f` e está fechada. D04, conservação fiscal e
financeira, reservas específicas, backups, cópias externas, frontend e IMP-018/G1
mantêm seus escopos. BASE-260,
[contrato](../SDD/specs/017-data-lifecycle/contracts/cancelled-turn-conversation-content.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us58t539--complemento-único-e-gate-26112026).

### IMP-017 — incremento US59

A retirada cadastral admite uma coorte inteira de turnos cancelados e minimizados,
sem efeitos, com conteúdo já retirado. O turno conserva a linha e os fatos técnicos
com conversa nula e escopo de oito campos. Holds liberados admitem replay do fato
original. O novo registro explícito de modelos corrige a completude das três
composições isoladas de agente, worker e retenção de turnos.

Core `c273ce2` e gate `c111846` publicados e confirmados. Foram executados e aprovados
42 testes distintos, sem skips. Ruff e formato cobriram 1.133 arquivos, mypy 1.044 e
131 dependências foram verificadas. Head 0071 em dev e teste, checagem do Alembic,
API fria com três HTTP 200 e cinco CLIs em ajuda e status somente leitura passaram.
Cada composição isolada resolveu 570 FKs em 87 tabelas. A US59 convergiu em `f62ebb2` e está fechada. D04, conservação fiscal e financeira, reservas específicas, backups,
cópias externas, frontend e IMP-018/G1 mantêm seus escopos. BASE-262,
[contrato](../SDD/specs/017-data-lifecycle/contracts/cancelled-turn-contact-erasure.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us59t549--complemento-único-e-gate-26112026).

### IMP-017 — incremento US60

Respostas automáticas de modelo, política e disponibilidade somente leitura podem
ter o conteúdo retirado após prova de entrega ou leitura, minimização e 180 dias
desde a atividade pertinente. Turno, recibos, cadastro e estado de entrega são
preservados. A consulta atual pode devolver esse estado sem reconstruir a mensagem.

Core `fb97501` e gate `87be706` publicados e confirmados. Foram aprovados 41 testes
distintos, sem skips. Ruff e formato cobriram 1.136 arquivos, mypy 1.046 e 131
dependências foram verificadas. Head 0072 em dev e teste, checagem do Alembic, API
fria com três HTTP 200, ajuda e status somente leitura das cinco CLIs e resolução
fria dos registros de FKs passaram. A US60 convergiu em `e935d46` e está fechada. D04,
conservação fiscal e financeira, reservas específicas, backups, cópias externas,
frontend, IMP-018/G1 e callback `To` após retirada cadastral mantêm seus escopos.
BASE-264, [contrato](../SDD/specs/017-data-lifecycle/contracts/agent-reply-conversation-content.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us60t559--gate-complementar-fechado).

### IMP-017 — incremento US61

Cancelamento antes do envio, rejeição definitiva e falha ou cancelamento por
callback podem fundamentar a retirada das duas mensagens e do despacho das
respostas automáticas elegíveis. Incerteza de envio protege o conjunto. O recibo
registra a ausência de SID quando o desfecho comprovado assim o exige, preservando
turno, cadastro e escopo.

O gate aprovou 36 testes distintos, sem skips, e confirmou o head 0073 em dev e
teste. A US61 convergiu em `6570248` e está fechada. D04, conservação fiscal
e financeira, reservas específicas, backups, cópias externas, frontend,
IMP-018/G1 e callback `To` após retirada cadastral mantêm seus limites.
BASE-266, [contrato](../SDD/specs/017-data-lifecycle/contracts/agent-reply-terminal-content.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us61t569--complemento-e-gate-fechado).

### IMP-017 — incremento US62

Três auditorias próprias de turnos opacos passam a usar a retenção existente
de 12 meses desde cada fato no calendário UTC. A retirada depende de cadastro
já retirado com prova completa e da ausência de impedimento sobre a auditoria.
D04, conservação fiscal e financeira, reservas específicas, backups, cópias
externas, frontend, IMP-018/G1 e callback `To` com SID após retirada cadastral
mantêm seus limites.
BASE-268, [contrato](../SDD/specs/017-data-lifecycle/contracts/opaque-turn-audit-retention.md) e
[verificação](../SDD/specs/017-data-lifecycle/verification.md#us62t578--gate-fechado-com-reutilização-proporcional).

### IMP-017 — incremento US63

O retentor cadastral cobre cancelamento antes do envio e rejeição definitiva
sem SID, após retirada de conteúdo e prova integral da coorte. A operação
preserva os registros técnicos e o replay sem envio. Os casos com SID e a
validação de `To` permanecem protegidos. BASE-270,
[contrato](../SDD/specs/017-data-lifecycle/contracts/no-sid-reply-erasure.md) e
[aceite do IMP-017](../SDD/specs/017-data-lifecycle/aceite-roadmap.md).
