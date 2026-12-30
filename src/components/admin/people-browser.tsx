'use client';

import { useState, type ReactNode } from 'react';

import { DataTable, type Column } from '@/components/admin/data-table';
import { fieldClasses } from '@/components/admin/field-classes';
import { FilterChips } from '@/components/admin/filter-chips';
import { GiveGift } from '@/components/admin/give-gift';
import { PersonCell } from '@/components/admin/person-cell';
import { PersonDetails } from '@/components/admin/person-details';
import { PersonRow } from '@/components/admin/person-row';
import { PlatformSelect } from '@/components/admin/platform-select';
import { RevokeDialog } from '@/components/admin/revoke-dialog';
import { adminCopy } from '@/i18n/admin-es';
import { matchesPerson, type PlatformFilter } from '@/lib/admin/matches-person';
import type { Gift, PersonWithGifts } from '@/lib/admin/types';

const t = adminCopy.people;

/** People in a table, with a search, filters and the details of whoever is
 * picked. Each section brings its own columns and filters. */
export function PeopleBrowser<Filter extends string>({
  title,
  subtitle,
  searchLabel,
  people,
  now,
  editable,
  filters,
  matches,
  columns,
  rowDetail,
  rowAction,
}: {
  title: string;
  subtitle: string;
  searchLabel: string;
  people: PersonWithGifts[];
  now: number;
  /** Whether this admin may give and take back gifts. */
  editable: boolean;
  /** The first one is what the section opens with. */
  filters: readonly [{ value: Filter; label: string }, ...{ value: Filter; label: string }[]];
  matches: (person: PersonWithGifts, filter: Filter) => boolean;
  /** What follows the person's own column, given how to start a gift. */
  columns: (give: (person: PersonWithGifts) => void) => Column<PersonWithGifts>[];
  /** The columns in one line, for a narrow screen. */
  rowDetail: (person: PersonWithGifts) => string;
  rowAction?: (person: PersonWithGifts, give: () => void) => ReactNode;
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>(filters[0].value);
  const [platform, setPlatform] = useState<PlatformFilter>('any');
  const [openId, setOpenId] = useState<string | null>(null);
  const [giving, setGiving] = useState<PersonWithGifts | null>(null);
  const [revoking, setRevoking] = useState<Gift | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const shown = people.filter((person) => matches(person, filter) && matchesPerson(person, platform, query));
  // Looked up on every render, so the details follow a gift just given or taken.
  const open = people.find((person) => person.userId === openId);

  const give = (person: PersonWithGifts) => {
    setDone(null);
    setGiving(person);
  };

  const table: Column<PersonWithGifts>[] = [
    {
      label: t.columnPerson,
      width: 27,
      render: (person) => <PersonCell person={person} onOpen={() => setOpenId(person.userId)} />,
    },
    ...columns(give),
  ];

  return (
    <>
      <div className="flex flex-1 flex-col gap-5 p-4 lg:p-8">
        <div className="hidden lg:block">
          <h1 className="text-headline-large">{title}</h1>
          <p className="text-body-large text-text-secondary">{subtitle}</p>
        </div>

        {done && (
          <p role="status" className="rounded-md bg-success-soft px-4 py-3 text-body-large text-success">
            {done}
          </p>
        )}

        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={searchLabel}
            placeholder={searchLabel}
            className={`${fieldClasses} xl:min-w-0 xl:flex-1`}
          />
          <div className="flex flex-wrap gap-3">
            <FilterChips label={t.filterLabel} options={filters} value={filter} onChange={setFilter} />
            <PlatformSelect value={platform} onChange={setPlatform} />
          </div>
        </div>

        <div className="overflow-hidden rounded-md border border-card-border bg-surface shadow-card">
          {shown.length > 0 ? (
            <>
              <div className="hidden lg:block">
                <DataTable columns={table} rows={shown} rowKey={(person) => person.userId} selected={openId} />
              </div>
              <ul className="divide-y divide-border lg:hidden">
                {shown.map((person) => (
                  <PersonRow
                    key={person.userId}
                    person={person}
                    detail={rowDetail(person)}
                    action={rowAction?.(person, () => give(person))}
                    onOpen={() => setOpenId(person.userId)}
                  />
                ))}
              </ul>
            </>
          ) : (
            <p className="p-6 text-body-large text-text-secondary">{people.length === 0 ? t.empty : t.noMatches}</p>
          )}
        </div>
        <p aria-live="polite" className="text-body-medium text-text-secondary">
          {t.count(shown.length)}
        </p>
      </div>

      {open && (
        <PersonDetails
          key={open.userId}
          person={open}
          now={now}
          editable={editable}
          onClose={() => setOpenId(null)}
          onGive={() => give(open)}
          onRevoke={(gift) => {
            setDone(null);
            setRevoking(gift);
          }}
        />
      )}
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
      {revoking && <RevokeDialog gift={revoking} onClose={() => setRevoking(null)} />}
    </>
  );
}
