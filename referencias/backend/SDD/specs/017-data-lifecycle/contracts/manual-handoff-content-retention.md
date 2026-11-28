# US43 — encaminhamento manual terminal e notificação lida (R90)

Spec0b8ab8f/BASE147/229. Implementação na raiz ../src,../tests,../migrations.
Contrato implementado em298a952/0057; gate70f8050 aprovado (85distintos/zero skips).

## Escopo e fatos produtores

Dois fluxos simples com texto recebido/notas elegíveis: startedAI rev1 → handoff manual
rev2 WAITING_HUMAN → closed rev3 WAITING_HUMAN; ou assumed rev3 HUMAN pelo mesmo
encaminhado → closed rev4 HUMAN. Um Handoff e uma Notification in_app, dirigidos ao mesmo
membro; único evento handoff, sem transferência/reabertura/release/automático. Toda
sequência1..current, modos e relógios comprovados. Outros formatos permanecem protegidos.
Mesmo prazo180dias4320h do max de atividade de negócio existente; leitura<=close não
cria marco novo. Root.updated_at pode ser posterior ao close por nota válida.

H.created=EventHANDOFF.occurred=N.created; H.reason=Event.reason, target=H.assignee=
N.recipient. Autor manual do Event corresponde à auditoria conversation/handoff:
actor_member/user vinculados, mesmo instante, JSON bruto com exatamente duas chaves
strings distintas control_version/target_membership_id. Validar duplicatas decodificadas
antes de JSONB; tratar só22P02/22P05/22003 esperados. Não exigir papel/status atual de
ator histórico. Audit ausente/incerto preserva, inclusive se já retirado por outro executor.

H.status=resolved, H.updated=H.resolved=Closed.occurred=Root.closed, resolver=Closed.actor;
N.status=read,N.read=N.updated entre created eclose; sem par de reserva; dedup exato
handoff:<H>:membership:<target>. Relógios finitos/ordenados e H.latest_message_at coincide
com Root.last_message_at. No ramo assumed, ator é target, previous WAITING/newHUMAN,
reason/target NULL, Root.assigned=target; no ramo direto Root.assignedNULL. Closed preserva
modo anterior/novo e reason/targetNULL. Todo vínculo é scoped. AgentTurn referenciando
H porID, mesmo divergente de conversa, protege. Outbox técnico referenciando H/N/Event
poraggregate/payload conhecido protege; não há outbox próprio desse produtor. Todos os
bloqueios legados de reserva/captura/export/hold/efeitos/unknown continuam aplicáveis.

## Mínimos de domínio e persistência

HandoffContentRetirement5 UUID: tenant_id,epoch_id,handoff_id,notification_id,event_id.
create/reconstitute explícitos e tipados, mesmas invariantes, sem UUID/data/IO implícitos.
HandoffContentSource3 UUID:h/n/e, value object puro validado. Port próprio
HandoffContentRetirementRepository.sources(t,conversation,epoch)->tuple[Source,...]
e save(Retirement)->None. Source é0ou1, escopo/autorização provados pelo SQL e no save.
Sem alterar port ou Snapshot de conteúdo existentes, nem criar CLI/HTTP de retenção.

handoff_content_retirements mantém esses5campos, PKhandoff_id, UQnotification_id,
UQevent_id,UQepoch_id; FK(t,epoch)->Epoch(t,id) e FK(t,event)->Event(t,id) RESTRICT.
Não duplica Root, tempo, membro, motivo, resumo, chave livre ou hash. Epoch fornece
escopo/control_version/recorded/removed. Evento técnico continua presente como âncora.

