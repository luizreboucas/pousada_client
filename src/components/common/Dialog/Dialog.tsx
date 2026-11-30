import { useDialog } from './Dialog.model';
import type { DialogProps } from './Dialog.model';
import { Icon } from '../Icon/Icon';

export function Dialog(props: DialogProps) {
  const vm = useDialog(props);
  return <dialog ref={vm.dialog} className="app-dialog" aria-labelledby={vm.titleId} onCancel={vm.onCancel}>
    <form onSubmit={vm.onSubmit}><div className="dialog-header"><h2 id={vm.titleId}>{vm.title}</h2><button className="btn icon-button" type="button" aria-label="Fechar" onClick={vm.onClose} disabled={vm.pending}><Icon name="close" /></button></div>
      <div className="dialog-body">{vm.children}</div>
      <div className="dialog-footer"><button className="btn" type="button" onClick={vm.onClose} disabled={vm.pending}>Cancelar</button><button className="btn primary" type="submit" disabled={vm.pending || vm.submitDisabled}>{vm.pending ? 'Aguarde…' : vm.submitLabel ?? 'Confirmar'}</button></div>
    </form>
  </dialog>;
}
