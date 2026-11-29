import { expect, test } from '@playwright/test';

const tenant = { id: 'tenant-test', name: 'Empresa de teste' };
const property = { id: 'property-test', name: 'Pousada de teste', tenant_id: tenant.id };
const user = { id: 'user-test', name: 'Pessoa de Teste', email: 'teste@example.test' };
const catalog = `/api/v1/tenants/${tenant.id}/properties/${property.id}/catalog`;

test('cria e arquiva categoria, preservando o rascunho em conflito com a API simulada', async ({ page, isMobile }) => {
  let category: { id: string; name: string; kind: string; pricing_mode: string; status: string; version: number; description: string } | undefined;
  await page.route('**/api/v1/**', async (route) => {
    const { pathname } = new URL(route.request().url());
    const method = route.request().method();
    if (pathname.endsWith('/auth/login')) return route.fulfill({ json: { user, expires_in: 3600, access_token: 'token-sintetico' } });
    if (pathname.endsWith('/auth/me')) return route.fulfill({ json: user });
    if (pathname.endsWith('/tenants')) return route.fulfill({ json: [tenant] });
    if (pathname.endsWith('/properties')) return route.fulfill({ json: [property] });
    if (pathname.endsWith('/context')) return route.fulfill({ json: {
      tenant_id: tenant.id, property_id: property.id,
      membership: { user_id: user.id, role: 'owner', status: 'active' },
      permissions: { manage_catalog: true, read_conversations: false },
    } });
    if (pathname === `${catalog}/resource-types` && method === 'POST') {
      const input = route.request().postDataJSON();
      expect(input).toMatchObject({ name: 'Chalés', kind: 'chalet', pricing_mode: 'quote', status: 'future', amenities: [] });
      category = { ...input, id: 'category-test', version: 1 };
      return route.fulfill({ status: 201, json: category });
    }
    if (pathname === `${catalog}/resource-types/category-test` && method === 'PUT' && category) {
      expect(route.request().postDataJSON()).toMatchObject({ name: 'Meu rascunho', expected_version: 1 });
      category = { ...category, name: 'Alterado no servidor', version: 2 };
      return route.fulfill({ status: 409, json: { code: 'catalog_conflict', message: 'Versão divergente.' } });
    }
    if (pathname === `${catalog}/resource-types/category-test` && method === 'DELETE' && category) {
      expect(route.request().postDataJSON()).toEqual({ expected_version: 2 });
      category = { ...category, status: 'archived', version: 3 };
      return route.fulfill({ status: 204 });
    }
    if (pathname === `${catalog}/resource-types`) return route.fulfill({ json: category ? [category] : [] });
    if (pathname.startsWith(catalog)) return route.fulfill({ json: [] });
    return route.fulfill({ status: 403, json: { code: 'forbidden', message: 'Indisponível na fixture.' } });
  });

  await page.goto('/entrar');
  await page.getByLabel('E-mail').fill(user.email);
  await page.getByLabel('Senha', { exact: true }).fill('senha-sintetica');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await page.getByRole('button', { name: 'Abrir pousada' }).click();
  if (isMobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
  await page.getByRole('link', { name: 'Catálogo', exact: true }).click();
  await page.getByRole('button', { name: 'Adicionar categoria' }).click();

  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Nome', { exact: true }).fill('Chalés');
  await dialog.getByRole('combobox', { name: 'Tipo', exact: true }).selectOption('chalet');
  await dialog.getByRole('combobox', { name: 'Preço', exact: true }).selectOption('quote');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  await expect(page.getByRole('cell', { name: 'Chalés', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Editar Chalés' }).click();
  await dialog.getByLabel('Nome', { exact: true }).fill('Meu rascunho');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  await expect(dialog.getByRole('alert')).toContainText('Feche e reabra este cadastro');
  await expect(dialog.getByLabel('Nome', { exact: true })).toHaveValue('Meu rascunho');
  await dialog.getByRole('button', { name: 'Cancelar' }).click();
  await expect(page.getByRole('cell', { name: 'Alterado no servidor', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Arquivar Alterado no servidor' }).click();
  await dialog.getByRole('button', { name: 'Arquivar', exact: true }).click();
  await expect(page.getByRole('cell', { name: 'Arquivado', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Editar Alterado no servidor' })).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});
