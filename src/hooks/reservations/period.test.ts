import { expect, it } from 'vitest';
import { dateInZone, periodFields, readPeriod, shiftDate, zonedInput } from './period';

it('mantém datas de estadia e interpreta a data inicial no fuso da pousada', () => {
  expect(dateInZone(new Date('2027-01-01T01:00:00Z'), 'America/Sao_Paulo')).toBe('2026-12-31');
  expect(shiftDate('2026-12-31', 7)).toBe('2027-01-07');
  expect(readPeriod('stay_date', '2027-01-01', '2027-01-08')).toEqual({
    basis: 'stay_date', start_date: '2027-01-01', end_date: '2027-01-08',
  });
});

it('mantém o offset que desambigua a hora local e rejeita horários sem offset', () => {
  expect(zonedInput('2026-11-01T05:30:00Z', 'America/New_York')).toBe('2026-11-01T01:30:00-04:00');
  expect(zonedInput('2026-11-01T06:30:00Z', 'America/New_York')).toBe('2026-11-01T01:30:00-05:00');
  const fields = periodFields({ basis: 'time_slot', start_at: '2026-11-01T05:30:00Z', end_at: '2026-11-01T06:30:00Z' }, 'America/New_York')!;
  expect(readPeriod(fields.basis, fields.start, fields.end)).toEqual({
    basis: 'time_slot', start_local: '2026-11-01T01:30:00-04:00', end_local: '2026-11-01T01:30:00-05:00',
  });
  expect(() => readPeriod('time_slot', '2026-11-01T01:30', '2026-11-01T02:30')).toThrow('offset');
});
