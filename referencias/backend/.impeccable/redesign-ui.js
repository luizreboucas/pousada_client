// Presentation layer. Business rules and local simulations are retained from first.html.
NAV.splice(0,NAV.length,
  ['conversations','Conversas','chat'],['reservations','Agenda','calendar'],
  ['knowledge','Documentos','book'],
  ['agent','Assistente','agent']);
U.view='conversations'; U.queue='all'; U.mobilePane='list'; U.composeMode='human';
if(NAV.some(n=>n[0]===location.hash.slice(1))) U.view=location.hash.slice(1);
if(U.view==='reservations')U.tab='agenda';
U.selected='v0';
const firstDeliveryTheme={brand:'#1E5F91',accent:'#A85E31',background:'#F1F5F8',surface:'#FFFFFF'};

const sourceTabs=tabs;
tabs=function(items,current,action='tab'){
  return sourceTabs(items.filter(([id])=>id!=='services'),current,action);
};
const sourceReservationsPage=baseReservationsPage;
reservationsPage=function(){
  if(!['requests','list','agenda','accommodations'].includes(U.tab))U.tab='agenda';
  let html=sourceReservationsPage().replaceAll('Acomodação / serviço','Acomodação ou recurso');
  if(U.tab==='agenda'){
    html=html.replace('<div class="toolbar">',`<div class="toolbar">${filterSelect('resource','Recurso',T().resources.map(r=>[r.id,r.name]))}<label class="filter-label"><span>Data inicial</span><input type="date" id="agenda-start" value="${U.scheduleStart}"></label>`);
  }
  if(U.tab==='accommodations'){
    html=html.replace(btn('Nova reserva','new-reservation','','primary','plus'),btn('Adicionar recurso','new-resource','','primary','plus'));
    html=html.replace(sectionHead('Acomodações e recursos',btn('Adicionar recurso','new-resource','','','plus')),'');
    for(const r of T().resources){
      const edit=btn('Editar','edit-resource',r.id,'small-btn');
      html=html.replace(edit,edit+btn('Excluir','delete-resource',r.id,'small-btn danger-text'));
    }
  }
  return html;
};
reservationPanel=function(r){
  const t=T(),resourceItem=resource(r.resourceId),hours=resourceItem?.type==='hour'?`<dt>Horário</dt><dd>${r.startHour}h–${r.endHour}h</dd>`:'';
  return `<aside class="panel detail-panel">${sectionHead('Reserva',btn('Fechar','clear-selection','','icon-button','close'))}<h3>${esc(client(r.clientId)?.name)}</h3>${badge(r.status)}<dl class="detail-list"><dt>Acomodação ou recurso</dt><dd>${esc(resourceItem?.name)}</dd><dt>Período</dt><dd>${date(r.start)} a ${date(r.end)}</dd>${hours}<dt>Hóspedes</dt><dd>${r.guests} pessoas</dd><dt>Total</dt><dd>${money(r.total)}</dd></dl>${r.notes?`<p>${esc(r.notes)}</p>`:''}<div class="detail-actions od-stack">${activeReservation(r)?`${r.status==='confirmed'?btn('Registrar entrada','checkin',r.id,'','check'):r.status==='checkedin'?btn('Registrar saída','checkout',r.id,'','check'):''}${btn('Editar reserva','edit-reservation',r.id)}${btn('Cancelar reserva','cancel-reservation',r.id,'danger-text')}`:''}${r.conversationId?btn('Voltar à conversa','open-conversation',r.conversationId,'','chat'):''}</div></aside>`;
};
const sourceReservationForm=reservationForm;
reservationForm=function(kind='reservation',id='',initial={}){
  sourceReservationForm(kind,id,initial);
  const form=document.querySelector('#modal form');
  if(kind==='reservation'){
    form?.querySelector('[name="serviceId"]')?.closest('.field')?.remove();
    form?.querySelector('[name="deposit"]')?.closest('.field')?.remove();
  }
  const selector=form?.querySelector('[name="resourceId"]');
  if(selector){
    selector.closest('.field').querySelector('span').textContent='Acomodação ou recurso';
    const startHour=form.elements.startHour,endHour=form.elements.endHour;
    let lastType=resource(selector.value)?.type;
    const syncHours=()=>{
      const type=resource(selector.value)?.type||'night';
      if(type!==lastType){
        const defaults={night:[14,12],day:[0,23],hour:[9,17]}[type];
        startHour.value=defaults[0];endHour.value=defaults[1];lastType=type;
      }
      startHour.closest('.field').hidden=type!=='hour';
      endHour.closest('.field').hidden=type!=='hour';
    };
    syncHours();
  }
  if(form){
    const resourceLabel=form.querySelector('[name="resourceId"]')?.closest('.field');
    if(resourceLabel)resourceLabel.innerHTML=resourceLabel.innerHTML.replace('Acomodação / serviço','Acomodação ou recurso');
  }
};

