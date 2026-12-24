import { connection } from 'next/server';

import { AdminGate } from '@/components/admin/admin-gate';
import { GiftsSection } from '@/components/admin/gifts-section';
import { adminCopy } from '@/i18n/admin-es';

export default async function AdminPage({ searchParams }: PageProps<'/admin'>) {
  await connection();
  return (
    <AdminGate title={adminCopy.list.title} current="/" signInFailed={(await searchParams).error != null}>
      <GiftsSection />
    </AdminGate>
  );
}
