# US4 — cobertura dos dados de negócio

Contribuições públicas tipadas por módulo; adapters fazem allowlist explícita de colunas
dos próprios models, sempre com tenant autorizado. Não há seleção de tabela/campo pelo
cliente. Uma captura SQL REPEATABLE READ; nada de dump SQL ou snapshots JSONB adicionais.

| Dono | Incluído | Excluído |
| --- | --- | --- |
| tenancy | empresa/pousadas,perfil comercial,equipe/vínculos,convites sem tokens,branding,concessões e comprovantes | hashes de convite,política administrativa privada,segredos |
| identity | id/nome/email/status dos usuários vinculados à empresa | senha/hash,tokens,auth_subject,versões de autenticação,usuários sem vínculo |
| catalog | tipos/recursos/serviços,preços/regras,vigências,mídias/metadados | nenhuma consulta de outra empresa |
| channels | canais,números e estado de conexão normalizados | secret_ref/configuração privada,credenciais,payload fornecedor |
| conversations | contatos/identidades,conversas,mensagens/notas,handoffs,notificações,anexos e estados normalizados | inbox bruta,credenciais,filas de entrega técnicas,payload fornecedor |
| knowledge | arquivos/metadados,documentos/versões e originais locais disponíveis | storage_key público,chunks/vetores,artefatos de extração/cache técnicos |
| reservations | solicitações/itens,reservas/itens,alocações/agenda,comunicações de negócio normalizadas | comandos/payloads brutos de operação,segredos de fornecedor |
| agents | configuração/versionamento de atendimento e regras autorizadas da empresa | prompts renderizados,input/context/source snapshots brutos,runs/turns internos,segredos |

Implementação deve nomear cada tabela exportada/coluna no adapter do dono e testar sentinelas
estrangeiras/secretas. Campos JSON somente quando houver schema de negócio conhecido;
não incluir dict arbitrário que possa carregar segredos. Originais de todas as finalidades
(documento,mídia,anexo,logo) são selecionados pela metadata knowledge do tenant. READY
exige presença/tamanho/checksum; estados deleted/não baixado aparecem como indisponibilidade
esperada. Nenhum fetch remoto. Storage keys são descritores internos, não entradas exportadas.

ZIP: `manifest.json`, `data/{module}/{table}.json`, `data/{module}/{table}.csv` e
`originals/{file_id}` (sem nome de cliente no path). Manifesto schema_version1:
tenant_id,job_id,captured_at,coverage (módulos/tabelas/colunas/contagens), exclusions,
originais (id,nome original como valor JSON,estado,path?,bytes?,sha256?),checksums das
entradas. Não há auto-checksum recursivo de manifest; checksum do ZIP está no artefato SQL.

UUID/Decimal/datas são strings canônicas em JSON; bool/número/null preservam tipos.
CSV usa cabeçalho fixo, quoting da biblioteca e prefixo `'` em texto cujo primeiro
caractere significativo possa iniciar fórmula (=,+,-,@ ou controles); JSON retém texto
original. Nomes de módulos/tabelas vêm de constantes validadas, nunca entrada do cliente.
Limites técnicos de linhas/bytes são configuráveis e falham explicitamente antes de
pacote parcial, sem apagar fontes. Erros e auditoria contêm códigos/IDs, nunca conteúdo.

Cobertura é uma cópia dos dados de negócio disponíveis, não um backup restaurável,
nem exportação de segredos/estado técnico dos fornecedores. Manifesto torna essas
exclusões explícitas; nenhuma retenção fiscal/legal é criada pelo contrato.
