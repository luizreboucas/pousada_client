import { NavLink, Outlet } from 'react-router-dom';
import { useAppLayout } from './AppLayout.model';
import { Icon } from '../../common/Icon/Icon';

export function AppLayout() {
  const vm = useAppLayout();
  return <><a className="skip-link" href="#content">Ir para o conteúdo</a><div className={vm.appClass}>
    <button type="button" className="nav-scrim" onClick={vm.closeMenu} aria-label="Fechar menu lateral" tabIndex={-1} />
    <aside ref={vm.sidebar} className="sidebar" aria-label="Empresa, navegação e perfil" id="sidebar">
      <div className="workspace-brand"><span className="workspace-mark"><Icon name="leaf" /></span><div className="workspace-brand-name"><strong>{vm.scope.tenant.name}</strong><span>{vm.scope.property.name}</span></div></div>
      <nav aria-label="Menu principal">
        {vm.items.filter((item) => item.group === 'operation').map((item) => <NavLink key={item.to} to={item.to} onClick={vm.navigate} className={({ isActive }) => `nav-item${isActive ? ' selected' : ''}`}><Icon name={item.icon} /><span>{item.label}</span></NavLink>)}
        <div className="nav-group-label">Conhecimento</div>
        {vm.items.filter((item) => item.group === 'knowledge').map((item) => <NavLink key={item.to} to={item.to} onClick={vm.navigate} className={({ isActive }) => `nav-item${isActive ? ' selected' : ''}`}><Icon name={item.icon} /><span>{item.label}</span></NavLink>)}
      </nav>
      <div className="sidebar-bottom"><NavLink to="/configuracoes" onClick={vm.navigate} className={({ isActive }) => `nav-item${isActive ? ' selected' : ''}`}><Icon name="settings" /><span>Configurações</span></NavLink>
        <div className="account"><span className="avatar small">{vm.initials}</span><div><strong>{vm.userName}</strong><span>{vm.role}</span></div><button className="btn icon-button" type="button" aria-label="Sair" disabled={vm.logout.isPending} onClick={() => vm.logout.mutate()}><Icon name="logout" /></button></div>
        <button className="btn switch-context" type="button" onClick={vm.changeContext}><Icon name="refresh" /><span>Trocar pousada</span></button>
      </div>
    </aside>
    <div className="main"><header className="topbar"><div className="header-left"><button ref={vm.menuButton} className="btn icon-button mobile-menu" type="button" aria-label="Abrir menu" aria-controls="sidebar" aria-expanded={vm.mobileOpen} onClick={vm.openMenu}><Icon name="menu" /></button><span className="workspace-title">{vm.title}</span></div><div className="header-right"><NavLink className="agent-status" to="/assistente"><Icon name="agent" /><span>Assistente</span></NavLink><button className="btn icon-button desktop-collapse" type="button" aria-label={vm.collapsed ? 'Expandir menu' : 'Recolher menu'} onClick={vm.toggleSidebar}><Icon name="menu" /></button></div></header>
      <main id="content" ref={vm.content} className={`content${vm.inbox ? ' inbox-content' : ''}`} tabIndex={-1}><Outlet /></main>
      <footer className="statusbar"><div className="od-row"><span>{vm.scope.property.name}</span></div><div className="od-row"><span>{vm.role}</span></div></footer>
    </div>
  </div></>;
}
