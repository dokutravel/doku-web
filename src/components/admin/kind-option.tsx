import type { GiftKind } from '@/lib/admin/types';

export function KindOption({
  kind,
  title,
  body,
  checked,
  disabled = false,
  onSelect,
}: {
  kind: GiftKind;
  title: string;
  body: string;
  checked: boolean;
  disabled?: boolean;
  onSelect: () => void;
}) {
  return (
    <label
      className={`flex gap-4 rounded-md border p-4 ${
        disabled
          ? 'border-border bg-background-element'
          : 'cursor-pointer border-card-border has-checked:border-brand-strong has-checked:bg-background-selected'
      }`}
    >
      <input
        type="radio"
        name="gift-kind"
        value={kind}
        checked={checked}
        disabled={disabled}
        onChange={onSelect}
        className="mt-1 size-4 shrink-0 accent-brand-strong"
      />
      <span className="flex flex-col">
        <span className={`text-title-medium ${disabled ? 'text-text-secondary' : ''}`}>{title}</span>
        <span className="text-body-medium text-text-secondary">{body}</span>
      </span>
    </label>
  );
}
