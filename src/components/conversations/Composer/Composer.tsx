import { useComposer } from './Composer.model';
import type { ComposerProps } from './Composer.model';
import { Icon } from '../../common/Icon/Icon';

export function Composer(props: ComposerProps) {
  const vm = useComposer(props);
  return <form className={`composer${vm.note ? ' is-note' : ''}`} onSubmit={vm.submit} aria-busy={vm.mutation.isPending}>
    <div className="compose-top"><div className="compose-tabs" role="group" aria-label="Tipo de mensagem">
      <button className={`btn text-btn${!vm.note ? ' selected' : ''}`} type="button" aria-pressed={!vm.note} disabled={vm.mutation.isPending} onClick={() => vm.changeMode('reply')}>Resposta</button>
      <button className={`btn text-btn${vm.note ? ' selected' : ''}`} type="button" aria-pressed={vm.note} disabled={vm.mutation.isPending || !vm.canNote} onClick={() => vm.changeMode('note')}>Nota interna</button>
    </div><span className="compose-identity">{vm.identity}</span></div>
    <label className="sr-only" htmlFor="compose">{vm.note ? 'Nota interna' : 'Mensagem'}</label>
    <textarea id="compose" value={vm.draft.text} onChange={(event) => vm.changeText(event.target.value)} onKeyDown={vm.keyDown} maxLength={vm.maxLength} placeholder={vm.placeholder} rows={3} disabled={!vm.allowed || vm.mutation.isPending} aria-describedby={vm.error ? 'compose-error' : undefined} />
    {vm.draft.file && <div className="attachment-preview"><Icon name="file" /><span>{vm.draft.file.name}</span><button className="btn icon-button" type="button" aria-label="Remover anexo" onClick={vm.removeFile} disabled={vm.mutation.isPending}><Icon name="close" /></button></div>}
    <div className="composer-bottom"><div className="od-row"><span className="compose-channel"><span className="channel-icon whatsapp"><Icon name="whatsapp" /></span>{vm.note ? 'Visível somente para a equipe' : 'Resposta por WhatsApp'}</span>{!vm.note && <label className={`file-button${!vm.allowed ? ' disabled' : ''}`} title="Anexar arquivo"><Icon name="paperclip" /><span className="sr-only">Anexar arquivo</span><input className="sr-only" type="file" disabled={!vm.allowed || vm.mutation.isPending} onChange={vm.chooseFile} /></label>}</div>
      <button className="btn primary small-btn" type="submit" disabled={!vm.allowed || vm.mutation.isPending}><Icon name="send" /><span>{vm.mutation.isPending ? 'Aguarde…' : vm.note ? 'Registrar nota' : 'Enviar'}</span></button>
    </div>
    {vm.error && <p className="field-error" id="compose-error" role="alert">{vm.error}</p>}
  </form>;
}
