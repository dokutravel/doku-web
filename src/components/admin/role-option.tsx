import { adminCopy } from '@/i18n/admin-es';
import type { AdminRole } from '@/lib/admin/types';

export function RoleOption({
  role,
  checked,
  onSelect,
}: {
  role: AdminRole;
  checked: boolean;
  onSelect: () => void;
}) {
  const { name, body } = adminCopy.roles[role];
  return (
    <label className="flex cursor-pointer gap-4 rounded-md border border-card-border p-4 has-checked:border-brand-strong has-checked:bg-background-selected">
      <input
        type="radio"
        name="member-role"
        value={role}
        checked={checked}
        onChange={onSelect}
        className="mt-1 size-4 shrink-0 accent-brand-strong"
      />
      <span className="flex flex-col">
        <span className="text-title-medium">{name}</span>
        <span className="text-body-medium text-text-secondary">{body}</span>
      </span>
    </label>
  );
}
