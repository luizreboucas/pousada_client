# US15 — contrato implementado de retenção do atendimento

Processo confiável `python -m pousada.turn_retention run [--once|--status] [--limit1..100]`.
Sem--once/--status executa loop periódico comstopSIGINT/SIGTERM;processo separado depende
início/supervisão pelo operador,sem deploy implícito. CountsapósCOMMIT/failedexitnãozero.
O loop rotaciona lotes por after_id interno para alcançar itens após um lote cheio de
pendências;cursor em memória reinicia após passagem esgotada ou processo reiniciado.
--once examina somente um lote;cada ciclo continua limitado a100candidatos e transações
READCOMMITTED. Contagens e posição de continuação ficam separadas,sem conteúdo privado.
AdminCLIhold/release-hold/holds:UUIDtenant/turn/hold,motivoASCII1..80,responsávelativo/
verified,reviewUTCfutura,atorASCII1..120. Reviewvencida não expira;multihold/replay/release
conservam fatos. DTOstrict antesDB,errofixo semargv/payload/exceção privada.

PortagenteTurnRetentionEffects usa scope servidor e casos públicos dos donos:
conversations comprovaoutput/handoff por tenant/conversation/sourceKind/turn/trigger e
estadoefetivo de dispatch/outbox/message;reservations comprova AgentRequestLink/Request/
versão/tenant/property/conversation/turn. Delivered/read/failed/cancelled inequívocos
podem liberar;queued/sending/sent/accepted/uncertain/aguardandoentrega/missing/mismatch
bloqueiam. Workflowcomercial aberto não equivale a efeito técnico sem confirmação.
Sem body/texto/lookup deprovider;mesma sessão/locks e refresh após espera.

AgentTurn inputclear apóscreated+30dias e resultclear apósfinished+30dias,ambos sóterminal
replied/handoff/cancelled,semhold/efeitoemtrânsito. prepared/generating/uncertain excluídos.
Receipt_scope/binding/effects/generationmarker/datas/status/reason ficam;context/policy/
requestsnapshot eliminados e,depois,decision/answer/model/tokens/sources. Nenhum original
Message/Handoff/Request/Link/Booking/Policy/User/Usage éapagado.

GET/list piloto atuais:JWT/tenant/property/rolespreservados,Tenantlock/READCOMMITTED e
DTOsacrescentam markers/recorded_status;content_expired/content_removed cessam resultado
antes Sources/Knowledge/Messagebody. Efeito metadata pode ser projetado pelo dono;sem
reconstruir answer por mensagem original. Partialinputclear mantém resultado ainda vigente.

Evento/model/finish/dispatch atrasado não restaura captura ou repete efeitos/uso;recibo
terminal é consultado antes snapshot/activepolicy. Callback legítimo permanece no dono
do efeito. Nova mensagem segue autorização atual,sem poderclienteescolhernovo trigger.

0036guardadados/holds/markers e downgrade não destrutivo. Manifestexportexcluiholdtable;
US13conserva observação deidade/estado. Sem certificação WAL/backup/fornecedor/fiscal/017.


Evidência:gate2889/zero skips/head0036check/API-CLIfria,BASE174. Captura não resolvida com
entrada vencida é recusada emprepare/finish com código fixo antesI/O;isso não concilia
estado ou autoriza limpeza. Gateways/modelo simulados;processo não implantado emprodução.