document.addEventListener('change',e=>{
  const selector=e.target;
  if(selector?.name!=='resourceId')return;
  const form=selector.closest('#modal form');
  if(!form)return;
  const startHour=form.querySelector('[name="startHour"]'),endHour=form.querySelector('[name="endHour"]');
  if(!startHour||!endHour)return;
  const visible=resource(selector.value)?.type==='hour';
  startHour.closest('.field').hidden=!visible;
  endHour.closest('.field').hidden=!visible;
});

// First delivery: conversations, published knowledge, WhatsApp and the customer-facing agent.
SETTING_TABS.splice(0,SETTING_TABS.length,
  ['company','Empresa'],['channels','WhatsApp'],['appearance','Marca'],['subscription','Assinatura']);
for(const t of Object.values(S.tenants)){
  t.conversations=t.conversations.slice(0,4);
  t.conversations.forEach(v=>{v.channel='WhatsApp';});
  t.reservations=t.reservations.slice(0,2);
  t.holds=t.holds.slice(0,1);
  t.resources=t.resources.filter(r=>['r1','r2','r3','r4','r5'].includes(r.id));
  const staffed=t.conversations.find(v=>v.id==='v3');
  if(staffed){staffed.status='human';staffed.ownerId=t.team[0]?.id||'u1';staffed.messages.push({id:uid(),author:'note',name:t.team[0]?.name||'Equipe',text:'Atendimento assumido pela equipe.',at:(staffed.messages.at(-1)?.at||S.now)+30000,delivery:'sent'});}
  const firstConversation=t.conversations.find(v=>v.id==='v0');
  if(firstConversation)firstConversation.unread=0;
  const ids=new Set(t.conversations.map(v=>v.id));
  t.requests=t.requests.filter(r=>ids.has(r.conversationId));
  const contactIds=new Set([...t.conversations.map(v=>v.clientId),...t.requests.map(r=>r.clientId),...t.reservations.map(r=>r.clientId)]);
  t.clients=t.clients.filter(c=>contactIds.has(c.id));
  t.charges=[];t.services=[];
  t.appearance={...t.appearance,...firstDeliveryTheme};
  t.defaults={...t.defaults,...firstDeliveryTheme};
  t.channels=t.channels.filter(c=>c.name==='WhatsApp').slice(0,1);
  t.docs=t.docs.filter(d=>['d1','d2'].includes(d.id));
  t.docs.push({id:'d3',title:'Políticas da pousada.docx',version:1,status:'processing',text:'',keywords:[],createdAt:S.now});
  t.agent.tools={availability:false,hold:false,reserve:false,charge:false};
}

const originalPageHead=pageHead;
pageHead=function(title,subtitle='',actions=''){
  const names={'Conhecimento':'Documentos','Agente':'Assistente','Visão geral':'Meu dia','Reservas':U.tab==='accommodations'?'Acomodações':U.tab==='list'?'Reservas':U.tab==='requests'?'Solicitações':'Agenda'};
  return originalPageHead(names[title]||title,'',actions);
};
knowledgePage=function(){
  const t=T();
  return `${baseKnowledgePage()}<section class="panel form-panel spaced"><div class="section-head"><h2>Pesquisa no conhecimento</h2>${btn('Buscar trechos','semantic-search','','','search')}</div><p class="muted">Somente documentos publicados e vigentes da empresa atual orientam as respostas.</p>${t.docs.some(d=>d.validUntil&&d.validUntil<today())?'<p class="field-error">Há documentos vencidos. Eles não são consultados pela IA.</p>':''}</section>`;
};
documentForm=function(id){
  const d=T().docs.find(x=>x.id===id)||{};
  baseDocumentForm(id);
  const form=document.querySelector('#modal form'),grid=form.querySelector('.form-grid');
  grid.insertAdjacentHTML('beforeend',selectField('category','Categoria',[['Operação','Operação'],['Comercial','Comercial'],['Políticas','Políticas']],d.category||'Operação')+field('validUntil','Válido até',d.validUntil||'','date'));
  form.querySelector('#document-file').accept='.txt,.md,.pdf,.docx,image/png,image/jpeg,image/webp';
};
const oldSetTenant=setTenant;
setTenant=function(id){U.queue='all';U.mobilePane='list';oldSetTenant(id);U.view='conversations';render();};
const sourceNav=nav;
nav=function(view,id=null){
  sourceNav(view,id);
  if(view==='reservations'){U.tab='agenda';U.selected=null;render();}
};
const initialThemeRenderer=applyTheme;
applyTheme=function(a=U.preview||T().appearance){
  initialThemeRenderer(a);
  const root=document.documentElement.style,rail=a.brand,soft=mix(a.brand,'#FFFFFF',.18);
  root.setProperty('--rail',rail);root.setProperty('--rail-ink',legible('#FFFFFF',rail));
  root.setProperty('--rail-selected',soft);root.setProperty('--chat-ground',mix('#F5F8FB',a.brand,.025));
  root.setProperty('--text',legible('#202B25',a.surface));root.setProperty('--page-text',legible('#26312B',a.background));
  root.setProperty('--muted',legible(mix(foreground(a.surface),a.surface,.62),a.surface));
  root.setProperty('--line',mix(a.surface,foreground(a.surface),.11));
  root.setProperty('--waiting-ink',lum(a.surface)<.18?'#EACB89':'#785916');
  root.setProperty('--accent-ink',legible(a.accent,a.surface));
};

