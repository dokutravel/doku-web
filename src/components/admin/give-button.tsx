import { adminCopy } from '@/i18n/admin-es';
import type { Person } from '@/lib/admin/types';

export function GiveButton({ person, onClick }: { person: Person; onClick: () => void }) {
  const t = adminCopy.people;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${t.give}: ${person.name ?? person.email}`}
      className="min-h-6 text-button-medium text-link underline underline-offset-2"
    >
      {t.give}
    </button>
  );
}
