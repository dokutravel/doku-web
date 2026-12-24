import 'server-only';

import type { AdminStore, Gift, Person, Platform } from '@/lib/admin/types';

const DAY = 24 * 60 * 60 * 1000;
const inDays = (days: number) => new Date(Date.now() + days * DAY).toISOString();

const ADMIN = 'admin@example.com';

const PLATFORMS: Platform[][] = [['ios'], ['android'], ['android', 'ios'], []];

type DemoData = { people: Person[]; gifts: Gift[] };

function person(id: string, name: string, plan: Person['plan'], until: string | null, passes: number): Person {
  return {
    userId: id,
    email: `${id}@example.com`,
    name,
    plan,
    premiumUntil: until,
    passesUnused: passes,
  };
}

function gift(id: string, to: Person, fields: Partial<Gift>): Gift {
  return {
    id,
    userId: to.userId,
    email: to.email,
    name: to.name,
    kind: 'annual',
    quantity: 1,
    reason: 'Beta Android',
    grantedBy: ADMIN,
    grantedAt: inDays(-2),
    expiresAt: null,
    seenAt: null,
    revokedAt: null,
    passesUnused: null,
    passesUsed: null,
    trips: [],
    ...fields,
  };
}

function seed(): DemoData {
  const ana = person('ana', 'Ana Ruiz', 'comp', inDays(363), 0);
  const leo = person('leo', 'Leo Méndez', 'free', null, 1);
  const sofia = person('sofia', 'Sofía Paz', 'comp', inDays(12), 0);
  const tomas = person('tomas', 'Tomás Vidal', 'free', null, 0);
  const julia = person('julia', 'Julia Costa', 'premium', inDays(200), 0);
  const nico = person('nico', 'Nico Ferrer', 'free', null, 0);
  return {
    people: [ana, leo, sofia, tomas, julia, nico],
    gifts: [
      gift('g1', ana, { expiresAt: inDays(363), seenAt: inDays(-1) }),
      gift('g2', leo, {
        kind: 'trip_pass',
        quantity: 2,
        passesUnused: 1,
        passesUsed: 1,
        trips: ['Roma y Florencia'],
      }),
      gift('g3', sofia, { grantedAt: inDays(-353), expiresAt: inDays(12), reason: 'Influencer' }),
      gift('g4', tomas, {
        kind: 'trip_pass',
        grantedAt: inDays(-40),
        passesUnused: 0,
        passesUsed: 1,
        trips: ['Bariloche'],
        reason: null,
      }),
      gift('g5', nico, {
        kind: 'trip_pass',
        grantedAt: inDays(-60),
        revokedAt: inDays(-58),
        passesUnused: 0,
        passesUsed: 0,
        reason: 'Cuenta equivocada',
      }),
    ],
  };
}

// On globalThis so what is granted survives a hot reload; a restart resets it.
const holder = globalThis as typeof globalThis & { __adminDemo?: DemoData };
const data = () => (holder.__adminDemo ??= seed());

export const demoStore: AdminStore = {
  async session() {
    return { status: 'admin', email: ADMIN };
  },

  async listGifts() {
    return data().gifts;
  },

  async listPeople() {
    const { people, gifts } = data();
    return people.map((p, index) => ({
      ...p,
      createdAt: inDays(-5 - index * 20),
      trips: (index * 3) % 5,
      gifts: gifts.filter((g) => g.userId === p.userId && !g.revokedAt).length,
      platforms: PLATFORMS[index % PLATFORMS.length],
    }));
  },

  async findPerson(email) {
    const found = data().people.find((p) => p.email === email.trim().toLowerCase());
    return found ? { status: 'found', person: found } : { status: 'no_account' };
  },

  async grant({ email, kind, quantity, reason }) {
    const to = data().people.find((p) => p.email === email.trim().toLowerCase());
    if (!to) return { status: 'no_account' };
    if (kind === 'annual') {
      if (to.plan === 'comp') return { status: 'already_gifted' };
      if (to.plan === 'premium') return { status: 'already_subscribed' };
      to.plan = 'comp';
      to.premiumUntil = inDays(365);
    } else {
      to.passesUnused += quantity;
    }
    data().gifts.unshift(
      gift(crypto.randomUUID(), to, {
        kind,
        quantity,
        reason: reason.trim() || null,
        grantedAt: inDays(0),
        expiresAt: kind === 'annual' ? to.premiumUntil : null,
        passesUnused: kind === 'trip_pass' ? quantity : null,
        passesUsed: kind === 'trip_pass' ? 0 : null,
      }),
    );
    return { status: 'ok' };
  },

  async revoke(giftId) {
    const target = data().gifts.find((g) => g.id === giftId);
    if (!target) return { status: 'not_found' };
    const to = data().people.find((p) => p.userId === target.userId);
    if (to && target.kind === 'annual') {
      to.plan = 'free';
      to.premiumUntil = null;
    } else if (to) {
      to.passesUnused -= target.passesUnused ?? 0;
      target.passesUnused = 0;
    }
    target.revokedAt = inDays(0);
    return { status: 'ok' };
  },
};
