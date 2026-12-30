import { adminCopy } from '@/i18n/admin-es';
import { roles } from '@/lib/admin/roles';
import type { AdminRole, TeamMember } from '@/lib/admin/types';

/** Shows the role they have until the change is confirmed and saved. */
export function RoleSelect({ member, onChange }: { member: TeamMember; onChange: (role: AdminRole) => void }) {
  return (
    <select
      aria-label={adminCopy.team.roleOf(member.name ?? member.email)}
      value={member.role}
      onChange={(event) => onChange(event.target.value as AdminRole)}
      className="min-h-11 rounded-sm border border-input-border bg-surface px-3 text-body-medium text-text focus-visible:outline-2 focus-visible:outline-brand-strong"
    >
      {roles.map((role) => (
        <option key={role} value={role}>
          {adminCopy.roles[role].name}
        </option>
      ))}
    </select>
  );
}
