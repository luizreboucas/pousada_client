import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { DocumentsPage } from './DocumentsPage';

const { useDocumentsPage } = vi.hoisted(() => ({ useDocumentsPage: vi.fn() }));
vi.mock('./DocumentsPage.model', () => ({ useDocumentsPage }));

afterEach(cleanup);

it.each([
  { indexId: null, indexReady: false, disabled: false },
  { indexId: 'active-index', indexReady: false, disabled: true },
  { indexId: 'active-index', indexReady: true, disabled: false },
])('publicação com índice $indexId e versão disponível no índice: $indexReady', ({
  indexId, indexReady, disabled,
}) => {
  const openAction = vi.fn();
  useDocumentsPage.mockReturnValue({
    id: 'document-id',
    canManage: true,
    search: '',
    filter: '',
    documents: {},
    rows: [],
    detail: {
      data: {
        title: 'FAQ',
        version: 1,
        document_status: 'active',
        processing_status: 'ready',
        publication_status: 'draft',
        active_index_id: indexId,
        active_index_ready: indexReady,
      },
    },
    publication: { data: { latest_operation: null } },
    chunks: {},
    chunkList: [],
    versions: {},
    versionList: [],
    semantic: {},
    scope: { property: { name: 'Pousada de teste' } },
    create: {},
    operation: {},
    openAction,
  });

  render(<DocumentsPage />);
  const publish = screen.getByRole<HTMLButtonElement>('button', { name: 'Publicar versão' });
  expect(publish.disabled).toBe(disabled);
  if (!disabled) {
    fireEvent.click(publish);
    expect(openAction).toHaveBeenCalledWith('publish');
  }
});
