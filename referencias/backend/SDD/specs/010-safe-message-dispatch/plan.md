# Implementation Plan: IMP-010-A — Texto e despacho seguro

**Date**: 2026-10-28 | **Spec**: [spec.md](spec.md). Raiz executável: repositório acima de SDD/.

## Summary

Enfileirar e enviar texto humano, disponibilizar intenção automática interna e tratar callbacks/provas/resultado incerto. Reusar mensagens, outbox/worker, inbox, auditoria, credenciais Twilio e mutex de009. IMP-010 permanece aberto até a subfeature010-B de mídia. Sem novo broker, container, UoW ou sessão HTTP; sem serviço externo ativado.

## Technical Context

Python3.12/FastAPI/Pydantic/SQLAlchemy/PostgreSQL17/Alembic e SDK Twilio9.12.0/aiohttp existentes. `Client(account_sid, auth_token, http_client=AsyncTwilioHttpClient(...))`, argumentos posicionais e `create_async`. Não adicionar requests síncronos ou retries HTTP. SDK async não aplica self.timeout em request (pesquisa local); envolver I/O em `asyncio.timeout(10)`, inferior ao timeout20s/lease60s do worker. Fechar cliente HTTP em todos os caminhos.

API Bearer e factories explícitas; get_session function conclui commit antes da resposta. Casos só ports/DTO como exceção. Workers fazem sessions.begin por operação e nunca compartilham AsyncSession entre tarefas. Domínio e ports puros, implementações com herança explícita. Migrations0015 após0014; criar apenas texto/despacho, sem tabelas de mídia antecipadas.

## Architecture and decisions

### Fila e estado

Mensagem outbound permanece em `messages`, com novos enums/validações condicionais; nota interna mantém contrato009. Um registro de despacho associa a mensagem à outbox e congela conexão, versão/origem e chave/fingerprint. Um único identificador de despacho também identifica a tentativa com possível efeito; retry antes de iniciar efeito é seguro, depois é proibido. Não criar tabelas genéricas de workflows/tentativas sem necessidade. Conteúdo fica somente na mensagem privada; payload da outbox contém IDs/schema version e retry_safe=False.

Escrita manual: mutex xact→tenantlock→contexto atual→conversa rowlock, lookup idempotente por chave/autor/conteúdo, depois validar novo envio aberto/humano/responsável/versão. Gravar mensagem+outbox+despacho/audit juntos. Port interno de automação não tem rota pública; exige origem estável, trigger inbound do mesmo tenant/conversa, modo ai e versão observada. Nenhum runtime/chamada automática de produção nesta etapa.

O estado efetivo é um port explícito aplicado às leituras de histórico e ao resultado idempotente da API. Outbox uncertain/failed/cancelled sem prova posterior de SID informa o estado público, inclusive no crash em que o reaper de005 não executa handler. Prova autenticada de provedor prevalece sobre incerteza técnica antiga; conflito terminal registrado permanece uncertain. Não usar trigger, observer genérico nem fila duplicada para espelhar estados. Guards de despacho também consultam os fatos duráveis e nunca repetem possível efeito.

### Despacho

Handler implementa EventHandler de005, registrado na composição antes de publicar fila. Mantém ConversationDispatchMutex enquanto: abre transação curta, valida token/lease/contexto/versão/modo/permissão/conexão/janela, marca sending e fecha; chama Twilio fora de transação/sessão; abre nova transação e registra recibo/prova/uso/audit. Callbacks podem atualizar o resultado durante o I/O. Antes do POST, lock ocupado pode usar TransientEventError; depois de iniciar POST qualquer timeout/erro ambíguo gera uncertain, nunca retry cego. Falha conhecida de rejeição gera failed seguro; resposta SID é accepted, não delivered.

