import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://llneredtvwgcoxtucwcn.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsbmVyZWR0dndnY294dHVjd2NuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1NTQ1MjMsImV4cCI6MjA4MDEzMDUyM30.6WJynm6kLPx0B4flR8SUF2h6lRmXwZjnp0cfmPOGXyw";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);