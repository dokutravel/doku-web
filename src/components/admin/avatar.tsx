import { initials } from '@/lib/admin/initials';

export function Avatar({ name, large = false }: { name: string; large?: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-pill bg-background-element text-title-small text-text-muted ${large ? 'size-14' : 'size-9'}`}
    >
      {initials(name)}
    </span>
  );
}
