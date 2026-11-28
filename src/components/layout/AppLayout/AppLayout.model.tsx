import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation, useNavigate } from 'react-router-dom';
import { useServices } from '../../../app/services';
import { useScope } from '../../../app/scope/scope';
import { useSession } from '../../../app/session/session.model';
import { useLogout } from '../../../api/identity/identity.model';
import { initials, roleLabels } from '../../../utils/format';
import { themeProperties } from '../../../utils/theme';

const navigation = [
  { to: '/conversas', label: 'Conversas', icon: 'chat' as const, group: 'operation' },
  { to: '/reservas', label: 'Reservas', icon: 'calendar' as const, group: 'operation' },
  { to: '/documentos', label: 'Documentos', icon: 'book' as const, group: 'knowledge' },
  { to: '/assistente', label: 'Assistente', icon: 'agent' as const, group: 'knowledge' },
];

export function useAppLayout() {
  const { tenancy, session } = useServices();
  const snapshot = useSession();
  const scope = useScope();
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useLogout();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const content = useRef<HTMLElement>(null);
  const brand = useQuery({ queryKey: [...scope.queryKey, 'branding'], queryFn: ({ signal }) => tenancy.branding(scope.tenant.id, signal), staleTime: 60_000 });
  useEffect(() => {
    // Versão zero é o padrão não personalizado do backend; a referência aprovada
    // define a identidade inicial. Personalizações salvas passam a governar as cores.
    const saved = brand.data && brand.data.version > 0 ? brand.data : null;
    const values = themeProperties(saved?.primary_color, saved?.accent_color, saved?.surface_color);
    for (const [key, value] of Object.entries(values)) document.documentElement.style.setProperty(`--${key}`, value);
    return () => { for (const key of Object.keys(values)) document.documentElement.style.removeProperty(`--${key}`); };
  }, [brand.data]);
  useEffect(() => { content.current?.focus({ preventScroll: true }); }, [location.pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const focusable = () => Array.from(sidebar.current?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)') ?? []);
    focusable()[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMobileOpen(false); menuButton.current?.focus(); }
      if (event.key === 'Tab') {
        const elements = focusable(), first = elements[0], last = elements.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);
  const items = navigation.filter((item) => item.to !== '/conversas' || scope.authorization.permissions.read_conversations);
  const title = navigation.find((item) => location.pathname.startsWith(item.to))?.label ?? 'Configurações';
  return {
    scope, items, title, collapsed, mobileOpen, menuButton, sidebar, content,
    userName: snapshot.user?.name ?? '',
    initials: initials(snapshot.user?.name ?? ''),
    role: roleLabels[scope.authorization.membership.role],
    inbox: location.pathname.startsWith('/conversas'),
    appClass: `app${collapsed ? ' collapsed' : ''}${mobileOpen ? ' mobile-open' : ''}`,
    toggleSidebar: () => setCollapsed((value) => !value),
    openMenu: () => setMobileOpen(true),
    closeMenu: () => { setMobileOpen(false); menuButton.current?.focus(); },
    navigate: () => setMobileOpen(false),
    changeContext: () => { session.clearContext(); navigate('/contexto', { replace: true }); },
    logout,
  };
}
