import { Link } from 'react-router-dom';
import { useConversationsPage } from './ConversationsPage.model';
import { Icon } from '../../../components/common/Icon/Icon';
import { PageState } from '../../../components/common/PageState/PageState';
import { Dialog } from '../../../components/common/Dialog/Dialog';
import { Composer } from '../../../components/conversations/Composer/Composer';
import { MessageBubble } from '../../../components/conversations/MessageBubble/MessageBubble';

export function ConversationsPage() {
  const vm = useConversationsPage();
  if (!vm.enabled) return <PageState title="Acesso restrito" description="Seu perfil não permite consultar conversas." />;
  return <div className={`workspace inbox${vm.mobilePane === 'list' ? ' show-list' : ''}${vm.showContext ? ' context-open' : ''}`}>
    <section className="inbox-list" aria-label="Caixa de entrada"><div className="inbox-heading"><h2>Caixa de entrada</h2></div>
      <div className="inbox-search"><label className="search-box"><Icon name="search" /><input aria-label="Buscar conversa" placeholder="Buscar conversa" value={vm.search} onChange={(event) => vm.setSearch(event.target.value)} type="search" /></label></div>
      <div className="queue-tabs" role="group" aria-label="Fila de atendimento">{vm.queues.map((queue) => <button className={`queue-tab${queue.id === vm.queue ? ' selected' : ''}`} type="button" key={queue.id} aria-pressed={queue.id === vm.queue} onClick={() => vm.chooseQueue(queue.id)}>{queue.label}<span>{queue.count}</span></button>)}</div>
      <div className="conversation-list">
        {vm.list.isPending || vm.contacts.isPending ? <PageState loading title="Carregando conversas…" /> : vm.list.isError || vm.contacts.isError ? <PageState error={vm.list.error ?? vm.contacts.error} onRetry={vm.refresh} /> : <>
          {vm.visibleRows.map((row) => <button className={`conversation-item${row.id === vm.activeId ? ' selected' : ''}`} type="button" key={row.id} aria-current={row.id === vm.activeId ? 'true' : undefined} onClick={() => vm.selectConversation(row.id)}>
            <span className="conversation-portrait"><span className="avatar small">{row.initials}</span><span className="channel-icon whatsapp"><Icon name="whatsapp" /></span></span>
            <span className="conversation-summary"><span className="conversation-name"><strong>{row.name}</strong><time>{row.time}</time></span><span className="conversation-snippet od-clamp-2"><span className="preview-author">{row.previewAuthor}</span>{row.preview}</span><span className="conversation-trailing"><span className={`conversation-state ${row.state.className}`}><i />{row.state.label}</span></span></span>
          </button>)}
          {!vm.visibleRows.length && <PageState title="Nenhuma conversa" description={vm.search || vm.queue !== 'all' ? 'Tente outra busca ou fila.' : 'As conversas recebidas aparecerão aqui.'} />}
          {vm.list.hasNextPage && <button className="btn text-btn load-more" type="button" disabled={vm.list.isFetchingNextPage} onClick={() => void vm.list.fetchNextPage()}>{vm.list.isFetchingNextPage ? 'Carregando…' : 'Carregar mais conversas'}</button>}
        </>}
      </div>
      <div className="inbox-bottom"><span className="channel-icon whatsapp"><Icon name="whatsapp" /></span><span>{vm.connected === undefined ? 'Consultando WhatsApp…' : `${vm.connected} WhatsApp conectado${vm.connected === 1 ? '' : 's'}`}</span><Link className="btn icon-button" to="/configuracoes" aria-label="Configurar WhatsApp"><Icon name="settings" /></Link></div>
    </section>
    {vm.activeId ? <>
      <section className="chat-panel" aria-label={`Conversa com ${vm.name}`}>
        <header className="chat-header"><div className="chat-person"><button className="btn icon-button mobile-only" type="button" aria-label="Voltar às conversas" onClick={vm.backToList}><Icon name="back" /></button><span className="avatar small">{vm.initials}</span><div><strong>{vm.name}</strong><div className="chat-person-meta"><span className="channel-icon whatsapp"><Icon name="whatsapp" /></span><span>WhatsApp</span><span className="meta-separator">·</span>{vm.state && <span className={`conversation-state ${vm.state.className}`}><i />{vm.state.label}</span>}</div></div></div>
          <div className="chat-actions"><button className={`btn small-btn${vm.detail.data?.mode !== 'human' && vm.detail.data?.status !== 'closed' ? ' primary' : ''}`} type="button" disabled={!vm.canHandle || !vm.detail.data || vm.detail.isError || vm.control.isPending} onClick={() => vm.openAction(vm.detail.data?.status === 'closed' ? 'reopen' : vm.detail.data?.mode === 'human' ? 'release' : 'assume')}>{vm.detail.data?.status === 'closed' ? 'Reabrir' : vm.detail.data?.mode === 'human' ? 'Devolver à IA' : 'Assumir conversa'}</button>
            <button ref={vm.contextButton} className="btn icon-button context-toggle" type="button" aria-label="Detalhes do atendimento" aria-expanded={vm.showContext} onClick={vm.toggleContext}><Icon name="users" /></button>
            <details className="action-menu"><summary aria-label="Mais ações da conversa"><Icon name="more" /></summary><div><button className="btn menu-button" type="button" disabled={!vm.canHandle || !vm.scope.authorization.permissions.read_team || !vm.detail.data} onClick={() => vm.openAction('transfer')}>Transferir atendimento</button><button className="btn menu-button" type="button" disabled={!vm.canHandle || !vm.detail.data} onClick={() => vm.openAction(vm.detail.data?.status === 'closed' ? 'reopen' : 'close')}>{vm.detail.data?.status === 'closed' ? 'Reabrir conversa' : 'Encerrar conversa'}</button></div></details>
          </div>
        </header>
        {vm.detail.isError && <div className="inbox-alert" role="alert">Não foi possível atualizar o controle desta conversa.<button className="btn text-btn" type="button" onClick={() => void vm.detail.refetch()}>Atualizar</button></div>}
        {vm.controlError && !vm.dialogAction && <div className="inbox-alert" role="alert">{vm.controlError}</div>}
        <div className="message-history" ref={vm.history} onScroll={vm.onScroll}>
          {vm.messages.isPending ? <PageState loading title="Carregando histórico…" /> : vm.messages.isError ? <PageState error={vm.messages.error} onRetry={() => void vm.messages.refetch()} /> : <>
            {vm.messages.hasNextPage && <button className="btn text-btn older-messages" type="button" disabled={vm.messages.isFetchingNextPage} onClick={() => void vm.loadOlder()}>{vm.messages.isFetchingNextPage ? 'Carregando…' : 'Carregar mensagens anteriores'}</button>}
            {vm.date && <div className="chat-date">{vm.date}</div>}
            {vm.historyMessages.map((message) => <MessageBubble key={message.id} message={message} guestName={vm.name} />)}
            {!vm.historyMessages.length && <PageState title="Nenhuma mensagem" description="O histórico desta conversa aparecerá aqui." />}
          </>}
        </div>
        {vm.detail.data && <Composer key={vm.activeId} conversationId={vm.activeId} controlVersion={vm.detail.data.control_version} canReply={vm.canReply} canNote={vm.canHandle && !vm.detail.isError} stateLabel={vm.state?.label ?? ''} draft={vm.draft} onDraft={vm.updateDraft} onSent={vm.clearDraft} />}
      </section>
      <aside className="context-panel" aria-label="Detalhes do atendimento"><button className="btn icon-button mobile-only context-close" type="button" aria-label="Fechar detalhes" onClick={vm.toggleContext}><Icon name="close" /></button><section className="next-step"><div className="context-heading"><h2>Atendimento</h2>{vm.state && <span className={`conversation-state ${vm.state.className}`}><i />{vm.state.label}</span>}</div><dl className="detail-list compact"><dt>Responsável</dt><dd>{vm.detail.data?.mode === 'ai' ? 'Assistente' : vm.canReply ? vm.user.name : vm.detail.data?.assigned_membership_id ? 'Equipe' : 'Aguardando equipe'}</dd>{vm.selectedRow?.channel && <><dt>Canal</dt><dd>{vm.selectedRow.channel.display_name}</dd></>}</dl>{vm.detail.data?.active_handoff && <p className="muted small-copy">{vm.detail.data.active_handoff.summary}</p>}</section>
        <section className="context-client-section"><div className="context-heading"><h2>Cliente</h2></div><div className="context-identity"><span className="avatar small">{vm.initials}</span><div><strong>{vm.name}</strong><span>{vm.phone}</span></div></div><details className="context-disclosure"><summary>Dados do cliente<Icon name="down" /></summary><div><p className="break-word">{vm.phone || 'Telefone não informado'}</p></div></details></section>
      </aside>
    </> : <section className="chat-panel"><PageState title="Caixa de entrada vazia" description="Selecione uma conversa para começar." /></section>}
    <Dialog open={!!vm.dialogAction} title={vm.actionTitle} pending={vm.control.isPending} onClose={vm.closeDialog} onSubmit={vm.confirmAction} submitLabel={vm.actionTitle}>
      {vm.dialogAction === 'transfer' ? vm.members.isPending ? <PageState loading /> : vm.members.isError ? <PageState error={vm.members.error} onRetry={() => void vm.members.refetch()} /> : <label className="field"><span>Responsável da equipe</span><select name="target" required defaultValue=""><option value="">Selecione um responsável</option>{vm.memberOptions.map((member) => <option value={member.id} key={member.id}>{member.label}</option>)}</select>{!vm.memberOptions.length && <small>Nenhum outro responsável disponível.</small>}</label> : <p>{vm.dialogAction === 'close' ? 'O histórico será preservado. A conversa poderá ser reaberta.' : vm.dialogAction === 'release' ? 'O assistente poderá retomar o atendimento conforme a configuração da pousada.' : vm.dialogAction === 'assume' ? 'Você ficará responsável pelas próximas respostas desta conversa.' : 'A conversa voltará para a fila de atendimento.'}</p>}
      {vm.controlError && <p className="field-error" role="alert">{vm.controlError}</p>}
    </Dialog>
  </div>;
}
