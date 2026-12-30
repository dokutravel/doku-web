/** The same project the site already writes its leads to. The anon key is all
 * the panel needs: the database decides what each signed-in person may do. */
export function supabaseEnv(): { url: string; key: string } {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('SUPABASE_URL / SUPABASE_ANON_KEY not configured');
  return { url, key };
}
