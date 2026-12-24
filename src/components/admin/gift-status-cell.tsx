import { StatusBadge } from '@/components/admin/status-badge';
import { giftDetail } from '@/lib/admin/gift-detail';
import { giftStatus } from '@/lib/admin/gift-status';
import type { Gift } from '@/lib/admin/types';

export function GiftStatusCell({ gift, now }: { gift: Gift; now: number }) {
  const status = giftStatus(gift, now);
  const detail = giftDetail(gift, status);
  return (
    <>
      <StatusBadge status={status} />
      {detail && <span className="mt-1.5 block">{detail}</span>}
    </>
  );
}
