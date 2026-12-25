'use server';

import { revalidatePath } from 'next/cache';

import { adminStore } from '@/lib/admin/store';
import type { FindResult, GrantInput, GrantResult, RevokeResult } from '@/lib/admin/types';

// A server action is a public endpoint: its argument types are a promise the
// caller does not have to keep, so each value is coerced before it is used.

export async function findPerson(email: string): Promise<FindResult> {
  return adminStore().findPerson(String(email).slice(0, 320));
}

export async function grantGift(input: GrantInput): Promise<GrantResult> {
  const kind = input.kind === 'annual' ? 'annual' : 'trip_pass';
  const quantity = kind === 'annual' ? 1 : Math.trunc(Number(input.quantity));
  if (!(quantity >= 1 && quantity <= 20)) return { status: 'error' };

  const result = await adminStore().grant({
    email: String(input.email).slice(0, 320),
    kind,
    quantity,
    reason: String(input.reason ?? '').slice(0, 200),
    message: String(input.message ?? '').slice(0, 200),
  });
  revalidatePath('/admin', 'layout');
  return result;
}

export async function revokeGift(giftId: string): Promise<RevokeResult> {
  const result = await adminStore().revoke(String(giftId));
  revalidatePath('/admin', 'layout');
  return result;
}
