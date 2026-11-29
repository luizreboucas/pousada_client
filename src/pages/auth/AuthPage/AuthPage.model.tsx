import { useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useServices } from '../../../app/services';
import { useSession } from '../../../app/session/session.model';
import { ApiError, errorMessage } from '../../../api/api-error';

export function useAuthPage() {
  const { identity, session } = useServices();
  const snapshot = useSession();
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState('');
  const purpose = location.pathname === '/ativar' || location.pathname.includes('/activation/') ? 'activation' : 'recovery';
  const invitation = location.pathname === '/convite' || location.pathname === '/invitations/accept';
  const login = location.pathname === '/entrar';
  // O token é removido da barra de endereço antes do POST e nunca persistido.
  const [token] = useState(() => params.get('token') ?? '');
  const candidate = params.get('retorno') ?? '';
  const destination = /^\/privacidade\/[0-9a-f-]{36}(?:\?[^#]*)?$/i.test(candidate) ? candidate : '/contexto';
  const confirming = !login && !!token;
  const title = login ? 'Bem-vindo de volta' : invitation ? 'Entre para a equipe' : purpose === 'activation' ? 'Ative sua conta' : confirming ? 'Crie sua nova senha' : 'Recupere seu acesso';
  const mutation = useMutation({
    mutationFn: async (form: FormData) => {
      setSuccess('');
      const revision = session.getSnapshot().revision;
      const email = String(form.get('email') ?? '').trim();
      const password = String(form.get('password') ?? '');
      if (login) {
        const result = await identity.login({ email, password });
        if (session.isCurrent(revision)) { session.establish(result); navigate(destination, { replace: true }); }
      } else if (invitation) {
        if (!token) throw new ApiError(422, 'missing_token', 'Abra o link do convite recebido por e-mail.');
        navigate('/convite', { replace: true });
        await identity.acceptInvitation(snapshot.user ? { token } : { token, name: String(form.get('name') ?? '').trim(), password }, !!snapshot.user);
        if (session.isCurrent(revision)) setSuccess('Convite aceito. Entre com seu e-mail e senha.');
      } else if (confirming) {
        navigate(location.pathname, { replace: true });
        await identity.confirmEmail(purpose, { token, password });
        if (session.isCurrent(revision)) setSuccess(purpose === 'activation' ? 'Conta ativada. Entre com seu e-mail e senha.' : 'Senha alterada. Entre com sua nova senha.');
      } else {
        await identity.requestEmail(purpose, { email });
        if (session.isCurrent(revision)) setSuccess('Se este e-mail estiver habilitado, você receberá um link para continuar.');
      }
    },
  });
  return {
    title, login, invitation, confirming, purpose, success, showPassword, destination,
    authenticated: !!snapshot.user,
    pending: mutation.isPending,
    error: mutation.error ? mutation.error instanceof ApiError && mutation.error.status === 401 && login ? 'E-mail ou senha inválidos.' : errorMessage(mutation.error) : '',
    notice: snapshot.notice,
    submit: (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); mutation.mutate(new FormData(event.currentTarget)); },
    togglePassword: () => setShowPassword((visible) => !visible),
    submitLabel: login ? 'Entrar' : invitation ? 'Aceitar convite' : confirming ? 'Salvar senha' : 'Enviar link',
  };
}
