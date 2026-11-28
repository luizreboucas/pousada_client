import { Navigate } from 'react-router-dom';
import { useContextPage } from './ContextPage.model';
import { Icon } from '../../../components/common/Icon/Icon';
import { PageState } from '../../../components/common/PageState/PageState';

export function ContextPage() {
  const vm = useContextPage();
  if (!vm.snapshot.user) return <Navigate to="/entrar" replace />;
  if (vm.snapshot.selected) return <Navigate to="/conversas" replace />;
  return <main className="access-shell"><div className="access-brand"><Icon name="leaf" /><span>Recepção</span></div><section className="panel form-panel access-panel">
    <h1>Olá, {vm.snapshot.user.name.split(' ')[0]}.</h1><p className="muted">Escolha a pousada que você vai atender.</p>
    {vm.tenants.isPending ? <PageState loading /> : vm.tenants.isError ? <PageState error={vm.tenants.error} onRetry={() => void vm.tenants.refetch()} /> : !vm.tenants.data.length ? <PageState title="Nenhuma empresa disponível" description="Peça ao responsável um convite para participar da equipe." /> : <form onSubmit={vm.submit}>
      <fieldset className="access-fields" disabled={vm.selection.isPending}>
        <label className="field"><span>Empresa</span><select value={vm.tenantId} onChange={(event) => vm.selectTenant(event.target.value)} required><option value="">Selecione uma empresa</option>{vm.tenants.data.map((tenant) => <option key={tenant.id} value={tenant.id}>{tenant.name}</option>)}</select></label>
        {vm.tenantId && (vm.properties.isError ? <PageState error={vm.properties.error} onRetry={() => void vm.properties.refetch()} /> : <label className="field"><span>Pousada</span><select value={vm.propertyId} onChange={(event) => vm.selectProperty(event.target.value)} required disabled={vm.properties.isPending}><option value="">{vm.properties.isPending ? 'Carregando pousadas…' : 'Selecione uma pousada'}</option>{vm.properties.data?.map((property) => <option key={property.id} value={property.id}>{property.name}</option>)}</select></label>)}
        {vm.properties.isSuccess && !vm.properties.data.length && <p role="status">Nenhuma pousada disponível nesta empresa.</p>}
        {vm.error && <p className="field-error" role="alert">{vm.error}</p>}
        <button className="btn primary full-width" type="submit" disabled={!vm.propertyId || !vm.tenantId}>{vm.selection.isPending ? 'Abrindo pousada…' : 'Abrir pousada'}<Icon name="arrow" /></button>
      </fieldset>
    </form>}
    <button type="button" className="btn text-btn access-back" onClick={vm.exit}>Sair</button>
  </section></main>;
}
