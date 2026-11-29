import type { Page } from '@playwright/test';

export const tenant = { id: 'f79700b0-337f-46b3-b471-82ffcd4aac3a', name: 'Empresa de teste' };
export const property = { id: '262e841a-08a4-4160-82be-ae548d48e9c0', name: 'Pousada de teste', tenant_id: tenant.id, timezone: 'America/Sao_Paulo' };
export const user = { id: 'user-test', name: 'Pessoa de Teste', email: 'teste@example.test' };
export const catalog = `/api/v1/tenants/${tenant.id}/properties/${property.id}/catalog`;

export async function mockSession(page: Page, readConversations = false) {
  await page.route('**/api/v1/**', async (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname.endsWith('/auth/login')) return route.fulfill({ json: { user, expires_in: 3600, access_token: 'token-sintetico' } });
    if (pathname.endsWith('/auth/me')) return route.fulfill({ json: user });
    if (pathname.endsWith('/tenants')) return route.fulfill({ json: [tenant] });
    if (pathname.endsWith('/properties')) return route.fulfill({ json: [property] });
    if (pathname.endsWith('/context')) return route.fulfill({ json: {
      tenant_id: tenant.id, property_id: property.id,
      membership: { user_id: user.id, role: 'owner', status: 'active' },
      permissions: { manage_catalog: true, manage_files: true, read_team: true, manage_team: true, transfer_owner: true, manage_branding: true, read_conversations: readConversations },
    } });
    if (pathname.startsWith(catalog)) return route.fulfill({ json: [] });
    return route.fulfill({ status: 403, json: { code: 'forbidden', message: 'Indisponível na fixture.' } });
  });
}

export async function openMenu(page: Page, isMobile: boolean) {
  await page.goto('/entrar');
  await page.getByLabel('E-mail').fill(user.email);
  await page.getByLabel('Senha', { exact: true }).fill('senha-sintetica');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await page.getByRole('button', { name: 'Abrir pousada' }).click();
  if (isMobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
}
