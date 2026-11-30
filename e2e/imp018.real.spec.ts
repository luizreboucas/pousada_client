import { execFile, spawn, type ChildProcess } from 'node:child_process';
import { promisify } from 'node:util';
import { expect, test, type Page } from '@playwright/test';

const run = promisify(execFile);
const { E2E_EMAIL: owner, E2E_PASSWORD: password, E2E_TENANT_ID: tenant, E2E_PROPERTY_ID: property,
  E2E_SECOND_PROPERTY: sibling, E2E_OTHER_TENANT: other, E2E_CONTACT: contact, E2E_OPERATOR_EMAIL: operator,
  E2E_OPERATOR_ID: operatorId, E2E_WORKER_PYTHON: python, E2E_BACKEND_DIR: backend, VITE_API_BASE_URL: api,
} = process.env;
const enabled = process.env.E2E_IMP018 === 'isolated' && api === 'http://127.0.0.1:8179'
  && Boolean(owner?.startsWith('imp018-') && password && tenant && property && sibling && other && contact && operator && operatorId && python && backend);
const root = `/api/v1/tenants/${tenant}`;
const catalog = `${root}/properties/${property}/catalog`;
const bookings = `${root}/properties/${property}/bookings`;

test.describe.configure({ mode: 'serial' });
test.use({ actionTimeout: 15000 });
test.skip(!enabled, 'Requer a fixture isolada da IMP-018 e o worker local.');

