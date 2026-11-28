# Verificação — criação e reconstituição dos agregados

Revisão integrada em29/10/2026 após as três frentes Luna/max. BASE-076 aplicado
às24 entidades do plano; implementação na raiz acima deSDD/.

| Verificação executada | Resultado |
| --- | --- |
| `uv run ruff check --no-cache src tests` | Passou. Imports first-party de pousada explícitos no Ruff, sem depender da presença prévia de módulos/cache. |
| `uv run ruff format --check src tests` |332 arquivos conformes. |
| `uv run mypy src tests` |332 arquivos, sem erros. |
| `POUSADA_TEST_DATABASE_URL=... uv run pytest -q` |475 passaram, zero skips,39.57s. PostgreSQL17 real, base dedicada `_test` em55432. |
| Guarda arquitetural antes/depois | Antes,2 falhas esperadas (User sem reconstitute e FileRecord construído diretamente em application); após integração, ambos passaram. |

## Aceite

- US1/AC1–3 e FR001–003/008:24 pares de classmethods concretos tipados. Construtor
  padrão permanece validado por __post_init__; nenhuma base genérica, kwargs ou
  dependência externa ao domínio foi criada. Create explicita estado inicial; os
  status já permitidos nas APIs de catálogo continuam possíveis na criação.
- US2/AC1–3 e FR004–006/010: mappers *_to_domain chamam reconstitute com snapshot
  puro. Reconstituição preserva IDs/UUID5, enums/estados históricos, Decimal,
  opcionais, metadata e datas já representadas. Não gera UUID, consulta relógio,
  chama create ou inicia efeitos. User disabled, Tenant suspended, arquivos
  deleted, conversa closed, prova READ e defaults version0 são restaurados.
- US3/AC1–2 e FR007/009/011: casos usam create para novas entidades; atualizações
  e transições existentes usam replace(current,...), sem reconstitute na aplicação.
  Guards arquiteturais verificam parâmetros explícitos e fronteiras em todos os
  módulos. Os testes anteriores de API, Twilio, mutex, worker, email, catálogos,
  migrations e metadata passaram sem mudanças de schema/ports/DTOs.

Factories existentes e helpers especializados continuam compatíveis. Campos
técnicos presentes apenas no ORM não foram acrescentados ao domínio. Membership
passa a validar Role/Status como enums, coerente com as restrições existentes.
Tipos de valor, claims, credenciais e fatos do provedor não foram convertidos
em agregados. Nenhuma chamada externa foi executada.

## Convergência

Conferidos11FR,4SC e8 cenários, plano e princípiosI–VI: nenhuma lacuna de construção
restante. Nenhum hook configurado; tasks mantido sem fase de convergência vazia.
IMP-010-B permanece o próximo recorte obrigatório do pacote010.

Os avisos preexistentes Starlette/httpx e SDK Twilio/aiohttp permanecem visíveis.
