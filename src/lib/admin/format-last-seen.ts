import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';

const DAY = 24 * 60 * 60 * 1000;

export function formatLastSeen(iso: string | null, now: number): string {
  const t = adminCopy.people;
  if (!iso) return t.never;
  const date = formatDate(iso);
  if (date === formatDate(new Date(now).toISOString())) return t.today;
  if (date === formatDate(new Date(now - DAY).toISOString())) return t.yesterday;
  return date;
}
