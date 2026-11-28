# Pesquisa — IMP-010-A

Pesquisa read-only por Luna/max no checkpoint18821d4, consolidada pelo orquestrador. Nenhum PostgreSQL, envio externo ou contratação nesta pesquisa.

| Decisão | Evidência/motivo | Alternativa |
| --- | --- | --- |
| Dividir010 em A texto/despacho e B mídia | Roadmap autoriza subfeatures; mídia exige capability/privacidade/download próprios | Não declarar010 concluído antes de ambos |
| Twilio async SDK já instalado |9.12.0/aiohttp no lock; fake de sessão observou POST com BasicAuth/To/From/Body/StatusCallback e recibo SID queued | Não usar requests bloqueante/to_thread com cancelamento indefinido |
| Prazo externo asyncio10s | AsyncTwilioHttpClient guarda timeout, mas request fake recebeu timeout=None | Não confiar no parâmetro do construtor para deadline |
| Primeiro envio em awaiting_authorization com inbound proof | ChannelConnection.connected exige inbound/outbound; exigir connected é circular | Prova de saída só após SID comprovado |
| Leitura efetiva explícita Message+Outbox | Reaper005 marca expired retry_safe=False uncertain e não entrega ao handler; Message pode ficar sending | Não duplicar fila, usar trigger ou observer genérico |
| Callback correlacionado a mensagem/dispatch | Pode chegar antes da resposta do create_async | Não exigir SID já salvo nem regredir prova posterior |
| Texto1600/janela24h provisórios | SDK gerado documenta body; página oficial WhatsApp retornou403 pelo proxy, política da conta não foi confirmada | Não aceitar templates/SIDs arbitrários; gate operacional018 |

Fontes locais: shared/infrastructure/event_repositories.py claim e worker.py; modules/channels/domain/channel.py; fonte instalada twilio/http/async_http_client.py e twilio/rest/api/v2010/account/message/__init__.py. Fonte primária tentada: https://www.twilio.com/docs/whatsapp/message-features#session-messages (não recuperável nesta sessão). Isso limita a evidência de política externa; não o teste local do SDK.

Mídia fica010-B: FilePurpose.MESSAGE_ATTACHMENT existe; PublishedMediaReader já valida conteúdo comercial autorizado. Twilio busca MediaUrl sem header Bearer, exigindo capability temporária própria e logs de URL tratados; não abrir genericamente manage_files a atendentes. Não criar a capability ou download nesta feature de texto.
