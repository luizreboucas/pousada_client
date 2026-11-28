# HTTP Contract — Intenções de ciclo de dados

Prefixo `/api/v1/tenants/{tenant_id}/data-requests`.
Autenticação Bearer JWT existente;usuário atual ativo/verificado,proprietário ativo,
tenant ativo/piloto habilitado,verificados novamente no servidor sob lock de tenant.
Admin global sem propriedade não recebe privilégio adicional. Cache-Control:private,no-store.

## POST /

JSON estrito `{"kind":"export"}` ou `{"kind":"closure"}`. Campos extras proibidos;
sem tenant,ator,status,motivo,prazo,destinatário ou formato no corpo.
201 criação;200 repetição. Corpo nativo do DTO:

```json
{
  "id": "<uuid>",
  "tenant_id": "<uuid>",
  "kind": "export",
  "requested_by_membership_id": "<uuid>",
  "status": "awaiting_policy",
  "blocking_decision": "D-06/DP-015",
  "created_at": "<UTC ISO8601>"
}
```

Sem envelope,download,redirect ou job executável. Comprovante não representa exportação
ou encerramento concluídos. Falha no commit não pode produzir201/200 confirmado.

## GET /

200 `{"items":[<comprovantes>]}`,ordem created_at,id,zero a dois registros do próprio tenant.
GET não cria pedido,auditoria de criação,exportação ou outro efeito. Novo proprietário
vê autoria original;anterior perde acesso. Não há página oculta além dos dois tipos.

## Erros e efeitos

401 identidade ausente/inválida;404 autorização de proprietário/tenant negada (TeamDenied
existente,sem revelar registro alheio);422 JSON/campo/tipo/UUID inválido. Erro inesperado
propaga ao tratamento seguro da aplicação e causa rollback,não falso sucesso.
As rotas não modificam tenant,membership,reserva,arquivo,documento,vetor,run,turn,assinatura,
credenciais,outbox,inbox ou notificações. Nenhuma concessão de suporte é criada.
