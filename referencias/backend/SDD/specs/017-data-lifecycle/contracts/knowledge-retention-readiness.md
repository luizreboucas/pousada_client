# US16 — observação de conhecimento inteiro retirado

GET /api/v1/tenants/{tenant_id}/knowledge-retention-readiness. JWT atual de proprietário
ACTIVE/verificado,TenantACTIVE/habilitado. Papel/identidade/escopo negado→404;semJWT→401.
Sem comandos/seletores/tempo fornecidos pelo cliente. Resposta nativa/private-no-store:

```json
{"tenant_id":"uuid","assessed_at":"UTC","retention_days":30,
 "retired_documents":false,"retirement_due":false,"retirement_time_unknown":false,
 "pending_vector_cleanup":false,"failed_vector_cleanup":false,
 "source_material_recorded":false}
```

Retirado=doc archived/deleted;docativo e versões substituídas deativo excluídos. Prova
inequívoca:um único job de retirada inteira(targetNULL/revision atual/datas coerentes).
Due inclusivo após30dias decreated_at dojob;unknown quando prova ausente/ambígua/futura.
Pending inclui trabalho não confirmado/vetor localresidual/prova faltante;failed inclui
falha/incerteza/bindingACKausente-divergente. Origem:referência de arquivo/textomanual/
chunk registrado,sem leitura dosvalores ou armazenamentoexterno. Nenhum resultado certifica
bytes presentes/ausentes,autoriza descarte ou confirma eliminação de backup/fornecedor.

Autorização antes/depois eREADCOMMITTED antesJWT;sem snapshot novo,audit,escrita,fila ou
I/Oexterno. Falha de leitura não entrega resposta parcial. US1–15/0036 permanecem.


Implementado/validado emT183–185,BASE176. 109provas distintas aprovadas(28novas/81regressões),
2esperasPG/HTTPcomfábricaRR→RC,snapshots intactos e processoAPIfrio. Head0036 preservado.
A autenticação vigente também nega identidade nãoverificada com401;autenticação válida
sem papel/empresa operacional retorna404. Nenhuma escrita ou limpeza é iniciada porGET.
