// Somente para QA via Playwright CLI. Não é importado pela aplicação.
export default async function installBrowserFixture(page) {
  const ids = { user: '10000000-0000-4000-8000-000000000001', tenant: '20000000-0000-4000-8000-000000000001', property: '30000000-0000-4000-8000-000000000001', membership: '40000000-0000-4000-8000-000000000001' };
  const user = { id: ids.user, name: 'Manu', email: 'manu@example.com' };
  const membership = { id: ids.membership, tenant_id: ids.tenant, user_id: ids.user, role: 'owner', status: 'active' };
  const tenant = { id: ids.tenant, name: 'Magia do Verde', slug: 'magia-do-verde', membership };
  const property = { id: ids.property, name: 'Pousada Magia do Verde', slug: 'praia', timezone: 'America/Fortaleza' };
  const permissions = Object.fromEntries(['read_team', 'manage_team', 'transfer_owner', 'manage_files', 'manage_branding', 'manage_channels', 'manage_catalog', 'read_conversations', 'handle_conversations', 'manage_conversation_policy'].map((key) => [key, true]));
  await page.route('http://127.0.0.1:8000/**', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    let data, status = 200;
    if (url.pathname === '/api/v1/auth/login') {
      if (request.postDataJSON().password === 'senha-invalida') { status = 401; data = { code: 'unauthorized', message: 'Autenticação necessária.', request_id: 'synthetic-login' }; }
      else data = { user, access_token: 'synthetic-browser-token', token_type: 'bearer', expires_in: 900 };
    } else if (url.pathname === '/api/v1/auth/me') data = user;
    else if (url.pathname === '/api/v1/auth/logout') status = 204;
    else if (url.pathname === '/api/v1/tenants') data = [tenant];
    else if (url.pathname.endsWith('/properties')) data = [property];
    else if (url.pathname.endsWith('/context')) data = { tenant_id: ids.tenant, property_id: ids.property, membership, permissions };
    else if (url.pathname.endsWith('/branding')) data = { tenant_id: ids.tenant, palette_code: 'ocean', primary_color: '#1E5F91', accent_color: '#A85E31', surface_color: '#FFFFFF', logo_file_id: null, version: 0 };
    else if (/\/auth\/(activation|recovery)\/request$/.test(url.pathname)) { status = 202; data = { status: 'accepted' }; }
    else if (/\/auth\/(activation|recovery)\/confirm$/.test(url.pathname)) status = 204;
    else { status = 501; data = { code: 'fixture_missing', message: `Fixture não implementada: ${request.method()} ${url.pathname}` }; }
    await route.fulfill({ status, contentType: 'application/json', body: status === 204 ? undefined : JSON.stringify(data) });
  });
  console.log('API sintética de QA instalada. Nenhuma alteração no backend real.');
}
