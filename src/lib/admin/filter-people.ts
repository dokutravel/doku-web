import { fold } from '@/lib/admin/fold';
import type { PersonSummary } from '@/lib/admin/types';

export type PeopleFilter = 'all' | 'ungifted' | 'free' | 'comp' | 'premium';

export function filterPeople(people: PersonSummary[], filter: PeopleFilter, query: string): PersonSummary[] {
  const needle = fold(query.trim());
  return people.filter((person) => {
    if (filter === 'ungifted' && person.gifts > 0) return false;
    if (filter !== 'all' && filter !== 'ungifted' && person.plan !== filter) return false;
    return fold(`${person.name ?? ''} ${person.email}`).includes(needle);
  });
}
