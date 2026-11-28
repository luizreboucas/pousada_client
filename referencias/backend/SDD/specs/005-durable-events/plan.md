# Implementation Plan: IMP-005 — Processamento durável

**Branch**: `005-durable-events` | **Date**: 2026-10-28 | **Spec**: [spec.md](spec.md)
**Input**: spec.md; docs/roadmap.md IMP-005; DESIGN §§8,14,15 e schemas §12.

## Summary

Outbox/inbox/usage em PostgreSQL; worker com transações curtas de claim e settle e chamada externa fora delas. API mantém get_session como dono da transação; casos de uso enfileiram emails por port, sem commit. Auditoria existente é reaproveitada. SMTP incerto não é reenviado cegamente.

## Technical Context

**Language/Version**: Python 3.12.
**Primary Dependencies**: FastAPI, SQLAlchemy async/asyncpg, Alembic; cryptography/Fernet para envelopes privados, sem criptografia caseira.
**Storage**: PostgreSQL 17; arquivo privado apenas no adapter de email de desenvolvimento.
**Testing**: pytest, PostgreSQL dedicado, mypy estrito, Ruff.
**Target Platform**: Linux local e futura VPS Ubuntu.
**Project Type**: monólito modular/API + CLI worker.
**Performance Goals**: selecionar lote limitado com SKIP LOCKED; nenhuma transação aberta durante chamada externa; sem meta de throughput comercial inventada.
**Constraints**: repositórios infra com Depends(get_session, scope="function"); domain puro, Protocol explícito; nenhuma UoW ou Container; bearer JWT preservado.
**Scale/Scope**: somente IMP-005 e migração da entrega de email existente; sem broker, scheduler genérico, relatórios ou webhook público.

## Constitution Check

Pré/pós desenho: PASS. I simplicidade: contratos pequenos específicos; II ports puros, factories composition e cases diretos; III fontes preservadas; IV tenant confiável e preflight atual; V outbox atômica e efeitos externos fora de transações; VI testes reais de disputa/commit/migrations; decisões pendentes de fornecedor/capacidade não são fabricadas.

## Project Structure

Raiz de implementação: repositório, um nível acima de SDD/. Não criar backend dentro de SDD.

```text
SDD/specs/005-durable-events/{spec,plan,research,data-model,quickstart,tasks}.md
SDD/specs/005-durable-events/contracts/processing.md
src/pousada/shared/domain/events.py
src/pousada/shared/domain/ports/{outbox,inbox,usage,event_handler,email_queue}.py
src/pousada/shared/infrastructure/{event_models,event_repositories,worker,email_queue,mail}.py
src/pousada/shared/presentation/worker_cli.py
src/pousada/composition/{worker,providers,identity,tenancy}.py
src/pousada/modules/identity/application/use_cases/access_links.py
src/pousada/modules/tenancy/application/use_cases/invitations.py
migrations/versions/0005_durable_events.py
tests/{unit,integration,api}/...
```

**Structure Decision**: shared contém capacidade transversal; regras de elegibilidade de identity/tenancy usam seus ports públicos e dados atuais, sem importar infraestrutura de outro módulo na aplicação. Composition conecta factories/adapters. Interfaces e assinaturas estão em contracts/processing.md.

## Phase 0 — Research

Concluída em research.md: dedup NULL, lease fencing, SMTP incerto, envelope cifrado, stale links e reuso de auditoria. Nenhuma clarificação bloqueante; defaults sob delegação registrados.

## Phase 1 — Design

Contratos congelados antes de delegar. Frente A: domain/ports, modelos/repositórios e migration + testes de PostgreSQL. Frente B: worker, cifragem/fila/entrega, casos de email e unitários, usando contratos A. Orquestrador: composição/HTTP, configuração/deps, logs e integração/revisão. Arquivos compartilhados têm um único proprietário por ciclo.

## Validation and convergence

Cobrir FR/SC com testes proporcionais; serializar suítes PostgreSQL no mesmo banco. Executar skill converge após implementação e anexar tarefas corretivas se houver lacunas; integrar e publicar só com checks relevantes passando. Registrar evidência e limitações em verification.md e decisões em docs/DECISIONS.md.
