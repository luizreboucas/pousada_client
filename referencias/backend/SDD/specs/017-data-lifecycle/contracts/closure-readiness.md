# US11 — relatório preparatório de encerramento

Implementado e verificado no gate2368sem skips/784,68s,59provas próprias. GET /api/v1/tenants/{tenant_id}/closure-readiness,JWTpróprio
owneratual/active/verified/tenantativo e pilothabilitado. 200JSONResponseprivate,no-store;
401semJWTválido,404opacoTeamDenied,422UUIDinválido. SemPOST/grant/ação/configuração/worker.

ClosureReadinessResponse:tenant_id UUID,assessed_at UTC e três objetos obrigatórios:
- reservations:{open_requests:bool,pending_bookings:bool,confirmed_bookings:bool}
- messages:{pending_messages:bool,uncertain_messages:bool,accepted_messages:bool}
- agents:{running_simulations:bool,active_turns:bool,uncertain_turns:bool}

Cada campo é presençaEXISTS scoped por empresa,incluindo todas as pousadas. Reservas:
requestopen/bookingpending/bookingconfirmed,sem deduzir completed pela data. Mensagens:
exclusivamente outbound,queued|sending/uncertain/accepted;demais estados não acionam.
Agents:runrunning,turnprepared|generating/uncertain;deadline vencido não oculta estado.
Nenhum IDindividual/body/provider/config/snapshot ou link é projetado.

ReservationClosureReader/ConversationClosureReader/AgentClosureReader em domain/ports
retornam suas projeções puras;adapters dos donos na composição apenas. CasoClosureReadiness
usa require_owner/tenantlock→actoruserlock/refresh/auth_versionint exato atual antes/depois.
Sessãofunction única,queries sequenciais,sem locks de itens/efeito/I/Oexterno/audit deação.
Falha de qualquer port retorna erro sem relatório parcial/booleansdefaultFalse.

assessed_at indica início da avaliação;relatório temporário não certifica quitação,
ausência de toda obrigação,nenhum bloqueio permanente nem autorização para confirmar.
Sem tratar ingestão de conhecimento,pagamentos,retenções externas ou obrigações não
mapeadas como quitadas. Confirmar/parar automações/carência/desistência/descarte precisam
contratos próprios;legacyreceipt e todosfalse não executam nada. Categorias/fluxos antigos
preservados e nenhum grant de suporte passa a ler esse relatório.
