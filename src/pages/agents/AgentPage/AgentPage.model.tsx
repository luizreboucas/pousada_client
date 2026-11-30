import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useScope } from '../../../app/scope/scope';
import { useServices } from '../../../app/services';
import { errorMessage } from '../../../api/api-error';
import { useAgentConfiguration } from '../../../hooks/agents/useAgentConfiguration';

const handoffLabels: Record<string, string> = {
  runtime_not_configured: 'O modelo de IA ainda não está configurado para esta versão.',
  no_trusted_sources: 'Não há fontes publicadas disponíveis para responder com segurança.',
  runtime_unavailable: 'O serviço de IA não estava disponível. Tente novamente.',
  runtime_timeout: 'A resposta não foi concluída no prazo. Consulte o resultado antes de repetir.',
  model_handoff: 'O assistente encaminharia essa pergunta para a equipe.',
  invalid_model_output: 'A resposta do modelo não passou pela validação. O atendimento ficaria com a equipe.',
};

export function useAgentPage() {
  const { agents: api, session } = useServices();
  const scope = useScope();
  const client = useQueryClient();
  const { agent, canManage, key } = useAgentConfiguration();
  const [confirmActivation, setConfirmActivation] = useState(false);
  const [notice, setNotice] = useState('');
  const [runId, setRunId] = useState('');
  const simulationIntent = useRef({ signature: '', key: '' });
  const invalidate = () => { if (session.isCurrent(scope.revision)) void client.invalidateQueries({ queryKey: key }); };
  const save = useMutation({
    mutationFn: async (form: FormData) => api.save(scope.tenant.id, {
      expected_revision: agent.data?.revision ?? 0,
      configuration: {
        timeout_seconds: 20,
        max_context_chars: 16000,
        max_output_tokens: 1024,
        ...agent.data?.current_version.configuration,
        assistant_name: String(form.get('name') ?? '').trim(),
        presentation: String(form.get('presentation') ?? '').trim(),
        language: String(form.get('language') ?? 'pt-BR').trim(),
        tone: String(form.get('tone') ?? '').trim(),
        instructions: String(form.get('instructions') ?? ''),
        allowed_topics: String(form.get('topics') ?? '').split('\n').map((item) => item.trim()).filter(Boolean),
        prohibitions: String(form.get('prohibitions') ?? '').split('\n').map((item) => item.trim()).filter(Boolean),
        handoff_rules: String(form.get('handoffs') ?? '').split('\n').map((item) => item.trim()).filter(Boolean),
        model_profile_code: String(form.get('modelProfile') ?? '').trim() || null,
      },
    }),
    onSuccess: (result) => {
      if (session.isCurrent(scope.revision)) { client.setQueryData(key, result); setNotice('Configuração salva. Teste a versão antes de ativá-la.'); }
    },
    onError: invalidate,
  });
  const toggle = useMutation({
    mutationFn: (action: 'activate' | 'pause') => action === 'activate'
      ? api.activate(scope.tenant.id, { expected_revision: agent.data!.revision, version_id: agent.data!.current_version.id })
      : api.pause(scope.tenant.id, { expected_revision: agent.data!.revision }),
    onSuccess: (result) => { if (session.isCurrent(scope.revision)) { client.setQueryData(key, result); setConfirmActivation(false); setNotice(result.status === 'active' ? 'Assistente ativado.' : 'Assistente pausado.'); } },
    onError: invalidate,
  });
  const simulation = useMutation({
    mutationFn: async (question: string) => {
      const signature = JSON.stringify([question, agent.data!.current_version.id, scope.property.id]);
      if (simulationIntent.current.signature !== signature) simulationIntent.current = { signature, key: crypto.randomUUID() };
      return api.simulate(scope.tenant.id, { client_request_key: simulationIntent.current.key, question, version_id: agent.data!.current_version.id, property_id: scope.property.id, history: [] });
    },
    onSuccess: (result) => {
      if (session.isCurrent(scope.revision)) { client.setQueryData([...key, 'simulation', result.id], result); setRunId(result.id); }
    },
  });
  const run = useQuery({ queryKey: [...key, 'simulation', runId], queryFn: ({ signal }) => api.simulation(scope.tenant.id, runId, signal), enabled: !!runId, refetchInterval: (query) => query.state.data && !query.state.data.finished_at && !['content_expired', 'content_removed', 'uncertain'].includes(query.state.data.status) ? 3_000 : false });
  const output = run.data ?? simulation.data;
  return {
    agent, canManage, save, toggle, simulation, run, output, notice, confirmActivation,
    draftDiffersFromActive: !!agent.data?.active_version_id && agent.data.active_version_id !== agent.data.current_version.id,
    error: save.error || toggle.error ? errorMessage(save.error ?? toggle.error) : '',
    handoff: output?.handoff_code ? handoffLabels[output.handoff_code] ?? 'Essa pergunta seria encaminhada para a equipe.' : '',
    expired: output && ['content_expired', 'content_removed'].includes(output.status),
    submit: (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!canManage || !agent.isSuccess) return;
      setNotice('');
      save.mutate(new FormData(event.currentTarget));
    },
    test: (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault(); const question = String(new FormData(event.currentTarget).get('question') ?? '').trim();
      if (question) { setRunId(''); simulation.mutate(question); }
    },
    pause: () => { setNotice(''); toggle.mutate('pause'); },
    openActivation: () => { toggle.reset(); setConfirmActivation(true); },
    closeActivation: () => { if (!toggle.isPending) setConfirmActivation(false); },
    activate: (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setNotice(''); toggle.mutate('activate'); },
  };
}
