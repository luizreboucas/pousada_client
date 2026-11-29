import { useInfiniteQuery, useMutation } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { ApiError, errorMessage, StaleContextError } from '../../../api/api-error';
import { catalogPageSize } from '../../../api/catalog/catalog.api';
import { useScope, type ActiveScope } from '../../../app/scope/scope';
import { useServices, type Services } from '../../../app/services';
import { catalogInput, editorFields, statuses, tabs, type CatalogRow, type Kind } from './catalog-form';

function useCatalogList(kind: Kind, scope: ActiveScope, catalog: Services['catalog']) {
  return useInfiniteQuery({
    queryKey: [...scope.queryKey, 'catalog', kind],
    initialPageParam: 0,
    queryFn: ({ pageParam, signal }): Promise<CatalogRow[]> =>
      catalog[kind].list({ tenantId: scope.tenant.id, propertyId: scope.property.id }, pageParam, signal),
    getNextPageParam: (page, _, offset) => page.length === catalogPageSize ? offset + page.length : undefined,
  });
}

type Editor = { row: CatalogRow | null; action: 'save' | 'archive' };

export function useCatalogPage() {
  const scope = useScope();
  const { catalog, session, queryClient } = useServices();
  const property = { tenantId: scope.tenant.id, propertyId: scope.property.id };
  const canManage = scope.authorization.permissions.manage_catalog;
  const [kind, setKind] = useState<Kind>('categories');
  const [editor, setEditor] = useState<Editor | null>(null);
  const [validation, setValidation] = useState('');
  const categories = useCatalogList('categories', scope, catalog);
  const resources = useCatalogList('resources', scope, catalog);
  const services = useCatalogList('services', scope, catalog);
  const selected = { categories, resources, services }[kind];
  const tab = tabs.find((item) => item.kind === kind)!;

  const refresh = () => queryClient.invalidateQueries({ queryKey: [...scope.queryKey, 'catalog', kind] });
  const write = useMutation({
    mutationFn: async ({ draft, data }: { draft: Editor; data: FormData }) => {
      if (!session.isCurrent(scope.revision)) throw new StaleContextError();
      if (!canManage) throw new ApiError(403, 'forbidden', 'Sem permissão para gerenciar o catálogo.');
      const row = draft.row;
      const version = row ? { expected_version: row.version } : null;
      if (draft.action === 'archive' && row && version) {
        await catalog[kind].archive(property, row.id, version);
        return;
      }

      const input = catalogInput(kind, data, row);
      switch (input.kind) {
        case 'categories':
          return row && version ? catalog.categories.update(property, row.id, { ...input.body, ...version }) : catalog.categories.create(property, input.body);
        case 'resources':
          return row && version ? catalog.resources.update(property, row.id, { ...input.body, ...version, inventory_change_reason: input.reason }) : catalog.resources.create(property, input.body);
        case 'services':
          return row && version ? catalog.services.update(property, row.id, { ...input.body, ...version }) : catalog.services.create(property, input.body);
      }
    },
    onSuccess: async () => {
      if (!session.isCurrent(scope.revision)) return;
      setEditor(null);
      await refresh();
    },
    onError: async (error) => {
      if (session.isCurrent(scope.revision) && error instanceof ApiError && error.status === 409) await refresh();
    },
  });

  const open = (row: CatalogRow | null, action: Editor['action']) => {
    write.reset();
    setValidation('');
    setEditor({ row, action });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editor || write.isPending || !canManage) return;
    const data = new FormData(event.currentTarget);
    if (editor.action === 'save' && !String(data.get('name') ?? '').trim()) {
      setValidation('Informe um nome.');
      return;
    }
    if (editor.action === 'save' && kind === 'resources' && data.get('allocation_mode') === 'exclusive' && Number(data.get('capacity')) !== 1) {
      setValidation('Um recurso de alocação exclusiva deve ter capacidade de alocação igual a 1.');
      return;
    }
    setValidation('');
    write.mutate({ draft: editor, data });
  };
  const conflict = write.error instanceof ApiError && write.error.status === 409 && editor?.row;
  const rows = (query: typeof selected) => query.data?.pages.flat() ?? [];
  return {
    tabs, kind, setKind, tab, canManage,
    rows: rows(selected).map((row) => ({
      row, status: statuses[row.status],
      detail: 'capacity' in row ? `${row.capacity} de alocação${row.guest_capacity ? ` · ${row.guest_capacity} hóspedes` : ''}` : row.description,
      editable: canManage && row.status !== 'archived',
    })),
    read: selected,
    pending: write.isPending,
    editor,
    fields: editor?.action === 'save' ? editorFields(kind, editor.row, rows(categories), rows(resources)) : [],
    links: kind === 'resources' ? categories : kind === 'services' ? resources : null,
    error: validation || (conflict ? 'Os dados foram atualizados. Feche e reabra este cadastro para revisar a versão atual.' : write.error ? errorMessage(write.error) : ''),
    editorTitle: editor?.action === 'archive' ? `Arquivar ${tab.singular}` : editor?.row ? `Editar ${tab.singular}` : `Adicionar ${tab.singular}`,
    open, close: () => setEditor(null), submit,
  };
}
