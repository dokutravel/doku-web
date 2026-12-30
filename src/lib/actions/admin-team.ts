'use server';

import { revalidatePath } from 'next/cache';

import { isRole } from '@/lib/admin/is-role';
import { adminStore } from '@/lib/admin/store';
import type { AdminRole, TeamResult } from '@/lib/admin/types';

// A server action is a public endpoint: its argument types are a promise the
// caller does not have to keep, so each value is checked before it is used.

export async function addMember(userId: string, role: AdminRole): Promise<TeamResult> {
  if (!isRole(role)) return { status: 'error' };
  const result = await adminStore().addMember(String(userId), role);
  revalidatePath('/admin', 'layout');
  return result;
}

export async function setMemberRole(userId: string, role: AdminRole): Promise<TeamResult> {
  if (!isRole(role)) return { status: 'error' };
  const result = await adminStore().setMemberRole(String(userId), role);
  revalidatePath('/admin', 'layout');
  return result;
}

export async function removeMember(userId: string): Promise<TeamResult> {
  const result = await adminStore().removeMember(String(userId));
  revalidatePath('/admin', 'layout');
  return result;
}
