'use client';

import { useState } from 'react';
import { IoGiftOutline } from 'react-icons/io5';

import { fieldClasses } from '@/components/admin/field-classes';
import { FilterChips } from '@/components/admin/filter-chips';
import { GiftRow } from '@/components/admin/gift-row';
import { GiftTable } from '@/components/admin/gift-table';
import { GiveGift } from '@/components/admin/give-gift';
import { RevokeDialog } from '@/components/admin/revoke-dialog';
import { Button } from '@/components/button';
import { adminCopy } from '@/i18n/admin-es';
import { filterGifts, type GiftFilter } from '@/lib/admin/filter-gifts';
import type { Gift } from '@/lib/admin/types';

const t = adminCopy.list;

const filters: { value: GiftFilter; label: string }[] = [
  { value: 'all', label: t.filterAll },
  { value: 'live', label: t.filterLive },
  { value: 'ending', label: t.filterEnding },
  { value: 'over', label: t.filterOver },
];

export function GiftsScreen({ gifts, now }: { gifts: Gift[]; now: number }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<GiftFilter>('all');
  const [giving, setGiving] = useState(false);
  const [revoking, setRevoking] = useState<Gift | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const shown = filterGifts(gifts, filter, query, now);

  const give = () => {
    setDone(null);
    setGiving(true);
  };
  const askRevoke = (gift: Gift) => {
    setDone(null);
    setRevoking(gift);
  };
  const giveIcon = <IoGiftOutline aria-hidden className="size-5" />;

  return (
    <>
      <div className="flex flex-1 flex-col gap-6 p-4 lg:p-8">
        <div className="hidden items-center justify-between gap-4 lg:flex">
          <div>
            <h1 className="text-headline-large">{t.title}</h1>
            <p className="text-body-large text-text-secondary">{t.subtitle}</p>
          </div>
          <Button icon={giveIcon} onClick={give}>
            {adminCopy.give.title}
          </Button>
        </div>

        {done && (
          <p role="status" className="rounded-md bg-success-soft px-4 py-3 text-body-large text-success">
            {done}
          </p>
        )}

        <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={t.searchLabel}
            placeholder={t.searchLabel}
            className={`${fieldClasses} xl:flex-1`}
          />
          <FilterChips label={t.filterLabel} options={filters} value={filter} onChange={setFilter} />
        </div>

        <div className="overflow-hidden rounded-lg border border-card-border bg-surface shadow-card">
          {shown.length > 0 ? (
            <>
              <div className="hidden lg:block">
                <GiftTable gifts={shown} now={now} onRevoke={askRevoke} />
              </div>
              <ul className="divide-y divide-border lg:hidden">
                {shown.map((gift) => (
                  <GiftRow key={gift.id} gift={gift} now={now} onRevoke={() => askRevoke(gift)} />
                ))}
              </ul>
            </>
          ) : (
            <p className="p-6 text-body-large text-text-secondary">
              {gifts.length === 0 ? t.empty : t.noMatches}
            </p>
          )}
        </div>
      </div>

      <div className="sticky bottom-0 flex flex-col border-t border-border bg-surface p-4 lg:hidden">
        <Button icon={giveIcon} onClick={give}>
          {adminCopy.give.title}
        </Button>
      </div>

      {giving && (
        <GiveGift
          onClose={() => setGiving(false)}
          onDone={(message) => {
            setDone(message);
            setGiving(false);
            // So the new gift is on screen, whatever was being filtered.
            setQuery('');
            setFilter('all');
            window.scrollTo({ top: 0 });
          }}
        />
      )}
      {revoking && <RevokeDialog gift={revoking} onClose={() => setRevoking(null)} />}
    </>
  );
}