function stateLabel(v){
  return v.status==='human'?(v.ownerId===currentUser().id?'Com você':T().team.find(u=>u.id===v.ownerId)?.name||'Com a equipe'):
    {waiting:'Aguardando equipe',ai:'Assistente',closed:'Encerrada'}[v.status]||v.status;
}
function stateText(v){return `<span class="conversation-state ${esc(v.status)}"><i></i>${esc(stateLabel(v))}</span>`;}
function channelIcon(channel){return `<span class="channel-icon ${channel==='Instagram'?'instagram':'whatsapp'}" title="${esc(channel)}">${icon(channel==='Instagram'?'instagram':'whatsapp')}</span>`;}
function miniRecord(r,action){return `<button class="context-record" data-action="${action}" data-id="${esc(r.id)}"><span><strong>${esc(resource(r.resourceId)?.name||r.kind)}</strong><small>${r.start?shortRange(r):money(r.amount)}</small></span>${badge(r.status)}${icon('chevron')}</button>`;}

const restrictedConversations=conversationsPage;
conversationsPage=function(){
  if(S.role==='finance'||S.role==='admin'&&!T().subscription.supportAccess)return restrictedConversations();
  const t=T(),q=U.queue||'all';
  let list=t.conversations.filter(v=>{
    const c=client(v.clientId),f=U.filters;
    return (q==='all'||q==='waiting'&&v.status==='waiting'||q==='mine'&&v.status==='human'&&v.ownerId===currentUser().id)
      &&normalize(c?.name+' '+c?.phone+' '+v.messages.map(m=>m.text).join(' ')).includes(normalize(U.search))
      &&(!f.channel||v.channel===f.channel)&&(!f.status||v.status===f.status)&&(!f.owner||v.ownerId===f.owner)
      &&(!f.unread||v.unread>0)&&(!f.from||v.messages.some(m=>m.at>=Date.parse(f.from+'T00:00:00-03:00')))
      &&(!f.to||v.messages.some(m=>m.at<=Date.parse(f.to+'T23:59:59-03:00')));
  }).sort((a,b)=>(b.messages.at(-1)?.at||0)-(a.messages.at(-1)?.at||0));
  const v=list.find(x=>x.id===U.selected)||list[0]; U.selected=v?.id||null;
  const c=v&&client(v.clientId),human=v?.status==='human'&&v.ownerId===currentUser().id;
  const busy=v&&t.jobs.some(j=>['ai','commercial'].includes(j.type)&&j.payload.conversationId===v.id&&j.status==='processing');
  const queues=[['all','Todas',t.conversations.length],['waiting','Aguardando',t.conversations.filter(x=>x.status==='waiting').length],['mine','Minhas',t.conversations.filter(x=>x.status==='human'&&x.ownerId===currentUser().id).length]];
  return `<div class="workspace inbox ${U.mobilePane==='list'?'show-list':''}">
    <section class="inbox-list" aria-label="Caixa de entrada">
      <div class="inbox-heading"><h2>Caixa de entrada</h2></div>
      <div class="inbox-search">${searchBox('Buscar conversa')}</div>
      <div class="queue-tabs" role="group" aria-label="Fila de atendimento">${queues.map(([id,label,n])=>`<button type="button" class="queue-tab ${q===id?'selected':''}" data-action="inbox-queue" data-id="${id}" aria-pressed="${q===id}">${label}<span>${n}</span></button>`).join('')}</div>
      <div class="conversation-list">${list.map(x=>{
        const cc=client(x.clientId),last=x.messages.at(-1);
        return `<button type="button" class="conversation-item ${x.id===v?.id?'selected':''}" data-action="select-conversation" data-id="${x.id}" ${x.id===v?.id?'aria-current="true"':''}>
          <span class="conversation-portrait">${avatar(cc,'small')}${channelIcon(x.channel)}</span>
          <span class="conversation-summary"><span class="conversation-name"><strong>${esc(cc?.name)}</strong><time>${time(last?.at)}</time></span>
            <span class="conversation-snippet od-clamp-2">${last?.author==='ai'?'<span class="preview-author">Assistente: </span>':last?.author==='human'?'<span class="preview-author">Equipe: </span>':''}${esc(last?.text||'Anexo')}</span>
            <span class="conversation-trailing">${stateText(x)}${x.unread?`<span class="unread-count">${x.unread}</span>`:''}</span>
          </span>
        </button>`;
      }).join('')}${!list.length?empty('Nenhuma conversa','',btn('Limpar filtros','inbox-reset','','text-btn')):''}</div>
      <div class="inbox-bottom">${channelIcon('WhatsApp')}<span>${t.channels.filter(x=>x.status==='connected').length} WhatsApp conectado</span>${btn('WhatsApp','open-settings','channels','icon-button','settings')}</div>
    </section>
    ${v?`<section class="chat-panel" aria-label="Conversa com ${esc(c.name)}">
      <header class="chat-header"><div class="chat-person">${btn('Voltar às conversas','mobile-list','','icon-button mobile-only','back')}${avatar(c,'small')}<div><strong>${esc(c.name)}</strong><div class="chat-person-meta">${channelIcon(v.channel)}<span>${esc(v.channel)}</span><span class="meta-separator">·</span>${stateText(v)}</div></div></div>
        <div class="chat-actions">${v.status==='human'?btn('Devolver à IA','return-ai',v.id,'small-btn','agent'):v.status!=='closed'?btn('Assumir conversa','takeover',v.id,'primary small-btn',''):btn('Reabrir','reopen',v.id,'small-btn','refresh')}
          ${btn('Detalhes do atendimento','context',v.id,'icon-button context-toggle','users')}
          <details class="action-menu"><summary aria-label="Mais ações da conversa">${icon('more')}</summary><div>${btn('Transferir atendimento','transfer',v.id,'menu-button')}${btn(v.status==='closed'?'Reabrir conversa':'Encerrar conversa',v.status==='closed'?'reopen':'close-conversation',v.id,'menu-button')}</div></details>
        </div>
      </header>
      <div class="message-history" id="message-history"><div class="chat-date">${date(v.messages[0]?.at||S.now)}</div>${v.messages.map(m=>messageHTML(m,v)).join('')}${busy?`<div class="processing-line">${icon('agent')}Preparando resposta…</div>`:''}</div>
      <form id="compose-form" class="composer ${U.composeMode==='note'?'is-note':''}" data-form="message" data-id="${v.id}">
        <div class="compose-top"><div class="compose-tabs">${btn('Resposta','compose-mode','human',U.composeMode!=='note'?'selected text-btn':'text-btn')}${btn('Nota interna','compose-mode','note',U.composeMode==='note'?'selected text-btn':'text-btn')}</div><span class="compose-identity">${U.composeMode==='note'?'Somente equipe':human?esc(currentUser().name):esc(stateLabel(v))}</span></div>
        <label class="sr-only" for="compose">${U.composeMode==='note'?'Nota interna':'Mensagem'}</label>
        <textarea id="compose" name="text" placeholder="${U.composeMode==='note'?'Escrever nota interna…':human?'Escrever mensagem…':'Assumir para responder…'}" rows="3" ${!human&&U.composeMode!=='note'?'disabled':''}>${esc(U.drafts[v.id]||'')}</textarea>
        ${U.pendingAttachment?`<div class="attachment-preview">${icon('file')}${esc(U.pendingAttachment.name)}${btn('Remover anexo','remove-attachment','','icon-button','close')}</div>`:''}
        <div class="composer-bottom"><span class="compose-channel">${channelIcon(v.channel)}Resposta por WhatsApp</span><button class="btn primary small-btn" type="submit" ${!can('reply')||(!human&&U.composeMode!=='note')?'disabled':''}>${icon('send')}<span>${U.composeMode==='note'?'Registrar nota':'Enviar'}</span></button></div>
        <p class="field-error" data-error="text"></p>
      </form>
    </section><aside class="context-panel" aria-label="Detalhes do atendimento">${contextHTML(v)}</aside>`:`<section class="chat-panel">${empty('Caixa de entrada vazia','Selecione uma conversa para começar.')}</section>`}
  </div>`;
};

