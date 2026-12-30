'use client';

import { useState } from 'react';
import { IoCloseOutline } from 'react-icons/io5';

import { AddMemberForm } from '@/components/admin/add-member-form';
import { FindPersonForm } from '@/components/admin/find-person-form';
import { IconButton } from '@/components/admin/icon-button';
import { SidePanel } from '@/components/admin/side-panel';
import { adminCopy } from '@/i18n/admin-es';
import type { Person } from '@/lib/admin/types';

/** Two steps on purpose, like a gift: the name is what catches a mistyped email
 * that belongs to somebody else. */
export function AddMember({ onClose, onDone }: { onClose: () => void; onDone: (message: string) => void }) {
  const t = adminCopy.team;
  const [person, setPerson] = useState<Person | null>(null);

  return (
    <SidePanel side="right" label={t.addTitle} onClose={onClose}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-title-large">{t.addTitle}</h2>
        <IconButton Icon={IoCloseOutline} label={adminCopy.give.close} onClick={onClose} />
      </div>
      {person ? (
        <AddMemberForm person={person} onChangePerson={() => setPerson(null)} onDone={onDone} />
      ) : (
        <FindPersonForm onFound={setPerson} />
      )}
    </SidePanel>
  );
}
