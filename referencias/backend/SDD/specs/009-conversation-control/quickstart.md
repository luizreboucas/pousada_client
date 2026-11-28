# Verificação — IMP-009

Na raiz executável acima de SDD/, Python3.12/uv, PostgreSQL local e base dedicada com nome `_test`. Não usar banco de cliente.

1. Aplicar migrations até0014 e configurar segredos sintéticos conformefixtures/.env.example.
2. Login de owner/attendant; configurar canal Twilio sintético como008 e postar webhook assinado localmente. Sem conta externa.
3. Executar `uv run python -m pousada.conversations --once`; consultar caixa/histórico. Repetir webhook/consumo:uma mensagem.
4. Disputar assume na mesma versão em duas sessões; uma vence. Transferir/devolver/encerrar/reabrir sob política e conferir evento/audit/histórico.
5. Registrar nota com chave repetida; observar origem interna, zero elegibilidade de envio e ausência de URL privada de mídia.
6. Testar handoff/notificação interna e atualização por mensagem nova; só destinatário autorizado lê notificação.
7. Executar Ruff/formato/mypy e suíte com `POUSADA_TEST_DATABASE_URL` explícita; testes PG exclusivos para locks/FKs/atomicidade/cancelamento/mutex e backlogdefer.

Resultados reais ficam em verification.md ao integrar. Não chamar Twilio REST, baixar mídias ou executar agente para validar este recorte.
