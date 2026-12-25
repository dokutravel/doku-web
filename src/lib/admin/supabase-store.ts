import 'server-only';

import { after } from 'next/server';

import { supabaseServer } from '@/lib/admin/supabase-server';
import type { AdminStore, Gift, Person, Platform } from '@/lib/admin/types';

type GiftRow = {
  id: string;
  user_id: string;
  email: string;
  display_name: string | null;
  kind: Gift['kind'];
  quantity: number;
  reason: string | null;
  message: string | null;
  granted_by_email: string | null;
  granted_at: string;
  expires_at: string | null;
  seen_at: string | null;
  revoked_at: string | null;
  passes_unused: number | null;
  passes_used: number | null;
  trips: string[];
};

type PersonRow = {
  user_id: string;
  email: string;
  display_name: string | null;
  plan: Person['plan'];
  premium_until: string | null;
  passes_unused: number;
  trips: number;
  platforms: Platform[];
  created_at: string;
  last_seen_at: string | null;
};

/** Every call runs as the signed-in person. The functions behind it check
 * `admin_users` themselves, so nothing here is what keeps a stranger out. */
export const supabaseStore: AdminStore = {
  async session() {
    const supabase = await supabaseServer();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return { status: 'signed_out' };
    const { data: admin, error } = await supabase.rpc('is_admin');
    if (error) throw new Error(`is_admin: ${error.message}`);
    return { status: admin === true ? 'admin' : 'not_admin', email: data.user.email ?? '' };
  },

  async listGifts() {
    const supabase = await supabaseServer();
    const { data, error } = await supabase.rpc('admin_list_gifts');
    if (error) throw new Error(`admin_list_gifts: ${error.message}`);
    return (data as GiftRow[]).map((row) => ({
      id: row.id,
      userId: row.user_id,
      email: row.email,
      name: row.display_name,
      kind: row.kind,
      quantity: row.quantity,
      reason: row.reason,
      message: row.message,
      grantedBy: row.granted_by_email,
      grantedAt: row.granted_at,
      expiresAt: row.expires_at,
      seenAt: row.seen_at,
      revokedAt: row.revoked_at,
      passesUnused: row.passes_unused,
      passesUsed: row.passes_used,
      trips: row.trips,
    }));
  },

  async listPeople() {
    const supabase = await supabaseServer();
    const { data, error } = await supabase.rpc('admin_list_people');
    if (error) throw new Error(`admin_list_people: ${error.message}`);
    return (data as PersonRow[]).map((row) => ({
      userId: row.user_id,
      email: row.email,
      name: row.display_name,
      plan: row.plan,
      premiumUntil: row.premium_until,
      passesUnused: row.passes_unused,
      trips: row.trips,
      platforms: row.platforms,
      createdAt: row.created_at,
      lastSeenAt: row.last_seen_at,
    }));
  },

  async findPerson(email) {
    const supabase = await supabaseServer();
    const { data, error } = await supabase.rpc('admin_find_person', { p_email: email });
    if (error) return { status: 'error' };
    const row = data?.[0];
    if (!row) return { status: 'no_account' };
    return {
      status: 'found',
      person: {
        userId: row.user_id,
        email: row.email,
        name: row.display_name,
        plan: row.plan,
        premiumUntil: row.premium_until,
        passesUnused: row.passes_unused,
      },
    };
  },

  async grant({ email, kind, quantity, reason, message }) {
    const supabase = await supabaseServer();
    const { data, error } = await supabase.rpc('admin_grant_gift', {
      p_email: email,
      p_kind: kind,
      p_quantity: quantity,
      p_reason: reason,
      p_message: message,
    });
    if (error) return { status: 'error' };
    if (!data.granted) return { status: data.reason };
    // After the response: the gift is already theirs, and a push that fails
    // must not read as a gift that did.
    after(async () => {
      const { error: pushError } = await supabase.functions.invoke('notify-gift', {
        body: { giftId: data.gift_id },
      });
      if (pushError) console.error('notify-gift:', pushError.message);
    });
    return { status: 'ok' };
  },

  async revoke(giftId) {
    const supabase = await supabaseServer();
    const { data, error } = await supabase.rpc('admin_revoke_gift', { p_gift_id: giftId });
    if (error) return { status: 'error' };
    return { status: data.revoked ? 'ok' : data.reason };
  },
};
