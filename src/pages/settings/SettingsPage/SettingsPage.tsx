import { Link } from 'react-router-dom';
import { Dialog } from '../../../components/common/Dialog/Dialog';
import { PageState } from '../../../components/common/PageState/PageState';
import { useSettingsPage } from './SettingsPage.model';

export function SettingsPage() {
  const vm = useSettingsPage();
  return <>
    <div className="page-head"><h1>Configurações</h1>{vm.privacy && <Link className="btn" to={vm.privacy}>Privacidade e dados</Link>}</div>
    <div className="toolbar od-cluster" role="group" aria-label="Configurações da empresa">
      {vm.tabs.map((tab) => <button className={vm.tab === tab.id ? 'btn primary' : 'btn'} key={tab.id} type="button"
        aria-pressed={vm.tab === tab.id} onClick={() => vm.setTab(tab.id)}>{tab.label}</button>)}
    </div>
    {vm.notice && <p role="status">{vm.notice}</p>}
    {vm.tab === 'team' && <>
      <section className="panel form-panel" aria-label="Equipe">
        <div className="section-head"><h2>Equipe</h2>{vm.canTeam && <button type="button" className="btn primary" onClick={() => vm.open({ action: 'invite' })}>Convidar membro</button>}</div>
        {vm.members.isPending ? <PageState loading /> : vm.members.isError ? <PageState error={vm.members.error} onRetry={() => void vm.members.refetch()} />
          : <ul className="reservation-list">{vm.memberRows.map(({ member, label, role, status, editable, transferable }) => <li key={member.id}>
            <strong>{label}</strong><span>{role} · {status}</span>{editable && <button className="btn" type="button"
              onClick={() => vm.open({ action: 'member', member })}>Editar vínculo<span className="sr-only"> {label}</span></button>}
            {transferable && <button className="btn" type="button" onClick={() => vm.open({ action: 'transfer', member })}>
              Transferir titularidade<span className="sr-only"> para {label}</span></button>}
          </li>)}</ul>}
        {vm.members.hasNextPage && <button className="btn" type="button" disabled={vm.members.isFetchingNextPage} onClick={() => void vm.members.fetchNextPage()}>Carregar mais membros</button>}
      </section>
      {vm.canTeam && <section className="panel form-panel spaced" aria-label="Convites"><h2>Convites</h2>
        {vm.invitations.isPending ? <PageState loading /> : vm.invitations.isError
          ? <PageState error={vm.invitations.error} onRetry={() => void vm.invitations.refetch()} />
          : vm.invitationRows.length ? <ul className="reservation-list">{vm.invitationRows.map(({ invitation, role, status, expires, active }) =>
            <li key={invitation.id}><div><strong>{invitation.email}</strong><p>{role} · {status} · prazo {expires}</p></div>
              {active && <button className="btn" type="button" onClick={() => vm.open({ action: 'revokeInvite', id: invitation.id, label: invitation.email })}>Revogar convite</button>}
            </li>)}</ul> : <p>Nenhum convite.</p>}
        {vm.invitations.hasNextPage && <button className="btn" type="button" disabled={vm.invitations.isFetchingNextPage} onClick={() => void vm.invitations.fetchNextPage()}>Carregar mais convites</button>}
      </section>}
    </>}
    {vm.tab === 'brand' && <section className="panel form-panel" aria-label="Marca">
      <h2>Marca de {vm.tenantName}</h2>
      {vm.branding.isPending ? <PageState loading /> : vm.branding.isError ? <PageState error={vm.branding.error} onRetry={() => void vm.branding.refetch()} />
        : vm.branding.data && <>
          {vm.logo.data && <img className="brand-logo-preview" alt={`Logo de ${vm.tenantName}`} ref={vm.currentLogo} />}
          {vm.logo.isError && <PageState error={vm.logo.error} onRetry={() => void vm.logo.refetch()} />}
          <dl className="brand-values"><dt>Cor principal</dt><dd>{vm.branding.data.primary_color}</dd>
            <dt>Destaque</dt><dd>{vm.branding.data.accent_color}</dd><dt>Superfície</dt><dd>{vm.branding.data.surface_color}</dd></dl>
          {vm.canBrand && <div className="od-cluster">
            <button type="button" className="btn primary" onClick={() => vm.open({ action: 'brand' })}>Editar marca</button>
            <button type="button" className="btn" onClick={() => vm.open({ action: 'reset' })}>Restaurar marca</button>
          </div>}
        </>}
    </section>}
    {vm.tab === 'support' && <section className="panel form-panel" aria-label="Suporte">
      <div className="section-head"><h2>Acessos de suporte</h2><button type="button" className="btn primary" onClick={() => vm.open({ action: 'grant' })}>Conceder acesso</button></div>
      <p>Uma concessão define um operador, um escopo, uma pousada e um prazo.</p>
      {vm.grants.isPending ? <PageState loading /> : vm.grants.isError ? <PageState error={vm.grants.error} onRetry={() => void vm.grants.refetch()} />
        : vm.grantRows.length ? <ul className="reservation-list">{vm.grantRows.map(({ grant, scope, status, expires, revocable }) =>
          <li key={grant.id}><div><strong>{scope} · {status}</strong>
            <p>Operador {grant.operator_user_id} · Pousada {grant.property_id}</p><p>Prazo {expires}</p></div>
            {revocable && <button className="btn" type="button" onClick={() => vm.open({ action: 'revokeGrant', id: grant.id, label: scope })}>Revogar acesso</button>}</li>)}</ul>
          : <p>Nenhuma concessão registrada.</p>}
      {vm.grants.hasNextPage && <button className="btn" type="button" disabled={vm.grants.isFetchingNextPage} onClick={() => void vm.grants.fetchNextPage()}>Carregar mais concessões</button>}
    </section>}
    <Dialog open={!!vm.editor} title={vm.title} pending={vm.pending} onClose={vm.close} onSubmit={vm.save}
      submitLabel={vm.editor?.action === 'grant' ? 'Conceder acesso' : vm.editor?.action === 'invite' ? 'Solicitar convite' : 'Confirmar'}>
      {vm.editor && <fieldset className="access-fields" disabled={vm.pending}>
        {(vm.editor.action === 'invite' || vm.editor.action === 'member') && <>
          {vm.editor.action === 'invite' && <label className="field"><span>E-mail</span><input name="email" type="email" maxLength={254} required /></label>}
          <label className="field"><span>Perfil</span><select name="role" defaultValue={vm.editor.action === 'member' ? vm.editor.member.role : 'attendant'}>
            {vm.roles.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
          </select></label>
          {vm.editor.action === 'member' && <label className="field"><span>Situação do vínculo</span><select name="status" defaultValue={vm.editor.member.status}>
            <option value="active">Ativo</option><option value="disabled">Desativado</option>
          </select></label>}
        </>}
        {vm.editor.action === 'brand' && vm.brandBase && <>
          <label className="field"><span>Paleta base</span><select name="palette_code" defaultValue={vm.brandBase.palette_code ?? ''}>
            <option value="">Padrão</option><option value="forest">Floresta</option><option value="ocean">Oceano</option><option value="neutral">Neutra</option>
          </select></label>
          <p>Campos de cor vazios usam as cores da paleta. Informe cores no formato #RRGGBB.</p>
          <label className="field"><span>Cor principal</span><input name="primary_color" pattern="#[0-9A-Fa-f]{6}" maxLength={7} defaultValue={vm.brandBase.primary_color} /></label>
          <label className="field"><span>Destaque</span><input name="accent_color" pattern="#[0-9A-Fa-f]{6}" maxLength={7} defaultValue={vm.brandBase.accent_color} /></label>
          <label className="field"><span>Superfície</span><input name="surface_color" pattern="#[0-9A-Fa-f]{6}" maxLength={7} defaultValue={vm.brandBase.surface_color} /></label>
          {vm.canFiles && <label className="field"><span>Selecionar logo</span><input type="file" accept=".jpg,.jpeg,.png,.webp"
            onChange={(event) => vm.chooseLogo(event.target.files?.[0])} /></label>}
          {vm.brandBase.logo_file_id && <label><input type="checkbox" name="remove_logo" /> Remover logo</label>}
          <button type="button" className="btn" onClick={(event) => { if (event.currentTarget.form) vm.inspect(event.currentTarget.form); }}>Ver prévia</button>
          {vm.sample && <div className="brand-sample" style={vm.sampleStyle} aria-label="Prévia da marca">
            {(vm.sampleLogo || vm.sample.logo_file_id && vm.logo.data) && <img className="brand-logo-preview" alt="Logo da prévia" ref={vm.previewLogo} />}
            <strong>{vm.tenantName}</strong><p>{vm.propertyName}</p><span className="brand-sample-accent">Cor de destaque</span>
          </div>}
        </>}
        {vm.editor.action === 'transfer' && <>
          <p>O usuário <code>{vm.editor.member.user_id}</code> passará a ser proprietário. Seu perfil passará a gestor.</p>
          <label><input type="checkbox" required /> Confirmo a transferência de titularidade.</label>
        </>}
        {vm.editor.action === 'reset' && <p>Restaurar o tema padrão e remover a associação com o logo atual?</p>}
        {vm.editor.action === 'grant' && <>
          <p>Pousada selecionada · {vm.propertyName}</p>
          <label className="field"><span>ID do operador de suporte</span><input name="operator" placeholder="ID informado pelo suporte" required
            pattern="[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}" /></label>
          <label className="field"><span>Escopo autorizado</span><select name="scope" required defaultValue="">
            <option value="">Selecione</option>{vm.scopes.map(([key, label]) => <option value={key} key={key}>{label}</option>)}
          </select></label>
          <label className="field"><span>Duração em minutos</span><input name="duration" type="number" min="1" max="120" defaultValue="30" required /></label>
        </>}
        {(vm.editor.action === 'revokeInvite' || vm.editor.action === 'revokeGrant') && <p>Revogar {vm.editor.label}?</p>}
        {vm.error && <p className="field-error" role="alert">{vm.error}</p>}
      </fieldset>}
    </Dialog>
  </>;
}
