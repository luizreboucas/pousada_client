# Verificação — IMP-010-A

Executar na raiz acima de SDD/, Python3.12/uv e PostgreSQL dedicado `_test`. Aplicar migrations até0015. Credenciais e respostas Twilio são sintéticas; não testar enviando a hóspedes.

1. Login/assume reais; POST messages na versão atual; consultar queued e repetir chave. Divergência/conversa alheia/assignee incorreto recusam.
2. Worker com gateway SDK/sessão controlada aceita uma chamada e recebe SID; estado accepted não é delivered. Primeiro SID comprova outbound para conexão elegível.
3. Callback assinado real SDK atualiza delivered/read; repetição e callback anterior não regridem. Callback antes do POST retornar é conciliado sem perda da prova.
4. Disputar assume/dispatch no mutex real e cancelar versão antiga sem chamar SDK. Revogar membro/canal entre queue/dispatch bloqueia efeito.
5. Timeout/crash/lease expirada deixam uncertain visível; reprocessar não reenvia. Rejeição conhecida tem erro seguro. Email005 continua operando.
6. Executar Ruff/formato/mypy e suíte PostgreSQL; registrar resultados em verification.md. Testes de rede usam mocks/sessão fake/servidor local controlado; não representam conta real validada.

O pacote IMP-010 continua aberto até010-B com anexos/download e capability privada.
