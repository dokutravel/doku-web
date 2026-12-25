import type { ReactNode } from 'react';

import { Avatar } from '@/components/admin/avatar';
import { PlatformIcons } from '@/components/admin/platform-icons';
import { adminCopy } from '@/i18n/admin-es';
import type { PersonWithGifts } from '@/lib/admin/types';

/** A person on a narrow screen, where the table does not fit. */
export function PersonRow({
  person,
  detail,
  action,
  onOpen,
}: {
  person: PersonWithGifts;
  detail: string;
  action?: ReactNode;
  onOpen: () => void;
}) {
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <Avatar name={person.name ?? person.email} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2">
          <button
            type="button"
            onClick={onOpen}
            aria-label={adminCopy.details.open(person.name ?? person.email)}
            className="min-h-6 max-w-full text-left text-title-small break-words"
          >
            {person.name ?? adminCopy.person.noName}
          </button>
          <PlatformIcons platforms={person.platforms} />
        </div>
        <p className="text-body-medium break-words text-text-secondary">{person.email}</p>
        <p className="text-body-medium break-words text-text-muted">{detail}</p>
      </div>
      {action}
    </li>
  );
}
