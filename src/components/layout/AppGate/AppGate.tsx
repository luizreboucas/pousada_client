import { Navigate } from 'react-router-dom';
import { useAppGate } from './AppGate.model';
import { ScopeContext } from '../../../app/scope/scope';
import { AppLayout } from '../AppLayout/AppLayout';
import { PageState } from '../../common/PageState/PageState';

export function AppGate() {
  const vm = useAppGate();
  if (!vm.snapshot.user) return <Navigate to="/entrar" replace />;
  if (!vm.snapshot.selected) return <Navigate to="/contexto" replace />;
  if (vm.authorization.isError) return <main className="access-shell"><PageState error={vm.authorization.error} onRetry={() => void vm.authorization.refetch()} /><div className="od-cluster"><button className="btn" onClick={vm.changeContext}>Trocar empresa ou pousada</button><button className="btn text-btn" onClick={vm.exit}>Sair</button></div></main>;
  if (!vm.scope) return <PageState loading title="Abrindo sua pousada…" />;
  return <ScopeContext.Provider key={vm.scope.revision} value={vm.scope}><AppLayout /></ScopeContext.Provider>;
}
