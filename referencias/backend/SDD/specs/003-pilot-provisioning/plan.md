# Implementation Plan: IMP-003 — Provisionamento do piloto

**Branch**: `implementation/imp-003` | **Date**: 2026-10-26 | **Spec**: [spec.md](spec.md)
**Input**: roadmap IMP-003 e persistência integrada.

## Summary

Criar identidade global mínima e tenancy com domínio puro, DTOs compartilhados, ports explícitos e repositórios/mappers SQLAlchemy. Provisionar por CLI com uma UoW e travas transacionais de idempotência. Nenhum endpoint administrativo aberto.

## Technical Context

**Language/Version**: Python 3.12.
**Primary Dependencies**: stack existente; email-validator somente para EmailStr na borda se necessário.
**Storage**: PostgreSQL 17, migration sucessora da baseline.
**Testing**: pytest e PostgreSQL real para provisionamento/constraints; unitários de domínio/casos de falha e arquitetura.
**Target Platform**: CLI local/administrativa e futuros consumidores internos.
**Project Type**: backend modular.
**Performance Goals**: nenhuma meta de volume artificial; seed deve terminar sem polling ou serviço externo.
**Constraints**: sem senha padrão, verificação fictícia, rota pública, trial, assinatura ou abstração genérica de repositórios.
**Scale/Scope**: quatro tabelas de negócio e contexto mínimo.

## Constitution Check

I: tipos e classes específicos, sem antecipar auth. II: domain puro, ports no domínio, implementadores declaram Protocol, use case recebe DTO da apresentação. III: somente IMP-003; registro das decisões. IV: escopo explícito e nenhuma rota administrativa sem auth. V: uma transação, locks e índices protegem identidade. VI: provas PostgreSQL e fakes somente nos testes unitários. Gates PASS antes/depois do plano.

## Project Structure

### Documentation (this feature)

SDD/specs/003-pilot-provisioning/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/provisioning.md.

### Source Code (repository root)

```text
src/pousada/modules/identity/domain/{user,ports/user_repository}.py
src/pousada/modules/identity/infrastructure/persistence/{models,mappers,user_repository}.py
src/pousada/modules/tenancy/domain/{tenant,property,membership,errors}.py
src/pousada/modules/tenancy/domain/ports/{repositories,unit_of_work,provisioning_lock}.py
src/pousada/modules/tenancy/application/use_cases/{provision_pilot,resolve_context}.py
src/pousada/modules/tenancy/presentation/{cli,dto/provision_pilot}.py
src/pousada/modules/tenancy/infrastructure/{unit_of_work,persistence/*}.py
src/pousada/shared/application/tenant_context.py
src/pousada/bootstrap/container.py
scripts/seed_pilot.py
migrations/versions/0002_pilot_tenancy.py
tests/unit/test_tenancy_domain.py
tests/integration/test_pilot_provisioning.py
```

A raiz é o pai de SDD/. Arquivos pequenos podem ser agrupados dentro de sua responsabilidade, com nomes explícitos. Modelos de identity só são importados por sua infraestrutura e pelo registro de metadata no bootstrap/Alembic. Tenancy consome o port público de usuários, não o model de outro módulo.

## Data and idempotence

Ver data-model.md. Slugs explícitos são chaves estáveis, nunca derivados silenciosamente de nomes. Normalizar e-mail global com strip/lower; colisões conflitantes falham. Criar usuário sem senha e email_verified_at nulo; auth_subject é nullable até o binding real de IMP-004. Não criar planos, trial ou subscriptions.

A UoW de tenancy estende o contrato puro compartilhado e reúne os repositórios; a implementação herda SqlAlchemyUnitOfWork e declara TenancyUnitOfWork. Compartilhar a mesma sessão com o UserRepository público. Configurar sessionmaker com autobegin=False e close_resets_only=False, para impedir reabertura de transação fora do contexto; os repositórios fazem flush quando necessário e não commit.

Antes de procurar/criar, adquirir advisory transaction locks estáveis para slug do tenant e e-mail do proprietário, em ordem global determinística. Port ProvisioningLock é puro; adapter PostgreSQL usa hash de 64 bits e SQL parametrizado. Isso protege repetição concorrente, inclusive usuário global compartilhado entre tenants. Constraints continuam sendo a garantia final.

Tenant existente: exigir mesmos dados de identidade/proprietário e estado de piloto ativo; conflito não reativa nem sobrescreve. Propriedade existente por tenant/slug deve coincidir em nome/fuso. Uma nova propriedade pode ser acrescida; não remover as anteriores. O seed jamais transfere owner. Registrar timestamp/ator da concessão administrativa, preservando o original em repetição.

## Context and CLI

TenantContext imutável com tenant_id, membership_id, user_id e property_id opcional. ResolveContext é uso interno: validar usuário/vínculo ativos, tenant ativo/piloto e property compatível; usuário informado é uma identidade já confiável pelo chamador, não prova de autenticação. IMP-004 será a borda que autentica esse chamador. Repositórios de objetos scoped exigem tenant_id; IDs incompatíveis retornam ausência/erro seguro.

scripts/seed_pilot.py delega a presentation/cli.py, que lê JSON por --config e autoria explícita por --actor, monta dependências pelo container e executa o caso de uso. Segredos não são parâmetros do JSON; URL vem de Settings. Retorno JSON contém somente IDs/estado, sem credenciais. Erros de uso/conflito são claros e não expõem URL. Sem endpoints novos de tenant/provisionamento.

## Complexity Tracking

Duas travas transacionais pequenas existem somente para idempotência concorrente do seed; não criar sistema genérico de lock distribuído. Autoria/data da concessão são metadados mínimos até auditoria transversal IMP-005.
