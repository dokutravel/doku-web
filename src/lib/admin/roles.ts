import type { AdminRole } from '@/lib/admin/types';

/** Every role, the most powerful first. */
export const roles: readonly AdminRole[] = ['superadmin', 'admin', 'viewer'];
