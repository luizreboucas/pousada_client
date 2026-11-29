import { expect, test } from '@playwright/test';

const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;
const tenant = process.env.E2E_TENANT_ID;
const property = process.env.E2E_PROPERTY_ID;

test('entra com a API real e consulta o catálogo da pousada selecionada', async ({ page, isMobile }) => {
  test.skip(!email || !password || !tenant || !property,
    'Configure E2E_EMAIL, E2E_PASSWORD, E2E_TENANT_ID e E2E_PROPERTY_ID para um ambiente de teste.');

  await page.goto('/entrar');
  await page.getByLabel('E-mail').fill(email!);
  await page.getByLabel('Senha', { exact: true }).fill(password!);
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await page.getByRole('combobox', { name: 'Empresa', exact: true }).selectOption(tenant!);
  await page.getByRole('combobox', { name: 'Pousada', exact: true }).selectOption(property!);
  await page.getByRole('button', { name: 'Abrir pousada' }).click();
  await expect(page).toHaveURL(/\/conversas$/);

  const response = page.waitForResponse((res) =>
    new URL(res.url()).pathname === `/api/v1/tenants/${tenant}/properties/${property}/catalog/resource-types`
      && res.request().method() === 'GET');
  if (isMobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
  await page.getByRole('link', { name: 'Catálogo', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Catálogo' })).toBeVisible();
  expect((await response).ok()).toBeTruthy();
  await expect(page.getByRole('region', { name: 'Categorias' })).toBeVisible();
});
