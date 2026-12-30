import { IoLogoAndroid, IoLogoApple } from 'react-icons/io5';

import { adminCopy } from '@/i18n/admin-es';
import type { Platform } from '@/lib/admin/types';

const icons = { ios: IoLogoApple, android: IoLogoAndroid };

/** The phones a person uses Doku on. Nothing at all when it is not known. */
export function PlatformIcons({ platforms }: { platforms: Platform[] }) {
  return platforms.map((platform) => {
    const Icon = icons[platform];
    const label = adminCopy.platform[platform];
    return <Icon key={platform} role="img" aria-label={label} title={label} className="size-4 shrink-0 text-text-secondary" />;
  });
}
