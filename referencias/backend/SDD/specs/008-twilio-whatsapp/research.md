# Research — IMP-008

Pesquisa Luna/max somente leitura, revisão pelo orquestrador,2026-10-28.

- **Decision**: Twilio por instrução explícita BASE-047; usar RequestValidator oficial, sem reimplementar HMAC. **Rationale**: compatibilidade e fixture sintética verificável. **Alternatives**: Meta/Evolution substituídos pela decisão final do responsável.
- **Decision**: URL pública canônica configurada + caminho fixo por connectionUUID; não confiar em Host/X-Forwarded-*. Form-urlencoded UTF8 estrito e limitado, rejeitar campos duplicados. **Rationale**: assinatura abrange URL e todos os parâmetros; rejeição explícita evita interpretação ambígua. **Alternative**: reconstruir URL por headers não é fonte confiável.
- **Decision**: registro de credenciais JSON secreto em variável de ambiente com entradas por ref, contendo tenant_id/account_sid/auth_tokens (ativa+anterior). Adapter específico valida vínculo e não expõe tokens. **Rationale**: referência protegida simples para VPS/desenvolvimento, operador controla provisionamento. **Alternative**: secret manager remoto fica para necessidade concreta. Não buscar env arbitrária a partir de input do usuário.
- **Decision**: scope de dedup Twilio/accountSID/environment + MessageSid; event.id UUID5 determinístico para lookup pelo port InboxRepository já existente. Payload versionado não inclui timestamp de recepção/token/assinatura ou outros campos voláteis. **Rationale**: repetição reproduz conteúdo estável e não migra tenant silenciosamente.
- **Decision**: lock do tenant antes da leitura final da inbox/configuração para serializar repetição/auditoria e desconexão. Repetição existente equivalente continua ACK mesmo após desconexão; nova mensagem autêntica inelegível vai para quarentena. Conflito de conteúdo409. **Alternative**: extensão do core com broker/advisorylocks não necessária no piloto.
- **Decision**: guardar inbox received sem evento de outbox sem consumidor;009 deve consumir backlog e marcar processado na transação de criação de conversa/mensagem. **Rationale**: worker atual falha handlers desconhecidos; não criar handler que descarte payload. Contrato durável existe e seu consumidor é pacote posterior.
- **Decision**: status awaiting_authorization e inbound_verified_at após prova de recepção; connected exige prova de envio futuro. **Rationale**: RF-013 exige os dois sentidos; configuração não basta. Coexistência/migração/histórico são não verificados.
- **Decision**: nenhuma requisição REST Twilio, contratação ou envio real aqui. **Rationale**: receber webhook só requer Auth Token para assinatura; SDK REST/account.fetch não comprova prontidão WhatsApp.

## Evidence and limits

Fontes oficiais consultadas: https://github.com/twilio/twilio-python/blob/main/twilio/request_validator.py ; https://github.com/twilio/twilio-python/blob/main/tests/unit/test_request_validator.py ; https://github.com/twilio/twilio-python/blob/main/README.md ; https://github.com/twilio/twilio-python/blob/main/twilio/rest/api/v2010/account/message/__init__.py . SDK diferencia aceitação/envio/entrega e erro textual não é contrato estável.

Página externa de segurança Twilio retornou403 na rede restrita; SDK e seus testes foram acessíveis. Não se comprovaram habilitação de remetente, coexistência/histórico, garantias de retry ou integração real. ACK vazio TwiML será produzido localmente e deve integrar o smoke com conta habilitada antes de produção. Formulário aceito é contrato documentado/testado aqui; campos adicionais são assinados mas só allowlist normalizada persiste.
