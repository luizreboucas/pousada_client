> **Nota de vigência (2026-10-28):** este artefato registra o desenho e a evidência históricos de IMP-002. O contrato Unit of Work foi substituído pelas decisões BASE-029–031 em [DECISIONS.md](../../../docs/DECISIONS.md): transação na dependência HTTP ou `sessions.begin()` por operação CLI/worker, sem Unit of Work/Container. Consulte também [DESIGN.md](../../../docs/DESIGN.md) para a arquitetura atual.

# Implementation Plan: IMP-002 — Persistência e Unit of Work

**Branch**: `implementation/imp-002` | **Date**: 2026-10-26 | **Spec**: [spec.md](spec.md)
**Input**: IMP-002 e fundação revisada do IMP-001.

## Summary

Adicionar SQLAlchemy async/asyncpg, Alembic, composição de engine/session factory por processo e uma UnitOfWork pequena com Protocol puro. Verificar atomicidade e isolamento em PostgreSQL 17 real. Acrescentar readiness sem tornar liveness dependente do banco.

## Technical Context

**Language/Version**: Python 3.12.
**Primary Dependencies**: SQLAlchemy 2.x, asyncpg, Alembic; pytest-asyncio para integração.
**Storage**: PostgreSQL 17; conexões reais no ambiente de teste.
**Testing**: pytest com marcador integration, banco dedicado explicitamente configurado, e AST para limites de domínio.
**Target Platform**: Linux local/CI; VPS futura.
**Project Type**: backend modular.
**Performance Goals**: readiness com timeout limitado <=5s no teste; nenhum SLA de negócio.
**Constraints**: nenhuma tabela de negócio ou framework próprio; Session nunca atravessa um port puro.
**Scale/Scope**: engine/factory por processo, UoW por operação, uma sequência Alembic.

## Constitution Check

I: classes pequenas, sem repositório genérico. II: UnitOfWork/Factory em shared/domain/ports, adapter explicitamente herda Protocol. III: apenas IMP-002. IV: teste dedicado e sem endpoint administrativo. V: commit/rollback explícitos e sessões distintas. VI: integração PostgreSQL real e checks de arquitetura. Gates PASS antes/depois do plano.

## Project Structure

### Documentation (this feature)

SDD/specs/002-persistence-uow/{spec,plan,research,data-model,quickstart,tasks}.md e contracts/transaction.md.

### Source Code (repository root)

```text
src/pousada/shared/domain/ports/unit_of_work.py
src/pousada/shared/infrastructure/{database,unit_of_work,settings}.py
src/pousada/bootstrap/{container,dependencies}.py
src/pousada/main.py
src/pousada/presentation/{health,dto}.py
alembic.ini
migrations/env.py, script.py.mako, versions/0001_persistence_baseline.py
compose.yaml
docker/postgres/init-test-db.sql
tests/integration/{conftest,test_unit_of_work,test_migrations}.py
tests/architecture/test_imports.py
tests/api/test_readiness.py
```

A raiz de implementação é o pai de SDD/. Migrations usam Base declarativa em infraestrutura e nenhuma entidade de domínio. A revisão baseline pode ser vazia, criando somente o versionamento Alembic; tabelas de negócio entram em IMP-003. Registrar o modo de carregar metadata para próximos módulos. Testes de UoW usam tabela de prova exclusivamente no fixture, nunca migration de produção.

## Transaction and resources

Port UnitOfWork: async context manager + commit(); Factory: __call__ retorna unidade nova. Implementação SqlAlchemyUnitOfWork(UnitOfWork) recebe async_sessionmaker. A sessão concreta é acessível apenas à infraestrutura/repositórios e protegida contra uso fora do contexto. Entrada inicia transação; commit é único e explícito; saída faz rollback se necessário e sempre fecha. Reentrada/reutilização incorreta e commit fora de contexto são erros de uso. Não compartilhar AsyncSession entre tarefas.

Database agrega engine e session factory, criados no lifespan quando URL estiver configurada e descartados no shutdown. Sem URL, /health segue funcionando e /ready retorna 503. URL é SecretStr opcional em Settings, validada para PostgreSQL+asyncpg sem ecoar entradas. Operações que exigem banco falham claramente se não houver configuração. Nenhum uso de create_all para evolução de produção.

## Readiness and tests

GET /health permanece 200 {status:ok}; GET /ready retorna 200 {status:ok} ou 503 {status:unavailable}, com timeout máximo do plano e sem URL/erro interno. Composição via container e construtores, Depends só borda/providers.

Testes integration requerem POUSADA_TEST_DATABASE_URL para banco cujo nome termina em _test; a ausência permite skip explícito local, mas CI e aceite usam URL real e não permitem skips. Compose local oferece PostgreSQL com DB desenvolvimento e DB de teste separado via script inicial. A CI usa serviço PostgreSQL 17 e URL de teste. A imagem já está disponível no ambiente do orquestrador em 127.0.0.1:55432/pousada_test (usuário/senha sintéticos pousada).

## Complexity Tracking

Sem violações. Driver asyncpg escolhido por integração direta ao SQLAlchemy async. Baseline vazia serve para provar upgrade/downgrade sem antecipar entidades.
