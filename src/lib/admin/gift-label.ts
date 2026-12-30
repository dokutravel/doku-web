import { adminCopy } from '@/i18n/admin-es';
import type { GiftKind } from '@/lib/admin/types';

export function giftLabel(kind: GiftKind, quantity: number): string {
  return kind === 'annual' ? adminCopy.gift.annual : adminCopy.gift.passes(quantity);
}
