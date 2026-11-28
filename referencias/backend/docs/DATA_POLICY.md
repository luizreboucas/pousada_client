# Política operacional de dados do piloto — D-06 / DP-015

Aprovada pelo responsável em **16/11/2026**, com inclusão do gestor no ponto de suporte.
Registro da decisão:BASE-147 em [DECISIONS.md](DECISIONS.md). A aprovação define o produto;
não comprova implementação,uso com dados reais ou validação jurídica dos prazos.
Em **27/11/2026**, o responsável definiu a regra provisória de conservação e aprovou dois casos de descarte para o piloto. [Registro da decisão](DECISIONS.md#decisões-de-27112026-para-a-imp-017).

## 1. Acesso temporário de suporte

- Proprietário **ou gestor** pode conceder e revogar acesso a pessoa identificada da
  equipe de suporte. Administrador global não recebe acesso automático a dados.
- Concessão por até **2 horas**,com pousada e dados necessários indicados explicitamente.
  Renovação exige nova autorização;revogação tem efeito imediato em novas consultas.
- Somente leitura;sem exportação em massa,alterações ou acesso a credenciais/segredos.
- Auditar concessão,consultas,revogação e autoria. Auditoria não copia texto integral de
  mensagens,documentos ou credenciais. Concessão não substitui autenticação do operador.

## 2. Exportação

- Somente proprietário atual,com nova confirmação de identidade,pode solicitar/baixar.
- ZIP com CSV/JSON e arquivos originais da empresa,incluindo cadastros,conversas,
  documentos e reservas. Credenciais,segredos e dados de outra empresa ficam excluídos.
- Disponibilizar em até **7 dias**;download autenticado. Cada link dura até **24 horas**;
  arquivo exportado é eliminado após **7 dias** de sua disponibilização.
- Suspensão comercial preserva esse acesso do proprietário,salvo impedimento de
  segurança ou legal documentado. Não cria acesso humano geral durante suspensão.

## 3. Encerramento

- Exigir tratamento humano das reservas futuras e pendências antes da confirmação.
  Solicitar encerramento não cancela reserva nem assinatura e não apaga dados.
- Confirmado pelo proprietário,parar novas automações e iniciar **30 dias de carência**.
  Nesse período,o proprietário pode exportar ou desistir do encerramento.
- Após a carência,concluir exclusão operacional em até **7 dias**,preservando somente
  registros sujeitos a retenção específica. Não inventar esses prazos específicos.
- Cancelamento comercial,suspensão administrativa,encerramento e exclusão são operações
  distintas. Efeitos externos já aceitos conservam seu estado e precisam de conciliação.

## 4. Retenção durante a operação

| Categoria | Prazo/gatilho aprovado |
| --- | --- |
| Contatos,conversas,notas e anexos | **180 dias** após última atividade ou conclusão da reserva associada,o que ocorrer depois. |
| Documentos/conhecimento | Enquanto vigentes;retirada revoga elegibilidade imediatamente e conteúdo retirado é eliminado em até **30 dias**. |
| Textos/snapshots das execuções de IA | **30 dias**. |
| Registros de acesso à aplicação | **6 meses**,com validação da obrigação aplicável antes do lançamento. |
| Auditoria de ações relevantes | **12 meses**,sem conteúdo integral das conversas. |
| Backups | Rotação máxima de **30 dias**. |

O cronograma de encerramento prevalece sobre esses prazos,respeitadas retenções específicas.
Para execuções/auditoria,o gatilho é o instante de registro do fato;meses são períodos de
calendário. Não considerar custo desconhecido como zero nem descartar recibos de operação
em trânsito de modo que um retry possa repetir efeito externo. Dados mínimos de segurança/
deduplicação precisam de desenho próprio,sem conservar o conteúdo pessoal por conveniência.

## 5. Exclusão e anonimização

- Descarte automático ao vencer prazo,com registro de resultado e recuperação de falhas.
- Cobrir arquivos,mensagens,textos extraídos,vetores,snapshots e cópias usadas pela IA.
  Revogar elegibilidade antes de limpar armazenamento externo. Soft delete não comprova
  eliminação física;trocar nomes mantendo vínculo reversível não comprova anonimização.
- Restauração de backup reaplica exclusões. Fornecedores/cópias externas precisam de
  contrato e verificação antes de declarar eliminação concluída.
- Manter apenas estatísticas agregadas efetivamente anônimas após descarte permitido.
- Exceção por disputa/retenção tem motivo,responsável,escopo limitado e data de revisão;
  não justifica conservar indiscriminadamente todos os dados da empresa.
- Identidade global usada em outra empresa não é apagada pelo encerramento de um tenant.

## Aplicação ao piloto

- **Aviso tardio do WhatsApp.** Depois de retirar o telefone, se o envio já estiver encerrado, validar a assinatura do provedor e a correspondência do identificador de mensagem (SID) com o recibo daquele envio na mesma conta e conexão da pousada. Se ambos conferirem, acusar recebimento e encerrar o processamento. O aviso não altera o estado, não recupera o telefone, não recria contato e não gera mensagem. Um SID desconhecido, divergente ou pertencente a outra conexão não satisfaz essa regra.
- **Fonte operacional.** A fonte escolhida para a prova é a [FAQ de regras da casa, v1](../SDD/specs/017-data-lifecycle/faq-regras-da-casa-v1.txt). É material de demonstração sem dados de hóspedes ou reservas. No ciclo de encerramento, identificar o documento e a versão publicados na pousada para verificar a retirada do original, do texto extraído e dos vetores.
- **Fiscal, financeiro e reservas.** Preservar integralmente os registros e documentos dessas três categorias, inclusive após o encerramento da pousada. A regra vigora até nova decisão. Os demais dados operacionais continuam sujeitos aos prazos próprios.

## Pendências e implementação

1. **Decisão futura de conservação.** Com orientação da contabilidade ou do jurídico, definir as categorias detalhadas, os prazos e os respectivos marcos iniciais. Até essa decisão, o resultado esperado para os registros fiscais, financeiros e de reservas é a preservação. O aceite do piloto deve verificar esse resultado.
2. Validar a obrigação aplicável aos registros de acesso antes do lançamento;6 meses é
   o parâmetro operacional aprovado,não uma conclusão jurídica verificada nesta sessão.
3. Backup/restauração e contas/cópias reais de fornecedores exigem implementação e prova
   operacional em IMP-018;nenhuma simulação comprova essas integrações.

A execução segue spec→plan→tasks→implement→converge por recorte,com assistência paralela
limitada e publicação emmain conforme AGENTS.md/constitution4.0.0. Testes,banco eGit são
serializados pelo principal.
Já implementados:comprovantes0026, cadastro/concessões/leitor de perfil comercial0027 e
exportação privada0028 pelo proprietário reautenticado, com cópias de7dias e limpeza
recuperável apenas dessas cópias. Suporte0029 acrescenta categoria explícita para um
cadastro de tipo de recurso/recurso/serviço da pousada, com auditoria antes do conteúdo
e sem ampliar grants de perfil. Suporte0030acrescenta solicitação/reserva individual,
com itens/condições atuais e sem fonte bruta de termos. Categorias independentes,
auditoria antes do conteúdo. Suporte0031 acrescenta versão individual de documento com
pousada explícita: texto manual e dados de negócio, sem originais, extração ou campos
internos. Versões globais e documentos excluídos são negados. Suporte0032 acrescenta
canal individual com pousada explícita e diagnóstico da última conexão no ambiente da
aplicação,sem referência de segredo/configuração privada ou consulta ao fornecedor.
Canais globais são negados. Suporte0033 acrescenta conversa e mensagem individuais,
com vínculo de pousada confirmado pelo dono do canal antes do texto. Body/nota/legenda
permitidos; mídia somente índice/tipo, sem referência privada/download/expansão. Não
concede lista/history/intervenção/envio. As seis categorias conferem também a versão
autenticada após espera e após leitura;novo login pode usar o mesmo grant ainda válido.
O proprietário já consulta relatório preparatório de encerramento com nove sinais atuais
porcontratos dos donos:reservas/solicitações,mensagens e execuções. Somente leitura,sem
quitação/certificação de ausência de toda obrigação,novo pedido,carência ou interrupção
de automações. Confirmação futura exige verificações próprias;relatório não é passe.
O fluxo próprio US12 já confirma encerramento após senha e checagens atuais, registra
recibo imutável e inicia `closing`/carência de 30 dias. Desistência reautenticada antes do
fim restaura acesso com barreira contra intenções antigas. A exportação da carência exige
recibo ativo e respeita holds; os prazos de cópia e download continuam os mesmos.
GateUS1–13(anterioràUS14):2596 sem skips emPostgreSQL/Chroma reais,head0034/check aprovado.
O vencimento resulta em `awaiting_disposal`, sem executar descarte. Suporte a outros dados,
retenção das demais categorias e descarte de negócio ainda exigem implementação e evidência. Comprovantes `awaiting_policy` são legado do primeiro recorte;aprovação não
executa pedidos. Nenhuma operação real/deploy é liberada pela contagem de testes locais.


US13 acrescenta consulta preparatória dos prazos de IA, exclusiva do proprietário de empresa
ativa/habilitada. Entradas e resultados possuem marcos próprios;seis indicadores por dono
observam idade e execuções antigas ainda não resolvidas. Prazo de30dias inclusivo não
reconcilia timeout/resultado incerto. Nenhum conteúdo cruza a fronteira ou é alterado;
relatório não afirma cópias existentes,conformidade ou autorização de descarte. A execução
para simulações terminais está implementada emUS14 com recibos mínimos/impedimentos;
atendimentos automáticos estão implementados emUS15;demais categorias exigem contratos próprios.

US14 implementa o processo de remoção operacional de simulações terminais:30dias por
entrada/resultado,recibo mínimo semconteúdo/hash,holds individuais confiáveis e liberação
explícita. Revisão atrasada continua protegendo;conteúdo vencido cessa na API mesmoheld.
CLI/processo precisa ser iniciado/supervisionado pelo operador;não foi implantado aqui.
Uso,originais de negócio e demais execuções permanecem;SQLatual não certifica backup/
fornecedor/eliminação forense. Gate2732sem skips/0035check emPGChroma reais,BASE171.


US15 implementa a mesma política de30dias nas cópias internas de atendimentos automáticos,
com marcos independentes,recibo mínimo e impedimentos próprios. Turnos não resolvidos ou
efeitos sem comprovação técnica conservam armazenamento;resultado vencido não é divulgado.
Mensagens,anexos,solicitações,reservas,configurações,conhecimento e uso originais permanecem.
Gate2889/zero skips/head0036check,BASE174;US15concluída/convergida.
O processo separado precisa ser iniciado/supervisionado pelo operador e não foi implantado
em produção. Demais categorias,backup/fornecedor e conservação fiscal específica continuam
pendentes;nenhuma mudança dos prazos aprovados decorre deste recorte.


US16 acrescenta observação preparatória de conhecimento inteiro retirado,seis sinais
semconteúdo/efeito com prova temporal confiável ouunknown. Gate109provas distintas e
convergência limpa,BASE176. Não remove fontes/chunks/arquivos nem altera política ou
certifica eliminação. US17 implementa a execução operacional limitada descrita abaixo.

US17 implementa retenção operacional de documento inteiro manual archived/deleted após
30 dias inclusivos da prova durável de retirada, limitada a 100 versões sem arquivo.
Recibos mínimos e chaves sem conteúdo/hash preservam identidade, datas e deduplicação;
holds individuais exigem administração local confiável e liberação explícita. Revisão
atrasada ou responsável desabilitado conserva proteção. Fontes/capturas de IA, referências
compartilhadas, retries e limpeza incerta bloqueiam; upload e complexidade não suportada
permanecem armazenados. Manifesto SQL residual só é removível com a prova local completa
R62 dos escritores e da limpeza atual. Não se elimina outra categoria para forçar aceite.

O processo `python -m pousada.knowledge_retention run` exige início e supervisão do
operador; não foi implantado em produção. Usa transação por documento, recibos/chaves e
auditoria atômicos, barreira de leitura e proteção contra eventos/restauração antigos.
Administração expõe metadados; contagens só após COMMIT. US16 conserva observação por
recibo e exportação exclui tabelas administrativas. Uso, outbox, auditoria, operações
compartilhadas, arquivos físicos e cópias ZIP/prazos próprios são preservados.

Implementação e aceites integrados estão registrados em
[verification.md](../SDD/specs/017-data-lifecycle/verification.md), BASE-178; convergência
US17 limpa. O recorte aplica a política existente sem novo prazo jurídico e não
certifica fornecedor, WAL, backups, conservação fiscal ou conclusão integral017/018G1.
Demais retentores e conservação específica continuam pendentes.

US18 implementa consulta preparatória exclusiva do proprietário atual sobre conversas,
concluída/convergida com gate86 sem skips (BASE-180). O prazo aprovado de
180 dias é observado por mensagens, notas internas e fatos duráveis de controle; cache
ou updated_at não substitui prova. Fatos ausentes, futuros ou incoerentes conservam o
tempo desconhecido. A atividade da inbox pode preceder a criação da conversa.

Os nove sinais são agregados independentes. Contexto canônico de reserva direto/indireto
é observado pelo dono; sem marcador operacional de conclusão na base atual, qualquer
contexto permanece desconhecido, mesmo cancelled ou após checkout previsto. `activity_due`
não afirma o prazo completo da política vencido nem autoriza descarte. Origem registrada
não verifica bytes existentes; a consulta não lê nomes, texto, anexos ou arquivos.

Nenhuma retenção/exclusão de conversas por 180 dias está implementada por este relatório.
Contatos, conversas, notas, anexos, originais e ZIPs/prazos próprios são preservados. Sem
escrita, auditoria, fila, fornecedor ou novo prazo jurídico; conservação fiscal e conclusão
integral017/018G1 continuam pendentes. Ver
[contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-retention-readiness.md) e
[evidências](../SDD/specs/017-data-lifecycle/verification.md).


US19 concluída/convergida,gate123sem skips,implementa retenção operacional limitada
da auditoria canônica de suporte após
12 meses de calendário UTC desde o fato, inclusivos e com ajuste do dia no fim do mês.
Em US19, só oito ações support_grant coerentes com grant da empresa, JSON/atores/tempos originais,
grant terminado e ausência de hold ativo permitem remoção. Fontes desconhecidas ou
incoerentes permanecem. O pipeline apaga somente esses AuditEvents; grants, operadores,
negócio, auditoria global/reservas, outbox, originais físicos e ZIPs são preservados.

Recibo conserva somente id/tenant_id/occurred_at/recorded_at/removed_at; ledger global
conserva UUID/retired para impedir restauração/reuso entre empresas/categorias. Nenhum
texto, hash, ator original ou details é recopiado. Holds guardam metadados controlados,
responsável e revisão; revisão vencida não libera, release explícito é irreversível.
Não há expurgo de recibos/holds/ledger neste recorte nem novo prazo jurídico para eles.
Hold/release têm auditoria administrativa própria; a remoção usa o próprio recibo como
evidência, sem criar outra cópia de auditoria expirada.

CLI local depende de início e supervisão do operador; não foi implantado processo em
produção. SQL atômico/guardas não comprovam eliminação em WAL/backups/disco/fornecedor ou
restaurações. Gate/convergência são registrados em verification.md; implementação não
conclui integral017/018/G1 ou define conservação fiscal. Ver BASE-182 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/support-audit-retention.md).

