import type { ReactNode } from 'react';

import { AdminMenu } from '@/components/admin/admin-menu';
import { MobileMenuButton } from '@/components/admin/mobile-menu-button';
import { adminCopy } from '@/i18n/admin-es';
import type { AdminRole } from '@/lib/admin/types';

/** The frame every section sits in: a fixed menu on wide screens, a top bar
 * with the menu behind a button on a phone. */
export function AdminShell({
  title,
  current,
  email,
  role,
  demo,
  children,
}: {
  title: string;
  /** The `href` of the section being shown. */
  current: string;
  email: string;
  role: AdminRole;
  demo: boolean;
  children: ReactNode;
}) {
  const menu = <AdminMenu email={email} role={role} demo={demo} current={current} />;
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col overflow-y-auto border-r border-border bg-surface px-4 py-6 lg:flex">
        {menu}
      </aside>
      <header className="flex min-h-16 items-center gap-3 border-b border-border bg-surface px-4 lg:hidden">
        <MobileMenuButton>{menu}</MobileMenuButton>
        <span className="text-title-large">{title}</span>
      </header>
      <main className="flex min-w-0 flex-1 flex-col">
        {demo && (
          <p className="bg-warning-soft px-4 py-2 text-center text-body-medium text-warning">
            {adminCopy.demoBanner}
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
