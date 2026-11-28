# Pesquisa e decisões — IMP-009

Pesquisa de código/fontes por Luna/max e revisão do orquestrador,28/10/2026. Sem chamadas externas.

| Decisão | Motivo | Alternativas |
| --- | --- | --- |
| Consumidor dedicado inbox, transação DB curta com SKIP LOCKED | Worker atual é tipado para OutboxEvent; histórico/conclusão precisam ser atômicos | Não converter worker em framework genérico, nem criar outbox sem handler |
| available_at/attempt_count/last_error e failed | Desenho lógico já prevê falhas/tentativas; código005 ainda não as implementa na inbox. Evitar hot-loop/starvation | Varredura em memória perde estado e pode bloquear demais tenants |
| Uma conversa por identidade; reabre mesma linha | Continuidade mínima e preservação de histórico | Schema permitia nova conversa; escolha agora explícita, sem merge entre canais |
| Policy reopen_mode ai/waiting_human, default waiting_human | Opção reversível conservadora para DP-014 sob delegação | Não inventar preferência comercial do cliente; runtime futuro continua desligado |
| UUID5 escopado por tenant/canal/sender | Conhecer mutex antes do primeiro insert e manter ordem mutex→tenant→row | IDs aleatórios exigiriam retry de descoberta ou lock invertido |
| xact lock para controle, session lock dedicado para dispatcher, mesma chave | Confirmação só depois do commit; não manter transação de negócio na espera externa | Context manager liberado antes do commit deixaria janela de despacho; lock em memória não cruza processos |
| Nenhuma atribuição histórica de pousada por configuração atual | Payload008 v1 não captura pousada no recebimento | Versionar payload para roteamento histórico só quando necessário; não inventar snapshot |
| Notificação in_app, mídia só metadata pública | Externo/aviso cliente e download dependem010/016; referência contém URL privada | Não enviar email/WhatsApp ou baixar mídia fora do recorte |

Revalidar contexto após locks; responsável e destinatário precisam ser membro ativo/verificado com handle_conversations. Owner/manager/attendant leem/atendem; owner/manager gerem policy. Finance não recebe acesso por seu papel. Release/transfer/close em conversa humana só responsável ou gestor; não roubar responsável por assume com versão nova. Notas não alteram last_message_at do canal.
