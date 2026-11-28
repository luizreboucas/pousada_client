# Implementation Plan: IMP-001 — Fundação executável

**Branch**: `implementation/imp-001` | **Date**: 2026-10-26 | **Spec**: [spec.md](spec.md)
**Input**: pacote IMP-001 de docs/roadmap.md.

## Summary

Criar uma aplicação FastAPI mínima com app factory, lifespan, settings Pydantic, saúde, erro seguro e tooling reproduzível. Somente o código necessário a esse incremento será criado.

## Technical Context

**Language/Version**: Python 3.12, com .python-version e requires-python >=3.12,<3.13.
**Primary Dependencies**: FastAPI, uvicorn, pydantic-settings. Dev: pytest, httpx, Ruff e mypy estrito.
**Storage**: nenhum neste incremento; PostgreSQL entra em IMP-002.
**Testing**: pytest/TestClient para ciclo de vida e contratos de saúde/erros; testes unitários de settings.
**Target Platform**: Linux, desenvolvimento local; posterior VPS Ubuntu.
**Project Type**: serviço HTTP, pacote Python src-layout.
**Performance Goals**: não estabelecer SLA/benchmark artificial; healthcheck deve concluir sem I/O externo.
**Constraints**: sem autenticação, providers de IA, banco ou diretórios vazios de módulos futuros.
**Scale/Scope**: um serviço base e checks locais/CI.

## Constitution Check

I: composição pequena, tipagem explícita e sem abstrações genéricas. II: frameworks ficam na borda/bootstrap/infra; nenhum port fora do domínio. III: somente IMP-001. IV: não expor operação de tenant ainda sem autenticação. V: nenhum efeito persistente é criado aqui. VI: testes de comportamento e comandos reais. Todos PASS antes e depois do design.

## Project Structure

### Documentation (this feature)

SDD/specs/001-backend-foundation/{spec,plan,research,data-model,quickstart,tasks}.md e contracts/http.md.

### Source Code (repository root)

A raiz real de implementação é o pai de SDD/, não SDD/.

```text
pyproject.toml, uv.lock, .python-version, .env.example, .github/workflows/ci.yml
src/pousada/main.py
src/pousada/bootstrap/{container,dependencies,exception_handlers}.py
src/pousada/shared/infrastructure/settings.py
src/pousada/presentation/{health,dto}.py  # somente borda técnica comum, sem módulo de negócio
src/pousada/py.typed
tests/unit/test_settings.py
tests/api/{test_health,test_errors}.py
```

O implementador pode juntar arquivos muito pequenos sem mudar responsabilidades, registrando a escolha no resumo. Não criar camadas vazias. Settings em um namespace POUSADA_, com hide_input_in_errors. Nenhum recurso global criado em import: factory recebe Settings opcional e lifespan monta container.

## Contracts and errors

GET /health retorna 200 com {"status":"ok"}; endpoint técnico fora de /api/v1. Respostas de erro: {"code":str,"message":str,"request_id":str}, com X-Request-ID gerado pelo servidor. Tratar 404, validação 422 e erro inesperado 500 sem traceback. Middleware/handlers são assíncronos conforme necessário. Settings permitem nome de app e ambiente development/test/production, defaults locais seguros, CORS fechado por padrão. Banco, autenticação e segredos concretos são posteriores.

## Implementation and verification

Executar uv sync --frozen, uv run ruff check ., uv run ruff format --check ., uv run mypy src tests e uv run pytest. Mypy estrito cobre src/tests; tipos de request.app.state são convertidos por cast tipado na borda. A CI usa Python 3.12 e os mesmos comandos. Incluir smoke do processo uvicorn no quickstart. Testes de erro inesperado criam rota apenas no app de teste; não adicionar endpoint de debug em produção.

## Complexity Tracking

Nenhuma violação ou abstração adicional necessária.
