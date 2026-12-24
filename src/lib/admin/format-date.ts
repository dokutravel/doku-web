// A fixed zone, so the server and the browser print the same day.
const formatter = new Intl.DateTimeFormat('es', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'America/Argentina/Buenos_Aires',
});

export function formatDate(iso: string): string {
  return formatter.format(new Date(iso));
}