contextHTML=function(v){
  const t=T(),c=client(v.clientId),r=t.requests.find(x=>x.conversationId===v.id&&x.status==='pending');
  const request=r?`<section class="next-step"><div class="context-heading"><h2>Solicitação</h2>${badge('pending')}</div><dl class="detail-list compact"><dt>Entrada</dt><dd>${date(r.start).slice(0,5)}</dd><dt>Saída</dt><dd>${date(r.end).slice(0,5)}</dd><dt>Hóspedes</dt><dd>${r.guests}</dd>${r.decoration?'<dt>Pedido especial</dt><dd>Decoração a combinar</dd>':''}</dl><p class="muted small-copy">A equipe confirma disponibilidade e combina os detalhes com o cliente.</p></section>`:`<section class="next-step"><div class="context-heading"><h2>Atendimento</h2>${stateText(v)}</div><dl class="detail-list compact"><dt>Responsável</dt><dd>${esc(t.team.find(u=>u.id===v.ownerId)?.name||t.agent.name)}</dd></dl></section>`;
  return `${request}<section class="context-client-section"><div class="context-heading"><h2>Cliente</h2></div><div class="context-identity">${avatar(c,'small')}<div><strong>${esc(c.name)}</strong><span>${esc(c.phone)}</span></div></div><details class="context-disclosure"><summary>Dados do cliente${icon('down')}</summary><div><p class="break-word">${esc(c.email)}</p>${c.notes?`<p>${esc(c.notes)}</p>`:''}</div></details></section>`;
};

