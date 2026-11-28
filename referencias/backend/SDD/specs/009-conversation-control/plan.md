# Implementation Plan: IMP-009 — Conversas e controle humano

**Date**: 2026-10-28 | **Spec**: [spec.md](spec.md). **Raiz executável**: repositório acima de SDD/.

## Summary

Materializar histórico da inbox autenticada de008, controles humanos concorrentes, notas, pendências e notificações internas. Reusar tenant context, audit, transação request, inbox e CLI existentes. Não implementar envio/IA. Pureza de domínio, factories e `Depends(get_session, scope="function")` nos adapters preservados.

## Technical Context

Python3.12/FastAPI/Pydantic/SQLAlchemy/PostgreSQL17/Alembic existentes, sem biblioteca nova. API com JWT Bearer. Uma migration0013 para conversas e0014 para evolução de inbox, encadeadas após0012. Listagens<=100, histórico por sequência, demais ordenação estável e offset. AsyncSession não compartilhada entre tarefas; transações curtas de DB, sem I/O externo.

### Controle e mutex

`ConversationControlLock.acquire(tenant_id,conversation_id)` usa `pg_try_advisory_xact_lock` na sessão atual; conflito vira409, lock termina apenas no commit/rollback de get_session. Obter mutex ANTES de tenantlock e rowlock; contexto/permissões são atualizados depois. A confirmação HTTP ocorre depois do commit.

`ConversationDispatchMutex.hold(tenant_id,conversation_id)` usa a MESMA chave bigint SHA-256 estável e session-level advisory lock em conexão dedicada AUTOCOMMIT, mantendo-o durante o bloco. Falha de aquisição é explícita, sem spin/hot-loop. Pool próprio fixo2/max_overflow0/pool_timeout5s; fecha no lifespan/processo. Cancelamento ou falha de unlock invalida conexão antes de devolver; testes comprovam liberação em sucesso/erro/cancelamento/queda. O pacote010 deve limitar I/O e revalidar controle dentro desse bloco; não existe dispatcher real em009. O port tem tipos stdlib e async context manager. Lock apenas em memória é proibido.

### Entrada durável

Worker dedicado de inbox, separado do Worker de outbox. `InboxRepository.claim_next(event_type, now)` faz SELECT FOR UPDATE SKIP LOCKED recebido/disponível. Uma sessão compartilhada explicitamente por todos adapters do consumo; histórico e mark_processed atômicos. Conteúdo v1 validado estritamente usando valores de domínio channels, sem SDK/ORM alheio. IDs UUID5 determinísticos por tenant/channel/sender permitem adquirir o mutex da conversa ANTES de tenantlock mesmo na primeira entrada, preservando ordem de locks com a API. Contato por identidade, sem merge.

Adicionar available_at,attempt_count,last_error na inbox (o estado failed já existe desde005). Falha de processamento reverte histórico; settle separado guarded em received adia com backoff ou registra failed seguro. Tenant sem acesso é adiado60s sem esgotar tentativas por suspensão. Falha transitória conta tentativa, limite5, backoff5–300s; formato/versão inválidos falham imediatamente. Um worker que perdeu a corrida para evento já processado não altera sua conclusão. Um evento por iteração; status/--once/loop SIGTERM com saída sanitizada. Sem lease para trabalho só DB protegido pelo rowlock; queda libera transação automaticamente.

O registro histórico não depende de status de conexão atual; canal/conexão/tenant/conta/ambiente e origem do payload devem concordar com o evento autenticado. Tenant suspenso não materializa até recuperação. Canal desconectado não apaga entrada aceita e não autoriza execução automática. Sem pousada histórica inferida: v1 não contém snapshot. Mídia fica como referência privada, API só retorna índice/MIME, download futuro010.

## Constitution Check

Pré/pós desenho: I–VI PASS. Abstrações concretas exigidas pela concorrência e pelo consumidor imediato010; sem container/UoW. Nenhuma alteração comercial/agenda. DP-014 recebe política técnica provisória revisável, sem afirmar aprovação do cliente. Conteúdo/telefones/URLs não entram em logs/audit. Eventos de controle+dados/audit atômicos e retries não duplicam mensagens. Mutex real PG é requisito de teste, não simulação.

## Project Structure and ownership

A: domínio e ports completos em modules/conversations/domain/ (primeiro checkpoint), erros e tipos puros. Não edita infra. Contratos em contracts/conversations.md.
B: infraestrutura de persistência de conversations, migration0013, testes PG, após A. Uma pessoa dona de models/repos/mappers.
C: controles, policy, notes/handoff/notifications e suas DTO/rotas/testes em conversations/application e presentation, após A. Rotas/DTO separados dos de leitura/inbound.
D: inbound case, evolução shared inbox, worker/CLI dedicado e migration0014, após A, sem alterar worker outbox. Testes correspondentes.
E: mutex ports (nomes congelados no contrato), adapter Postgres, testes PG e recursos de processo/composition helper, independente de B/C/D. Não altera main/settings; parent integra lifespan/factories.
Parent: composição completa, permissões, registros de modelos/rotas/fixtures/main, revisões e correções, docs e verificação. Leitura de caixa/histórico fica com C; se preciso dividir após checkpoint.

## Dependencies and verification

Não executar PG simultaneamente. A publica domínio/ports completo; B/C/D recebem esse commit exato e só então implementam. E publica ports antes de consumidores; A não sobrescreve os arquivos mutex de E. Migrações0013→0014 mesmo com código paralelo. Sem alterar silenciosamente assinaturas/arquivos de outra frente. Suite completa PostgreSQL, fluxoHTTP+consumidor, arquitetura, Ruff/mypy estrito e converge antes de pushmain. Evidências reais em verification.md.
