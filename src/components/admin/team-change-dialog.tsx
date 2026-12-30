'use client';

import { useState, useTransition } from 'react';

import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { adminCopy } from '@/i18n/admin-es';
import { removeMember, setMemberRole } from '@/lib/actions/admin-team';
import { teamError } from '@/lib/admin/team-error';
import type { AdminRole, TeamMember } from '@/lib/admin/types';

export type TeamChange =
  | { kind: 'role'; member: TeamMember; role: AdminRole }
  | { kind: 'remove'; member: TeamMember };

/** Asks before changing what somebody may do, or whether they get in at all. */
export function TeamChangeDialog({
  change,
  onClose,
  onDone,
}: {
  change: TeamChange;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  const t = adminCopy.team;
  const [error, setError] = useState<string | null>(null);
  const [busy, start] = useTransition();
  const { member } = change;
  const name = member.name ?? member.email;
  const removing = change.kind === 'remove';

  const copy = removing
    ? { title: t.removeTitle, body: member.isSelf ? t.removeSelfBody : t.removeBody(name), done: t.removed(name) }
    : {
        title: t.roleTitle,
        body: t.roleBody(name, adminCopy.roles[change.role].name, adminCopy.roles[change.role].body),
        done: t.roleChanged(name, adminCopy.roles[change.role].name),
      };

  const confirm = () =>
    start(async () => {
      setError(null);
      try {
        const { status } = removing
          ? await removeMember(member.userId)
          : await setMemberRole(member.userId, change.role);
        if (status === 'ok') onDone(copy.done);
        else setError(teamError(status));
      } catch {
        setError(t.error);
      }
    });

  return (
    <ConfirmDialog
      danger={removing}
      title={copy.title}
      body={copy.body}
      confirmLabel={removing ? t.remove : t.roleConfirm}
      busyLabel={removing ? t.removing : t.saving}
      cancelLabel={t.cancel}
      busy={busy}
      error={error}
      onConfirm={confirm}
      onCancel={onClose}
    />
  );
}
