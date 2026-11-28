import { useIcon } from './Icon.model';
import type { IconProps } from './Icon.model';

export function Icon(props: IconProps) {
  const vm = useIcon(props);
  return <svg className={vm.className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={vm.path} /></svg>;
}
