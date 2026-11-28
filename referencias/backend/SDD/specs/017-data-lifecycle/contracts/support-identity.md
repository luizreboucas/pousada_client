# Contrato US7 — identidade atual após espera

Implementado e verificado:130focais/4novasprovas,gate2111 sem skips;head0030/check limpo.
Endpoints/corpos/DTOs de suporte permanecem iguais.
GETperfil recebe auth_version do JWT no caso de uso,obtida pelo servidor,como os leitores
catálogo/reservas. Não há novo header,senha,token,categoria ou queryparam de autorização.

read_profile(tenant_id,actor_id,grant_id,*,auth_version:int) retorna PropertyProfileResponse.
Antes/depois do getperfil usa _category_grant(...,PROPERTY_PROFILE),com tenant→user locks
e auth_version atual,operatorrevision/grant/TTL/property. Falha após autenticação inicial
nega404opaco/no-store sem conteúdo/audit;JWTinválido na entrada continua401.

Substituição da sessão não altera grant. Novo login do mesmo operador usa versão atual
e pode ler200 se consentimento/roster válidos. Revogação/expiry/disable→enable continuam
negados conforme contratos anteriores. Auditoria ainda confirmada antes de resposta.
ProvasHTTP observam bloqueioSQL real antes do commit de incremento da versão,nas três
categorias;não chamar produtor/provider externos. Migrationhead permanece0030.
