# Pesquisa — IMP-006

- **Decisão**: arquivos pertencem a knowledge e tenancy consome seu port público. **Motivo**: evitar storage paralelo; outros módulos usam referências autorizadas. **Alternativa**: infraestrutura importada entre módulos viola limites.
- **Decisão**: backend local privado com UUID, diretório0700/arquivo0600, opens sem seguir symlink e escrita atômica. **Motivo**: solução real para ambiente atual/VPS. **Alternativa**: escolher S3 sem necessidade/configuração seria antecipação.
- **Decisão**: bytes são limitados e inspecionados; raster validado por Pillow, documentos por assinatura/estrutura e texto UTF-8 sem NUL. **Motivo**: MIME declarado sozinho não protege. ETL/OCR ficam em IMP-011.
- **Decisão**: backend aceita documentação prévia e uma imagem estática; caps25/10/2MiB, 40MP. **Motivo**: defaults conservadores configuráveis com escopo já citado em RF-020/026/065.
- **Decisão**: compensação de erro imediato e reconciliação com24h. **Motivo**: commit do banco acontece após retorno do case e não pode desfazer filesystem. Não apagar arquivo pronto só por não estar associado ainda.
- **Decisão**: owner+manager têm manage_files/manage_branding no catálogo fixo existente; demais membros leem somente logo pela API genérica. **Motivo**: permissão explícita sem ACL individual inventada.
- **Decisão**: branding save/reset sob lock do tenant e versão esperada; preview não grava. **Motivo**: evita primeira criação concorrente e sobrescrita. Chave de cache contém tenant+versão e respostas são privadas.
- **Decisão**: paletas forest/ocean/neutral e cores primary/accent/surface; texto#111827 fixo; contraste de texto/primary/accent sobre surface >=4.5:1, atendendo também o limiar de3:1 nos usos de UI desses tokens. Estados semânticos e fonte não são customizáveis. **Motivo**: legibilidade simples verificável; logo não promete contraste WCAG automático.