handoff_content_identity_keys4:id,tenant_id,entity_kind,retired(defaultfalse).
PK(entity_kind,id), FKtenant, kind emhandoff/notification; IDs originais sem nova exigência
de versão UUID. Namespace tipado preserva colisão cross-kind anteriormente válida.
Backfill sóIDs/tenant/kind dos H/N atuais, sem copiar conteúdo ou inventar identidade.
Este ledger é necessário: Receipt criado só na retirada é invisível para um snapshotRR
anterior e SELECT/UPDATE desse Receipt não impede reinserção. INSERT de fonte faz UPSERT
no key e lê RETURNING atual; RC vê retired e rejeita, RR antigo conflita40001. Não alterar
contact_opaque_identity_keys/0050. Registro técnico específico, não mapa de contato ou
certificação de anonimização. Sem identidade adicional para Event, que não é removido.

## SQL0057 e provas imutáveis

revision0057_handoff_content_ret/down0056_knowledge_multi_original. Três OIDs/assinaturas:
conversation_content_is_protected(uuid,uuid,timestamptz),
conversation_content_lock_sources(uuid,uuid),
conversation_content_epoch_complete(conversation_retention_epochs).
Backups exatos<=63bytes: conversation_content_0056_is_protected,
conversation_content_0056_lock_sources,conversation_content_0056_epoch_complete.
Outros guards/capturas/43Audits/knowledge/0050/0052 mantêm corpos/OIDs.

Novas funções: handoff_content_live_source(t,c,assessment)->TABLE3IDs (somente fatos,
nunca chama ready); handoff_content_retirement_sources(t,c,epoch)->TABLE3IDs (Epochpending,
Root/revisão/recorded exatos); handoff_content_receipt_is_terminal(Receipt,Epoch)->bool
puro, sem chamar protected/complete/ready. Guards novos protect_handoff_content_retirement,
register_handoff_content_identity,protect_handoff_content_identity,
protect_handoff_content_source,protect_handoff_content_event,
check_handoff_content_consistency,protect_handoff_content_truncate, assinaturas vazias.

is_protected substitui APENAS as três cláusulas H/N/HandoffEvent; um live_source comprova
TODO o escopo, nunca só uma fonte entre extras. Conservar os demais termos literalmente;
não usar old_protected AND NOTproven que abriria bloqueios independentes. Sem live_source,
H/N residual ou handoffEvent sem terminal continua protegido. Terminal pending só no
mesmo corte atual e recorded<=assessment durante conclusão. Completeness delega ao legado
AND exige cada handoffEvent comrev<=Epoch.control_version coberto por Receipt exato,
fontes globais ausentes e reasonNULL. Não basta NOTEXISTS(Receiptincompleto): omissão do
Receipt deve falhar. Receipts do próprio Epoch possuem witness exato; anterior completo
pode cobrir evento anterior. Eventos futuros ficam fora do corte, sem invalidar epochs.
Opaque Epoch sem Receipt preserva delegação0052. Não consultar audit/papel/Root atual
para revalidar uma evidência histórica terminal. Preservar o close do corte e o assumed
opcional. Congelar essas âncoras pela existência do HandoffEvent anterior, independente
da visibilidade de Receipt, para impedir UPDATE antigo sobRR.

## Ordem atômica e guards

Mutexcontrole→Tenant→Root→lower NOWAIT (legado +H/N/keys ordenados kind/id/audit relevante).
Epochpending validado ready→Source3→factoryReceipt5→save/flushReceipt e aposentadoria
irreversível de ambos keys→MessageKeys/msgs/inbox pelo executor legado mantendo fontes
H/N/event.reason ainda vivas→DELETE N→DELETE H→UPDATE somente Event.reason=NULL→
markEpochremoved→deferred exige Epoch e prova global completos. Ausência isolada ou
parada antes do fim não confirma. Guards de Key false→true exigem Receipt exato/pending;
Sourceproof aceita key ativo ou retired próprio pending para revalidação durante escrita.
Não revalidar ready a partir do helper live (sem recursão). Deletes/redaction após retirar
mensagens usam Receipt preprovado/pending/fatos imutáveis; não exigem fontes jáapagadas.

