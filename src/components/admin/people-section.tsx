import { PeopleScreen } from '@/components/admin/people-screen';
import { adminStore } from '@/lib/admin/store';

export async function PeopleSection() {
  return <PeopleScreen people={await adminStore().listPeople()} />;
}
