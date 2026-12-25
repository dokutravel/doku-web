import type { Gift, PersonSummary, PersonWithGifts } from '@/lib/admin/types';

export function withGifts(people: PersonSummary[], gifts: Gift[]): PersonWithGifts[] {
  const byPerson = Map.groupBy(gifts, (gift) => gift.userId);
  return people.map((person) => ({ ...person, gifts: byPerson.get(person.userId) ?? [] }));
}
