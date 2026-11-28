# Verificar IMP-006

Raiz executável acima de SDD/. Configure PostgreSQL, chaves existentes e POUSADA_FILE_ROOT privado; aplicar migrations006/007 após005.

1. Instalar lock atualizado e executar Ruff, mypy e pytest contra banco dedicado _test.
2. Login Bearer de owner/manager; upload multipart de PNG/PDF válido, consultar metadata e baixar bytes. Outro tenant e arquivo disfarçado/tamanho excedido falham sem exposição.
3. GET marca default versão0; preview retorna tokens sem mudar GET; PUT expected_version0 salva versão1 com logo do próprio tenant. Logo alheia e baixo contraste falham.
4. Duas escritas da mesma versão têm uma vencedora; reset avança versão/defaults. Cache sempre privado por tenant/version.
5. CLI cleanup-orphans remove somente objeto antigo sem row; preserva fresh e arquivos prontos. Teste com symlink não acessa arquivo externo.
6. Não declarar aplicação visual no frontend separado nem ingestão/embeddings prontos; a API publica o contrato para essas frentes.
