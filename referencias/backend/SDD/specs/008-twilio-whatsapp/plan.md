# Implementation Plan: IMP-008 — Twilio WhatsApp

**Branch**: work / contexto008-twilio-whatsapp | **Date**: 2026-10-28 | **Spec**: [spec.md](spec.md)
**Raiz executável**: repositório acima de SDD/. Dependências IMP-004/005 integradas;006 publicado e16dce9.

## Summary

Implementar channels com configuração/histórico, credenciais por referência vinculada ao tenant, verificação oficial de assinatura Twilio e inbox existente. Recepção fica durável em estado received até consumidor de009; sem publicar evento de outbox sem handler. Não criar conversa, enviar mensagem ou anunciar connected sem prova de envio de010.

## Technical Context

**Language/Version**: Python3.12; FastAPI/SQLAlchemy/Alembic existentes.
**Primary Dependencies**: twilio>=9,<10 para RequestValidator oficial; stdlib parse_qsl para formulário limitado. Sem REST externo neste recorte.
**Storage**: PostgreSQL17, channels/channel_connections; inbox/audit/usage existentes.
**Testing**: pytest+mypy estrito+Ruff; PostgreSQL real de FKs/unicidade/corridas/commit; SDK real com tokens sintéticos.
**Target Platform**: Linux/VPS Ubuntu, frontend separado.
**Performance Goals**: webhook<=256KiB,<=100campos,<=10mídias, body<=65536caracteres; CPU local/sem downloads; sem SLA inventado.
**Constraints**: domain puro, Protocol explícito, Depends nos repos, cases sem transação/commit, mesma sessão por request. Configuração/recepção serializam via lock do tenant, preservando ordem existente de equipe/permissão.
**Scale/Scope**: piloto. Serialização por tenant simplifica idempotência/auditoria; pode ser refinada com evidência de volume. Não adiantar dispatcher, automação ou credencial multi-cloud.

## Constitution Check

Pré/pós desenho: PASS nos seis princípios. Dono channels e ports públicos; sem crossinfra. Uso de TenantContext para API. Ingress autentica configuração antes de roteamento e revalida tenant sob lock. Credenciais nunca em DTO/payload/log. Inbox persistida antes de200 via get_session function. Captura pendente não é atendimento concluído nem prova externa.

## Project Structure

src/pousada/modules/channels/{domain/channel.py,domain/message.py,domain/errors.py,domain/ports/channels.py,domain/ports/whatsapp.py,application/use_cases/channels.py,application/use_cases/receive_whatsapp.py,application/errors.py,infrastructure/twilio_webhook.py,infrastructure/persistence/{models,mappers,channels}.py,presentation/{router,webhook_router}.py,presentation/dto/channels.py}
src/pousada/composition/channels.py
migrations/versions/0008_whatsapp_channels.py
shared settings/main/migration registry/tests fixtures integrados pelo orquestrador.

## Phases and ownership

A define domínio/ports primeiro e publica checkpoint; depois persistence/migration/tests. B escreve adapter Twilio/tests em fronteira independente. C implementa casos/DTO/routers/testes após contratos estáveis. Parent integra composition/settings/permissões/registro/docs e revisa. Um único dono por arquivo e por teste; PostgreSQL serializado.

## Research and design

Decisões e alternativas em research.md. Modelo em data-model.md; assinaturas exatas/interfaces em contracts/channels.md. Guia de verificação em quickstart.md. Sem esclarecimento bloqueante; conta/número reais são gate operacional explícito. Não criar outro backend em SDD/.
