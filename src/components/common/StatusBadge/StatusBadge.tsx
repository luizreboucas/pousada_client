import { useStatusBadge } from './StatusBadge.model';
import type { StatusBadgeProps } from './StatusBadge.model';

export function StatusBadge(props: StatusBadgeProps) {
  const vm = useStatusBadge(props);
  return <span className={`status ${vm.className}`}><span>{vm.label}</span></span>;
}
