import { fold } from '@/lib/admin/fold';
import type { PersonWithGifts, Platform } from '@/lib/admin/types';

export type PlatformFilter = 'any' | Platform;

export function matchesPerson(person: PersonWithGifts, platform: PlatformFilter, query: string): boolean {
  if (platform !== 'any' && !person.platforms.includes(platform)) return false;
  const reasons = person.gifts.map((gift) => gift.reason ?? '');
  return fold([person.name ?? '', person.email, ...reasons].join(' ')).includes(fold(query.trim()));
}
