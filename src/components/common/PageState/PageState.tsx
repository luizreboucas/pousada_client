import { usePageState } from './PageState.model';
import type { PageStateProps } from './PageState.model';
import { Icon } from '../Icon/Icon';

export function PageState(props: PageStateProps) {
  const vm = usePageState(props);
  return <div className="empty page-state" role={vm.role} aria-busy={vm.loading || undefined}>
    <Icon name={vm.error ? 'warning' : vm.loading ? 'clock' : 'leaf'} />
    <h2>{vm.title}</h2>
    {vm.description && <p>{vm.description}</p>}
    {vm.requestId && <small>Referência: {vm.requestId}</small>}
    {vm.onRetry && <button type="button" className="btn" onClick={vm.onRetry}><Icon name="refresh" /><span>Tentar novamente</span></button>}
  </div>;
}
