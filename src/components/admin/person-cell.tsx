import { Avatar } from '@/components/admin/avatar';
import { adminCopy } from '@/i18n/admin-es';
import type { Person } from '@/lib/admin/types';

/** Who a row is about. The name opens their details. */
export function PersonCell({ person, onOpen }: { person: Person; onOpen: () => void }) {
  const name = person.name ?? adminCopy.person.noName;
  return (
    <div className="flex items-center gap-3">
      <Avatar name={person.name ?? person.email} />
      <div className="min-w-0">
        <button
          type="button"
          onClick={onOpen}
          aria-label={adminCopy.details.open(person.name ?? person.email)}
          className="block min-h-6 max-w-full text-left text-title-small break-words text-text hover:underline"
        >
          {name}
        </button>
        <span className="block text-body-medium break-words text-text-secondary">{person.email}</span>
      </div>
    </div>
  );
}
