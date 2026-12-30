import { NextResponse, type NextRequest } from 'next/server';

import { defaultLocale, locales, type Locale } from '@/i18n/config';
import { isAdminHost } from '@/lib/admin/is-admin-host';
import { isDemo } from '@/lib/admin/is-demo';
import { refreshSession } from '@/lib/admin/refresh-session';

/** `/invite/<token>`, before a locale has been chosen for it. */
function isInvitePath(pathname: string): boolean {
  return pathname === '/invite' || pathname.startsWith('/invite/');
}

function pathLocale(pathname: string): Locale | null {
  return locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)) ?? null;
}

/** The admin subdomain serves `src/app/admin` and nothing else. On any other
 * host `/admin` falls through to the locale redirect and ends in a 404. */
async function admin(request: NextRequest): Promise<NextResponse> {
  const url = request.nextUrl.clone();
  url.pathname = `/admin${url.pathname === '/' ? '' : url.pathname}`;
  const res = isDemo() ? NextResponse.rewrite(url) : await refreshSession(request, url);
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  res.headers.set('X-Frame-Options', 'DENY');
  return res;
}

export async function proxy(request: NextRequest) {
  if (isAdminHost(request.headers.get('host'))) return admin(request);

  const { pathname } = request.nextUrl;
  if (pathLocale(pathname)) return;

  // Unprefixed paths always resolve to English — the site defaults to EN and
  // Spanish is an explicit choice (language switcher or /es links).
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;

  // An invitation link is REWRITTEN, not redirected: it keeps the URL the app
  // put in the message. Both platforms verify a link against the URL they were
  // handed and neither follows a redirect to do it, so a redirect here would
  // mean iOS and Android had to claim the localized paths as well — and the
  // person would watch the browser bounce once before the app opened.
  if (isInvitePath(pathname)) return NextResponse.rewrite(url);

  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next internals, metadata routes and public files.
  // `.well-known` is excluded BY NAME, not by the dotted-path rule below:
  // `apple-app-site-association` has no extension, so it would fall through to
  // the locale redirect — and Apple refuses to verify a domain whose
  // association file answers with a redirect instead of the JSON.
  matcher: ['/((?!_next|api|\\.well-known|favicon.ico|icon|apple-icon|robots.txt|sitemap.xml|opengraph-image|.*\\..*).*)'],
};
