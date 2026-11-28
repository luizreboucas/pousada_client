# Tasks — IMP-008: WhatsApp pela Twilio

Input: spec/plan/research/data-model/contracts. Raiz: repositório acima de SDD/. Testes pedidos explicitamente na spec; SDK com tokens sintéticos não comprova conexão externa.

## Phase 1: Setup

- [x] T001 Conferir004/005 publicados, decisão Twilio e gerar artefatos em SDD/specs/008-twilio-whatsapp/.
- [x] T002 Declarar twilio>=9,<10 e settings privados opcionais em pyproject.toml,uv.lock,src/pousada/shared/infrastructure/settings.py e .env.example.

## Phase 2: Foundational

- [x] T003 Criar domínio puro/ports exatos em src/pousada/modules/channels/domain/{channel,message,errors}.py e domain/ports/{channels,whatsapp}.py; congelar checkpoint para consumidores conforme contracts/channels.md.
- [x] T004 Criar models/mappers/repo e migration0008 em src/pousada/modules/channels/infrastructure/persistence/{models,mappers,channels}.py e migrations/versions/0008_whatsapp_channels.py: UQ tenant/id, FK composta da pousada/canal, unicidade global provider/environment/account/number entre conexões não desconectadas e uma conexão por canal/ambiente.
- [x] T005 Expandir manage_channels(owner/manager) e PermissionResponse em src/pousada/modules/tenancy/domain/permissions.py,presentation/dto/team.py,presentation/router.py.

## Phase 3: US1 — Configuração e consulta

- [x] T006 [US1] Escrever testes de isolamento/permissão/credencialref e conflitos de configuração em tests/unit/test_channels.py,tests/integration/test_channels.py e tests/api/test_channels.py.
- [x] T007 [US1] Criar DTOs frozen/extra forbid com display_name1..120,secret_ref1..120,limit1..100/offset>=0 e expected_connection_id em src/pousada/modules/channels/presentation/dto/channels.py.
- [x] T008 [US1] Implementar create/list/get/configure/disconnect com TenantContext e locktenant em src/pousada/modules/channels/application/use_cases/channels.py e application/errors.py; refs não permitem usar credencial de outro tenant e configuração não marca connected.
- [x] T009 [US1] Criar rotas nativas JSON201/200 privadas sem segredos em src/pousada/modules/channels/presentation/router.py, com DTO construído antes da serialização.

## Phase 4: US2 — Recepção autenticada

- [x] T010 [P] [US2] Escrever testes oficiais de assinatura/Host/rotação/binding/formulário/Unicode/mídias em tests/unit/test_twilio_webhook.py, usando SDK real e credenciais sintéticas.
- [x] T011 [US2] Implementar TwilioWebhookGateway(WhatsAppWebhookGateway) em src/pousada/modules/channels/infrastructure/twilio_webhook.py: URL pública explícita sem Host, ref vinculado ao tenant, máximo2tokens, formUTF8<=256KiB/100campos, rejeitar duplicados e normalizar<=10mídias/body<=65536 sem downloads.
- [x] T012 [US2] Implementar ReceiveWhatsApp com autenticação, tenantlock, UUID5/providerScope, inbox/usage/audit atômicos e prova parcial inbound em src/pousada/modules/channels/application/use_cases/receive_whatsapp.py. Não criar outbox sem handler, conversa ou IA.
- [x] T013 [US2] Implementar POST webhook com assinatura/form, limite próprio contado, sem query e ACK XML200 após commit em src/pousada/modules/channels/presentation/webhook_router.py.
- [x] T014 [US2] Provar ACK após commit e rollback real sem200 em tests/api/test_whatsapp_webhook.py; assinatura/conta/número inválidos não persistem e configuração parcial não vira connected.

## Phase 5: US3 — Repetição, concorrência e desconexão

- [x] T015 [US3] Provar dedup equivalente sequencial/concorrente, conflito do mesmoSID com outro corpo e uso/auditoria únicos em tests/integration/test_whatsapp_intake.py.
- [x] T016 [US3] Provar nova mensagem inelegível em quarentena sem uso/atendimento, repetição antiga após disconnect, reconexão com histórico e disputa global de identidade entre tenants em tests/integration/test_channels.py e tests/integration/test_whatsapp_intake.py.

## Phase 6: Integration and polish

- [x] T017 Integrar composição/rotas/metadata/fixtures/constraints esperadas em src/pousada/composition/channels.py,src/pousada/main.py,migrations/env.py,tests/conftest.py,tests/integration/conftest.py,tests/integration/test_migrations.py; preservar session function e JWT.
- [x] T018 Executar Ruff/formato/mypy e suíte PostgreSQL real completa incluindo migration0008/schema, registrar evidências em SDD/specs/008-twilio-whatsapp/verification.md.
- [x] T019 Executar converge, corrigir lacunas e atualizar docs/{DESIGN,schemas,DECISIONS,roadmap,IMPLEMENTATION_LOOP}.md e README.md, separando teste local de prova externa pendente.
- [x] T020 Commitar e publicar incremento integrado; liberar consumidor IMP-009 em docs/roadmap.md somente após integração.

## Dependencies and parallel opportunities

T003 é checkpoint obrigatório para consumidores. Frente A:T003/T004 e integridade global de T016; frente B:T010/T011 (adapter sem tocar casos/repo); frente C:T006–009/T012–016 (casos/DTO/routers/recepção). Parent:T002/T005/T017–020. Artefatos de contratos governam nomes; mudanças são comunicadas antes de editar. Um dono por arquivo. PostgreSQL não é usado em paralelo por agentes: parent libera slots explícitos.

MVP interno é US1/configuração privada; entrega do pacote exige US1–US3. Backlog received aguarda009 e não é descartado; ACK prova somente captura durável. Fora do recorte: conta real/envio/entrega/dispatcher/conversas/IA/download de mídia.
