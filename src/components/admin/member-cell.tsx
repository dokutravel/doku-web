import { Avatar } from '@/components/admin/avatar';
import { adminCopy } from '@/i18n/admin-es';
import type { TeamMember } from '@/lib/admin/types';

export function MemberCell({ member }: { member: TeamMember }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar name={member.name ?? member.email} />
      <div className="min-w-0">
        <span className="block text-title-small break-words text-text">
          {member.name ?? adminCopy.person.noName}
          {member.isSelf && ` ${adminCopy.team.you}`}
        </span>
        <span className="block text-body-medium break-words text-text-secondary">{member.email}</span>
      </div>
    </div>
  );
}
