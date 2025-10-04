import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
// const supabaseTest = import.meta.env.VITE_SUPABASE || '';

// console.log("Supabase URL:", supabaseUrl, "Supabase Key:", supabaseKey, "Supabase Test:", supabaseTest);

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseKey);