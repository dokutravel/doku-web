'use client';

import { useState, type ReactNode } from 'react';
import { IoMenuOutline } from 'react-icons/io5';

import { IconButton } from '@/components/admin/icon-button';
import { SidePanel } from '@/components/admin/side-panel';
import { adminCopy } from '@/i18n/admin-es';

export function MobileMenuButton({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IconButton Icon={IoMenuOutline} label={adminCopy.nav.open} onClick={() => setOpen(true)} />
      {open && (
        <SidePanel side="left" label={adminCopy.nav.label} closeOnBackdrop onClose={() => setOpen(false)}>
          {children}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-4 min-h-11 px-3 text-left text-button-medium text-link underline underline-offset-2"
          >
            {adminCopy.nav.close}
          </button>
        </SidePanel>
      )}
    </>
  );
}
