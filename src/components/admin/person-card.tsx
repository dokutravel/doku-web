import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import type { Person } from '@/lib/admin/types';

export function PersonCard({ person, onChange }: { person: Person; onChange: () => void }) {
  const t = adminCopy.person;
  const until = person.premiumUntil ? formatDate(person.premiumUntil) : null;
  const plan =
    person.plan === 'premium' ? t.planPaid(until) : person.plan === 'comp' ? t.planGift(until) : t.planFree;

  return (
    <div className="flex items-start gap-4 rounded-md bg-background-element p-4">
      <div className="min-w-0 flex-1">
        <p className="text-title-medium break-words">{person.name ?? t.noName}</p>
        <p className="text-body-medium break-words text-text-secondary">{person.email}</p>
        <p className="mt-2 text-body-medium text-text-muted">{plan}</p>
        <p className="text-body-medium text-text-muted">{t.passes(person.passesUnused)}</p>
      </div>
      <button
        type="button"
        onClick={onChange}
        className="min-h-6 text-button-medium text-link underline underline-offset-2"
      >
        {adminCopy.give.changePerson}
      </button>
    </div>
  );
}
