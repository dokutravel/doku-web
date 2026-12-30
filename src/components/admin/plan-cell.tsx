import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import type { Person } from '@/lib/admin/types';

export function PlanCell({ person: { plan, premiumUntil } }: { person: Person }) {
  const t = adminCopy.people;
  if (plan === 'free') return <span className="text-text-secondary">{adminCopy.person.planFree}</span>;
  const gifted = plan === 'comp';
  return (
    <>
      <span
        className={`inline-block rounded-pill px-3 py-0.5 text-label-medium ${gifted ? 'bg-brand-soft text-brand-strong' : 'bg-brand-strong text-surface'}`}
      >
        {gifted ? t.planComp : t.planPremium}
      </span>
      {premiumUntil && <span className="mt-1 block">{t.until(formatDate(premiumUntil))}</span>}
    </>
  );
}
