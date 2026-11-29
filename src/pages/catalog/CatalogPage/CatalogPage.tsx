import { Dialog } from '../../../components/common/Dialog/Dialog';
import { PageState } from '../../../components/common/PageState/PageState';
import { useCatalogPage } from './CatalogPage.model';

export function CatalogPage() {
  const vm = useCatalogPage();
  return <>
    <div className="page-head">
      <h1>Catálogo</h1>
      {vm.canAdd && <button className="btn primary" type="button" onClick={() => vm.open(null, 'save')}>Adicionar {vm.tab.singular}</button>}
    </div>
    <div className="toolbar od-cluster" role="group" aria-label="Tipos de cadastro">
      {vm.tabs.map((tab) => <button key={tab.kind} type="button" aria-pressed={vm.kind === tab.kind}
        className={vm.kind === tab.kind ? 'btn primary' : 'btn'} onClick={() => vm.setKind(tab.kind)}>{tab.label}</button>)}
    </div>
    <section className="panel" aria-label={vm.tab.label}>
      {vm.rows.length > 0 && <div className="table-wrap"><table>
        <thead><tr><th>Nome</th><th>Detalhes</th><th>Situação</th>{vm.showActions && <th>Ações</th>}</tr></thead>
        <tbody>{vm.rows.map(({ row, name, detail, status, editable, canArchive, canPreview, validity, policyText }) => <tr key={row.id}>
          <td><strong>{name}</strong></td><td>{detail}{validity && <div className="muted">{validity}</div>}
            {policyText && <details><summary>Ler política</summary><p className="catalog-policy-text">{policyText}</p></details>}
          </td><td>{status}</td>
          {vm.showActions && <td><div className="od-cluster">
            {canPreview && <button className="btn" type="button" onClick={() => vm.openPreview(row)}>Ver foto<span className="sr-only"> {name}</span></button>}
            {editable && <button className="btn" type="button" onClick={() => vm.open(row, 'save')}>Editar<span className="sr-only"> {name}</span></button>}
            {canArchive && <button className="btn" type="button" onClick={() => vm.open(row, 'archive')}>Arquivar<span className="sr-only"> {name}</span></button>}
          </div></td>}
        </tr>)}</tbody>
      </table></div>}
      {vm.read.isPending ? <PageState loading /> : vm.read.isError ? <PageState error={vm.read.error} onRetry={() => void vm.read.refetch()} />
        : !vm.rows.length && <PageState title="Nenhum cadastro" />}
      {vm.read.hasNextPage && <button className="btn text-btn load-more" type="button" disabled={vm.read.isFetchingNextPage}
        onClick={() => void vm.read.fetchNextPage()}>Carregar mais</button>}
    </section>
    {vm.preview && <section className="panel form-panel spaced" aria-label="Foto do catálogo">
      <div className="section-head"><h2>{vm.preview.name}</h2><button className="btn" type="button" onClick={vm.closePreview}>Fechar foto</button></div>
      {vm.photo.isPending ? <PageState loading /> : vm.photo.isError
        ? <PageState error={vm.photo.error} onRetry={() => void vm.photo.refetch()} />
        : <img ref={vm.previewImage} className="catalog-photo-preview" alt={vm.preview.name} />}
    </section>}
    <Dialog open={!!vm.editor} title={vm.editorTitle} pending={vm.pending} onClose={vm.close} onSubmit={vm.submit}
      submitLabel={vm.editor?.action === 'archive' ? 'Arquivar' : 'Salvar'}>
      {vm.editor?.action === 'archive' ? <p>Arquivar {vm.archiveName}?</p> : <fieldset className="access-fields" disabled={vm.pending}>
        {vm.fields.map((field) => field.type === 'checkbox'
          ? <label key={field.name}><input name={field.name} type="checkbox" defaultChecked={field.checked} /> {field.label}</label>
          : <label className="field" key={field.name}><span>{field.label}</span>
            {field.choices ? <select name={field.name} defaultValue={field.value} required={field.required}>
              {field.value === '' && field.required && <option value="">Selecione</option>}
              {field.options.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
            </select> : field.type === 'textarea' ? <textarea name={field.name} defaultValue={field.value} maxLength={field.max} rows={3} />
              : field.type === 'file' ? <input type="file" name={field.name} accept=".jpg,.jpeg,.png,.webp" required={field.required} onChange={vm.resetPhoto} />
              : <input name={field.name} type={field.type ?? 'text'} defaultValue={field.value} required={field.required}
                min={field.type === 'number' ? field.min ?? 1 : undefined} max={field.type === 'number' ? field.max : undefined}
                step={field.type === 'datetime-local' ? '0.001' : undefined}
                maxLength={field.type !== 'number' ? field.max : undefined} pattern={field.pattern} />}
            {field.hint && <small>{field.hint}</small>}
          </label>)}
        {vm.links.map(({ key, query }) => <div key={key} hidden={!query.isError && !query.hasNextPage}>
          {query.isError && <PageState error={query.error} onRetry={() => void query.refetch()} />}
          {query.hasNextPage && <button className="btn" type="button" disabled={query.isFetchingNextPage}
            onClick={() => void query.fetchNextPage()}>Carregar mais opções de {key.toLowerCase()}</button>}
        </div>)}
      </fieldset>}
      {vm.error && <p className="field-error" role="alert">{vm.error}</p>}
    </Dialog>
  </>;
}
