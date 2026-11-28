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
  const documentText = new Map();
  const documentPolls = new Map();
  const publications = new Map();
  const documents = ['Informações da pousada', 'Regras de convivência', 'Políticas da pousada'].map((title, index) => {
    const id = `b0000000-0000-4000-8000-00000000000${index}`;
    const versionId = `c0000000-0000-4000-8000-00000000000${index}`;
    documentText.set(id, 'A entrada acontece a partir das 14h e a saída até as 12h. Dados sintéticos para verificação.');
    publications.set(id, { tenant_id: ids.tenant, document_id: id, current_published_version_id: index === 0 ? versionId : null, publication_revision: index === 0 ? 1 : 0, latest_operation: null });
    return { document_id: id, document_status: 'active', version_id: versionId, version: 1, source_type: 'text', title, category: 'Operação', language: 'pt-BR', metadata: {}, scope: { property_id: ids.property, resource_id: null, service_id: null }, content_hash: 'synthetic-hash', processing_status: index === 2 ? 'queued' : 'ready', source_status: 'succeeded', source_processing_status: 'ready', source_error_code: null, active_index_id: 'synthetic-index', active_index_job: null, active_index_profile: null, active_index_processing_status: 'ready', active_index_error_code: null, active_index_ready: index !== 2, publication_status: index === 0 ? 'published' : 'draft', profile: {}, job: { generation: 1 }, created_at: timestamp, updated_at: timestamp, error_code: null, error_guidance: null, file: null };
  });
  const configuration = { assistant_name: 'Recepção', presentation: 'Olá! Sou o assistente virtual da pousada.', language: 'pt-BR', tone: 'Acolhedor e objetivo', instructions: 'Responder usando os documentos publicados e encaminhar dúvidas para a equipe.', allowed_topics: [], prohibitions: [], handoff_rules: [], model_profile_code: 'synthetic-profile', timeout_seconds: 20, max_context_chars: 16000, max_output_tokens: 1024 };
  let agent = { id: 'd0000000-0000-4000-8000-000000000001', tenant_id: ids.tenant, revision: 1, latest_version: 1, status: 'paused', active_version_id: null, current_version: { id: 'e0000000-0000-4000-8000-000000000001', agent_id: 'd0000000-0000-4000-8000-000000000001', version: 1, configuration, created_by_membership_id: ids.membership, created_at: timestamp } };
  const runs = new Map();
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
    else if (url.pathname.endsWith('/agent')) {
      if (request.method() === 'PUT') {
        const body = request.postDataJSON();
        if (body.expected_revision !== agent.revision) { status = 409; data = { code: 'conflict', message: 'A configuração foi alterada.' }; }
        else { agent = { ...agent, revision: agent.revision + 1, latest_version: agent.latest_version + 1, current_version: { ...agent.current_version, id: crypto.randomUUID(), version: agent.latest_version + 1, configuration: body.configuration } }; data = agent; }
      } else data = agent;
    } else if (url.pathname.endsWith('/agent/activate') || url.pathname.endsWith('/agent/pause')) {
      const body = request.postDataJSON();
      if (body.expected_revision !== agent.revision) { status = 409; data = { code: 'conflict', message: 'A configuração foi alterada.' }; }
      else { const active = url.pathname.endsWith('/activate'); agent = { ...agent, revision: agent.revision + 1, status: active ? 'active' : 'paused', active_version_id: active ? body.version_id : agent.active_version_id }; data = agent; }
    } else if (url.pathname.endsWith('/agent/simulations')) {
      const body = request.postDataJSON();
      const previous = runs.get(body.client_request_key);
      data = previous ?? { id: crypto.randomUUID(), mode: 'simulation', property_id: ids.property, version_id: body.version_id, status: 'succeeded', recorded_status: 'succeeded', answer: 'A entrada acontece a partir das 14h e a saída até as 12h.', handoff_code: null, sources: [{ document_id: documents[0].document_id, document_version_id: documents[0].version_id, document_chunk_id: 'f0000000-0000-4000-8000-000000000001', title: documents[0].title, available: true, excerpt: documentText.get(documents[0].document_id), locator: {} }], usage: {}, model_identity: ['synthetic-profile', 'fixture', 'fixture'], started_at: timestamp, finished_at: timestamp, deadline: timestamp, as_of: timestamp };
      runs.set(body.client_request_key, data); runs.set(data.id, data);
    } else if (url.pathname.includes('/agent/simulations/')) data = runs.get(url.pathname.split('/').at(-1));
    else if (url.pathname.includes('/knowledge/')) {
      if (url.pathname.endsWith('/documents')) data = { items: documents.map((document) => ({ ...document, document_created_at: document.created_at, version_created_at: document.created_at, source_job: null })), limit: 50, offset: 0, next_offset: null };
      else if (url.pathname.endsWith('/documents/text')) {
        const body = request.postDataJSON();
        const documentId = crypto.randomUUID();
        data = { ...documents[1], document_id: documentId, version_id: crypto.randomUUID(), title: body.title, category: body.category, processing_status: 'queued', publication_status: 'draft', active_index_ready: false };
        documents.push(data); documentText.set(documentId, body.source_text);
        publications.set(documentId, { tenant_id: ids.tenant, document_id: documentId, current_published_version_id: null, publication_revision: 0, latest_operation: null });
        status = 201;
      } else if (url.pathname.endsWith('/search')) data = { status: 'found', sources: [{ document_id: documents[0].document_id, document_version_id: documents[0].version_id, document_chunk_id: 'f0000000-0000-4000-8000-000000000001', title: documents[0].title, locator: {}, source_type: 'text', publication_status: 'published', text: documentText.get(documents[0].document_id) }], possible_conflict: false, retrieval_incomplete: false };
      else {
        const [documentId, action] = url.pathname.split('/documents/')[1].split('/');
        const document = documents.find((item) => item.document_id === documentId);
        const publication = publications.get(documentId);
        if (!document) { status = 404; data = { code: 'not_found', message: 'Documento não encontrado.' }; }
        else if (url.pathname.endsWith('/chunks')) data = { items: [{ id: 'f0000000-0000-4000-8000-000000000001', ordinal: 1, text: documentText.get(documentId), content_hash: 'synthetic-hash', token_count: 20, locator: {} }], limit: 50, offset: 0, next_offset: null };
        else if (url.pathname.endsWith('/publish')) {
          const body = request.postDataJSON();
          if (body.expected_publication_revision !== publication.publication_revision) { status = 409; data = { code: 'conflict', message: 'A publicação foi alterada.' }; }
          else { data = { id: crypto.randomUUID(), status: 'queued' }; publication.latest_operation = data; documentPolls.set(`${documentId}:publication`, 0); status = 202; }
        } else if (action === 'publication') {
          if (publication.latest_operation?.status === 'queued') {
            const polls = (documentPolls.get(`${documentId}:publication`) ?? 0) + 1;
            documentPolls.set(`${documentId}:publication`, polls);
            if (polls >= 2) { document.publication_status = 'published'; publication.publication_revision++; publication.current_published_version_id = document.version_id; publication.latest_operation.status = 'succeeded'; }
          }
          data = publication;
        } else if (action === 'archive') {
          document.document_status = 'archived'; document.publication_status = 'archived'; publication.current_published_version_id = null; publication.publication_revision++; status = 202; data = { document_id: documentId, status: 'archived', publication_revision: publication.publication_revision, operation: { status: 'queued' } };
        } else if (action === 'versions' && url.pathname.endsWith('/versions')) data = { items: [document], limit: 50, offset: 0, next_offset: null };
        else {
          const polls = (documentPolls.get(documentId) ?? 0) + 1; documentPolls.set(documentId, polls);
          if (document.processing_status === 'queued' && polls >= 2) { document.processing_status = 'ready'; document.active_index_ready = true; }
          data = document;
        }
      }
    }
    else if (url.pathname.endsWith('/contacts')) data = contacts;
    else if (url.pathname.endsWith('/notifications')) data = [];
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
