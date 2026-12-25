/** The moment the page was rendered. Passed down instead of read in each
 * component, so the server and the browser agree on what has expired. */
export function requestTime(): number {
  return Date.now();
}
