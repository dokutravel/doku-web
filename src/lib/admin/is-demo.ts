/** Sample data and no login, to look at the panel without a database. Tied to
 * `next dev`, so no deployed build can turn it on. */
export function isDemo(): boolean {
  return process.env.NODE_ENV === 'development' && process.env.ADMIN_DEMO === '1';
}
