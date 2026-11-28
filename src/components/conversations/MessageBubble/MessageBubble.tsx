import { useMessageBubble } from './MessageBubble.model';
import type { MessageBubbleProps } from './MessageBubble.model';
import { Icon } from '../../common/Icon/Icon';

export function MessageBubble(props: MessageBubbleProps) {
  const vm = useMessageBubble(props);
  return <article className={`message ${vm.kind}`}><div className="message-meta"><strong>{vm.author}</strong></div><div className="bubble">
    {vm.message.body && <p>{vm.message.body}</p>}
    {vm.attachments.data?.map((attachment) => <div className="message-attachment" key={attachment.id}>
      {attachment.status === 'ready' ? <button className="btn attachment" type="button" disabled={vm.download.isPending} onClick={() => vm.download.mutate({ id: attachment.id, name: attachment.original_name || 'anexo' })}><Icon name="file" /><span>{attachment.original_name || 'Anexo'}</span><Icon name="download" /></button> : <span className="inline-status">{attachment.status === 'failed' ? 'Falha ao preparar anexo.' : 'Preparando anexo…'}</span>}
      {attachment.status === 'failed' && attachment.origin === 'received' && <button className="btn text-btn" type="button" disabled={vm.fetchMedia.isPending} onClick={() => vm.fetchMedia.mutate(attachment.index)}>Tentar novamente</button>}
      {attachment.is_illustrative && <small>Imagem ilustrativa</small>}
    </div>)}
    {vm.attachments.isError && <p className="field-error">Não foi possível consultar os anexos. <button className="btn text-btn" type="button" onClick={() => void vm.attachments.refetch()}>Tentar novamente</button></p>}
    {vm.mediaWithoutAttachment.map((media) => <button className="btn attachment" type="button" key={media.index} disabled={vm.fetchMedia.isPending} onClick={() => vm.fetchMedia.mutate(media.index)}><Icon name="download" /><span>Preparar mídia recebida</span></button>)}
    {vm.error && <p className="field-error" role="alert">{vm.error}</p>}
  </div><div className="message-foot"><time dateTime={vm.message.created_at}>{vm.time}</time>{vm.delivery && <span className={`delivery${vm.deliveryError ? ' error' : ''}`}>{['delivered', 'read'].includes(vm.message.status) && <Icon name="check" />}{vm.delivery}</span>}</div></article>;
}