US20 aplica o mesmo prazo aprovado de 12 meses de calendário UTC aos audits de criação e
liberação de impedimento de suporte, categoria support_audit_retention. Prazo inclusivo
é contado de occurred_at do próprio audit; liberação posterior do parent hold não
reinicia prazo. Somente parent explicitamente liberado permite remoção, com prova
canônica de tenant/ID/operador/tempo e sem hold próprio ativo. Revisão vencida não libera.

Parent hold e todos os recibos permanecem como metadados operacionais; nenhuma fonte
original ausente é reconstruída. Canonicalidade e prontidão separadas permitem proteção
do audit antes de liberar o parent, preservando recibo anterior à liberação. Não é
necessário apagar fontes ou resolver uma cadeia recursiva para comprovar a condição.
Recibo continua nos mesmos cinco campos, sem texto/hash/ator/ação; ledger global mantém
UUID/retired e não recebe categoria. Não há novo prazo de expurgo de metadados.

US20 amplia a seleção de oito para dez pares exatos sem nova tabela/CLI/rota ou descarte
de grants, negócio, operadores, auditoria global/reservas, outbox, originais ou ZIPs.
US20 concluída/convergida, gate82 sem skips em verification.md. IMP-017/018/G1 continuam
parciais, sem deploy ou prova de destruição de WAL/backups/fornecedor. BASE-184 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/support-hold-audit-retention.md).

