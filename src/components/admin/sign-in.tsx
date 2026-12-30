import { CenteredCard } from '@/components/admin/centered-card';
import { Button } from '@/components/button';
import { adminCopy } from '@/i18n/admin-es';
import { signInWithGoogle } from '@/lib/actions/admin-session';

export function SignIn({ failed }: { failed: boolean }) {
  const t = adminCopy.signIn;
  return (
    <CenteredCard title={t.title} body={t.body}>
      <form action={signInWithGoogle} className="flex w-full flex-col gap-4">
        <Button type="submit">{t.button}</Button>
        {failed && (
          <p role="alert" className="text-body-medium text-danger">
            {t.error}
          </p>
        )}
      </form>
    </CenteredCard>
  );
}
