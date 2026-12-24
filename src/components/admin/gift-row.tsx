import { RevokeButton } from '@/components/admin/revoke-button';
import { StatusBadge } from '@/components/admin/status-badge';
import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import { giftDetail } from '@/lib/admin/gift-detail';
import { giftLabel } from '@/lib/admin/gift-label';
import { giftStatus, isLive } from '@/lib/admin/gift-status';
import type { Gift } from '@/lib/admin/types';

/** A gift on a narrow screen, where the table does not fit. */
export function GiftRow({ gift, now, onRevoke }: { gift: Gift; now: number; onRevoke: () => void }) {
  const t = adminCopy.list;
  const status = giftStatus(gift, now);
  const detail = [giftDetail(gift, status), gift.reason].filter(Boolean).join(' · ');

  return (
    <li className="flex flex-col gap-2 p-4">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <p className="text-title-medium break-words">{gift.name ?? adminCopy.person.noName}</p>
          <p className="text-body-medium break-words text-text-secondary">{gift.email}</p>
        </div>
        <StatusBadge status={status} />
      </div>
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-title-small">{giftLabel(gift.kind, gift.quantity)}</p>
          {detail && <p className="text-body-medium break-words text-text-muted">{detail}</p>}
          <p className="text-body-medium break-words text-text-secondary">
            {t.grantedOn(formatDate(gift.grantedAt), gift.grantedBy)}
          </p>
          {gift.seenAt && <p className="text-body-medium text-text-secondary">{t.seen}</p>}
        </div>
        {isLive(status) && <RevokeButton gift={gift} onClick={onRevoke} />}
      </div>
    </li>
  );
}
