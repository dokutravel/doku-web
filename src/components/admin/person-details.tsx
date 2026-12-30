import { useEffect, useRef } from 'react';
import { IoCloseOutline, IoGiftOutline } from 'react-icons/io5';

import { Avatar } from '@/components/admin/avatar';
import { IconButton } from '@/components/admin/icon-button';
import { PersonGift } from '@/components/admin/person-gift';
import { PersonInfo } from '@/components/admin/person-info';
import { Button } from '@/components/button';
import { adminCopy } from '@/i18n/admin-es';
import type { Gift, PersonWithGifts } from '@/lib/admin/types';

/** Everything known about one person. Not modal: the list beside it stays in
 * use, so going through several people takes one click each. */
export function PersonDetails({
  person,
  now,
  editable,
  onClose,
  onGive,
  onRevoke,
}: {
  person: PersonWithGifts;
  now: number;
  editable: boolean;
  onClose: () => void;
  onGive: () => void;
  onRevoke: (gift: Gift) => void;
}) {
  const t = adminCopy.details;
  const name = person.name ?? person.email;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const opener = document.activeElement;
    ref.current?.focus();
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <aside
      ref={ref}
      tabIndex={-1}
      aria-label={t.label(name)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose();
      }}
      className="fixed inset-y-0 right-0 z-10 flex w-full flex-col gap-7 overflow-y-auto overscroll-contain border-l border-card-border bg-surface p-6 shadow-panel outline-none sm:w-[27.5rem]"
    >
      <div className="flex items-start gap-4">
        <Avatar large name={name} />
        <div className="min-w-0 flex-1 self-center">
          <h2 className="text-title-large break-words">{person.name ?? adminCopy.person.noName}</h2>
          <p className="text-body-medium break-words text-text-secondary">{person.email}</p>
        </div>
        <IconButton Icon={IoCloseOutline} label={t.close} onClick={onClose} />
      </div>
      <section className="flex flex-col gap-3">
        <h3 className="text-title-medium">{t.info}</h3>
        <PersonInfo person={person} now={now} />
      </section>
      <section className="flex flex-col gap-3">
        <h3 className="text-title-medium">{t.gifts}</h3>
        {person.gifts.length > 0 ? (
          <ul className="divide-y divide-border border-t border-border">
            {person.gifts.map((gift) => (
              <PersonGift key={gift.id} gift={gift} now={now} onRevoke={editable ? () => onRevoke(gift) : undefined} />
            ))}
          </ul>
        ) : (
          <p className="text-body-medium text-text-secondary">{t.noGifts}</p>
        )}
      </section>
      {editable && (
        <div className="mt-auto flex flex-col">
          <Button icon={<IoGiftOutline aria-hidden className="size-5" />} onClick={onGive}>
            {t.give}
          </Button>
        </div>
      )}
    </aside>
  );
}
