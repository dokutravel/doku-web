import { GiftsScreen } from '@/components/admin/gifts-screen';
import { requestTime } from '@/lib/admin/request-time';
import { adminStore } from '@/lib/admin/store';

export async function GiftsSection() {
  return <GiftsScreen gifts={await adminStore().listGifts()} now={requestTime()} />;
}
