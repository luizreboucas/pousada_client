# Data Model — IMP-001

Não há entidades persistidas. Tipos da borda:

- Settings: nome da aplicação e ambiente conhecido; configuração inválida impede startup.
- HealthResponse: status literal ok.
- ErrorResponse: code, message e request_id; nenhum detalhe interno ou traceback.

Esses tipos não criam entidades de domínio nem tabelas futuras.
