import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

import { sessionCookie } from '@/lib/admin/session-cookie';
import { supabaseEnv } from '@/lib/admin/supabase-env';

/** Rewrites to `url` with a fresh session. Tokens are renewed here because a
 * Server Component can read cookies but not write them. */
export async function refreshSession(request: NextRequest, url: URL): Promise<NextResponse> {
  let response = NextResponse.rewrite(url, { request });
  const env = supabaseEnv();
  const supabase = createServerClient(env.url, env.key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.rewrite(url, { request });
        for (const { name, value, options } of list) {
          response.cookies.set(name, value, { ...options, ...sessionCookie });
        }
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}
