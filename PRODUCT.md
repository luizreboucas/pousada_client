# Produto do frontend

## Platform

web

## Stack

React, Vite, TypeScript strict, TanStack Query e React Router. UI `Nome.tsx` e hook
`Nome.model.tsx` com TanStack, ou `Nome.model.ts` sem TanStack/necessidade de TSX.
Arquitetura e convenções em `README.md`.

## Users

Proprietários, gestores e atendentes de pousadas. Operam atendimento e reservas em
computador e celular; os hóspedes conversam pelo WhatsApp.

## Product Purpose

Centralizar conversas, intervenção humana, documentos publicados, configuração do
assistente, catálogo, agenda e reservas manuais, com isolamento por empresa/pousada.

## Brand Commitments

O responsável exige fidelidade ao protótipo `recepcao.html`, já apresentado ao cliente.
O HTML original é autoridade visual; ver `DESIGN.md`. Interface em português do Brasil.
Não redesenhar, substituir identidade ou criar dados e resultados de demonstração no produto.

## Capabilities and Constraints

Implementar FE-001–FE-005 usando a API existente. Assinatura, cobranças de hóspedes,
Instagram, relatórios completos e pós-estadia dependem de entregas futuras do backend.
Não persistir JWT em disco ou no armazenamento do navegador. Chaves de IA e canal
pertencem ao backend. Encaminhamentos e confirmações dependem das respostas reais.

## Evidence on Hand

`recepcao.html`, OpenAPI em `referencias/backend/docs/postman/`, requisitos/roadmap
em `referencias/backend/docs/` e implementação da API no projeto irmão `agentes_pousada`.

## Accessibility & Inclusion

Teclado, foco visível, rótulos, estados com texto, composição responsiva e mensagens
de falha compreensíveis. A aparência deve conservar a referência em todos os estados.
