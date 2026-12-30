'use client';

import { useState, useTransition } from 'react';

import { PersonCard } from '@/components/admin/person-card';
import { RoleOption } from '@/components/admin/role-option';
import { Button } from '@/components/button';
import { adminCopy } from '@/i18n/admin-es';
import { addMember } from '@/lib/actions/admin-team';
import { roles } from '@/lib/admin/roles';
import { teamError } from '@/lib/admin/team-error';
import type { AdminRole, Person } from '@/lib/admin/types';

export function AddMemberForm({
  person,
  onChangePerson,
  onDone,
}: {
  person: Person;
  onChangePerson: () => void;
  onDone: (message: string) => void;
}) {
  const t = adminCopy.team;
  const [role, setRole] = useState<AdminRole>('admin');
  const [error, setError] = useState<string | null>(null);
  const [busy, start] = useTransition();

  const add = () =>
    start(async () => {
      setError(null);
      try {
        const { status } = await addMember(person.userId, role);
        if (status === 'ok') onDone(t.addDone(person.name ?? person.email, adminCopy.roles[role].name));
        else setError(teamError(status));
      } catch {
        setError(t.error);
      }
    });

  return (
    <form
      className="flex flex-1 flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        add();
      }}
    >
      <PersonCard person={person} onChange={onChangePerson} />
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-title-small">{t.roleLabel}</legend>
        {roles.map((option) => (
          <RoleOption key={option} role={option} checked={option === role} onSelect={() => setRole(option)} />
        ))}
      </fieldset>
      {error && (
        <p role="alert" className="text-body-medium text-danger">
          {error}
        </p>
      )}
      <div className="mt-auto flex flex-col pt-2">
        <Button type="submit" disabled={busy}>
          {busy ? t.adding : t.addSubmit}
        </Button>
      </div>
    </form>
  );
}
