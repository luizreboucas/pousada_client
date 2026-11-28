> **Nota de vigência (2026-10-28):** esta feature documenta a implementação e evidências históricas sob cookies/sessões. O contrato atual é JWT Bearer stateless, definido pelas decisões BASE-032–036 em [DECISIONS.md](../../../docs/DECISIONS.md) e resumido em [README.md](../../../README.md). Migration 0004 remove sessões e adiciona `auth_version`; não interprete os testes/evidências históricos desta feature como validação do contrato atual.

# Quickstart — IMP-004

Na raiz do backend: instalar pelo lockfile, aplicar migrations e provisionar piloto com o CLI de IMP-003. Configurar .env com URL do banco e modo de entrega local; não usar credencial real nos exemplos.

```sh
uv sync --frozen
uv run alembic upgrade head
uv run uvicorn pousada.main:create_app --factory --host 127.0.0.1 --port 8000
```

Solicitar ativação do email já provisionado com `Origin: http://localhost:3000`. O adapter DEV grava a mensagem em `.private-mail/` (diretório `0700`, arquivos `0600`), ignorado pelo Git; não imprime token nem oferece endpoint público de mailbox. O frontend lê o token do link e o envia no corpo de `/api/v1/auth/activation/confirm`, junto à nova senha. Fazer login em `/api/v1/auth/login` armazena os cookies `pousada_session` (HttpOnly) e `pousada_csrf` (acessível ao frontend), ambos `SameSite=Lax`, `Path=/`, sem `Domain` e com prazo de 12 horas. GETs autenticados enviam o cookie de sessão; mutações autenticadas enviam também `X-CSRF-Token` com o valor do cookie CSRF e `Origin` permitido. Login, ativação, recuperação e aceite de convite também exigem `Origin` permitido. Logout/reset invalidam acesso conforme contrato.

A lista local padrão é explícita: `http://localhost:3000`, `http://localhost:8000` e `http://127.0.0.1:8000`. Configure POUSADA_PUBLIC_APP_URL para a base dos links (default http://localhost:3000), independente da ordem das origens. Não inferimos confiança do cabeçalho Host. Produção exige URL pública HTTPS incluída nas origens, cookies Secure e SMTP autenticado com STARTTLS. O envio externo não é executado nesta validação. Enquanto o frontend separado não existe, um cliente HTTP local pode consumir o token do arquivo privado no corpo da confirmação.

Verificação: rodar a suíte completa em banco `_test`, Ruff e mypy. O adapter SMTP foi testado com double; nenhum provedor externo recebeu mensagem.
