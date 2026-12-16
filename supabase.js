import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zkdzwehcdkvpupjrakyx.supabase.co'
const supabaseKey = 'sb_publishable_3XuQEbj1Ae5bW9PgnxDGkw_6oWSiyR9'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)
