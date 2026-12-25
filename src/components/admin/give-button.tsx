import { adminCopy } from '@/i18n/admin-es';
import type { Person } from '@/lib/admin/types';

export function GiveButton({ person, onClick }: { person: Person; onClick: () => void }) {
  const t = adminCopy.people;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${t.give}: ${person.name ?? person.email}`}
      className="min-h-11 shrink-0 rounded-sm border border-card-border bg-surface px-4 text-title-small text-text hover:bg-background-element"
    >
      {t.give}
    </button>
  );
}
