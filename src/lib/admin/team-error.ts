import { adminCopy } from '@/i18n/admin-es';
import type { TeamResult } from '@/lib/admin/types';

export function teamError(status: Exclude<TeamResult['status'], 'ok'>): string {
  const t = adminCopy.team;
  if (status === 'last_superadmin') return t.lastSuperadmin;
  if (status === 'already_member') return t.alreadyMember;
  if (status === 'no_account') return t.noAccount;
  return t.error;
}
