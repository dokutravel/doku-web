import 'server-only';

import { after } from 'next/server';

import { isRole } from '@/lib/admin/is-role';
import { supabaseServer } from '@/lib/admin/supabase-server';
import type { AdminRole, AdminStore, Gift, Person, Platform, TeamResult } from '@/lib/admin/types';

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

type MemberRow = {
  user_id: string;
  email: string;
  display_name: string | null;
  role: AdminRole;
  added_at: string;
  added_by_email: string | null;
  is_self: boolean;
};

async function changeTeam(call: string, args: Record<string, string>): Promise<TeamResult> {
  const supabase = await supabaseServer();
  const { data, error } = await supabase.rpc(call, args);
  if (error) return { status: 'error' };
  return { status: data.ok ? 'ok' : data.reason };
}

/** Every call runs as the signed-in person. The functions behind it check
 * `admin_users` themselves, so nothing here is what keeps a stranger out. */
export const supabaseStore: AdminStore = {
  async session() {
    const supabase = await supabaseServer();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return { status: 'signed_out' };
    const { data: role, error } = await supabase.rpc('admin_role');
    if (error) throw new Error(`admin_role: ${error.message}`);
    const email = data.user.email ?? '';
    return isRole(role) ? { status: 'admin', email, role } : { status: 'not_admin', email };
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

  async listTeam() {
    const supabase = await supabaseServer();
    const { data, error } = await supabase.rpc('admin_list_team');
    if (error) throw new Error(`admin_list_team: ${error.message}`);
    return (data as MemberRow[]).map((row) => ({
      userId: row.user_id,
      email: row.email,
      name: row.display_name,
      role: row.role,
      addedAt: row.added_at,
      addedBy: row.added_by_email,
      isSelf: row.is_self,
    }));
  },

  addMember: (userId, role) => changeTeam('admin_add_member', { p_user_id: userId, p_role: role }),
  setMemberRole: (userId, role) => changeTeam('admin_set_member_role', { p_user_id: userId, p_role: role }),
  removeMember: (userId) => changeTeam('admin_remove_member', { p_user_id: userId }),
};
