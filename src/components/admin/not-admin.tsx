import { CenteredCard } from '@/components/admin/centered-card';
import { Button } from '@/components/button';
import { adminCopy } from '@/i18n/admin-es';
import { signOut } from '@/lib/actions/admin-session';

export function NotAdmin({ email }: { email: string }) {
  const t = adminCopy.notAdmin;
  return (
    <CenteredCard title={t.title} body={t.body(email)}>
      <form action={signOut} className="flex w-full flex-col">
        <Button type="submit">{t.button}</Button>
      </form>
    </CenteredCard>
  );
}
