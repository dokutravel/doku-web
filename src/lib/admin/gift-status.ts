import type { Gift } from '@/lib/admin/types';

export type GiftStatus = 'active' | 'ending' | 'expired' | 'unused' | 'partial' | 'used' | 'revoked';

const ENDING_WINDOW = 30 * 24 * 60 * 60 * 1000;

export function giftStatus(gift: Gift, now: number): GiftStatus {
  if (gift.revokedAt) return 'revoked';
  if (gift.expiresAt) {
    const left = new Date(gift.expiresAt).getTime() - now;
    if (left <= 0) return 'expired';
    return left <= ENDING_WINDOW ? 'ending' : 'active';
  }
  if (gift.passesUnused === 0) return 'used';
  return (gift.passesUsed ?? 0) > 0 ? 'partial' : 'unused';
}

/** Whether there is anything left to take back. */
export function isLive(status: GiftStatus): boolean {
  return status !== 'revoked' && status !== 'expired' && status !== 'used';
}
