> **Nota de vigência (2026-10-28):** esta feature documenta a implementação e evidências históricas sob cookies/sessões. O contrato atual é JWT Bearer stateless, definido pelas decisões BASE-032–036 em [DECISIONS.md](../../../docs/DECISIONS.md) e resumido em [README.md](../../../README.md). Migration 0004 remove sessões e adiciona `auth_version`; não interprete os testes/evidências históricos desta feature como validação do contrato atual.

# Implementation Plan: IMP-004 — Acesso e equipe

**Branch**: `implementation/imp-004` | **Date**: 2026-10-27 | **Spec**: [spec.md](spec.md)
**Input**: RF-002..006 e roadmap IMP-004, após IMP-003 integrado.

## Summary

Autenticação própria com Argon2id, sessão opaca server-side, tokens hashed e cookies seguros/CSRF. Casos de equipe autorizados por papel e tenant com convite, revogação e transferência serializada. Um caminho local de entrega claramente identificado e adapter SMTP configurável, sem enviar e-mail real nesta tarefa. Registrar decisões no DECISIONS.

## Technical Context

**Language/Version**: Python 3.12.
**Primary Dependencies**: stack existente + argon2-cffi; stdlib secrets/hashlib/smtplib para tokens e transporte SMTP.
**Storage**: PostgreSQL 17; migration 0003_access_team sucessora da 0002.
**Testing**: pytest em PostgreSQL real; fakes tipados de relógio/entrega, Argon2 real em testes relevantes; API TestClient para cookie/CSRF/autorizações.
**Target Platform**: backend local e futura produção HTTPS.
**Project Type**: serviço HTTP modular e casos de uso reutilizáveis.
**Performance Goals**: nenhum SLA artificial. Hash de senha e SMTP bloqueante fora do event loop via to_thread; I/O não permanece em transação de negócio longa.
**Constraints**: nenhum JWT, senha padrão, signup comercial, token em log/JSON público ou identidade confiada do body. Sem ACL granular de pousada nesta base.
**Scale/Scope**: identity e tenancy existentes, três tabelas de acesso, invitations e auditoria mínima compartilhada.

## Constitution Check

I: mecanismos padrão, sem framework próprio de auth/DI. II: ports puros no domínio, DTOs compartilhados, SDKs/SMTP/Argon2 na infra; bootstrap injeta adapters entre módulos. III: apenas IMP-004. IV: usuário vem da sessão verificada, contexto/role revalidado. V: efeitos de acesso e audit atômicos, locks e tokens consumidos uma vez. VI: testes adversariais e regressão real. PASS antes/depois do design.

## Project Structure

### Documentation (this feature)

SDD/specs/004-access-team/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/http.md e checklists/requirements.md.

### Source Code (repository root)

```text
identity/domain/{access,errors,ports/*}.py
identity/application/use_cases/{access_links,login,sessions,results}.py
identity/infrastructure/{password_hasher,unit_of_work,persistence/*}.py
identity/presentation/{router,dto/access}.py
tenancy/domain/{invitation,permissions,ports/*}.py
tenancy/application/use_cases/{invitations,members,tenant_context,transfer_owner,team_authorization}.py
tenancy/infrastructure/{unit_of_work,persistence/*}.py
tenancy/presentation/{router,dto/team}.py
shared/domain/{audit_event,mail,ports/*}.py
shared/infrastructure/{security,mail,audit,audit_models}.py
bootstrap/{container,dependencies}.py
shared/presentation/{health,middleware,exception_handlers}.py
identity/{domain,application}/errors.py
tenancy/{domain,application}/errors.py
migrations/versions/0003_access_team.py
tests/unit/test_access.py
tests/integration/{test_access,test_team}.py
tests/api/{test_auth,test_team_authorization}.py
```

Os caminhos de módulos ficam sob src/pousada/modules/, shared/bootstrap sob src/pousada/. Toda implementação é na raiz do repositório, pai de SDD/. Agrupar arquivos pequenos por responsabilidade é permitido; evitar uma classe genérica para todos os fluxos. Casos de uso recebem Commands/Queries de presentation/dto.

Na revisão do responsável de 27/10, apresentação técnica foi concentrada em shared/presentation e as famílias DomainError/UseCaseError foram separadas por camada/módulo. Os retornos HTTP de sucesso usam JSONResponse/Response nativos, preservando DTOs públicos e o contrato de dados. A convenção atual está em DESIGN §§5/6/13 e DECISIONS REV-001–003.

## Credentials and sessions

Senha: Argon2id com parâmetros padrão seguros da biblioteca; mínimo 12 e máximo 128 caracteres, sem trim da senha. Executar custo bloqueante em thread. User global não muda; ativação define email_verified_at e vincula a credencial por user_id, mantendo auth_subject reservado a eventual provedor externo. Tokens aleatórios têm pelo menos 32 bytes de entropia; persistir somente SHA-256, sem inventar criptografia. Um relógio e token/hasher/sender são ports puros quando necessários para testes.

Sessão: token opaco em cookie pousada_session HttpOnly; segredo CSRF separado em cookie pousada_csrf acessível ao frontend, ambos SameSite=Lax, Path=/, sem Domain, Secure em produção. Guardar hash do token de sessão e hash CSRF, prazo absoluto padrão 12h, revoked_at e user_id. Login emite tokens novos; logout revoga sessão; reset revoga todas as sessões do usuário. Autenticar consulta sessão e usuário ativo/verificado a cada operação. Respostas públicas mostram usuário/contexto, nunca o token de sessão.

