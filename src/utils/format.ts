export function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] ?? '').join('').toLocaleUpperCase('pt-BR');
}

export function formatTime(value: string | null | undefined, timezone = 'America/Fortaleza') {
  if (!value || Number.isNaN(Date.parse(value))) return '';
  return new Intl.DateTimeFormat('pt-BR', { timeZone: timezone, hour: '2-digit', minute: '2-digit' }).format(new Date(value));
}

export function formatDate(value: string | null | undefined, timezone = 'America/Fortaleza') {
  if (!value || Number.isNaN(Date.parse(value))) return '';
  return new Intl.DateTimeFormat('pt-BR', { timeZone: timezone, day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(value));
}

export const roleLabels = { owner: 'Proprietário', manager: 'Gestor', attendant: 'Atendente', finance: 'Financeiro' };
