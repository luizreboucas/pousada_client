# Feature Specification: Ciclo de vida explícito dos agregados
Created: 29/10/2026. Status: implementado e verificado; publicado em main no commit61a23c4. Branch de integração work, independente do diretório.
Input: decisão do responsável BASE-076; executar após IMP-010-A e antes de010-B.
Fontes: docs/DESIGN.md §1, docs/DECISIONS.md BASE-076, AGENTS.md e constitution I/II/VI.
Este é um ajuste técnico transversal do pacote atual, sem antecipar IMP-011 ou alterar regras funcionais.

## User Scenarios & Testing
### US1 — Criar um agregado válido (P1)
Como desenvolvedor, quero uma entrada create explícita para construir os agregados, com invariantes no domínio.
Independent test: criar estado inicial e rejeitar valores inválidos em objetos puros.
Acceptance:
1. Dados iniciais válidos produzem um agregado válido pelos parâmetros públicos de create.
2. Dados inválidos são recusados pelas invariantes do domínio, mesmo sem controller.
3. O construtor padrão permanece disponível e não permite contornar invariantes.

### US2 — Restaurar o estado persistido (P1)
Como mantenedor, quero reconstitute para restaurar fielmente um agregado, sem tratá-lo como novo.
Independent test: restaurar estados históricos e comparar IDs, campos e metadata já representada no domínio.
Acceptance:
1. Reconstitute preserva identidade, estado, datas e valores opcionais existentes.
2. Restauração não gera ID, não consulta relógio e não ativa efeitos ou estado inicial.
3. Estado persistido que viola uma invariante existente é recusado, sem esconder corrupção.

### US3 — Localizar a responsabilidade pela conversão (P1)
Como desenvolvedor, quero que criação e restauração sejam visíveis nos quatro limites aprovados.
Independent test: mapper retorna agregado reconstituído e caso cria pelo factory; regressões públicas inalteradas.
Acceptance:
1. Casos de uso criam por create e mappers to_domain restauram por reconstitute com valores puros.
2. Domínio permanece independente de ORM/HTTP, sem alterar DTOs, schema ou comportamento funcional.

## Requirements
- FR-001: Expor create e reconstitute explícitos e tipados nas24 entidades persistidas nucleares do plano.
- FR-002: Centralizar invariantes comuns no domínio; preservar validação do construtor e não duplicar regras entre factories.
- FR-003: Create representa criação válida e preserva factories especializadas existentes por compatibilidade.
- FR-004: Reconstitute recebe a identidade e os valores persistidos completos já representados no domínio.
- FR-005: Reconstitute não usa create, UUID novo, relógio atual ou efeitos.
- FR-006: Mappers to_domain convertem tipos de persistência em tipos puros e chamam reconstitute.
- FR-007: Casos de uso do recorte passam a criar agregados por create; replace para transições existentes permanece permitido.
- FR-008: Não adicionar BaseEntity genérica, **kwargs, reflexão ou dependência externa ao domínio.
- FR-009: Não alterar APIs, tabelas, migrations, ports ou regras funcionais para cumprir este ajuste.
- FR-010: Preservar restauração de estado inativo/encerrado/excluído, defaults version0 e IDs determinísticos do ingress.
- FR-011: Registrar o padrão nas fontes oficiais e orientar próximas implementações; testar invariantes e round-trip relevantes.

## Success Criteria
- SC-001: As24 entidades do escopo oferecem ambos os métodos com parâmetros explícitos.
- SC-002: Zero construção direta dessas entidades em application; mappers do recorte usam reconstitute.
- SC-003: Restauração dos estados históricos exercitados preserva todos os valores do domínio sem novos efeitos.
- SC-004: Suíte integrada e limites arquiteturais passam com contratos HTTP e schema preservados.

## Assumptions and boundaries
Escopo exato no plano. Timestamps técnicos presentes só no ORM não serão adicionados ao domínio por este ajuste.
Não converter DTOs, Source/Fingerprint, fatos de provedor, claims/credenciais, eventos shared ou outros value objects em agregados.
Não criar arquitetura de eventos, ORM de domínio, novos ports ou migrations. Métodos concretos por entidade são deliberados.
