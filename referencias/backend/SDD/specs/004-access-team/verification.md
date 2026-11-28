> **Nota de vigência (2026-10-28):** esta feature documenta a implementação e evidências históricas sob cookies/sessões. O contrato atual é JWT Bearer stateless, definido pelas decisões BASE-032–036 em [DECISIONS.md](../../../docs/DECISIONS.md) e resumido em [README.md](../../../README.md). Migration 0004 remove sessões e adiciona `auth_version`; não interprete os testes/evidências históricos desta feature como validação do contrato atual.

# Verificação — IMP-004

Revisão independente em 27/10/2026, após os checkpoints Luna c801f8b/76b329a e as correções e20c180/9f774a8. Backend executado na raiz do repositório; PostgreSQL 17.11 real no banco dedicado pousada_test, porta local 55432, com dados sintéticos.

## Comandos executados

| Verificação | Resultado |
| --- | --- |
| uv sync --frozen | Dependências instaladas pelo lockfile. |
| uv run ruff format --check . | 110 arquivos formatados. |
| uv run ruff check . | Passou. |
| uv run mypy src tests | Passou, 91 arquivos. |
| POUSADA_TEST_DATABASE_URL configurada + uv run pytest -q | **75 testes passaram, sem skips**, em 10,69 s. |
| Alembic upgrade → downgrade base → upgrade head | Passou na suíte, inclusive as cinco tabelas adicionadas em IMP-004. |
| POUSADA_DATABASE_URL configurada + uv run alembic check | Nenhuma operação nova; metadata e schema correspondem. |
| Uvicorn real em 127.0.0.1:8008 e requisições HTTP locais | /health e /ready responderam 200; /api/v1/auth/me sem sessão respondeu 401 seguro, todos com X-Request-ID. Startup/shutdown encerraram normalmente. |

A configuração do CI inclui pytest com PostgreSQL e alembic check em processo novo. Os resultados acima são locais; o status da execução remota do GitHub Actions não pôde ser consultado (403).

## Cobertura relevante

- Ativação apenas de identidade existente, confirmação do contato, Argon2id real, senha sem trim e rejeição de conta desativada/não verificada.
- Recuperação, finalidade/expiração/reuso de tokens, logout, expiração de sessão e revogação das sessões anteriores ao reset.
- Convite de uso único, reenvio/cancelamento/expiração, destinatário incorreto, nova conta e preservação da senha da conta existente. Convite pendente não rebaixa alguém que passou a ser proprietário.
- Contexto tenant/pousada, papéis insuficientes, vínculo revogado com efeito imediato, alvos inelegíveis e transferências concorrentes mantendo um proprietário ativo.
- Filtro SQL anterior à paginação para tenants elegíveis e pousadas ativas; ordenação estável e consultas limitadas.
- Cookies HttpOnly/Secure/SameSite/Path sem Domain, CSRF vinculado à sessão, Origin explícito e recusa de Host/origem indevida. CORS preflight recebe correlação e erros preservam envelopes seguros.
- Representação dos DTOs mascara senhas/tokens; erros de validação/autenticação testados não expõem os valores enviados. Falha de entrega registra evento sanitizado.
- Arquitetura: domínio só depende de stdlib/contratos do domínio, ports ficam em domain/ports, application só pode acessar presentation/dto, e módulos não importam infraestrutura de outro.

## Concorrência reproduzida

test_access_races.py usa locks PostgreSQL reais e barreiras de execução, sem esperar o tempo real de expiração. Comprova:

1. Login que já verificou a senha antiga não cria sessão após reset concorrente.
2. Dois consumidores do mesmo token carregado antes da disputa produzem um reset e um erro; apenas uma auditoria de reset é gravada.
3. Token que vence durante a espera do lock é recusado e a credencial permanece intacta.
4. Dois aceites de convite produzem um único vínculo/aceite.
5. Logout e reset concorrentes seguem a mesma ordem de locks, e a sessão antiga deixa de autenticar.
6. Convite que vence enquanto aguarda o usuário destinatário também é recusado.

Os casos 3 e 6 falharam antes da correção da consulta do relógio e passaram depois. O teste de metadata em processo novo também detectou imports ausentes e divergências de FK que eram ocultadas pelos imports prévios do pytest; ambos foram corrigidos.

## Convergência e limites

Foram avaliados 12 FR, 6 SC, 12 cenários de aceite, 13 decisões de plano e os 6 princípios da constitution. Os sete achados T025–T031 estão concluídos; a revisão final não encontrou trabalho remanescente no recorte. Histórias e cenários são comprovados pelos testes acima, sem declarar o restante do roadmap concluído.

SMTP foi exercitado com double de STARTTLS/autenticação/envio; nenhuma mensagem externa foi enviada. O frontend separado não foi executado. A suíte ainda apresenta um aviso conhecido de depreciação Starlette/TestClient/httpx, sem filtro para escondê-lo. IMP-005, incluindo outbox/worker completo, permanece planejado; G0 ainda depende dele.

## Revisão posterior do responsável — apresentação e respostas

Em 27/10/2026, a apresentação técnica foi movida para shared/presentation; os routers de negócio passaram a retornar JSONResponse/Response nativos, preservando DTOs públicos e payloads. Erros concretos de domínio/aplicação ficaram nas respectivas camadas dos módulos, derivados de DomainError/UseCaseError. HealthResponse/ErrorResponse próprios e o pacote presentation da raiz foram removidos.

Verificação dessa revisão: Ruff check passou; Ruff format --check confirmou 115 arquivos; mypy verificou 96 arquivos; **80 testes passaram sem skips em 11,71 s**, com o aviso conhecido de Starlette/httpx. A suíte inclui categorias de erro, tradução HTTP segura, arquitetura, preservação de cookies/CSRF, autorização, concorrência e comparação schema/metadata em processo novo. Os novos testes de domínio/caso de uso exercitam a entidade inválida e a rejeição de argumentos antes de abrir uma UoW.

A primeira execução encontrou a base dedicada de testes parada; após reiniciar o container existente, a regressão completa passou. Nenhum schema de produção foi usado ou alterado.
