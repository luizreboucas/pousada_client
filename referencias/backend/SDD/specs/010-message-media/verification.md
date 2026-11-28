# Verificação — IMP-010-B

Backend na raiz acima de `SDD/`. Revisão de29/10/2026 UTC, após010-A e BASE-076.

## Evidências executadas

| Verificação | Resultado |
| --- | --- |
| `uv run ruff check --no-cache src tests` | Passou. |
| `uv run ruff format --check src tests` | 367 arquivos formatados. |
| `uv run mypy src tests` | Passou,367 arquivos. |
| `uv run pytest -q`, com PostgreSQL dedicado configurado | **590 passaram, zero skips**,40,73s. |
| CLI real `python -m pousada.worker --once` | Exit0, claimed0 em fila vazia. |
| CLI real `python -m pousada.worker --status` | Exit0, contagens zeradas e nenhuma falha. |
| Worker contínuo como subprocesso, seguido de SIGTERM | Exit0, processo encerrado. |

PostgreSQL17 real em banco de teste dedicado, migrations0001–0016, sessões independentes
e armazenamento temporário privado. SDK Twilio real com fronteira HTTP sintética; o
fetch remoto é substituído no teste de fluxo e o adapter possui testes próprios de
streaming/redirect/DNS. Nenhuma conta, mensagem ou download externo foi executado.
Avisos conhecidos de depreciação Starlette/httpx e BasicAuth/aiohttp não falharam a suíte.

## Aceites e revisão

- US1/AC1–5, FR001–007/017–018: upload multipart e seleção comercial geram uma
  mensagem/anexo/outbox/dispatch; responsável, controle, tenant/piloto, canal e janela
  são revalidados. Fingerprint identifica a intenção original. Legenda publicada e
  aviso ilustrativo ficam no corpo imutável. Automação interna aceita só seleção
  comercial publicada; texto anterior passa na regressão. SDK envia uma URL por POST;
  timeout, callback e resultado incerto conservam as garantias010-A.
- US2/AC1–5, FR008–013/019: webhook assinado e inbox criam trabalho somente por IDs;
  worker baixa fora da sessão SQL, associa arquivo privado com autor de sistema nulo
  e mantém auditoria/uso. Testes cobrem geração, lease, retry, legado, integridade,
  limites reduzíveis e estado efetivo por outbox. Fluxo HTTP prova leitura Bearer,
  recusa de finance/outro tenant e ausência de referência remota. Consulta de nome
  usa metadata relacional sem leitura dos bytes; foto recebida não vira conhecimento.
- US3/AC1–5, FR014–017: JWT separado de login, prazo máximo900s, claims vinculados
  e revalidação de arquivo/estado/publicação. Tamper, expiração, versão modificada,
  revogação e token de finalidade errada são recusados. Teste com Uvicorn local
  comprova query removida do access log, inclusive em rotas/queries malformadas.
  Snippet Nginx é fornecido como artefato para implantação futura.
- SC001–006: suíte integrada inclui regressões de callbacks, mutex, arquivos,
  catálogo, JWT, factories de domínio e uso de sessões, além das novas mídias.

Quatro testes PostgreSQL reproduziram dados obsoletos com models retidos na identidade
ORM; `populate_existing` nas leituras de File/CommercialMedia/Tenant/Property corrigiu
os quatro. Preflight e fetch comercial revalidam publicação/versão/vigência após bytes.
Revisão também encontrou bypass do resolver por redirect para IP literal: o adapter
recusa IPs literais/zonas/hosts numéricos antes do segundo GET, com regressões sem rede,
e fecha o resolver que cria. Mypy completo motivou a simplificação do contexto de
sessão de teste e asserções explícitas dos tipos esperados.

## Limites operacionais

Os limites5MiB/16MiB/32MiB e janela24h/1600 são técnicos provisórios. Conta, formatos,
templates e política atual da Twilio/WhatsApp permanecem validação de IMP-018. Nenhum
proxy foi implantado: aplicar o snippet e conferir observabilidade pertence à operação.
Chave de mídia/base HTTPS ausentes bloqueiam nova mídia sem interromper texto.
Frontend, publicação de conhecimento e runtime de IA seguem pacotes próprios.

## Convergência e publicação

Conferidos19FR,6SC,15cenários, decisões do plano e princípiosI–VI: implementação
satisfaz o recorte, sem lacunas restantes. Tasks permaneceu byte a byte igual durante
a convergência (SHA256 fd389546a2e754a1479c7e6a2eee7e5ab4a709319b9f2b54fe3395d5fddcda30);
nenhuma fase vazia foi criada e não há hooks configurados. Publicado em main no
commit6f66a8e. PaiIMP-010 concluído com os aceites A/B; próximo pacote011.
