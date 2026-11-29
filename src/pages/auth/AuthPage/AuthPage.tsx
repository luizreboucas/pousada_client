import { Link, Navigate } from 'react-router-dom';
import { useAuthPage } from './AuthPage.model';
import { Icon } from '../../../components/common/Icon/Icon';

export function AuthPage() {
  const vm = useAuthPage();
  if (vm.authenticated && !vm.invitation) return <Navigate to={vm.destination} replace />;
  return <main className="access-shell">
    <Link to="/entrar" className="access-brand"><Icon name="leaf" /><span>Recepção</span></Link>
    <section className="panel form-panel access-panel" aria-labelledby="auth-title">
      <h1 id="auth-title">{vm.title}</h1>
      {vm.login && <p className="muted">O atendimento da sua pousada começa aqui.</p>}
      {vm.notice && <p className="business-note" role="status">{vm.notice}</p>}
      {vm.success ? <div role="status"><p className="business-note"><Icon name="check" />{vm.success}</p><Link className="btn primary" to={vm.authenticated ? '/contexto' : '/entrar'}>{vm.authenticated ? 'Abrir pousadas' : 'Voltar para entrar'}</Link></div> : <form onSubmit={vm.submit} aria-busy={vm.pending}>
        <fieldset disabled={vm.pending} className="access-fields">
          {(!vm.confirming && !vm.invitation || vm.login) && <label className="field"><span>E-mail</span><input name="email" type="email" autoComplete="email" required maxLength={254} /></label>}
          {vm.invitation && !vm.authenticated && <label className="field"><span>Seu nome</span><input name="name" autoComplete="name" required maxLength={200} /></label>}
          {!vm.authenticated && (vm.login || vm.confirming || vm.invitation) && <label className="field"><span>{vm.login ? 'Senha' : 'Nova senha'}</span><span className="password-field"><input name="password" aria-label={vm.login ? 'Senha' : 'Nova senha'} type={vm.showPassword ? 'text' : 'password'} autoComplete={vm.login ? 'current-password' : 'new-password'} required minLength={vm.login ? 1 : 12} maxLength={128} /><button type="button" className="btn icon-button" aria-label={vm.showPassword ? 'Ocultar senha' : 'Mostrar senha'} aria-pressed={vm.showPassword} onClick={vm.togglePassword}><Icon name="eye" /></button></span>{!vm.login && <small>Use de 12 a 128 caracteres.</small>}</label>}
          {vm.error && <p className="field-error" role="alert">{vm.error}</p>}
          <button className="btn primary full-width" type="submit">{vm.pending ? 'Aguarde…' : vm.submitLabel}<Icon name="arrow" /></button>
        </fieldset>
      </form>}
      {vm.login && <div className="access-links"><Link to="/recuperar">Esqueci minha senha</Link><Link to="/ativar">Ativar minha conta</Link></div>}
      {!vm.login && !vm.success && <Link className="btn text-btn access-back" to="/entrar"><Icon name="back" />Voltar para entrar</Link>}
    </section>
    <p className="access-footer">Seu atendimento, com cuidado.</p>
  </main>;
}
