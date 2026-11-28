// Somente para QA via Playwright CLI. Não é importado pela aplicação.
export default async function installBrowserFixture(page) {
  const ids = { user: '10000000-0000-4000-8000-000000000001', tenant: '20000000-0000-4000-8000-000000000001', property: '30000000-0000-4000-8000-000000000001', membership: '40000000-0000-4000-8000-000000000001' };
  const user = { id: ids.user, name: 'Manu', email: 'manu@example.com' };
  const membership = { id: ids.membership, tenant_id: ids.tenant, user_id: ids.user, role: 'owner', status: 'active' };
  const tenant = { id: ids.tenant, name: 'Magia do Verde', slug: 'magia-do-verde', membership };
  const property = { id: ids.property, name: 'Pousada Magia do Verde', slug: 'praia', timezone: 'America/Fortaleza' };
  const permissions = Object.fromEntries(['read_team', 'manage_team', 'transfer_owner', 'manage_files', 'manage_branding', 'manage_channels', 'manage_catalog', 'read_conversations', 'handle_conversations', 'manage_conversation_policy'].map((key) => [key, true]));
  const channelId = '50000000-0000-4000-8000-000000000001';
  const timestamp = '2026-10-13T13:00:00Z';
  const contacts = ['Ana Costa', 'Bruno Silva', 'Camila Rocha', 'Daniel Azevedo'].map((display_name, index) => ({
    id: `60000000-0000-4000-8000-00000000000${index}`, tenant_id: ids.tenant, display_name, created_at: timestamp, updated_at: timestamp,
    identities: [{ id: `70000000-0000-4000-8000-00000000000${index}`, tenant_id: ids.tenant, contact_id: `60000000-0000-4000-8000-00000000000${index}`, channel_id: channelId, external_contact_id: `+558599999000${index}`, verified_at: timestamp, verification_method: 'provider' }],
  }));
  const list = contacts.map((contact, index) => ({ id: `80000000-0000-4000-8000-00000000000${index}`, tenant_id: ids.tenant, contact_identity_id: contact.identities[0].id, channel_id: channelId, mode: ['ai', 'waiting_human', 'human', 'waiting_human'][index], status: 'open', control_version: 1, next_sequence: 3, created_at: timestamp, updated_at: timestamp, assigned_membership_id: index === 2 ? ids.membership : null, assigned_membership_active: index === 2 ? true : null, last_message_at: timestamp, closed_at: null }));
  const histories = Object.fromEntries(list.map((conversation, index) => [conversation.id, [
    { id: `90000000-0000-4000-8000-00000000000${index}`, tenant_id: ids.tenant, conversation_id: conversation.id, sequence: 1, direction: 'inbound', author_type: 'contact', author_membership_id: null, content_type: 'text', status: 'received', created_at: '2026-10-13T12:55:00Z', body: ['Olá! Vocês têm um chalé disponível para o fim de semana?', 'Queria saber sobre o day use de domingo.', 'Pode confirmar os horários de entrada e saída?', 'Somos duas pessoas. Tem disponibilidade para sexta?'][index], media: [], channel_id: channelId, external_message_id: `synthetic-${index}` },
    { id: `a0000000-0000-4000-8000-00000000000${index}`, tenant_id: ids.tenant, conversation_id: conversation.id, sequence: 2, direction: 'outbound', author_type: index === 2 ? 'member' : 'agent', author_membership_id: index === 2 ? ids.membership : null, content_type: 'text', status: 'delivered', created_at: timestamp, body: ['Olá, Ana! Seja bem-vinda à Magia do Verde. Para quais datas você gostaria de consultar?', 'Vou encaminhar sua dúvida para a nossa equipe.', 'Claro! Vou conferir os detalhes para você.', 'Vou pedir à equipe para conferir as datas com você.'][index], media: [], channel_id: channelId, external_message_id: `synthetic-out-${index}` },
  ]]));
  const sentKeys = new Map();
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
    else if (url.pathname.endsWith('/contacts')) data = contacts;
    else if (url.pathname.endsWith('/channels')) data = [{ id: channelId, tenant_id: ids.tenant, property_id: ids.property, kind: 'whatsapp', display_name: 'WhatsApp da pousada', address: '+5585999990000', status: 'connected', connection: null }];
    else if (url.pathname.endsWith('/members')) data = [membership, { ...membership, id: '40000000-0000-4000-8000-000000000002', user_id: '10000000-0000-4000-8000-000000000002', role: 'attendant' }];
    else if (url.pathname.endsWith('/conversations')) data = Number(url.searchParams.get('offset')) ? [] : list;
    else if (url.pathname.includes('/conversations/')) {
      const [conversationId, action] = url.pathname.split('/conversations/')[1].split('/');
      const item = list.find((conversation) => conversation.id === conversationId);
      if (!item) { status = 404; data = { code: 'not_found', message: 'Conversa não encontrada.' }; }
      else if (!action) data = { ...item, active_handoff: null };
      else if (action === 'messages' && request.method() === 'GET') data = { items: histories[conversationId].slice(-Number(url.searchParams.get('limit') || 50)).reverse(), next_before_sequence: null };
      else if (['messages', 'notes'].includes(action) && request.method() === 'POST') {
        const body = request.postDataJSON();
        if (sentKeys.has(body.client_message_key)) data = sentKeys.get(body.client_message_key);
        else {
          data = { ...histories[conversationId][0], id: crypto.randomUUID(), sequence: item.next_sequence++, body: body.body, direction: action === 'notes' ? 'internal' : 'outbound', author_type: 'member', author_membership_id: ids.membership, status: action === 'notes' ? 'recorded' : 'queued', external_message_id: null, created_at: new Date().toISOString() };
          histories[conversationId].push(data); sentKeys.set(body.client_message_key, data);
          item.updated_at = data.created_at; item.last_message_at = data.created_at;
        }
        status = action === 'notes' ? 201 : 202;
      } else if (['assume', 'release', 'close', 'reopen', 'transfer'].includes(action)) {
        const body = request.postDataJSON();
        if (body.expected_control_version !== item.control_version) { status = 409; data = { code: 'conflict', message: 'A solicitação conflita com o estado atual.' }; }
        else {
          item.control_version++; item.updated_at = new Date().toISOString();
          if (action === 'assume') { item.mode = 'human'; item.assigned_membership_id = ids.membership; item.assigned_membership_active = true; }
          if (action === 'release') { item.mode = 'ai'; item.assigned_membership_id = null; }
          if (action === 'close') item.status = 'closed';
          if (action === 'reopen') { item.status = 'open'; item.mode = 'waiting_human'; }
          if (action === 'transfer') { item.mode = 'human'; item.assigned_membership_id = body.target_membership_id; }
          data = item;
        }
      } else { status = 501; data = { code: 'fixture_missing', message: `Fixture não implementada: ${request.method()} ${url.pathname}` }; }
    }
    else if (/\/auth\/(activation|recovery)\/request$/.test(url.pathname)) { status = 202; data = { status: 'accepted' }; }
    else if (/\/auth\/(activation|recovery)\/confirm$/.test(url.pathname)) status = 204;
    else { status = 501; data = { code: 'fixture_missing', message: `Fixture não implementada: ${request.method()} ${url.pathname}` }; }
    await route.fulfill({ status, contentType: 'application/json', body: status === 204 ? undefined : JSON.stringify(data) });
  });
  console.log('API sintética de QA instalada. Nenhuma alteração no backend real.');
}
