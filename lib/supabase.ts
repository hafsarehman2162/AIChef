import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient("https://tjiynwrmqcjjhdczgael.supabase.co", "sb_publishable_Hwr2PG4vRAgC0T_GrYVYPA_TOArYLYA");