US21 aplica os12meses aprovados aos dois fatos de início/fim da limpeza de cópia exportada
(tenant_export_artifact/export_purge_started e export_purged), somente com ArtifactPURGED
confirmado até avaliação e semholdpróprio ativo. Prazo desde própriooccurred_at, inclusivo/
calendárioUTC/clamped;confirmação tardia não reinicia. TTLda cópiaZIP continua7dias.

Canonicalidade do início permite PURGING para proteção/recibo prévio; prontidão exige
confirmação operacional. FalhaI/O,claim perdido ou rollback pós-delete não autorizam
retenção sóporque arquivo sumiu;outboxACK não substitui confirmação. Não exige JobEXPIRED,
artifactatual ou watchdog terminado. Revisão vencida não liberahold. Preserva Artifact/
Job/tokens/todosoutbox/.sealed/holds/recibos, semexpurgo novo de metadados operacionais.

Executor consulta sóprovas SQL,no mesmo cicloCLI/ledger/recibo5campos;semI/Odearquivo/
fornecedor nem nova limpeza/publicação. Demais dados/originais e cópias com prazos próprios
permanecem. US21 concluída/convergida,gate121 sem skips. IMP017/018G1 continuamparciais;
semdeploy,conservaçãofiscal oucertificaçãoWAL/backups/fornecedor. BASE186 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/export-cleanup-audit-retention.md).


## US22 — proteção durante leitura de originais

Sem alteração da política BASE147. A limpeza da cópia ZIP aguarda o término efetivo das
leituras desse builder;cancelamento/timeout não significam término de thread. A selagem
nega novos builders/leitores daquela chave. Preserva todos os originais e não constitui
prova de quiescência de outros consumidores ou de restauração externa.

US23 implementa proteção durável dos originais para novas admissões do fluxo atualizado.
Ela permanece após falha, reinício, cancelamento ou término do pedido; apenas a
confirmação PURGED da própria cópia libera suas referências, atomicamente. Não possui
prazo de expiração e não altera a política BASE147 nem os prazos existentes. Gate
proporcional aprovado;convergência US23 concluída. Versões antigas e demais leitores
continuam exigindo protocolos próprios antes de futuro descarte de File; ausência de
leases não autoriza descarte. Fiscal/documentos específicos, backup/provedor e conclusão
017/018G1 permanecem pendentes. Nenhum File é apagado por este recorte. BASE190 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/export-original-uses.md).


## US24 — reconhecer conclusão da leitura

Leitura comum local só reconhece cancelamento/timeout após I/O efetivamente encerrar.
Não entrega bytes à chamada cancelada;timeout cooperativo pode aguardar esse término.
Sem alteração BASE147,prazos/autorizações oudescarteFile. Evidência de término não é prova
de ausência de outros leitores,admissão/exclusão ou cobertura de versões antigas. BASE192.

## US25 — revogação física local sem descarte

A implementação coordena leituras e escritas locais por origem. Revogação interna fecha
novas leituras/gravações antes de aguardar o fim físico das anteriores, sem apagar o
payload; marker persistido não é confirmação de drenagem. Essa capacidade não está
montada em rota, composição, CLI ou worker. Exclusão comum continua não terminal, com
regravação permitida para chave não revogada. Gate126 aprovado e convergência concluída.

BASE147 e prazos permanecem. Nenhum Filepurge ou autorização de descarte é criado.
Registro SQL tardio, corrida is_tracked→delete do reconciler, staging legado, conteúdo
já em RAM/parser/resposta e versões antigas continuam fora da garantia; ela não prova
eliminação de backups/provedor ou conclusão017/018G1. BASE194 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-access-fence.md).

## US26 — cadastro concorrente e coleta de órfãos

A coordenação dos três cadastros de File e do coletor existente conserva exclusão por
chave na mesma transação PostgreSQL READ COMMITTED até COMMIT/rollback. Uploads humanos
revalidam contexto/permissões e Clock após esperar; o cadastro recebido relê File.
O coletor observa a versão e identidade física antes da consulta de cadastro e só
remove o mesmo objeto antigo, sob exclusão e com nova conferência de carência.

Toda tentativa de put muda versão privada, inclusive retry que encontra os mesmos
bytes/inode/mtime. Isso impede unlink tardio de uma observação anterior quando a conexão
do coletor foi perdida e um escritor confirmou o cadastro depois. A versão é UUID
opaco de coordenação, sem conteúdo de negócio. Não há SQL sob flock. A CLI, a carência
default de24h, os limites e os contratos de upload/compensação permanecem.

Código publicado com gate123distintos aprovado e zero skips, incluindo55 testes críticos;
convergência478a0b0 e fechamento US26 concluídos. BASE147 não muda: não há política,
prazo, DDL ou Filepurge novo. A remoção continua limitada a órfãos físicos sem registro
no protocolo suportado. SQL arbitrário, restauração, versões antigas, conteúdo já em
RAM/parser/resposta e cópias externas não são certificados; não conclui017/018G1.
BASE196 e [contrato](../SDD/specs/017-data-lifecycle/contracts/file-mutation-coordination.md).

## US27 — admitir novos vínculos a arquivos disponíveis

Novos vínculos de logo, mídia, versão de documento e anexo passam a exigir File atual
READY, sem deleted_at, da mesma empresa e com finalidade compatível, sob lock até o fim
da transação. Ponteiros inalterados e NULL preservam as regras anteriores, sem correção
retroativa. Essa admissão é complementada em US28 pela proteção contra mudança de File
já referenciado; futuro descarte continua dependendo dos contratos próprios de cada origem.

Código a6bcd80 publicado com42 provas críticas distintas aprovadas e zero skips; gate85 aprovado,sem skips;
convergência57b426f/fechamento US27 concluídos. BASE147 e prazos preservados, sem Filepurge,
revogação, nova API ou validação de provedor. Não certifica referências preexistentes,
payload, restauração, versões antigas, conteúdo em RAM ou eliminação de cópias externas;
fiscal/documentos específicos e017/018G1 seguem pendentes. BASE198 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-reference-admission.md).

## US28 — conservar arquivo enquanto houver vínculo de negócio

A implementação nega mudança de disponibilidade, descritores ou finalidade de File com
vínculo de logo, mídia, versão de documento ou anexo, inclusive em estado arquivado ou
terminal. A conferência considera referências atuais sob lock de File; dados legados
não são corrigidos e a legitimidade de remover um vínculo depende do fluxo de sua origem.

Código5817518 publicado,93 provas críticas distintas aprovadas e zero skips; gate final,
convergência25e066a e fechamento US28 concluídos. BASE147/prazos permanecem, sem Filepurge, revogação,
política nova ou operação de produção. A proteção de leases exclusivas de exportação
não foi ampliada para finalidade isoladamente. Conteúdo já copiado, versões antigas,
restauração, fiscal/backups/provedor e017/018G1 continuam fora da garantia. BASE200 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/file-business-references.md).

