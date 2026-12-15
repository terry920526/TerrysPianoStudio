// Terry Hsu Piano Academy
// Supabase connection

const SUPABASE_URL = "https://cxtkkpclyzolrluptxbl.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_jMd8-JDMffhw0lSnCCOqLA_bt0LjBf2";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
