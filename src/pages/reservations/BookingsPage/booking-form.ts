import type { components } from '../../../api/contracts/generated';
import { periodFields, readPeriod } from '../../../hooks/reservations/period';

type S = components['schemas'];
export type Booking = S['BookingResponse'];
export type Request = S['RequestResponse'];
export type Draft = { mode: 'create' | 'amend' | 'confirm'; booking?: Booking; request?: Request };
export type AllocationOption = Pick<S['ResourceResponse'], 'id' | 'name' | 'occupancy_basis' | 'status'>;
export type ServiceOption = Pick<S['ServiceResponse'], 'id' | 'name' | 'requires_schedule' | 'inventory_resource_id' | 'status'>;
export type Item = {
  key: number; target: string; basis: S['OccupancyBasis'] | ''; start: string; end: string;
  quantity: number; partySize: number | null; parts: (Partial<S['PricePartInput']> & { key: number })[];
};

export function initialItems(booking: Booking | undefined, timezone: string): Item[] {
  return booking?.items.map((item, index) => {
    const period = periodFields(item.period, timezone);
    return {
      key: index, target: item.resource_id ? `resource:${item.resource_id}` : `service:${item.service_id}`,
      basis: period?.basis ?? '', start: period?.start ?? '', end: period?.end ?? '',
      quantity: item.quantity, partySize: item.party_size, parts: item.parts.map((part, key) => ({ ...part, key })),
    };
  }) ?? [{ key: 0, target: '', basis: '', start: '', end: '', quantity: 1, partySize: null, parts: [{ key: 0 }] }];
}

export function parseBooking(form: FormData, items: Item[], draft: Draft): S['BookingData'] {
  const value = (name: string) => String(form.get(name) ?? '').trim();
  const nullable = (name: string) => value(name) || null;
  const integer = (name: string, min: number, max = Number.MAX_SAFE_INTEGER) => {
    const result = Number(value(name));
    if (!value(name) || !Number.isSafeInteger(result) || result < min || result > max) {
      throw new Error('Informe valores inteiros dentro dos limites dos campos.');
    }
    return result;
  };
  const booking = draft.booking;
  const contact_id = booking?.contact_id ?? draft.request?.contact_id ?? value('contact');
  if (!contact_id) throw new Error('Selecione o contato da reserva.');
  const conditions: S['ConditionsInput'] = {
    human_reviewed: form.has('human_reviewed'), participant_reviewed: form.has('participant_reviewed'),
    payment_requirement: value('payment_requirement') as S['PaymentRequirement'], review_reason: value('review_reason'),
    policy_reviews: form.getAll('policy_review').map((entry) => {
      const [id, version] = String(entry).split(':');
      if (!id || !version) throw new Error('Revise as versões das políticas selecionadas.');
      return { id, version: Number(version) };
    }),
  };
  const currency = draft.mode === 'confirm' ? booking!.currency : value('currency');
  if (!/^[A-Z]{3}$/.test(currency)) throw new Error('Informe a moeda com três letras maiúsculas.');
  return {
    contact_id, conversation_id: booking?.conversation_id ?? draft.request?.conversation_id ?? null,
    reservation_request_id: booking?.reservation_request_id ?? draft.request?.id ?? null, currency, conditions,
    items: items.map((item) => {
      if (draft.mode === 'confirm') {
        const saved = booking!.items[item.key];
        if (!saved) throw new Error('O item da reserva não está disponível.');
        return {
          resource_id: saved.resource_id, service_id: saved.service_id,
          period: item.basis ? readPeriod(item.basis, item.start, item.end) : null,
          quantity: saved.quantity, party_size: saved.party_size, parts: saved.parts,
        };
      }
      const prefix = `item-${item.key}-`;
      const [type, id] = item.target.split(':');
      if (!id || (type !== 'resource' && type !== 'service')) throw new Error('Selecione uma oferta para cada item.');
      return {
        resource_id: type === 'resource' ? id : null, service_id: type === 'service' ? id : null,
        period: item.basis ? readPeriod(item.basis, value(prefix + 'start'), value(prefix + 'end')) : null,
        quantity: integer(prefix + 'quantity', 1, 2147483647),
        party_size: value(prefix + 'party') ? integer(prefix + 'party', 1, 2147483647) : null,
        parts: item.parts.map((part) => {
          const key = `${prefix}part-${part.key}-`;
          const origin = value(key + 'origin') as S['PriceOrigin'];
          const [rateId, version] = value(key + 'rate').split(':');
          const quote = value(key + 'quote');
          if (origin === 'fixed' && (!rateId || !version)) throw new Error('Selecione a tarifa publicada usada em cada parcela.');
          if (quote && !Number.isFinite(Date.parse(`${quote}Z`))) throw new Error('Informe a validade UTC da cotação.');
          return {
            origin, price_unit: value(key + 'unit') as S['PriceUnit'],
            unit_amount_minor: integer(key + 'amount', 0), billing_units: integer(key + 'billing', 1),
            reason: value(key + 'reason'),
            rate_rule_id: origin === 'fixed' ? rateId : null, rate_version: origin === 'fixed' ? Number(version) : null,
            start_date: origin === 'fixed' ? nullable(key + 'from') : null,
            end_date: origin === 'fixed' ? nullable(key + 'until') : null,
            quote_valid_until: origin === 'quote' && quote ? new Date(`${quote}Z`).toISOString() : null,
          };
        }),
      };
    }),
  };
}

const operationErrors: Record<string, string> = {
  capacity_conflict: 'A capacidade mudou. A agenda foi atualizada. Revise o período e a quantidade.',
  stale_version: 'O registro mudou. Abra a versão atual para revisar os dados.',
  terms_changed: 'Os termos mudaram. Faça uma nova prévia e registre um novo aceite.',
  confirmation_requirements_missing: 'Revise participantes, condições e políticas antes de confirmar.',
  payment_verification_unavailable: 'O pagamento exigido ainda não pode ser verificado.',
  invalid_acceptance: 'O aceite informado não atende às condições da reserva.',
  ineligible_offer: 'A oferta está indisponível para esta reserva. Revise o catálogo e o período.',
};
export const explainOperationError = (code: string) => operationErrors[code] ?? `Revise a operação. Referência: ${code}.`;

export function operationPending(operation: S['OperationStatus'] | undefined) {
  return !operation || (operation.logical_status === 'accepted' && operation.effective_status !== 'failed');
}
