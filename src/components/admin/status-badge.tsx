import { adminCopy } from '@/i18n/admin-es';
import type { GiftStatus } from '@/lib/admin/gift-status';

const tones: Record<GiftStatus, string> = {
  active: 'bg-success-soft text-success',
  unused: 'bg-success-soft text-success',
  partial: 'bg-success-soft text-success',
  ending: 'bg-warning-soft text-warning',
  expired: 'bg-other-soft text-other',
  used: 'bg-other-soft text-other',
  revoked: 'bg-danger-soft text-danger',
};

export function StatusBadge({ status }: { status: GiftStatus }) {
  return (
    <span className={`rounded-pill px-3 py-1 text-label-medium whitespace-nowrap ${tones[status]}`}>
      {adminCopy.status[status]}
    </span>
  );
}
