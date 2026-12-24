import { connection } from 'next/server';

import { AdminShell } from '@/components/admin/admin-shell';
import { GiftsScreen } from '@/components/admin/gifts-screen';
import { NotAdmin } from '@/components/admin/not-admin';
import { SignIn } from '@/components/admin/sign-in';
import { adminCopy } from '@/i18n/admin-es';
import { isDemo } from '@/lib/admin/is-demo';
import { requestTime } from '@/lib/admin/request-time';
import { adminStore } from '@/lib/admin/store';

export default async function AdminPage({ searchParams }: PageProps<'/admin'>) {
  await connection();
  const store = adminStore();
  const session = await store.session();
  if (session.status === 'signed_out') {
    return <SignIn failed={(await searchParams).error != null} />;
  }
  if (session.status === 'not_admin') return <NotAdmin email={session.email} />;

  const gifts = await store.listGifts();
  return (
    <AdminShell title={adminCopy.list.title} current="/" email={session.email} demo={isDemo()}>
      <GiftsScreen gifts={gifts} now={requestTime()} />
    </AdminShell>
  );
}
