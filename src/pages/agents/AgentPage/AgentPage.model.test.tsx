import { afterEach, expect, it, vi } from 'vitest';
import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import type { FormEvent, ReactNode } from 'react';
import { createServices, ServicesContext } from '../../../app/services';
import { ScopeContext } from '../../../app/scope/scope';
import type { ActiveScope } from '../../../app/scope/scope';
import type { components } from '../../../api/contracts/generated';
import { ApiError } from '../../../api/api-error';
import { useAgentPage } from './AgentPage.model';

afterEach(cleanup);

it('reutiliza a intenção da simulação após falha e apresenta encaminhamento sem inventar resposta', async () => {
  const services = createServices();
  const user = { id: 'user-1', name: 'Manu', email: 'manu@example.com' };
  services.session.establish({ user, access_token: 'synthetic-token', token_type: 'bearer', expires_in: 900 });
  const membership = { id: 'member-1', user_id: user.id, tenant_id: 'tenant-1', role: 'owner' as const, status: 'active' as const };
  const scope: ActiveScope = {
    revision: services.session.getSnapshot().revision,
    tenant: { id: 'tenant-1', name: 'Empresa de teste', slug: 'teste', membership },
    property: { id: 'property-1', name: 'Pousada de teste', slug: 'praia', timezone: 'America/Fortaleza' },
    authorization: { tenant_id: 'tenant-1', property_id: 'property-1', membership, permissions: { read_team: true, manage_team: true, transfer_owner: true, manage_files: true, manage_branding: true, manage_channels: true, manage_catalog: true, read_conversations: true, handle_conversations: true, manage_conversation_policy: true } },
    queryKey: ['session', services.session.getSnapshot().revision, 'tenant', 'tenant-1', 'property', 'property-1'],
  };
  const agent: components['schemas']['AgentResponse'] = {
    id: 'agent-1', tenant_id: 'tenant-1', revision: 1, latest_version: 1, status: 'paused', active_version_id: null,
    current_version: { id: 'version-1', agent_id: 'agent-1', version: 1, created_at: '2026-11-28T12:00:00Z', created_by_membership_id: 'member-1', configuration: { assistant_name: 'Recepção', presentation: 'Sou o assistente virtual.', language: 'pt-BR', tone: 'Cordial', instructions: '', allowed_topics: [], prohibitions: [], handoff_rules: [], timeout_seconds: 20, max_context_chars: 16000, max_output_tokens: 1024 } },
  };
  const run: components['schemas']['RunResponse'] = {
    id: 'run-1', mode: 'simulation', property_id: 'property-1', version_id: 'version-1', status: 'handoff', recorded_status: 'handoff', answer: null,
    handoff_code: 'runtime_not_configured', sources: [], usage: { input_tokens: null, output_tokens: null, estimated_cost: null, cost_status: 'unknown' }, model_identity: null,
    started_at: '2026-11-28T12:00:00Z', finished_at: '2026-11-28T12:00:00Z', deadline: '2026-11-28T12:00:20Z', as_of: '2026-11-28T12:00:00Z',
  };
  vi.spyOn(services.agents, 'get').mockResolvedValue(agent);
  vi.spyOn(services.agents, 'simulation').mockResolvedValue(run);
  const simulate = vi.spyOn(services.agents, 'simulate').mockRejectedValueOnce(new ApiError(0, 'network_error', 'Falha de rede')).mockResolvedValueOnce(run);
  const wrapper = ({ children }: { children: ReactNode }) => <ServicesContext.Provider value={services}><QueryClientProvider client={services.queryClient}><ScopeContext.Provider value={scope}>{children}</ScopeContext.Provider></QueryClientProvider></ServicesContext.Provider>;
  const hook = renderHook(useAgentPage, { wrapper });
  await waitFor(() => expect(hook.result.current.agent.isSuccess).toBe(true));
  const form = document.createElement('form');
  const question = document.createElement('textarea'); question.name = 'question'; question.value = 'Qual é o horário de entrada?'; form.append(question);
  const event = { preventDefault() {}, currentTarget: form } as FormEvent<HTMLFormElement>;
  act(() => hook.result.current.test(event));
  await waitFor(() => expect(hook.result.current.simulation.isError).toBe(true));
  act(() => hook.result.current.test(event));
  await waitFor(() => expect(hook.result.current.output?.id).toBe('run-1'));
  expect(simulate).toHaveBeenCalledTimes(2);
  expect(simulate.mock.calls[0]?.[1]).toEqual(simulate.mock.calls[1]?.[1]);
  expect(hook.result.current.handoff).toContain('não está configurado');
  expect(hook.result.current.output?.answer).toBeNull();
  expect(hook.result.current.agent.data?.status).toBe('paused');
});
