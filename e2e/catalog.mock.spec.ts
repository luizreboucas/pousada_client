import { expect, test, type Page } from '@playwright/test';

const tenant = { id: 'tenant-test', name: 'Empresa de teste' };
const property = { id: 'property-test', name: 'Pousada de teste', tenant_id: tenant.id };
const user = { id: 'user-test', name: 'Pessoa de Teste', email: 'teste@example.test' };
const catalog = `/api/v1/tenants/${tenant.id}/properties/${property.id}/catalog`;

async function mockCatalogAccess(page: Page) {
  await page.route('**/api/v1/**', async (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname.endsWith('/auth/login')) return route.fulfill({ json: { user, expires_in: 3600, access_token: 'token-sintetico' } });
    if (pathname.endsWith('/auth/me')) return route.fulfill({ json: user });
    if (pathname.endsWith('/tenants')) return route.fulfill({ json: [tenant] });
    if (pathname.endsWith('/properties')) return route.fulfill({ json: [property] });
    if (pathname.endsWith('/context')) return route.fulfill({ json: {
      tenant_id: tenant.id, property_id: property.id,
      membership: { user_id: user.id, role: 'owner', status: 'active' },
      permissions: { manage_catalog: true, manage_files: true, read_conversations: false },
    } });
    if (pathname.startsWith(catalog)) return route.fulfill({ json: [] });
    return route.fulfill({ status: 403, json: { code: 'forbidden', message: 'Indisponível na fixture.' } });
  });
}

async function openCatalog(page: Page, isMobile: boolean) {
  await page.goto('/entrar');
  await page.getByLabel('E-mail').fill(user.email);
  await page.getByLabel('Senha', { exact: true }).fill('senha-sintetica');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await page.getByRole('button', { name: 'Abrir pousada' }).click();
  if (isMobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
  await page.getByRole('link', { name: 'Catálogo', exact: true }).click();
}

test('cria e arquiva categoria, preservando o rascunho em conflito com a API simulada', async ({ page, isMobile }) => {
  let category: { id: string; name: string; kind: string; pricing_mode: string; status: string; version: number; description: string } | undefined;
  await mockCatalogAccess(page);
  await page.route(/\/catalog\/resource-types(?:[/?]|$)/, async (route) => {
    const { pathname } = new URL(route.request().url());
    const method = route.request().method();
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
    return route.fallback();
  });
  await openCatalog(page, isMobile);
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


test('cadastra tarifa, política e foto usando os contratos comerciais', async ({ page, isMobile }) => {
  await mockCatalogAccess(page);
  const category = { id: 'category-1', name: 'Chalés', status: 'available' };
  const stored: Record<string, unknown[]> = { rates: [], policies: [], media: [] };
  let uploads = 0;
  let associationAttempts = 0;
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aE1sAAAAASUVORK5CYII=', 'base64');

  await page.route('**/api/v1/**', async (route) => {
    const request = route.request();
    const { pathname } = new URL(request.url());
    if (pathname === `${catalog}/resource-types`) return route.fulfill({ json: [category] });
    if (pathname === `${catalog}/media/photo/content`) {
      expect(request.headers().authorization).toBe('Bearer token-sintetico');
      return route.fulfill({ status: 200, contentType: 'image/png', body: png });
    }
    if (pathname.endsWith('/files')) {
      uploads += 1;
      expect(request.headers()['content-type']).toContain('multipart/form-data');
      expect(request.postData()).toContain('commercial_media');
      return route.fulfill({ status: 201, json: { id: 'uploaded-file' } });
    }
    const section = pathname.slice(catalog.length + 1);
    if (!pathname.startsWith(catalog) || !Object.hasOwn(stored, section)) return route.fallback();
    if (request.method() === 'GET') {
      return route.fulfill({ json: section === 'media' ? { items: stored.media, next_offset: null } : stored[section] });
    }
    const body = request.postDataJSON();
    if (section === 'rates') expect(body).toMatchObject({
      resource_type_id: category.id, service_id: null, amount_minor: 15000, currency: 'BRL',
      price_unit: 'night', valid_from: '2027-01-01', valid_until: '2027-02-01', status: 'published',
    });
    if (section === 'policies') expect(body).toMatchObject({
      code: 'check-in', content: 'Chegada a partir das 14h.', resource_type_id: null, resource_id: null, service_id: null,
      valid_from: '2027-01-01T12:30:00.000Z',
    });
    if (section === 'media') {
      expect(body).toMatchObject({ file_id: 'uploaded-file', caption: 'Vista do chalé', is_illustrative: true });
      associationAttempts += 1;
      if (associationAttempts === 1) return route.fulfill({ status: 503, json: { code: 'catalog_media_unavailable', message: 'Envio indisponível. Tente de novo.' } });
    }
    const item = { ...body, id: section === 'media' ? 'photo' : section, version: 1 };
    stored[section].push(item);
    return route.fulfill({ status: 201, json: item });
  });

  await openCatalog(page, isMobile);
  const dialog = page.getByRole('dialog');
  await page.getByRole('button', { name: 'Tarifas', exact: true }).click();
  await page.getByRole('button', { name: 'Adicionar tarifa' }).click();
  await dialog.getByRole('spinbutton', { name: /Valor em unidades mínimas/ }).fill('15000');
  await dialog.getByRole('combobox', { name: 'Unidade', exact: true }).selectOption('night');
  await dialog.getByRole('combobox', { name: 'Aplica-se a' }).selectOption('resource_type_id:category-1');
  await dialog.getByRole('combobox', { name: 'Situação' }).selectOption('published');
  await dialog.locator('[name=valid_from]').fill('2027-01-01');
  await dialog.locator('[name=valid_until]').fill('2027-02-01');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  await expect(page.getByRole('cell', { name: /^R\$\s*150,00 · Diária$/ })).toBeVisible();

  await page.getByRole('button', { name: 'Políticas', exact: true }).click();
  await page.getByRole('button', { name: 'Adicionar política' }).click();
  await dialog.getByRole('textbox', { name: 'Código' }).fill('check-in');
  await dialog.getByRole('textbox', { name: 'Texto da política' }).fill('Chegada a partir das 14h.');
  await dialog.locator('[name=valid_from]').fill('2027-01-01T12:30');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  await expect(page.getByRole('cell', { name: 'check-in', exact: true })).toBeVisible();
  await page.getByText('Ler política', { exact: true }).click();
  await expect(page.getByText('Chegada a partir das 14h.')).toBeVisible();

  await page.getByRole('button', { name: 'Fotos', exact: true }).click();
  await page.getByRole('button', { name: 'Adicionar foto' }).click();
  await dialog.locator('input[type=file]').setInputFiles({ name: 'chale.png', mimeType: 'image/png', buffer: png });
  await dialog.getByRole('textbox', { name: 'Legenda' }).fill('Vista do chalé');
  await dialog.getByRole('checkbox', { name: 'Foto ilustrativa' }).check();
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  await expect(dialog.getByRole('alert')).toContainText('Tente de novo');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  await page.getByRole('button', { name: 'Ver foto Vista do chalé' }).click();
  const photo = page.getByRole('img', { name: 'Vista do chalé' });
  await expect(photo).toHaveAttribute('src', /^blob:/);
  await expect.poll(() => photo.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBe(1);
  expect(uploads).toBe(1);
  expect(associationAttempts).toBe(2);
});
