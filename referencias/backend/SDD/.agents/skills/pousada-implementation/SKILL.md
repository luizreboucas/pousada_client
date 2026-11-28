---
name: pousada-implementation
description: Executar o fluxo Spec Kit com implementação em blocos, assistência paralela limitada, verificação proporcional e checkpoints publicados em main.
---

# Execução coordenada da pousada

A orientação mais recente do responsável substitui a restrição anterior de agente único.

- Usar dois agentes no total por padrão;um terceiro somente para frente independente
  que justifique o custo. Principal coordena Spec Kit,integração,verificação e publicação.
  Auxiliares recebem contexto mínimo e fronteira explícita de arquivos;nenhum auxiliar
  faz commit/push ou disputa os arquivos da outra frente.
- Serializar testes,migrations,mutações em banco e operaçõesGit pelo principal. Leituras
  e implementação em arquivos independentes podem ocorrer em paralelo. Não confundir
  concorrência dos agentes com concorrência do produto,que conserva locks/invariantes.
- Aplicar esforço proporcional:Baixo/Médio para rotina,Alto para planejamento/código comum,
  Extra alto para mudanças críticas e dificuldades concretas. Configurar auxiliares
  explicitamente;configuração do principal depende da interface,sem troca presumida.
- Ler skills Spec Kit emSDD/ e manter spec→plan→tasks antescódigo. Preservar dependências;
  marcadores históricos não autorizam paralelismo sem fronteiras e coordenação.
- Consultar as fontes oficiais e o código existente. Implementar na raiz do backend,
  um nível acima de `SDD/`; preservar o pacote, suas dependências e decisões pendentes.
  Revisar domínio e ports antes de implementar consumidores.
- Por orientação do responsável em 24/11/2026,priorizar implementação em blocos funcionais.
  Durante desenvolvimento,usar verificações rápidas proporcionais e testes focais apenas
  quando uma decisão ou risco concreto exigir. Criar cobertura complementar e executar
  suítes amplas no fechamento do módulo/recorte,sem repetir gates grandes a cada tarefa.
  Rever invariantes/autorização/camadas e registrar validação pendente honestamente nos
  checkpoints. Reutilizar gate aprovado para documentação sem impacto comportamental.
  Exclusão,migrations,permissões,reservas e efeitos externos precisam dos testes críticos
  antes de publicar código emmain;gate amplo continua no fechamento.
- Registrar comandos, resultados, limitações e tarefas realmente concluídas. Executar
  `speckit-converge` após a primeira implementação, resolver lacunas e repetir até convergir.
  Não apresentar fakes como integração nem um recorte como pacote inteiro.
- A cada etapa ou marco coerente concluído e verificado, atualizar o checkpoint, fazer
  commit e push normal em `main` e confirmar o SHA remoto antes da etapa seguinte.
  A publicação já está autorizada; não acumular etapas prontas sem push, usar force push,
  publicar segredos ou incluir alterações alheias. A autorização não inclui deploy em
  produção, efeitos pagos ou mensagens externas.
- A continuidade já autorizada atravessa o fechamento dos recortes. Não encerrar o turno
  apenas por concluir um ou vários incrementos: selecionar o próximo elegível e executar
  Spec Kit. Parar só por decisão essencial sem base, bloqueio real, cancelamento ou escopo
  autorizado esgotado. Não pedir novamente autorização nem prometer execução em background.
- Manter no checkpoint o último resultado publicado, evidências, eventuais alterações
  locais e o próximo passo concreto. Prosseguir autonomamente com base nas fontes e no
  escopo autorizado. Se houver interrupção ou bloqueio real, preservar esse estado sem
  inventar verificação nem prometer execução após o fim da sessão.

A execução sequencial do desenvolvimento não elimina as garantias de concorrência do
produto: transações, locks e testes de disputa continuam conforme DESIGN.md e a constitution.
