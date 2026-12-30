import { PlatformIcons } from '@/components/admin/platform-icons';
import { adminCopy } from '@/i18n/admin-es';
import type { Platform } from '@/lib/admin/types';

export function Phones({ platforms }: { platforms: Platform[] }) {
  if (platforms.length === 0) return <span className="text-text-secondary">{adminCopy.people.unknown}</span>;
  return (
    <span className="flex min-h-5 items-center gap-2">
      <PlatformIcons platforms={platforms} />
    </span>
  );
}
