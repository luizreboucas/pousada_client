import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import { useCallback, useRef, useState, type FormEvent } from 'react';
import { ApiError, errorMessage, StaleContextError } from '../../../api/api-error';
import { catalogPageSize } from '../../../api/catalog/catalog.api';
import { useScope, type ActiveScope } from '../../../app/scope/scope';
import { useServices } from '../../../app/services';
import { formatRate, units } from '../../../utils/pricing';
import { catalogInput, editorFields, statuses, tabs, targetValue, type CatalogRow, type Kind } from './catalog-form';

function useCatalogList<Row extends CatalogRow>(
  kind: Kind, scope: ActiveScope,
  list: (property: { tenantId: string; propertyId: string }, offset: number, signal: AbortSignal) =>
    Promise<Row[] | { items: Row[]; next_offset: number | null }>,
  enabled = true,
) {
  return useInfiniteQuery({
    queryKey: [...scope.queryKey, 'catalog', kind],
    initialPageParam: 0,
    enabled,
    queryFn: async ({ pageParam, signal }) => {
      const page = await list({ tenantId: scope.tenant.id, propertyId: scope.property.id }, pageParam, signal);
      return Array.isArray(page)
        ? { items: page, next_offset: page.length === catalogPageSize ? pageParam + page.length : null }
        : page;
    },
    getNextPageParam: (page) => page.next_offset ?? undefined,
  });
}

type Editor = { row: CatalogRow | null; action: 'save' | 'archive' };

