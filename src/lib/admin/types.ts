/** `superadmin` manages the team, `admin` gives gifts, `viewer` only reads. The
 * database enforces it; the panel only hides what would be refused. */
export type AdminRole = 'superadmin' | 'admin' | 'viewer';

export type GiftKind = 'annual' | 'trip_pass';

export type Gift = {
  id: string;
  userId: string;
  email: string;
  name: string | null;
  kind: GiftKind;
  quantity: number;
  /** Internal note. */
  reason: string | null;
  /** What the person reads when they open the gift. */
  message: string | null;
  grantedBy: string | null;
  grantedAt: string;
  expiresAt: string | null;
  seenAt: string | null;
  revokedAt: string | null;
  /** Null for the annual plan, which has no passes to count. */
  passesUnused: number | null;
  passesUsed: number | null;
  /** Titles of the trips its passes were spent on. */
  trips: string[];
};

export type Person = {
  userId: string;
  email: string;
  name: string | null;
  plan: 'free' | 'premium' | 'comp';
  premiumUntil: string | null;
  passesUnused: number;
};

export type Platform = 'ios' | 'android';

/** A person as listed: what helps decide whether to give them something. */
export type PersonSummary = Person & {
  createdAt: string;
  /** Null for an account that never signed in. */
  lastSeenAt: string | null;
  trips: number;
  /** Where they are signed in. Empty when it is not known. */
  platforms: Platform[];
};

/** A person with everything they were ever given, newest first. */
export type PersonWithGifts = PersonSummary & { gifts: Gift[] };

export type GrantInput = {
  email: string;
  kind: GiftKind;
  quantity: number;
  reason: string;
  message: string;
};

export type GrantResult =
  | { status: 'ok' }
  | { status: 'no_account' | 'already_gifted' | 'already_subscribed' | 'error' };

export type RevokeResult =
  | { status: 'ok' }
  | { status: 'not_found' | 'already_revoked' | 'already_used' | 'expired' | 'error' };

export type FindResult = { status: 'found'; person: Person } | { status: 'no_account' | 'error' };

export type AdminSession =
  | { status: 'signed_out' }
  | { status: 'not_admin'; email: string }
  | { status: 'admin'; email: string; role: AdminRole };

export type TeamMember = {
  userId: string;
  email: string;
  name: string | null;
  role: AdminRole;
  addedAt: string;
  /** Null when they were added by hand in the database. */
  addedBy: string | null;
  isSelf: boolean;
};

export type TeamResult =
  | { status: 'ok' }
  | { status: 'no_account' | 'already_member' | 'not_found' | 'last_superadmin' | 'error' };

/** Where the panel reads and writes: the database, or sample data in local demo
 * mode. */
export type AdminStore = {
  session(): Promise<AdminSession>;
  listGifts(): Promise<Gift[]>;
  /** Newest account first. */
  listPeople(): Promise<PersonSummary[]>;
  findPerson(email: string): Promise<FindResult>;
  grant(input: GrantInput): Promise<GrantResult>;
  revoke(giftId: string): Promise<RevokeResult>;
  /** Superadmins first. */
  listTeam(): Promise<TeamMember[]>;
  addMember(userId: string, role: AdminRole): Promise<TeamResult>;
  setMemberRole(userId: string, role: AdminRole): Promise<TeamResult>;
  removeMember(userId: string): Promise<TeamResult>;
};
