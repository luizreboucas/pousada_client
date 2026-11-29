import { expect, test } from '@playwright/test';
import { mockSession, openMenu, property, tenant, user } from './mock-session';

const base = `/api/v1/tenants/${tenant.id}`;
const receiptId = 'ae58fd15-882f-4e3b-8c78-c603c10e9123';
const jobId = '115b930f-e3eb-467a-9288-e23b3cc99942';
const operator = '56c1fc5e-e8d9-445d-8d29-02bcbdf95cc1';
const password = 'senha-de-teste';
const brand = { tenant_id: tenant.id, primary_color: '#1E5F91', accent_color: '#A85E31',
  surface_color: '#FFFFFF', palette_code: null, logo_file_id: null, version: 0 };

test('equipe, marca e suporte refletem o estado confirmado da empresa', async ({ page, isMobile }) => {
  await mockSession(page);
  let state = 'active';
  let transferred = false;
  let saved = { ...brand };
  let grant: object | undefined;
  await page.route('**/api/v1/**', async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    if (path === base + '/members') return route.fulfill({ json: [
      { id: 'member-1', user_id: 'member-1', role: 'attendant', status: state },
      { id: 'member-2', user_id: 'member-2', role: transferred ? 'owner' : 'manager', status: 'active' },
    ] });
    if (path === base + '/owner-transfer') {
      expect(req.postDataJSON()).toEqual({ membership_id: 'member-2' });
      transferred = true;
      return route.fulfill({ status: 204 });
    }
    if (path === base + '/context' && transferred) return route.fulfill({ json: {
      tenant_id: tenant.id, property_id: property.id, membership: { user_id: user.id, role: 'manager', status: 'active' },
      permissions: { read_team: true, manage_team: false, transfer_owner: false, manage_branding: true },
    } });
    if (path === base + '/closure-readiness' && transferred) {
      return route.fulfill({ status: 404, json: { code: 'not_found', message: 'Consulta indisponível.' } });
    }
    if (path === base + '/members/member-1') {
      expect(req.postDataJSON()).toEqual({ role: 'attendant', status: 'disabled' });
      state = 'disabled';
      return route.fulfill({ json: { id: 'member-1', user_id: 'member-1', role: 'attendant', status: state } });
    }
    if (path === base + '/invitations') return route.fulfill({ json: [] });
    if (path === base + '/branding' && req.method() === 'GET') return route.fulfill({ json: saved });
    if (path === base + '/branding' || path === base + '/branding/preview') {
      const body = req.postDataJSON();
      expect(body).toMatchObject({ expected_version: 0, primary_color: '#245C47' });
      const result = { ...brand, ...body, version: 1 };
      if (req.method() === 'PUT') saved = result;
      return route.fulfill({ json: result });
    }
    if (path === base + '/support-grants' && req.method() === 'GET') return route.fulfill({ json: { items: grant ? [grant] : [] } });
    if (path === base + '/support-grants') {
      expect(req.postDataJSON()).toMatchObject({
        property_id: property.id, operator_user_id: operator, scope: 'property_catalog', duration_minutes: 30,
      });
      grant = { id: 'grant-1', property_id: property.id, operator_user_id: operator,
        scope: 'property_catalog', status: 'active', expires_at: '2090-01-01T12:00:00Z', revoked_at: null };
      return route.fulfill({ status: 201, json: grant });
    }
    if (path === base + '/support-grants/grant-1/revoke') {
      grant = { ...grant, status: 'revoked', revoked_at: '2027-01-01T12:00:00Z' };
      return route.fulfill({ json: grant });
    }
    return route.fallback();
  });
  await openMenu(page, isMobile);
  await page.getByRole('link', { name: 'Configurações' }).click();
  await page.getByRole('button', { name: 'Editar vínculo Usuário member-1' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('combobox', { name: 'Situação do vínculo' }).selectOption('disabled');
  await dialog.getByRole('button', { name: 'Confirmar' }).click();
  await expect(page.getByText('Atendente · Desativado')).toBeVisible();

  await page.getByRole('button', { name: 'Marca', exact: true }).click();
  await page.getByRole('button', { name: 'Editar marca' }).click();
  await dialog.getByRole('textbox', { name: 'Cor principal' }).fill('#245C47');
  await dialog.getByRole('button', { name: 'Ver prévia' }).press('Enter');
  await expect(dialog.getByLabel('Prévia da marca')).toBeVisible();
  await dialog.getByRole('button', { name: 'Confirmar' }).click();
  await expect(page.getByText('Marca atualizada.')).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.style.getPropertyValue('--brand'))).toBe('#245C47');

  await page.getByRole('button', { name: 'Suporte', exact: true }).click();
  await expect(page.getByText('Nenhuma concessão registrada.')).toBeVisible();
  await page.getByRole('button', { name: 'Conceder acesso', exact: true }).click();
  await dialog.getByRole('textbox', { name: 'ID do operador de suporte' }).fill(operator);
  await dialog.getByRole('combobox', { name: 'Escopo autorizado' }).selectOption('property_catalog');
  await dialog.getByRole('button', { name: 'Conceder acesso' }).click();
  await expect(page.getByText('Catálogo · Ativa')).toBeVisible();
  await page.getByRole('button', { name: 'Revogar acesso', exact: true }).click();
  await dialog.getByRole('button', { name: 'Confirmar' }).click();
  await expect(page.getByText('Catálogo · Revogada')).toBeVisible();
  const privacy = await page.getByRole('link', { name: 'Privacidade e dados' }).getAttribute('href');
  await page.getByRole('button', { name: 'Equipe', exact: true }).click();
  await page.getByRole('button', { name: 'Transferir titularidade para Usuário member-2' }).click();
  await dialog.getByRole('checkbox').check();
  await dialog.getByRole('button', { name: 'Confirmar' }).click();
  await expect(page.getByRole('link', { name: 'Privacidade e dados' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Convidar membro' })).toHaveCount(0);
  await page.evaluate((url) => {
    history.pushState(null, '', url);
    dispatchEvent(new PopStateEvent('popstate'));
  }, privacy!);
  await expect(page.getByRole('alert')).toContainText('Consulta indisponível');
  await expect(page.getByRole('button', { name: 'Solicitar encerramento' })).toHaveCount(0);
});

test('exportação exige senha e encerramento tem recibo acessível durante a carência', async ({ page, isMobile }) => {
  await mockSession(page);
  let status = 'grace';
  await page.route('**/api/v1/**', async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    if (path === base + '/closure-readiness') return route.fulfill({ json: {
      reservations: { confirmed_bookings: true }, messages: { pending_messages: false }, agents: { running_simulations: false },
    } });
    if (path === base + '/exports/confirmations') {
      expect(req.postDataJSON()).toMatchObject({ password, purpose: 'request_confirmation' });
      return route.fulfill({ status: 201, json: { id: 'proof', token: 'token-temporario' } });
    }
    if (path === base + '/exports' || path === base + '/exports/' + jobId) {
      if (req.method() === 'POST') expect(req.postDataJSON()).toMatchObject({ confirmation_id: 'proof', confirmation_token: 'token-temporario' });
      return route.fulfill({ status: req.method() === 'POST' ? 201 : 200, json: { id: jobId, status: 'queued',
        deadline_at: '2027-01-01T00:00:00Z', overdue: false, expires_at: null } });
    }
    if (path === base + '/closures') {
      expect(req.postDataJSON()).toMatchObject({ password, human_reviewed: true });
      return route.fulfill({ status: 201, json: { id: receiptId, status, grace_until: '2027-01-01T00:00:00Z' } });
    }
    if (path === base + '/closures/' + receiptId + '/withdraw') {
      expect(req.postDataJSON()).toMatchObject({ password });
      status = 'withdrawn';
    }
    if (path.startsWith(base + '/closures/' + receiptId)) return route.fulfill({ json: { id: receiptId, status, grace_until: '2027-01-01T00:00:00Z' } });
    return route.fallback();
  });
  await openMenu(page, isMobile);
  await page.getByRole('link', { name: 'Configurações' }).click();
  await page.getByRole('link', { name: 'Privacidade e dados' }).click();
  await page.getByRole('button', { name: 'Solicitar exportação' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Senha atual').fill(password);
  await dialog.getByRole('button', { name: 'Confirmar com senha' }).click();
  await expect(page.getByText('Na fila')).toBeVisible();
  expect(page.url()).not.toContain('token-temporario');
  await page.getByRole('button', { name: 'Solicitar encerramento' }).click();
  await dialog.getByRole('checkbox').check();
  await dialog.getByLabel('Senha atual').fill(password);
  await dialog.getByRole('button', { name: 'Confirmar com senha' }).click();
  await expect(page.getByText('Em carência')).toBeVisible();
  expect(page.url()).toContain('encerramento=' + receiptId);
  await expect(page.getByRole('link', { name: 'Voltar' })).toHaveAttribute('href', '/contexto');
  await page.reload();
  await page.getByLabel('E-mail').fill('teste@example.test');
  await page.getByLabel('Senha', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await expect(page.getByText('Em carência')).toBeVisible();
  await page.getByRole('button', { name: 'Desistir do encerramento' }).click();
  await dialog.getByLabel('Senha atual').fill(password);
  await dialog.getByRole('button', { name: 'Confirmar com senha' }).click();
  await expect(page.getByText('Encerramento retirado')).toBeVisible();
});
