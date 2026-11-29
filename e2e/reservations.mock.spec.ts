import { expect, test } from '@playwright/test';
import { catalog, mockSession, openMenu, property, tenant } from './mock-session';

const scope = `/api/v1/tenants/${tenant.id}/properties/${property.id}`;
const bookings = scope + '/bookings';
const contact = { id: 'contact-1', display_name: 'Hóspede de teste', identities: [] };
const period = { basis: 'stay_date', start_date: '2027-01-01', end_date: '2027-01-08' };
const hash = 'a'.repeat(64);
const conditions = { human_reviewed: true, participant_reviewed: true, payment_requirement: 'none', review_reason: 'Conferido', policy_reviews: [] };
const part = { origin: 'quote', price_unit: 'booking', unit_amount_minor: 15000, billing_units: 1, reason: 'Cotação aceita' };
const resource = { id: 'room-1', name: 'Chalé 1', status: 'available', occupancy_basis: 'stay_date', basis: 'stay_date', capacity: 1 };
const terms = { terms_hash: hash, currency: 'BRL', total_minor: 15000, conditions };

test('conflito de bloqueio atualiza a agenda e mantém a orientação', async ({ page, isMobile }) => {
  await mockSession(page);
  let reads = 0;
  let conflicted = false;
  await page.route('**/bookings/**', async (route) => {
    const { pathname, searchParams } = new URL(route.request().url());
    if (pathname === bookings + '/agenda') {
      reads += 1;
      const start = searchParams.get('start_date')!;
      const current = { basis: 'stay_date', start_date: start, end_date: '2027-01-08' };
      return route.fulfill({ json: { resources: [{
        ...resource, segments: [{ period: current, free: conflicted ? 0 : 1 }],
        allocations: conflicted ? [{ id: 'block-2', kind: 'internal', effective_status: 'blocked', period: current }] : [],
      }], next_after_resource_id: null } });
    }
    if (pathname === bookings + '/blocks') {
      expect(route.request().postDataJSON()).toMatchObject({ resource_id: resource.id, reason: 'Limpeza', period: {
        basis: 'stay_date', start_date: '2027-01-01', end_date: '2027-01-02',
      } });
      conflicted = true;
      return route.fulfill({ status: 409, json: { code: 'capacity_conflict', message: 'Sem capacidade.' } });
    }
    return route.fallback();
  });
  await openMenu(page, isMobile);
  await page.getByRole('link', { name: 'Agenda' }).click();
  await page.locator('input[type=date]').fill('2027-01-01');
  await expect(page.getByText('Capacidade livre mínima 1').first()).toBeVisible();
  await page.getByRole('button', { name: 'Bloquear', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('textbox', { name: 'Motivo' }).fill('Limpeza');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  await expect(dialog.getByRole('alert')).toContainText('A agenda foi atualizada');
  await expect(dialog.getByRole('textbox', { name: 'Motivo' })).toHaveValue('Limpeza');
  await dialog.getByRole('button', { name: 'Cancelar' }).click();
  await expect(page.getByText('Capacidade livre mínima 0').first()).toBeVisible();
  expect(reads).toBeGreaterThanOrEqual(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test('prévia, criação e confirmação com 202 preservam a reserva se o envio falhar', async ({ page, isMobile }) => {
  await mockSession(page, true);
  let accepted = '';
  let bookingStatus = 'pending';
  let bookingCreated = false;
  let lostResponse = false;
  let createKey: string | undefined;
  const booking = () => ({
    id: 'booking-1', reference: 'RES-TESTE', contact_id: contact.id, status: bookingStatus,
    currency: 'BRL', total_minor: 15000, version: bookingStatus === 'confirmed' ? 2 : 1, terms,
    items: [{ id: 'item-1', resource_id: resource.id, service_id: null, description: resource.name, period, quantity: 1, party_size: null, parts: [part] }],
  });
  await page.route('**/api/v1/**', async (route) => {
    const { pathname } = new URL(route.request().url());
    const method = route.request().method();
    if (pathname.endsWith('/contacts')) return route.fulfill({ json: [contact] });
    if (pathname === catalog + '/resources') return route.fulfill({ json: [resource] });
    if (pathname === bookings + '/agenda') return route.fulfill({ json: { resources: [], next_after_resource_id: null } });
    if (pathname === bookings && method === 'GET') return route.fulfill({ json: { items: bookingCreated ? [booking()] : [], next_after_id: null } });
    if (pathname === bookings + '/preview') {
      expect(route.request().postDataJSON()).toMatchObject({ contact_id: contact.id, items: [{ resource_id: resource.id, period }] });
      return route.fulfill({ json: { terms, blockers: [], evaluated_at: '2026-11-29T00:00:00Z' } });
    }
    if (pathname === bookings && method === 'POST') {
      const body = route.request().postDataJSON();
      expect(body).toMatchObject({ contact_id: contact.id, items: [{ quantity: 1, parts: [part] }] });
      if (!lostResponse) {
        lostResponse = true;
        createKey = body.client_operation_key;
        return route.fulfill({ status: 503, json: { code: 'unavailable', message: 'Resultado incerto.' } });
      }
      expect(body.client_operation_key).toBe(createKey);
      accepted = 'create';
      return route.fulfill({ status: 202, json: { operation_id: 'operation-create' } });
    }
    if (pathname === bookings + '/booking-1/confirm') {
      const body = route.request().postDataJSON();
      expect(body).toMatchObject({
        expected_version: 1, expected_terms_hash: hash,
        acceptance: { kind: 'manual_record', reason: 'Confirmado por telefone.' },
      });
      expect(body.client_operation_key).not.toBe(createKey);
      accepted = 'confirm';
      return route.fulfill({ status: 202, json: { operation_id: 'operation-confirm' } });
    }
    if (pathname.startsWith(bookings + '/operations/')) {
      if (accepted === 'confirm') bookingStatus = 'confirmed';
      bookingCreated = true;
      return route.fulfill({ json: { logical_status: 'succeeded', effective_status: 'succeeded',
        current_event_id: 'event-' + accepted, accepted_result: { booking_id: 'booking-1' } } });
    }
    if (pathname === bookings + '/booking-1') return route.fulfill({ json: booking() });
    if (pathname === bookings + '/booking-1/communications') return route.fulfill({ json: {
      items: bookingStatus === 'confirmed' ? [{ id: 'send-1', delivery_status: 'failed', effective_preparation_status: 'queued' }] : [],
      next_after_id: null,
    } });
    return route.fallback();
  });

  await openMenu(page, isMobile);
  await page.getByRole('link', { name: 'Agenda' }).click();
  await page.getByRole('link', { name: 'Reservas e solicitações' }).click();
  await page.getByRole('button', { name: 'Criar reserva' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('combobox', { name: 'Contato', exact: true }).selectOption(contact.id);
  await dialog.getByRole('combobox', { name: 'Oferta', exact: true }).selectOption('resource:' + resource.id);
  await dialog.locator('[name=item-0-start]').fill(period.start_date);
  await dialog.locator('[name=item-0-end]').fill(period.end_date);
  await dialog.getByRole('spinbutton', { name: 'Valor em unidades mínimas' }).fill('15000');
  await dialog.getByRole('textbox', { name: 'Justificativa do preço e das unidades' }).fill(part.reason);
  await dialog.getByRole('button', { name: 'Consultar prévia' }).click();
  await expect(dialog.getByText(/Total da prévia/)).toBeVisible();
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  await expect(dialog.getByRole('alert')).toContainText('O resultado é incerto');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  await page.getByRole('button', { name: 'Confirmar reserva' }).click();
  await dialog.getByRole('textbox', { name: 'Evidência do aceite do hóspede' }).fill('Confirmado por telefone.');
  await dialog.getByRole('button', { name: 'Consultar prévia' }).click();
  await expect(dialog.getByText(/Total da prévia/)).toBeVisible();
  await dialog.getByRole('button', { name: 'Confirmar', exact: true }).click();
  const detail = page.getByRole('region', { name: 'Detalhes da reserva' });
  await expect(detail.getByText('Confirmada', { exact: true })).toBeVisible();
  await expect(detail.getByText(/A comunicação requer atenção/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});