## US29 — acesso atual antes de devolver download privado

Após ler e verificar os bytes, o download privado reavalia contexto/permissões e File;
acesso revogado ou descritor alterado nega conteúdo. Papéis ainda permitidos e logos
válidos conservam o resultado. A leitura HTTP usa visão READ COMMITTED antes do JWT;
upload, metadados e demais leitores não são alterados.

Código8f69bc1 publicado,20 provas HTTP/PG/filesystem reais aprovadas e zero skips; gate66aprovado/zero skips;
convergênciaeaff854/fechamento US29 concluídos. BASE147 e prazos preservados, sem Filepurge,
revoker ou política nova. JWT exp/auth_version não são rechecados após I/O; não há
garantia de revogação até o último byte nem controle de cópias do cliente. Não certifica
eliminação fiscal/backup/provedor ou conclusão017/018G1. BASE202 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/private-file-revalidation.md).

## US30 — descarte da auditoria canônica do catálogo

O executor existente passa a remover, após12 meses de calendário desde o próprio fato,
auditoria canônica de criação, alteração e arquivamento de tipos de recurso, recursos,
serviços e mídias comerciais. São12 pares adicionais,24 no total; cadastro ainda ativo
não posterga esse prazo. Formato, autoria, empresa e cronologia precisam ser coerentes;
dados desconhecidos permanecem. Edições posteriores não exigem que status/arquivo
históricos coincidam com os atuais. Holds, recibos e proteção contra restauração continuam.

Implementação8f5da05 e gate8a46155 publicados,146 provas distintas aprovadas e zero skips;
convergência93b6987 e fechamento US30 concluídos. BASE147 e prazos preservados, mesma CLI. Somente esses
AuditEvents são removidos: cadastros, preços, políticas, reservas, arquivos e demais
categorias permanecem. Não há Filepurge, novo prazo fiscal ou certificação de produção,
backup/provedor ou conclusão017/018G1. BASE204 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/catalog-audit-retention.md).

## US31 — auditoria de preços e políticas

O mesmo executor de12 meses passa a abranger criação, alteração e arquivamento de regras
de preço e políticas: seis pares novos,30 no total. O prazo conta do próprio fato canônico,
mesmo com cadastro ativo. Alvo histórico de preço precisa ainda existir na mesma empresa/
propriedade, sem coincidir com o alvo atual; valores históricos válidos não são substituídos
pelos atuais. Formatos desconhecidos/conversões inválidas e holds preservam o evento.

Código1d51a67 e gateda0d04b publicados,171 provas distintas aprovadas e zero skips;
convergência1e2db86 e fechamento US31 concluídos. BASE147 e prazos preservados. Somente auditoria é
removida; preços, textos de políticas, reservas, arquivos e cópias externas permanecem.
Não há Filepurge, novo prazo fiscal, produção ou conclusão integral017/018G1. BASE206 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/pricing-audit-retention.md).

## US32 — execução dos180dias para conteúdo estritamente elegível

Implementada retirada de textos recebidos/notas internas e da cópia payload/hash da inbox
em conversas fechadas, após180dias inclusivos de última atividade comprovada por mensagens
e fatos de controle. Não basta idade do cache ou ausência de conversation_id na reserva:
solicitações/reservas pelo contato também protegem. Anexos, saídas, handoffs, notificações,
capturas de IA, trabalho incerto e exportação ativa impedem o descarte deste subconjunto.

Retirada e recibo são atômicos; identidades mínimas impedem replay sem conservar conteúdo
ou hash original. Contatos e raiz reutilizável permanecem, com sequência crescente para
conteúdo novo. Holds conservam história e revisão vencida não libera. CLI operacional
exige início e supervisão, sem HTTP novo ou agendamento/deploy automático.

Core `aeab9d7` e gate `a45d0f8` publicados. Foram aprovadas 195 provas distintas, sem
skips. Convergência US32 `b9d1699` concluída. BASE-208 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-content-retention.md).

## US33 — retenção de anexos recebidos e limpeza de originais locais

A implementação aplica os 180 dias da BASE-147 às conversas fechadas com última
atividade comprovada e de 1 a 10 posições de mídia recebida por mensagem. Cada anexo
deve estar `READY` e ligado exclusivamente a um arquivo de origem comprovada, com o
evento de download concluído. Contexto de reserva, inclusive pelo contato, referências
compartilhadas, leases, exportação ativa, holds, downloads pendentes ou incertos,
saídas, handoffs, notificações e capturas preservam o conteúdo.

A retirada de mensagens, anexos e conteúdo da inbox, o registro por epoch e a desativação
dos arquivos confirmam juntos. Um hold colocado depois desse commit protege conteúdo
futuro. A limpeza já autorizada continua recuperável. A etapa física revoga a chave,
aguarda o fim do I/O admitido e elimina o payload e os temporários atribuíveis à chave.
Depois do I/O, outra transação remove o descritor do `File`, incluindo nome e hash, e
registra a conclusão. Os recibos conservam apenas identidades técnicas e datas. Enquanto
a limpeza está pendente, o descritor desativado fica inacessível e é omitido em novas
exportações.

Arquivos ativos, legados sem origem comprovada, anexos de saída, mídia comercial,
logos e originais de conhecimento seguem seus ciclos próprios. Contatos e reservas são
preservados. ZIPs `READY` mantêm o prazo de 7 dias. A garantia local abrange a chave e
seus temporários atribuíveis. Temporários legados sem atribuição, cópias em memória,
transmissões, backups e cópias do provedor ficam fora dessa prova. O operador inicia a
retirada e a limpeza pelas CLIs de conversa e de originais. Este incremento tem gate
de 235 testes aprovado e convergência concluída em `fcf3b44`. BASE-210 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/attachment-original-retention.md).

## US34 — retenção da auditoria administrativa de canais

O executor de auditoria passa a incluir os eventos canônicos de criação de canal,
configuração de conexão e desconexão. São três pares adicionais, 33 no total, com o
prazo já aprovado de 12 meses de calendário em UTC a partir de `occurred_at`, mesmo
quando o canal continua ativo ou foi reconfigurado. Autoria e vínculo histórico entre
canal, conexão, ambiente e versão precisam ser comprovados. O fechamento implícito da
conexão predecessora durante a configuração é tratado como parte da configuração.
Um evento cuja distinção entre configuração e desconexão seja ambígua é preservado.

Holds, recibos e proteção contra restauração continuam aplicáveis. O descarte alcança
os eventos de auditoria elegíveis. Canais, conexões, segredos, mensagens e demais dados
de negócio são preservados. A execução usa a CLI existente, iniciada pelo operador.
Gate de 173 testes aprovado, sem skips ou avisos. A convergência US34 foi concluída em `d00dbc1` e o
IMP-017 permanece parcial. BASE-212 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/channel-audit-retention.md).

## US35 — retenção de textos enviados por humanos com entrega comprovada

A implementação aplica os 180 dias já aprovados a textos enviados por humanos em
conversas fechadas, com envio processado e entrega ou leitura comprovada por callback
canônico. A aceitação pelo SDK, por si só, é insuficiente. O prazo parte da última
atividade individual comprovada, incluindo conclusão do envio e processamento dos
callbacks. Reserva ou solicitação, inclusive pelo contato, captura, hold, exportação
ativa, handoff, notificação, automação, mídia de saída e fontes incertas preservam o
conteúdo.

O corpo e a impressão digital do texto são removidos com a confirmação do recibo
técnico. O recibo mantém os vínculos mínimos de deduplicação e o instante original
do despacho, sem texto, hash de conteúdo, telefone ou nome. Os callbacks existentes
estritamente técnicos, com sete campos e hash do envelope canônico, seguem a
deduplicação própria e permanecem sem endereço no payload. Replays válidos não geram
novo efeito. A retirada é operada pela CLI de conversas e preserva os contratos de
originais locais da US33 para conversas elegíveis com mídia recebida.

