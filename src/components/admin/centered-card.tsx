import type { ReactNode } from 'react';

import { Logo } from '@/components/logo';

export function CenteredCard({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-lg border border-card-border bg-surface p-8 text-center shadow-card">
        <Logo />
        <div className="flex flex-col gap-2">
          <h1 className="text-title-large">{title}</h1>
          <p className="text-body-large text-text-secondary">{body}</p>
        </div>
        {children}
      </div>
    </main>
  );
}
