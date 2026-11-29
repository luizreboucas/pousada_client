import { Dialog } from '../../../components/common/Dialog/Dialog';
import { PageState } from '../../../components/common/PageState/PageState';
import { useCatalogPage } from './CatalogPage.model';

export function CatalogPage() {
  const vm = useCatalogPage();
  return <>
    <div className="page-head">
      <h1>Catálogo</h1>
      {vm.canManage && <button className="btn primary" type="button" onClick={() => vm.open(null, 'save')}>Adicionar {vm.tab.singular}</button>}
    </div>
    <div className="toolbar od-cluster" role="group" aria-label="Tipos de cadastro">
      {vm.tabs.map((tab) => <button key={tab.kind} type="button" aria-pressed={vm.kind === tab.kind}
        className={vm.kind === tab.kind ? 'btn primary' : 'btn'} onClick={() => vm.setKind(tab.kind)}>{tab.label}</button>)}
    </div>
    <section className="panel" aria-label={vm.tab.label}>
      {vm.rows.length > 0 && <div className="table-wrap"><table>
        <thead><tr><th>Nome</th><th>Detalhes</th><th>Situação</th>{vm.canManage && <th>Ações</th>}</tr></thead>
        <tbody>{vm.rows.map(({ row, detail, status, editable }) => <tr key={row.id}>
          <td><strong>{row.name}</strong></td><td>{detail}</td><td>{status}</td>
          {vm.canManage && <td>{editable && <div className="od-cluster">
            <button className="btn" type="button" onClick={() => vm.open(row, 'save')}>Editar<span className="sr-only"> {row.name}</span></button>
            <button className="btn" type="button" onClick={() => vm.open(row, 'archive')}>Arquivar<span className="sr-only"> {row.name}</span></button>
          </div>}</td>}
        </tr>)}</tbody>
      </table></div>}
      {vm.read.isPending ? <PageState loading /> : vm.read.isError ? <PageState error={vm.read.error} onRetry={() => void vm.read.refetch()} />
        : !vm.rows.length && <PageState title="Nenhum cadastro" />}
      {vm.read.hasNextPage && <button className="btn text-btn load-more" type="button" disabled={vm.read.isFetchingNextPage}
        onClick={() => void vm.read.fetchNextPage()}>Carregar mais</button>}
    </section>
    <Dialog open={!!vm.editor} title={vm.editorTitle} pending={vm.pending} onClose={vm.close} onSubmit={vm.submit}
      submitLabel={vm.editor?.action === 'archive' ? 'Arquivar' : 'Salvar'}>
      {vm.editor?.action === 'archive' ? <p>Arquivar {vm.editor.row?.name}?</p> : <fieldset className="access-fields" disabled={vm.pending}>
        {vm.fields.map((field) => field.type === 'checkbox'
          ? <label key={field.name}><input name={field.name} type="checkbox" defaultChecked={field.checked} /> {field.label}</label>
          : <label className="field" key={field.name}><span>{field.label}</span>
            {field.options.length ? <select name={field.name} defaultValue={field.value} required={field.required}>
              {field.value === '' && field.required && <option value="">Selecione</option>}
              {field.options.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
            </select> : field.type === 'textarea' ? <textarea name={field.name} defaultValue={field.value} maxLength={field.max} rows={3} />
              : <input name={field.name} type={field.type ?? 'text'} defaultValue={field.value} required={field.required}
                min={field.type === 'number' ? 1 : undefined} max={field.type === 'number' ? field.max : undefined}
                maxLength={field.type !== 'number' ? field.max : undefined} pattern={field.pattern} />}
          </label>)}
        {vm.links?.isError && <PageState error={vm.links.error} onRetry={() => void vm.links?.refetch()} />}
        {vm.links?.hasNextPage && <button className="btn" type="button" disabled={vm.links.isFetchingNextPage}
          onClick={() => void vm.links?.fetchNextPage()}>Carregar mais opções de vínculo</button>}
      </fieldset>}
      {vm.error && <p className="field-error" role="alert">{vm.error}</p>}
    </Dialog>
  </>;
}
