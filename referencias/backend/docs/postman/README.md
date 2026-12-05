# Testes HTTP do frontend do piloto

Este material serve ao Luiz para desenvolver o frontend contra a API do backend. O contrato de referência é o OpenAPI da instância, disponível em `GET /openapi.json`. Use uma pousada de desenvolvimento com dados fictícios. [Requisitos FE-001 a FE-005](../roadmap.md#5-pacotes-do-frontend-em-outro-repositório).

## Comece aqui

1. No Postman, use **Import → Files** para importar [a coleção de testes](piloto.postman_collection.json) e [o ambiente Piloto local](piloto-local.postman_environment.json). Selecione **Agente Pousada · Piloto local** no seletor de ambientes.
2. Preencha os valores locais de `base_url` (padrão `http://127.0.0.1:8000`, sem barra final), `email`, `password`, `tenant_slug` e `property_slug`. O exemplo de seed usa `responsavel@example.com`, empresa `pousada-exemplo` e unidade `praia`. Use a senha da conta de desenvolvimento já ativada. A exportação entregue tem os campos secretos vazios.
3. Execute a subpasta **FE-001 → Comece aqui**. As nove requisições verificam a API e o banco, exercitam o login e guardam o Bearer e os IDs de usuário, vínculo, empresa e pousada. Abra **Test Results** para ver as asserções. Para testar outra pousada, troque os slugs e repita essa subpasta em uma cópia do ambiente.
4. Escolha a subpasta da tela que está desenvolvendo. Abra a descrição de cada requisição para ver dados necessários, campos e status esperados. Há 14 respostas salvas em **Examples**, incluindo login, erros, histórico de conversa, operação de reserva e agenda. Elas vêm de dados sintéticos. O exemplo de login usa `{{access_token}}` no lugar do token emitido.

O [OpenAPI completo do backend](backend.openapi.json) também pode ser importado no Postman como referência para métodos, parâmetros, enums e schemas, inclusive operações fora do roteiro do frontend. A coleção contém as asserções e o encadeamento de dados. O snapshot corresponde a `GET /openapi.json` do backend na revisão de código `1d632ae`.

## Roteiros por tela

| Tela | O que verificar por HTTP |
| --- | --- |
| FE-001 · Sessão e contexto | Login, identidade, empresas permitidas, pousada selecionada, escopo inválido e revogação da sessão. |
| FE-002 · Caixa de entrada | Conversa, controle de atendimento, histórico, nota interna, envio, anexos e estados retornados pelo canal. |
| FE-003 · Conhecimento e agente | Fontes em processamento e publicadas, revisão, busca, configuração, simulação e ativação. |
| FE-004 · Catálogo e reservas | Recurso da pousada, disponibilidade e conflito, solicitação, operação assíncrona e estado efetivo da reserva. |
| FE-005 · Equipe, marca e privacidade | Convites, membros, prévia da marca, exportação, encerramento e leitura de suporte com concessão. |

**Atendimento.** Selecione uma conversa de teste na lista e copie seu ID para `conversation_id`. A pasta de controle mostra como recarregar a versão, assumir, gravar uma nota, repetir a intenção e tratar conflito. As pastas de envio podem gerar mensagens no WhatsApp quando o canal e o worker estão conectados. Use um contato controlado pela equipe.

**Conhecimento e agente.** Configure o perfil de embeddings da API para cadastrar a FAQ. Ingestão, publicação e busca exigem o worker e os serviços de indexação. Acompanhe o estado devolvido antes de passar à etapa seguinte. As requisições separam o número da versão do documento do UUID usado na publicação. A simulação usa a configuração de modelo do servidor.

**Reservas.** Execute **01 Catálogo e tarifa** para criar a massa e definir uma semana futura. A foto é opcional e pede uma imagem no campo `file` de **Body → form-data**. Siga com **03 Agenda e bloqueios**, **04 Solicitações** e **05 Reserva manual**. Informe `contact_id` de um hóspede fictício e mantenha o worker ligado. Uma escrita pode responder `202` com o ID da operação. No Runner, a consulta repete a leitura por tempo limitado até o desfecho. Com **Send**, repita a consulta indicada até obter o estado terminal esperado. O roteiro verifica a ocupação, o total e o histórico da reserva.

**Equipe e privacidade.** As pastas usam um proprietário de teste. Convite e recuperação usam tokens da caixa de e-mail de desenvolvimento. Para revogação, use um segundo membro e seu Bearer. Suporte exige um operador habilitado com sua própria sessão. O download de exportação requer o job pronto, um ticket e os cabeçalhos privados. A confirmação de encerramento inicia a carência e interrompe automações da empresa selecionada. Use a subpasta de encerramento com um tenant descartável. Execute **Sair e verificar revogação** ao terminar.

O Runner funciona por **subpasta**. Há cenários alternativos, como aceitar ou cancelar um convite, e pré-requisitos que dependem de outra identidade ou de um arquivo local. O seed prepara proprietário e pousadas, e a ativação define a senha. [Subida local, seed, ativação e worker](../../README.md#backend-local).

## Verificação

A coleção contém 187 requisições sobre 111 combinações distintas de método e rota. Para cada requisição foram conferidos o método, o caminho e os parâmetros com o OpenAPI, e para os casos positivos também o esquema do corpo. O SDK do Postman carregou a coleção e os scripts de todas as requisições passaram na verificação de sintaxe.

No Newman, 138 casos distintos passaram contra a API local com PostgreSQL e dados fictícios, incluindo todos os 63 cenários de FE-004. Foram exercitados isolamento entre empresas, revogação da sessão, nota com replay, conflito de controle, upload, marca, suporte e revogação, download de ZIP e encerramento com desistência. A publicação e busca vetorial completas, a simulação com LLM e os envios pelo WhatsApp ficaram para execução com os respectivos serviços configurados.


Atualização de 05/12/2026: snapshot OpenAPI sincronizado com a API para incluir
`huggingface` no enum de provedor de embeddings (BASE-273/0081). Demais contratos
preservados; tipos TypeScript regenerados.