export function useCatalogPage() {
  const scope = useScope();
  const { catalog, session, queryClient } = useServices();
  const property = { tenantId: scope.tenant.id, propertyId: scope.property.id };
  const canManage = scope.authorization.permissions.manage_catalog;
  const canUpload = scope.authorization.permissions.manage_files;
  const [kind, setKind] = useState<Kind>('categories');
  const [editor, setEditor] = useState<Editor | null>(null);
  const [validation, setValidation] = useState('');
  const uploadedPhoto = useRef<string | null>(null);
  const [preview, setPreview] = useState<{ id: string; name: string } | null>(null);
  const categories = useCatalogList('categories', scope, catalog.categories.list);
  const resources = useCatalogList('resources', scope, catalog.resources.list);
  const services = useCatalogList('services', scope, catalog.services.list);
  const media = useCatalogList('media', scope, catalog.media.list, kind === 'media');
  const rates = useCatalogList('rates', scope, catalog.rates.list, kind === 'rates');
  const policies = useCatalogList('policies', scope, catalog.policies.list, kind === 'policies');
  const selected = { categories, resources, services, media, rates, policies }[kind];
  const photo = useQuery({
    queryKey: [...scope.queryKey, 'catalog', 'media', 'content', preview?.id],
    queryFn: ({ signal }) => catalog.media.content(property, preview!.id, signal),
    enabled: !!preview,
    gcTime: 0,
  });
  const previewImage = useCallback((node: HTMLImageElement | null) => {
    if (!node || !photo.data) return;
    const url = URL.createObjectURL(photo.data);
    node.src = url;
    return () => URL.revokeObjectURL(url);
  }, [photo.data]);
  const tab = tabs.find((item) => item.kind === kind)!;
  const commercial = kind === 'media' || kind === 'rates' || kind === 'policies';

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
        case 'media': {
          const file = data.get('file');
          const replacing = file instanceof File && !!file.name;
          let fileId = replacing ? uploadedPhoto.current : row && 'file_id' in row ? row.file_id : null;
          if (replacing && !canUpload) throw new ApiError(403, 'forbidden', 'Sem permissão para enviar fotos.');
          if (replacing && !fileId) {
            const uploaded = await catalog.uploadPhoto(property.tenantId, file);
            if (!session.isCurrent(scope.revision)) throw new StaleContextError();
            fileId = uploadedPhoto.current = uploaded.id;
          }
          if (!fileId) throw new ApiError(422, 'missing_photo', 'Selecione uma foto.');
          const body = { ...input.body, file_id: fileId };
          return row && version ? catalog.media.update(property, row.id, { ...body, ...version }) : catalog.media.create(property, body);
        }
        case 'rates':
          return row && version ? catalog.rates.update(property, row.id, { ...input.body, ...version }) : catalog.rates.create(property, input.body);
        case 'policies':
          return row && version ? catalog.policies.update(property, row.id, { ...input.body, ...version }) : catalog.policies.create(property, input.body);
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
      setPreview(null);
      await refresh();
    },
    onError: async (error) => {
      if (session.isCurrent(scope.revision) && error instanceof ApiError && error.status === 409) await refresh();
    },
  });

  const open = (row: CatalogRow | null, action: Editor['action']) => {
    uploadedPhoto.current = null;
    write.reset();
    setValidation('');
    setEditor({ row, action });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editor || write.isPending || !canManage) return;
    const data = new FormData(event.currentTarget);
    if (editor.action === 'save' && !commercial && !String(data.get('name') ?? '').trim()) {
      setValidation('Informe um nome.');
      return;
    }
    if (editor.action === 'save' && kind === 'resources' && data.get('allocation_mode') === 'exclusive' && Number(data.get('capacity')) !== 1) {
      setValidation('Um recurso de alocação exclusiva deve ter capacidade de alocação igual a 1.');
      return;
    }
    if (editor.action === 'save' && commercial) {
      const start = String(data.get('valid_from') ?? '');
      const end = String(data.get('valid_until') ?? '');
      if (start && end && Date.parse(`${start}${kind === 'rates' ? '' : 'Z'}`) >= Date.parse(`${end}${kind === 'rates' ? '' : 'Z'}`)) {
        setValidation('A vigência final deve ser posterior à inicial.');
        return;
      }
      if (kind === 'rates' && (!Number.isSafeInteger(Number(data.get('amount_minor'))) || Number(data.get('amount_minor')) < 0)) {
        setValidation('Informe um valor inteiro entre zero e 9.007.199.254.740.991 unidades mínimas.');
        return;
      }
      if (kind === 'rates' && !data.get('target')) {
        setValidation('Selecione uma categoria ou serviço para a tarifa.');
        return;
      }
    }
    setValidation('');
    write.mutate({ draft: editor, data });
  };
  const conflict = write.error instanceof ApiError && write.error.status === 409;
  const conflictMessage = (kind === 'rates' || kind === 'policies') && editor?.action === 'save'
    ? 'O catálogo retornou um conflito. Revise o vínculo e a vigência para evitar sobreposição. Se o registro mudou, feche e reabra o cadastro.'
    : 'Os dados foram atualizados. Feche e reabra este cadastro para revisar a versão atual.';
  const allRows = <Row extends CatalogRow,>(query: { data?: { pages: { items: Row[] }[] } }) =>
    query.data?.pages.flatMap((page) => page.items) ?? [];
  const coreRows = [...allRows(categories), ...allRows(resources), ...allRows(services)];
  const nameFor = (row: CatalogRow) => {
    if ('name' in row) return row.name;
    if ('caption' in row) return row.caption || 'Foto do catálogo';
    if ('content' in row) return row.code;
    return `${formatRate(row.amount_minor, row.currency)} · ${units[row.price_unit]}`;
  };
  const targetFor = (row: CatalogRow) => {
    const target = targetValue(row);
    if (!target) return 'Pousada inteira';
    const id = target.split(':')[1];
    return coreRows.find((item) => item.id === id)?.name ?? 'Vínculo cadastrado';
  };
  const validityLabel = (row: CatalogRow) => {
    if (!('valid_from' in row) || (!row.valid_from && !row.valid_until)) return '';
    const format = (value: string) => value.includes('T')
      ? `${value.slice(0, 10).split('-').reverse().join('/')} ${value.slice(11, 16)} UTC`
      : value.split('-').reverse().join('/');
    return [
      row.valid_from && `Desde ${format(row.valid_from)}`,
      row.valid_until && `Até ${format(row.valid_until)} (exclusivo)`,
    ].filter(Boolean).join(' · ');
  };
  const links = commercial ? [categories, ...(kind === 'rates' ? [] : [resources]), services]
    : kind === 'resources' ? [categories] : kind === 'services' ? [resources] : [];
  return {
    tabs, kind, setKind: (next: Kind) => { setPreview(null); setKind(next); }, tab, canAdd: canManage && (kind !== 'media' || canUpload),
    rows: allRows<CatalogRow>(selected).map((row) => ({
      row, name: nameFor(row), status: statuses[row.status],
      detail: commercial ? targetFor(row) : 'capacity' in row
        ? `${row.capacity} de alocação${row.guest_capacity ? ` · ${row.guest_capacity} hóspedes` : ''}`
        : 'description' in row ? row.description : '',
      editable: canManage && row.status !== 'archived' && (!('amount_minor' in row) || Number.isSafeInteger(row.amount_minor)),
      canArchive: canManage && row.status !== 'archived',
      validity: validityLabel(row),
      policyText: 'content' in row ? row.content : '',
      canPreview: kind === 'media' && row.status !== 'archived',
    })),
    showActions: canManage || kind === 'media',
    preview, photo, previewImage, openPreview: (row: CatalogRow) => setPreview({ id: row.id, name: nameFor(row) }),
    closePreview: () => setPreview(null),
    read: selected,
    pending: write.isPending,
    editor,
    archiveName: editor?.row ? nameFor(editor.row) : '',
    fields: editor?.action === 'save' ? editorFields(kind, editor.row, allRows(categories), allRows(resources), allRows(services)).filter((field) => field.type !== 'file' || canUpload) : [],
    links: links.map((query) => ({
      key: query === categories ? 'Categorias' : query === resources ? 'Recursos' : 'Serviços',
      query,
    })),
    resetPhoto: () => { uploadedPhoto.current = null; },
    error: validation || (conflict && (editor?.row || kind === 'rates' || kind === 'policies') ? conflictMessage : write.error ? errorMessage(write.error) : ''),
    editorTitle: editor?.action === 'archive' ? `Arquivar ${tab.singular}` : editor?.row ? `Editar ${tab.singular}` : `Adicionar ${tab.singular}`,
    open, close: () => setEditor(null), submit,
  };
}
