import { giftStatus, isLive } from '@/lib/admin/gift-status';
import type { Gift } from '@/lib/admin/types';

/** The gifts that were not taken back, those still in use first. */
export function keptGifts(gifts: Gift[], now: number): Gift[] {
  const kept = gifts.filter((gift) => !gift.revokedAt);
  const live = (gift: Gift) => isLive(giftStatus(gift, now));
  return [...kept.filter(live), ...kept.filter((gift) => !live(gift))];
}
