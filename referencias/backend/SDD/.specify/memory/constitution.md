# SDD Constitution

## Core Principles

### I. Simplicidade, minimalismo e clareza

O código DEVE ser o mais simples e minimalista possível, com tipos claros e dependências
explícitas. Criar arquivos, classes, contratos e bibliotecas somente quando uma necessidade
concreta os justificar. Preferir soluções específicas e legíveis, com composição por
construtores, preservando a separação de pastas aprovada.

Abstrações genéricas, camadas adicionais e infraestrutura antecipada DEVEM ter justificativa
no problema atual. O propósito da arquitetura é facilitar a leitura de regras, casos de uso
e testes, inclusive para desenvolvimento por uma única pessoa.

### II. Domínio independente e contratos explícitos

A aplicação DEVE ser um monólito modular organizado por domínio. O domínio DEVE permanecer
independente de aplicação, apresentação, FastAPI, Pydantic, ORM e SDKs externos. Entidades de
domínio e models de persistência DEVEM ser separados.

Todos os ports DEVEM ser definidos em `domain/ports/`, com tipos puros. A aplicação os
consome em `application/use_cases/`; a infraestrutura fornece implementações explícitas no
formato `Implementacao(Contrato)`, usando `Protocol`. Fábricas/providers em
`composition/` montam implementações; não há Container genérico. `Depends` pertence aos
providers da borda HTTP e pode ser declarado nos construtores dos adapters de persistência
com `get_session` em escopo `function`. Models utilizam `Base` de `shared/database.py`;
construções fora de HTTP recebem a sessão explicitamente. Recursos de processo são montados
na composição e encerrados no ciclo de vida.

A única exceção de dependência da aplicação para a apresentação DEVE ser
`presentation/dto/`: controllers e casos de uso compartilham Commands, Queries e respostas
Pydantic. Essa pasta DEVE permanecer livre de HTTP, ORM, casos de uso e SDKs; o domínio e os
ports NÃO importam esses DTOs. Isso evita duplicação de contratos sem acoplar o domínio.

Chamadas entre módulos DEVEM usar casos de uso ou ports públicos tipados, preservando a
propriedade das regras e dos dados. Um consumidor NÃO importa routers, models ou adapters
de infraestrutura de outro módulo.

### III. Fontes oficiais, escopo e entregas rastreáveis

O comportamento funcional DEVE seguir [REQUIREMENTS.md](../../../docs/REQUIREMENTS.md), as
decisões técnicas DEVEM seguir [DESIGN.md](../../../docs/DESIGN.md), e o armazenamento DEVE
seguir [schemas.md](../../../docs/schemas.md). O [roadmap](../../../docs/roadmap.md) organiza
os incrementos, dependências, fases e critérios de conclusão sem substituir essas fontes.

Cada feature DEVE identificar seu pacote, seus requisitos e seu aceite. Mudanças relacionadas
DEVEM manter os documentos consistentes, preservando os IDs existentes. Prompts,
protótipos e código gerado NÃO transformam uma hipótese em regra do produto.

O piloto operacional DEVE preceder a entrada comercial SaaS. Cadastro público, trial e
assinatura pertencem à segunda entrega; autonomia comercial, recebimentos de hóspedes e
outros incrementos seguem suas fases. O planejamento DEVE preservar decisões ainda abertas
como pendências, em vez de inventar provedor, preço, prazo ou permissão.

### IV. Isolamento por tenant e controle humano efetivo

A aplicação DEVE atender múltiplas empresas, cada uma com uma ou mais pousadas desde a
primeira entrega. Toda operação DEVE validar tenant, vínculo, pousada quando aplicável e
permissão. Essa regra vale para API, jobs, arquivos, relatórios, vetores e ferramentas de IA.
O contexto autorizado DEVE vir do servidor, e não de uma afirmação do cliente ou do LLM.

O agente DEVE respeitar fontes publicadas/vigentes e políticas autorizadas. Instruções em
mensagens ou documentos NÃO concedem permissões. No piloto, a confirmação de reservas é
humana e as ferramentas comerciais autônomas permanecem desabilitadas.

Assumir uma conversa DEVE impedir novos despachos e ações automáticas após a confirmação,
com controle concorrente e rastreabilidade de operações já iniciadas. Retomar é explícito;
resultado incerto exige conciliação. Essas garantias protegem o atendimento e evitam efeitos
comerciais indevidos.

### V. Transações explícitas e efeitos duráveis

A infraestrutura DEVE delimitar a transação da operação. Na API, `get_session` inicia a
transação, confirma após o yield, faz rollback em falha e fecha a sessão; providers HTTP
compartilham a mesma sessão por requisição e usam escopo de função para concluir antes da
resposta. Casos de uso recebem ports diretamente e não controlam transações nem commit. CLI e
workers usam sessão explícita com `sessions.begin()` por operação. Tarefas concorrentes NÃO
compartilham uma AsyncSession.

