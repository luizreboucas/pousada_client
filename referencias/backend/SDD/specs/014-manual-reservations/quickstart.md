# Validação executável — IMP-014

As quatro jornadas estão implementadas, com migrations0021–0023, HTTP/JWT e handlers
registrados no worker. O roteiro abaixo usa exclusivamente dados sintéticos e serviços
locais. Consultar resultados reais
em [verification.md](verification.md); detalhes em [HTTP](contracts/http.md),
[domínio](contracts/domain.md), [preços](contracts/pricing.md) e [comunicação](contracts/communication.md).

## Ambiente dedicado

Raiz do backend é o pai de SDD/. Usar Python 3.12 e uv sync --frozen em checkout novo;
venv preparado usa uv run --no-sync. PostgreSQL 17 dedicado com nome terminado em _test;
fixtures apagam dados. Chroma HTTP 1.5.9 reservado 58000 é necessário para regressão existente,
não para uma chamada de reserva. Chaves abaixo são sintéticas e exclusivas para banco descartável. Nunca usá-las em produção.

```sh
cd /workspace/agente_pousada
export UV_CACHE_DIR=/workspace/.cache/uv
export POUSADA_JWT_SIGNING_SECRET=integration-test-secret-with-at-least-32-bytes
export POUSADA_EMAIL_ENCRYPTION_KEYS="$(.venv/bin/python -c 'import base64; print(base64.urlsafe_b64encode(b"0" * 32).decode())')"
export POUSADA_TEST_DATABASE_URL='postgresql+asyncpg://pousada:pousada@127.0.0.1:5432/pousada_test'
export POUSADA_TEST_CHROMA_URL='http://127.0.0.1:58000'
export POUSADA_DATABASE_URL="$POUSADA_TEST_DATABASE_URL"
```

Sem dados de cliente, pagamento, número/provedor real ou deploy. Uma execução de teste por vez;
concorrência interna só nos cenários de produto. Não aceitar skip de PG como prova de lock.

## Schema, estilo e tipos

Com PostgreSQL/Chroma ativos (README), executar em sequência:

```sh
uv run --no-sync alembic heads
uv run --no-sync alembic upgrade head
uv run --no-sync alembic check
uv run --no-sync ruff check .
uv run --no-sync ruff format --check .
uv run --no-sync mypy src tests
```

Esperado: head único0023_booking_acceptance, sem diff de metadata; upgrade vazio/0020 preserva as linhas013.
Downgrade de banco descartável recusa dados/eventos14 ativos antes de DDL; após remoção
somente das fixtures14, re-upgrade conserva013 e btree_gist. Testar CHECK/FKs/exclusões com
SQL direto; validação de períodos/total entre tabelas é responsabilidade transacional da aplicação.

## Matriz de arquivos/provas

| Grupo | Arquivos implementados e prova |
| --- | --- |
| Domínio | tests/unit/test_reservation_requests.py, test_manual_bookings.py: factories, restauração, versões/itens/snapshots, dinheiro/overflow e estados. |
| Operação/contratos | tests/unit/test_reservation_operations.py, test_reservation_communications.py: comando/hash, status/resultados, fencing e recuperação com fakes tipados. |
| Persistência | tests/integration/test_manual_reservation_persistence.py: escopo/FKs, reservado/operacional, revisão de itens, SQL negativo, migration/metadata. |
| HTTP real | tests/integration/test_manual_reservation_flow.py e tests/api/test_manual_reservations.py: JWT, papéis,202≠confirmada, operações/status, solicitações, aceite e comunicação. |
| Disputa | tests/integration/test_booking_concurrency.py: última vaga, soma por segmento, múltiplos itens, alterar/cancelar/capacidade/vencimento, tenant/resource locks observados. |
| Recuperação | tests/integration/test_booking_operation_recovery.py: worker real, claim trocado/vencido, queda/rollback, commit sem ACK, mesma chave/hash, retry técnico e bloqueio de negócio. |
| Comunicação | tests/integration/test_booking_communication.py: worker→fila humana real em SQL, canal/gateway fake, controle/janela, pendência sem conversa e entrega incerta sem duplicar. |
| Regressão013/009/010 | tests/integration/test_inventory_concurrency.py, test_inventory_expiration.py, test_reservations_http_flow.py, testes conversations/outgoing/notifications e tests/architecture. |

Executar em sequência as provas unitárias/arquitetura, focais e a regressão completa:

