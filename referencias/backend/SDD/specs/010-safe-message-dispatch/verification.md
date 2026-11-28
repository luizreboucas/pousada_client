# Verificação — IMP-010-A

Revisão integrada de29/10/2026. Raiz executável acima deSDD/. Este incremento
conclui texto/despacho/callbacks; IMP-010 permanece aberto para mídia010-B.

## Evidência executada

| Verificação | Resultado |
| --- | --- |
| `uv run ruff check src tests` | Passou. |
| `uv run ruff format --check src tests` |328 arquivos conformes. |
| `uv run mypy src tests` |328 arquivos, sem erros. |
| `POUSADA_TEST_DATABASE_URL=... uv run pytest -q` |461 passed, zero skips,37.55s. PostgreSQL real17 em banco dedicado `_test`, porta55432. |
| CLI real `python -m pousada.worker --once` | Exit0, claimed0. |
| CLI real `python -m pousada.worker --status` | Exit0, contagens vazias e lista de falhas vazia, sem payload. |
| Processo contínuo real +SIGTERM | Exit0, nenhum processo deixado em execução. |

Os testes usam chaves/contas/números sintéticos. SDK Twilio9.12 e seu cliente
assíncrono são exercitados com sessão HTTP fake, sem socket externo. Não houve
contratação, conexão de conta ou mensagem a destinatário real. Avisos de
depreciação Starlette/httpx e Twilio/aiohttp BasicAuth permanecem visíveis;
nenhuma atualização de dependência foi feita para ocultá-los.

## Aceite e revisão

- US1/AC1–4 e FR001–003/012: login real em dois apps, recepção assinada, worker de
  inbox, assumir, fila202/idempotência, recusa de gerente não responsável e campos
  extras, resposta nativa MessageResponse. O teste HTTP revelou FK dispatch→outbox:
  a gravação foi corrigida para Message→Outbox→Dispatch na mesma transação.
- US2/AC1–4 e FR004–007: integração usa sessões independentes e mutex PostgreSQL;
  API não confirma takeover durante I/O, gateway executa sem AsyncSession aberta,
  versão/conexão obsoletas cancelam antes da chamada. Pousada e usuário/vínculo
  são revalidados; owner/manager também precisam ser responsáveis atuais.
- US3/AC1–5 e FR008–009/016: SID significa aceitação; rejeição conhecida mostra
  falha; timeout não reenvia. Crash após sending e lease expirada ficam incertos
  mesmo sem nova chamada ao handler. Leitura explícita combina Message/Dispatch/
  Outbox. Prova posterior vence incerteza técnica, preservando conflitos terminais.
- US4/AC1–4 e FR010–013: callback assinado chega antes do retorno, READ não regride
  com delivered/receipt tardios, repetição deduplica inbox/uso/audit/prova. Binding
  de destinatário errado é recusado; falha real de commit retorna500 sem ACK204
  nem Inbox/SID/prova/uso/audit persistidos. Conflitos de SID/terminais ficam
  incertos para conciliação. Prova histórica não religa configuração obsoleta.
- FR014–015/SC001–006: limites técnicos1600/24h e janela reduzível; campos públicos
  não concedem automação. Worker/email/mutex/ingress anteriores passam na regressão.
  Source não cria reserva, pagamento ou runtime de agente.

Revisão do orquestrador corrigiu ordem de flush, campo de prova SID/statusNULL,
manager bypass, janela/prova futura, dependência de pousada, reuso do DTO público
e remoção de módulo fake nos testes. Revisão Luna independente identificou falha
transitória ao persistir rejeição definitiva: agora só essa transação idempotente
é tentada novamente, nunca o POST; teste PostgreSQL confirma uma única chamada.

## Convergência e limites

Conferidos16FR,6SC e17 cenários de aceite, decisões de arquitetura do plano e
princípiosI–VI. Não há lacuna de construção restante no recorte010-A; nenhum
hook Spec Kit está configurado. Não foi criada fase de convergência vazia.

Conta/política atual do WhatsApp e templates continuam validação operacional018;
24h/1600 são limites técnicos provisórios. Anexos/download/publicação temporária
continuam010-B. A regra de agregados create/reconstitute de BASE-076 será aplicada
no ajuste seguinte, antes de010-B, sem declarar a migração concluída neste aceite.