async function call(path: string, token?: string, method = 'GET', body?: unknown) {
  return fetch(api + path, {
    method,
    headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function login(email: string) {
  const response = await call('/api/v1/auth/login', undefined, 'POST', { email, password });
  expect(response.status).toBe(200);
  return (await response.json()).access_token as string;
}

const linux = ['-d', 'Ubuntu-24.04', '--cd', backend!, '--'];
let workerProcess: ChildProcess | undefined;
let linuxPid: string | undefined;
async function worker() {
  if (workerProcess) {
    expect(workerProcess.exitCode).toBeNull();
    return;
  }
  if (process.platform === 'win32') {
    const marker = '/tmp/imp018-worker-' + crypto.randomUUID();
    const bootstrap = 'import os,runpy,sys; from pathlib import Path; p=Path(sys.argv.pop()); p.write_text(str(os.getpid())); runpy.run_module("pousada.worker", run_name="__main__")';
    workerProcess = spawn('wsl.exe', [...linux, python!, '-c', bootstrap, marker], { stdio: 'ignore', windowsHide: true });
    await expect.poll(async () => {
      const result = await run('wsl.exe', [...linux, 'cat', marker]).catch(() => null);
      linuxPid = result?.stdout.trim();
      return linuxPid;
    }, { timeout: 15000 }).toMatch(/^\d+$/);
  } else {
    workerProcess = spawn(python!, ['-m', 'pousada.worker'], { cwd: backend, stdio: 'ignore' });
  }
}

test.afterAll(async () => {
  if (!workerProcess || workerProcess.exitCode !== null) return;
  const ended = new Promise<void>((resolve) => workerProcess!.once('exit', () => resolve()));
  if (linuxPid) await run('wsl.exe', [...linux, 'kill', '-TERM', linuxPid]);
  else workerProcess.kill('SIGTERM');
  await ended;
});

async function operationResult(id: string, token: string) {
  let current;
  await expect.poll(async () => {
    current = await (await call(`${bookings}/operations/${id}`, token)).json();
    return current.logical_status;
  }, { timeout: 25000 }).not.toBe('accepted');
  return current!;
}

async function loginBrowser(page: Page) {
  await page.goto('/entrar');
  await page.getByLabel('E-mail').fill(owner!);
  await page.getByLabel('Senha', { exact: true }).fill(password!);
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await page.getByRole('combobox', { name: 'Pousada', exact: true }).selectOption(property!);
  await page.getByRole('button', { name: 'Abrir pousada' }).click();
  await expect(page.getByRole('navigation', { name: 'Menu principal' })).toBeAttached();
}

async function nav(page: Page, isMobile: boolean, name: string) {
  if (isMobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
  await page.getByRole('link', { name, exact: true }).click();
}

function responseFor(page: Page, path: string, method: string) {
  return page.waitForResponse((response) => new URL(response.url()).pathname === path && response.request().method() === method, { timeout: 15000 });
}

const iso = (offset: number) => new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAE0lEQVR4nGNkaGDACpiwCw9WCQBqCACQJ5at+QAAAABJRU5ErkJggg==', 'base64');

test('T001/T002/T006 — grava catálogo, bloqueio e reserva; worker recupera fila e disputa última unidade', async ({ page, isMobile }, info) => {
  test.setTimeout(180000);
  const token = await login(owner!);
  const otherToken = await login(operator!);
  expect((await call(`${root}/properties`, otherToken)).ok).toBe(false);
  await loginBrowser(page);
  await nav(page, isMobile, 'Catálogo');
  const dialog = page.getByRole('dialog');
  const label = `IMP-018 ${info.project.name} ${Date.now()}`;
  await page.getByRole('button', { name: 'Adicionar categoria' }).click();
  await dialog.getByLabel('Nome', { exact: true }).fill(label);
  await dialog.getByRole('combobox', { name: 'Tipo', exact: true }).selectOption('chalet');
  await dialog.getByRole('combobox', { name: 'Preço', exact: true }).selectOption('quote');
  await dialog.getByRole('combobox', { name: 'Situação', exact: true }).selectOption('available');
  const categoryWrite = responseFor(page, catalog + '/resource-types', 'POST');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  expect((await categoryWrite).status()).toBe(201);
  const category = await (await categoryWrite).json();

  await page.getByRole('button', { name: 'Recursos', exact: true }).click();
  await page.getByRole('button', { name: 'Adicionar recurso' }).click();
  await dialog.getByLabel('Nome', { exact: true }).fill(label);
  await dialog.getByLabel('Código', { exact: true }).fill(`r-${Date.now()}`);
  await dialog.getByRole('combobox', { name: 'Período', exact: true }).selectOption('stay_date');
  await dialog.getByRole('combobox', { name: 'Alocação', exact: true }).selectOption('exclusive');
  await dialog.getByRole('combobox', { name: 'Situação', exact: true }).selectOption('available');
  await dialog.getByRole('combobox', { name: 'Categoria', exact: true }).selectOption(category.id);
  await dialog.getByLabel('Capacidade de hóspedes', { exact: true }).fill('2');
  const resourceWrite = responseFor(page, catalog + '/resources', 'POST');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  expect((await resourceWrite).status()).toBe(201);
  const resource = await (await resourceWrite).json();
  const siblingList = await (await call(`${root}/properties/${sibling}/catalog/resources`, token)).json();
  expect(siblingList.some((entry: { id: string }) => entry.id === resource.id)).toBe(false);
  await expect(page.getByRole('cell', { name: label, exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Tarifas', exact: true }).click();
  await page.getByRole('button', { name: 'Adicionar tarifa' }).click();
  await dialog.getByRole('spinbutton', { name: /Valor em unidades mínimas/ }).fill('15000');
  await dialog.getByRole('combobox', { name: 'Unidade', exact: true }).selectOption('night');
  await dialog.getByRole('combobox', { name: 'Aplica-se a' }).selectOption('resource_type_id:' + category.id);
  const rate = responseFor(page, catalog + '/rates', 'POST');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  expect((await rate).status()).toBe(201);

  await page.getByRole('button', { name: 'Políticas', exact: true }).click();
  await page.getByRole('button', { name: 'Adicionar política' }).click();
  await dialog.getByLabel('Código').fill('p-' + Date.now());
  await dialog.getByLabel('Texto da política').fill('Política fictícia de chegada');
  const policy = responseFor(page, catalog + '/policies', 'POST');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  expect((await policy).status()).toBe(201);

  await page.getByRole('button', { name: 'Fotos', exact: true }).click();
  await page.getByRole('button', { name: 'Adicionar foto' }).click();
  await dialog.locator('input[type=file]').setInputFiles({ name: 'chale.png', mimeType: 'image/png', buffer: png });
  await dialog.getByLabel('Legenda').fill(label);
  const media = responseFor(page, catalog + '/media', 'POST');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  expect((await media).status()).toBe(201);
  await page.getByRole('button', { name: `Ver foto ${label}` }).click();
  await expect(page.getByRole('img', { name: label })).toHaveAttribute('src', /^blob:/);

  await nav(page, isMobile, 'Agenda');
  await page.locator('input[type=date]').fill(iso(30));
  const resourceRow = page.getByRole('row').filter({ has: page.getByRole('rowheader', { name: new RegExp(label) }) });
  await resourceRow.getByRole('button', { name: 'Bloquear', exact: true }).click();
  await dialog.getByRole('textbox', { name: 'Motivo' }).fill('Limpeza fictícia');
  const blockWrite = responseFor(page, bookings + '/blocks', 'POST');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  expect((await blockWrite).status()).toBe(201);
  const block = await (await blockWrite).json();
  await expect(resourceRow.getByText('Bloqueio interno · Bloqueado')).toBeVisible();
  await resourceRow.getByRole('button', { name: 'Editar', exact: true }).click();
  await dialog.getByRole('textbox', { name: 'Motivo' }).fill('Limpeza fictícia revisada');
  const editedBlock = responseFor(page, `${bookings}/blocks/${block.id}`, 'PUT');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  expect((await editedBlock).status()).toBe(200);
  await expect(dialog).toBeHidden();
  await resourceRow.getByRole('button', { name: 'Liberar', exact: true }).click();
  const released = responseFor(page, `${bookings}/blocks/${block.id}/release`, 'POST');
  await dialog.getByRole('button', { name: 'Liberar', exact: true }).click();
  expect((await released).status()).toBe(200);

  await page.getByRole('link', { name: 'Reservas e solicitações' }).click();
  await page.getByRole('button', { name: 'Solicitações', exact: true }).click();
  await page.getByRole('button', { name: 'Abrir solicitação' }).click();
  await dialog.getByRole('combobox', { name: 'Contato', exact: true }).selectOption(contact!);
  await dialog.getByLabel('Observações').fill(label);
  const requestWrite = responseFor(page, bookings + '/requests', 'POST');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  const accepted = await (await requestWrite).json();
  expect((await requestWrite).status()).toBe(202);
  await expect(page.getByText(/Aguardando processamento/)).toBeVisible();
  const unprocessed = await (await call(`${bookings}/operations/${accepted.operation_id}`, token)).json();
  expect(unprocessed.logical_status).toBe('accepted');
  await worker();
  const requestRow = page.getByRole('listitem').filter({ hasText: label });
  await expect(requestRow).toBeVisible({ timeout: 25000 });
  await requestRow.getByRole('button', { name: 'Criar reserva' }).click();

  await dialog.getByRole('combobox', { name: 'Oferta', exact: true }).selectOption('resource:' + resource.id);
  await dialog.locator('[name=item-0-start]').fill(iso(30));
  await dialog.locator('[name=item-0-end]').fill(iso(31));
  await dialog.getByRole('spinbutton', { name: 'Participantes', exact: true }).fill('2');
  await dialog.getByLabel('Valor em unidades mínimas').fill('15000');
  await dialog.getByLabel('Justificativa do preço e das unidades').fill('Cotação fictícia revisada');
  await dialog.getByLabel('Revisei a proposta').check();
  await dialog.getByLabel('Revisei os participantes').check();
  await dialog.getByRole('combobox', { name: 'Exigência de pagamento' }).selectOption('none');
  await dialog.getByLabel('Motivo da revisão').fill('Conferência manual do piloto');
  await dialog.getByRole('button', { name: 'Consultar prévia' }).click();
  await expect(dialog.getByText(/Total da prévia/)).toBeVisible();
  const creation = responseFor(page, bookings, 'POST');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  expect((await creation).status()).toBe(202);
  await worker();
  const created = await (await creation).json();
  const first = await operationResult(created.operation_id, token);
  expect(first.logical_status).toBe('succeeded');
  const bookingId = first.accepted_result.booking_id;
  const proposal = (await creation).request().postDataJSON();
  const competitor = { ...proposal, reservation_request_id: null, client_operation_key: crypto.randomUUID() };
  const competingWrite = await call(bookings, token, 'POST', competitor);
  expect(competingWrite.status).toBe(202);
  const competingOp = await competingWrite.json();
  await worker();
  const competing = await operationResult(competingOp.operation_id, token);
  expect(competing.logical_status).toBe('succeeded');
  const competingId = competing.accepted_result.booking_id;
  const { client_operation_key: unused, ...previewBody } = competitor;
  void unused;
  const alternative = await (await call(bookings + '/preview', token, 'POST', previewBody)).json();
  expect(alternative.blockers).toEqual([]);

  await page.getByRole('button', { name: 'Alterar reserva' }).click();
  await dialog.getByLabel('Valor em unidades mínimas').fill('16000');
  await dialog.getByRole('button', { name: 'Consultar prévia' }).click();
  await expect(dialog.getByText(/Total da prévia/)).toContainText('160,00');
  const amendment = responseFor(page, `${bookings}/${bookingId}`, 'PUT');
  await dialog.getByRole('button', { name: 'Salvar' }).click();
  expect((await amendment).status()).toBe(202);
  expect((await operationResult((await (await amendment).json()).operation_id, token)).logical_status).toBe('succeeded');
  await expect(page.getByRole('region', { name: 'Detalhes da reserva' }).getByText(/Total.*160,00/)).toBeVisible();

  await page.getByRole('button', { name: 'Confirmar reserva' }).click();
  await dialog.getByLabel('Evidência do aceite do hóspede').fill('Aceite fictício registrado pela equipe');
  await dialog.getByRole('button', { name: 'Consultar prévia' }).click();
  await expect(dialog.getByText(/Total da prévia/)).toBeVisible();
  const confirmation = responseFor(page, `${bookings}/${bookingId}/confirm`, 'POST');
  await dialog.getByRole('button', { name: 'Confirmar', exact: true }).click();
  expect((await confirmation).status()).toBe(202);
  await worker();
  const detail = page.getByRole('region', { name: 'Detalhes da reserva' });
  await expect(detail.getByText('Confirmada', { exact: true })).toBeVisible({ timeout: 25000 });
  await expect(detail.getByText(/A comunicação requer atenção/).first()).toBeVisible({ timeout: 25000 });

  const contested = await call(`${bookings}/${competingId}/confirm`, token, 'POST', {
    client_operation_key: crypto.randomUUID(), expected_version: 1, expected_terms_hash: alternative.terms.terms_hash,
    conditions: proposal.conditions, acceptance: { kind: 'manual_record', reason: 'Aceite fictício da oferta concorrente' },
  });
  expect(contested.status).toBe(202);
  const contestedOp = await contested.json();
  await worker();
  const result = await operationResult(contestedOp.operation_id, token);
  expect(result.logical_status).toBe('blocked');
  expect(result.safe_error_code).toBe('capacity_conflict');
  await expect(detail.getByText('Confirmada', { exact: true })).toBeVisible({ timeout: 25000 });

  const cancelled = await call(`${bookings}/${competingId}/cancel`, token, 'POST', {
    client_operation_key: crypto.randomUUID(), expected_version: 1, reason: 'Encerramento da proposta fictícia',
  });
  expect(cancelled.status).toBe(202);
  await worker();
  const cancelId = (await cancelled.json()).operation_id;
  expect((await operationResult(cancelId, token)).logical_status).toBe('succeeded');
  await detail.getByRole('button', { name: 'Cancelar reserva' }).click();
  await dialog.getByLabel('Motivo').fill('Encerramento da reserva fictícia');
  const cancelFirst = responseFor(page, `${bookings}/${bookingId}/cancel`, 'POST');
  await dialog.getByRole('button', { name: 'Cancelar reserva' }).click();
  expect((await cancelFirst).status()).toBe(202);
  await worker();
  await expect(detail.getByText('Cancelada', { exact: true })).toBeVisible();
});

async function invitationToken(email: string) {
  const mail = 'http://127.0.0.1:8025';
  const { messages } = await (await fetch(mail + '/api/v1/messages')).json();
  for (const item of messages) {
    if (!item.To.some((recipient: { Address: string }) => recipient.Address === email)) continue;
    const message = await (await fetch(mail + '/api/v1/message/' + item.ID)).json();
    const match = /\/invitations\/accept\?token=([A-Za-z0-9_-]+)/.exec(message.Text ?? '');
    if (match) return match[1];
  }
  throw new Error('O convite fictício não apareceu no Mailpit.');
}

test('T003/T004 — grava marca privada, revoga vínculo e limita suporte por concessão real', async ({ page, isMobile }, info) => {
  test.setTimeout(150000);
  const token = await login(owner!);
  const operatorToken = await login(operator!);
  const otherBrand = await (await call(`/api/v1/tenants/${other}/branding`, operatorToken)).json();
  await loginBrowser(page);
  await nav(page, isMobile, 'Configurações');
  const dialog = page.getByRole('dialog');

  await page.getByRole('button', { name: 'Marca', exact: true }).click();
  await page.getByRole('button', { name: 'Editar marca' }).click();
  const color = isMobile ? '#1D4F91' : '#245C47';
  await dialog.getByLabel('Cor principal').fill('#FFFFFF');
  const contrast = responseFor(page, root + '/branding/preview', 'POST');
  await dialog.getByRole('button', { name: 'Ver prévia' }).click();
  expect((await contrast).status()).toBe(422);
  await dialog.getByLabel('Cor principal').fill(color);
  await dialog.locator('input[type=file]').setInputFiles({ name: 'logo.png', mimeType: 'image/png', buffer: png });
  await dialog.getByRole('button', { name: 'Ver prévia' }).press('Enter');
  await expect(dialog.getByLabel('Prévia da marca')).toBeVisible();
  const brandingWrite = responseFor(page, root + '/branding', 'PUT');
  await dialog.getByRole('button', { name: 'Confirmar' }).click();
  expect((await brandingWrite).status()).toBe(200);
  await expect(page.getByRole('img', { name: /^Logo de imp018/ })).toHaveAttribute('src', /^blob:/);
  await expect.poll(() => page.evaluate(() => document.documentElement.style.getPropertyValue('--brand'))).toBe(color);
  expect(await (await call(`/api/v1/tenants/${other}/branding`, operatorToken)).json()).toEqual(otherBrand);

  await page.getByRole('button', { name: 'Equipe', exact: true }).click();
  await page.getByRole('button', { name: 'Convidar membro' }).click();
  const email = owner!.replace('@', `-${info.project.name}-${Date.now()}@`);
  await dialog.getByLabel('E-mail').fill(email);
  const invite = responseFor(page, root + '/invitations', 'POST');
  await dialog.getByRole('button', { name: 'Solicitar convite' }).click();
  expect((await invite).status()).toBe(202);
  await worker();
  let invitation: string | undefined;
  await expect.poll(async () => {
    invitation = await invitationToken(email).catch(() => undefined);
    return !!invitation;
  }, { timeout: 25000 }).toBe(true);
  const accepted = await call('/api/v1/invitations/accept', undefined, 'POST', { token: invitation, password, name: 'Atendente fictício' });
  expect(accepted.status).toBe(200);
  const { user_id } = await accepted.json();
  const members = await (await call(root + '/members', token)).json();
  const member = members.find((entry: { user_id: string }) => entry.user_id === user_id);
  expect(member).toBeDefined();
  const memberToken = await login(email);
  const context = `${root}/context?property_id=${property}`;
  expect((await call(context, memberToken)).status).toBe(200);
  await loginBrowser(page);
  await nav(page, isMobile, 'Configurações');
  await page.getByRole('button', { name: `Editar vínculo Usuário ${member.user_id.slice(0, 8)}` }).click();
  await dialog.getByRole('combobox', { name: 'Situação do vínculo' }).selectOption('disabled');
  const disabled = responseFor(page, root + '/members/' + member.id, 'PATCH');
  await dialog.getByRole('button', { name: 'Confirmar' }).click();
  expect((await disabled).status()).toBe(200);
  expect((await call(context, memberToken)).ok).toBe(false);
  await expect(page.getByText('Atendente · Desativado').last()).toBeVisible();

  await page.getByRole('button', { name: 'Suporte', exact: true }).click();
  await page.getByRole('button', { name: 'Conceder acesso', exact: true }).click();
  await dialog.getByLabel('ID do operador de suporte').fill(operatorId!);
  await dialog.getByRole('combobox', { name: 'Escopo autorizado' }).selectOption('property_profile');
  const grantWrite = responseFor(page, root + '/support-grants', 'POST');
  await dialog.getByRole('button', { name: 'Conceder acesso' }).click();
  expect((await grantWrite).status()).toBe(201);
  const grant = await (await grantWrite).json();
  const supportPath = `/api/v1/support/tenants/${tenant}/grants/${grant.id}/profile`;
  expect((await call(`${root}/properties`, operatorToken)).ok).toBe(false);
  expect((await call(supportPath, operatorToken)).status).toBe(200);
  await page.getByRole('button', { name: 'Revogar acesso', exact: true }).click();
  const revoke = responseFor(page, `${root}/support-grants/${grant.id}/revoke`, 'POST');
  await dialog.getByRole('button', { name: 'Confirmar' }).click();
  expect((await revoke).status()).toBe(200);
  expect((await call(supportPath, operatorToken)).ok).toBe(false);

  await page.getByRole('button', { name: 'Marca', exact: true }).click();
  await page.getByRole('button', { name: 'Restaurar marca' }).click();
  const restored = responseFor(page, root + '/branding/reset', 'POST');
  await dialog.getByRole('button', { name: 'Confirmar' }).click();
  expect((await restored).status()).toBe(200);
  expect((await (await restored).json()).logo_file_id).toBeNull();
});

test('T005/T006 — worker gera ZIP privado e recibo permite desistir do encerramento', async ({ page, isMobile }) => {
  test.setTimeout(150000);
  const token = await login(owner!);
  await loginBrowser(page);
  await nav(page, isMobile, 'Configurações');
  await page.getByRole('link', { name: 'Privacidade e dados' }).click();
  await page.getByRole('button', { name: 'Solicitar exportação' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Senha atual').fill(password!);
  const exportWrite = responseFor(page, root + '/exports', 'POST');
  await dialog.getByRole('button', { name: 'Confirmar com senha' }).click();
  expect((await exportWrite).status()).toBe(201);
  const job = await (await exportWrite).json();
  expect(job.status).toBe('queued');
  await worker();
  await expect(page.getByText('Disponível para baixar', { exact: true })).toBeVisible({ timeout: 30000 });
  expect((await call(`${root}/exports/${job.id}/download`, token)).ok).toBe(false);
  await page.getByRole('button', { name: 'Baixar ZIP', exact: true }).click();
  await dialog.getByLabel('Senha atual').fill(password!);
  const download = page.waitForEvent('download');
  await dialog.getByRole('button', { name: 'Confirmar com senha' }).click();
  expect((await download).suggestedFilename()).toBe(`exportacao-${job.id}.zip`);
  const stream = await (await download).createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream) chunks.push(Buffer.from(chunk));
  expect(Buffer.concat(chunks).subarray(0, 4).toString('hex')).toBe('504b0304');

  await page.getByRole('button', { name: 'Solicitar encerramento' }).click();
  await dialog.getByRole('checkbox').check();
  await dialog.getByLabel('Senha atual').fill(password!);
  const close = responseFor(page, root + '/closures', 'POST');
  await dialog.getByRole('button', { name: 'Confirmar com senha' }).click();
  expect((await close).status()).toBe(201);
  const receipt = await (await close).json();
  await expect(page.getByText('Em carência', { exact: true })).toBeVisible();
  expect((await call(`${root}/context?property_id=${property}`, token)).ok).toBe(false);
  await page.getByRole('button', { name: 'Desistir do encerramento' }).click();
  await dialog.getByLabel('Senha atual').fill(password!);
  const withdraw = responseFor(page, `${root}/closures/${receipt.id}/withdraw`, 'POST');
  await dialog.getByRole('button', { name: 'Confirmar com senha' }).click();
  expect((await withdraw).status()).toBe(200);
  await expect(page.getByText('Encerramento retirado', { exact: true })).toBeVisible();
  expect((await call(`${root}/context?property_id=${property}`, token)).status).toBe(200);
});
