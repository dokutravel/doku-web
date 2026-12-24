'use client';

import { useState } from 'react';
import { IoCloseOutline } from 'react-icons/io5';

import { FindPersonForm } from '@/components/admin/find-person-form';
import { GiftOptionsForm } from '@/components/admin/gift-options-form';
import { IconButton } from '@/components/admin/icon-button';
import { SidePanel } from '@/components/admin/side-panel';
import { adminCopy } from '@/i18n/admin-es';
import type { Person } from '@/lib/admin/types';

/** Two steps on purpose: seeing the person's name before choosing the gift is
 * what catches a mistyped email that belongs to somebody else. */
export function GiveGift({
  initialPerson = null,
  onClose,
  onDone,
}: {
  /** Skips the search when the person was picked from a list. */
  initialPerson?: Person | null;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  const t = adminCopy.give;
  const [person, setPerson] = useState<Person | null>(initialPerson);

  return (
    <SidePanel side="right" label={t.title} onClose={onClose}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-title-large">{t.title}</h2>
        <IconButton Icon={IoCloseOutline} label={t.close} onClick={onClose} />
      </div>
      {person ? (
        <GiftOptionsForm person={person} onChangePerson={() => setPerson(null)} onCancel={onClose} onDone={onDone} />
      ) : (
        <FindPersonForm onFound={setPerson} />
      )}
    </SidePanel>
  );
}
