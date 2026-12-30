import { roles } from '@/lib/admin/roles';
import type { AdminRole } from '@/lib/admin/types';

export function isRole(value: unknown): value is AdminRole {
  return roles.some((role) => role === value);
}
