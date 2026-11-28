# Pesquisa e decisões
- SDK Twilio9.12 create_async aceita media_url list; usar UMA URL/POST inicialmente. Timeout externo10s
e max_retries=None permanecem; cliente fechado. Não declarar limites WhatsApp a partir da assinatura genérica SDK.
- aiohttp streaming binário, origem Twilio estrita e redirects manuais. Primeiro host autorizado vouch
para CDN HTTPS pública com DNS público validado/pinado e sem credencial; não inventar domínio CDN oficial.
- JWT de15min com chave independente, origem/claims fixos e revalidação relacional; nenhum token em API/log.
- Downloads do sistema não são uploads humanos: autor null restrito a attachment e origem comprovada no vínculo/audit.
- Um POST multipart envia arquivo+intenção, simplificando drafts. Material comercial usa PublishedMediaReader.
- Fingerprint para mídia é identidade de pedido; legenda efetiva pode conter aviso ilustrativo/default publicado.
Repositório protege corpo e identidade imutáveis; token/file checksum e versão do material protegem o envio.
- Fonte primária WhatsApp não foi verificada por rede; todos limites são técnicos provisórios com gate018.
