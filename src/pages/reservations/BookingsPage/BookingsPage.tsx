import { Link } from 'react-router-dom';
import { Dialog } from '../../../components/common/Dialog/Dialog';
import { PageState } from '../../../components/common/PageState/PageState';
import { useBookingsPage } from './BookingsPage.model';

export function BookingsPage() {
  const vm = useBookingsPage();
  if (!vm.canRead) return <PageState title="Acesso à agenda" description="Seu perfil pode consultar a agenda da pousada." />;
  return <>
    <div className="page-head"><h1>Reservas e solicitações</h1><Link className="btn" to="/reservas">Voltar à agenda</Link></div>
    <div className="toolbar od-cluster" role="group" aria-label="Registros de reserva">
      <button className="btn" type="button" aria-pressed={vm.tab === 'bookings'} onClick={() => vm.setTab('bookings')}>Reservas</button>
      <button className="btn" type="button" aria-pressed={vm.tab === 'requests'} onClick={() => vm.setTab('requests')}>Solicitações</button>
      {vm.tab === 'bookings' ? vm.canManage && <button className="btn primary" type="button" disabled={vm.busyOperation}
        onClick={() => vm.open({ mode: 'create' })}>Criar reserva</button>
        : <button className="btn primary" type="button" disabled={vm.busyOperation}
          onClick={() => vm.open({ mode: 'request' })}>Abrir solicitação</button>}
    </div>
    {vm.operationId && <div className="panel form-panel" aria-label="Processamento">
      <p role="status">{vm.operationMessage}</p>
      {vm.operation.isError && <PageState error={vm.operation.error} onRetry={() => void vm.operation.refetch()} />}
      {vm.showRetry && <button type="button" className="btn" disabled={vm.retry.isPending} onClick={() => vm.retry.mutate()}>Tentar processamento novamente</button>}
      {vm.retry.isError && <PageState error={vm.retry.error} />}
    </div>}
    {vm.tab === 'bookings' ? <>
      <section className="panel spaced" aria-label="Reservas">
        {vm.bookingList.isPending ? <PageState loading /> : vm.bookingList.isError
          ? <PageState error={vm.bookingList.error} onRetry={() => void vm.bookingList.refetch()} />
          : vm.bookings.length ? <ul className="reservation-list">{vm.bookings.map((booking) => <li key={booking.id}>
            <button className="btn text-btn" type="button" aria-pressed={vm.bookingId === booking.id}
              onClick={() => vm.setSelected(booking.id)}>{booking.reference}</button>
            <span>{booking.state}</span>
          </li>)}</ul> : <PageState title="Nenhuma reserva" />}
        {vm.bookingList.hasNextPage && <button className="btn load-more" type="button" disabled={vm.bookingList.isFetchingNextPage}
          onClick={() => void vm.bookingList.fetchNextPage()}>Carregar mais reservas</button>}
      </section>
      {vm.bookingId && <section className="panel form-panel spaced" aria-label="Detalhes da reserva">
        {vm.detail.isPending ? <PageState loading /> : vm.detail.isError
          ? <PageState error={vm.detail.error} onRetry={() => void vm.detail.refetch()} /> : vm.bookingSummary && <>
            <h2>{vm.bookingSummary.reference}</h2><p><strong>{vm.bookingSummary.state}</strong> · {vm.contactName(vm.bookingSummary.contact_id)}</p>
            <p>Total {vm.bookingSummary.total}</p><p>Condição de pagamento · {vm.bookingSummary.payment}</p>
            <ul>{vm.bookingSummary.periods.map((period) => <li key={period.id}>{period.name} {period.period}</li>)}</ul>
            {vm.canManage && vm.bookingSummary.status !== 'cancelled' && <div className="od-cluster">
              {vm.bookingSummary.status === 'pending' && <button type="button" className="btn primary" disabled={vm.busyOperation}
                onClick={() => vm.open({ mode: 'confirm', booking: vm.detail.data })}>Confirmar reserva</button>}
              <button type="button" className="btn" disabled={vm.busyOperation}
                onClick={() => vm.open({ mode: 'amend', booking: vm.detail.data })}>Alterar reserva</button>
              <button type="button" className="btn" disabled={vm.busyOperation}
                onClick={() => vm.open({ mode: 'cancel', booking: vm.detail.data! })}>Cancelar reserva</button>
            </div>}
            <h3>Comunicação</h3>
            {vm.communications.isError ? <PageState error={vm.communications.error} onRetry={() => void vm.communications.refetch()} />
              : vm.communications.isPending ? <p>Consultando comunicação…</p> : vm.messages.length
                ? <ul>{vm.messages.map((message) => <li key={message.id}>
                  {message.failed ? 'A comunicação requer atenção. ' : ''}Estado do envio · {message.status}
                </li>)}</ul> : <p>Nenhum envio registrado.</p>}
            {vm.communications.hasNextPage && <button className="btn" type="button" disabled={vm.communications.isFetchingNextPage}
              onClick={() => void vm.communications.fetchNextPage()}>Carregar mais envios</button>}
          </>}
      </section>}
    </> : <section className="panel spaced" aria-label="Solicitações">
      {vm.requestList.isPending ? <PageState loading /> : vm.requestList.isError
        ? <PageState error={vm.requestList.error} onRetry={() => void vm.requestList.refetch()} />
        : vm.requests.length ? <ul className="reservation-list">{vm.requests.map(({ request, contact, state }) => <li key={request.id}>
          <div><strong>{contact}</strong> · {state}{request.notes && <p>{request.notes}</p>}
            {Object.entries(request.requested_dates ?? {}).map(([key, value]) => <p key={key}>{value}</p>)}
          </div>
          {request.status === 'open' && <div className="od-cluster">
            {vm.canManage && <button type="button" className="btn" disabled={vm.busyOperation}
              onClick={() => vm.open({ mode: 'create', request })}>Criar reserva</button>}
            <button type="button" className="btn" disabled={vm.busyOperation}
              onClick={() => vm.open({ mode: 'close-request', request })}>Encerrar solicitação</button>
          </div>}
        </li>)}</ul> : <PageState title="Nenhuma solicitação" />}
      {vm.requestList.hasNextPage && <button className="btn load-more" type="button" disabled={vm.requestList.isFetchingNextPage}
        onClick={() => void vm.requestList.fetchNextPage()}>Carregar mais solicitações</button>}
    </section>}
    <Dialog open={!!vm.editor} title={vm.title} onClose={vm.close} onSubmit={vm.submit} pending={vm.pending}
      submitLabel={vm.editor?.mode === 'confirm' ? 'Confirmar' : vm.editor?.mode === 'cancel' ? 'Cancelar reserva' : 'Salvar'}>
      {vm.editor && <fieldset className="access-fields" disabled={vm.pending}>
        {(vm.editor.mode === 'request' || (vm.draft && !vm.draft.booking && !vm.draft.request)) &&
          <label className="field"><span>Contato</span><select name="contact" required defaultValue="">
            <option value="">Selecione</option>
            {vm.contacts.data?.map((contact) => <option key={contact.id} value={contact.id}>{vm.contactName(contact.id)}</option>)}
          </select></label>}
        {vm.contacts.isError && <PageState error={vm.contacts.error} onRetry={() => void vm.contacts.refetch()} />}
        {vm.editor.mode === 'request' && <>
          <label className="field"><span>Datas solicitadas</span><input name="dates" maxLength={8000} /></label>
          <label className="field"><span>Observações</span><textarea name="notes" maxLength={8000} /></label>
        </>}
        {(vm.editor.mode === 'cancel' || vm.editor.mode === 'close-request') &&
          <label className="field"><span>Motivo</span><textarea name="reason" required maxLength={1000} /></label>}
        {vm.draft && <>
          {vm.draft.mode !== 'confirm' && <>
            <label className="field"><span>Moeda</span><input name="currency" required pattern="[A-Z]{3}" maxLength={3} defaultValue={vm.draft.booking?.currency ?? 'BRL'} /></label>
            {vm.itemEditors.map((item) => <fieldset className="reservation-fields" key={item.key}>
              <legend>Item {item.number}</legend>
              <label className="field"><span>Oferta</span><select required value={item.target} onChange={(event) => vm.setTarget(item.key, event.target.value)}>
                <option value="">Selecione</option>{item.offers.map((offer) => <option key={offer.value} value={offer.value}>{offer.name}</option>)}
              </select></label>
              {item.target.startsWith('service:') && <label className="field"><span>Tipo de período</span>
                <select value={item.basis} onChange={(event) => vm.setBasis(item.key, event.target.value as typeof item.basis)}>
                  <option value="">Sem período</option><option value="stay_date">Estadia</option><option value="time_slot">Horário</option>
                </select></label>}
              {item.basis && <div className="reservation-field-grid" key={item.basis + item.target}>
                {item.basis === 'time_slot' && <p>Use o horário de {vm.timezone} com offset, por exemplo <code>2027-01-15T14:00-03:00</code>.</p>}
                <label className="field"><span>Início</span><input name={item.prefix + 'start'} type={item.basis === 'stay_date' ? 'date' : 'text'} defaultValue={item.start} required /></label>
                <label className="field"><span>Fim exclusivo</span><input name={item.prefix + 'end'} type={item.basis === 'stay_date' ? 'date' : 'text'} defaultValue={item.end} required /></label>
              </div>}
              <div className="reservation-field-grid">
                <label className="field"><span>Quantidade</span><input name={item.prefix + 'quantity'} type="number" min="1" max="2147483647" required defaultValue={item.quantity} /></label>
                <label className="field"><span>Participantes</span><input name={item.prefix + 'party'} type="number" min="1" max="2147483647" defaultValue={item.partySize ?? ''} /></label>
              </div>
              {item.partEditors.map((part) => <fieldset className="reservation-fields" key={part.key}>
                <legend>Parcela de preço</legend>
                <label className="field"><span>Origem do preço</span><select name={part.prefix + 'origin'} value={part.origin ?? 'quote'}
                  onChange={(event) => vm.setPartOrigin(item.key, part.key, event.target.value === 'fixed' ? 'fixed' : 'quote')}>
                  <option value="quote">Cotação</option><option value="fixed">Tarifa publicada</option>
                </select></label>
                {part.origin === 'fixed' ? <>
                  <label className="field"><span>Tarifa</span><select name={part.prefix + 'rate'} defaultValue={part.rate} required>
                    <option value="">Selecione</option>
                    {part.rate && !vm.rateRows.some((rate) => rate.value === part.rate) && <option value={part.rate}>Tarifa da versão atual da reserva</option>}
                    {vm.rateRows.map((rate) => <option key={rate.value} value={rate.value}>{rate.label}</option>)}
                  </select></label>
                  <div className="reservation-field-grid">
                    <label className="field"><span>Cobertura inicial</span><input name={part.prefix + 'from'} type="date" defaultValue={part.start_date ?? ''} /></label>
                    <label className="field"><span>Cobertura final exclusiva</span><input name={part.prefix + 'until'} type="date" defaultValue={part.end_date ?? ''} /></label>
                  </div>
                </> : <label className="field"><span>Validade da cotação (UTC)</span><input name={part.prefix + 'quote'} type="datetime-local" step="0.001" defaultValue={part.quote} /></label>}
                <div className="reservation-field-grid">
                  <label className="field"><span>Unidade de preço</span><select name={part.prefix + 'unit'} defaultValue={part.price_unit ?? 'booking'}>
                    {Object.entries(vm.units).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                  </select></label>
                  <label className="field"><span>Valor em unidades mínimas</span><input name={part.prefix + 'amount'} type="number" min="0" max="9007199254740991" defaultValue={part.amount} required /></label>
                  <label className="field"><span>Unidades faturáveis</span><input name={part.prefix + 'billing'} type="number" min="1" max="9007199254740991" defaultValue={part.billing ?? 1} required /></label>
                </div>
                <label className="field"><span>Justificativa do preço e das unidades</span><input name={part.prefix + 'reason'} defaultValue={part.reason} required maxLength={1000} /></label>
                {item.parts.length > 1 && <button className="btn" type="button" onClick={() => vm.removePart(item.key, part.key)}>Remover parcela</button>}
              </fieldset>)}
              <div className="od-cluster"><button className="btn" type="button" onClick={() => vm.addPart(item.key)}>Adicionar parcela</button>
                {vm.items.length > 1 && <button className="btn" type="button" onClick={() => vm.removeItem(item.key)}>Remover item</button>}</div>
            </fieldset>)}
            {vm.items.length < 32 && <button className="btn" type="button" onClick={vm.addItem}>Adicionar item</button>}
          </>}
          <fieldset className="reservation-fields"><legend>Condições da reserva</legend>
            <label><input type="checkbox" name="human_reviewed" defaultChecked={vm.draft.booking?.terms.conditions.human_reviewed} /> Revisei a proposta</label>
            <label><input type="checkbox" name="participant_reviewed" defaultChecked={vm.draft.booking?.terms.conditions.participant_reviewed} /> Revisei os participantes</label>
            <label className="field"><span>Exigência de pagamento</span><select name="payment_requirement" defaultValue={vm.draft.booking?.terms.conditions.payment_requirement ?? 'unknown'}>
              <option value="unknown">A revisar</option><option value="none">Sem exigência</option><option value="required">Pagamento exigido</option>
            </select></label>
            <label className="field"><span>Motivo da revisão</span><textarea name="review_reason" maxLength={2000} defaultValue={vm.draft.booking?.terms.conditions.review_reason} /></label>
            {vm.policyChoices.map((policy) => <details key={policy.id}><summary>{policy.code} · v{policy.version}</summary>
              <p>{policy.content}</p><label><input type="checkbox" name="policy_review" value={`${policy.id}:${policy.version}`}
                defaultChecked={vm.policyDefaults.some((value) => value.id === policy.id && value.version === policy.version)} /> Política revisada</label>
            </details>)}
            {vm.priorPolicies.map((policy) => <label key={policy.id}><input type="checkbox" name="policy_review" value={`${policy.id}:${policy.version}`}
              defaultChecked /> Política registrada {policy.id.slice(0, 8)} · v{policy.version}</label>)}
          </fieldset>
          {vm.referenceQueries.map(({ label, query }) => <div key={label} hidden={!query.isError && !query.hasNextPage}>
            {query.isError && <PageState error={query.error} onRetry={() => void query.refetch()} />}
            {query.hasNextPage && <button className="btn" type="button" disabled={query.isFetchingNextPage} onClick={() => void query.fetchNextPage()}>Carregar mais {label}</button>}
          </div>)}
          {vm.needsAcceptance && <label className="field"><span>Evidência do aceite do hóspede</span><textarea name="acceptance" maxLength={1000} /></label>}
          <button className="btn" type="button" onClick={(event) => { if (event.currentTarget.form) vm.inspect(event.currentTarget.form); }}>Consultar prévia</button>
          {vm.preview && <section aria-label="Prévia da reserva">
            {vm.preview.total && <p>Total da prévia {vm.preview.total}</p>}
            {vm.preview.blockers.length > 0 && <ul>{vm.preview.blockers.map((blocker, index) => <li key={index}>{blocker}</li>)}</ul>}
          </section>}
        </>}
        {vm.error && <p className="field-error" role="alert">{vm.error}</p>}
      </fieldset>}
    </Dialog>
  </>;
}
