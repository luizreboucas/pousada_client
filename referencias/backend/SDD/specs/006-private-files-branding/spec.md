# Feature Specification: Arquivos privados e marca — IMP-006

**Feature Branch**: `006-private-files-branding` (contexto Spec Kit)
**Created**: 2026-10-28
**Status**: Ready for implementation
**Input**: IMP-006 do roadmap; RF-003/020/026/065, CA-001/019, RN-001. G0 publicado em cdd433f.

## User Scenarios & Testing

### User Story 1 — Guardar e recuperar arquivos autorizados (Priority: P1)

Como proprietário/gestor, preciso enviar arquivos privados para minha empresa e recuperá-los sem expor dados a outra empresa.

**Why this priority**: documentos, fotos e logo dependem do mesmo contrato privado.
**Independent Test**: enviar arquivo permitido, baixar como usuário autorizado e negar acesso usando credencial de outro tenant.

**Acceptance Scenarios**:
1. **Given** usuário com gestão de arquivos no tenant ativo, **When** envia arquivo válido, **Then** recebe metadados privados e pode recuperar exatamente seu conteúdo.
2. **Given** ID conhecido de outra empresa, **When** tenta baixar/consultar, **Then** não obtém arquivo, caminho ou metadados.
3. **Given** arquivo incompatível, disfarçado ou grande demais, **When** envia, **Then** recebe falha clara e não aparece como arquivo pronto.
4. **Given** falha de gravação/registro, **When** a operação termina, **Then** não anuncia sucesso e objetos sem registro podem ser reconciliados com segurança.

### User Story 2 — Prévia e personalização isolada (Priority: P1)

Como proprietário ou gestor autorizado, preciso visualizar cores/logo antes de salvar e aplicar minha configuração somente à minha empresa.

**Why this priority**: entrega RF-065 com proteção de legibilidade e isolamento.
**Independent Test**: pré-visualizar e confirmar ausência de alteração; salvar e verificar versão/cores/logo para A enquanto B mantém defaults.

**Acceptance Scenarios**:
1. **Given** tenant sem personalização, **When** consulta marca, **Then** recebe defaults efetivos e versão inicial.
2. **Given** proposta válida, **When** pede prévia, **Then** recebe tokens efetivos sem persistência/auditoria de mudança.
3. **Given** usuário autorizado e versão atual, **When** salva, **Then** cores/logo e nova versão são confirmadas e auditadas atomicamente.
4. **Given** logo de outro tenant ou sem finalidade de logo, **When** tenta associar, **Then** a configuração permanece intacta.

### User Story 3 — Restaurar padrão e evitar perda concorrente (Priority: P2)

Como gestor, preciso restaurar o padrão e saber quando minha edição usa uma versão antiga.

**Why this priority**: impede sobrescrever mudanças de outra pessoa e torna cache previsível.
**Independent Test**: salvar com versão atual e tentar salvar outra proposta da versão antiga; restaurar e verificar avanço de versão e defaults.

**Acceptance Scenarios**:
1. **Given** personalização salva, **When** restaura com versão atual, **Then** volta aos defaults, remove a associação da logo e incrementa a versão.
2. **Given** duas edições simultâneas da mesma versão, **When** ambas salvam, **Then** somente uma vence e a outra recebe conflito sem sobrescrever.
3. **Given** cores ilegíveis ou campos de estados semânticos não permitidos, **When** propõe alteração, **Then** é recusada.

### User Story 4 — Reconciliar objetos órfãos (Priority: P2)

Como operador, preciso limpar objetos físicos antigos que não têm registro, preservando uploads recentes e arquivos registrados ainda sem associação.

**Why this priority**: filesystem e banco não participam de uma transação única.
**Independent Test**: criar objeto antigo sem registro, objeto recente e arquivo registrado; reconciliar e comprovar remoção somente do órfão antigo.

**Acceptance Scenarios**:
1. **Given** objeto sem registro mais antigo que a carência, **When** reconcilia, **Then** remove somente esse objeto.
2. **Given** arquivo registrado ainda em prévia, **When** reconcilia, **Then** o conteúdo permanece.
3. **Given** caminho externo/symlink ou nome controlado pelo usuário, **When** acessa armazenamento, **Then** não lê nem altera objetos externos.

### Edge Cases

