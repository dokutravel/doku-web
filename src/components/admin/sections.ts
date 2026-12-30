import type { IconType } from 'react-icons';
import { IoGiftOutline, IoHelpCircleOutline, IoNotificationsOutline, IoPeopleOutline, IoShieldCheckmarkOutline } from 'react-icons/io5';

import { adminCopy } from '@/i18n/admin-es';
import type { AdminRole } from '@/lib/admin/types';

export type Section = {
  label: string;
  Icon: IconType;
  /** Missing while the section is only planned: it is listed, not linked. */
  href?: string;
  /** Missing when everybody in the panel sees it. */
  onlyFor?: AdminRole;
};

/** The panel's menu. A new section is a page under `src/app/admin` and an
 * `href` here. */
export const sections: Section[] = [
  { label: adminCopy.nav.people, Icon: IoPeopleOutline, href: '/people' },
  { label: adminCopy.nav.gifts, Icon: IoGiftOutline, href: '/' },
  { label: adminCopy.nav.team, Icon: IoShieldCheckmarkOutline, href: '/team', onlyFor: 'superadmin' },
  { label: adminCopy.nav.notices, Icon: IoNotificationsOutline },
  { label: adminCopy.nav.support, Icon: IoHelpCircleOutline },
];
