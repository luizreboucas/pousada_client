import type { components } from '../contracts/generated';
import type { HttpClient } from '../http-client';

type Schema = components['schemas'];
export type Conversation = Schema['ConversationResponse'];
export type Message = Schema['MessageResponse'];
export type Contact = Schema['ContactResponse'];
export type Channel = Schema['ChannelResponse'];
export type ConversationAction = 'assume' | 'release' | 'close' | 'reopen';

export function createConversationsApi(http: HttpClient) {
  const base = (tenantId: string) => `/api/v1/tenants/${tenantId}`;
  const conversation = (tenantId: string, conversationId: string) => `${base(tenantId)}/conversations/${conversationId}`;
  async function allPages<T>(path: string, signal?: AbortSignal) {
    const result: T[] = [];
    let page: T[];
    do {
      signal?.throwIfAborted();
      page = await http.request<T[]>(path, { query: { limit: 100, offset: result.length }, signal });
      result.push(...page);
    } while (page.length === 100);
    return result;
  }
  return {
    list: (tenantId: string, offset = 0, signal?: AbortSignal) => http.request<Conversation[]>(`${base(tenantId)}/conversations`, { query: { limit: 50, offset }, signal }),
    detail: (tenantId: string, id: string, signal?: AbortSignal) => http.request<Schema['ConversationDetailResponse']>(conversation(tenantId, id), { signal }),
    contacts: (tenantId: string, signal?: AbortSignal) => allPages<Contact>(`${base(tenantId)}/contacts`, signal),
    channels: (tenantId: string, signal?: AbortSignal) => allPages<Channel>(`${base(tenantId)}/channels`, signal),
    messages: (tenantId: string, id: string, beforeSequence?: number, signal?: AbortSignal, limit = 50) => http.request<Schema['MessagePageResponse']>(`${conversation(tenantId, id)}/messages`, { query: { limit, before_sequence: beforeSequence }, signal }),
    control: (tenantId: string, id: string, action: ConversationAction, body: Schema['ControlVersionInput']) => http.request<Conversation>(`${conversation(tenantId, id)}/${action}`, { method: 'POST', body }),
    transfer: (tenantId: string, id: string, body: Schema['TransferInput']) => http.request<Conversation>(`${conversation(tenantId, id)}/transfer`, { method: 'POST', body }),
    send: (tenantId: string, id: string, body: Schema['SendTextInput']) => http.request<Message>(`${conversation(tenantId, id)}/messages`, { method: 'POST', body }),
    note: (tenantId: string, id: string, body: Schema['NoteInput']) => http.request<Message>(`${conversation(tenantId, id)}/notes`, { method: 'POST', body }),
    sendAttachment: (tenantId: string, id: string, body: FormData) => http.request<Message>(`${conversation(tenantId, id)}/messages/attachment`, { method: 'POST', body }),
    attachments: (tenantId: string, id: string, messageId: string, signal?: AbortSignal) => http.request<Schema['MessageAttachmentMetadata'][]>(`${conversation(tenantId, id)}/messages/${messageId}/attachments`, { signal }),
    downloadAttachment: (tenantId: string, id: string, messageId: string, attachmentId: string) => http.request<Blob>(`${conversation(tenantId, id)}/messages/${messageId}/attachments/${attachmentId}/content`, { responseType: 'blob' }),
    fetchProviderMedia: (tenantId: string, id: string, messageId: string, index: number) => http.request<Schema['MessageAttachmentMetadata']>(`${conversation(tenantId, id)}/messages/${messageId}/media/${index}/download`, { method: 'POST' }),
    notifications: (tenantId: string, signal?: AbortSignal) => http.request<Schema['NotificationResponse'][]>(`${base(tenantId)}/notifications`, { query: { limit: 100 }, signal }),
    markNotificationRead: (tenantId: string, id: string) => http.request<Schema['NotificationResponse']>(`${base(tenantId)}/notifications/${id}/read`, { method: 'POST' }),
  };
}
