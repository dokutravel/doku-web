import { TeamScreen } from '@/components/admin/team-screen';
import { adminStore } from '@/lib/admin/store';

export async function TeamSection() {
  return <TeamScreen members={await adminStore().listTeam()} />;
}
