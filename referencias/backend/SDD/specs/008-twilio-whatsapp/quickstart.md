# Verificar IMP-008

Executar na raiz acima de SDD/. Configure PostgreSQL dedicado _test e chaves sintéticas; instalar lock e aplicar migration0008 após0007.

1. Ruff/formato/mypy e testes reais de migration/schema/concorrência.
2. Credencial sintética vinculada ao tenant, base pública explícita; create/list/get canal via Bearer. Ref alheia/papel atendente são recusados, sem segredo em resposta/log.
3. Produzir assinatura com SDK oficial para a URL pública configurada e formulário de teste; POST webhook guarda received e prova parcial de recebimento. Host falso não altera a verificação.
4. Repetir sequencial/concorrente: uma inbox/uso/auditoria. MesmoSID com outro corpo409 sem sobrescrever. Conta/destinatário/assinatura inválidos não persistem.
5. Falha real de commit nunca responde200; retry pode persistir normalmente. Desconectar e autenticar evento novo guarda quarentena; repetição antiga é idempotente. Reconectar preserva histórico.
6. Sem requisição externa/envio de teste real nesta execução. Antes de produção, conta/número Twilio habilitados, URL HTTPS pública e comprovação real de entrada/saída de RF-013 são obrigatórios, junto do dispatcher010. Não declarar connected nem coexistência/histórico sem evidência.
