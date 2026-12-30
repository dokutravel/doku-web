import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import type { GiftStatus } from '@/lib/admin/gift-status';
import type { Gift } from '@/lib/admin/types';

/** The line under a gift's status: when it ends, or what became of it. */
export function giftDetail(gift: Gift, status: GiftStatus): string {
  const t = adminCopy.list;
  if (gift.revokedAt) return t.revokedOn(formatDate(gift.revokedAt));
  if (gift.expiresAt) return (status === 'expired' ? t.endedOn : t.endsOn)(formatDate(gift.expiresAt));
  return [
    gift.quantity > 1 && t.used(gift.passesUsed ?? 0, gift.quantity),
    gift.trips.length > 0 && t.usedIn(gift.trips.join(', ')),
  ]
    .filter(Boolean)
    .join(' · ');
}
