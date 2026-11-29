import { useCallback } from 'react';

export function useBlobImage(blob: Blob | undefined) {
  return useCallback((node: HTMLImageElement | null) => {
    if (!node || !blob) return;
    const url = URL.createObjectURL(blob);
    node.src = url;
    return () => URL.revokeObjectURL(url);
  }, [blob]);
}