O incremento US35 preservou os contatos e as reservas. Conservação fiscal, backups e
cópias do provedor continuam pendentes. O gate aprovou 195 testes distintos, sem skips, com aviso
preexistente do `BasicAuth` do SDK Twilio. A convergência da US35 foi concluída em `df4cbe2` e o
IMP-017 permanece parcial. BASE-214 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/human-dispatch-retention.md).

## US36 — retirada cadastral de contatos estritamente elegíveis

A implementação aplica os 180 dias já aprovados a um contato com uma única identidade
e uma única conversa fechada, com todo o conteúdo retirado e epochs concluídos. O
prazo conta da última atividade individual comprovada e independe da data da retirada
de conteúdo. No recorte inicial, reservas e solicitações, inclusive pelo contato, capturas, holds ativos
mesmo com revisão vencida, exportação ativa, handoffs, notificações, recibos e intenções
de arquivo ou despacho e referências desconhecidas impedem a retirada.

A transação remove contato, identidade e conversa, incluindo nome, telefone e IDs
previsíveis derivados do telefone. O recibo final guarda uma âncora UUID v4 opaca, datas
e contagens técnicas. Os três IDs de origem ficam nulos ao concluir a transação. O
registro de identidades opacas reserva UUIDs v4 aposentados sem vínculo com o recibo.
Fatos de auditoria conservam ator, ação, data, motivo e o prazo de 12 meses. Apenas o
campo de sujeito comprovado pode apontar para a nova âncora. Holds liberados e outros
recibos técnicos elegíveis preservam sua evidência sob a âncora.

O operador pode consultar contagens sem mutação ou iniciar uma rodada explícita pela
CLI de contatos. Recibos concluídos são consultados por empresa. Novas exportações
omitem o conjunto removido. ZIPs `READY` mantêm o prazo próprio de 7 dias. Backups,
cópias do provedor, em memória, em trânsito ou já entregues permanecem fora da prova
local. Conservação fiscal e o ciclo completo do IMP-017 seguem pendentes. O gate
aprovou 293 testes distintos, sem skips. A convergência da US36 foi concluída em `1940ce0`.
BASE-216 e [contrato](../SDD/specs/017-data-lifecycle/contracts/contact-erasure.md).

## US37 — retenção da auditoria operacional de conversas

O executor passa a cobrir 42 pares de categoria e ação. Os nove novos pares incluem
início, assunção, liberação, fechamento e reabertura da conversa, retirada de conteúdo,
criação e liberação de impedimento de conteúdo e atualização da política de conversa.
O prazo vigente de 12 meses de calendário em UTC conta desde `occurred_at`. O descarte
atinge apenas o evento de auditoria elegível e seus detalhes. Conversas, políticas e
demais fontes de negócio seguem seus ciclos próprios.

O evento precisa de testemunha histórica compatível, mesmo que a conversa tenha mudado
ou que o ator hoje esteja desabilitado. Em atualizações de política, a versão atual
precisa comprovar a versão, o modo, o autor e o instante. Dados desconhecidos, JSON
original com chaves duplicadas, versões de política sem prova e referências opacas
da US36 sem fonte suficiente preservam o evento.

Impedimento ativo sobre a auditoria protege mesmo com revisão vencida. Para retirar
auditorias de criação ou liberação de um impedimento de conteúdo, o impedimento de
origem precisa estar expressamente liberado. A liberação permite nova avaliação pelo aniversário original,
sem reiniciar o prazo. O operador usa a CLI existente. O gate aprovou 192 testes
distintos, sem skips. A convergência da US37 foi concluída em `4803095` e o IMP-017 permanece parcial.
BASE-218 e [contrato](../SDD/specs/017-data-lifecycle/contracts/conversation-audit-retention.md).

## US38 — retirada cadastral após purga comprovada de originais recebidos

A retirada cadastral de um contato com uma única identidade e uma única conversa
fechada pode incluir originais recebidos quando todos têm prova terminal de purga
pela US33. Os 180 dias contam da última atividade individual comprovada, sem período
adicional a partir da purga. Não há nova leitura ou exclusão física nessa etapa.
Original pendente, data futura, referência desconhecida, contexto de reserva,
evidência de despacho e impedimentos anteriores preservam o conjunto. Hold ativo
continua a proteger mesmo com revisão vencida.

Os recibos técnicos do original passam a apontar para a âncora opaca pelo epoch.
O prazo de 12 meses e os fatos da auditoria de purga são preservados. Quando o evento
é comprovado, apenas a referência à conversa nos detalhes passa a apontar para a
âncora. As CLIs de contatos e originais conservam a operação explícita. ZIPs prontos
seguem seu prazo de 7 dias. Backups, fornecedor e cópias externas ficam fora da prova
local. Gate de 165 testes aprovado, sem skips. A convergência da US38 foi concluída em `c335701`
e o IMP-017 permanece parcial. BASE-220 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/purged-original-contact-erasure.md).

## US39 — retenção da auditoria de purga de originais

O executor de auditoria inclui o evento canônico de purga concluída de um original
recebido, totalizando 43 pares. Os 12 meses de calendário em UTC contam desde
`occurred_at`, que deve coincidir com o instante comprovado da purga. A fonte pode
ser uma conversa viva ou um epoch opaco com retirada cadastral comprovada.

Impedimentos ativos, inclusive com revisão vencida, e prova desconhecida ou ambígua
preservam o evento. A liberação de um impedimento e a retirada cadastral posterior
mantêm o aniversário original. Um recibo de auditoria registrado antes da retirada
cadastral continua válido. Para excluir o evento quando a fonte é opaca, a retirada
cadastral precisa estar concluída no instante da avaliação corrente.

A retirada remove apenas o evento de auditoria elegível e seus detalhes. Os recibos
dos originais, as chaves técnicas, os registros de retirada cadastral e a purga física
seguem seus contratos. O operador usa a CLI já existente. O gate aprovou 113 testes
distintos, sem skips. A convergência da US39 foi concluída em `0814b6b` e o IMP-017 permanece parcial.
BASE-222 e [contrato](../SDD/specs/017-data-lifecycle/contracts/original-purge-audit-retention.md).

## US40 — retirada de conhecimento carregado e do original local

A retirada de conhecimento por upload abrange um documento integralmente arquivado ou
excluído, com exatamente uma versão v1 `READY`, sem publicação ativa, e um original
exclusivo de conhecimento. O prazo de 30 dias conta do registro durável da retirada
integral. A prova exige que a limpeza vetorial tenha terminado. Holds, capturas,
leases de exportação, referências compartilhadas e fontes ou trabalhos incertos
preservam o documento e o original.

A operação confirma primeiro a retirada lógica do conteúdo e a desativação do original.
O processo físico explícito limpa o arquivo local e os temporários atribuíveis fora da
transação SQL. Depois, confirma a exclusão dos metadados restantes e o horário da purga
em uma única transação. O status distingue retirada lógica de purga física confirmada.
Novas exportações excluem originais marcados. ZIPs prontos seguem seu prazo de sete dias.
Backups e cópias externas ou do provedor ficam fora da prova local. O gate aprovou
222 testes distintos, sem skips. A convergência da US40 foi concluída em `bba9c70` e o IMP-017
permanece parcial. BASE-224 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-original-retention.md).

## US41 — retirada de versões de metadados do mesmo original

A política de 30 dias para conhecimento carregado passa a abranger um documento
integralmente retirado com 2 a 100 versões `READY`, da v1 à vN, todas vinculadas ao
mesmo original exclusivo. O prazo conta do registro durável da retirada integral.
A prova exige histórico completo de publicação, substituição e limpeza. Versões
faltantes, múltiplos arquivos, fontes incertas, holds, capturas, leases e referências
compartilhadas preservam o conjunto.

