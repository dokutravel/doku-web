import { GiveButton } from '@/components/admin/give-button';
import { PersonName } from '@/components/admin/person-name';
import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import { planLabel } from '@/lib/admin/plan-label';
import type { PersonSummary } from '@/lib/admin/types';

/** A person on a narrow screen, where the table does not fit. */
export function PersonRow({ person, onGive }: { person: PersonSummary; onGive: () => void }) {
  const t = adminCopy.people;
  return (
    <li className="flex items-end justify-between gap-4 p-4">
      <div className="min-w-0">
        <PersonName person={person} />
        <p className="text-body-medium break-words text-text-secondary">{person.email}</p>
        <p className="mt-2 text-body-medium text-text-muted">
          {planLabel(person)} · {adminCopy.person.passes(person.passesUnused)}
        </p>
        <p className="text-body-medium text-text-secondary">
          {t.trips(person.trips)} · {t.gifts(person.gifts)} · {t.joinedOn(formatDate(person.createdAt))}
        </p>
      </div>
      <GiveButton person={person} onClick={onGive} />
    </li>
  );
}
