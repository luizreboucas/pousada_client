import { expect, test } from '@playwright/test';

const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;
const tenant = process.env.E2E_TENANT_ID;
const property = process.env.E2E_PROPERTY_ID;

test('entra com a API real e consulta catálogo, agenda, reservas e configurações do piloto', async ({ page, isMobile }) => {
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

  const catalogPath = `/api/v1/tenants/${tenant}/properties/${property}/catalog`;
  const read = (section: string) => page.waitForResponse((res) =>
    new URL(res.url()).pathname === `${catalogPath}/${section}` && res.request().method() === 'GET');
  const categories = read('resource-types');
  if (isMobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
  await page.getByRole('link', { name: 'Catálogo', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Catálogo' })).toBeVisible();
  expect((await categories).ok()).toBeTruthy();
  for (const [section, name] of [['rates', 'Tarifas'], ['policies', 'Políticas'], ['media', 'Fotos']] as const) {
    const response = read(section);
    await page.getByRole('button', { name, exact: true }).click();
    const result = await response;
    expect(result.ok()).toBeTruthy();
    const payload = await result.json();
    expect(section === 'media' ? Array.isArray(payload.items) : Array.isArray(payload)).toBeTruthy();
    await expect(page.getByRole('region', { name })).toBeVisible();
  }
  const bookingsPath = `/api/v1/tenants/${tenant}/properties/${property}/bookings`;
  const agenda = page.waitForResponse((response) => new URL(response.url()).pathname === `${bookingsPath}/agenda`);
  if (isMobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
  await page.getByRole('link', { name: 'Agenda', exact: true }).click();
  expect((await agenda).ok()).toBeTruthy();
  await expect(page.getByRole('region', { name: 'Agenda semanal' })).toBeVisible();
  const bookingList = page.waitForResponse((response) => new URL(response.url()).pathname === bookingsPath);
  await page.getByRole('link', { name: 'Reservas e solicitações' }).click();
  expect((await bookingList).ok()).toBeTruthy();
  const settingsPath = `/api/v1/tenants/${tenant}`;
  const settingsRead = (endpoint: string) => page.waitForResponse((response) => new URL(response.url()).pathname === settingsPath + endpoint);
  const members = settingsRead('/members');
  if (isMobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
  await page.getByRole('link', { name: 'Configurações', exact: true }).click();
  expect((await members).ok()).toBeTruthy();
  const grants = settingsRead('/support-grants');
  await page.getByRole('button', { name: 'Suporte', exact: true }).click();
  expect((await grants).ok()).toBeTruthy();
  const readiness = settingsRead('/closure-readiness');
  await page.getByRole('link', { name: 'Privacidade e dados' }).click();
  expect((await readiness).ok()).toBeTruthy();
  await expect(page.getByRole('heading', { name: 'Encerramento da empresa' })).toBeVisible();
});
