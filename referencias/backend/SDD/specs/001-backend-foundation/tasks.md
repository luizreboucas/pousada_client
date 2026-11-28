# Tasks: IMP-001 — Fundação executável

**Input**: spec.md, plan.md, research.md, data-model.md e contracts/http.md.
**Root**: todos os caminhos de código são relativos à raiz da aplicação, pai de SDD/.
**Tests**: explicitamente exigidos por FR-007; cobrir comportamento sem tests triviais.

## Phase 1: Setup

- [X] T001 Criar pyproject.toml, uv.lock, .python-version e pacote src/pousada/ tipado com dependências mínimas e configuração de Ruff/mypy/pytest; excluir ferramentas legadas .impeccable/ e SDD/ do lint Python da aplicação.
- [X] T002 Ajustar .gitignore para artefatos Python e permitir .env.example sem versionar segredos.

## Phase 2: Foundational

- [X] T003 Implementar Settings validados em src/pousada/shared/infrastructure/settings.py com prefixo POUSADA_, ambientes conhecidos e hide_input_in_errors; criar .env.example local sem credencial real.
- [X] T004 Implementar os tipos da borda em src/pousada/presentation/dto.py e o container/providers mínimos em src/pousada/bootstrap/container.py e dependencies.py, sem singletons de recursos em import.

## Phase 3: User Story 1 — Iniciar e consultar (P1)

- [X] T005 [US1] Escrever testes em tests/api/test_health.py para saúde sem dependência externa e criação/encerramento de instâncias independentes (FR-001, FR-002).
- [X] T006 [US1] Implementar create_app e lifespan em src/pousada/main.py e GET /health em src/pousada/presentation/health.py, retornando status literal ok.

## Phase 4: User Story 2 — Configuração e falhas (P2)

- [X] T007 [P] [US2] Escrever tests/unit/test_settings.py para defaults, configuração inválida e ocultação de entrada inválida (FR-003).
- [X] T008 [US2] Escrever tests/api/test_errors.py para 404/422/500 seguros e X-Request-ID consistente; rota de falha existe só no app de teste (FR-004).
- [X] T009 [US2] Implementar correlação gerada no servidor e handlers seguros em src/pousada/bootstrap/exception_handlers.py, integrados ao app factory (FR-004).

## Phase 5: User Story 3 — Verificação reproduzível (P3)

- [X] T010 [US3] Criar .github/workflows/ci.yml com Python 3.12, uv sync --frozen, ruff check/format, mypy src tests e pytest (FR-005, FR-007).
- [X] T011 [US3] Atualizar README.md com estado implementado, configuração e comandos reais; preservar instruções do protótipo e docs existentes.

## Phase 6: Polish & verification

- [X] T012 Rodar instalação congelada, lint, formatação, mypy, pytest e smoke uvicorn/health; registrar comandos/resultados em SDD/specs/001-backend-foundation/verification.md e marcar apenas tarefas realmente concluídas.

## Dependencies & Execution Order

T001 → T002/T003 → T004 → US1 → US2 → US3 → T012. T007 pode ser escrito independentemente de T008 após Settings; arquivos comuns não têm dois escritores. Não implementar banco, autenticação ou pacote seguinte.

## Implementation Strategy

Um agente Luna implementa este pacote em worktree isolado; o orquestrador revisa comportamento, testes e escopo, corrige quando necessário e executa converge. Integrar IMP-001 antes de iniciar o código de IMP-002.
