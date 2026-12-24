'use client';

import { CenteredCard } from '@/components/admin/centered-card';
import { Button } from '@/components/button';
import { adminCopy } from '@/i18n/admin-es';

export default function AdminError() {
  const t = adminCopy.loadError;
  return (
    <CenteredCard title={t.title} body={t.body}>
      <Button onClick={() => window.location.reload()}>{t.button}</Button>
    </CenteredCard>
  );
}
