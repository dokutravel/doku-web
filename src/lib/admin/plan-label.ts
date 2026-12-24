import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import type { Person } from '@/lib/admin/types';

export function planLabel({ plan, premiumUntil }: Pick<Person, 'plan' | 'premiumUntil'>): string {
  const t = adminCopy.person;
  if (plan === 'free') return t.planFree;
  const until = premiumUntil ? formatDate(premiumUntil) : null;
  return plan === 'premium' ? t.planPaid(until) : t.planGift(until);
}
