# Contratos — IMP-003

CLI: uv run python scripts/seed_pilot.py --config /caminho/pilot.json --actor operador-local

O JSON tem tenant_name, tenant_slug, owner_name, owner_email e properties: lista de {name, slug, timezone}. Repetição equivalente retorna os mesmos IDs; adição de slug de propriedade cria só a nova. Dados de identidade incompatíveis geram conflito, sem overwrite. Revogar `pilot_access_enabled` conserva data e autoria da concessão como histórico, e o seed não reativa o acesso.

ProvisionPilot recebe Command compartilhado com a borda CLI e autoria explícita; devolve IDs tipados de empresa, usuário/vínculo e uma lista `properties` de objetos `{id, slug}`. Todos os ports usam tipos puros e todos os efeitos usam uma UoW. O resolvedor interno de contexto exige tenant/usuário e pousada opcional, valida seus vínculos e recusa pousadas inativas.

Não há endpoint público de provisionamento nem autenticação fictícia. Nenhuma senha ou token é impresso. O proprietário continua com e-mail não verificado até IMP-004.
