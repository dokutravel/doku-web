import { NextResponse, type NextRequest } from 'next/server';

import { defaultLocale, locales, type Locale } from '@/i18n/config';
import { isAdminHost } from '@/lib/admin/is-admin-host';
import { isDemo } from '@/lib/admin/is-demo';
import { refreshSession } from '@/lib/admin/refresh-session';

/** Routes that stay public even in coming-soon mode: the app and the store
 * listings link to these (privacy URL is required to publish), so launching
 * the WEB must not wait for launching the PRODUCT. `/invite` is the first
 * functional one — an invitation is sent by a real person to a real person,
 * and it has to land on the invitation whether or not the marketing site has
 * opened. */
const PUBLIC_PATHS = ['/privacy', '/terms', '/account-deletion', '/support', '/invite'];

function isPublicPath(pathname: string): boolean {
  const rest = pathname.replace(/^\/(es|en)(?=\/|$)/, '');
  return PUBLIC_PATHS.some((p) => rest === p || rest.startsWith(`${p}/`));
}

/** `/invite/<token>`, before a locale has been chosen for it. */
function isInvitePath(pathname: string): boolean {
  return pathname === '/invite' || pathname.startsWith('/invite/');
}

function pathLocale(pathname: string): Locale | null {
  return locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)) ?? null;
}

/**
 * Coming-soon gate, controlled by SITE_MODE=coming-soon (set on the PRODUCTION
 * environment until launch; the dev domain / previews don't set it and always
 * serve the full site). Marketing pages rewrite to the under-construction page
 * (waitlist included); legal pages stay public. Launching the site = removing
 * the env var in Vercel — no code change.
 */
function gate(request: NextRequest, locale: Locale): NextResponse | null {
  if (process.env.SITE_MODE !== 'coming-soon') return null;
  const { pathname } = request.nextUrl;
  // OG images must stay reachable so shared links keep their card.
  if (pathname.includes('/opengraph-image')) return null;
  if (pathname.endsWith('/coming-soon')) return null;
  if (isPublicPath(pathname)) return null;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}/coming-soon`;
  url.search = '';
  const res = NextResponse.rewrite(url);
  // The gated site must not get indexed as a wall of identical pages.
  res.headers.set('X-Robots-Tag', 'noindex');
  return res;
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
  // Unprefixed paths always resolve to English — the site defaults to EN and
  // Spanish is an explicit choice (language switcher or /es links).
  const locale = pathLocale(pathname) ?? defaultLocale;

  const gated = gate(request, locale);
  if (gated) return gated;

  if (pathLocale(pathname)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;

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
