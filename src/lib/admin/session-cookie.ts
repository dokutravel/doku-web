/** What every session cookie carries on top of Supabase's own options.
 * `httpOnly` because nothing in the browser talks to Supabase here. */
export const sessionCookie = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
};
