# US12 — confirmação reversível de encerramento

Implementado e verificado em BASE167;gate2534 sem skips/head0034/check aprovado. Prefixo /api/v1/tenants/{tenant_id}/closures:
POSTroot body{client_request_key:UUID,password:SecretStr1..1024,human_reviewed:StrictBoolTrue}
→201novo/200replay;GET/{closure_id}→200;POST/{closure_id}/withdraw body{password}→200.
JWTpróprio,owneratualactive/verified/pilot,tenantACTIVE|CLOSING,sessãofunction/nativo/no-store.
Senha atual viaPasswordReauthentication antes de ações/replay,nunca persistida/logada.
401JWTinválido,404autoridade/credencial/itemopaco,409key/estado/pendência,422UUID/body.
Resposta: id,tenant_id,client_request_key,confirmed_by_user_id,confirmed_by_membership_id,
confirmed_at,grace_until,withdrawn_at,withdrawn_by_membership_id,status. Semsenha/authhash/
conteúdo ou booleano de quitação. Human_reviewed éfato obrigatório da confirmação.

Confirm exige absencegate de reservations(openrequests/pending/futureouundatedconfirmed)
e readersUS11(conversations/agents) todosFalse+SharedTenantWorkReaderprocessingFalse.
Confirmed passado permanecehistórico;checkoutlocalhoje ainda bloqueia,timeendexclusivo.
Um receipt ativo portenant/key,mesmoautor replaypreservaprazo;outra key duranteclosing409.
TenantClosing/cutoff/auditclosure_confirmed atômicos;no partialCOMMIT.

Withdraw exige owner reautenticado e antes de grace_until;CLOSING/cutoff pertence aoreceipt.
Salva receipt.withdrawn/TenantACTIVE/cutoffnow/auditclosure_withdrawn atomicamente.
Replaydesistido preservaoriginais sem restauraroutroclosing. No fim exato da carência,
statusawaiting_disposal/novawithdraw409;receipt continua consultável peloowneratual.

Closing nega rotas comuns/automação. Exportação apenasowner comreceiptativo/cutoffigual/
now<fim/modeNORMAL|COMMERCIAL,preserva senha/provas/cópias24h/7dias eholds. Desistência
não ressuscitaoldinbound/outputjobs:timestamps<=cutoffnegados,novas intenções>cutoff.
Inboundvelho pode virar histórico,semtriggermodelo/anexoautomático;accepted/uncertain não
são reenviados. Sem reserva/assinatura/conta externa apagada,cancelada ou reatribuída.
Descarte operacional apóscarência éoutro recorte,sem concluir017/018/G1.

## Progresso após a carência

O comando local [de descarte de simulações](../quickstart.md#simulações-após-a-carência) processa os registros elegíveis e informa impedimentos e prazos vencidos. O encerramento segue em `awaiting_disposal` enquanto faltam as demais classes. O worker de exportação verifica a carência no instante gravado para reservar ou publicar o ZIP. A limpeza mantém sua recuperação por timer, inclusive para arquivos preparados cuja publicação perdeu autorização. [Evidências](../verification.md).
