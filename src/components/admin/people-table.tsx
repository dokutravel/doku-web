import { GiveButton } from '@/components/admin/give-button';
import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import { planLabel } from '@/lib/admin/plan-label';
import type { PersonSummary } from '@/lib/admin/types';

const cell = 'p-4 text-left align-top';

export function PeopleTable({
  people,
  onGive,
}: {
  people: PersonSummary[];
  onGive: (person: PersonSummary) => void;
}) {
  const t = adminCopy.people;
  return (
    <table className="w-full table-fixed">
      <thead className="border-b border-card-border text-label-medium text-text-secondary">
        <tr>
          <th scope="col" className="w-[30%] px-4 py-3 text-left">{t.columnPerson}</th>
          <th scope="col" className="w-[26%] px-4 py-3 text-left">{t.columnPlan}</th>
          <th scope="col" className="w-[9%] px-4 py-3 text-left">{t.columnTrips}</th>
          <th scope="col" className="w-[10%] px-4 py-3 text-left">{t.columnGifts}</th>
          <th scope="col" className="w-[14%] px-4 py-3 text-left">{t.columnJoined}</th>
          <th scope="col" className="w-[11%] px-4 py-3 text-left">{t.columnAction}</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {people.map((person) => (
          <tr key={person.userId}>
            <th scope="row" className={cell}>
              <span className="block text-title-medium break-words">{person.name ?? adminCopy.person.noName}</span>
              <span className="block text-body-medium break-words text-text-secondary">{person.email}</span>
            </th>
            <td className={cell}>
              <p className="text-title-small">{planLabel(person)}</p>
              <p className="text-body-medium text-text-secondary">{adminCopy.person.passes(person.passesUnused)}</p>
            </td>
            <td className={`${cell} text-body-medium`}>{person.trips}</td>
            <td className={`${cell} text-body-medium`}>{person.gifts}</td>
            <td className={`${cell} text-body-medium text-text-secondary`}>{formatDate(person.createdAt)}</td>
            <td className={cell}>
              <GiveButton person={person} onClick={() => onGive(person)} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
