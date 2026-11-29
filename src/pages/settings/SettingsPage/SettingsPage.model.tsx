import { useInfiniteQuery, useMutation, useQuery, type QueryKey } from '@tanstack/react-query';
import { useRef, useState, type FormEvent, type CSSProperties } from 'react';
import type { components } from '../../../api/contracts/generated';
import { ApiError, errorMessage, StaleContextError } from '../../../api/api-error';
import { useScope } from '../../../app/scope/scope';
import { useServices } from '../../../app/services';
import { useBlobImage } from '../../../hooks/useBlobImage';
import { roleLabels } from '../../../utils/format';
import { themeProperties } from '../../../utils/theme';

type S = components['schemas'];
type Tab = 'team' | 'brand' | 'support';
type Editor = { action: 'invite' | 'brand' | 'reset' | 'grant' } |
  { action: 'member' | 'transfer'; member: S['MembershipResponse'] } |
  { action: 'revokeInvite' | 'revokeGrant'; id: string; label: string };
const tabs = [{ id: 'team', label: 'Equipe' }, { id: 'brand', label: 'Marca' }, { id: 'support', label: 'Suporte' }] as const;
const roles = Object.entries(roleLabels).filter(([role]) => role !== 'owner');
const scopes: Record<S['SupportScope'], string> = {
  property_profile: 'Perfil da pousada', property_catalog: 'Catálogo', property_reservations: 'Reservas',
  property_knowledge: 'Conhecimento', property_channels: 'Canais', property_conversations: 'Conversas',
};
const supportStates: Record<S['SupportStatus'], string> = {
  active: 'Ativa', expired: 'Expirada', revoked: 'Revogada', operator_disabled: 'Operador desativado',
  invalidated: 'Invalidada', not_started: 'Ainda indisponível',
};
const titles = {
  invite: 'Convidar membro', member: 'Editar vínculo', transfer: 'Transferir titularidade', revokeInvite: 'Revogar convite',
  brand: 'Editar marca', reset: 'Restaurar marca', grant: 'Conceder acesso ao suporte', revokeGrant: 'Revogar acesso ao suporte',
};
const date = (value: string) => new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value));

function useOffsetList<Row>(
  key: QueryKey, enabled: boolean, load: (offset: number, signal: AbortSignal) => Promise<Row[]>, refetchInterval?: number,
) {
  return useInfiniteQuery({
    queryKey: key, enabled, initialPageParam: 0, refetchInterval,
    queryFn: ({ pageParam, signal }) => load(pageParam, signal),
    getNextPageParam: (page, _, offset) => page.length === 50 ? offset + page.length : undefined,
  });
}

