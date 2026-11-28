# Research — IMP-003

- Decision: slugs explícitos e unique(tenant_id, slug) para pousadas. Rationale: chave de repetição estável e múltiplas unidades por tenant. Alternative: derivar de nome quebraria identidade após renomear.
- Decision: usuário global com e-mail normalizado e auth_subject opcional até IMP-004. Rationale: não fixar provedor nem dar login implícito; UUID interno é a identidade.
- Decision: concessão de piloto mantém granted_at/granted_by; seed não altera concessão existente nem reativa suspensão. Rationale: rastreabilidade antes da auditoria transversal.
- Decision: locks transacionais por tenant slug/e-mail em ordem estável, com constraints de unicidade. Rationale: repetição concorrente segura sem retry cego ou sessão compartilhada.
- Decision: CLI --config JSON + --actor; nenhum endpoint. Rationale: operações administrativas sem resolver auth indevidamente em IMP-003.
- Decision: sessão sem autobegin e sem reset após close. Rationale: garante o limite explícito também se um repository for retido fora da UoW.

Autenticação real, senha, tokens e equipes são IMP-004. Decisões delegadas pelo usuário; registrar em DECISIONS.md. Nenhuma clarificação bloqueante.
