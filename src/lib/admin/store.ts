import 'server-only';

import { demoStore } from '@/lib/admin/demo-store';
import { isDemo } from '@/lib/admin/is-demo';
import { supabaseStore } from '@/lib/admin/supabase-store';
import type { AdminStore } from '@/lib/admin/types';

export function adminStore(): AdminStore {
  return isDemo() ? demoStore : supabaseStore;
}
