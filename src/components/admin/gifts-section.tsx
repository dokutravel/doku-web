import { GiftsScreen } from '@/components/admin/gifts-screen';
import { requestTime } from '@/lib/admin/request-time';
import { adminStore } from '@/lib/admin/store';
import { withGifts } from '@/lib/admin/with-gifts';

export async function GiftsSection() {
  const store = adminStore();
  const [people, gifts] = await Promise.all([store.listPeople(), store.listGifts()]);
  return <GiftsScreen people={withGifts(people, gifts)} now={requestTime()} />;
}
