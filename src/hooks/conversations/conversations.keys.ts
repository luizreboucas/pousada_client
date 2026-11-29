import type { ActiveScope } from '../../app/scope/scope';

export const conversationKeys = {
  all: (scope: ActiveScope) => [...scope.queryKey, 'conversations'] as const,
  list: (scope: ActiveScope) => [...conversationKeys.all(scope), 'list'] as const,
  detail: (scope: ActiveScope, id: string) => [...conversationKeys.all(scope), id, 'detail'] as const,
  messages: (scope: ActiveScope, id: string) => [...conversationKeys.all(scope), id, 'messages'] as const,
};
