import { RevokeButton } from '@/components/admin/revoke-button';
import { StatusBadge } from '@/components/admin/status-badge';
import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import { giftDetail } from '@/lib/admin/gift-detail';
import { giftLabel } from '@/lib/admin/gift-label';
import { giftStatus, isLive } from '@/lib/admin/gift-status';
import type { Gift } from '@/lib/admin/types';

/** One gift in a person's history. Without `onRevoke` it can only be read. */
export function PersonGift({ gift, now, onRevoke }: { gift: Gift; now: number; onRevoke?: () => void }) {
  const t = adminCopy.list;
  const status = giftStatus(gift, now);
  const detail = [giftDetail(gift, status), gift.reason].filter(Boolean).join(' · ');
  return (
    <li className="flex items-start gap-3 py-3">
      <div className="min-w-0 flex-1 text-body-medium break-words text-text-secondary">
        <p className="text-title-small text-text">{giftLabel(gift.kind, gift.quantity)}</p>
        {detail && <p className="text-text-muted">{detail}</p>}
        {gift.message && <p className="text-text-muted">{t.message(gift.message)}</p>}
        <p>{t.grantedOn(formatDate(gift.grantedAt), gift.grantedBy)}</p>
        {gift.seenAt && <p>{t.seen}</p>}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <StatusBadge status={status} />
        {onRevoke && isLive(status) && <RevokeButton gift={gift} onClick={onRevoke} />}
      </div>
    </li>
  );
}
