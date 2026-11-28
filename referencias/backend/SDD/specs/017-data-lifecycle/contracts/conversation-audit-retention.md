# US37 — auditoria operacional de conversas (implementado)

Spec15bc88d/BASE147/217, planoR84. Core1d1ec52 e gate4c41b05 confirmados; BASE218.
192provas distintas/zero skips; convergência pendente. Revisão0051 implementada.
Raiz de implementação: backend no pai deSDD. O executor existente em tenancy permanece
responsável pela transação, holds, recibos mínimos, identidade global, contagens e CLI.

## Escopo e fonte

| Entidade/ação | Testemunha exigida |
| --- | --- |
| conversation / started, assumed, released, closed, reopened | Event de mesmo tenant/root/revisão/ação/instante. Ator humano Membership→User exato; início/reabertura sistêmicos exigem Inbox processado e retirado no mesmo instante capturado pelo produtor. |
| conversation_content_retention / content_removed | Epoch concluído de raiz viva e mesmo tenant, instante de retirada e contagens exatas. |
| conversation_content_retention / content_hold_created, content_hold_released | Hold de raiz viva, ator técnico e cronologia do produtor. Liberação expressa do pai exigida para retirada do audit. |
| conversation_policy / updated | Policy atual: versão, reopen_mode, updated_at e updated_by_membership_id coincidentes, com ator User/Membership no tenant. |

São9pares,42totais no executor. Prazo de12meses calendárioUTC desdeoccurred_at. Mudança atual
da conversa não apaga testemunhaEvent; Policy histórica sem prova fica unknown. Referências
opacasUS36 sem fontes suficientes, JSON original duplicado/tipos/chaves/dados incertos e
vínculos incompatíveis preservam. Não reescrever audit, fonte ou inventar snapshot histórico.
HoldAuditativo e reviewvencida protegem; parentHoldnão liberado protege seus próprios audits.
A liberação não reinicia o prazo. Sem divulgar conteúdo no status/erros/recibos técnicos.

## Freeze de SQL e manutenção

Arquivo0051_conversation_audit_ret.py, revision0051_conversation_audit_ret (≤32),
down_revision0050_contact_erasure. Helpers novos: conversation_audit_is_target(TEXT,TEXT),
conversation_audit_is_canonical(audit_events,TIMESTAMPTZ); se útil,
conversation_audit_parent_ended(audit_events,TIMESTAMPTZ). Nenhum model/DDLtable novo.
Canonicalidade comprova o fato independentemente de a chave estar viva ou recém-aposentada
pela mesma retirada. Não chamar contact_erasure_audit_subject_field como canonical: sua
exigência de chave viva é própria do remapeamento e permanece inalterada. Não chamar o
canonical genérico para ramo support_grant, evitando recursão. Helpers novos só seus9pares.

Três funções públicas preservadas, assinaturas eOID:
- support_audit_is_target(audit_events), backup support_audit_0050_is_target
- support_audit_is_canonical(audit_events,TIMESTAMPTZ), backup support_audit_0050_is_canonical
- support_audit_grant_ended(audit_events,TIMESTAMPTZ), backup support_audit_0050_grant_ended

Wrapper despacha nova família ao helper próprio e demais33 ao backup exato. Não modificar
as seisfunções de0050, os guards/source remaps/ledgers da US36 ou outros corpos públicos.
JSON original validado antescast; helpers curtos capturam apenas22P02/22P05/22003 e retornam
false para forma incerta. Erros deinfra propagam. Produtor inbound usa now capturado uma
únicavez também em mark_processed; igualdadeEvent/Audit/Inbox é intencional, não efeito de
Clockcongelado. Hold audit lê Clock separadamente; exigir cronologia, não igualdade artificial.

Manutenção requerREADCOMMITTED e locksACCESS EXCLUSIVENOWAIT nasfontes lidas e tabelas de
retenção antesDDL. Nenhum advisory sobTenant, alteração de negócio, purga ou fornecedor.
DOWN recusa receipt/hold/identidadeAuditretired antesDDL, restaura trêscorpos exatos eOID,
depois remove helpers/backups próprios. Rodar manutenção sóemquiescência/teste oudevDDL.

## Operação e aceite

CLI existente `python -m pousada.support_audit_retention`: help/statusreadonly, run--once
bounded e administração confiável deholds. Sem novo comando/HTTP/autorun/permissão.
Candidato/erro/recibo não recebe payload/telefone. Contagem somenteapósCOMMIT.

Principal prova9origens emPG/HTTP reais, tempoUTC12meses (não365dias), pais/holds,
metadadosincertos/históricos/rootalterado/opaqueUS36, atomia/deferred/erroinfra/retry/RR/
dois ciclos e manutenção/OIDs/negóciointacto. Transportes externos explicitamentesintéticos.
Gate complementar uma vez ao fechar; documentos reutilizam aprovação sem repetir suíte.
Não certifica produção, backup, Twilio/LLM, conservação fiscal ou todoIMP017.
