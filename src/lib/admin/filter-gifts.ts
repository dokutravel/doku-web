import { giftStatus, isLive } from '@/lib/admin/gift-status';
import type { Gift } from '@/lib/admin/types';

export type GiftFilter = 'all' | 'live' | 'ending' | 'over';

/** Lowercase without accents, so "mendez" finds "Méndez". */
const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function filterGifts(gifts: Gift[], filter: GiftFilter, query: string, now: number): Gift[] {
  const needle = fold(query.trim());
  return gifts.filter((gift) => {
    const status = giftStatus(gift, now);
    if (filter === 'live' && !isLive(status)) return false;
    if (filter === 'ending' && status !== 'ending') return false;
    if (filter === 'over' && isLive(status)) return false;
    return fold([gift.name, gift.email, gift.reason].filter(Boolean).join(' ')).includes(needle);
  });
}
