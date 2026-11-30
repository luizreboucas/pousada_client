import { expect, test } from '@playwright/test';

const { E2E_EMAIL: email, E2E_PASSWORD: password, E2E_TENANT_ID: desktopTenant,
  E2E_PROPERTY_ID: desktopProperty, E2E_PILOT_OFFLINE: offline, VITE_API_BASE_URL: api,
  E2E_OFFLINE_MOBILE_TENANT_ID: mobileTenant, E2E_OFFLINE_MOBILE_PROPERTY_ID: mobileProperty } = process.env;

test('T013/T014 — prepara e testa o assistente em um tenant novo sem provedores', async ({ page, isMobile }) => {
  const tenant = isMobile ? mobileTenant : desktopTenant;
  const property = isMobile ? mobileProperty : desktopProperty;
  test.skip(offline !== 'isolated' || !api || !/^http:\/\/127\.0\.0\.1:\d+$/.test(api)
    || !email || !password || !tenant || !property || desktopTenant === mobileTenant,
  'Requer tenants novos do piloto sem provedores na API local e E2E_PILOT_OFFLINE=isolated.');

  const endpoint = (path: string, method: 'GET' | 'POST' | 'PUT' = 'GET') => page.waitForResponse((response) =>
    new URL(response.url()).pathname === `/api/v1/tenants/${tenant}${path}` && response.request().method() === method);

  await page.goto('/entrar');
  await page.getByLabel('E-mail').fill(email!);
  await page.getByLabel('Senha', { exact: true }).fill(password!);
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await page.getByRole('combobox', { name: 'Empresa', exact: true }).selectOption(tenant!);
  await page.getByRole('combobox', { name: 'Pousada', exact: true }).selectOption(property!);
  const conversations = endpoint('/conversations');
  const channels = endpoint('/channels');
  await page.getByRole('button', { name: 'Abrir pousada' }).click();
  for (const response of await Promise.all([conversations, channels])) {
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual([]);
  }
  await expect(page.getByRole('heading', { name: 'Caixa de entrada', exact: true })).toBeVisible();
  await expect(page.getByText('Nenhuma conversa', { exact: true })).toBeVisible();
  await expect(page.getByText('0 WhatsApp conectados', { exact: true })).toBeVisible();

  if (isMobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
  await page.getByRole('link', { name: 'Documentos', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Documentos' })).toBeVisible();
  await page.getByLabel('O que você quer encontrar?').fill('Qual é o horário de entrada?');
  const search = endpoint('/knowledge/search', 'POST');
  await page.getByRole('button', { name: 'Buscar trechos' }).click();
  const searchResult = await search;
  expect(searchResult.status()).toBe(200);
  expect(await searchResult.json()).toMatchObject({ status: 'index_unavailable', sources: [] });
  await expect(page.getByText('A busca nos documentos está indisponível. Tente novamente.')).toBeVisible();

  if (isMobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
  await page.getByRole('navigation', { name: 'Menu principal' }).getByRole('link', { name: 'Assistente', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Configuração inicial' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Testar resposta' })).toHaveCount(0);
  await page.getByLabel('Nome', { exact: true }).fill('Recepção de teste');
  await page.getByLabel('Tom', { exact: true }).fill('Cordial');
  await page.getByLabel('Apresentação', { exact: true }).fill('Sou o assistente da recepção.');
  const saving = endpoint('/agent', 'PUT');
  await page.getByRole('button', { name: 'Salvar', exact: true }).click();
  const saved = await saving;
  expect(saved.status()).toBe(200);
  expect(saved.request().postDataJSON()).toMatchObject({ expected_revision: 0 });
  const version = await saved.json();
  expect(version).toMatchObject({
    status: 'paused', active_version_id: null, latest_version: 1,
    current_version: { configuration: { assistant_name: 'Recepção de teste', model_profile_code: null } },
  });
  await expect(page.getByRole('heading', { name: 'Recepção de teste' })).toBeVisible();
  await page.getByLabel('Pergunta do hóspede').fill('Qual é o horário de entrada?');
  const simulation = endpoint('/agent/simulations', 'POST');
  await page.getByRole('button', { name: 'Testar resposta' }).click();
  const simulationResult = await simulation;
  expect(simulationResult.status()).toBe(200);
  expect(await simulationResult.json()).toMatchObject({
    mode: 'simulation', version_id: version.current_version.id, property_id: property,
    handoff_code: 'runtime_not_configured', answer: null, sources: [],
  });
  await expect(page.getByText('O modelo de IA ainda não está configurado para esta versão.')).toBeVisible();
  await expect(page.getByText('O assistente está pausado.', { exact: true })).toBeVisible();
});
