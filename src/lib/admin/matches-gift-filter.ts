import { giftStatus, isLive } from '@/lib/admin/gift-status';
import type { PersonWithGifts } from '@/lib/admin/types';

export type GiftFilter = 'all' | 'ungifted' | 'live' | 'ending';

export function matchesGiftFilter({ gifts }: PersonWithGifts, filter: GiftFilter, now: number): boolean {
  if (filter === 'all') return true;
  if (filter === 'ungifted') return gifts.every((gift) => gift.revokedAt);
  return gifts.some((gift) => {
    const status = giftStatus(gift, now);
    return filter === 'live' ? isLive(status) : status === 'ending';
  });
}
