import { expect, it } from 'vitest';
import { formatRate } from '../../../utils/pricing';
import { catalogInput, editorFields, type CatalogRow } from './catalog-form';

it('preserva comodidades e vínculo existente quando edita um recurso', () => {
  const row: CatalogRow = {
    id: 'resource', tenant_id: 'tenant', property_id: 'property', version: 2,
    created_at: '2026-11-29T00:00:00Z', updated_at: '2026-11-29T00:00:00Z',
    name: 'Chalé', code: 'CHALE', description: '', resource_type_id: 'category',
    capacity: 1, guest_capacity: null, occupancy_basis: 'stay_date', allocation_mode: 'exclusive',
    status: 'available', amenities: [{ name: 'Wi-Fi', status: 'available' }],
  };
  const data = new FormData();
  for (const field of editorFields('resources', row, [], [])) data.set(field.name, field.value);

  expect(catalogInput('resources', data, row)).toMatchObject({
    kind: 'resources',
    body: { resource_type_id: 'category', guest_capacity: null, capacity: 1, amenities: row.amenities },
    reason: null,
  });
});

it('envia os três booleanos de um serviço e diferencia ausência de vínculo', () => {
  const data = new FormData();
  data.set('requires_schedule', 'on');
  expect(catalogInput('services', data, null)).toMatchObject({
    body: { inventory_resource_id: null, requires_human: false, requires_schedule: true, requires_advance_payment: false },
  });
});


it('envia tarifas com um único alvo e preserva datas de calendário e zero', () => {
  const data = new FormData();
  data.set('target', 'service_id:service');
  data.set('amount_minor', '0');
  data.set('price_unit', 'booking');
  data.set('currency', 'BRL');
  data.set('valid_from', '2027-01-01');
  data.set('status', 'published');

  expect(catalogInput('rates', data, null)).toEqual({
    kind: 'rates',
    body: {
      service_id: 'service', resource_type_id: null, amount_minor: 0, price_unit: 'booking',
      currency: 'BRL', valid_from: '2027-01-01', valid_until: null, status: 'published',
    },
  });
});

it('mantém a precisão de uma vigência salva ao editar a política', () => {
  const validFrom = '2027-01-01T12:30:00.123456Z';
  const row: CatalogRow = {
    id: 'policy', tenant_id: 'tenant', property_id: 'property', version: 7,
    created_at: '2026-11-29T00:00:00Z', updated_at: '2026-11-29T00:00:00Z',
    code: 'check-in', content: 'Chegada a partir das 14h.', status: 'draft',
    resource_type_id: null, resource_id: 'room', service_id: null,
    valid_from: validFrom, valid_until: null,
  };
  const data = new FormData();
  for (const field of editorFields('policies', row, [], [])) data.set(field.name, field.value);
  expect(catalogInput('policies', data, row)).toMatchObject({
    body: { valid_from: validFrom, valid_until: null, resource_id: 'room', service_id: null },
  });
});

it('formata moeda preservando centavos e sinaliza valores sem precisão', () => {
  expect(formatRate(15001, 'BRL')).toMatch(/^R\$\s*150,01$/);
  expect(formatRate(9007199254740991, 'BRL')).toMatch(/,91$/);
  expect(formatRate(1000, 'JPY')).not.toContain(',');
  expect(formatRate(Number.MAX_SAFE_INTEGER + 1, 'BRL')).toContain('fora da precisão');
});
