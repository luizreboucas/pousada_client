# Contrato US4 — exportação privada do proprietário

Prefixo `/api/v1/tenants/{tenant_id}/exports`; JWT válido em todas as operações.
Tenant/autor vêm da rota e autoridade atual. Somente proprietário ativo/verificado;
gestor/suporte/globaladmin sem propriedade negados404. Erros de autenticação401,
entrada422, conflito de chave409, prova inválida404, falha técnica500 sem conteúdo.
DTOs strict/extra forbid, respostas nativas e `Cache-Control: no-store`.

| Operação | Entrada | Resposta |
| --- | --- | --- |
| POST /confirmations | password(secret),purpose request_confirmation ou download_confirmation, job_id só para download | 201 id,token secreto,expires_at; nunca senha/hash |
| POST / | client_request_key UUID,confirmation_id UUID,confirmation_token secret | 201 job novo/200 replay; id,status,created_at,deadline_at,ready_at?,expires_at?,failure_code? |
| GET /{job_id} | somente path | 200 metadata scoped, sem conteúdo/token/caminho físico |
| POST /{job_id}/download-access | confirmation_id,confirmation_token | 201 ticket_id,token secreto,expires_at,download_path sem segredo |
| GET /{job_id}/download | header `X-Export-Token` + `X-Export-Ticket` UUID | 200 application/zip,filename gerado `export-{job_id}.zip`, após audit commit |

Confirmação≤5min/uso único e vinculada a identidade/vínculo/versão/revision/finalidade;
download_confirmation também ao pedido. Ticket≤24h e≤ready+7dias, vinculado ao artefato;
não concede acesso sem JWT/owner atuais. Replay POST exige autoridade e mesma confirmação
do pedido original; mesma chave com confirmação diferente409. Não renova prazo/prova.
GETmetadata requer owner atual; conteúdo continua vinculado ao solicitante original.
Mudança de proprietário/auth_version/impedimento invalida trabalho/acesso antigo.

Worker usa evento `tenant_export.build` ID-only, retry_safe, em outbox atômica ao pedido.
Payload somente tenant_id/job_id; escopo/revision/versão vêm de registros do servidor.
Evento `tenant_export.cleanup` contém tenant/job/artifact e fase reserved|ready. Reserva
agenda limpeza em created+7dias; ready agenda outra em ready+7dias. Reentrega não duplica
pedido nem revive artefato selado. Erros públicos sanitizados; falha de integridade/
limite/prazo nunca retorna ready parcial. Falhas de audit impedem confirmar ação sensível.

CLI administrativa confiável: `python -m pousada.exports set-policy --tenant-id UUID
--mode normal|commercial_suspension|security_hold|legal_hold --reason CODE --actor LABEL`.
Não é rota tenant, não muda acesso normal. Atualiza revision/audit atomicamente;
saída apenas tenant/mode/revision. Tenant CLOSED não recebe grace sem modelo de fechamento.

Download carrega e valida arquivo privado antes da resposta e confirma audit na sessão
function antes dos bytes. Expirado/purging/purged sempre negado, inclusive worker parado.
Não disponibilizar path local, password/tokenhash, payload de fornecedor ou credencial.
