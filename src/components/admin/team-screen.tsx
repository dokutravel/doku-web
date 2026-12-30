'use client';

import { useState } from 'react';
import { IoPersonAddOutline } from 'react-icons/io5';

import { AddMember } from '@/components/admin/add-member';
import { DataTable } from '@/components/admin/data-table';
import { MemberCell } from '@/components/admin/member-cell';
import { RemoveMemberButton } from '@/components/admin/remove-member-button';
import { RoleSelect } from '@/components/admin/role-select';
import { TeamChangeDialog, type TeamChange } from '@/components/admin/team-change-dialog';
import { Button } from '@/components/button';
import { adminCopy } from '@/i18n/admin-es';
import { formatDate } from '@/lib/admin/format-date';
import type { TeamMember } from '@/lib/admin/types';

const t = adminCopy.team;

/** Who may use the panel, and as what. */
export function TeamScreen({ members }: { members: TeamMember[] }) {
  const [adding, setAdding] = useState(false);
  const [change, setChange] = useState<TeamChange | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const ask = (next: TeamChange) => {
    setDone(null);
    setChange(next);
  };
  const roleSelect = (member: TeamMember) => (
    <RoleSelect member={member} onChange={(role) => ask({ kind: 'role', member, role })} />
  );
  const removeButton = (member: TeamMember) => (
    <RemoveMemberButton member={member} onClick={() => ask({ kind: 'remove', member })} />
  );

  return (
    <>
      <div className="flex flex-1 flex-col gap-5 p-4 lg:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-lg:hidden">
            <h1 className="text-headline-large">{t.title}</h1>
            <p className="text-body-large text-text-secondary">{t.subtitle}</p>
          </div>
          <Button
            icon={<IoPersonAddOutline aria-hidden className="size-5" />}
            onClick={() => {
              setDone(null);
              setAdding(true);
            }}
          >
            {t.add}
          </Button>
        </div>

        {done && (
          <p role="status" className="rounded-md bg-success-soft px-4 py-3 text-body-large text-success">
            {done}
          </p>
        )}

        <div className="overflow-hidden rounded-md border border-card-border bg-surface shadow-card">
          <div className="hidden lg:block">
            <DataTable
              rows={members}
              rowKey={(member) => member.userId}
              columns={[
                { label: adminCopy.people.columnPerson, width: 40, render: (member) => <MemberCell member={member} /> },
                { label: t.columnRole, width: 20, render: roleSelect },
                { label: t.columnAdded, width: 28, render: (member) => t.added(formatDate(member.addedAt), member.addedBy) },
                { label: t.columnAction, width: 12, render: removeButton },
              ]}
            />
          </div>
          <ul className="divide-y divide-border lg:hidden">
            {members.map((member) => (
              <li key={member.userId} className="flex flex-col gap-3 px-4 py-4">
                <MemberCell member={member} />
                <p className="text-body-medium break-words text-text-muted">
                  {t.added(formatDate(member.addedAt), member.addedBy)}
                </p>
                <div className="flex items-center justify-between gap-3">
                  {roleSelect(member)}
                  {removeButton(member)}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <dl className="flex flex-col gap-1 text-body-medium text-text-secondary">
          {Object.values(adminCopy.roles).map(({ name, body }) => (
            <div key={name}>
              <dt className="inline text-title-small text-text">{name}: </dt>
              <dd className="inline">{body}</dd>
            </div>
          ))}
        </dl>
      </div>

      {adding && (
        <AddMember
          onClose={() => setAdding(false)}
          onDone={(message) => {
            setDone(message);
            setAdding(false);
          }}
        />
      )}
      {change && (
        <TeamChangeDialog
          change={change}
          onClose={() => setChange(null)}
          onDone={(message) => {
            setDone(message);
            setChange(null);
          }}
        />
      )}
    </>
  );
}
