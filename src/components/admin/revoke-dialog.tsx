'use client';

import { useState, useTransition } from 'react';

import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { adminCopy } from '@/i18n/admin-es';
import { revokeGift } from '@/lib/actions/admin-gifts';
import type { Gift } from '@/lib/admin/types';

export function RevokeDialog({ gift, onClose }: { gift: Gift; onClose: () => void }) {
  const t = adminCopy.revoke;
  const [error, setError] = useState<string | null>(null);
  const [busy, start] = useTransition();
  const name = gift.name ?? gift.email;

  const revoke = () =>
    start(async () => {
      setError(null);
      try {
        const { status } = await revokeGift(gift.id);
        if (status === 'ok') onClose();
        else setError(t.error);
      } catch {
        setError(t.error);
      }
    });

  return (
    <ConfirmDialog
      danger
      title={t.title}
      body={gift.kind === 'annual' ? t.annualBody(name) : t.passBody(name, gift.passesUnused ?? 0)}
      confirmLabel={t.confirm}
      busyLabel={t.confirming}
      cancelLabel={t.cancel}
      busy={busy}
      error={error}
      onConfirm={revoke}
      onCancel={onClose}
    />
  );
}
