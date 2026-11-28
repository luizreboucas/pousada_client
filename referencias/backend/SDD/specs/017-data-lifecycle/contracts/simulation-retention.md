# US14 — retenção operacional de simulações

Implementado/verificado em0035,gateglobal2732sem skips. Processo confiável:
python -m pousada.simulation_retention
run [--once|--status] [--limit1..100]. Sem--once/--status,runexecutaperiodicamente,stop/sinais seguros.
Processo separado deve ser iniciado/supervisionado pelo operador;nenhum deploy nesta sessão.
Predicado persistido de etapa devida,terminal semhold;processarTenant→Run/recheck poritem.
Saída counts,failednãozero no--once,sem payload ouexceptionbody. Nada de modelo/provedor.

hold --tenant-id UUID --run-id UUID --hold-id UUID --reason CODE
 --responsible-user-id UUID --review-at UTC --actor LABEL
release-hold --tenant-id UUID --hold-id UUID --actor LABEL
holds --tenant-id UUID --run-id UUID [--limit1..100]
CLI administrativo local,semHTTP/consentimento tenant/impersonação. Responsávelativo/verified
na criação,motivocontrolado/labelsASCII/UTC/reviewfutura. Replayoriginais/conflitoID,
releaseidempotenteirreversível,múltiplosativos. Reviewatrasada/desabilitarresponsável NÃOlibera.

AgentRun.partialinputgone:nullinput/hash+input_removed_at;resultado próprio continua até
finished+30d. Resultado removido:nullanswer/code/model/tokens,source_ids[],RunSource rows
eliminadas,result_removed_at;recibo/atores/status/datasoriginais preservados. Nunca running.
Gates dehold/estado atômicos com fontes/root/audit. Leitura/erro/log privado sómetadata.

APIexistente de simulações preservaJWT/property/roles/Closing. Oldkeyentrada>=30dias409,
sem geração/usage. GET/liststatus content_expired pararesultado>=30dias,content_removed
quando marcador,recorded_statusoriginal e input_removed_at/result_removed_at opcionais.
Conteúdovencido answerNone/sources[]/modelNone/usageunknown,mesmo sobhold. Não chama
Source/knowledge pararesultadoexpirado. Finish/latewrites não restauram ou repetemuso.
Nova key autorizada continua normal. Exportsconservam exclusões técnicas,incluindoholds.

Downgrade0035recusa holds oumarcadores. RemoçãoSQLoperacional nãocertifica eliminação de
WAL/backup/fornecedor/outrascategorias,fiscal ou todo017/018G1. Semnova retenção jurídica.
