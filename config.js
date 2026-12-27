// Paste the Project URL and the anon (public) key from Supabase. NEVER the service_role key.
const URL_='', KEY_='';
window.db = URL_ && KEY_ ? supabase.createClient(URL_, KEY_) : null;