Key imutável emid/tenant/kind, semDELETE e semtrue→false; deferred ativo exige fonte exata,
retired exige Receipt terminal/Epoch completo, sem recursão. H/N INSERT usa keyglobal;
UPDATE congelado após Receipt e fatos imutáveis não se movem de escopo; DELETE somente
para Receiptpending exato. Guard Eventhandoff e âncoras assumed/closed bloqueia DELETE/
mudança técnica; sóreason nonNULL→NULL, comH/N ausentes, Receiptpending e escopo exato.
Trigger protect_contact_erasure_event/OID permanece intacto. Cinco TRUNCATE guards
específicos emReceipt/Key/H/N/Event. SQLdireto scoped H/N usa TenantNOWAIT, jamais espera
porTenant após lower; produtores normais já o detêm. Reserva semconversation mantémcontrato.

## Consumidores, manutenção e prova

App recebe port obrigatório na composição; factories após save_epoch, antes remoção.
Adapter novo mapeia restore via reconstitute, saveidempotente/exato. Adapter conteúdo
retira N/H e redige Event pelos IDs do Receipt daqueleEpoch com RETURNING exato, rollback
emqualquer divergência; resto da limpeza não muda. CompositionCLI registra novo model e
parents; migrations/env e ambos resets de testes registram tabelas/5guards, só*_test,
TRUNCATE conjuntoCASCADE e reativação, sem bypass emruntime. Domainlifecycle map inclui
aggregate5. Nenhum frontend, comunicação externa, provider real ou mudança de prazo.

GETnotifications e POSTread usam dependency READCOMMITTED antesJWT como histórico atual;
mesmos DTO/status/no-store/recipient/Tenantlock. Leituras antigas não divulgam ou restauram
notificação retirada; writesRR legítimos ainda vivos não são proibidos globalmente.

ManutençãoRC/fulltransitiveACCESS EXCLUSIVENOWAIT antesDDL (superset0052 inclui fontes,
Audit/keys,AgentTurn FK,Root/Tenant/Member/User/blockers e novas tabelas noDOWN). DOWN
recusa qualquer Receipt ou keyretired antesDDL, restaura três corpos/OIDs exatos, remove
sóobjetos próprios; keysativos podem sair sem alterar negócio. NULLreason legado isolado
nãoéprova de redaction deste recorte e não motiva recusa semhistória própria.

Fixture opt-in sobre content_scope: produtor webhook/inbox/worker/note reais, manualhandoff
antesclose, realqueries/read comClock controlado, ramo opcionalassume, close comrevisão
atual, piloto cancelado comACK durável semLLM. Defaults legados preservados. PG/JWT/HTTP
prova exclusão, prazos e atrasos/falhas/holds/lease/capture/contexto/unknown/
forgedauto/multi/nãolida/tardiacrossscope/oldwritersRR/retry/cancel/twoCycles/omissãoReceipt/
fontesparciais/âncorasfuturas/5guards/3OIDs/UPDOWNbackfill/coldmodel. Críticos antespushcoeso,
gateproporcional complementar uma vez, docsBASE230/converge/fecho. Doisagentes;rootúnico
checks/DB/Git. 017parcial/D04/fiscal/backup/FE/018G1 preservados.


## Fundação T406

DomínioReceipt5/Source3/portsources-save implementados e verificados com19testes de domínio/
arquitetura e mypy999; port ainda não consumido. Nenhum modelo/DDL0057/runtime integrado
ou aceiteUS43 nesta etapa. Interfaces acima congeladas antes das duas frentes do core.


## Resultado integrado T412

BASE230: ambos fluxos, Source3/Receipt5/Key4/trêsOIDs/cinco guards e protocolo atômico
comprovados; BEFORE registra sótouch existente e AFTERINSERTreal fazUPSERT, preservando
replay legítimo comUUIDnovo semórfão. RC antesJWT emambos leitores e guardasantiRR em
identidade e âncoras técnicas. O cadastro permanece protegido. Grafofrio47 resolvido
com registro explícitoCommercialMedia; testes85distintos/sem skips, dev0057/check/API200/
CLIsreadonly. Convergência e fecho T413–414 pendentes; gate reutilizado emdocumentação.
