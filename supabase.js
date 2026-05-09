import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://klivzvrbxfnzsgtugyxc.supabase.co'

const supabaseKey = 'sb_publishable_vENcmcmJT3shcJPWcUyAKg_cmQ6miRH'

export const supabase = createClient(supabaseUrl, supabaseKey)