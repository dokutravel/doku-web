import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';

import { AdminShell } from '@/components/admin/admin-shell';
import { NotAdmin } from '@/components/admin/not-admin';
import { SignIn } from '@/components/admin/sign-in';
import { currentSession } from '@/lib/admin/current-session';
import { isDemo } from '@/lib/admin/is-demo';
import type { AdminRole } from '@/lib/admin/types';

/** Shows a section to an admin, and the way in to anybody else. `children` is
 * not rendered, and so loads nothing, until the session checks out. */
export async function AdminGate({
  title,
  current,
  onlyFor,
  signInFailed = false,
  children,
}: {
  title: string;
  /** The `href` of the section being shown. */
  current: string;
  /** Missing when every role may see it; the others are sent to the start. */
  onlyFor?: AdminRole;
  signInFailed?: boolean;
  children: ReactNode;
}) {
  const session = await currentSession();
  if (session.status === 'signed_out') return <SignIn failed={signInFailed} />;
  if (session.status === 'not_admin') return <NotAdmin email={session.email} />;
  if (onlyFor && session.role !== onlyFor) redirect('/');
  return (
    <AdminShell title={title} current={current} email={session.email} role={session.role} demo={isDemo()}>
      {children}
    </AdminShell>
  );
}
