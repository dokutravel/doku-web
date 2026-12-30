/** Lowercase without accents, so "mendez" finds "Méndez". */
export function fold(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}