agentPage=function(){
  const t=T(),a=t.agent,ready=t.docs.filter(d=>d.status==='published').length;
  return `${pageHead('Assistente')}<div class="agent-layout"><section class="panel form-panel"><div class="section-head"><div><h2>${esc(a.name)}</h2><p class="muted">Responde com base nos documentos publicados e encaminha o que precisa da equipe.</p></div>${badge(a.enabled?'active':'paused')}</div><form data-form="agent"><div class="form-grid">${field('name','Nome',a.name,'text',true)}${selectField('tone','Tom',[[a.tone,a.tone],['Acolhedor e objetivo','Acolhedor e objetivo'],['Direto e cordial','Direto e cordial']],a.tone)}<label class="field full"><span>Orientações</span><textarea name="instructions" rows="4">${esc(a.instructions)}</textarea></label></div><label class="check-label"><input type="checkbox" name="enabled" ${a.enabled?'checked':''}> Assistente ativo</label><div class="form-footer"><button class="btn primary" type="submit" ${!can('manage')?'disabled':''}>Salvar</button></div></form></section><section class="panel form-panel"><h2>Conhecimento</h2><p>${ready} documentos publicados orientam as respostas.</p>${btn('Abrir documentos','nav','knowledge','primary','book')}<div class="settings-divider"></div><h3>Quando faltar informação</h3><p class="muted">A conversa fica disponível para a equipe responder.</p></section></div>`;
};

settingsPage=function(){
  const t=T();
  if(!['company','channels','appearance','subscription'].includes(U.settings))U.settings='company';
  const currentTabs=tabs(SETTING_TABS,U.settings,'setting-tab');
  if(U.settings==='company')return baseSettingsPage();
  if(U.settings==='appearance'){
    const html=appearanceHTML().replace('<div class="color-fields">',`<div class="od-cluster palette-presets">${btn('Verde mata','palette','forest','small-btn')}${btn('Azul sereno','palette','blue','small-btn')}${btn('Terracota','palette','clay','small-btn')}</div><div class="color-fields">`);
    return `${pageHead('Configurações')}${currentTabs}${html}`;
  }
  if(U.settings==='channels'){
    const c=t.channels[0];
    return `${pageHead('Configurações')}${currentTabs}<section class="panel form-panel"><h2>WhatsApp</h2><p class="muted">Mensagens dos hóspedes chegam à caixa de entrada da pousada.</p>${c?`<div class="setting-row channel-detail"><div><strong>${esc(c.account)}</strong><div class="spaced">${badge(c.status)}</div></div>${btn('Testar conexão','test-channel',c.id,'small-btn')}</div>`:empty('WhatsApp ainda não conectado','A conexão ficará disponível nesta etapa.')}</section>`;
  }
  const days=Math.max(0,Math.ceil((t.subscription.trialEnd-S.now)/DAY));
  return `${pageHead('Configurações')}${currentTabs}<section class="panel form-panel settings-form"><h2>Plano ${esc(t.subscription.plan)}</h2><div class="od-cluster">${badge(t.subscription.status)}<span>${t.subscription.status==='trial'?'Teste grátis até '+date(t.subscription.trialEnd):'Assinatura ativa'}</span></div><div class="plan-price">${money(t.examples.monthlyPrice)}<span> / mês · valor de exemplo</span></div><p class="muted">${t.subscription.status==='trial'?`${days} dias restantes no período de avaliação.`:'O plano está ativo.'}</p>${btn(t.subscription.status==='trial'?'Escolher plano':'Gerenciar plano','subscribe','','primary','wallet')}<p class="muted small-copy spaced">A contratação e o checkout são simulados neste protótipo.</p></section>`;
};