```sh
# Os testes controlam a URL da aplicação; deixar somente a URL dedicada das fixtures.
unset POUSADA_DATABASE_URL
uv run --no-sync pytest -q tests/unit/test_reservation_requests.py tests/unit/test_manual_bookings.py tests/unit/test_reservation_operations.py tests/unit/test_reservation_communications.py tests/architecture
uv run --no-sync pytest -q tests/integration/test_manual_reservation_persistence.py tests/integration/test_manual_reservation_flow.py tests/integration/test_booking_concurrency.py tests/integration/test_booking_operation_recovery.py tests/integration/test_booking_communication.py tests/integration/test_booking_pricing.py tests/integration/test_migrations.py tests/integration/test_metadata.py tests/api/test_manual_reservations.py
uv run --no-sync pytest -q --tb=short
```

## Jornadas executadas automaticamente pelas suítes acima

1. Provisionar duas empresas e duas pousadas emA com identidades verificadas. Criar recurso
   exclusivo1/hóspedes4, shared5 e serviço sem inventário pelo catálogo real, sem tarifas fictícias
   em seed. Dados monetários explícitos pertencem só às fixtures do teste.
2. Registrar solicitação incompleta; processar operação no Worker, consultar resultado,
   atribuir responsável/notificação e encerrar outra solicitação. Não deve surgir ocupação.
3. Criar draft manual ou da solicitação, obter preview, confirmar com aceite/termos claros;
   processar até resultado conclusivo.202 só indica operação recebida, não sucesso comercial.
4. Revalidar tarifa/condição publicada entre preview e execução: operação blocked, sem
   mudança da reserva. Testar quote explícita, preço ausente/ambíguo, moeda/soma/overflow,
   pagamento requerido sem verificação e fonte de aceite incompatível.
5. Disputar última vaga e shared/múltiplos itens em sessões distintas, com pg_locks/barreira
   observável. Não usar sleep como evidência de aquisição. Verificar no máximo um vencedor.
6. Alterar confirmado com novos termos: troca de revisão/ocupação atômica, mesmo reference.
   Falha real de audit/commit conserva todos os itens/valores anteriores. Cancelar duas vezes
   libera só suas alocações, sem reembolso ou segundo evento lógico.
7. Repetir operação após resposta perdida e após ACK perdido: mesma entidade/versão aceita,
   sem repetir audit/notify/message. Mudar hash conflita. Testar recuperação técnica após
   max_attempts e trabalhador antigo com token vencido/substituído sem efeito.
8. Preparar comunicação em outra transação: conversa HUMAN/OPEN atribuída ao emissor,
   control_version atual, janela/canal permitidos. Simular falta de conversa, troca de
   controle e resposta externa incerta. Reserva não muda; entregar não significa paid.
9. Tentar criar booking por /blocks e liberar uma reserved pela rota operacional: rejeição.
   Agenda/guarda contam reserved; CLI13 só expira held. Notificações antigas seguem válidas.
10. Verificar logs/outbox/audit: nada de JWT, credencial, dados livres de hóspede, payload
    integral ou texto de mensagem em logs/eventos. Conferir as referências autorizadas no histórico.

## Encerramento

Registrar comandos, endpoints, contagens, skips e limitações reais. Atualizar tasks/roadmap
pelo que foi executado; aplicar speckit-converge após primeira implementação e resolver
cada tarefa acrescida até convergir. Publicar marcos verificados em main com push normal,
confirmar SHA remoto e preservar checkpoint claro se houver interrupção. A autorização atual permite continuar próximos módulos após concluir14, respeitando
fases e dependências; não preserva a antiga janela de cinco horas como bloqueio.

### Contrato de uso da API

Prefixo `/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings`, Bearer JWT.
POST `/requests` coleta interesse; POST no prefixo cria pending. POST `/preview` devolve
termos/blockers/hash sem prometer vaga. POST `/{id}/confirm` exige client_operation_key,
expected_version, expected_terms_hash, conditions e acceptance. PUT `/{id}` altera; POST
`/{id}/cancel` cancela. Owner/manager gerem reservas; attendant registra solicitações e lê;
finance não recebe acesso a contratos. Consulte os DTOs de requests/bookings/operations.

Escrita202 devolve operation_id/status_url. Processar com `uv run --no-sync python -m
pousada.worker --once` e consultar GET `/operations/{id}` até succeeded/blocked ou falha
técnica; eventos anteriores também podem ser processados por --once. Em conflito comercial,
revisar dados/aceite e enviar nova chave; retry técnico mantém comando e expected_event_id.
GET `/{id}/history` expõe versões/termos/aceites autorizados, `/{id}/items` preserva revisões
e `/{id}/communications` distingue intenção da entrega. Nenhum teste chama provedor real.
