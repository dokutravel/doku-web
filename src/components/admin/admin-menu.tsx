import Link from 'next/link';

import { sections } from '@/components/admin/sections';
import { Logo } from '@/components/logo';
import { adminCopy } from '@/i18n/admin-es';
import { signOut } from '@/lib/actions/admin-session';
import type { AdminRole } from '@/lib/admin/types';

/** What the sidebar and the phone menu both hold. */
export function AdminMenu({
  email,
  role,
  demo,
  current,
}: {
  email: string;
  role: AdminRole;
  demo: boolean;
  current: string;
}) {
  const planned = sections.filter((section) => !section.href);
  return (
    <div className="flex min-h-full flex-1 flex-col gap-8">
      <div className="px-3">
        <Logo height={36} />
      </div>
      <nav aria-label={adminCopy.nav.label} className="flex flex-col gap-6">
        <ul className="flex flex-col gap-1">
          {sections.map(
            ({ label, Icon, href, onlyFor }) =>
              href &&
              (!onlyFor || onlyFor === role) && (
                <li key={label}>
                  <Link
                    href={href}
                    aria-current={href === current ? 'page' : undefined}
                    className="flex min-h-12 items-center gap-3 rounded-sm px-3 text-title-medium hover:bg-background-element aria-[current=page]:bg-background-selected aria-[current=page]:text-brand-strong"
                  >
                    <Icon aria-hidden className="size-5 shrink-0" />
                    {label}
                  </Link>
                </li>
              ),
          )}
        </ul>
        {planned.length > 0 && (
          <div>
            <p className="px-3 pb-2 text-label-medium text-text-secondary">{adminCopy.nav.later}</p>
            <ul>
              {planned.map(({ label, Icon }) => (
                <li key={label} className="flex min-h-11 items-center gap-3 px-3 text-body-medium text-text-secondary">
                  <Icon aria-hidden className="size-5 shrink-0" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
      <div className="mt-auto px-3">
        <p className="text-body-medium break-words text-text-secondary">{email}</p>
        <p className="text-label-medium text-text-secondary">{adminCopy.roles[role].name}</p>
        {/* The demo has no session to close. */}
        {!demo && (
          <form action={signOut}>
            <button type="submit" className="min-h-11 text-button-medium text-link underline underline-offset-2">
              {adminCopy.signOut}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
