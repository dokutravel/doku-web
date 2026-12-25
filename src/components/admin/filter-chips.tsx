export function FilterChips<Value extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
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
