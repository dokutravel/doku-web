import type { ReactNode } from 'react';

import { AdminShell } from '@/components/admin/admin-shell';
import { NotAdmin } from '@/components/admin/not-admin';
import { SignIn } from '@/components/admin/sign-in';
import { isDemo } from '@/lib/admin/is-demo';
import { adminStore } from '@/lib/admin/store';

/** Shows a section to an admin, and the way in to anybody else. `children` is
 * not rendered, and so loads nothing, until the session checks out. */
export async function AdminGate({
  title,
  current,
  signInFailed = false,
  children,
}: {
  title: string;
  /** The `href` of the section being shown. */
  current: string;
  signInFailed?: boolean;
  children: ReactNode;
}) {
  const session = await adminStore().session();
  if (session.status === 'signed_out') return <SignIn failed={signInFailed} />;
  if (session.status === 'not_admin') return <NotAdmin email={session.email} />;
  return (
    <AdminShell title={title} current={current} email={session.email} demo={isDemo()}>
      {children}
    </AdminShell>
  );
}
