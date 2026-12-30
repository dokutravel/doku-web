import { adminCopy } from '@/i18n/admin-es';

const MIN = 1;
const MAX = 20;

const stepClasses =
  'flex size-12 items-center justify-center rounded-sm bg-background-element text-title-large disabled:opacity-45';

export function QuantityStepper({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  const t = adminCopy.give;
  return (
    <div role="group" aria-label={t.quantityLabel} className="flex items-center justify-between gap-4">
      <span className="text-title-small">{t.quantityLabel}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={t.fewer}
          disabled={value <= MIN}
          onClick={() => onChange(value - 1)}
          className={stepClasses}
        >
          −
        </button>
        <output aria-live="polite" className="min-w-8 text-center text-title-large tabular-nums">
          {value}
        </output>
        <button
          type="button"
          aria-label={t.more}
          disabled={value >= MAX}
          onClick={() => onChange(value + 1)}
          className={stepClasses}
        >
          +
        </button>
      </div>
    </div>
  );
}
