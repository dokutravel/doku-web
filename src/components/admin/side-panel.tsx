'use client';

import { useEffect, useRef, type ReactNode } from 'react';

const sides = {
  left: 'mr-auto w-72 max-w-[85%] rounded-r-lg',
  right: 'ml-auto w-full sm:w-[29rem] sm:rounded-l-lg',
};

/** A modal panel against one edge of the window. Mounted only while open, so
 * whatever was typed in it is gone the next time. */
export function SidePanel({
  side,
  label,
  onClose,
  closeOnBackdrop = false,
  children,
}: {
  side: keyof typeof sides;
  label: string;
  onClose: () => void;
  closeOnBackdrop?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    // `showModal` focuses the first control, which is the close button, and it
    // ignores React's `autoFocus`: that never reaches the DOM as an attribute.
    dialog?.querySelector<HTMLElement>('[data-initial-focus]')?.focus();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (closeOnBackdrop && event.target === event.currentTarget) onClose();
      }}
      className={`my-0 h-dvh max-h-none max-w-none bg-surface text-text backdrop:bg-text/40 ${sides[side]}`}
    >
      <div className="flex min-h-full flex-col p-6">{children}</div>
    </dialog>
  );
}
