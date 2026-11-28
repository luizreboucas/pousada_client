# US22 — proteção de originais no armazenamento local de ZIP

Implementado. Mantém ExportArchiveStore.build/read/seal_and_delete e ExportOriginalReader.read,
sem nova rota/CLI/DTO/migration ou prazo. BoundedFileReader.get_bounded e leitor original
só encerram retorno/erro/cancelamento após seu I/O real;adapters futuros precisam cumprir
isso. Implementação local é a única usada na composição atual.

Guard exclusivo por storage_key cobre admissão/selagem-existência/leitura deoriginais/
ZIPworker. Todospaths de archive usamflock não bloqueante e espera assíncrona. Selagem anterior
impede qualquer leitura;build anterior mantém cleanup pendente até fim real. Guardnãoaninha locks.

Cancelamento repetido/timeout/shutdown solicita parada mas não declara thread concluída.
Drenar rawFuture e childOriginalTask antes de soltar guard,recuperarFD adquirido durante
cancelamento,nenhum próximooriginal/recibodesucesso após cancelamento. Erro deworker é
recolhido;sem erro bruto ou sucesso falso. Timeout pode aguardar I/O real completar;
Worker/handlers/SQLreceipts mantêm protocolo de recuperação.

ZIP7dias,formatos/limites/privacidade/symlinks/originais preservados. Não cria leases,
Filepurge,prova universal de leitores oucertificação de backup/fornecedor/017/018G1.
