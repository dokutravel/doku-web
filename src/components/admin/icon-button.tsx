import type { IconType } from 'react-icons';

export function IconButton({
  Icon,
  label,
  onClick,
  disabled,
}: {
  Icon: IconType;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-background-element hover:opacity-90 disabled:opacity-45"
    >
      <Icon aria-hidden className="size-5" />
    </button>
  );
}
