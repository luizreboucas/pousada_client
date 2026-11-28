# Documentação do projeto

## Fontes oficiais

| Documento | Conteúdo |
| --- | --- |
| [REQUIREMENTS.md](REQUIREMENTS.md) | Comportamento funcional, requisitos RF, regras RN e PMV, fluxos, critérios CA e pendências DP. |
| [DESIGN.md](DESIGN.md) | Princípio de simplicidade, arquitetura aprovada, stack, contratos, módulos, transações, agentes, processamento, segurança e verificação. |
| [schemas.md](schemas.md) | Modelo lógico das tabelas, vínculos e garantias de armazenamento; migrations serão criadas por entrega. |
| [roadmap.md](roadmap.md) | Sequência de implementação do início ao fim, pacotes para o Spec Kit, dependências, critérios de conclusão e paralelismo entre frentes. |
| [SDD.md](SDD.md) | Ambiente e configuração do Spec Kit em `SDD/`, constitution e instruções de uso no Codex. |
| [DATA_POLICY.md](DATA_POLICY.md) | Política operacional de dados aprovada e retenções específicas pendentes. |
| [DECISIONS.md](DECISIONS.md) | Memória das decisões críticas e evidências dos incrementos autorizados. |
| [PRODUCT.md](PRODUCT.md) | Resumo do produto e direção de experiência, subordinado aos requisitos e ao design técnico. |

Requisitos funcionais são mantidos em REQUIREMENTS.md; decisões técnicas, em DESIGN.md; evolução do armazenamento, em schemas.md. O roadmap organiza a execução conforme essas fontes, sem substituí-las. Alterações relacionadas devem manter esses documentos consistentes. Recomendações e decisões pendentes são identificadas em cada documento.

## Demonstração e histórico

- [recepcao.html](recepcao.html): protótipo navegável com dados fictícios e integrações simuladas.
- [prototype/PROTOTYPE_BRIEF.md](prototype/PROTOTYPE_BRIEF.md): briefing da exploração visual.
- [prototype/TODO.md](prototype/TODO.md): revisão funcional histórica e pendências específicas da simulação.
- [prototype/OPEN_DESIGN_PROMPT.md](prototype/OPEN_DESIGN_PROMPT.md): prompt histórico usado na preparação da demonstração.

Os materiais históricos preservam o contexto do protótipo; não substituem o escopo atual. As fontes editáveis do HTML ficam na raiz e em `.impeccable/`, conforme o [README do repositório](../README.md).

O material inicial `desing_init.md` e a prévia temporária de pastas foram incorporados ao DESIGN.md e removidos após a validação. O protótipo e suas fontes foram preservados.
