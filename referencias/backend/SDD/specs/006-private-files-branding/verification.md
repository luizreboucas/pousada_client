# Verificação — IMP-006

Revisão integrada do orquestrador em 28/10/2026 UTC. Implementação por Luna/max em worktrees isolados, com correções/revisão e PostgreSQL real17.11, base sintética `pousada_test` em loopback55432. Filesystem real temporário; nenhuma conta ou mensagem externa foi usada.

| Verificação | Resultado |
| --- | --- |
| `uv run ruff check .` | Passou. |
| `uv run ruff format --check .` | Passou,190 arquivos. |
| `uv run mypy src tests` | Passou,166 arquivos. |
| `POUSADA_TEST_DATABASE_URL` configurada + `uv run pytest -q --tb=short` | **178 passaram, zero skips**,15,53s. |
| Alembic upgrade/downgrade/upgrade e metadata em subprocesso | Passaram na suíte, incluindo migrations0006/0007 e FKs compostas. |
| `python -m pousada.files cleanup-orphans --limit 100` | Processo real encerrou0 e retornou `removed: 0` em volume privado temporário com banco real acessível. |

Cobertura relevante: bytes/checksum e acesso por tenant/papel, logos para membros ativos, conteúdo/assinatura/MIME/finalidade/tamanho inválidos, DTO de upload inválido retorna422 e fecha recurso, limite de corpo antes do parser com Content-Length falso e fechamento de spools, CORS/correlação do413, traversal/symlink, DOCX estrutural/XML sem entidades, compensação imediata e rollback de metadados/auditoria/uso, órfãos/temporários antigos e preservação de objetos recentes/registrados. Falha de metadados antes de qualquer deleção é coberta inclusive sem candidatos UUID.

Marca: prévia não grava/audita, save/reset versionados com logo do tenant, isolamento entre empresas e permissões atuais; versão antiga conflita. PostgreSQL real comprova uma vencedora nas corridas de primeira escrita/save/reset. Teste de espera real por lock comprova que manager demovido durante a espera é recusado, mesmo com membership previamente carregado na sessão. A consulta de permissão refresca o estado ORM.

Convergência final:13 FR,5 SC,14 cenários de aceite, decisões do plano e seis princípios da constitution revisados. Nenhuma lacuna implementável restante para este recorte. Esta passagem não altera tasks nem cria fase vazia. Prerequisites do Spec Kit passaram com contexto absoluto da feature; checklist7/7, sem hooks configurados.

Limites: volume local privado, sem S3; PDF tem validação de formato básica, sem parse completo/OCR/antivírus. API publica marca; frontend visual permanece separado. Não há ingestão/embeddings ou descarte genérico de arquivos registrados neste pacote. Reconciliação é administrativa e limitada por candidatos/lote; filesystem e PostgreSQL não formam transação distribuída, por isso há compensação e carência. O aviso conhecido Starlette/httpx permanece visível. Resultados locais não representam execução de CI remoto.