- Corpo multipart maior que o declarado; tipo MIME/assinatura divergentes; imagens animadas ou com pixels excessivos; nomes com path traversal/CRLF.
- Upload falha antes do flush ou commit; preview não salva; logo de arquivo indisponível ou finalidade diversa.
- Alteração/desativação de vínculo antes da escrita; corridas de primeira configuração, salvar e reset; cache de tenant anterior.
- Limpeza com banco indisponível; arquivos recentes; arquivo registrado que não é referência atual da logo.

## Requirements

### Functional Requirements

- **FR-001**: Guardar metadados e bytes privados com identidade opaca, tenant e finalidade explícitos, sem URL/caminho público.
- **FR-002**: Autorizar upload/consulta/download pelo contexto atual; gestão de arquivos por owner/manager. Outros membros ativos podem ler logo do tenant para o workspace; demais arquivos só por gestor neste incremento.
- **FR-003**: Validar conteúdo real, MIME, nome e limites; não confiar em Content-Length, extensão ou tipo declarado isoladamente.
- **FR-004**: Registrar arquivo pronto, autoria, uso lógico de bytes e auditoria na mesma transação; falhas não produzem sucesso.
- **FR-005**: Oferecer contrato público de armazenamento/metadados reutilizável pelos módulos seguintes, mantendo uma implementação física única.
- **FR-006**: Disponibilizar marca efetiva por tenant, com paleta, cores base, logo opcional e versão.
- **FR-007**: Permitir prévia sem persistência e salvar/restaurar somente para owner/manager com permissão de marca.
- **FR-008**: Validar legibilidade das combinações utilizadas e manter estados semânticos fora dos campos personalizáveis.
- **FR-009**: Referenciar somente arquivo pronto, da mesma empresa e finalidade logo; preservar marca institucional do SaaS.
- **FR-010**: Proteger salvar/reset com versão esperada; atualizar configuração, autoria, versão e auditoria atomicamente.
- **FR-011**: Usar tenant e versão no contrato de cache; respostas privadas e nunca compartilhadas entre empresas.
- **FR-012**: Reconciliar órfãos antigos sem apagar bytes de arquivo registrado ou upload recente; falha de banco interrompe limpeza, sem assumir que tudo é órfão.
- **FR-013**: Armazenar fora da árvore pública, rejeitar traversal/symlink e encerrar recursos corretamente.

### Key Entities

- **Arquivo privado**: ID, tenant, chave opaca interna, nome, MIME, tamanho, checksum, finalidade, autor, estado e data.
- **Marca do tenant**: paleta/cores, logo referenciada, versão e autoria; defaults efetivos antes do primeiro save.
- **Objeto órfão**: bytes antigos sem metadado correspondente; pode ser removido por reconciliação administrativa.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Zero leitura/associação de arquivos entre tenants nos cenários de ID conhecido.
- **SC-002**: Todos os arquivos válidos verificados retornam bytes/checksum originais; arquivos inválidos não ficam prontos.
- **SC-003**: Prévia produz zero mudanças persistentes; salvar/reset avança exatamente uma versão e gera um histórico por alteração.
- **SC-004**: Duas escritas da mesma versão produzem uma vencedora e um conflito.
- **SC-005**: Reconciliação remove zero arquivos recentes/registrados e todos os órfãos elegíveis do lote verificado.

## Assumptions

- Defaults técnicos delegados: documentos PDF/DOCX/TXT/Markdown até25MiB, fotos JPEG/PNG/WebP até10MiB, logo raster até2MiB, 40MP e uma imagem estática. Sem SVG, GIF, áudio, vídeo ou OCR/ETL neste pacote.
- Armazenamento local privado é real para desenvolvimento e VPS com volume persistente compartilhado por API/worker; não se declara integração S3.
- Carência de órfãos default24h configurável, operação administrativa limitada por lote. Arquivo registrado sem referência atual não é órfão.
- Default de autorização: owners e managers possuem manage_files/manage_branding. ACL individual e permissões de documentos publicados entram nos fluxos correspondentes; não inventar atribuição granular agora.
- Fontes, semântica de estados e texto base ficam controlados pela aplicação; o backend valida pares de tokens usados. Preview visual final e aplicação no workspace pertencem ao frontend separado.
- Sem endpoint genérico de exclusão de arquivos neste incremento: futuras referências de documento/catálogo/conversa devem preservar seus dados antes de descarte. Restaurar marca remove referência, não apaga arquivo automaticamente.
- Testes obrigatórios proporcionais: PostgreSQL real de isolamento/FKs/concorrência/atomicidade; filesystem real temporário para limites/symlinks/reconciliação; doubles só para falhas e nenhum serviço externo.
