import { redirect } from 'next/navigation';
import type { NextRequest } from 'next/server';

import { supabaseServer } from '@/lib/admin/supabase-server';

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');
  if (!code) redirect('/?error=1');
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  redirect(error ? '/?error=1' : '/');
}
