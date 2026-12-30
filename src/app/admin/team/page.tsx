import { connection } from 'next/server';

import { AdminGate } from '@/components/admin/admin-gate';
import { TeamSection } from '@/components/admin/team-section';
import { adminCopy } from '@/i18n/admin-es';

export default async function AdminTeamPage() {
  await connection();
  return (
    <AdminGate title={adminCopy.team.title} current="/team" onlyFor="superadmin">
      <TeamSection />
    </AdminGate>
  );
}
