import { createContext, useContext } from 'react';
import type { SelectedContext } from '../session/session-store';

export interface ActiveScope extends SelectedContext {
  revision: number;
  queryKey: readonly ['session', number, 'tenant', string, 'property', string];
}
export const ScopeContext = createContext<ActiveScope | null>(null);
export function useScope() {
  const scope = useContext(ScopeContext);
  if (!scope) throw new Error('O contexto autorizado não foi selecionado.');
  return scope;
}
