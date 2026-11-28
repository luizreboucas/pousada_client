> **Nota de vigência (2026-10-28):** esta feature documenta a implementação e evidências históricas sob cookies/sessões. O contrato atual é JWT Bearer stateless, definido pelas decisões BASE-032–036 em [DECISIONS.md](../../../docs/DECISIONS.md) e resumido em [README.md](../../../README.md). Migration 0004 remove sessões e adiciona `auth_version`; não interprete os testes/evidências históricos desta feature como validação do contrato atual.

# Research — IMP-004

- Decision: auth própria com Argon2id e sessão opaca no banco. Rationale: implementação local verificável sem escolher provedor SSO; autorização consulta estado atual em vez de claims antigas. Alternatives: JWT e provedor externo exigiriam decisões/serviços desnecessários nesta base.
- Decision: cookies HttpOnly/Secure em produção, CSRF vinculado à sessão e Origin permitido explícito. Rationale: proteção real de mutações num frontend separado.
- Decision: sessão 12h, ativação 24h, recuperação 1h e convite 48h; senha 12..128 caracteres. Rationale: defaults operacionais explícitos e configuráveis, para revisão do responsável.
- Decision: tokens de 256 bits, hashes SHA-256 e consumo transacional one-use. Rationale: padrão simples para segredos aleatórios de alta entropia; não usar senha padrão.
- Decision: FileEmailSender só DEV, armazenamento privado; SMTP TLS configurável. Rationale: validar fluxos locais sem alegar envio real e suportar transporte de produção sem fixar fornecedor.
- Decision: papéis fixos por tenant abrangem suas pousadas; nenhuma ACL granular ainda. Rationale: recorte mínimo compatível com RF e decisão delegada.
- Decision: transferências sob lock de tenant e regra no caso de uso, não no save. Rationale: preservar exatamente um owner e permitir demover/promover atomicamente.
- Decision: audit_events mínimo antecipado e reutilizável por IMP-005. Rationale: mutações de credencial/permissão exigem rastreabilidade atômica já agora.

Pesquisa Luna somente leitura + decisões do orquestrador sob autorização de autonomia. Nenhuma decisão de preço, assinatura, provedor de LLM ou WhatsApp foi tomada aqui.
