import { useUnavailablePage } from './UnavailablePage.model';
import { PageState } from '../../../components/common/PageState/PageState';

export function UnavailablePage() {
  const vm = useUnavailablePage();
  return <PageState title={vm.title} description={vm.description} />;
}
