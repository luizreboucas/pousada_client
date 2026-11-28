# Verificação — IMP-011: ingestão automática de documentos

Data:30/10/2026, horário de Fortaleza. Backend na raiz, Spec Kit em `SDD/`.
Implementação delegada a frentes Luna/max isoladas, integrada, revisada e corrigida
pelo orquestrador. Fonte de aceite integrada em `8820623`, com documentação posterior.

## Comandos executados

| Verificação | Resultado |
| --- | --- |
| `uv run ruff check --no-cache src tests` | Passou. |
| `uv run ruff format --check src tests` |422 arquivos formatados. |
| `uv run mypy src tests` | Passou,422 arquivos. |
| `uv pip check` |131 pacotes compatíveis. |
| `uv run pytest -q` com PostgreSQL e Chroma dedicados | **739 passaram, zero skips**,66,90s. |
| Migration completa0001–0017, downgrade e novo upgrade | Passou na suíte PostgreSQL real. |
| CLI real `python -m pousada.worker --once` | Exit0, claimed0 em fila vazia. |
| CLI real `python -m pousada.worker --status` | Exit0, contagens zeradas e nenhuma falha. |
| Worker contínuo real, seguido de SIGTERM | Exit0, processo encerrado. |

PostgreSQL17 em `127.0.0.1:55432`, banco dedicado `pousada_test`, e Chroma1.5.9 HTTP
em `127.0.0.1:58000`. Definidos `POUSADA_TEST_DATABASE_URL` e
`POUSADA_TEST_CHROMA_URL`; testes não usam SQLite nem diretório Chroma embedded.
O Compose documentado usa portas5432/8001. A suíte mantém25 avisos conhecidos de
BasicAuth/aiohttp/Twilio; não há skips nem falhas. Nenhuma chamada OpenAI paga,
mensagem externa, conta conectada ou dado de cliente foi usado.

## Aceites e limites comprovados

- US1/AC1–4, FR001–007/010: API/SQL reais verificam gestão owner/manager, tenant/piloto,
  contexto de pousada/recurso/serviço, metadados protegidos, limites, replay canônico,
  conflito de intenção, nova versão, concorrência e autorização depois do lock. Fonte
  muda entre arquivo/texto sem mudar título lógico ou ponteiro publicado. Perfil
  ausente/drift bloqueia armazenamento novo; replay usa perfil histórico. Onze testes
  de cadastro/atomicidade passaram, além dos testes puros de comandos/casos.
- US2/AC1–4, FR008–014/016: extração real de PDF textual/DOCX/TXT/Markdown e texto direto,
  normalização sem NFKC/NFC, limites reduzíveis, ZIP/XML restrito e kill/reap reais.
  Lotes32/33, chaves estáveis e conferência completa de IDs/hashes/metadados/dimensões
  impedem pronto parcial. Os seis cenários PostgreSQL de processamento cobrem falha
  após upsert, retomada parcial/completa, lease expirada, geração antiga, status efetivo,
  falha de verify e perda de ACK depois de pronto. Retry não duplica uso lógico.
- US3/AC1–4, FR012/014–017: listagem/versões/trechos têm paginação, filtros e leituras
  sem escrita/enqueue. Histórico usa job→índice→perfil persistido, sem settings atuais;
  job ausente/ambíguo não seleciona perfil arbitrário. Erros são seguros. Respostas não
  incluem source_text, storage_key, namespace ou credencial. Trechos são a superfície
  explícita de revisão autorizada. Toda versão permanece draft.
- SC001–006: fluxo completo HTTP→PostgreSQL→outbox/Worker→parser→Chroma real processa
  as cinco origens e repete os pedidos antes/depois de pronto. Apenas o método de
  embedding é substituído por vetores determinísticos; storage, parser, repositórios,
  worker e índice HTTP permanecem reais. Listeners de checkout comprovam que I/O do
  worker ocorre sem conexão SQL retida. O teste lê o manifesto real e comprova ausência
  de texto no índice, metadados/IDs exatos e publicação nula.

O upload HTTP conserva `Files.upload` e a transação006. Falha posterior no relacional
pode deixar objeto físico; o teste demonstra rollback completo e reconciliação do
órfão após o prazo existente. Não existe transação distribuída de filesystem/SQL/Chroma.
O uso lógico tem timestamp da criação da versão e não representa tokens/custo/billing;
a auditoria conserva horários reais das etapas. Perfil retired pode servir job aceito;
disabled bloqueia processamento. A saída do autor da equipe não invalida o job da empresa.

## Revisão e correções

A revisão corrigiu ordem de locks e revalidação de autorização; inserção da outbox
antes dos FKs; constraint que impedia o estágio entre extração e verify; projeção
verifying→indexing; origem da versão atual; janelas limitadas de consulta; callback SDK
sem port em infra; referências de lotes concluídos; no-op de reentrega antes do ACK;
associação de vetores por chunk_id, sem assumir ordem SQL; e timestamp estável do uso
após reverify. Fakes de uso passaram a conferir o conteúdo completo da deduplicação.
As regressões PostgreSQL reproduziram os problemas antes das correções.

A arquitetura mantém domínio puro, ports em domain/ports, implementação explícita,
create/reconstitute nos sete novos agregados, DTO de entrada compartilhado, composição
sem Container/UoW e sessões curtas na infraestrutura. JWT Bearer, arquivos privados,
Twilio e demais fluxos anteriores passaram pela regressão integrada.

## Operação e continuidade

Perfil/modelo/dimensão/revisão/métrica/normalização exigem configuração explícita; não
há modelo padrão nem fallback de chave OpenAI do ambiente. Provedor real, qualidade,
latência e custo são validações operacionais futuras. Chroma local prova integração,
sem provar operação de produção/VPS. Publicação, pesquisa, retirada, agentes e frontend
seguem pacotes próprios. Sem OCR/áudio/vídeo neste incremento.

## Convergência e publicação

Conferidos17FR,6SC,12cenários de aceite,37tarefas, decisões do plano e princípiosI–VI.
Revisão independente das consultas/autorização/manifesto não encontrou lacuna concreta;
a revisão do orquestrador e a integração real resolveram os problemas descritos acima.
Resultado: nenhuma lacuna de código restante. Tasks permaneceu byte a byte igual durante
a convergência (SHA256 `e0993d2b931c7f5d27305778335caca8fa837267f858dda1281844ee6db96e64`);
nenhuma fase vazia foi criada. Não há hooks configurados antes/depois de implement/converge.

Incremento verificado publicado em main no commit `3525021`; fechamento documental
posterior preserva a mesma fonte executável. IMP-011 concluído; próximo pacote012.
