import { IoLogoApple, IoLogoGooglePlaystore } from 'react-icons/io5';

import { ButtonLink } from '@/components/button-link';
import type { Dictionary } from '@/i18n/en';
import { playStoreUrl } from '@/lib/site';

/** Where to get Doku. The App Store half is text, not a link, until the iOS
 * app is approved: a button that leads nowhere is worse than none. */
export function StoreButtons({ t, className = '' }: { t: Dictionary; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 ${className}`.trim()}>
      <ButtonLink href={playStoreUrl} className="whitespace-nowrap" icon={<IoLogoGooglePlaystore size={20} aria-hidden />}>
        {t.stores.playStore}
      </ButtonLink>
      <span className="inline-flex min-h-13 items-center justify-center gap-2 whitespace-nowrap text-body-medium text-text-secondary">
        <IoLogoApple size={20} aria-hidden />
        {t.stores.appStoreSoon}
      </span>
    </div>
  );
}