A retirada lógica confirma as chaves de todas as versões e remove o conjunto na
mesma transação. A etapa física continua a limpar um único original local pela CLI
existente. Cópias ZIP prontas seguem o prazo de sete dias. Provedor, backups, cópias
externas e conservação fiscal seguem fora desta prova. O gate aprovou 89 testes
distintos, sem skips. A convergência da US41 foi concluída em `e953e3e` e o IMP-017 permanece parcial.
BASE-226 e [contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-metadata-original-retention.md).

## US42 — retirada de todos os originais exclusivos de um documento

A política vigente de 30 dias abrange um documento de upload integralmente retirado
com vários originais exclusivos. O prazo conta do marco durável da retirada integral.
Todas as versões, origens e etapas de publicação, substituição e limpeza precisam ser
comprovadas. Compartilhamento, holds ativos, capturas, leases ou fontes incertas
preservam o documento inteiro.

A retirada lógica confirma todas as versões, origens e desativações na mesma
transação. A limpeza física posterior é recuperável por arquivo. Um arquivo pode
estar purgado enquanto outros do mesmo documento continuam pendentes. O fim de uma
varredura reinicia os cursores. A confirmação de purga requer o registro de conclusão
de cada arquivo.

ZIPs prontos preservam o prazo próprio de sete dias. Backups, cópias externas e dados
do provedor ficam fora da prova local. Conservação fiscal e categorias específicas de
reserva seguem pendentes. O gate aprovou 110 testes distintos, sem skips. A
US42 convergiu em `c041a70` e está fechada; o IMP-017 permanece parcial.
BASE-228 e [contrato](../SDD/specs/017-data-lifecycle/contracts/knowledge-multi-original-retention.md).

## US43 — retirada de cópias de encaminhamento manual resolvido

Os 180 dias da conversa aplicam-se a um único encaminhamento manual dirigido e a
sua única notificação interna, lida até o fechamento. A conversa começa em modo IA
e fecha diretamente após o encaminhamento ou depois da assunção pelo destinatário.
Transferência, reabertura, outros controles, notificação não lida a tempo ou ausência
de prova preservam as cópias. A leitura da notificação integra a prova do fluxo e
segue o prazo da conversa, sem prazo autônomo.

A retirada no mesmo epoch remove motivo e resumo do encaminhamento, a notificação
e a cópia de motivo livre no evento. Preserva evento, fatos, atores e destinatário,
auditoria e cadastro. Reserva ou solicitação, inclusive pelo contato, capturas,
holds mesmo com revisão vencida, exportação ativa e efeitos incertos mantêm as
proteções anteriores. A prova exige a auditoria do encaminhamento manual. Nesse
recorte, o cadastro foi preservado e a retirada de conteúdo exigia seu próprio epoch.

A operação usa a CLI de conteúdo existente. O gate aprovou 85 testes distintos,
sem skips. A US43 convergiu em `1fba59a` e está fechada e o IMP-017 permanece
parcial. BASE-230 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-content-retention.md).

## US44 — retirada cadastral após encaminhamento manual já retirado

A retirada cadastral pode abranger contato, identidade e conversa quando o único
impedimento restante é um encaminhamento dos dois fluxos comprovados da US43, com
recibo terminal e conteúdo já retirado. Os 180 dias continuam a contar da última
atividade comprovada da conversa. A limpeza técnica do encaminhamento não reinicia
o prazo. Reservas e solicitações, capturas, exportações ativas, despachos, holds e
origens incertas preservam o cadastro.

O operador inicia a retirada pela CLI cadastral existente. Os fatos técnicos de dois
eventos no fluxo direto, ou três com assunção, permanecem vinculados ao epoch opaco.
A prova de elegibilidade com cadastro vivo exige a auditoria do encaminhamento. Sua
referência de sujeito pode ser remapeada e os detalhes originais e identidades da
equipe são preservados. Após a retirada, a prova técnica independe da conversa e da
auditoria disponíveis ou do papel atual da equipe. Novas exportações omitem eventos
opacos. Cópias de exportação já prontas e backups mantêm seus ciclos próprios.

O gate aprovou 93 testes distintos, sem skips. A US44 convergiu em `ef5899d` e está fechada e o IMP-017 permanece parcial. BASE-232 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-contact-erasure.md).

## US45 — retenção de auditoria após encaminhamento e cadastro retirados

O executor aplica os 12 meses de calendário em UTC desde `occurred_at` a cada fato
comprovado de encaminhamento manual e às auditorias opacas de assunção e fechamento
dos dois fluxos da US44. O encaminhamento manual é o 44º par. Os ramos vivos de
assunção e fechamento mantêm as regras anteriores.

Uma auditoria manual comprovada já admite hold antes da leitura da notificação, do
fechamento ou do recibo de conteúdo. A exclusão exige retirada cadastral completa.
Holds ativos, mesmo com revisão vencida, e fontes incertas protegem o evento. A
liberação e a retirada cadastral posterior preservam o aniversário original. Recibos
e holds anteriores podem ser revalidados pela evidência opaca completa atual.

A retirada atinge o evento de auditoria elegível, preservando as testemunhas
técnicas, recibos, chaves e fatos cadastrais opacos. O gate aprovou 71 testes
distintos na base SQL. Com a correção de autoridade T431 são88provas distintas,
sem skips. A US45 convergiu em `150b939` e está fechada; o IMP-017 permanece parcial. BASE-234 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-audit-retention.md).

## US46 — retenção com notificação dirigida lida após o fechamento

Nos dois fluxos manuais dirigidos da US43, a única notificação interna pode ser lida
após o fechamento, desde que a leitura esteja comprovada até a avaliação. Enquanto
está não lida, a conversa permanece protegida. Se a primeira leitura válida ocorrer
depois dos 180 dias da última atividade de negócio, a próxima avaliação pode retirar
as cópias sem espera adicional. A leitura mantém a data de atividade da conversa e
segue a política vigente, sem prazo próprio de notificação.

Holds, reservas, capturas, exportação ativa, despachos, fontes incertas, automação e
notificações extras continuam impedindo a retirada. O mesmo epoch remove mensagens,
cópia da inbox, encaminhamento, notificação e motivo livre do evento, preservando
fatos e mínimos técnicos. A retirada cadastral posterior da US44 continua explícita.
Os 12 meses da auditoria da US45 continuam a contar do fato original.

O gate aprovou 41 testes distintos, sem skips.  A US46 convergiu em `d5084a5` e está fechada e o IMP-017 permanece parcial. BASE-236 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-late-read-retention.md).

## US47 — retenção após devolução do atendimento à IA e fechamento

O prazo de 180 dias da atividade de negócio abrange o fluxo manual dirigido que o
destinatário assume, um operador autorizado devolve à IA e, depois, um operador
autorizado encerra. A devolução resolve o encaminhamento. A única notificação
dirigida precisa estar lida até a avaliação, inclusive quando a leitura ocorre
depois do fechamento. Holds, reservas, capturas, exportação, efeitos pendentes e
origens incertas mantêm a proteção.

A retirada de conteúdo mantém sua transação e seus mínimos técnicos. Na retirada
cadastral posterior, os quatro fatos de encaminhamento, assunção, devolução e
fechamento são preservados sob o epoch opaco. Os 12 meses de cada auditoria contam
do próprio fato. A auditoria de devolução pode já ter sido retirada legitimamente
antes do cadastro. A auditoria manual de encaminhamento permanece protegida até a
retirada cadastral completa.

O gate aprovou 58 testes distintos, sem skips. A US47 convergiu em `5267dd6` e está fechada e o IMP-017 permanece parcial. BASE-238 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-release-retention.md).

## US48 — retenção quando outro membro autorizado assume a conversa

Nos dois fluxos com assunção, a retirada pode abranger o encaminhamento manual
dirigido mesmo quando outro membro autorizado assume antes do fechamento humano ou
da devolução à IA e do fechamento. A notificação única continua sob autoridade do
destinatário original. A assunção conserva esse vínculo e as permissões de leitura.

