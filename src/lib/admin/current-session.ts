import 'server-only';

import { cache } from 'react';

import { adminStore } from '@/lib/admin/store';

/** Who is asking, looked up once per request however many parts of it need to
 * know. */
export const currentSession = cache(() => adminStore().session());