messageHTML=function(m,v){
  const who={client:client(v.clientId)?.name,ai:(m.name||T().agent.name)+' · IA',human:m.name||'Equipe',note:(m.name||'Equipe')+' · Nota interna'}[m.author];
  return `<article class="message ${m.author}"><div class="message-meta"><strong>${esc(who)}</strong></div><div class="bubble">${m.text?`<p>${esc(m.text)}</p>`:''}${m.attachment?`<a class="attachment" href="${esc(m.attachment.data)}" download="${esc(m.attachment.name)}">${icon('file')}<span>${esc(m.attachment.name)}</span>${icon('download')}</a>`:''}</div><div class="message-foot"><time>${time(m.at)}</time>${m.author==='human'?`<span class="delivery ${m.delivery==='failed'?'error':''}">${m.delivery==='pending'?'Enviando…':m.delivery==='failed'?'Não enviada':icon('check')+'Enviada'}${m.delivery==='failed'?btn('Tentar novamente','retry-message',m.id,'text-btn'):''}</span>`:''}${m.source?btn('Fonte · v'+m.source.version,'source',m.source.id,'source-button','book'):''}</div></article>`;
};

overviewPage=function(){
  const t=T(),waiting=t.conversations.filter(v=>v.status==='waiting'),requests=t.requests.filter(r=>r.status==='pending');
  const upcoming=t.reservations.filter(r=>activeReservation(r)&&r.end>=today()).sort((a,b)=>a.start.localeCompare(b.start));
  return `${pageHead('Meu dia','',btn('Nova reserva','new-reservation','','primary','plus'))}<div class="daily-heading"><div><h2>Bom dia, ${esc(currentUser().name.split(' ')[0])}.</h2><p>${new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Fortaleza',weekday:'long',day:'numeric',month:'long'}).format(S.now)}</p></div>${btn('Abrir conversas','nav','conversations','primary','chat')}</div><div class="daily-layout"><section><div class="section-head"><h2>Aguardando sua equipe</h2><span class="section-count">${waiting.length}</span></div><div class="panel daily-queue">${waiting.map(v=>`<button class="daily-row" data-action="open-conversation" data-id="${v.id}">${avatar(client(v.clientId),'small')}<span><strong>${esc(client(v.clientId)?.name)}</strong><small class="od-clamp-2">${esc(v.messages.findLast(m=>m.author==='client')?.text)}</small></span>${channelIcon(v.channel)}${icon('chevron')}</button>`).join('')||empty('Tudo em dia','')}</div></section><section><div class="section-head"><h2>Próximas estadias</h2>${btn('Agenda','agenda','','text-btn','arrow')}</div><div class="panel">${upcoming.map(r=>`<button class="daily-row" data-action="reservation-detail" data-id="${r.id}"><span class="daily-date"><strong>${r.start.slice(-2)}</strong><small>${new Intl.DateTimeFormat('pt-BR',{month:'short',timeZone:'America/Fortaleza'}).format(Date.parse(r.start+'T12:00:00-03:00'))}</small></span><span><strong>${esc(client(r.clientId)?.name)}</strong><small>${esc(resource(r.resourceId)?.name)} · ${shortRange(r)}</small></span>${badge(r.status)}</button>`).join('')||empty('Sem reservas próximas','')}</div><div class="section-head spaced"><h2>Solicitações</h2><span class="section-count">${requests.length}</span></div><div class="panel">${requests.map(r=>`<button class="daily-row" data-action="request-detail" data-id="${r.id}">${icon('calendar')}<span><strong>${esc(client(r.clientId)?.name)}</strong><small>${esc(resource(r.resourceId)?.name)} · ${shortRange(r)}</small></span>${icon('chevron')}</button>`).join('')||empty('Nenhuma solicitação','')}</div></section></div>`;
};

