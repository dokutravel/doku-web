'use client';

import { PeopleBrowser } from '@/components/admin/people-browser';
import { Phones } from '@/components/admin/phones';
import { PlanCell } from '@/components/admin/plan-cell';
import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import { formatLastSeen } from '@/lib/admin/format-last-seen';
import { planLabel } from '@/lib/admin/plan-label';
import type { PersonWithGifts } from '@/lib/admin/types';

const t = adminCopy.people;

export function PeopleScreen({
  people,
  now,
  editable,
}: {
  people: PersonWithGifts[];
  now: number;
  /** Whether this admin may give and take back gifts. */
  editable: boolean;
}) {
  return (
    <PeopleBrowser
      title={t.title}
      subtitle={t.subtitle}
      searchLabel={t.searchLabel}
      people={people}
      now={now}
      editable={editable}
      filters={[
        { value: 'all', label: t.filterAll },
        { value: 'free', label: t.filterFree },
        { value: 'comp', label: t.filterComp },
        { value: 'premium', label: t.filterPremium },
      ]}
      matches={(person, filter) => filter === 'all' || person.plan === filter}
      columns={() => [
        { label: t.columnPhone, width: 10, render: (person) => <Phones platforms={person.platforms} /> },
        { label: t.columnPlan, width: 19, render: (person) => <PlanCell person={person} /> },
        { label: t.columnPasses, width: 12, render: (person) => person.passesUnused },
        { label: t.columnTrips, width: 8, render: (person) => person.trips },
        { label: t.columnJoined, width: 12, render: (person) => formatDate(person.createdAt) },
        { label: t.columnLastSeen, width: 12, render: (person) => formatLastSeen(person.lastSeenAt, now) },
      ]}
      rowDetail={(person) => `${planLabel(person)} · ${t.trips(person.trips)}`}
    />
  );
}
