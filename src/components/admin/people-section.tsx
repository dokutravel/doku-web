import { PeopleScreen } from '@/components/admin/people-screen';
import { requestTime } from '@/lib/admin/request-time';
import { adminStore } from '@/lib/admin/store';
import { withGifts } from '@/lib/admin/with-gifts';

export async function PeopleSection() {
  const store = adminStore();
  const [people, gifts] = await Promise.all([store.listPeople(), store.listGifts()]);
  return <PeopleScreen people={withGifts(people, gifts)} now={requestTime()} />;
}
