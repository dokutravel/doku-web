import { adminCopy } from '@/i18n/admin-es';
import type { GiftFilter } from '@/lib/admin/filter-gifts';

const t = adminCopy.list;

const options: { value: GiftFilter; label: string }[] = [
  { value: 'all', label: t.filterAll },
  { value: 'live', label: t.filterLive },
  { value: 'ending', label: t.filterEnding },
  { value: 'over', label: t.filterOver },
];

export function FilterChips({ value, onChange }: { value: GiftFilter; onChange: (value: GiftFilter) => void }) {
  return (
    <div role="group" aria-label={t.filterLabel} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="min-h-11 rounded-pill border border-card-border bg-surface px-4 text-label-large whitespace-nowrap text-text-muted aria-pressed:border-brand-strong aria-pressed:bg-background-selected aria-pressed:text-brand-strong"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
