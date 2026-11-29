export const units = { night: 'Diária', hour: 'Hora', person: 'Pessoa', booking: 'Reserva' };

export function formatRate(amountMinor: number, currency: string) {
  if (!Number.isSafeInteger(amountMinor)) return `${currency} · valor fora da precisão disponível`;
  const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency });
  const decimals = formatter.resolvedOptions().maximumFractionDigits ?? 0;
  const divisor = 10n ** BigInt(decimals);
  const minor = BigInt(amountMinor);
  const fraction = String(minor % divisor).padStart(decimals, '0');
  return formatter.formatToParts(minor / divisor)
    .map((part) => part.type === 'fraction' ? fraction : part.value).join('');
}