Toda mutação HTTP exige Origin na lista explícita configurada, sem wildcard e sem aceitar null. Os defaults DEV incluem localhost:3000, localhost:8000 e 127.0.0.1:8000 com http; produção exige origens HTTPS explícitas. Não inferir origem confiável de Host ou headers de proxy. Mutações de sessão autenticada também exigem X-CSRF-Token correspondente ao hash dessa sessão (comparação constante). Login e pedidos públicos têm guarda de Origin; não dependem de cookie já existente. Documentar curl/browser com Origin. Liveness/readiness e GETs técnicos continuam funcionando.

## Activation, recovery and delivery

Ativação só para usuário administrativo existente sem credencial/verificação; não vira signup público. Request de ativação/recuperação retorna 202 genérico, sem enumerar email. Confirmar token de finalidade correta, prazo válido e não consumido; serializar consumo no banco e repetir validação na escrita. Ativação padrão 24h, recuperação 1h, convite 48h; prazos configuráveis positivos.

Fazer hash fora da transação longa e revalidar estado/credencial/token sob lock antes de persistir. Reset invalida sessões atomicamente; login revalida a credencial após hash/verify para não criar sessão com senha antiga concorrente ao reset.

EmailSender é port puro. FileEmailSender DEV grava mensagem/link em diretório privado (0700, arquivos 0600) ignorado pelo Git, sem tokens em stdout/logs ou respostas HTTP. SmtpEmailSender usa SMTP com TLS/STARTTLS, timeout e credenciais SecretStr via settings; rodar em thread. Produção recusa sender DEV ou SMTP sem configuração segura. Testes capturam mensagens em memória/arquivo privado e validam o adapter com doubles, sem contato externo. Entrega ocorre após commit; falha é registrada sanitizada e o request não afirma que e-mail chegou. Reenvio pode invalidar token anterior.

A base dos links enviados é configurada explicitamente em public_app_url, independente da ordem de allowed_origins. Default DEV http://localhost:3000; produção exige HTTPS e configuração compatível com a origem do frontend. Não construir links a partir de Host/Origin recebidos na requisição.

## Team and authorization

Papéis fixos owner/manager/attendant/finance. Owner tem controles de equipe e transferência; manager pode ler contexto/equipe; attendant/finance leem seu contexto e pousadas. Permissões futuras são adicionadas com os respectivos casos de uso. Não implementar overrides ou ACL de unidade antecipadamente. Tenant/pousada são seletores não confiáveis; user_id vem da sessão. Revalidar usuário, vínculo, tenant/piloto e pousada em cada operação.

Convite criado pelo owner com role não-owner, token hashed e prazo. Aceite comprova o destinatário: usuário novo pode estabelecer senha/verificação com a posse do link enviado ao contato; conta já existente exige sessão dessa mesma pessoa e email verificado e NÃO permite trocar sua senha pelo convite. Vínculo só é criado/reativado no aceite válido, nunca no simples envio. Token expirado/repetido/revogado falha. Reemissão revoga convite anterior compatível.

Listar/alterar/desativar membros são casos autorizados; owner não pode ser desativado/demovido por rota comum. Transferência exige owner atual, destino ativo/verificado no mesmo tenant e lock da linha do tenant; revalidar dentro do lock. Demover owner para manager e promover destino dentro da mesma transação, na ordem compatível com o índice parcial. Toda mutação de papel/status e aceite usa o mesmo lock para evitar corrida. Repositories persistem; regras ficam em domínio/aplicação.

## Atomic composition and audit

AccessUnitOfWork reúne users/credentials/sessions/tokens/audit. TeamUnitOfWork estende o contrato de tenancy e recebe por factory os ports públicos de identity necessários para aceite, sem importar identity.infrastructure dentro de tenancy. Bootstrap conhece as implementações e as conecta à mesma sessão. Preservar a UoW de provisionamento e seus testes.

Criar audit_events mínimo conforme schemas: evento imutável, tenant nullable somente para ação de identidade global, ator/ação/alvo/data e dados sanitizados. Alterações de credencial, sessão, convite, papel e titularidade gravam evento na mesma transação; nunca guardar senha/hash/token em payload. É a base necessária da auditoria que IMP-005 ampliará/reutilizará, sem segundo mecanismo paralelo.

## Verification

Cobrir API e casos de uso: conta não verificada/disabled, login/logout/expiração, tokens one-use/purpose/expiry, reset revogando sessões e corrida com login, cookie/CSRF/Origin, conta inexistente sem enumeração, destinatário incorreto, convite não sequestra conta existente, perda imediata de vínculo, tenant/property cruzados, role insuficiente, owner protegido e transferências concorrentes. Testes devem usar migrations reais e banco _test. Não declarar transporte SMTP externo validado sem execução real.

## Complexity Tracking

Mecanismos escolhidos são padrão e necessários ao acesso. Auditoria mínima foi antecipada para cumprir rastreabilidade de operações de segurança; o worker/outbox e relatórios continuam em IMP-005. Não introduzir OAuth externo, JWT, permission framework ou acl por pousada.
