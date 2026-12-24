'use client';

import { useState } from 'react';

import { fieldClasses } from '@/components/admin/field-classes';
import { FilterChips } from '@/components/admin/filter-chips';
import { GiveGift } from '@/components/admin/give-gift';
import { PeopleTable } from '@/components/admin/people-table';
import { PersonRow } from '@/components/admin/person-row';
import { adminCopy } from '@/i18n/admin-es';
import { filterPeople, type PeopleFilter, type PlatformFilter } from '@/lib/admin/filter-people';
import type { PersonSummary } from '@/lib/admin/types';

const t = adminCopy.people;

const filters: { value: PeopleFilter; label: string }[] = [
  { value: 'all', label: t.filterAll },
  { value: 'ungifted', label: t.filterUngifted },
  { value: 'free', label: t.filterFree },
  { value: 'comp', label: t.filterComp },
  { value: 'premium', label: t.filterPremium },
];

const platforms: { value: PlatformFilter; label: string }[] = [
  { value: 'any', label: t.platformAny },
  { value: 'android', label: adminCopy.platform.android },
  { value: 'ios', label: adminCopy.platform.ios },
];

export function PeopleScreen({ people }: { people: PersonSummary[] }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<PeopleFilter>('all');
  const [platform, setPlatform] = useState<PlatformFilter>('any');
  const [giving, setGiving] = useState<PersonSummary | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const shown = filterPeople(people, filter, platform, query);

  const give = (person: PersonSummary) => {
    setDone(null);
    setGiving(person);
  };

  return (
    <>
      <div className="flex flex-1 flex-col gap-6 p-4 lg:p-8">
        <div className="hidden lg:block">
          <h1 className="text-headline-large">{t.title}</h1>
          <p className="text-body-large text-text-secondary">{t.subtitle}</p>
        </div>

        {done && (
          <p role="status" className="rounded-md bg-success-soft px-4 py-3 text-body-large text-success">
            {done}
          </p>
        )}

        <div className="flex flex-col gap-4">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={t.searchLabel}
            placeholder={t.searchLabel}
            className={fieldClasses}
          />
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <FilterChips label={t.filterLabel} options={filters} value={filter} onChange={setFilter} />
            <FilterChips label={t.platformLabel} options={platforms} value={platform} onChange={setPlatform} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p aria-live="polite" className="text-body-medium text-text-secondary">
            {t.count(shown.length)}
          </p>
          <div className="overflow-hidden rounded-lg border border-card-border bg-surface shadow-card">
            {shown.length > 0 ? (
              <>
                <div className="hidden lg:block">
                  <PeopleTable people={shown} onGive={give} />
                </div>
                <ul className="divide-y divide-border lg:hidden">
                  {shown.map((person) => (
                    <PersonRow key={person.userId} person={person} onGive={() => give(person)} />
                  ))}
                </ul>
              </>
            ) : (
              <p className="p-6 text-body-large text-text-secondary">{people.length === 0 ? t.empty : t.noMatches}</p>
            )}
          </div>
        </div>
      </div>

      {giving && (
        <GiveGift
          initialPerson={giving}
          onClose={() => setGiving(null)}
          onDone={(message) => {
            setDone(message);
            setGiving(null);
            window.scrollTo({ top: 0 });
          }}
        />
      )}
    </>
  );
}
