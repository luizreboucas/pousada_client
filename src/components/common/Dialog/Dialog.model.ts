import { useEffect, useId, useRef } from 'react';
import type { FormEvent, ReactNode } from 'react';

export interface DialogProps {
  open: boolean;
  title: string;
  pending?: boolean;
  submitDisabled?: boolean;
  children: ReactNode;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  submitLabel?: string;
}

export function useDialog(props: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (props.open && !node.open) node.showModal();
    else if (!props.open && node.open) node.close();
  }, [props.open]);
  return { ...props, dialog, titleId, onCancel: (event: React.SyntheticEvent) => { event.preventDefault(); if (!props.pending) props.onClose(); } };
}