appearanceHTML=function(){
  const t=T(),a=U.preview||t.appearance,disabled=!can('appearance')?'disabled':'';
  return `<div class="appearance-layout"><section class="panel form-panel"><h2>Identidade da pousada</h2><form data-form="appearance" id="appearance-form"><div class="color-fields">${[['brand','Cor principal'],['accent','Cor de destaque'],['background','Fundo'],['surface','Superfícies']].map(([k,label])=>`<div class="color-row"><label for="color-${k}">${label}</label><input type="color" id="color-${k}" name="${k}" value="${a[k]}" data-color="${k}" ${disabled}><input class="hex-input" aria-label="${label} em hexadecimal" value="${a[k]}" data-hex="${k}" pattern="#[0-9a-fA-F]{6}" maxlength="7" ${disabled}></div>`).join('')}</div><div class="settings-divider"></div><h3>Logomarca</h3><div class="logo-upload">${a.logo?`<img class="logo-preview" src="${esc(a.logo)}" alt="Prévia da logomarca">`:`<div class="logo-fallback">${icon('leaf')}<strong>${esc(t.name)}</strong></div>`}<label class="logo-upload-button">${icon('plus')}<span>${a.logo?'Substituir logo':'Carregar logo'}</span><input type="file" id="logo-file" name="logo" accept="image/png,image/jpeg,image/webp" ${disabled}></label><small>PNG, JPG ou WebP · até 2 MB</small>${a.logo?btn('Remover','remove-logo','','text-btn'):''}</div><p class="field-error" data-error="palette"></p><div class="form-footer"><button type="submit" class="btn primary" ${disabled}>Salvar aparência</button>${btn('Descartar','discard-theme')}${btn('Restaurar padrão','restore-theme','','text-btn')}</div></form></section><section class="brand-preview-section"><h2>Prévia</h2><div class="brand-preview"><div class="preview-rail">${a.logo?`<img src="${esc(a.logo)}" alt="Logomarca">`:`${icon('leaf')}<strong>${esc(t.name)}</strong>`}<span class="preview-nav selected">${icon('chat')}Conversas</span><span class="preview-nav">${icon('book')}Documentos</span></div><div class="preview-work"><strong>Ana Costa</strong><div class="preview-chat">Olá! Vocês têm um chalé disponível?</div><div class="preview-chat reply">Vou conferir as datas para você.</div><button type="button" class="btn primary" data-action="preview-button">Assumir conversa</button></div></div><div class="preview-states">${badge('confirmed')}${badge('pending')}${badge('failed')}</div></section></div>`;
};

const redesignAct=act;
act=async function(action,id,el){
  if(action==='palette'){
    if(!requirePermission('appearance'))return;
    const palettes={forest:{brand:'#174C3C',accent:'#9B582C'},blue:{brand:'#1E5F91',accent:'#A85E31'},clay:{brand:'#863F32',accent:'#45644D'}};
    U.preview={...(U.preview||T().appearance),...palettes[id],background:'#F1F5F8',surface:'#FFFFFF'};
    render();return;
  }
  if(action==='delete-resource'){
    if(!requirePermission('manage'))return;
    const t=T(),r=resource(id);
    if(!r)return;
    if(t.reservations.some(x=>x.resourceId===id)||t.requests.some(x=>x.resourceId===id)||t.holds.some(x=>x.resourceId===id)){
      toast('Este recurso tem histórico. Desative-o para impedir novas reservas.','error');return;
    }
    confirmDialog('Excluir recurso',`Excluir ${esc(r.name)} do catálogo?`,()=>{
      t.resources=t.resources.filter(x=>x.id!==id);commit('Recurso excluído',r.name);U.tab='accommodations';render();
    },'Excluir recurso');return;
  }
  if(action==='cancel-reservation'){
    if(!requirePermission())return;
    const t=T(),r=reservation(id);if(!r)return;
    confirmDialog('Cancelar reserva',`Cancelar a reserva de ${esc(client(r.clientId)?.name)}? O período será liberado e o histórico ficará registrado.`,()=>{
      r.status='canceled';commit('Reserva cancelada',client(r.clientId)?.name);
    },'Cancelar reserva');return;
  }
  if(action==='inbox-queue'){U.queue=id;U.selected=null;U.pendingAttachment=null;render();return;}
  if(action==='inbox-reset'){U.queue='all';U.filters={};U.search='';render();return;}
  if(action==='open-settings'){nav('settings');U.settings=id;render();return;}
  if(action==='clear-filters')U.queue='all';
  if(action==='nav'&&id==='conversations'){U.mobilePane='list';U.queue='all';}
  return redesignAct(action,id,el);
};

