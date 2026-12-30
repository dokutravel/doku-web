import posthog from 'posthog-js';

import { isAdminHost } from '@/lib/admin/is-admin-host';

// Cookieless by design: memory persistence stores nothing on the visitor's
// device, which keeps the site free of a GDPR consent banner. The trade-off
// (visitors aren't recognized across visits) is acceptable for traffic stats.
// The key is only set on Vercel's Production environment, so dev/preview
// traffic never pollutes the data.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

// Never on the admin panel: autocapture would send the emails on screen.
if (key && !isAdminHost(window.location.host)) {
  posthog.init(key, {
    api_host: 'https://us.i.posthog.com',
    defaults: '2025-05-24',
    persistence: 'memory',
  });
}
