import { expect, it } from 'vitest';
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
