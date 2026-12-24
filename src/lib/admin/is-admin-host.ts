/** Whether a request is for the admin panel's own subdomain. The panel exists
 * on no other host: `/admin` on the public site is a 404. */
export function isAdminHost(host: string | null): boolean {
  return (host ?? '').toLowerCase().startsWith('admin.');
}
