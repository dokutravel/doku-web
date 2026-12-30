'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { supabaseServer } from '@/lib/admin/supabase-server';

export async function signInWithGoogle() {
  const origin = (await headers()).get('origin');
  const supabase = await supabaseServer();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${origin}/auth/callback`,
      // Always ask which account: arriving with the wrong one is the likeliest
      // way to be refused, and retrying must not pick it again on its own.
      queryParams: { prompt: 'select_account' },
    },
  });
  redirect(error || !data.url ? '/?error=1' : data.url);
}

export async function signOut() {
  const supabase = await supabaseServer();
  // This browser only, so leaving the panel does not close the phone's session.
  await supabase.auth.signOut({ scope: 'local' });
  redirect('/');
}
