'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';

import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { fieldClasses } from '@/components/admin/field-classes';
import { KindOption } from '@/components/admin/kind-option';
import { PersonCard } from '@/components/admin/person-card';
import { QuantityStepper } from '@/components/admin/quantity-stepper';
import { Button } from '@/components/button';
import { adminCopy } from '@/i18n/admin-es';
import { grantGift } from '@/lib/actions/admin-gifts';
import { formatDate } from '@/lib/admin/format-date';
import { giftLabel } from '@/lib/admin/gift-label';
import type { GiftKind, Person } from '@/lib/admin/types';

export function GiftOptionsForm({
  person,
  onChangePerson,
  onCancel,
  onDone,
}: {
  person: Person;
  onChangePerson: () => void;
  onCancel: () => void;
  onDone: (message: string) => void;
}) {
  const t = adminCopy.give;
  const router = useRouter();
  const hasPlan = person.plan !== 'free';
  const [kind, setKind] = useState<GiftKind>(hasPlan ? 'trip_pass' : 'annual');
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState('');
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, start] = useTransition();

  const name = person.name ?? person.email;
  const label = giftLabel(kind, quantity);

  const grant = () =>
    start(async () => {
      setError(null);
      try {
        const { status } = await grantGift({ email: person.email, kind, quantity, reason });
        if (status === 'ok') onDone(t.done(label, name));
        else if (status === 'already_gifted') setError(t.alreadyGifted);
        else if (status === 'already_subscribed') setError(t.alreadySubscribed);
        else if (status === 'no_account') setError(t.noAccount);
        else setError(t.error);
      } catch {
        setError(t.error);
        // The gift may have gone through with only its answer lost, and the
        // message sends the admin to the list to find out.
        router.refresh();
      }
    });

  return (
    <form
      className="flex flex-1 flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        setError(null);
        setConfirming(true);
      }}
    >
      <PersonCard person={person} onChange={onChangePerson} />

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-title-small">{t.kindLabel}</legend>
        <KindOption
          kind="annual"
          title={t.annualTitle}
          body={hasPlan ? t.annualTaken(person.premiumUntil && formatDate(person.premiumUntil)) : t.annualBody}
          checked={kind === 'annual'}
          disabled={hasPlan}
          onSelect={() => setKind('annual')}
        />
        <KindOption
          kind="trip_pass"
          title={t.passTitle}
          body={hasPlan ? t.heldForPlan : t.passBody}
          checked={kind === 'trip_pass'}
          onSelect={() => setKind('trip_pass')}
        />
      </fieldset>

      {kind === 'trip_pass' && <QuantityStepper value={quantity} onChange={setQuantity} />}

      <div className="flex flex-col gap-2">
        <label htmlFor="gift-reason" className="text-title-small">
          {t.reasonLabel}
        </label>
        <input
          id="gift-reason"
          type="text"
          maxLength={200}
          autoComplete="off"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          placeholder={t.reasonPlaceholder}
          aria-describedby="gift-reason-hint"
          className={fieldClasses}
        />
        <p id="gift-reason-hint" className="text-body-medium text-text-secondary">
          {t.reasonHint}
        </p>
      </div>

      <div className="mt-auto grid gap-2 pt-2 sm:grid-cols-2">
        <Button variant="secondary" onClick={onCancel} className="max-sm:hidden">
          {t.cancel}
        </Button>
        <Button type="submit">{t.submit}</Button>
      </div>

      {confirming && (
        <ConfirmDialog
          title={t.confirmTitle}
          body={t.confirmBody(label, name, person.email)}
          confirmLabel={t.confirm}
          busyLabel={t.confirming}
          cancelLabel={t.cancel}
          busy={busy}
          error={error}
          onConfirm={grant}
          onCancel={() => setConfirming(false)}
        />
      )}
    </form>
  );
}
