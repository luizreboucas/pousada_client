import { Link } from 'react-router-dom';
import { Dialog } from '../../../components/common/Dialog/Dialog';
import { PageState } from '../../../components/common/PageState/PageState';
import { useAgendaPage } from './AgendaPage.model';

export function AgendaPage() {
  const vm = useAgendaPage();
  return <>
    <div className="page-head"><h1>Agenda</h1>{vm.canReadBookings && <Link className="btn primary" to="/reservas/operacoes">Reservas e solicitações</Link>}</div>
    <div className="toolbar od-cluster">
      <button className="btn" type="button" onClick={() => vm.shift(-7)}>Semana anterior</button>
      <label className="field"><span>Início da semana</span><input type="date" value={vm.start} onChange={(event) => vm.setStart(event.target.value)} /></label>
      <button className="btn" type="button" onClick={() => vm.shift(7)}>Próxima semana</button>
      <span className="muted">{vm.timezone}</span>
    </div>
    <section className="panel" aria-label="Agenda semanal">
      {vm.agenda.isPending ? <PageState loading /> : vm.agenda.isError ? <PageState error={vm.agenda.error} onRetry={() => void vm.agenda.refetch()} />
        : !vm.rows.length ? <PageState title="Nenhum recurso na agenda" /> :
          <div className="agenda-wrap" tabIndex={0} aria-label="Tabela semanal, com rolagem horizontal">
            <table className="reservation-week"><thead><tr><th scope="col">Recurso</th>{vm.days.map((day) => <th scope="col" key={day.date}>{day.label}</th>)}</tr></thead>
              <tbody>{vm.rows.map(({ resource, cells }) => <tr key={resource.id}>
                <th scope="row"><strong>{resource.name}</strong><div className="od-stack">
                  <button className="btn text-btn" type="button" onClick={() => vm.open('availability', resource)}>Consultar vagas</button>
                  {vm.canManage && <button className="btn text-btn" type="button" onClick={() => vm.open('create', resource)}>Bloquear</button>}
                </div></th>
                {cells.map((cell) => <td key={cell.date}><div className="od-stack">
                  {cell.free !== null && <span className="muted">Capacidade livre mínima {cell.free}</span>}
                  {cell.allocations.map((item) => <div key={item.id} className="agenda-block">
                    <strong>{item.label}</strong><span>{item.period}</span>
                    {item.editable && <div className="od-cluster">
                      <button type="button" className="btn text-btn" onClick={() => vm.open('edit', resource, item.id)}>Editar</button>
                      <button type="button" className="btn text-btn" onClick={() => vm.open('release', resource, item.id)}>Liberar</button>
                    </div>}
                  </div>)}
                </div></td>)}
              </tr>)}</tbody>
            </table>
          </div>}
      {vm.agenda.hasNextPage && <button type="button" className="btn load-more" disabled={vm.agenda.isFetchingNextPage}
        onClick={() => void vm.agenda.fetchNextPage()}>Carregar mais recursos</button>}
    </section>
    <Dialog open={!!vm.editor} title={vm.title} onClose={vm.close} onSubmit={vm.submit} pending={vm.pending} submitDisabled={vm.submitDisabled}
      submitLabel={vm.editor?.mode === 'availability' ? 'Consultar' : vm.editor?.mode === 'release' ? 'Liberar' : 'Salvar'}>
      {vm.editor && <>
        <p>{vm.editor.resource.name} · {vm.timezone}</p>
        {vm.editor.id && vm.block.isFetching && !vm.block.data ? <PageState loading /> : vm.editor.id && vm.block.isError
          ? <PageState error={vm.block.error} onRetry={() => void vm.block.refetch()} />
          : vm.editor.mode === 'release' ? <p>Confirme a liberação deste bloqueio.</p> :
            <fieldset key={vm.block.data?.version ?? vm.editor.mode} className="access-fields" disabled={vm.pending}>
              {vm.editor.mode === 'create' && <label className="field"><span>Tipo de bloqueio</span><select name="kind"><option value="internal">Interno</option><option value="maintenance">Manutenção</option></select></label>}
              {vm.editor.resource.basis === 'time_slot' && <p className="muted">Use o horário da pousada com offset. Exemplo de formato <code>2027-01-15T14:00-03:00</code>.</p>}
              <label className="field"><span>Início</span><input name="start" type={vm.editor.resource.basis === 'stay_date' ? 'date' : 'text'} defaultValue={vm.form.start} required /></label>
              <label className="field"><span>Fim exclusivo</span><input name="end" type={vm.editor.resource.basis === 'stay_date' ? 'date' : 'text'} defaultValue={vm.form.end} required /></label>
              <label className="field"><span>Quantidade</span><input name="quantity" type="number" min="1" max="2147483647" defaultValue={vm.form.quantity} required /></label>
              {vm.editor.mode !== 'availability' && <label className="field"><span>Motivo</span><textarea name="reason" defaultValue={vm.form.reason} required maxLength={1000} /></label>}
            </fieldset>}
        {vm.availabilityVisible && (vm.availability.isFetching ? <PageState loading /> : vm.availability.isError
          ? <PageState error={vm.availability.error} onRetry={() => void vm.availability.refetch()} />
          : vm.availability.data && <p role="status">{vm.availability.data.can_allocate ? 'Há capacidade para o período.' : 'Sem capacidade para a quantidade informada.'} Capacidade livre mínima {vm.availability.data.min_free}.</p>)}
        {vm.error && <p className="field-error" role="alert">{vm.error}</p>}
      </>}
    </Dialog>
  </>;
}
