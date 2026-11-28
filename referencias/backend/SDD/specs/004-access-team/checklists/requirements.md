> **Nota de vigência (2026-10-28):** esta feature documenta a implementação e evidências históricas sob cookies/sessões. O contrato atual é JWT Bearer stateless, definido pelas decisões BASE-032–036 em [DECISIONS.md](../../../docs/DECISIONS.md) e resumido em [README.md](../../../README.md). Migration 0004 remove sessões e adiciona `auth_version`; não interprete os testes/evidências históricos desta feature como validação do contrato atual.

# Specification Quality Checklist: IMP-004

**Created**: 2026-10-27
**Feature**: [spec.md](../spec.md)
**Purpose**: revisão de requisitos de acesso/equipe antes do código.

## Content Quality

- [x] Quatro jornadas de usuário com aceite independente e escopo delimitado.
- [x] A spec descreve comportamento sem prescrever bibliotecas/stack.

## Requirement Completeness

- [x] FR-001..012 e SC-001..006 verificáveis e vinculados às histórias.
- [x] Expiração, reuso, revogação, conta existente e concorrência explicitados.
- [x] Não há signup SaaS ou provedor externo presumido.
- [x] Segurança, contexto e diferenças DEV/produção são testáveis.
- [x] Decisões técnicas foram delegadas e registradas; sem clarificação bloqueante.

## Feature Readiness

- [x] Dependência IMP-003 integrada e fontes/constitution respeitadas.
- [x] Testes de casos adversariais e dados reais previstos.

## Notes

Revisado pelo orquestrador. A aprovação da spec não comprova implementação ou entrega real de email.
