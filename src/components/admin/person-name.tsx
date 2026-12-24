import { PlatformIcons } from '@/components/admin/platform-icons';
import { adminCopy } from '@/i18n/admin-es';
import type { PersonSummary } from '@/lib/admin/types';

export function PersonName({ person }: { person: PersonSummary }) {
  return (
    <span className="flex flex-wrap items-center gap-x-2 text-title-medium">
      <span className="min-w-0 break-words">{person.name ?? adminCopy.person.noName}</span>
      <PlatformIcons platforms={person.platforms} />
    </span>
  );
}
