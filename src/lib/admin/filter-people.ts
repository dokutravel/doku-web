import { fold } from '@/lib/admin/fold';
import type { PersonSummary, Platform } from '@/lib/admin/types';

export type PeopleFilter = 'all' | 'ungifted' | 'free' | 'comp' | 'premium';

export type PlatformFilter = 'any' | Platform;

export function filterPeople(
  people: PersonSummary[],
  filter: PeopleFilter,
  platform: PlatformFilter,
  query: string,
): PersonSummary[] {
  const needle = fold(query.trim());
  return people.filter((person) => {
    if (filter === 'ungifted' && person.gifts > 0) return false;
    if (filter !== 'all' && filter !== 'ungifted' && person.plan !== filter) return false;
    if (platform !== 'any' && !person.platforms.includes(platform)) return false;
    return fold(`${person.name ?? ''} ${person.email}`).includes(needle);
  });
}
