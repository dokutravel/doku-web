import { adminCopy } from '@/i18n/admin-es';
import { giftLabel } from '@/lib/admin/gift-label';
import type { Gift } from '@/lib/admin/types';

export function RevokeButton({ gift, onClick }: { gift: Gift; onClick: () => void }) {
  const t = adminCopy.list;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${t.revoke}: ${giftLabel(gift.kind, gift.quantity)}, ${gift.name ?? gift.email}`}
      className="min-h-6 text-button-medium text-danger underline underline-offset-2"
    >
      {t.revoke}
    </button>
  );
}
