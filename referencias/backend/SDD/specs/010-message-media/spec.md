# Feature Specification: IMP-010-B — Anexos e mídias privadas
Created:29/10/2026. Status: especificado. Fonte: roadmap IMP-010; REQUIREMENTS RF016–018/026/034–038; DESIGN §§10/11/14; BASE076.
Pré-requisitos:010-A publicado e padrão create/reconstitute aplicado em61a23c4,475 testes passando.
Raiz executável: projeto acima deSDD/. Frontend separado. Completar este recorte para concluir o paiIMP010.
## User Scenarios & Testing
### US1 — Compartilhar anexo e material permitido (P1)
Atendente responsável envia arquivo ou material publicado pela conversa e acompanha o mesmo despacho seguro de010-A.
Independent test: upload ou seleção publicada cria uma mensagem e um único POST controlado com mídia.
Acceptance:
1. Conversa humana aberta e responsável atual pode enviar um arquivo permitido com legenda/opção de legenda vazia.
2. Material comercial só é enviado se publicado/vigente, com contexto/alvos ativos; aviso ilustrativo acompanha imagem representativa.
3. Repetição exata retorna a mesma mensagem, inclusive após fechamento; legenda/arquivo/seleção divergentes conflitam.
4. Mídia obsoleta, permissões/controle/conexão revogados ou tamanho/formato indevido impedem novo envio.
5. Intenção automática interna só pode compartilhar material comercial publicado, sem runtime/endpoint de automação.

### US2 — Consultar mídias recebidas com autorização (P1)
Equipe lê mídias do hóspede sem publicá-las como conhecimento.
Independent test: ingresso assinado, histórico e download fora da sessão, arquivo associado e leitura Bearer autorizada.
Acceptance:
1. Materializar nova entrada cria anexos pending e trabalhos somente por IDs; webhook/inbox não fazem GET externo.
2. Worker baixa e valida bytes fora da sessão, associa arquivo privado ao histórico e não duplica com retry.
3. Legado e falha podem ter preparação/retry explícitos pela equipe; consulta não produz job por efeito colateral.
4. Formato/URL inválidos, indisponibilidade e limites ficam visíveis no anexo, preservando mensagem/texto.
5. Outro tenant/finance/ID alheio não lê conteúdo; receber foto não publica material/documento automaticamente.

### US3 — Permitir fetch pelo provedor sem exposição permanente (P1)
Twilio recebe um acesso mínimo e temporário ao arquivo do despacho iniciado.
Independent test: URL limitada funciona só no vínculo correto e deixa de valer por expiração/revogação.
Acceptance:
1. Capacidade temporária é vinculada ao arquivo/checksum/mensagem/dispatch/conexão e expira em até15min.
2. Arquivo/material removido ou despublicado/contexto inelegível impede fetch mesmo com token anteriormente válido.
3. Token de mídia não autentica API normal e Bearer de usuário não substitui token de mídia.
4. Tokens/URLs privadas não aparecem em APIs autenticadas, logs da aplicação/Uvicorn ou erros.
5. Callback antes do retorno, timeout e lease expirada mantêm garantias010-A; nunca repetir possível envio.

## Requirements
- FR001: Enviar um anexo por mensagem lógica inicial, com um SID/Dispatch/POST; preservar texto010-A.
- FR002: Aplicar responsabilidade humana, tenant/piloto, controle/versão, canal/pousada/conexão e janela no enqueue e despacho.
- FR003: Aceitar inicialmente JPEG/PNG até5MiB e PDF até16MiB; até10 recebidos por mensagem com total32MiB. Limites técnicos provisórios, reduzíveis; não alegar política atual do WhatsApp validada.
- FR004: Idempotência cobre legenda crua/seleção ou checksum e metadados normalizados do upload.
- FR005: Usar exclusivamente material publicado/vigente e versão/arquivo esperados; aviso “Imagem ilustrativa.” obrigatório quando marcado.
- FR006: Disponibilizar compartilhamento automático interno somente de material comercial, sem conceder autoridade ao LLM/cliente.
- FR007: Persistir associação e trabalho de envio atomicamente; payload sem bytes/URLs/segredos.
- FR008: Criar anexos pendentes e download durável na materialização; preservar duplicatas, histórico e consultas antigas.
- FR009: Fazer GET streaming com limites e timeout, sem sessão SQL aberta; validar origem, escopo de conta/mensagem, redirects e destinos públicos.
- FR010: Retry de GET é seguro, arquivo/associação idempotentes; estado efetivo reflete falha/lease terminal sem observer genérico.
- FR011: Guardar mídia recebida como arquivo privado de mensagem com origem de sistema comprovada; não inventar autor humano nem publicar conhecimento.
- FR012: Permitir listagem/conteúdo autorizado e preparação/retry explícitos para histórico legado/indisponível.
- FR013: Não ampliar manage_files: operações específicas exigem permissões de conversa; arquivos de conhecimento/marca ficam fora.
- FR014: URL de fetch é capability stateless de até900s, chave própria, algoritmo/audience/issuer/ambiente fixos e claims completos.
- FR015: Revalidar binding/estado/arquivo/checksum/publicação no fetch; não usar storage_key/URL remota como permissão.
- FR016: Redigir query da rota de capacidade antes do access log e fornecer configuração equivalente para proxy futuro.
- FR017: Não reenviar após possível POST; falhas locais/conhecidas/ambíguas e callbacks preservam010-A.
- FR018: Novos agregados seguem create/reconstitute e ports no domínio, com factories explícitas e sucesso HTTP nativo.
- FR019: Guardar erros sanitizados sem bytes/URLs/tokens/telefones; fontes oficiais e limites operacionais permanecem honestos.

## Success Criteria
- SC001: Repetição concorrente não cria segunda mensagem/POST com possível efeito.
- SC002: Zero acesso cruzado ou fetch sem vínculo/expiração válidos nos testes.
- SC003: Zero GET/POST externo durante transação SQL nos testes de worker.
- SC004: Mídia recebida fica privada e consultável ou com falha conhecida; retry não duplica arquivo/associação/uso lógico.
- SC005: Tokens não aparecem em logs/erros/respostas autenticadas examinados.
- SC006: Regressão completa de texto, callbacks, controle, arquivos, catálogo e factories passa em PostgreSQL real.

## Assumptions and exclusions
Limite inicial de uma mídia por saída é conservador; não prometer todos formatos/quantidades da conta.
Política real, templates e conta continuam validação018. Sem envio real, serviço contratado ou runtime de agente.
Retenção/descarte final permanecem decisões operacionais existentes. Backlog legado prepara mídia por POST explícito.
