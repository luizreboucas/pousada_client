# Preço, condições e aceite — IMP-014

Contrato implementado. A fonte é o catálogo operacional, não o conhecimento textual. DP009 e
DP011 continuam abertas. Não se implementa motor de temporadas, descontos, crianças,
mínima estadia, sinal ou arredondamento. A operação é manual e o gestor revisa o acordo.

## Oferta e preço público

CatalogBookingReader é port no domínio de catalog, implementado por sua aplicação, usando
somente seus repositórios/ports. inspect_items(scope,proposals,at) devolve BookingOfferSet:
recurso/tipo/serviço e versões/status, inventário derivado e flags, cobertura publicada de
preço e políticas vigentes. Retorna valores puros; não importa reservations ORM/DTO.
BookingOfferQuery/OfferSet são tipos puros de catalog com os campos necessários ao contrato:
IDs, janela local de cobertura, unidade de preço e moeda. Não importam Period/BookingItem
de reservations, evitando ciclo entre domínios.

A consulta pontual CatalogPriceReader existente não é suficiente para compromisso que
atravessa vigências. Acrescentar ao PricingRepository leitura de tarifas publicadas
sobrepostas a intervalo local, paginada por chave estável, e consolidar cobertura sem
lacunas/sobreposição. Não consultar somente a data inicial nem truncar tarifas da página.
Para stay_date, cobertura de datas[start,end). Para time_slot, considerar todas as datas
locais efetivamente cruzadas, excluindo data do fim quando termina exatamente à meia-noite.
Não somar dias por loop, inferir duração fixa de 24h ou ignorar DST.

Estados FIXED/QUOTE_REQUIRED/MISSING/AMBIGUOUS/UNAVAILABLE são preservados. MISSING,
AMBIGUOUS ou UNAVAILABLE não viram orçamento por fallback. Quote só é admitido quando a
oferta é declaradamente quote_required, com valor/moeda, justificativa e aprovação do gestor.
Em oferta fixa, a tarifa unitária/identidade por parte deve ser a publicada vigente.

## Quantidades e aritmética

- quantity é quantidade operacional do item/inventário; party_size é total de participantes
  daquele item; nenhum é silenciosamente substituído por quantidade de hóspedes faturáveis.
- Cada PricePart contém origem (tarifa ou quote), segmento de cobertura quando aplicável,
  price_unit, unit_amount_minor, billing_units inteiro positivo e motivo das unidades
  faturáveis declaradas. O gestor fornece/revisa essas unidades, sem cálculo automático
  por diária/hora/pessoa pela aplicação. Esse dado faz parte do acordo aceito e da auditoria.
- Conferir quantidade/participantes com capacidade conhecida do recurso. Não anunciar
  que ausência de guest_capacity é um limite comercial infinito; registrar análise humana
  dos participantes nas condições e recusar aprovação sem essa análise quando necessária.
- subtotal = unit_amount_minor × billing_units, exclusivamente aritmética dos dados
  aprovados; total do item = soma das partes; total da reserva = soma dos itens. Limites
 0..2^63-1 em toda soma/produto. Currency é uma só, ASCII maiúscula3; sem câmbio.
- discount_minor=0 neste recorte. Não executar desconto/ajuste negativo sem política
  aprovada. Quote pode fixar um total aprovado como uma parte unitária, sem forçar média
  de tarifas. Nunca usar double/float para valores ou arredondar fração não suportada.
- Até32 itens e128 partes na reserva. Excesso retorna erro explícito antes de salvar;
  não reduzir a lista e apresentar um preço parcial como total.

Essa escolha não define que uma noite custa X, que fração de hora deve ser cobrada nem
que um adulto equivale a uma vaga. As unidades de faturamento são uma declaração comercial
rastreável do gestor, e sua aprovação é exigida; a agenda valida apenas o inventário.

## Políticas e requisitos de confirmação

As políticas gerais e do alvo retornam IDs/versões/textos, sem prioridade automática.
O humano registra que as revisou e as condições adotadas para esse compromisso, com
motivo explícito. Texto não é executado por LLM/parser como regra financeira.

ConfirmationConditions puro inclui human_required=true, policy_reviews com fontes/versões,
participant_review quando necessário, payment_requirement unknown/none/required e motivo.
Unknown impede confirmar. Required impede confirmar enquanto não houver verificação
financeira suportada; não há paid=true, declaração livre de quitação ou criação de cobrança.
requires_advance_payment=true no serviço força required e não é rebaixado por input.
A falta de política/condição relevante fica como pendência, não uma dispensa automática.
Uma declaração humana explícita none é dado do compromisso revisado, não padrão global
de pagamento da empresa. Esse registro não encerra DP009 nem define retenção/reembolso.

## Preview, hash e novo aceite

Preview autenticado é leitura sem gravação nem promessa de vaga. Devolve proposta
normalizada, fontes, total, blockers, evaluated_at e terms_hash quando os termos estão
estruturalmente completos. O hash canônico cobre escopo/timezone, itens/períodos/quantidades,
unidades/valores, versões da oferta/tarifas/políticas e condições propostas. Não inclui now,
JWT, dados voláteis de entrega ou instante de aprovação, para não variar sem mudança factual.

A confirmação/alteração apresenta expected_version e expected_terms_hash. O executor
recarrega fontes sob o lock de tenant/recursos, recompõe os mesmos termos e verifica o hash.
Mudança de tarifa, flag, vigência, timezone, política ou dado contratual bloqueia a operação
sem mutar a reserva; nova revisão exige aceite atualizado, não retry técnico com payload novo.

Aceite por inbound_message exige mensagem do contato, inbound, na conversa correta e sem
usar nota interna/outbound como consentimento. Aceite manual_record exige motivo explícito
pelo gestor autenticado, preservando a autoria real; não fabrica Message. Confirmação humana
é a decisão final, independentemente da flag requires_human do serviço. Após confirmar,
snapshot/aceite aprovados ficam históricos e não seguem alterações posteriores do catálogo.
