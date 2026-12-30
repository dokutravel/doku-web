'use client';

import { GiftStatusCell } from '@/components/admin/gift-status-cell';
import { GiveButton } from '@/components/admin/give-button';
import { PeopleBrowser } from '@/components/admin/people-browser';
import { Phones } from '@/components/admin/phones';
import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import { giftDetail } from '@/lib/admin/gift-detail';
import { giftLabel } from '@/lib/admin/gift-label';
import { giftStatus } from '@/lib/admin/gift-status';
import { keptGifts } from '@/lib/admin/kept-gifts';
import { matchesGiftFilter } from '@/lib/admin/matches-gift-filter';
import type { PersonWithGifts } from '@/lib/admin/types';

const t = adminCopy.list;

/** Everybody, by what they were given. A person with several gifts shows the
 * one that matters most; the rest are in their details. */
export function GiftsScreen({
  people,
  now,
  editable,
}: {
  people: PersonWithGifts[];
  now: number;
  /** Whether this admin may give and take back gifts. */
  editable: boolean;
}) {
  const kept = (person: PersonWithGifts) => keptGifts(person.gifts, now);
  return (
    <PeopleBrowser
      title={t.title}
      subtitle={t.subtitle}
      searchLabel={t.searchLabel}
      people={people}
      now={now}
      editable={editable}
      filters={[
        { value: 'all', label: adminCopy.people.filterAll },
        { value: 'ungifted', label: t.filterUngifted },
        { value: 'live', label: t.filterLive },
        { value: 'ending', label: t.filterEnding },
      ]}
      matches={(person, filter) => matchesGiftFilter(person, filter, now)}
      columns={(give) => [
        { label: adminCopy.people.columnPhone, width: 11, render: (person) => <Phones platforms={person.platforms} /> },
        {
          label: t.columnGift,
          width: 18,
          render: (person) => {
            const [gift, ...rest] = kept(person);
            if (!gift) return <span className="text-text-secondary">{t.none}</span>;
            return (
              <>
                <span className="block text-title-small text-text">{giftLabel(gift.kind, gift.quantity)}</span>
                {rest.length > 0 && <span className="text-text-secondary">{t.more(rest.length)}</span>}
              </>
            );
          },
        },
        {
          label: t.columnStatus,
          width: 20,
          render: (person) => {
            const [gift] = kept(person);
            return gift ? <GiftStatusCell gift={gift} now={now} /> : null;
          },
        },
        {
          label: t.columnGranted,
          width: 12,
          render: (person) => {
            const [gift] = kept(person);
            return gift ? formatDate(gift.grantedAt) : null;
          },
        },
        ...(editable
          ? [
              {
                label: t.columnAction,
                width: 12,
                render: (person: PersonWithGifts) => <GiveButton person={person} onClick={() => give(person)} />,
              },
            ]
          : []),
      ]}
      rowDetail={(person) => {
        const [gift, ...rest] = kept(person);
        if (!gift) return t.none;
        const detail = giftDetail(gift, giftStatus(gift, now));
        return [
          rest.length > 0
            ? `${giftLabel(gift.kind, gift.quantity)} ${t.more(rest.length)}`
            : giftLabel(gift.kind, gift.quantity),
          detail,
        ]
          .filter(Boolean)
          .join(' · ');
      }}
      rowAction={editable ? (person, give) => <GiveButton person={person} onClick={give} /> : undefined}
    />
  );
}
