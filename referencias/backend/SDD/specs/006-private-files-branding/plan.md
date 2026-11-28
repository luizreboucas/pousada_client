# Implementation Plan: IMP-006 — Arquivos privados e marca

**Branch**: `006-private-files-branding` | **Date**: 2026-10-28 | **Spec**: [spec.md](spec.md)
**Input**: roadmap IMP-006 e fontes oficiais; G0 publicado em cdd433f.

## Summary

Módulo knowledge passa a possuir arquivos e seus ports públicos. Tenancy referencia o mesmo FileRepository para logo, sem duplicar armazenamento. Guardar bytes localmente por UUID e metadados privados no PostgreSQL; marca versionada e auditada sob lock do tenant. Reusar TenantContext para validação de vínculo/contato/direito de piloto, preservando session request e Bearer JWT.

## Technical Context

**Language/Version**: Python3.12.
**Primary Dependencies**: FastAPI/SQLAlchemy/Alembic existentes; python-multipart para UploadFile e Pillow para validar imagens reais fora do event loop.
**Storage**: PostgreSQL17 e volume local privado fora da árvore pública.
**Testing**: pytest+mypy estrito+Ruff; PostgreSQL e filesystem temporário reais.
**Target Platform**: Linux/VPS Ubuntu, frontend separado.
**Project Type**: backend API/CLI.
**Performance Goals**: leitura do corpo limitada a maior arquivo permitido+overhead; I/O/decodificação bloqueantes em thread; lotes de reconciliação limitados.
**Constraints**: domain puro; Protocol explícito; application só DTO de apresentação; composition factories, Depends diretamente em infra, sem commits nos cases; nenhuma sessão entre tarefas.
**Scale/Scope**: arquivo até25MiB em memória após parser limitado, adequado ao piloto; sem streaming/plataforma de objetos ou ETL antecipado. Não impor limites de plano comercial.

## Constitution Check

Pré/pós desenho: PASS nos seis princípios. Port de armazenamento único no módulo proprietário; cases usam TenantContext público e autorização por capability atual. Bytes e banco não são transação distribuída: compensação quando possível e reconciliação administrativa com carência. Preview/JSON não prometem frontend implementado. Defaults técnicos registrados em DECISIONS.

## Project Structure

Raiz da aplicação: repositório acima de SDD/.

```text
src/pousada/modules/knowledge/{domain,application/use_cases,infrastructure,presentation/dto}/...
src/pousada/modules/tenancy/{domain/branding.py,domain/ports/branding.py,application/use_cases/branding.py,infrastructure/persistence/branding.py,presentation/dto/branding.py,presentation/branding_router.py}
src/pousada/composition/{knowledge,branding}.py
src/pousada/shared/presentation/body_limit.py
src/pousada/files.py
migrations/versions/{0006_private_files,0007_tenant_branding}.py
tests/{unit,integration,api}/...
SDD/specs/006-private-files-branding/{spec,plan,research,data-model,quickstart,tasks}.md
```

Frente arquivos define/commita primeiro FileRecord/FilePurpose/FileRepository/FileStorage/FileInspector/FileLimits. Depois, implementa arquivos/local validator/reconciliação/API em paralelo à frente tenancy de marca. Orquestrador integra composição/configuração/body-limit/metadata e revisão. Uma migration de arquivos precede a de marca, mesmo pertencendo ao mesmo pacote IMP-006. Não compartilhar arquivos entre agentes.

## Phase 0 — Research

Concluída em research.md. D-02 de vetores/embeddings não afeta armazenamento; retenção e regras comerciais não são fechadas silenciosamente. Limites/paletas são defaults técnicos do incremento.

## Phase 1 — Design and contracts

Contratos em contracts/files-branding.md; modelo em data-model.md; guia verificável em quickstart.md. Gates rechecados: nenhum requisito de frontend, ETL ou serviço externo antecipado.

## Validation

Testar conteúdo/limites e traversal/symlinks sem depender do tipo declarado; DB rollback, FK cross-tenant e lock/version em PostgreSQL real; API Bearer/capabilities e ETags privados; cleanup com inexistência real de metadado e carência. Converge após implementação, tarefas corretivas e publicação sequencial.
