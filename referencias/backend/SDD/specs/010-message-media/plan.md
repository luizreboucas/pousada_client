# Implementation Plan: IMP-010-B
Date29/10/2026. Base43d235b. Backend na raiz acima deSDD/.
## Summary
Reusar Message/Dispatch/outbox/mutex/SDK/FileStorage/Inspector/PublishedMediaReader.
Novo MessageAttachment e handler de GET; nenhuma fila paralela ou framework genérico.
Domínio/ports primeiro; A congela assinaturas concretas para B–F.
## Technical Context
Python3.12/FastAPI/SQLAlchemy/PostgreSQL17/Twilio9.12/aiohttp/PyJWT existentes.
Migration0016 após0015. Funcionalidade anterior e contratos010-A preservados.
Criação/restauração explícitas nas entidades. Sem Container/UoW.
## Architecture
Saída: um upload multipart combina arquivo+envio, evitando estado de draft/tabela adicional.
Outro endpoint seleciona material publicado. MessageAttachment liga mensagem/arquivo/origem.
Message.media mantém metadados privados existentes; saída usa referência file:UUID, nunca capability.
Fingerprint de texto permanece body; para mídia representa intenção (legenda crua+seleção ou checksum/mime/nome).
Message.body guarda legenda efetiva (default publicado e aviso ilustrativo), imutável.
Preflight texto conserva checagem hash(body); mídia valida vínculo/checksum/versão através do port específico,
sem tentar reconstruir legenda original. PrepareDispatch retorna mídia/url privada para handler enviar uma só vez.
Outbox media tem tipo próprio e attachment_id adicional; handler compartilhado com texto.

Recebido: entrada e InboxWorker continuam sem I/O externo. Caso enfileira por anexo/índice um
download retry_safe=True. IDs estáveis por tenant/message/index; arquivo/chave locais determinísticos por anexo.
Attachment grava geração do download e outboxId. Worker verifica lease/token/geração/contexto em transações
curtas, faz GET fora de sessão e grava arquivo+associação/audit/uso juntos.
Estado efetivo combina attachment/outbox para falha terminal/crash; sem observer/trigger.
POST explícito prepara legado e permite nova geração após falha; GET não cria trabalho.
URLs antigas ficam privadas no Message/inbox para origem; não reescrever histórico em migration.

Arquivos: FileRecord.uploaded_by_membership_id torna-se nullable SOMENTE para MESSAGE_ATTACHMENT
recebido pelo sistema, com associação/auditoria de origem. Upload manual sempre exige membro.
DTO técnico de metadata admite autor null nesse caso. Sem concessão geral manage_files.
Serviço público tipado de knowledge armazena uploads/recebidos e lê bytes verificados;
conversations usa ports, nunca ORM de knowledge.
Caso de arquivo recebido é chamada interna validada pelo worker; não há endpoint de upload anônimo.

Rede: GET começa em https://api.twilio.com/2010-04-01/Accounts/AC.../Messages/SM|MM.../Media/ME...
sem query/usuário/fragmento/porta alternativa, conta/SID casados com mensagem/conexão histórica.
Streaming<=limites; timeout10s; redirects automáticos desligados. Até3 redirects HTTPS públicos,
somente após resposta da API confiável; BasicAuth apenas no primeiro host/URL autorizado.
Resolver valida e fixa IPs públicos, rejeita IPs locais/reservados/mistos/rebinding. Sem chamar rede real em testes.
aiohttp binário é necessário: cliente async do SDK lê response.text e não limita streaming.

Capacidade: JWT com chave própria, HS256/aud/issuer/ambiente fixos, até900s; binds tenant,
message/dispatch/connection/attachment/file/checksum. Mint durante preflight válido antes de sending commit.
URL só vai ao provedor. GET público lê token do estado interno preenchido por middleware que remove
query_string do scope antes de Uvicorn registrar; duplicatas/query malformada recusadas.
Fetch valida vínculo, tenant/piloto, arquivo ready/checksum e material ainda publicado/vigente/versão.
Não exigir modo humano/IA atual para envio já iniciado; impedir QUEUED/CANCELLED/FAILED sem efeito.
Chave ausente deixa envio de mídia indisponível; texto continua operando.
Nginx snippet documenta access_log off na rota; VPS/proxy real continua018.

## Ownership
A: somente domínio/ports: conversations attachment/message/outgoing/media claims; knowledge FileRecord/ports;
channels media fetch types/ports e WhatsAppOutboundGateway.send_media. Congelar antes de consumidores.
B: migration0016, models/mappers/repo attachments, checks de Message e File author nullable; testes PG.
C: knowledge AttachmentFiles casos públicos, DTO metadata autor nullable, limites/inspeção/armazenamento
idempotente recebido e testes. Não editar models/mappers B.
D: fila/media multipart+commercial/automática, MediaPreparer/published guards, DTO/rotas autenticadas,
leitura/conteúdo/retry via port E e atualização PrepareDispatch/handler compartilhado; testes próprios.
E: fetcher binário channels/Twilio send_media SDK, casos/handler download, ReceivedAttachmentQueue,
integração ReceiveMessage constructor/consumidores antigos/testes; não editar fila/handler D.
F: codec/caso capability, endpoint público/middleware/query redaction/Nginx snippet e testes de URL/log.
Parent: composition/settings/main/worker/fixtures/metadata/arquitetura, revisão/docs/fullsuite/converge/push.
Um dono por arquivo. B–F em worktrees após checkpoint A. PG exclusivo com grant explícito.
## Constitution Check
I–VI PASS: novos contratos têm consumidores concretos; domínio puro, mappers via reconstitute,
CQS/infra/presentation preservados, tenant e controle humano revalidados, sem efeitos ocultos.
Risco rede/URL capability controlado com testes reais locais, sem declarar conta externa validada.
