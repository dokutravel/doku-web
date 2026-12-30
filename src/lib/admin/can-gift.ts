import type { AdminRole } from '@/lib/admin/types';

export function canGift(role: AdminRole): boolean {
  return role !== 'viewer';
}
