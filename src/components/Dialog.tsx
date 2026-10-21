'use client';

import { useEffect, useRef, type KeyboardEvent, type ReactNode, type SyntheticEvent } from 'react';

type DialogProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  children: ReactNode;
};

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Diálogo modal nativo: o resto da página fica inerte, o foco fica cá dentro,
// Esc fecha e, ao fechar, o foco volta ao botão que o abriu.
export function Dialog({ open, onClose, labelledBy, className = '', children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnTo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = (event: SyntheticEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return;
    onClose();
    returnTo.current?.focus();
    returnTo.current = null;
  };

  // Tab e Shift+Tab dão a volta dentro do diálogo
  const trapFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'Tab') return;
    const focusable = [...event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.closest('dialog') === event.currentTarget);
    if (!focusable.length) return;
    // O foco pode estar num elemento fora da ordem do Tab (o título, com tabIndex -1)
    const index = focusable.indexOf(document.activeElement as HTMLElement);
    if (event.shiftKey && index <= 0) {
      event.preventDefault();
      focusable[focusable.length - 1].focus();
    } else if (!event.shiftKey && index === focusable.length - 1) {
      event.preventDefault();
      focusable[0].focus();
    }
  };

  return (
    <dialog ref={ref} aria-labelledby={labelledBy} className={className} onClose={handleClose} onKeyDown={trapFocus}
      onClick={(event) => event.target === event.currentTarget && ref.current?.close()}>
      {children}
    </dialog>
  );
}
