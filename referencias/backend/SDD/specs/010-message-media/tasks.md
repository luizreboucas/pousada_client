# Tasks — IMP-010-B
Input spec/plan/research/data-model/contracts. Backend na raiz acima deSDD/.

## Phase 1: Setup
- [x] T001 Confirmar010-A/BASE076 publicados e registrar decisões em docs/DECISIONS.md.
- [x] T002 Gerar artefatos Spec Kit em SDD/specs/010-message-media/ e passar checklist9/9.
## Phase 2: Foundational
- [x] T003 Congelar tipos/ports/métodos create/reconstitute e mídia em src/pousada/modules/conversations/domain/{attachment,message,outgoing}.py,domain/ports/attachments.py.
- [x] T004 [P] Definir FileRecord autor do sistema e ports de arquivos/capability/fetch/send_media em src/pousada/modules/{knowledge,channels,conversations}/domain/.
- [x] T005 Criar migration0016 e persistence MessageAttachment/checks Message/File em migrations/versions/0016_message_media.py e src/pousada/modules/{conversations,knowledge}/infrastructure/persistence/; FKs compostas/índices.
- [x] T006 Provar integridade, autoria condicional, geração e round-trip em tests/integration/test_message_attachments.py.
## Phase 3: US1 — Envio
- [x] T007 [US1] Implementar AttachmentFiles public case em modules/knowledge/application/use_cases/attachment_files.py; limites/inspeção/read verificado e armazenamento recebido idempotente.
- [x] T008 [US1] Estender fila em modules/conversations/application/use_cases/outgoing.py e DTO/media_router para upload e material publicado, fingerprint e legenda/aviso.
- [x] T009 [US1] Criar OutboundMediaPreparer em modules/conversations/application/use_cases/media.py e integrar PrepareDispatch/MessageHandler no mesmo mutex e sessão curta.
- [x] T010 [P] [US1] Implementar send_media no adapter modules/channels/infrastructure/twilio_messaging.py, uma URL/POST/deadline/no retry/close.
- [x] T011 [P] [US1] Provar human/auto/versão/property/legenda/publicação/idempotência em tests/unit/test_outgoing_media.py e tests/api/test_message_media.py.
## Phase 4: US2 — Recebidos
- [x] T012 [US2] Implementar ReceivedAttachmentQueue e RequestReceivedMedia em modules/conversations/application/use_cases/received_media.py e integrar ReceiveMessage sem I/O no webhook/inbox.
- [x] T013 [US2] Implementar fetcher streaming/SSRF/redirect em modules/channels/infrastructure/twilio_media.py; testes unitários sem sockets externos.
- [x] T014 [US2] Implementar preflight/resultados e EventHandler download em modules/conversations/application/use_cases/media_download.py,infrastructure/media_download_handler.py.
- [x] T015 [US2] Implementar leituras/listagem/conteúdo/retry autorizados em modules/conversations/application/use_cases/media.py,presentation/media_router.py; estado efetivo por outbox sem observer.
- [x] T016 [P] [US2] Provar retry/crash/geração/estado/bytes/checksum/binding/legado e nenhuma sessão no GET em tests/integration/test_media_download.py e tests/unit/test_received_media.py.
## Phase 5: US3 — Capability
- [x] T017 [US3] Implementar codec JWT próprio em modules/conversations/infrastructure/media_capability.py e caso de fetch em application/use_cases/media_capability.py.
- [x] T018 [US3] Implementar endpoint público em modules/conversations/presentation/media_fetch_router.py e redaction middleware em shared/presentation/media_token.py; nenhum token em API normal.
- [x] T019 [P] [US3] Fornecer snippet de access log seguro em docs/ops/nginx-media-logging.conf e orientação de implantação em README.md.
- [x] T020 [P] [US3] Provar vínculo/TTL/tamper/revogação/publicação/logs reais locais em tests/unit/test_media_capability.py,tests/api/test_media_fetch.py.
## Phase 6: Integration
- [x] T021 Compor factories/settings/worker/main/fixtures/metadata em composition/,shared/infrastructure/settings.py,main.py,migrations/env.py,tests/conftest.py,tests/integration/{conftest,test_migrations}.py; registrar todos handlers antes de enfileirar.
- [x] T022 Atualizar mapa de agregados em tests/architecture/test_lifecycle.py e fakes/consumidores010-A/009 explicitamente.
- [x] T023 Provar fluxos HTTP reais de upload/material/inbound/download/capability com SDK e respostas locais em tests/integration/test_message_media_http.py.
- [x] T024 Executar Ruff sem cache/formato/mypy/suíte PostgreSQL/CLI real; registrar verification.md.
- [x] T025 Executar converge/corrigir lacunas e atualizar docs/DESIGN.md,schemas.md,roadmap.md,DECISIONS.md,IMPLEMENTATION_LOOP.md/README.md.
- [x] T026 Commit/push incremento verificado em main; concluir pai010 só após aceites A/B.
## Ownership and dependencies
A T003–004 primeiro, publica checkpoint concreto; consumidores não usam draft.
B T005–006. C T007 + testes knowledge. D T008–009/T011/T015, dono outgoing/media/dispatch/message_handler.
E T010/T012–014/T016, dono Twilio SDK/fetch + received/download + ReceiveMessage/consumidores testes009.
F T017–020, dono codec/fetch endpoint/middleware/snippet/testes. Parent T001–002/T021–026.
C não edita models/mappers B. E não edita cases/handler de envio D. F não edita main/settings/composition.
Cada frente em worktree separado, commits sem amend de SHA compartilhado. PostgreSQL só com grant explícito.

## Phase 7: Review corrections
- [x] T027 Completar metadata autorizada de anexos com original_name, conforme contracts/media.md e FR012, sem ler bytes na listagem; acrescentar get_metadata tipado a AttachmentFileAccess/AttachmentFiles, consumir pelo caso de consulta e provar ausência de I/O no storage e isolamento de propósito/tenant.
