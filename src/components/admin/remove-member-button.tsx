import { adminCopy } from '@/i18n/admin-es';
import type { TeamMember } from '@/lib/admin/types';

export function RemoveMemberButton({ member, onClick }: { member: TeamMember; onClick: () => void }) {
  const t = adminCopy.team;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${t.remove}: ${member.name ?? member.email}`}
      className="min-h-11 text-button-medium text-danger underline underline-offset-2"
    >
      {t.remove}
    </button>
  );
}
