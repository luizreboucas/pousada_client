# Verificação — IMP-008: Twilio WhatsApp

Revisão do orquestrador em28/10/2026 UTC. Implementação Luna/max dividida entre domínio/persistência, adapter e casos/rotas, com integração/revisão/correções pelo responsável. PostgreSQL17.11 real, base sintética dedicada `pousada_test` em loopback55432. Nenhum serviço foi contratado, conta conectada ou mensagem externa enviada.

| Verificação | Resultado |
| --- | --- |
| `uv sync --frozen` | Dependências reproduzíveis; SDK Twilio9.12.0 no lock. |
| `uv run ruff check .` | Passou. |
| `uv run ruff format --check .` | Passou,220 arquivos. |
| `uv run mypy src tests` | Passou,195 arquivos. |
| `POUSADA_TEST_DATABASE_URL` configurada + `uv run pytest -q --tb=short` | **250 passaram, zero skips**,21,23s. |
| Migrations e metadata em processo novo | Upgrade/downgrade/upgrade, comparação Alembic e metadata real passaram, incluindo0008. |

Evidência relevante:

- SDK oficial valida assinaturas com tokens sintéticos ativo/anterior, URL configurada independente de Host, conta/número/tenant/ambiente, Unicode e mídias ordenadas. Campos duplicados, formularios inválidos/excessivos, assinatura incorreta e SMS com endereço sem whatsapp: são recusados. Referência de credencial alheia não pode ser utilizada; valores privados não aparecem nos contratos.
- PostgreSQL comprova FKs compostas, unicidade ativa global com uma vencedora entre tenants, versão positiva e histórica, seleção estável mesmo com timestamp empatado, refresh após estado previamente carregado, configuração/reconexão/disconnect isolados por empresa/papel.
- Entrada HTTP concorrente do mesmo evento retorna dois ACKs e somente uma inbox/uso/auditoria lógica. Hash/payload estável, conteúdo divergente409 sem sobrescrita. Nenhum evento de outbox sem consumidor é produzido.
- Falha de operação depois de gravar inbox/uso/audit reverte dados e não confirma. Outra prova injeta registro de usuário duplicado em `before_commit`, produzindo violação UNIQUE real do PostgreSQL durante commit de `get_session`, depois de o router produzir sua Response: o transporte retorna500 sem TwiML. Retry após remover a injeção persiste uma única mensagem.
- Desconexão e pousada inativa deixam mensagens novas autenticadas em quarentena tenantNULL, sem uso/atendimento; repetição anterior continua idempotente. Payload/caminho/segredo não vazam nos erros.
- Limite conta bytes antes de aceitar; chunked não contorna limite. Declaração Content-Length com5000dígitos reproduziu500 na revisão e agora resulta413 sem ler corpo. Casos esperados de assinatura malformada têm tradução segura; falhas inesperadas usam handler500 comum.

Convergência final:13 FR,5 SC e12 cenários de aceite conferidos, mais escolhas do plano e seis princípios da constitution. Sem lacuna implementável restante no recorte; esta passagem deixa tasks inalteradas, sem fase vazia nova. Prerequisites passaram com contexto absoluto da feature, checklist16/16 e nenhum hook configurado.

Limites: Twilio foi validada localmente com SDK real e dados sintéticos, sem teste externo. Conta/número habilitados, callback HTTPS público e testes reais de entrada/saída ainda são gate operacional. Estado continua awaiting_authorization até prova de envio de010; coexistência, migração e histórico anterior permanecem unverified. Inbox received aguarda consumidor009; não há conversa, IA, dispatcher ou download de mídias neste pacote. Credenciais são provisionadas pelo operador em registro privado por referência, não há secret manager remoto. Resultado local não representa CI remoto. Aviso de depreciação Starlette/httpx permanece visível.
