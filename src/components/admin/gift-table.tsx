import { RevokeButton } from '@/components/admin/revoke-button';
import { StatusBadge } from '@/components/admin/status-badge';
import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import { giftDetail } from '@/lib/admin/gift-detail';
import { giftLabel } from '@/lib/admin/gift-label';
import { giftStatus, isLive } from '@/lib/admin/gift-status';
import type { Gift } from '@/lib/admin/types';

const cell = 'p-4 text-left align-top';

export function GiftTable({
  gifts,
  now,
  onRevoke,
}: {
  gifts: Gift[];
  now: number;
  onRevoke: (gift: Gift) => void;
}) {
  const t = adminCopy.list;
  return (
    <table className="w-full table-fixed">
      <thead className="border-b border-card-border text-label-medium text-text-secondary">
        <tr>
          <th scope="col" className="w-[25%] px-4 py-3 text-left">{t.columnPerson}</th>
          <th scope="col" className="w-[21%] px-4 py-3 text-left">{t.columnGift}</th>
          <th scope="col" className="w-[24%] px-4 py-3 text-left">{t.columnStatus}</th>
          <th scope="col" className="w-[19%] px-4 py-3 text-left">{t.columnGranted}</th>
          <th scope="col" className="w-[11%] px-4 py-3 text-left">{t.columnAction}</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {gifts.map((gift) => {
          const status = giftStatus(gift, now);
          return (
            <tr key={gift.id}>
              <th scope="row" className={cell}>
                <span className="block text-title-medium break-words">{gift.name ?? adminCopy.person.noName}</span>
                <span className="block text-body-medium break-words text-text-secondary">{gift.email}</span>
              </th>
              <td className={cell}>
                <p className="text-title-small">{giftLabel(gift.kind, gift.quantity)}</p>
                <p className="text-body-medium break-words text-text-secondary">{gift.reason ?? t.noReason}</p>
              </td>
              <td className={cell}>
                <StatusBadge status={status} />
                <p className="mt-2 text-body-medium break-words text-text-muted">{giftDetail(gift, status)}</p>
                {gift.seenAt && <p className="text-body-medium text-text-secondary">{t.seen}</p>}
              </td>
              <td className={`${cell} text-body-medium text-text-secondary`}>
                <p>{formatDate(gift.grantedAt)}</p>
                {gift.grantedBy && <p className="break-words">{gift.grantedBy}</p>}
              </td>
              <td className={cell}>{isLive(status) && <RevokeButton gift={gift} onClick={() => onRevoke(gift)} />}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
