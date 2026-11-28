import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useServices } from '../../../app/services';
import { useSession } from '../../../app/session/session.model';
import { useScope } from '../../../app/scope/scope';
import type { Message } from '../../../api/conversations/conversations.api';
import { errorMessage } from '../../../api/api-error';
import { formatTime } from '../../../utils/format';
import { messagePresentation } from '../../../utils/conversations';

export interface MessageBubbleProps { message: Message; guestName: string }

export function useMessageBubble({ message, guestName }: MessageBubbleProps) {
  const { conversations: api, session } = useServices();
  const scope = useScope();
  const user = useSession().user!;
  const client = useQueryClient();
  const key = [...scope.queryKey, 'attachments', message.conversation_id, message.id];
  const attachments = useQuery({
    queryKey: key,
    queryFn: ({ signal }) => api.attachments(scope.tenant.id, message.conversation_id, message.id, signal),
    enabled: message.content_type === 'media' || message.media.length > 0,
    staleTime: 15_000,
    refetchInterval: (query) => query.state.data?.some((attachment) => ['pending', 'downloading'].includes(attachment.status)) ? 3_000 : false,
  });
  const download = useMutation({
    mutationFn: async ({ id, name }: { id: string; name: string }) => {
      const blob = await api.downloadAttachment(scope.tenant.id, message.conversation_id, message.id, id);
      if (!session.isCurrent(scope.revision)) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a'); link.href = url; link.download = name; link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
  });
  const fetchMedia = useMutation({
    mutationFn: (index: number) => api.fetchProviderMedia(scope.tenant.id, message.conversation_id, message.id, index),
    onSettled: () => { if (session.isCurrent(scope.revision)) void client.invalidateQueries({ queryKey: key }); },
  });
  return {
    message, ...messagePresentation(message, guestName, scope.authorization.membership.id, user.name),
    time: formatTime(message.created_at, scope.property.timezone),
    attachments, download, fetchMedia,
    error: download.error || fetchMedia.error ? errorMessage(download.error ?? fetchMedia.error) : '',
    mediaWithoutAttachment: message.media.filter((media) => !attachments.data?.some((attachment) => attachment.index === media.index)),
  };
}
