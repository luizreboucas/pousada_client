# Contrato US34 — retenção da auditoria administrativa de canais

Implementado pela BASE212/core6b9f014 em0048; gate173 aprovado em94242db, convergência concluída emd00dbc1. BASE211/R81 preservados como desenho. Executor/CLI de auditoria
existentes não mudam de interface/autoridade. Prazo12mesesUTC poroccurred_at, anniversary
função existente; exatamente33 pares totais após esta extensão (30anteriores+3novos).

- Pares novos: channel/created,channel/connection_configured,channel/disconnected.
- Detalhes originais JSON objeto exatamente provider/environment, valores strings,
  chaves únicas, twilio e development|test|production. Camposextras/nulls/duplicatas e
  conversão ilegível preservados. AtorUser/Membership do mesmoTenant; sem role/statusatual.
- Channel UUID canônico doTenant, created_at≤evento≤assessment. Created deveigualar
  criaçãoChannel e uma conexão v1 criada noinstante. Configure exige exatamenteuma
  conexão v>1 criada noinstante e predecessor v-1 (mesmoambiente), criado atéoinstante,
  comdisconnected_at não anterior àsuacriação e≤evento. Disconnect exige exatamenteuma
  conexão criada atéoevento e desconectada naqueleinstante, semversãoposterior criada
  atéesseinstante; descartarambiguidade da reconfiguração. Testemunhas source provider/
  environment eChannel/Tenant devemcoincidir. Configuração/status atuais nãodevemigualar
  snapshot antigo; dados do canal e credenciais não são removidos nemretornados.
- Unknown/due/held/busy etc seguem executor e revalidação existente; fonteausente,
  dataincoerente ouerrolegado→unknown semdescarte. Apenas22P02/22P05/22003 são
  conversãopreservável; falhasnão relacionadas propagam, nunca capturar OTHERS.
- Novas funções channel_audit_is_target(audit_events),
  channel_audit_is_canonical(audit_events,timestamptz). Trêspúblicasalteradas mantendo
  OIDs/assinaturas: support_audit_is_target, support_audit_is_canonical,
  support_audit_grant_ended. Backups exatos support_audit_0047_*; wrappers de canal
  exclusivos, famílias antigas delegadas ao corpo anterior. Sem alterar catálogo/preços.
-0048_channel_audit_retention/down0047_attachment_original_ret: RC; oito tabelas
  ACCESS EXCLUSIVE NOWAIT naordemR81/plan, semDMLnegócio. Downrefusa qualquer evidência
  receipt/hold/retiredKey antesDDL; restaura três corpos exatos preservandoOIDs.
- Gate crítico PGreal exige produtoresreais (gatewayfake explícito), trêsações/história,
  prazo/holds/negativos/rollback/cycles/identidade, roundtrip/NOWAIT/downrecusa e5provas
  catálogo/preços intactas. NenhumaHTTPnova/autorun/deploy ou escolha fiscal/fornecedor.