render=function(){
  if(S.authenticated===false)U.view='auth';
  else if(!NAV.some(n=>n[0]===U.view)&&!['settings'].includes(U.view))U.view='conversations';
  const t=T(),content=document.getElementById('content'),oldHistory=document.getElementById('message-history');
  const active=document.activeElement,focusId=active?.id,selection=active?.selectionStart;
  const oldScroll=content.scrollTop,historyScroll=oldHistory?.scrollTop,oldConversation=oldHistory?.dataset.conversation;
  const nearBottom=!oldHistory||oldHistory.scrollHeight-oldHistory.scrollTop-oldHistory.clientHeight<80;
  applyTheme();
  const a=U.preview||t.appearance,style=document.documentElement.style;
  document.getElementById('app').className='app'+(U.collapsed?' collapsed':'')+(U.mobileNav?' mobile-open':'');
  const unread=t.conversations.reduce((n,v)=>n+v.unread,0);
  const navHTML=(ids)=>ids.map(id=>{const [v,label,ic]=NAV.find(x=>x[0]===id);return `<button type="button" class="nav-item ${U.view===v?'selected':''}" data-action="nav" data-id="${v}" aria-label="${label}" ${U.view===v?'aria-current="page"':''}>${icon(ic)}<span>${label}</span>${v==='conversations'&&unread?`<span class="count">${unread}</span>`:''}</button>`;}).join('');
  document.getElementById('sidebar').innerHTML=`<div class="workspace-brand">${a.logo?`<img class="workspace-logo" src="${esc(a.logo)}" alt="Logomarca de ${esc(t.name)}">`:`<span class="workspace-mark">${icon('leaf')}</span>`}<div class="workspace-brand-name"><strong>${esc(t.name)}</strong><span>${esc(t.company.city||'Sua pousada')}</span></div></div><nav aria-label="Menu principal">${navHTML(['conversations','reservations'])}<div class="nav-group-label">Conhecimento</div>${navHTML(['knowledge','agent'])}</nav><div class="sidebar-bottom">${btn('Configurações','nav','settings','nav-item '+(U.view==='settings'?'selected':''),'settings')}<div class="account"><span class="avatar small">${initials(currentUser().name)}</span><div><strong>${esc(currentUser().name)}</strong><span>${roleName(S.role)}</span></div></div></div>`;
  const title=NAV.find(n=>n[0]===U.view)?.[1]||{settings:'Configurações',auth:'Acesso',platform:'Plataforma'}[U.view]||'';
  document.getElementById('topbar').innerHTML=`<div class="header-left">${btn('Abrir menu','menu','','icon-button mobile-menu','menu')}<span class="workspace-title">${esc(title)}</span></div><div class="header-right">${btn(t.agent.enabled?'Assistente ativo':'Assistente pausado','nav','agent','agent-status '+(t.agent.enabled?'online':''),'agent')}<span class="mode-label">${t.subscription.status==='trial'?'Teste grátis · '+Math.max(0,Math.ceil((t.subscription.trialEnd-S.now)/DAY))+' dias':esc(t.subscription.plan)}</span>${btn('Pendências','notifications','','icon-button','bell')}${btn(U.collapsed?'Expandir menu':'Recolher menu','collapse','','icon-button desktop-collapse','menu')}</div>`;
  const pages={overview:overviewPage,conversations:conversationsPage,reservations:reservationsPage,clients:clientsPage,charges:chargesPage,knowledge:knowledgePage,agent:agentPage,reports:reportsPage,settings:settingsPage,platform:platformPage,auth:authPage};
  content.className='content'+(U.view==='conversations'?' inbox-content':'');content.innerHTML=(pages[U.view]||overviewPage)();
  content.dataset.view=U.view;
  if(t.notificationFailure&&U.view==='conversations')content.insertAdjacentHTML('afterbegin',`<div class="business-note error notification-alert">${icon('warning')}<span>Falha ao avisar a responsável.</span>${btn('Tentar novamente','retry-notification','','small-btn')}</div>`);
  if(!rights()&&!['auth','platform'].includes(U.view))content.insertAdjacentHTML('afterbegin',`<div class="permission-note">${icon('lock')}<span>Assinatura pendente. Acesso somente à consulta.</span>${btn('Regularizar','regularize','','small-btn')}</div>`);
  content.scrollTop=oldScroll;
  const history=document.getElementById('message-history');if(history){history.dataset.conversation=U.selected;history.scrollTop=oldConversation===U.selected&&!nearBottom?historyScroll:history.scrollHeight;}
  if(focusId){const f=document.getElementById(focusId);if(f){f.focus({preventScroll:true});if(typeof selection==='number'&&f.setSelectionRange)try{f.setSelectionRange(selection,selection);}catch(e){}}}
  const warning=document.getElementById('storage-warning');warning.hidden=!storageIssue;warning.textContent=storageIssue;
  document.getElementById('clock-label').textContent=`${date(S.now)} · ${time(S.now)}`;
  document.getElementById('jobs-indicator').innerHTML=t.jobs.some(j=>j.status==='processing')?`${icon('clock')}Processando…`:t.jobs.some(j=>j.status==='failed')?btn('Processos com falha','jobs','','text-btn','warning'):'';
};

// File export has no missing remote assets; access screens inherit the new system.
const accessPage=authPage;
authPage=function(){return accessPage().replace(/<img src="assets\/acolhimento.png"[^>]*>/,'');};
