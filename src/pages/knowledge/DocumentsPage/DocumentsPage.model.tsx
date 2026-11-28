import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { useScope } from '../../../app/scope/scope';
import { useServices } from '../../../app/services';
import { ApiError, errorMessage } from '../../../api/api-error';
import { formatDate } from '../../../utils/format';
import { downloadBlob } from '../../../utils/download';

export function useDocumentsPage() {
  const { knowledge: api, session } = useServices();
  const scope = useScope();
  const client = useQueryClient();
  const key = [...scope.queryKey, 'knowledge'];
  const [params, setParams] = useSearchParams();
  const id = params.get('documento') ?? '';
  const [version, setVersion] = useState<number | undefined>();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [editor, setEditor] = useState<'new' | 'version' | null>(null);
  const [source, setSource] = useState<'text' | 'file'>('file');
  const [action, setAction] = useState<'publish' | 'retire' | null>(null);
  const intent = useRef({ signature: '', key: '' });
  const actionIntent = useRef({ signature: '', key: '' });
  const canManage = scope.authorization.permissions.manage_files;
  const documents = useInfiniteQuery({ queryKey: [...key, 'list'], queryFn: ({ pageParam, signal }) => api.documents(scope.tenant.id, pageParam, signal), initialPageParam: 0, getNextPageParam: (last) => last.next_offset ?? undefined, refetchInterval: 10_000 });
  const rows = documents.data?.pages.flatMap((page) => page.items).filter((item) => (!filter || item.publication_status === filter || item.processing_status === filter)
    && `${item.title} ${item.category ?? ''}`.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR'))).map((item) => ({ ...item, displayStatus: item.processing_status !== 'ready' ? item.processing_status : item.publication_status, date: formatDate(item.version_created_at, scope.property.timezone) })) ?? [];
  const detail = useQuery({ queryKey: [...key, id, 'detail', version], queryFn: ({ signal }) => api.detail(scope.tenant.id, id, version, signal), enabled: !!id, refetchInterval: 5_000 });
  const publication = useQuery({ queryKey: [...key, id, 'publication'], queryFn: ({ signal }) => api.publication(scope.tenant.id, id, signal), enabled: !!id, refetchInterval: 5_000 });
  const publishing = !!publication.data?.latest_operation && ['queued', 'preparing', 'verifying'].includes(publication.data.latest_operation.status);
  const versions = useInfiniteQuery({ queryKey: [...key, id, 'versions'], queryFn: ({ pageParam, signal }) => api.versions(scope.tenant.id, id, pageParam, signal), initialPageParam: 0, getNextPageParam: (last) => last.next_offset ?? undefined, enabled: !!id });
  const chunks = useInfiniteQuery({ queryKey: [...key, id, 'chunks', detail.data?.version], queryFn: ({ pageParam, signal }) => api.chunks(scope.tenant.id, id, detail.data!.version, pageParam, signal), initialPageParam: 0, getNextPageParam: (last) => last.next_offset ?? undefined, enabled: !!detail.data && detail.data.processing_status === 'ready' });
  const invalidate = () => { if (session.isCurrent(scope.revision)) void client.invalidateQueries({ queryKey: key }); };
  const create = useMutation({
    mutationFn: async (form: FormData) => {
      const file = form.get('file');
      const title = String(form.get('title') ?? '').trim();
      const sourceText = String(form.get('text') ?? '').trim();
      const category = String(form.get('category') ?? '').trim() || null;
      if (source === 'file' && (!(file instanceof File) || !file.size)) throw new ApiError(422, 'missing_file', 'Escolha um arquivo.');
      if (source === 'text' && !sourceText) throw new ApiError(422, 'missing_text', 'Escreva o conteúdo do documento.');
      const propertyId = form.get('scope') === 'company' ? null : scope.property.id;
      const signature = JSON.stringify([editor, id, detail.data?.version, source, title, sourceText, category, propertyId, file instanceof File ? [file.name, file.size, file.lastModified] : null]);
      if (intent.current.signature !== signature) intent.current = { signature, key: crypto.randomUUID() };
      const requestKey = intent.current.key;
      if (source === 'text') return editor === 'version'
        ? api.newTextVersion(scope.tenant.id, id, { client_request_key: requestKey, expected_version: detail.data!.version, source_text: sourceText, category, language: 'pt-BR', property_id: propertyId })
        : api.createText(scope.tenant.id, { client_request_key: requestKey, title, source_text: sourceText, category, language: 'pt-BR', property_id: propertyId });
      const body = new FormData();
      body.set('file', file as File); body.set('client_request_key', requestKey); body.set('language', 'pt-BR');
      if (propertyId) body.set('property_id', propertyId);
      if (category) body.set('category', category);
      if (editor === 'version') body.set('expected_version', String(detail.data!.version));
      else body.set('title', title);
      return editor === 'version' ? api.newUploadVersion(scope.tenant.id, id, body) : api.createUpload(scope.tenant.id, body);
    },
    onSuccess: (result) => { if (session.isCurrent(scope.revision)) { setEditor(null); setVersion(undefined); setParams({ documento: result.document_id }); invalidate(); } },
    onError: (error) => { if (error instanceof ApiError && error.status === 409) invalidate(); },
  });
  const operation = useMutation({
    mutationFn: async () => {
      if (!detail.data || !publication.data || publication.isError) throw new ApiError(409, 'conflict', 'Atualize o documento antes de continuar.');
      const signature = `${action}:${id}:${detail.data.version_id}:${publication.data.publication_revision}`;
      if (actionIntent.current.signature !== signature) actionIntent.current = { signature, key: crypto.randomUUID() };
      const body = { client_request_key: actionIntent.current.key, expected_publication_revision: publication.data.publication_revision };
      return action === 'publish'
        ? api.publish(scope.tenant.id, id, detail.data.version_id, { ...body, expected_current_version_id: publication.data.current_published_version_id })
        : api.retire(scope.tenant.id, id, body);
    },
    onSuccess: () => { if (session.isCurrent(scope.revision)) setAction(null); },
    onSettled: invalidate,
  });
  const retry = useMutation({ mutationFn: () => api.retry(scope.tenant.id, id, detail.data!.version, { client_request_key: crypto.randomUUID(), expected_generation: detail.data!.job.generation }), onSettled: invalidate });
  const retryPublication = useMutation({
    mutationFn: () => {
      const state = publication.data;
      const versionId = state?.latest_operation?.document_version_id;
      if (!state || !versionId) throw new ApiError(409, 'conflict', 'Atualize a publicação antes de tentar novamente.');
      return api.retryPublication(scope.tenant.id, id, versionId, { client_request_key: crypto.randomUUID(), expected_publication_revision: state.publication_revision, expected_attempt_generation: state.latest_operation!.attempt_generation });
    },
    onSettled: invalidate,
  });
  const download = useMutation({ mutationFn: async () => { if (!detail.data?.file) return; const file = detail.data.file; const blob = await api.downloadFile(scope.tenant.id, file.id); if (session.isCurrent(scope.revision)) downloadBlob(blob, file.original_name); } });
  const semantic = useMutation({ mutationFn: (question: string) => api.search(scope.tenant.id, { question, property_id: scope.property.id, metadata_matches: [], max_sources: 8 }) });
  return {
    scope, canManage, documents, rows, detail, publication, publishing, chunks, chunkList: chunks.data?.pages.flatMap((page) => page.items) ?? [], versions, versionList: versions.data?.pages.flatMap((page) => page.items) ?? [], id, version, setVersion, search, setSearch, filter, setFilter, editor, source, setSource, action, create, operation, retry, retryPublication, download, semantic,
    select: (value: string) => { setParams(value ? { documento: value } : {}); setVersion(undefined); operation.reset(); },
    openEditor: (mode: 'new' | 'version') => { create.reset(); intent.current = { signature: '', key: '' }; setSource('file'); setEditor(mode); },
    closeEditor: () => { if (!create.isPending) setEditor(null); },
    submitDocument: (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); create.mutate(new FormData(event.currentTarget)); },
    openAction: (value: 'publish' | 'retire') => { operation.reset(); setAction(value); },
    closeAction: () => { if (!operation.isPending) setAction(null); },
    submitAction: (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); operation.mutate(); },
    submitSearch: (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); const question = String(new FormData(event.currentTarget).get('question') ?? '').trim(); if (question) semantic.mutate(question); },
    createError: create.error ? errorMessage(create.error) : '',
    operationError: operation.error || retry.error || retryPublication.error || download.error ? errorMessage(operation.error ?? retry.error ?? retryPublication.error ?? download.error) : '',
    formatVersion: (value: string) => formatDate(value, scope.property.timezone),
  };
}
