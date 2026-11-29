import { NavLink, Outlet } from 'react-router-dom';
import { useAppLayout } from './AppLayout.model';
import { Icon } from '../../common/Icon/Icon';

export function AppLayout() {
  const vm = useAppLayout();
  return <><a className="skip-link" href="#content">Ir para o conteúdo</a><div className={vm.appClass}>
    <button type="button" className="nav-scrim" onClick={vm.closeMenu} aria-label="Fechar menu lateral" tabIndex={-1} />
    <aside ref={vm.sidebar} className="sidebar" aria-label="Empresa, navegação e perfil" id="sidebar">
      <div className="workspace-brand"><span className="workspace-mark">{vm.hasLogo ? <img className="workspace-logo" alt="" ref={vm.logoRef} /> : <Icon name="leaf" />}</span><div className="workspace-brand-name"><strong>{vm.scope.tenant.name}</strong><span title={vm.scope.property.name}>{vm.scope.property.name}</span></div></div>
      <nav aria-label="Menu principal">
        {vm.operationItems.map((item) => <NavLink key={item.to} to={item.to} onClick={vm.navigate} className={({ isActive }) => `nav-item${isActive ? ' selected' : ''}`}><Icon name={item.icon} /><span>{item.label}</span></NavLink>)}
        <div className="nav-group-label">Conhecimento</div>
        {vm.knowledgeItems.map((item) => <NavLink key={item.to} to={item.to} onClick={vm.navigate} className={({ isActive }) => `nav-item${isActive ? ' selected' : ''}`}><Icon name={item.icon} /><span>{item.label}</span></NavLink>)}
      </nav>
      <div className="sidebar-bottom"><NavLink to="/configuracoes" onClick={vm.navigate} className={({ isActive }) => `nav-item${isActive ? ' selected' : ''}`}><Icon name="settings" /><span>Configurações</span></NavLink>
        <div className="account"><span className="avatar small">{vm.initials}</span><div><strong>{vm.userName}</strong><span>{vm.role}</span></div><details className="action-menu account-menu"><summary aria-label="Opções da conta"><Icon name="more" /></summary><div><button className="btn menu-button" type="button" onClick={vm.changeContext}><Icon name="refresh" />Trocar pousada</button><button className="btn menu-button" type="button" disabled={vm.logout.isPending} onClick={() => vm.logout.mutate()}><Icon name="logout" />Sair</button></div></details></div>
      </div>
    </aside>
    <div className="main"><header className="topbar"><div className="header-left"><button ref={vm.menuButton} className="btn icon-button mobile-menu" type="button" aria-label="Abrir menu" aria-controls="sidebar" aria-expanded={vm.mobileOpen} onClick={vm.openMenu}><Icon name="menu" /></button><span className="workspace-title">{vm.title}</span></div><div className="header-right"><NavLink className={`agent-status${vm.agent.data?.status === 'active' ? ' online' : ''}`} to="/assistente"><Icon name="agent" /><span>{vm.agent.data ? vm.agent.data.status === 'active' ? 'Assistente ativo' : 'Assistente pausado' : 'Assistente'}</span></NavLink>
        {vm.scope.authorization.permissions.read_conversations && <details className="action-menu notifications-menu" ref={vm.notificationMenu}><summary aria-label="Pendências"><Icon name="bell" />{vm.unreadNotifications > 0 && <span className="notification-count">{vm.unreadNotifications}</span>}</summary><div><strong>Pendências</strong>{vm.notifications.isPending ? <p>Carregando…</p> : vm.notifications.isError ? <p>Não foi possível consultar as pendências.</p> : vm.notifications.data?.length ? vm.notifications.data.map((item) => <button key={item.id} className="btn menu-button" type="button" onClick={() => vm.openNotification(item.conversation_id)}>{item.conversation_id ? 'Atendimento da equipe' : 'Solicitação de reserva'}{!item.read_at && <span className="notification-dot" />}</button>) : <p>Nenhuma pendência.</p>}</div></details>}
        <button className="btn icon-button desktop-collapse" type="button" aria-label={vm.collapsed ? 'Expandir menu' : 'Recolher menu'} onClick={vm.toggleSidebar}><Icon name="menu" /></button></div></header>
      <main id="content" ref={vm.content} className={`content${vm.inbox ? ' inbox-content' : ''}`} tabIndex={-1}><Outlet /></main>
      <footer className="statusbar"><div className="od-row"><span>{vm.scope.property.name}</span></div><div className="od-row"><span>{vm.role}</span></div></footer>
    </div>
  </div></>;
}