export function useSettingsPage() {
  const scope = useScope();
  const { settings, tenancy, session, queryClient } = useServices();
  const tenant = scope.tenant.id;
  const permissions = scope.authorization.permissions;
  const role = scope.authorization.membership.role;
  const canSupport = role === 'owner' || role === 'manager';
  const visible = tabs.filter((tab) => tab.id === 'brand' || (tab.id === 'team' ? permissions.read_team : canSupport));
  const [choice, setChoice] = useState<Tab>(() => permissions.read_team ? 'team' : 'brand');
  const tab = visible.some((item) => item.id === choice) ? choice : 'brand';
  const [editor, setEditor] = useState<Editor | null>(null);
  const [notice, setNotice] = useState('');
  const [brandBase, setBrandBase] = useState<S['BrandingResponse'] | null>(null);
  const [sample, setSample] = useState<S['BrandingResponse'] | null>(null);
  const [localLogo, setLocalLogo] = useState<File>();
  const [sampleLogo, setSampleLogo] = useState<File>();
  const uploaded = useRef<{ file: File; id: string } | null>(null);
  const grantKey = useRef<{ fingerprint: string; key: string } | null>(null);
  const key = scope.queryKey;
  const members = useOffsetList([...key, 'settings', 'members'], tab === 'team' && permissions.read_team,
    (offset, signal) => settings.members(tenant, offset, signal));
  const invitations = useOffsetList([...key, 'settings', 'invitations'], tab === 'team' && permissions.manage_team,
    (offset, signal) => settings.invitations(tenant, offset, signal), 30000);
  const grants = useOffsetList([...key, 'settings', 'grants'], tab === 'support' && canSupport,
    async (offset, signal) => (await settings.grants(tenant, offset, signal)).items, 30000);
  const branding = useQuery({
    queryKey: [...key, 'branding'], queryFn: ({ signal }) => tenancy.branding(tenant, signal), enabled: tab === 'brand',
  });
  const logo = useQuery({
    queryKey: [...key, 'brand-logo', branding.data?.logo_file_id],
    queryFn: ({ signal }) => settings.logo(tenant, branding.data!.logo_file_id!, signal),
    enabled: tab === 'brand' && !!branding.data?.logo_file_id,
  });
  const currentLogo = useBlobImage(logo.data);
  const previewLogo = useBlobImage(sampleLogo ?? (sample?.logo_file_id ? logo.data : undefined));

  const brandInput = (form: FormData): S['BrandingInput'] => {
    const value = (name: string) => String(form.get(name) ?? '').trim() || null;
    return {
      expected_version: brandBase!.version, palette_code: value('palette_code') as S['BrandingInput']['palette_code'],
      primary_color: value('primary_color'), accent_color: value('accent_color'), surface_color: value('surface_color'),
      logo_file_id: form.has('remove_logo') ? null : brandBase!.logo_file_id,
    };
  };
  const preview = useMutation({
    mutationFn: (form: FormData) => settings.previewBrand(tenant, brandInput(form)),
    onSuccess: (result, form) => {
      if (session.isCurrent(scope.revision)) { setSample(result); setSampleLogo(form.has('remove_logo') ? undefined : localLogo); }
    },
  });
  const write = useMutation({
    mutationFn: async (form: FormData) => {
      if (!session.isCurrent(scope.revision)) throw new StaleContextError();
      const value = (name: string) => String(form.get(name) ?? '').trim();
      if (!editor) return '';
      switch (editor.action) {
        case 'invite': {
          if (!permissions.manage_team) break;
          await settings.invite(tenant, { email: value('email'), role: value('role') as S['MembershipRole'] });
          return 'Convite solicitado. Acompanhe o vínculo após o aceite.';
        }
        case 'member': {
          if (!permissions.manage_team) break;
          await settings.updateMember(tenant, editor.member.id, { role: value('role') as S['MembershipRole'], status: value('status') as S['MembershipStatus'] });
          return 'Vínculo atualizado.';
        }
        case 'transfer': {
          if (!permissions.transfer_owner) break;
          await settings.transferOwner(tenant, { membership_id: editor.member.id });
          return 'Titularidade transferida. Seu perfil será atualizado.';
        }
        case 'revokeInvite': {
          if (!permissions.manage_team) break;
          await settings.revokeInvite(tenant, editor.id);
          return 'Convite revogado.';
        }
        case 'brand': {
          if (!permissions.manage_branding || !brandBase) break;
          const body = brandInput(form);
          if (localLogo && !form.has('remove_logo')) {
            if (!permissions.manage_files) break;
            if (uploaded.current?.file !== localLogo) {
              const result = await settings.uploadLogo(tenant, localLogo);
              if (!session.isCurrent(scope.revision)) throw new StaleContextError();
              uploaded.current = { file: localLogo, id: result.id };
            }
            body.logo_file_id = uploaded.current.id;
          }
          await settings.saveBrand(tenant, body);
          return 'Marca atualizada.';
        }
        case 'reset': {
          if (!permissions.manage_branding || !brandBase) break;
          await settings.resetBrand(tenant, { expected_version: brandBase.version });
          return 'Marca restaurada.';
        }
        case 'grant': {
          if (!canSupport) break;
          const body = { property_id: scope.property.id, operator_user_id: value('operator'),
            scope: value('scope') as S['SupportScope'], duration_minutes: Number(value('duration')) };
          const fingerprint = JSON.stringify(body);
          if (grantKey.current?.fingerprint !== fingerprint) grantKey.current = { fingerprint, key: crypto.randomUUID() };
          await settings.grant(tenant, { ...body, client_request_key: grantKey.current.key });
          grantKey.current = null;
          return 'Concessão registrada.';
        }
        case 'revokeGrant': {
          if (!canSupport) break;
          await settings.revoke(tenant, editor.id);
          return 'Concessão revogada.';
        }
      }
      throw new ApiError(403, 'forbidden', 'Sem permissão para esta operação.');
    },
    onSuccess: async (message) => {
      if (!session.isCurrent(scope.revision)) return;
      setEditor(null);
      setNotice(message);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: [...key, 'settings'] }),
        queryClient.invalidateQueries({ queryKey: [...key, 'branding'] }),
        queryClient.invalidateQueries({ queryKey: [...key, 'authorization'] }),
      ]);
    },
    onError: (failure) => {
      if (failure instanceof ApiError && failure.status === 403 && session.isCurrent(scope.revision)) {
        void queryClient.invalidateQueries({ queryKey: [...key, 'authorization'] });
      }
      if (failure instanceof ApiError && failure.status === 409 && session.isCurrent(scope.revision)) {
        void queryClient.invalidateQueries({ queryKey: [...key, 'branding'] });
      }
    },
  });
  const open = (value: Editor) => {
    setEditor(value); setNotice(''); setSample(null); setLocalLogo(undefined); setSampleLogo(undefined);
    setBrandBase(branding.data ?? null); uploaded.current = null; preview.reset(); write.reset();
  };
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (write.isPending || preview.isPending) return;

    write.mutate(new FormData(event.currentTarget));
  };
  const canEdit = editor?.action === 'brand' || editor?.action === 'reset' ? permissions.manage_branding
    : editor?.action === 'transfer' ? permissions.transfer_owner
    : editor?.action === 'grant' || editor?.action === 'revokeGrant' ? canSupport : permissions.manage_team;
  const sampleStyle = sample ? Object.fromEntries(Object.entries(themeProperties(sample.primary_color, sample.accent_color, sample.surface_color))
    .map(([name, value]) => [`--${name}`, value])) as CSSProperties : undefined;
  return {
    tenantName: scope.tenant.name, propertyName: scope.property.name, privacy: role === 'owner' ? `/privacidade/${tenant}` : null,
    tabs: visible, tab, setTab: setChoice, members, invitations, grants, branding, logo, currentLogo, previewLogo, sampleStyle, sample, sampleLogo,
    canTeam: permissions.manage_team, canBrand: permissions.manage_branding, canFiles: permissions.manage_files, roles, scopes: Object.entries(scopes),
    memberRows: members.data?.pages.flat().map((member) => ({
      member, role: roleLabels[member.role], status: member.status === 'active' ? 'Ativo' : 'Desativado',
      label: member.user_id === scope.authorization.membership.user_id ? 'Você' : `Usuário ${member.user_id.slice(0, 8)}`,
      editable: permissions.manage_team && member.role !== 'owner',
      transferable: permissions.transfer_owner && member.role !== 'owner' && member.status === 'active',
    })) ?? [],
    invitationRows: invitations.data?.pages.flat().map((invitation) => {
      const active = !invitation.accepted_at && !invitation.revoked_at && Date.parse(invitation.expires_at) > invitations.dataUpdatedAt;
      return { invitation, active, role: roleLabels[invitation.role], expires: date(invitation.expires_at),
        status: invitation.accepted_at ? 'Aceito' : invitation.revoked_at ? 'Revogado' : active ? 'Aguardando aceite' : 'Expirado' };
    }) ?? [],
    grantRows: grants.data?.pages.flat().map((grant) => ({ grant, scope: scopes[grant.scope], status: supportStates[grant.status],
      expires: date(grant.expires_at), revocable: !grant.revoked_at && grant.status === 'active' })) ?? [],
    editor: canEdit ? editor : null, title: editor ? titles[editor.action] : '', brandBase, notice, open, save, close: () => setEditor(null),
    error: (write.error instanceof ApiError && write.error.status === 409 ? 'O estado do servidor mudou. Atualize os dados antes de salvar novamente.'
      : write.error ? errorMessage(write.error) : preview.error ? errorMessage(preview.error) : ''),
    pending: preview.isPending || write.isPending,
    chooseLogo: (file?: File) => { setLocalLogo(file); setSample(null); },
    inspect: (form: HTMLFormElement) => {
      if (!permissions.manage_branding || !brandBase || !form.reportValidity() || write.isPending || preview.isPending) return;
      setSample(null); preview.mutate(new FormData(form));
    },
  };
}
