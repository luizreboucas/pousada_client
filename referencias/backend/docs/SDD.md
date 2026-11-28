# Base SDD com GitHub Spec Kit

## Instalação e inicialização

Spec Kit 1.2.3 instalado no ambiente com uv. O projeto de governança foi inicializado na
pasta **`SDD/`**, em maiúsculas, usando a integração Codex em modo skills e scripts Bash.

Comandos executados a partir da raiz do repositório:

```sh
uv tool install specify-cli
specify init SDD --integration codex --integration-options='--skills' --script sh --non-interactive
```

O comando de inicialização já foi executado; os arquivos gerados estão versionados. Em um
novo ambiente, instalar a mesma versão do CLI sem reinicializar o projeto existente:

```sh
uv tool install specify-cli==1.2.3
```

## Organização

| Local | Responsabilidade |
| --- | --- |
| `SDD/.specify/` | Templates, scripts, workflow e configuração do Spec Kit. |
| `SDD/.agents/skills/` | Skills oficiais instaladas para o Codex. |
| [Constitution](../SDD/.specify/memory/constitution.md) | Princípios e governança do SDD, versão 4.0.0. |
| `SDD/specs/` | Destino padrão das futuras features, criado quando forem especificadas. |
| [docs/](README.md) | Requisitos, design, schemas e roadmap oficiais do produto. |
| Raiz do repositório | Destino da implementação futura do backend, conforme DESIGN.md. |

O Spec Kit reconhece `SDD/` como sua raiz, mas a aplicação continua na raiz do repositório.
Ao planejar uma feature dentro de `SDD/`, indicar que o código pertence a `../src/`, os testes
a `../tests/`, as migrations a `../migrations/` e as configurações de aplicação ao diretório
pai. Não mover ou duplicar a documentação para dentro do projeto SDD.

## Uso no Codex

Abrir o Codex no diretório `SDD/` para que ele descubra as skills instaladas. As instruções
do [AGENTS.md](../AGENTS.md) da raiz também se aplicam a esse diretório.

O primeiro fluxo, `$speckit-constitution`, é uma skill do agente: ele resolve o template e
escreve a constitution. Não é um subcomando de terminal chamado `specify constitution`.
Seu resultado é a constitution do projeto, mantendo os templates oficiais intactos.

Para a próxima etapa, selecionar um único pacote desbloqueado do [roadmap](roadmap.md).
Por exemplo, no chat do Codex aberto em `SDD/`:

```text
$speckit-specify Especifique apenas IMP-001 de ../docs/roadmap.md.
Leia ../docs/REQUIREMENTS.md, ../docs/DESIGN.md e ../docs/schemas.md.
A aplicação será implementada na raiz do repositório, um nível acima de SDD/.
Preserve a simplicidade, os limites e as decisões já aprovadas.
```

Antes de qualquer etapa, aplicar a skill
[pousada-implementation](../SDD/.agents/skills/pousada-implementation/SKILL.md):
um único agente executa o fluxo em sequência, sem subagentes ou frentes paralelas. Essa
regra também vale para novas skills; sugestões genéricas de paralelismo do Spec Kit não
se aplicam. Gerar tarefas ordenadas, sem novos marcadores `[P]`, e publicar cada etapa
verificada com commit e push normal em `main`, confirmando o remoto antes de avançar.

Depois, seguir as skills de planejamento, tarefas, verificação e implementação de acordo
com o recorte autorizado. A inicialização e a constitution não implementam IMP-001 nem
concluem nenhum pacote do roadmap.

O contexto da feature é local ao checkout e registrado em `.specify/feature.json` ou pela
opção suportada pela versão instalada. Trocar a branch não seleciona automaticamente uma
feature. Conferir o contexto selecionado antes de cada etapa, usando um checkout por vez.

Referência: [GitHub Spec Kit](https://github.com/github/spec-kit).
