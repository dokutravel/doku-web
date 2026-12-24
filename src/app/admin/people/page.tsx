import { connection } from 'next/server';

import { AdminGate } from '@/components/admin/admin-gate';
import { PeopleSection } from '@/components/admin/people-section';
import { adminCopy } from '@/i18n/admin-es';

export default async function AdminPeoplePage() {
  await connection();
  return (
    <AdminGate title={adminCopy.people.title} current="/people">
      <PeopleSection />
    </AdminGate>
  );
}
