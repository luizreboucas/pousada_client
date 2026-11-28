# Pesquisa — factories de domínio
Decision: create e reconstitute são classmethods explícitos por entidade, delegando ao construtor validado.
Rationale: o usuário pediu intenção visível nos quatro limites; não há necessidade de BaseEntity/metaprogramação.
Alternative: **kwargs/reflection evitaria repetição de campos mas esconderia tipos; rejeitada.
Decision: reconstitute restaura valores já modelados, sem adicionar timestamps ORM ao domínio.
Rationale: o pedido é separar criação/restauração; ampliar schema/contratos adicionaria comportamento desnecessário.
Decision: factories especializadas/defaults existentes continuam como helpers ou delegam create quando coerente.
Rationale: version0 e IDs determinísticos são semânticas reais, não estados novos a inventar.
Pesquisa local feita por Luna/max em código integrado; nenhum acesso externo necessário.
