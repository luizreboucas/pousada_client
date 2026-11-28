# Contrato US6 — leitura individual de solicitação/reserva

Implementado e verificado no gate2107. POST/list/revoke em `/api/v1/tenants/{tenant_id}/support-grants`
aceitam também scopeproperty_reservations. Mesmos campos estritos,owner/manager atuais,
operador elegível,TTL1..120min,201/200replay/409diverge e revogação irreversível.
Grants de perfil/catálogo não se ampliam;categoria de reservas não autoriza esses leitores.

GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/reservations/{kind}/{item_id}`
exige JWToperador atual;kindrequest|booking e item_idUUID. Pousada vem do grant scoped,
não da query.200JSONResponse nativa/private,no-store,uniondocumentada SupportRequestResponse/
SupportBookingResponse. Negação de item/grant404opaco,JWTinválido401,enum/UUIDinválido422,
falha técnica500sem conteúdo. Commit da auditoria precede JSON pela sessão function.

Solicitação:dados do RequestData e estado/versão/datas/attention/assignment/close_reason;
sem communications_url. Reserva:metadados,IDs relacionados,itens da revisão atual,
valores/condições/aceite/autoria/datas. Termos seguros sóhash/moeda/total/conditions/aprovação,
sem source/source_json. Nenhuma expansão de contato/conversa/solicitação/catálogo;
sem history/communications/agenda/arquivos/payload de comando/credencial.

Port puro ReservationSupportReader.read(tenant_id,property_id,kind,item_id) retorna
ReservationRequest|Booking. ReadSupportReservation usa repos do dono,confere escopo e
nega ausente com ReservationNotFound. Tenancy revalida reservation_grant antes/depois e
audita action support_reservation_read,entity support_grant,actor operador semmembership,
details property_id/scope/operator_revision/item_kind/item_id,sem conteúdo.

Migration0030somenteCHECKtrêscategorias;downgrade recusa property_reservations inclusive
revogado. Sem novos jobs/escrita de negócio ou concessão das rotas normais como membro.
Evidências em verification.md;este recorte não libera encerramento/descarte/018/G1.
