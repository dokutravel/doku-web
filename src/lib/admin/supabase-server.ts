import 'server-only';

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

import { sessionCookie } from '@/lib/admin/session-cookie';
import { supabaseEnv } from '@/lib/admin/supabase-env';

export async function supabaseServer() {
  const { url, key } = supabaseEnv();
  const store = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) {
            store.set(name, value, { ...options, ...sessionCookie });
          }
        } catch {
          // A Server Component cannot write cookies; the proxy refreshes the
          // session on every request, so there is nothing to lose here.
        }
      },
    },
  });
}
