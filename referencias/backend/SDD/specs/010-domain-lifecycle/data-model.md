# Modelo — sem mudança de armazenamento
Nenhuma tabela, coluna, enum persistido, DTO público ou port muda.
Entidades-alvo: as24 listadas no plano. Cada reconstitute aceita todos os seus valores atuais,
incluindo identidade e opcionais; conversão SQLAlchemy/enums permanece no mapper.
User/Tenant/Property/Membership/Invitation não ganham campos técnicos só porque o ORM os possui.
Branding/PropertyProfile/ConversationPolicy preservam defaults version0; estados persistidos
e transições existentes não são normalizados para criação. Source/Fingerprint e fatos de provedor
continuam value objects, fora deste contrato de agregados.