Se o destinatário original ler depois dos 180 dias, a próxima avaliação pode retirar
o conteúdo sem espera adicional quando as demais provas são satisfeitas. O prazo
continua a contar da atividade de negócio. A retirada cadastral posterior conserva
três ou quatro testemunhas opacas e a contagem dos quatro ou cinco eventos originais.
Os 12 meses de auditoria continuam a contar do próprio fato. Holds, reservas,
capturas, exportações, trabalho pendente e fontes incertas mantêm a proteção.

O gate aprovou 43 testes distintos, sem skips. A US48 convergiu em `1720f9e` e está fechada e o IMP-017 permanece parcial. BASE-240 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-other-assumer-retention.md).

## US49 — retenção de encaminhamento manual sem destinatário definido

Os três fluxos já conhecidos podem incluir encaminhamento manual sem destinatário
definido, desde que exista exatamente uma notificação interna original, com um
destinatário próprio e leitura válida até a avaliação. Assumir a conversa conserva
o vínculo da notificação. O prazo de 180 dias parte da última atividade de negócio
e a leitura, inclusive tardia, não reinicia o prazo. Notificação extra, origem
incerta e os demais impedimentos preservam o conteúdo e o cadastro.

A auditoria do encaminhamento com raiz viva pode receber hold mesmo antes da
leitura, do fechamento ou do recibo de conteúdo. Uma nova notificação pode bloquear
a retirada sem invalidar a auditoria nem seus holds ou recibos históricos. A
auditoria manual permanece protegida até a retirada cadastral completa. Cada fato
de auditoria mantém os 12 meses de calendário em UTC a partir do próprio registro.

A operação preserva os mínimos técnicos e o protocolo cadastral existente. O gate
aprovou 58 testes distintos, sem skips. A US49 convergiu em `8ac49de` e está fechada
e o IMP-017 permanece parcial. BASE-242 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-broadcast-retention.md).

## US50 — retirada de notificação interna original ainda não lida

Os 180 dias da última atividade de negócio abrangem os três fluxos manuais terminais,
dirigidos ou sem alvo, com uma única notificação interna original em estado `unread`.
O aviso interno não lido pode ser retirado com o conteúdo da conversa fechada e do
encaminhamento resolvido. A operação mantém o significado de não leitura e não cria
horário, ator ou indicação de leitura. O ramo de notificações lidas segue a prova
anterior. Despachos ou outros efeitos externos em trânsito seguem protegidos.

Notificações extras, relógios inconsistentes, origem incerta, automação, holds,
reservas, capturas ou exportação ativa preservam o conjunto. Os mínimos técnicos,
a retirada cadastral explícita e os 12 meses por fato de auditoria permanecem.
Recibos e holds históricos mantêm suas datas. Nenhum prazo autônomo é criado.

O gate aprovou 62 testes distintos, sem skips. A US50 convergiu em `29e0811` e está fechada e o IMP-017 permanece parcial. BASE-244 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-unread-retention.md).

## US51 — retirada do conjunto original de notificações internas

O prazo vigente de 180 dias abrange um conjunto de 2 a 100 avisos internos originais
de um único encaminhamento manual sem alvo, nos três fluxos terminais comprovados.
O grupo pode ter avisos lidos, não lidos ou ambos. A operação mantém os fatos de
leitura e exige prova de todos os avisos ligados à conversa ou ao encaminhamento.
Aviso tardio, extra ou incerto, grupo com mais de 100 e os impedimentos anteriores
protegem o conjunto inteiro.

A transação retira todos os avisos com o encaminhamento e as demais cópias. O
recibo mínimo de cada aviso preserva a mesma referência aos fatos técnicos. Cadastro
e auditoria contam cada fato uma única vez, e os 12 meses de auditoria partem do
próprio fato. Autoridade, holds e prazos permanecem os mesmos.

O gate aprovou 59 testes distintos, sem skips. A US51 convergiu em `d3a146d` e está fechada e o IMP-017 permanece parcial. BASE-246 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-notification-sets.md).

## US52 — retirada de avisos tardios com origem comprovada

O prazo de 180 dias da atividade de negócio também abrange grupos de 2 a 100 avisos
do mesmo encaminhamento manual sem alvo, com pelo menos um aviso original. Cada
aviso posterior exige prova de mensagem recebida processada no instante de criação
do aviso, depois do encaminhamento e até sua resolução. A mensagem pode ter chegado
antes do encaminhamento. Se o atendimento for devolvido à IA, a devolução encerra
essa janela. O fechamento posterior não a estende.

Origem incerta de qualquer aviso, grupo incompleto ou os demais impedimentos
preservam a conversa inteira. Os estados lido e não lido, o recibo por aviso, a
retirada cadastral e os 12 meses de cada fato de auditoria seguem suas regras. Holds
e recibos antigos preservam as datas de registro. O gate aprovou 42 testes distintos,
sem skips. A US52 convergiu em `4347fb7` e está fechada e o IMP-017 permanece parcial.
BASE-248 e [contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-late-notification-sets.md).

## US53 — execução coordenada de conteúdo, cadastro e auditoria

Um operador pode iniciar a CLI que coordena os retentores existentes de conteúdo,
cadastro e auditoria. Cada etapa conserva a elegibilidade, os prazos, os impedimentos,
as autorizações e os recibos do executor de origem. Falha posterior preserva as
retiradas já confirmadas. A consulta de status é somente leitura, e a operação
divulga somente contagens por etapa.

O início é explícito, inclusive no modo contínuo. A operação cobre as três etapas
lógicas existentes. Purga física, agendamento, início automático da aplicação,
deploy e efeitos no provedor ficam fora do recorte. O gate aprovou 40 testes
distintos, sem skips. A US53 convergiu em `f8c8322` e está fechada e o IMP-017 permanece
parcial. BASE-250 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/coordinated-data-retention.md).

## US54 — retenção no primeiro corte de um histórico manual completo

Os 180 dias desde a última atividade de negócio abrangem a primeira retirada com
encaminhamento de uma conversa que começa em IA, tem encaminhamento manual inicial
e chega ao fechamento final com todos os controles comprovados. A prova cobre até
100 controles e 100 avisos, incluindo múltiplos encaminhamentos, transferências com
encaminhamento ativo e reaberturas em IA. Histórico incompleto, encaminhamento
automático, corte anterior com encaminhamento e demais impedimentos protegem toda
a conversa.

A retirada exige cobertura de todo o epoch antes de aposentar qualquer chave. A
retirada cadastral preserva testemunhas únicas do próprio corte. Atividade posterior
preserva a validade de um epoch concluído e protege a retirada cadastral da forma
nova fora de seu corte. A auditoria de transferência segue os 12 meses desde o
próprio fato. Holds e recibos antigos mantêm suas datas e auditorias manuais de
encaminhamento e transferência permanecem protegidas até a retirada cadastral
completa.

O gate aprovou 88 testes distintos, sem skips. A US54 convergiu em `2c015fa` e está fechada. O IMP-017 permanece parcial. BASE-252 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-history-retention.md).

## US55 — execução coordenada de conhecimento e originais locais

Um operador local pode iniciar a retirada lógica de conhecimento e a purga dos
originais autorizados numa única operação coordenada. Os dois ciclos mantêm os 30
dias, a elegibilidade, os holds e as provas existentes. A etapa física usa somente
originais autorizados por recibos existentes. Se a exclusão física ocorrer antes de
uma falha na confirmação SQL, a origem permanece pendente e pode ser retomada sem
recriar o arquivo. As contagens refletem apenas confirmações.

A consulta de status é somente leitura e não acessa arquivos. O modo contínuo
exige início explícito pelo operador. O comando usa acesso local confiável, sem
concessão de suporte, agendamento ou execução automática. Cópias de provedores,
backups e cópias externas mantêm seus ciclos. O gate aprovou 47 testes distintos,
sem skips. A US55 convergiu em `23fd76b` e está fechada. O IMP-017 permanece parcial.
BASE-254 e [contrato](../SDD/specs/017-data-lifecycle/contracts/coordinated-knowledge-retention.md).

