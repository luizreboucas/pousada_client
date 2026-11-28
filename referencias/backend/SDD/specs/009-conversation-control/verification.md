# Verificação — IMP-009: Histórico e controle humano

Revisão integrada do orquestrador em 28/10/2026 UTC, após implementação/revisão por agentes Luna/max em worktrees isolados. PostgreSQL 17.11 real, base sintética dedicada `pousada_test` em loopback 55432. Sem conta externa, mensagens enviadas, downloads de mídia ou execução de IA.

| Verificação | Resultado |
| --- | --- |
| `uv run ruff check .` | Passou. |
| `uv run ruff format --check .` | Passou, 329 arquivos. |
| `uv run mypy src tests` | Passou, 298 arquivos. |
| `POUSADA_TEST_DATABASE_URL` configurada + `uv run pytest -q --tb=short` | **388 passaram, zero skips**, 30,36 s. |
| Migrations e metadata | Upgrade/downgrade/upgrade e comparação Alembic em processo novo passaram, incluindo 0013/0014 e a UQ de conexão/canal. |
| CLI `python -m pousada.conversations --once` | Processo real encerrou 0; fila vazia, claimed=0. |
| CLI `--status` | Processo real encerrou 0; counts/failures/deferred sanitizados, sem payload. |
| CLI contínua + SIGTERM | Processo real permaneceu em execução e encerrou 0 após o sinal, sem processo prometido em background. |

Evidências de aceite:

- Histórico com FKs compostas de tenant/canal, origem/conexão e autores. Uma conversa por identidade, uma mensagem por entrada, sequência e chave de nota únicas, uma pendência ativa e notificação deduplicada por destinatário. Materialização e conclusão da inbox usam a mesma transação. A revisão corrigiu o flush de contato antes da identidade, reproduzido como violação de FK real.
- Duas conexões de consumo com SKIP LOCKED preservam trabalho da mesma identidade sem duplicar histórico. Desconectar/reconfigurar endereço depois do recebimento não invalida a conexão histórica autenticada. Mensagem atrasada não regride last_message_at; sequence mede ordem de materialização. Notas não alteram a última mensagem de canal.
- Falha durante consumo reverte mensagem/identidade/conversa/auditoria/conclusão. Settlement separado não sobrescreve evento já concluído por outro worker. Tenant suspenso adia 60 s sem gastar tentativas; outro tenant progride. Falha transitória tem backoff e limite; vínculo inválido falha com código seguro sem criar histórico. A CLI mostra falhas e adiamentos por metadados restritos.
- Assumir concorrente tem um vencedor; assumir/devolver/transferir/encerrar/reabrir e política validam versão e autorização atual. Destino inativo, financeiro ou de outra empresa é recusado; gestor pode recuperar conversa cujo responsável perdeu acesso. Falha de auditoria reverte a mudança de controle.
- O teste de revogação manteve o model de usuário previamente carregado e desativou o usuário enquanto a operação aguardava o lock do tenant. Antes da correção houve autorização indevida; após UserRepository.get recarregar o model, a mesma operação é recusada. Não foi adicionado lock de usuário nem alterada a ordem de locks.
- Mutexes reais compartilham a chave PostgreSQL: controle dura até commit/rollback; dispatcher usa conexão dedicada em AUTOCOMMIT e o banco a mostra idle, sem transação aberta. Exceção, cancelamento e término forçado do backend liberam a exclusão. A mesma chave pode ser adquirida novamente e o pool fica sem conexão retida; orçamento 2/0/5 s verificado.
- Fluxo HTTP completo usa login Bearer, configuração Twilio, assinatura do SDK, intake, worker e factories reais, sem overrides de autenticação, serviços ou repositórios. Repetição não duplica, assumir aparece no histórico, nota repetida é interna e não despachável, devolução/encerramento preservam contexto e nova entrada reabre a mesma conversa com pendência e notificação interna. Mídia só expõe índice/MIME, sem URL privada.
- Rotas recusam filtros temporais inválidos com 422 e publicam aliases from/until no OpenAPI. Finance não recebe acesso por seu papel; notificações só são lidas pelo destinatário autorizado. Corpo/telefone/referência de mídia não aparecem em auditoria ou logs técnicos.

Convergência final: 18 FR, 6 SC, 19 cenários de aceite, escolhas do plano e seis princípios da constitution conferidos contra código/testes. Nenhuma lacuna implementável restante no recorte. A passagem final deixa tasks inalteradas e não cria fase vazia. Prerequisites passaram com contexto absoluto da feature, checklist 9/9 e nenhum hook configurado.

Limites: modo ai é intenção de controle, sem runtime; dispatcher, resposta humana externa, callbacks, aviso ao cliente e notificação externa continuam IMP-010/016. Twilio foi exercitada com SDK real e credenciais sintéticas, sem teste externo ou conta conectada. Política padrão waiting_human é decisão técnica provisória para revisão de DP-014. Não há mesclagem civil/entre canais, pousada inferida de evento v1 ou download de mídia. Caixa com offset pode se deslocar entre consultas; histórico tem cursor de sequência. Execução local não representa CI remoto; o aviso conhecido Starlette/httpx permanece visível.
