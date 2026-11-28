# ContratosUS3 — suporte autorizado de perfil comercial

JWT existente em todas as rotasHTTP;JSONResponse nativo,Cache-Control private,no-store.
Negação de escopo/identidade semgrant404;JWTinválido401;inputestrito422;keydivergente409.

US3/property_profile permanece preservado. US5 adiciona a categoria independente
property_catalog no mesmo POST/list/revoke; seu leitor individual e limites estão em
[support-catalog.md](support-catalog.md). Concessão de uma categoria não autoriza a outra.

US6 acrescenta property_reservations,sem ampliar perfil/catálogo. Leitura individual de
solicitação/reserva e exclusões em [support-reservations.md](support-reservations.md).

US8 acrescenta property_knowledge para versão individual com pousada explícita, sem
ampliar as outras categorias. [Contrato de conhecimento](support-knowledge.md).

US9 acrescenta property_channels para canal individual/última conexão no ambiente do
servidor,sem ampliar outras categorias. [Contrato de canais](support-channels.md).

US10 acrescenta property_conversations para conversa e mensagem conhecidas, com vínculo
pelo dono do canal antes de texto e projeção sem referências privadas. Cinco categorias
anteriores preservadas. [Contrato de conversas](support-conversations.md).

US7 uniformiza a versão autenticada após espera também em perfil,sem novo campoHTTP
ou grant. [Contrato de identidade](support-identity.md).

## Empresa

GET `/api/v1/tenants/{tenant_id}/support-grants?limit=50&offset=0` retorna items paginados
até100. POST no mesmo caminho aceita somente:
`{"client_request_key":"UUID","property_id":"UUID","operator_user_id":"UUID",
"scope":"property_profile","duration_minutes":120}`.
Inteiroestrito1..120,replay201→200mesmofacts,sem renovação. RespostaDTOincluiid/tenant/
property/operator/revision/key/scope/autor/criação/expiry/revogação e status calculado.
POST `/{grant_id}/revoke` sem comando de alteração de facts;200 mesmo resultado emreplay.
Sóowner/manageratuais ativos/verificados,tenantativo/pilothabilitado. Mudança de papel/vínculo
vale antes de replay. Proprietário/gestor pode revogar grant criado por outro autorizador.

## Operador

GET `/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/profile` retorna
PropertyProfileResponse já existente,somente após autoridade atual e auditoria da leitura.
Tenant eproperty derivam do grant escopado;queryparams não escolhem fonte de autoridade.
Não aceita writes/exportação,acesso a outros módulos,rotas normais como membro ousecrets.

## Administração confiável

`uv run python -m pousada.support set-operator --user-id UUID --enabled --actor operador-local`
ou `--disabled`. Identidade existente;habilitar exige ativa/verificada. Configuração deDB/
segredos protegida;CLI faz transação própria e audita actorlabel sanitizado globalmente.
Não emite credenciais nem envia email. Nenhum usuário provisionado automaticamente.
