import { fieldClasses } from '@/components/admin/field-classes';

const MAX_LENGTH = 200;

/** One of the two optional texts of a gift. The hint is what tells them apart:
 * one is read by the person, the other never leaves the panel. */
export function GiftNoteField({
  id,
  label,
  hint,
  placeholder,
  rows = 1,
  value,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  placeholder: string;
  rows?: number;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-title-small">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        maxLength={MAX_LENGTH}
        autoComplete="off"
        value={value}
        // The app shows it as one paragraph.
        onChange={(event) => onChange(event.target.value.replace(/\n+/g, ' '))}
        placeholder={placeholder}
        aria-describedby={`${id}-hint`}
        className={`${fieldClasses} resize-none py-3`}
      />
      <p id={`${id}-hint`} className="text-body-medium text-text-secondary">
        {hint}
      </p>
    </div>
  );
}
