import { PeopleScreen } from '@/components/admin/people-screen';
import { canGift } from '@/lib/admin/can-gift';
import { currentSession } from '@/lib/admin/current-session';
import { requestTime } from '@/lib/admin/request-time';
import { adminStore } from '@/lib/admin/store';
import { withGifts } from '@/lib/admin/with-gifts';

export async function PeopleSection() {
  const store = adminStore();
  const [session, people, gifts] = await Promise.all([currentSession(), store.listPeople(), store.listGifts()]);
  const editable = session.status === 'admin' && canGift(session.role);
  return <PeopleScreen people={withGifts(people, gifts)} now={requestTime()} editable={editable} />;
}
