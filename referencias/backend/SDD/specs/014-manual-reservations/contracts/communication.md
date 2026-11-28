# Intenção, notificação e envio — IMP-014

Contrato implementado de reservations; reusar o envio humano do10, sem novo dispatcher.
[Domínio](domain.md), [modelo](../data-model.md).

## Aviso interno da solicitação

Criar/complementar/atribuir solicitação conserva attention_required e a fila de análise.
Na criação/atribuição, Notification.create + NotificationRepository.add_if_absent produzem
aviso pessoal aos responsáveis habilitados: assignee ativo, ou owner/manager ativos quando
não houver assignee. Chave estável request_id/assignment_sequence/recipient. Replay não
produz outro aviso. Solicitação sem assignee continua visível na fila da equipe autorizada.

Notification recebe referência opcional específica reservation_request_id +
reservation_property_id, com ambos nulos ou preenchidos e FK scoped. Seu CHECK de alvo passa
a admitir solicitação sem conversa/handoff; não criar conversa fictícia para satisfazê-lo.
Estender factories/mapper/DTO/repositório INSERT e adaptar os testes anteriores do9.
Fechar solicitação resolve sua pendência de análise; não marca silenciosamente como lida
uma notificação pessoal. Nenhuma notificação implica aceite da contratação.

## Intenção comercial no commit de negócio

Request recebida e booking confirmada/alterada/cancelada produzem Communication única por
entidade/versão/tipo, e reservations.communication.prepare.v1 (payload só communication_id),
na mesma transação do resultado. Conteúdo é snapshot estável: solicitação ainda em análise,
ou referência/situação/condições de fato aceitas. Não copiar pedido de LLM ou notas internas.

O limite real de SendTextInput é 1600 caracteres; respeitá-lo sem alterar sua assinatura.
Renderizar resumo comercial com referência, situação e dados essenciais corretos; histórico
autorizado conserva o acordo completo. Se não for possível um resumo correto no limite,
marcar manual_action com código seguro, sem truncar valor/condição e enviar algo enganoso.
Sem conversa de origem, intenção continua persistida e vira manual_action; não se apaga a
reserva nem se inventa endereço/canal. Histórico expõe a necessidade de contato da equipe.

## Preparação posterior, sem I/O externo

Handler só executa SQL e monta HumanMessageQueue/QueueOutgoingText na MESMA
sessão da preparação. Ordem: mutex transacional da conversa→tenant→communication; nunca
chamar send_human enquanto a transação comercial mantém tenant→resources.

Validar envelope/claim/lease, contexto, contato/conversa/pousada, handle_conversations,
controle OPEN/HUMAN atribuído ao ator e observed_control_version, conexão e janela permitida.
Revalidar claim e contexto após waits. Ler a intenção terminal e message_id antes de
repetir a fila. QueueOutgoingText.send_human e atualização queued/message_id concluem juntos;
se o commit falha, nenhuma das duas partes fica concluída. O evento de envio do10 faz o
I/O externo depois, com suas próprias validações/mutex/retentativas.

O client_message_key é determinístico por intention/geração de preparação; body e autor
dessa tentativa são estáveis. Redelivery antes/depois de ACK recupera a mesma mensagem.
Não usar AutomaticReplyQueue: modoAI não é autorização para simular o emissor humano.

## Impedimento e recuperação

- Sem conversa/canal/controle/ator válidos ou janela habilitada: registrar manual_action
  com código estático, ACK da preparação sem efeito externo. Reserva não muda.
- Quem tem read_reservations e handle_conversations pode pedir nova preparação explícita,
  fornecendo conversa autorizada do mesmo contato e control_version atual. O worker
  revalida a permissão no momento efetivo; isso não concede manage_reservations.
- Uma nova geração só é admitida com prova de que não existe mensagem nem efeito possível
  da tentativa anterior. Pode designar o emissor humano atual; não modifica ator comercial
  original nem o corpo já aceito. Preservar IDs/chaves de gerações antigas para replay.
- Se message_id já existe, consulta/replay retorna sua situação; não cria outro envio.
  Mesmo FAILED/CANCELLED exige conciliar o resultado antes de uma nova mensagem. UNCERTAIN
  nunca autoriza reenvio cego. Esse pacote não adiciona botão que ignore as garantias do10.
- Falha técnica antes de gravar mensagem segue retry do worker com o mesmo vínculo/chave.
  Claim vencido/substituído não registra nova mensagem ou novo vínculo.

## Entrega e exposição

DeliveryStates.for_message fornece a verdade do10, incluindo falha de outbox sem SID.
Não copiar delivered/read para um estado divergente próprio; consultas retornam situação
da preparação e delivery_state derivados, com referência ao message_id existente.
Sem mensagem, pending/manual_action são estados explícitos, nunca delivered.

Logs/outbox contêm IDs/códigos apenas; o corpo/snapshot ficam protegidos no armazenamento
autorizado. Não expor token, credencial, payload de exceção, endereço de provedor ou dados
de hóspede nos erros/status. Testes usam gateway fake: não validar conta/número Twilio real.
