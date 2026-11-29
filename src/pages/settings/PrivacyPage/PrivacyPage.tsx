import { Link, Navigate } from 'react-router-dom';
import { Dialog } from '../../../components/common/Dialog/Dialog';
import { PageState } from '../../../components/common/PageState/PageState';
import { usePrivacyPage } from './PrivacyPage.model';

export function PrivacyPage() {
  const vm = usePrivacyPage();
  if (!vm.hasTenant) return <main className="privacy-page"><PageState title="Identificação da empresa inválida" /><Link to="/contexto">Selecionar empresa</Link></main>;
  if (!vm.user) return <Navigate to={vm.login} replace />;
  return <main className="privacy-page">
    <div className="page-head"><h1>Privacidade e dados</h1><div className="od-cluster">
      <Link className="btn" to={vm.inContext ? '/configuracoes' : '/contexto'}>Voltar</Link>
      <button className="btn" type="button" disabled={vm.logout.isPending} onClick={() => vm.logout.mutate()}>Sair</button>
    </div></div>
    {vm.notice && <p role="status">{vm.notice}</p>}
    <section className="panel form-panel" aria-label="Exportação">
      <div className="section-head"><h2>Exportação</h2>{vm.allowed.export && <button className="btn primary" type="button" onClick={() => vm.open('export')}>Solicitar exportação</button>}</div>
      <p>O arquivo ZIP é preparado em segundo plano. Para baixar, confirme sua senha novamente.</p>
      {vm.jobId && (vm.job.isPending ? <PageState loading /> : vm.job.isError
        ? <PageState error={vm.job.error} onRetry={() => void vm.job.refetch()} /> : vm.job.data && <>
          <p><strong>{vm.jobState}</strong> · protocolo <code>{vm.job.data.id}</code></p>
          <p>Prazo {vm.jobDeadline}{vm.job.data.overdue && ' · em atraso'}</p>
          {vm.jobExpiry && <p>Disponível até {vm.jobExpiry}</p>}
          {vm.job.data.failure_code && <p>Referência da falha {vm.job.data.failure_code}</p>}
          {vm.allowed.download && <button type="button" className="btn" onClick={() => vm.open('download')}>Baixar ZIP</button>}
        </>)}
    </section>
    <section className="panel form-panel spaced" aria-label="Encerramento">
      <div className="section-head"><h2>Encerramento da empresa</h2>{vm.allowed.close && <button className="btn" type="button" onClick={() => vm.open('close')}>Solicitar encerramento</button>}</div>
      <p>O encerramento suspende a operação da empresa e inicia um prazo de carência. A destinação dos dados segue a política de retenção. O pedido de encerramento não equivale a uma exclusão imediata.</p>
      {vm.showReadiness && (vm.readiness.isPending ? <PageState loading /> : vm.readiness.isError
        ? <PageState error={vm.readiness.error} onRetry={() => void vm.readiness.refetch()} /> : vm.facts.length > 0 && <>
          <h3>Verificação de pendências</h3>
          <ul>{vm.facts.map((fact) => <li key={fact.name}>{fact.name} · {fact.present ? 'Há registros' : 'Sem registros sinalizados'}</li>)}</ul>
          <button className="btn" type="button" disabled={vm.readiness.isFetching} onClick={() => void vm.readiness.refetch()}>Atualizar verificação</button>
        </>)}
      {vm.closureId && (vm.closure.isPending ? <PageState loading /> : vm.closure.isError
        ? <PageState error={vm.closure.error} onRetry={() => void vm.closure.refetch()} /> : vm.closure.data && <>
          <p><strong>{vm.closureState}</strong> · protocolo <code>{vm.closure.data.id}</code></p>
          <p>Fim da carência {vm.grace}</p><p>Guarde o endereço desta página para consultar o recibo.</p>
          {vm.allowed.withdraw && <button type="button" className="btn" onClick={() => vm.open('withdraw')}>Desistir do encerramento</button>}
        </>)}
    </section>
    <section className="panel form-panel spaced"><h2>Consultar protocolo</h2>
      <form className="access-fields" onSubmit={vm.consult}>
        <label className="field"><span>Tipo de protocolo</span><select name="target"><option value="exportacao">Exportação</option><option value="encerramento">Encerramento</option></select></label>
        <label className="field"><span>ID do protocolo</span><input name="id" required pattern="[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}" /></label>
        <button className="btn" type="submit">Consultar protocolo</button>
      </form>
    </section>
    <Dialog open={!!vm.action} title={vm.title} pending={vm.pending} onClose={vm.close} onSubmit={vm.submit} submitLabel="Confirmar com senha">
      {vm.action && <fieldset className="access-fields" disabled={vm.pending}>
        {vm.action === 'close' && <label><input type="checkbox" name="reviewed" required /> Revisei as pendências e entendi que o acesso operacional será suspenso.</label>}
        <label className="field"><span>Senha atual</span><input name="password" type="password" autoComplete="current-password"
          required maxLength={vm.action === 'close' || vm.action === 'withdraw' ? 1024 : 128} /></label>
        {vm.error && <p className="field-error" role="alert">{vm.error}</p>}
      </fieldset>}
    </Dialog>
  </main>;
}
