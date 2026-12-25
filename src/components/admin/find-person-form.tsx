'use client';

import { useState, useTransition } from 'react';

import { fieldClasses } from '@/components/admin/field-classes';
import { Button } from '@/components/button';
import { adminCopy } from '@/i18n/admin-es';
import { findPerson } from '@/lib/actions/admin-gifts';
import type { Person } from '@/lib/admin/types';

export function FindPersonForm({ onFound }: { onFound: (person: Person) => void }) {
  const t = adminCopy.give;
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, start] = useTransition();

  const search = () =>
    start(async () => {
      setError(null);
      try {
        const result = await findPerson(email);
        if (result.status === 'found') onFound(result.person);
        else setError(result.status === 'no_account' ? t.noAccount : t.searchError);
      } catch {
        setError(t.searchError);
      }
    });

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        search();
      }}
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="gift-email" className="text-title-small">
          {t.emailLabel}
        </label>
        <input
          id="gift-email"
          type="email"
          required
          autoComplete="off"
          data-initial-focus
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t.emailPlaceholder}
          aria-describedby="gift-email-hint"
          className={fieldClasses}
        />
        <p id="gift-email-hint" className="text-body-medium text-text-secondary">
          {t.emailHint}
        </p>
      </div>
      {error && (
        <p role="alert" className="text-body-medium text-danger">
          {error}
        </p>
      )}
      <Button type="submit" disabled={busy}>
        {busy ? t.searching : t.search}
      </Button>
    </form>
  );
}