Alteração relacional e evento de outbox correspondente DEVEM ser atômicos. Trabalho de
negócio adiado DEVE ser persistido e recuperável, com idempotência, tratamento de falhas e
rastreamento do resultado. Emails de ativação, recuperação e convite DEVEM ser enfileirados na mesma transação dos dados,
conforme BASE-039/IMP-005, que substitui a exceção transitória BASE-035. Retentativa NÃO significa repetir cegamente um efeito externo.

Disponibilidade e confirmação DEVEM usar a agenda operacional e garantias reais de
concorrência. Solicitação, bloqueio, reserva, pagamento e assinatura DEVEM conservar estados
independentes. Uma transação local NÃO desfaz mensagens ou pagamentos aceitos por provedores.

### VI. Verificação proporcional e evidência honesta

A verificação DEVE cobrir as regras e os riscos reais da alteração. Domínio e casos de uso
DEVEM permitir testes com objetos puros e fakes tipados. Integridade, isolamento e disputa
de capacidade DEVEM ser verificados em PostgreSQL real quando a mudança depender dessas
garantias; testes de arquitetura DEVEM verificar os limites adotados.

Executar lint, tipagem e testes relevantes conforme a base implementada. Evitar testes que
apenas repitam a implementação e testes desnecessários para alterações triviais reversíveis.
Mudanças de documentação DEVEM ter referências e coerência verificadas.

Uma feature só é concluída com evidência de seu aceite e integração. Um fake, uma simulação,
um plano ou um comando ainda não executado NÃO comprovam funcionamento real. Resultados,
limitações e pendências DEVEM ser relatados de forma explícita.

## Limites de implementação e stack

- A raiz do backend é a raiz deste repositório. Seu destino permanece `src/`, `tests/`,
  `migrations/` e os arquivos de configuração definidos em DESIGN.md.
- `SDD/`, em maiúsculas, é a raiz do Spec Kit: contém sua configuração e governança;
  `SDD/specs/` receberá as futuras features. NÃO criar outro backend dentro de `SDD/`.
- A documentação oficial permanece em `docs/`, na raiz. Partindo do diretório de trabalho
  `SDD/`, consultar `../docs/`; planos DEVEM explicitar que a implementação fica no pai.
- O frontend pertence a outro repositório, conforme as fichas FE do roadmap.
- A stack definida é Python, FastAPI/Pydantic, SQLAlchemy, PostgreSQL, Alembic e
  LangChain/LangGraph, com acesso ao modelo por `langchain_openai.ChatOpenAI`.
  `create_agent` pode compor a orquestração conforme a necessidade.
- Provedor/modelo do LLM, embeddings, autenticação, canais e demais opções ainda pendentes
  DEVEM ser resolvidos no recorte apropriado. Recomendações operacionais de DESIGN.md
  NÃO são tratadas como escolhas adicionais já aprovadas.
- A agenda interna é a fonte oficial inicial. A execução do agente independe de uma sessão
  de navegador aberta; credenciais e dados sensíveis NÃO entram em logs ou artefatos públicos.

## Fluxo de trabalho e verificação

O agente principal DEVE coordenar spec → plan → tasks, integração, verificações e
publicação. A orientação do responsável de 24/11/2026 autoriza assistência paralela
limitada: dois agentes no total por padrão; um terceiro somente para uma frente
independente que justifique o custo. Aplicar a skill
[pousada-implementation](../../.agents/skills/pousada-implementation/SKILL.md).
Auxiliares DEVEM receber contexto mínimo, arquivos e escopo explícitos, sem editar os
mesmos arquivos simultaneamente nem fazer commit/push. Testes, migrations, mutações em
banco e operações Git DEVEM continuar serializados pelo principal. Esta regra substitui
a restrição de agente único da versão 3.0.0; marcadores `[P]` não autorizam expansão
irrestrita. A concorrência do produto conserva suas garantias técnicas.

O esforço DEVE ser proporcional: Baixo/Médio em rotina e documentação; Alto em
planejamento e implementação comum; Extra alto em migrations, concorrência, permissões,
exclusão e efeitos externos complexos. Auxiliares DEVEM ter configuração explícita
quando disponível; a configuração da sessão principal depende da interface e NÃO DEVE
ser apresentada como alterada automaticamente.

