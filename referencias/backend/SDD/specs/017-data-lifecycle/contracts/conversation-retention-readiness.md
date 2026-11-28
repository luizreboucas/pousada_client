# US18 — contrato de preparação de conversas

US18 concluída/convergida,T201–208fechadas;gate86provas distintas sem skips.

GET `/api/v1/tenants/{tenant_id}/conversation-retention-readiness`,semcorpo outempodecliente.
Somenteowneratual ACTIVE/verificado,empresaACTIVE/pilot,auth_versionatual;RCantesJWT,
Tenant/Userlocks ereautorização antes/depois. Contextonegadogera404;autenticaçãoinválida401;falha não entregaparcial.
Sucesso200 JSONnativo,Cache-Control:private,no-store.

| Campo | Tipo | Semântica |
| --- | --- | --- |
| tenant_id | UUID | Empresa autorizada |
| assessed_at | UTCdatetime | Clockdo servidor apósautoridade inicial |
| retention_days | literal180 | Prazooperacional aprovado |
| conversations_recorded | bool | Háconversa daempresa |
| activity_due | bool | Háconversa comúltimo marco consistente observado de180dias oumais |
| activity_time_unknown | bool | Háconversa semprova temporal/estado corrente coerente |
| pending_messages | bool | Hámensagem outboundqueued/sending |
| uncertain_messages | bool | Háresultado outbounduncertain |
| accepted_messages | bool | Háoutboundaccepted,semassumir conclusão universal |
| source_material_recorded | bool | Háregistro demensagem/nota/raizdeanexo,nãoafirma bytes |
| reservation_context_recorded | bool | Hávínculocanônico direto/indireto porRequest/Booking/AgentRequestLink |
| reservation_completion_unknown | bool | Contexto semconclusão operacionalcomprovada;trueparaqualquercontexto na baseatual |

São9sinais independentes deexistência,não lista/contagem de candidatos autorizados.
Message.created_at podepreceder C.created_at porfiladeinbox. Não usar cache/updated_at/
closed_atparacontaridade. Eventatual(control_version/new_mode/typeclosed) eausência de
fatosfuturos garantem provaobservada;semprova→unknown/semactivity_due daconversa.
180dias inclusivos,max(mensagens/notas/controle). Checkout/cancelled não prova conclusão.
Sem body/media/nomes/IDsprivados/arquivos/provider,audit,fila,escrita oudescarte.
US1–17/0037/TTLs/contratosoriginais ependênciasfiscais/017/018G1 permanecem.
