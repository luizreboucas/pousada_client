# Instruções do projeto

## Fontes oficiais

- `docs/REQUIREMENTS.md`: comportamento funcional e critérios de aceite.
- `docs/DESIGN.md`: arquitetura, contratos e decisões técnicas.
- `docs/schemas.md`: modelo lógico de armazenamento.
- `docs/roadmap.md`: pacotes, dependências, fases e critérios de conclusão.

Preservar as decisões aprovadas nesses documentos. O código deve ser o mais simples e
minimalista possível, com tipos claros e dependências explícitas. Recomendações e decisões
pendentes continuam identificadas nas fontes; uma feature não as transforma em fatos.

## Criação e reconstituição de agregados

Agregados principais expõem factories de classe explícitas e tipadas: `create(...)`
para criação válida e `reconstitute(...)` para reconstruir o estado persistido. As
invariantes pertencem ao domínio e são compartilhadas pelos dois caminhos; reconstrução
preserva IDs, datas e estado, sem novos efeitos, UUIDs ou horários. Não introduzir base
genérica de entidades, `**kwargs` ou dependência do ORM no domínio.

Casos de uso criam agregados por `create(...)`. Mappers da infraestrutura convertem
SQLAlchemy para tipos puros e chamam `reconstitute(...)` em seu `to_domain`. O padrão
BASE-076 está aplicado às24 entidades nucleares existentes e vale para novos agregados.
Transições de estado existentes podem usar `replace(current, ...)`, mantendo invariantes;
`reconstitute` é uma entrada de restauração, não uma operação de atualização do caso de uso.
Incluir novos agregados principais no mapa de `tests/architecture/test_lifecycle.py`.

## Apresentação e erros

Apresentação de negócio fica dentro de cada módulo; HTTP técnico comum fica em
`shared/presentation/`. Não criar `src/pousada/presentation/`. A composição e as fábricas
ficam em `composition/`; providers HTTP registram dependências na borda.

Retornos HTTP de sucesso usam `JSONResponse`/`Response` nativos do FastAPI. DTOs públicos
continuam tipando os dados e documentando o OpenAPI; construir o DTO antes de serializá-lo.
Não criar envelopes genéricos SuccessResponse/ApiResponse nem DTOs técnicos de health/erro.

Erros de entidades ficam no `domain/errors.py` do módulo, derivados de DomainError;
erros de operação ficam em `application/errors.py`, derivados de UseCaseError. As bases
comuns ficam nas respectivas camadas de shared. Domínio e aplicação não importam HTTP;
a apresentação traduz os erros esperados para HTTPException.

## Spec Kit e raízes de trabalho

O Spec Kit está inicializado em `SDD/`, com esse nome em maiúsculas. As skills do Codex ficam
em `SDD/.agents/skills/`. Para executar o fluxo, usar `SDD/` como diretório de trabalho e ler
a skill correspondente antes de aplicá-la. A constitution fica em
`SDD/.specify/memory/constitution.md`.

`SDD/` contém a governança e as futuras especificações das features. A raiz da aplicação é
a raiz deste repositório, um nível acima de `SDD/`: o código futuro ficará em `src/`, os
testes em `tests/` e as migrations em `migrations/`, conforme DESIGN.md. Não criar outro
backend dentro de `SDD/`.

A documentação oficial permanece em `docs/` na raiz. Partindo de `SDD/`, consultá-la em
`../docs/`. Os planos de feature devem indicar explicitamente a raiz de implementação.
O frontend continua em outro projeto/repositório.

## Escopo e verificação

Antes de especificar, planejar ou implementar, ler e aplicar
`SDD/.agents/skills/pousada-implementation/SKILL.md`. A orientação mais recente do
responsável autoriza trabalho paralelo limitado: dois agentes no total por padrão;
um terceiro somente quando houver uma frente independente que justifique o custo.
O agente principal coordena spec→plan→tasks, integração, verificações e publicação.
Auxiliares recebem contexto mínimo e escopo explícito; não alteram os mesmos arquivos
nem fazem commit/push. Testes, migrations, alterações em banco e operações Git continuam
serializados pelo principal. Esta orientação substitui a restrição anterior de agente
único; sugestões genéricas de paralelismo não autorizam expansão irrestrita.

Executar um pacote do roadmap por vez, liberado por suas dependências e fase. Preservar o
estado de pacotes ainda não implementados. A cada etapa ou marco coerente concluído e
verificado, registrar resultado e próximo passo, fazer commit e push normal em `main` e
confirmar o remoto antes de avançar. Essa publicação já está autorizada pelo responsável.
Se houver interrupção, distinguir o que foi publicado, o que está local e o que falta.

A continuidade entre recortes já foi autorizada. Fechar um recorte ou um grupo de recortes
não é, por si só, condição para encerrar o turno. Selecionar o próximo escopo elegível e
prosseguir, preservando Spec Kit e publicação por marco. Interromper somente por decisão
indispensável ainda sem definição, bloqueio real, cancelamento do responsável ou esgotamento
do escopo autorizado; não pedir nova autorização para continuar trabalho já autorizado.

Executar as verificações relevantes e disponíveis para a alteração. Registrar comandos,
resultados e limitações sem apresentar uma simulação como integração real. As instruções
de operação do SDD estão em `docs/SDD.md`.

## Critério de conclusão de cada pacote

Antes de implementar, relacionar cada entrega a um critério de aceite do pacote no
roadmap. Uma descoberta nova só prolonga o módulo se impedir esse aceite ou revelar
um risco concreto para o piloto. Registrar a evidência e o impacto que justificam
o trabalho. Registrar as demais descobertas para priorização. Na convergência,
confrontar cada critério com o comportamento entregue e as evidências disponíveis.

## Cadência de validação — orientação do responsável em 24/11/2026

Agrupar implementação em blocos funcionais seguindo spec → plan → tasks. Durante o
desenvolvimento, executar apenas verificações rápidas proporcionais às alterações e
testes focais quando necessários para uma decisão ou risco concreto. Adiar a criação
da cobertura complementar e as suítes amplas para o fechamento do módulo/recorte;
não repetir suítes grandes a cada tarefa. Um gate completo aprovado pode ser reutilizado
para documentação e alterações sem impacto no comportamento já verificado.

Manter commits/push normais em main por marco coerente,com checkpoint distinguindo código
implementado,verificação rápida e validação ampla pendente. Pendência de teste não pode
ser apresentada como aceite concluído ou produção validada. Alterações em exclusão,
reservas,permissões ou efeitos externos exigem os testes críticos antes do push em main.
Suítes amplas permanecem concentradas no fechamento. Esta orientação prevalece sobre
verificação por tarefa dos templates;testes e mutações compartilhadas são serializados.

## Esforço e custo dos agentes

Usar Baixo/Médio em documentação,checkpoints,operaçõesGit e tarefas simples;Alto em
especificação,planejamento e implementação comum;Extra alto em migrations,concorrência,
permissões,exclusão e efeitos externos complexos. Convergência/diagnóstico usam Alto,
elevando somente quando necessário. Não criar agentes para tarefas triviais nem replicar
histórico inteiro. Modelo/esforço dos auxiliares são configurados explicitamente quando
a ferramenta permite;a configuração da sessão principal depende da interface e não deve
ser apresentada como alterada automaticamente. Registrar verificação e limitações reais.