A leitura da janela usa MAX(created_at) das mensagens inbound, não last_message_at nem nota/outbound. Limite técnico provisório:1600 caracteres/24h, configurável para janela menor; sem template arbitrário. Gateway rejeitado/timeout mantém código seguro. Não inferir regras atuais da conta a partir do SDK; validação operacional permanece018.

### Callbacks e propriedade

URL canônica configurada `/webhooks/twilio/{connection_id}/messages/{message_id}/dispatches/{dispatch_id}/status`, assinatura SDK sobre URL fixa+todos campos, corpo limitado256KiB/100campos e sem duplicatas. AccountSid/SID/estado e To/From quando presentes precisam concordar com conexão/mensagem/tentativa. Callback não adquire mutex de controle (ele grava fatos de entrega enquanto o emissor mantém essa exclusão), mas serializa tenant/mensagem e persiste inbox+resultado antes do ACK nativo204.

A entrada HTTP de status pertence a channels; autentica/normaliza e chama o port público de resultado de conversations. A regra de prova outbound pertence a channels e é exposta por port/caso público; callbacks/recibos não importam ORM alheio. Primeira saída permite awaiting_authorization com inbound_verified; depois de SID válido registra outbound_verified e conecta somente se ainda atual/elegível. Resultado de envio já iniciado é preservado mesmo se o contexto perder elegibilidade; isso não autoriza novos envios.

Transições de provedor são puras e compartilhadas por recibo/callback, sem downgrade por ordem de chegada. Callback pode chegar antes do retorno; vincular o mesmo SID e preservar delivered/read. Contradição terminal é registrada/visível para conciliação, sem reenvio. Inbox de status deduplica por conta/ambiente/SID/estado/erro normalizado, não só por SID.

## Constitution Check

I–VI pré/pós: PASS. Abstrações exigidas pelos consumidores atuais de API/handler/callback. Infra delimita transações, Domain puro/ports; apresentação de negócio em cada módulo. Nenhuma habilitação de IA/ação comercial, sessão/cookie ou mídia pública. Incerteza é preservada; gateways sintéticos não são integração externa. Limites técnicos provisórios e divisão010-A/B ficam registrados em DECISIONS.

## Project Structure and ownership

A: domínio/ports em conversations/domain/{message,outgoing}.py,domain/ports/outgoing.py e channels/domain/{outbound,ports/whatsapp_outbound}.py; primeiro checkpoint de enums/tipos/signatures e testes de invariantes. Não editar infra/cases.
B: persistência de conversas (models/checks de messages, outgoing_models/repository), migration0015 e testes PG; FKs compostas de tenant/conversa/conexão/outbox e unicidade de mensagem/tentativa/chave/SID. Parent registra metadata e UQ necessária em shared outbox.
C: fila manual/automática, DTO/rotas de mensagem, ingress de status em channels e seus testes; depende dos ports congelados A e do recorder de resultado E, sem editar fonte E.
D: adapter Twilio async+status e helper de credenciais/form/signature compartilhado com008; preservar regressões do webhook de entrada. SDK real com sessão fake, zero rede externa. Não editar cases C/E.
E: preflight/resultados/transições/callback recorder/estado efetivo e handler EventHandler; owner dos casos de resultado e dispatch, testes de crash/mutex/estado. Não editar fila C nem gateway D.
Parent: composição, lifespan worker com mutex explícito, estado efetivo injetado em ConversationQueries, registros/fixtures/main/settings, docs, teste HTTP real e revisão. Um dono por arquivo, checkpoints obrigatórios antes de consumidores; PostgreSQL exclusivo.

## Verification and handoff

Spec/plan/tasks antes do implement, checklist fechado, source contratos primeiro. Testes proporcionais de domínio/casos/SDK mock/HTTP; PostgreSQL real para FKs, atomicidade, retomada/lease e exclusão com controle. Suíte completa/email005 preservados. Smoke CLI real sem mensagens externas. Converge antes de push; IMP-010-A pode integrar sem marcar o pai concluído. Próximo recorte010-B permanece obrigatório.
