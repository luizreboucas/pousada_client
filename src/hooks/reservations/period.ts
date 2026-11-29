import type { PeriodInput } from '../../api/reservations/reservations.api';
import type { components } from '../../api/contracts/generated';

type S = components['schemas'];
type Period = S['StayInput'] | S['TimePeriodResponse'];

export function dateInZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(date);
  return ['year', 'month', 'day'].map((key) => parts.find((part) => part.type === key)?.value).join('-');
}

export function shiftDate(date: string, days: number) {
  const value = new Date(`${date}T12:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

export function zonedInput(iso: string, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    second: '2-digit', hourCycle: 'h23', timeZoneName: 'longOffset',
  }).formatToParts(new Date(iso));
  const part = (key: string) => parts.find((entry) => entry.type === key)?.value ?? '';
  const fraction = iso.match(/\.\d+/)?.[0] ?? '';
  return `${part('year')}-${part('month')}-${part('day')}T${part('hour')}:${part('minute')}:${part('second')}${fraction}${part('timeZoneName').replace('GMT', '') || '+00:00'}`;
}

export function readPeriod(basis: S['OccupancyBasis'], start: string, end: string): PeriodInput {
  const pattern = basis === 'stay_date' ? /^\d{4}-\d{2}-\d{2}$/ : /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,6})?)?[+-]\d{2}:\d{2}$/;
  if (!pattern.test(start) || !pattern.test(end)) throw new Error(
    basis === 'stay_date' ? 'Informe as datas de início e fim.' : 'Informe início e fim no formato AAAA-MM-DDTHH:MM-03:00, com o offset local da pousada.',
  );
  if (!(Date.parse(start) < Date.parse(end))) throw new Error('O fim deve ser posterior ao início.');
  return basis === 'stay_date' ? { basis, start_date: start, end_date: end } : { basis, start_local: start, end_local: end };
}

export function periodFields(period: Period | null, timezone: string) {
  if (!period) return null;
  if ('start_date' in period) return { basis: 'stay_date' as const, start: period.start_date, end: period.end_date };
  return { basis: 'time_slot' as const, start: zonedInput(period.start_at, timezone), end: zonedInput(period.end_at, timezone) };
}

export function periodLabel(period: Period | null, timezone: string) {
  const fields = periodFields(period, timezone);
  if (!fields) return '';
  return `${fields.start.replace('T', ' ')} até ${fields.end.replace('T', ' ')}`;
}
