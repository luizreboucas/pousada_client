# Contrato interno de ciclo de vida
create: parâmetros tipados concretos por entidade, validação do domínio e estado inicial apropriado.
Preservar contratos create já existentes; aceitar ID/instante explícitos quando fornecidos hoje pelo caso de uso.
reconstitute: classmethod tipado com todos os valores atuais necessários a cls(...); nenhum UUID/now/efeito.
O construtor compartilhado valida invariantes em ambos os caminhos. Não chamar create na restauração.

Application cria por Entity.create(...). Infra mapper entity_to_domain(Model)->Entity converte
model/enums/opcionais e chama Entity.reconstitute(...). Domínio não recebe Model/Session/DTO.
Factories de default/specialized podem permanecer como entradas específicas sem burlar invariantes.
dataclasses.replace continua permitido para transições existentes.

Não alterar assinaturas de ports, DTOs, migrations ou respostas públicas. IDs determinísticos,
version0 e todos os estados históricos válidos continuam reconstituíveis.
