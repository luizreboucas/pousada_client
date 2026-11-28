# Implementation Plan: IMP-007 — Catálogo operacional

**Date**:2026-10-28 | **Spec**:[spec.md](spec.md). **Raiz executável**: repositório acima de SDD/.

## Summary

Completar perfil comercial de pousada em tenancy e implementar catalog com categorias/recursos/serviços, preços simples, políticas textuais vigentes e mídias privadas publicadas. Reusar TenantContext, auditoria, FileRepository/FileStorage. CRUD arquiva, edições têm versão e transação request existente. Nenhuma agenda/cobrança/IA é implementada aqui.

## Technical Context

**Language/Version**: Python3.12, FastAPI/Pydantic, SQLAlchemy/Alembic existentes; sem novas bibliotecas.
**Storage**: PostgreSQL17 e volume privado de006.
**Testing**: pytest/asyncio, Ruff/mypy estrito; PostgreSQL real e filesystem temporário para integridade/locks/publicação.
**Target Platform**: Linux/VPS Ubuntu; frontend separado.
**Performance Goals**: listagens<=100, mídia limitada pelos caps de006; sem SLA numérico. Consultas elegíveis preservam paginação.
**Constraints**: domain puro/ports Protocol; cases só DTO como exceção, sem commits/UoW. Infra Depends(get_session,function). Escopo tenant/property explícito, sem importar infra alheia. Fábricas em composition.
**Scope**: perfil, ofertas, preço por data/unidade/moeda, políticas declarativas e materiais. Sem sazonalidade/condições/prioridade/total de estadia, mudança de inventário já criado ou dados reais presumidos.

## Constitution Check

Pré/pós desenho: seis princípios PASS. Perfil pertence a tenancy; catalog usa valores/ports públicos. AmenityFact puro compartilhado tem dois consumidores imediatos. Preço/estoque/hóspedes separados; recursos imutáveis nas dimensões até013. Eventuais termos reais são dados de entrada, não regras inventadas. Compartilhamento valida publicação/escopo/arquivo atual antes dos bytes. Audit atômico por request, sem efeitos externos.

## Project Structure and ownership

A: shared/domain/amenity.py; modules/catalog/domain/{catalog,errors}.py,domain/ports/catalog.py; infraestrutura persistência core e migration0009_catalog_core.py; testes correspondentes. Publicar domínio/ports primeiro.
B: catalog/application/{errors,use_cases/catalog}.py,presentation/{dto/common,dto/catalog,router}.py, testes core. Consome A.
C: tenancy/domain/property_profile.py,domain/ports/property_profile.py,application/use_cases/property_profile.py,infra/persistence/property_profile{,_models}.py,presentation/{dto/property_profile,profile_router}.py; migration0012_property_profiles.py e testes. Usa AmenityFact de A.
D: catalog/domain/pricing.py,domain/ports/pricing.py,application/use_cases/pricing.py,infra/persistence/pricing{,_models}.py,presentation/{dto/pricing,pricing_router}.py; migration0010_catalog_pricing.py e testes. Consome core A e erros/DTO comum B.
E: catalog/domain/media.py,domain/ports/media.py,application/use_cases/media.py,infra/persistence/media{,_models}.py,presentation/{dto/media,media_router}.py; migration0011_commercial_media.py e testes. Consome A/B e ports públicos de006.
Parent: composition/settings/permissões/main/registro/fixtures/docs/revisão. Um dono por arquivo; mudanças comuns são coordenadas. Migrações ordenadas9→10→11→12 mesmo quando o código for paralelo. PostgreSQL somente após integração pelo parent/slot explícito.

## Contracts

Assinaturas/fronteiras em contracts/core.md,profiles.md,pricing.md,media.md. Modelos resumidos em data-model.md; decisões/alternativas em research.md; guia em quickstart.md. Cada frente registra checkpoint de contratos antes de seus consumidores implementarem e comunica qualquer ajuste, sem silenciosamente mudar nomes. Nenhuma clarificação bloqueante.
