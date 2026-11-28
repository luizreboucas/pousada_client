# Implementation Plan: Criação e reconstituição de agregados
Date:29/10/2026. Base:36109eb, IMP-010-A publicado/verificado461 testes.
Implementation root: raiz acima de SDD/, src/, tests/ e docs/.

## Summary
Aplicar BASE-076 com classmethods puros concretos. Construtor/__post_init__ compartilha invariantes.
Create explicita estado inicial e recebe IDs/clock quando o fluxo atual os fornece.
Reconstitute recebe snapshot completo e retorna cls(...) preservando valores; nunca chama create.
Factories já públicas mantêm assinaturas compatíveis. Transições por replace permanecem.

## Technical Context
Python3.12 dataclasses frozen, tipos stdlib e enums atuais. Nenhuma dependência/schema/port/API novos.
Métodos keyword-only para novos contratos quando adequado, sem substituir signatures de create existentes.
Mappers por entidade usam nomes explícitos *_to_domain, sem alias legado desnecessário; atualizar seus imports internos/testes.
Não empurrar campos técnicos ORM não representados para o domínio. Preservar IDs UUID5 em conversations.

## Constitution Check
I–VI PASS pré/pós: implementação específica, quatro camadas, domain puro, ports existentes,
testes proporcionais e sem nova funcionalidade/comercial. BASE-076 é decisão explícita do responsável.

## Ownership and project structure
A — identity/tenancy:
User, Tenant, Property, Membership, Invitation, Branding, PropertyProfile (7).
Owner: módulos identity e tenancy domínio, casos de uso/presentation CLI que criam essas entidades,
infra/persistence e testes próprios existentes/novo tests/unit/test_identity_tenancy_lifecycle.py.
Excluir tipos Credential, AccessTokenClaims, ActionToken, PendingEmail; não renomear outras áreas.

B — catalog/knowledge:
ResourceType, Resource, Service, RateRule, CatalogPolicy, CommercialMedia, FileRecord (7).
Owner: módulos catalog e knowledge domínio, casos de uso, infra/persistence e testes próprios;
novo tests/unit/test_catalog_files_lifecycle.py. Sem alterar armazenamento físico.

C — conversations/channels:
Contact, ContactIdentity, Conversation, Message, Handoff, Notification, ConversationPolicy, Dispatch,
Channel, ChannelConnection (10).
Owner: os dois módulos, seus casos de uso, infra/persistence e testes próprios;
novo tests/unit/test_conversation_channel_lifecycle.py.
Não editar adapters SDK/HTTP de Twilio salvo import realmente afetado; manter assinaturas de ports intactas.

Parent:
docs/AGENTS, governança, teste arquitetural de fronteira somente se comprovar regra com utilidade,
integração/revisão, Ruff/mypy/suíte real, converge, verificação e pushmain.
Um worktree por frente, nenhuma edição em módulos alheios. A/B/C aditivos podem rodar em paralelo,
pois cada dono migra seus factories e consumidores juntos e conserva construtores/contratos existentes.
PostgreSQL só no pai, um teste mutante por vez.

## Verification
Testes de domínio/restauração específicos e fakes tipados. Exercitar estados históricos, version0,
UUID5, opcionais e invariantes inválidas. Sem testes que só comparem duas chamadas equivalentes.
Ruff/formato/mypy e regressão real completa após integração; migrations permanecem inalteradas.