## US56 — retenção de múltiplos cortes manuais na mesma conversa

O prazo de 180 dias abrange novos cortes completos após reabertura em IA e novo
encaminhamento manual, com os cortes anteriores comprovados. Cada novo corte exige
pelo menos uma mensagem de conteúdo, incluindo nota interna. Cortes formados apenas
por encaminhamento e avisos permanecem fora do recorte. Provas incertas e os demais
impedimentos continuam a proteger a conversa.

A retirada cadastral associa cada testemunha ao epoch responsável sem duplicar
fatos. Um epoch apenas de notas preserva sua própria prova de retirada. Os 12 meses
de auditoria contam do próprio fato e as observações históricas mantêm seus horários
originais. O gate executou e aprovou 39 testes distintos, sem skips. A US56 convergiu em `b50150d` e está fechada e o IMP-017 permanece parcial. BASE-256 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-history-cuts.md).

## US57 — retenção de cortes posteriores sem nova mensagem

Após um primeiro corte com conteúdo comprovado, um novo encaminhamento manual e
seus avisos podem ser retirados sem nova mensagem ou nota. A ausência de mensagem
exige a mesma prova integral, um recibo próprio e todos os critérios de elegibilidade.
Nenhuma mensagem é criada para habilitar a retirada. Um primeiro corte sem conteúdo
continua fora do recorte.

Os 180 dias contam da atividade comprovada da conversa. Na retirada cadastral,
cada testemunha conserva seu epoch responsável. Os 12 meses de auditoria continuam
a contar do fato original. Prazos, impedimentos e autoridade permanecem. O gate
aprovou 57 testes distintos, sem skips. A US57 convergiu em `3329844` e está fechada.
O IMP-017 permanece parcial. BASE-258 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/manual-handoff-zero-message-cuts.md).

## US58 — retirada de conteúdo após cancelamento de turno comprovado

Os 180 dias de conteúdo abrangem conversa fechada quando toda captura pertinente
está ausente ou corresponde a turno `cancelled` por `context_changed`, com entrada e
resultado minimizados nos respectivos marcos de 30 dias, trabalho piloto cancelado
e ausência comprovada de efeitos de atendimento. Minimização tardia continua
aceitável quando provada no instante da avaliação. Uma captura inconclusiva,
efeito pendente ou impedimento vigente protege o conjunto.

A retirada cobre mensagens e cópias da inbox. Raiz, cadastro, turnos, escopos de
recibos, trabalho técnico e replay são preservados. A retirada cadastral mantém sua
proteção por turno. Nenhum prazo ou critério de auditoria muda. O gate aprovou 43
testes distintos, sem skips. A US58 convergiu em `258d98f` e está fechada e o IMP-017
permanece parcial. BASE-260 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/cancelled-turn-conversation-content.md).

## US59 — retirada cadastral após turno cancelado

A retirada cadastral pode abranger contato, identidade e conversa com conteúdo já
retirado, quando toda a coorte pertinente comprova cancelamento por mudança de
contexto, minimização de entrada e resultado nos dois marcos de 30 dias e ausência
de efeitos de atendimento. O prazo continua a ser de 180 dias desde a atividade
pertinente. Holds ativos, inclusive com revisão vencida, e outras provas incertas
protegem o conjunto.

A retirada conserva cada turno, suas marcas, uso, versões e oito campos técnicos
do escopo. Os vínculos de conversa e contato são removidos. Um hold liberado continua
disponível para replay administrativo do fato original, quando comprovado. Novos
holds em turno opaco são recusados. O cadastro e o conteúdo retirados permanecem
fora das leituras operacionais. Os demais critérios e prazos seguem vigentes.

O gate aprovou 42 testes distintos, sem skips. A US59 convergiu em `f62ebb2` e está fechada e o IMP-017 permanece parcial. BASE-262 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/cancelled-turn-contact-erasure.md).

## US60 — retirada de conteúdo de respostas automáticas entregues ou lidas

A retirada abrange `model_reply`, `policy_reply` e `model_availability` somente
leitura, sem pedido, encaminhamento ou outro efeito. Exige entrada e resultado
minimizados nos dois marcos de 30 dias e entrega ou leitura comprovada. Os 180 dias
contam da atividade pertinente, incluindo fatos de transporte. Uma resposta apenas
aceita ou um efeito incerto conserva o conteúdo. Holds e demais impedimentos
mantêm a proteção.

A retirada do conteúdo conserva turno, cadastro, escopo, recibos, identidade de
entrega e estado comprovado. A consulta autorizada pode mostrar esse estado sem
reconstruir a mensagem. Cadastro e identidade de contato permanecem para validar o
destinatário em replays. O gate aprovou 41 testes distintos, sem skips. A US60
convergiu em `e935d46` e está fechada; o IMP-017 permanece parcial. BASE-264 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/agent-reply-conversation-content.md).

## US61 — retirada de conteúdo com desfecho automático terminal sem entrega

As três famílias automáticas da US60 também são elegíveis com prova de
cancelamento antes do envio, rejeição definitiva sem SID ou falha ou cancelamento
confirmado por callback com SID. Aplicam-se os mesmos marcos de minimização de
30 dias e de retenção de 180 dias desde a última atividade pertinente, incluindo
transporte. Rejeições incertas, prova cronológica inconclusiva, holds e demais
impedimentos protegem o conjunto.

A retirada abrange as duas mensagens, o despacho e a disponibilidade da cópia na
inbox. O turno, o cadastro, o escopo e a prova técnica do desfecho permanecem. O
recibo admite a ausência real de SID e de estado do provedor. A consulta autorizada
pode apresentar o desfecho preservado. A validação do destinatário em replays
continua dependendo do cadastro. D04, dados fiscais e financeiros, reservas
específicas, backups, cópias externas, frontend e IMP-018/G1 mantêm seus limites.
BASE-266 e [contrato](../SDD/specs/017-data-lifecycle/contracts/agent-reply-terminal-content.md).


US61 convergiu em `6570248` e está fechada. O fechamento reutilizou o gate de
36 testes da revisão 0073.

## US62 — retenção de auditorias de turnos opacos

Cada auditoria de minimização de turno ou de criação ou liberação de impedimento
tem prazo de 12 meses de calendário UTC desde seu próprio fato. A retirada exige
turno cancelado por mudança de contexto sem efeitos, retirada cadastral concluída
conforme US59 e ausência de impedimento ativo sobre a auditoria. Revisão vencida
mantém o impedimento ativo. Retirada cadastral e liberação de impedimento deixam
intacto o prazo do fato original. Turno, impedimentos do turno, recibo cadastral
e replays administrativos permanecem protegidos. BASE-268 e
[contrato](../SDD/specs/017-data-lifecycle/contracts/opaque-turn-audit-retention.md).


FechamentoUS62: convergência `a23f38f` publicada/confirmada,581/581tarefas/1358obrigações.
18executadosPASS0skip e10arquiteturaUS61reusados; BASE268/head74/limitespreservados.

## US63 — retirada cadastral após cancelamento ou rejeição sem SID

A retirada cadastral local pode abranger as três famílias automáticas da US61
quando toda a coorte tem conteúdo já retirado e prova de cancelamento pré-envio
ou rejeição definitiva sem SID. Aplicam-se os marcos de 30 e 180 dias já
aprovados. Holds, efeitos incertos, callbacks e qualquer SID preservam o
cadastro nesse recorte. Permanecem os fatos e recibos técnicos necessários a
replays e auditoria.

O encerramento após carência, a validação de retenções específicas e a prova
operacional de backups e cópias externas seguem as pendências registradas para
o piloto. BASE-270, [contrato](../SDD/specs/017-data-lifecycle/contracts/no-sid-reply-erasure.md)
e [aceite do IMP-017](../SDD/specs/017-data-lifecycle/aceite-roadmap.md).