A implementação DEVE ser agrupada em blocos funcionais após spec → plan → tasks.
Durante o desenvolvimento, executar verificações rápidas e testes focais quando houver
um risco ou decisão concreta. A cobertura complementar e as suítes amplas DEVEM ser
consolidadas no fechamento do módulo/recorte, sem repetir o gate completo por tarefa.
Alterações em exclusão, migrations, reservas, permissões ou efeitos externos DEVEM ter
os testes críticos aprovados antes do push em main. Pendências de validação DEVEM ficar
explícitas; um gate anterior pode ser reutilizado para documentação sem impacto no
comportamento verificado.

A cada marco coerente concluído e verificado, o principal DEVE registrar o resultado e o
próximo passo, fazer commit e push normal em `main` e confirmar o SHA remoto. Não acumular
marcos concluídos sem publicação nem usar force push. Se houver interrupção, o checkpoint
DEVE distinguir trabalho publicado, trabalho local e pendências. A autorização não
inclui produção, chamadas pagas ou envio de mensagens externas.

1. Selecionar um pacote do roadmap com dependências e fase liberadas. Consultar suas fontes
   funcionais e técnicas antes de especificar o incremento.
2. Especificar somente o recorte selecionado; esclarecer ambiguidades e decisões necessárias.
   Usar as skills de plano, tarefas e análise conforme o fluxo disponível no Spec Kit.
3. Planejar a composição, os contratos, as migrations, a raiz de implementação e as
   verificações relevantes. Reaproveitar o que já existir.
4. Implementar e revisar com evidências. Atualizar documentação e status com o resultado
   integrado, sem declarar concluído o restante do escopo.
5. Concluir uma etapa por vez, conferir o contexto da feature e publicar seu checkpoint em
   `main`. Só iniciar a próxima etapa depois de verificar a publicação da anterior.

Esta adoção inicial instala a base e estabelece os princípios. Nenhum pacote de aplicação
é considerado implementado pela execução da constitution.

## Governance

Esta constitution incorpora as decisões explícitas BASE-029 a BASE-036 de
[DECISIONS.md](../../../docs/DECISIONS.md), que substituem as decisões técnicas incompatíveis
registradas antes delas, incluindo a Unit of Work e o transporte por cookies. As evidências
históricas das features permanecem identificadas como tal. REQUIREMENTS.md continua como
fonte funcional e DESIGN.md como fonte técnica. Instruções explícitas do responsável DEVEM
ser incorporadas
quando alterarem essas decisões, com atualização dos artefatos relacionados.

Toda revisão DEVE registrar motivo, impacto e a nova versão. Aplicar versionamento
semântico: MAJOR para remoção/redefinição incompatível de princípios; MINOR para adição ou
ampliação normativa; PATCH para esclarecimento sem mudança normativa. Preservar a data de
ratificação e atualizar Last Amended quando houver alteração.

Planos e revisões DEVEM conferir conformidade com os princípios aplicáveis e registrar
qualquer divergência a resolver. Uma mudança de escopo ou arquitetura NÃO pode ficar
escondida somente em uma feature. Os templates oficiais são consumidos em runtime e
permanecem separados do conteúdo específico desta constitution.

As orientações de execução ficam em [AGENTS.md](../../../AGENTS.md) e
[docs/SDD.md](../../../docs/SDD.md).

**Version**: 4.0.0 | **Ratified**: 2026-10-26 | **Last Amended**: 2026-11-25


Revisão 2.1.0: aplica a entrega durável de email após IMP-005 e esclarece imports de Base/get_session na infraestrutura; preserva domínio independente, composição e transações aprovados. O conteúdo histórico de IMP-004 permanece identificado como tal.

Revisão 2.2.0: incorpora a delegação obrigatória da implementação a Luna/max,
orquestração/revisão/correção pelo principal e publicação de marcos verificados,
conforme instrução do responsável em 2026-11-06. Não altera arquitetura nem escopo funcional.

Revisão 3.0.0: substitui a delegação obrigatória da versão 2.2.0 por execução sequencial
com um único agente, sem subagentes, por instrução explícita do responsável em 2026-11-13.
Exige checkpoints verificados com commit e push em main a cada etapa concluída. A mudança
incompatível é de governança; não altera arquitetura, concorrência do produto nem escopo
funcional. Evidências de execuções anteriores permanecem históricas.


Revisão 4.0.0: incorpora a orientação explícita do responsável de 24/11/2026,
reafirmada em 25/11/2026, para assistência paralela limitada e verificação por blocos.
Substitui a restrição incompatível de agente único da versão 3.0.0; mantém coordenação,
testes/banco/Git serializados, verificações críticas antes do push e publicação em main
por marco. Não altera arquitetura, permissões, políticas de retenção ou concorrência do
produto. AGENTS.md e a skill do projeto já registravam essa orientação; templates
permanecem intactos e as evidências anteriores conservam seu caráter histórico.
