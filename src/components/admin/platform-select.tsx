import { adminCopy } from '@/i18n/admin-es';
import type { PlatformFilter } from '@/lib/admin/matches-person';

export function PlatformSelect({
  value,
  onChange,
}: {
  value: PlatformFilter;
  onChange: (value: PlatformFilter) => void;
}) {
  const t = adminCopy.people;
  return (
    <select
      aria-label={t.platformLabel}
      value={value}
      onChange={(event) => onChange(event.target.value as PlatformFilter)}
      className="min-h-11 rounded-sm border border-input-border bg-surface px-3 text-body-medium text-text focus-visible:outline-2 focus-visible:outline-brand-strong"
    >
      <option value="any">{t.platformAny}</option>
      <option value="android">{adminCopy.platform.android}</option>
      <option value="ios">{adminCopy.platform.ios}</option>
    </select>
  );
}
