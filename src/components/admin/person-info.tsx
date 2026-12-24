import { Phones } from '@/components/admin/phones';
import { PlanCell } from '@/components/admin/plan-cell';
import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import { formatLastSeen } from '@/lib/admin/format-last-seen';
import type { PersonSummary } from '@/lib/admin/types';

export function PersonInfo({ person, now }: { person: PersonSummary; now: number }) {
  const t = adminCopy.people;
  const facts = [
    [t.columnPlan, <PlanCell key="plan" person={person} />],
    [t.columnPasses, person.passesUnused],
    [t.columnTrips, person.trips],
    [t.columnPhone, <Phones key="phones" platforms={person.platforms} />],
    [t.columnJoined, formatDate(person.createdAt)],
    [t.columnLastSeen, formatLastSeen(person.lastSeenAt, now)],
  ] as const;
  return (
    <dl className="grid grid-cols-2 gap-4 text-body-medium">
      {facts.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="text-text-secondary">{label}</dt>
          <dd className="mt-0.5">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
