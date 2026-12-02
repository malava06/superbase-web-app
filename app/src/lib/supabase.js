// The connection to Supabase: the online database that keeps accounts and
// todos.
//
// These two values are not secrets: they are meant to be in the web page.
// The database rules (row level security) are what keep each person's todos
// private.

import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
