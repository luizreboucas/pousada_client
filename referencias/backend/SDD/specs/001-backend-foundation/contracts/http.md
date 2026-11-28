# Contratos HTTP — IMP-001

- GET /health: 200, application/json, corpo {"status":"ok"}.
- Falha de rota: 404 com code/message/request_id.
- Falha de validação: 422 com code/message/request_id, sem ecoar entrada sensível.
- Erro inesperado: 500 genérico com code/message/request_id, sem traceback ou mensagem interna.
- X-Request-ID: identificador gerado pelo servidor, consistente com o corpo de erro.

Não há endpoints de negócio, de seed ou debug. A documentação OpenAPI padrão do FastAPI pode existir.
