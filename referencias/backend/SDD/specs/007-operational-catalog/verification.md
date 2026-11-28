# Verificação — IMP-007: Catálogo operacional

Revisão do orquestrador em 28/10/2026 UTC, após implementação por Luna/max em cinco frentes isoladas. PostgreSQL 17.11 real, base sintética dedicada `pousada_test` em loopback 55432 e arquivos em diretório temporário. Não foram cadastrados preços, políticas ou dados reais do cliente nem chamadas externas.

| Verificação | Resultado |
| --- | --- |
| `uv run ruff check .` | Passou. |
| `uv run ruff format --check .` | Passou, 281 arquivos. |
| `uv run mypy src tests` | Passou, 252 arquivos. |
| `POUSADA_TEST_DATABASE_URL` configurada + `uv run pytest -q --tb=short` | **325 passaram, zero skips**, 22,77 s. |
| Migrations e metadata | Upgrade/downgrade/upgrade em processo novo e comparação Alembic real passaram, incluindo 0009–0012. |

Evidências relevantes:

- Perfis preservam tenant/identidade/slug e gravam nome/fuso, dados comerciais e auditoria na mesma transação. Atualização da mesma versão tem um vencedor. Papel de atendente e escopo alheio são recusados.
- FKs compostas impedem categorias, recursos, serviços, políticas, preços e mídias com referências de outra empresa/pousada. Inventário exclusivo 1 é distinto de hóspedes 4; pool compartilhado só pode ser associado na mesma pousada. A leitura pública com `lock=True` realmente bloqueia a segunda sessão PostgreSQL até o commit da primeira.
- Preços usam moeda/unidade e valor inteiro explícitos. Ausência, orçamento, ambiguidade e indisponibilidade não inventam valor. Vigências contíguas não conflitam; publicação concorrente incompatível tem um vencedor sob lock. Dados e auditoria revertem juntos na falha.
- Mídias exigem arquivo comercial pronto, escopo correto e indicação ilustrativa. Rascunhos, vencidos, arquivo ausente/alterado e alvo inelegível não são compartilhados. Paginação esparsa preserva o próximo offset e arquivamento mantém bytes. Checksum detecta alteração mesmo com tamanho idêntico. Validade é conferida novamente após operações assíncronas, inclusive leitura do arquivo.
- Um teste HTTP integrado usa login Bearer real, todas as factories e repositories reais: edita perfil, cria categoria/recurso, publica e consulta preço, faz upload, publica material e baixa bytes originais conferindo SHA-256. Nenhuma dependência de autenticação, caso de uso ou persistência é substituída.
- A primeira convergência detectou falta de revalidação do acesso piloto no port interno de preços (FR-003/SC-001). T026 corrigiu a guarda; regressão comprova preço antes da revogação e `unavailable` depois, nos três tipos de consulta. API já usava o contexto autorizado.

Convergência final: 15 FR, 6 SC, 16 cenários de aceite e as escolhas do plano foram conferidos contra código e testes; seis princípios da constitution atendidos. Após T026, sem lacuna implementável restante. Esta passagem não altera tasks nem cria fase vazia. Prerequisites passaram com contexto absoluto da feature, checklist 9/9 e nenhum hook configurado.

Limites do incremento: preços simples por categoria/serviço e data/unidade/moeda; não calcula total de estadia, sazonalidade ou condições combinadas. Políticas são textos, flags de contratação são informativas. Dimensões de inventário ficam imutáveis após criação até controle com alocações no IMP-013. Perfil edita somente pousadas provisionadas. Não há reserva, cobrança, agente ou envio de mídia ao WhatsApp neste pacote. DP-009/011 continuam dados comerciais a definir pelo responsável. O aviso conhecido de depreciação Starlette/httpx permanece visível; execução local não representa CI remoto.
