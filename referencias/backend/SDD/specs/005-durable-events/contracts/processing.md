# Contratos internos e CLI — IMP-005

## Tipos e ports

Tipos puros dataclass frozen, keyword-only, em shared/domain/events.py: OutboxEvent, InboxEvent, UsageEvent, HandlerResult; enum EventStatus (pending,processing,processed,failed,uncertain,cancelled), InboxStatus (received,quarantined,processed,failed), JsonValue recursivo. Campos conforme data-model.md; payload com repr=False. HandlerResult tem usage:tuple[UsageEvent,...]=(), audit:tuple[AuditEvent,...]=(), cancelled:bool=False.

Ports em shared/domain/ports/, implementações com Protocol explícito:

- OutboxRepository.enqueue(event:OutboxEvent)->UUID (id existente se duplicata equivalente).
- OutboxRepository.claim(worker_id:str,now:datetime,lease_seconds:int,max_attempts:int,*,limit:int=1)->tuple[OutboxEvent,...]. Claim retorna eventos com claim_token e prazo novos. Lease vencida de retry_safe=False vira uncertain; crash em último retry seguro vira failed; ambos visíveis e auditados pelo processamento.
- OutboxRepository.complete(event_id:UUID,claim_token:UUID,now:datetime,*,cancelled:bool=False)->bool.
- OutboxRepository.fail(event_id:UUID,claim_token:UUID,now:datetime,*,error_code:str,retry_at:datetime|None,uncertain:bool=False)->bool.
- OutboxRepository.renew(event_id:UUID,claim_token:UUID,now:datetime,until:datetime)->bool.
- OutboxRepository.get(event_id:UUID)->OutboxEvent|None; counts()->dict[str,int]; failures(*,limit:int=50)->tuple[OutboxEvent,...] (somente operador interno).
- InboxRepository.receive(event:InboxEvent)->UUID; get(event_id)->InboxEvent|None; mark_processed(event_id,now)->bool (recusa quarentena).
- UsageRepository.append(event:UsageEvent)->bool (False para duplicata equivalente; conflito se dados diferem).
- EventHandler.handle(event:OutboxEvent)->HandlerResult (I/O externo, sem sessão da API).
- EmailQueue.enqueue(message:PendingEmail)->None, chamado dentro dos casos de uso de links/convites, nunca pelo router nem por BackgroundTasks.

Erros de invariantes/conflito em shared/domain/errors.py ou events.py; falhas permanentes de handler distinguíveis de transitórias por classe específica de domínio. Erros/last_error são códigos sanitizados definidos, sem str(exception).

PendingEmail contém recipient/subject/body privados, tenant_id opcional, aggregate_type ('action_token' ou 'invitation') e aggregate_id UUID; não é resposta HTTP. Fila cifra envelope com ID do evento, tenant, agregado e mensagem. Outbox payload não contém destinatário/link em texto aberto. event_type=email.send; dedup email:<aggregate_type>:<aggregate_id>; retry_safe somente no adapter idempotente local. Corrigir a entrega antiga sem manter duas filas.

EmailSender.send recebe keyword opcional delivery_id:UUID|None=None. Arquivo local usa esse UUID como chave determinística e escrita atômica privada; SMTP usa Message-ID estável, sem alegar dedup no provedor. Handlers revalidam aggregate/conta/prazos e tenant/vínculo antes de enviar, suprimindo trabalho obsoleto.

## Configuração

POUSADA_EMAIL_ENCRYPTION_KEYS: lista vírgula de chaves Fernet; primeira cifra, demais permitem drenar backlog após rotação. Obrigatória para entregar/enfileirar email durável; nunca fallback plaintext. Defaults worker: lease60, timeout20 (<lease), polling1, max_attempts5, retry_base5, retry_max300. Chave JWT continua independente. Chaves só em ambiente protegido; exemplo usa placeholder, teste usa chave sintética.

## Worker

Entry point `uv run python -m pousada.worker` (contínuo); `--once` executa uma iteração; `--status` lista contagens/falhas/uncertain sanitizadas (sem payload). Configuração inválida/DB ausente falha explicitamente; sem fallback de SMTP. Claim e settle cada um em sessions.begin(); nunca compartilhar sessão ou executar SMTP/SDK dentro da transação. Sucesso+usage+audit settle atômico; token perdido não grava medidas. Desconhecido falha de forma visível sem reprocessar infinitamente. Sinais encerram loop e engine; cancelamento abandona posse para recovery conservador.

## HTTP existente

Rotas, status, DTOs e JWT permanecem. Os casos AccessLinks/Invitations enfileiram na transação corrente; request_token/create_invitation retornam None. Resposta202 significa intenção persistida, não envio concluído. TestClient não deve disparar entrega implicitamente; testes executam worker explicitamente para observar arquivo.
