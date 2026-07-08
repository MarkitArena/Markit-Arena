import { createClient } from "@supabase/supabase-js";

// -----------------------------------------------------------------------------
// This client is not used yet — every page currently reads from
// src/lib/mock-data.ts. When you're ready to go live in Phase 2:
//
// 1. Create a Supabase project (you already have an account).
// 2. Run the SQL in /supabase/schema.sql against it (SQL Editor tab).
// 3. Copy your Project URL and anon public key into .env.local
//    (see .env.example in this repo for the variable names).
// 4. Replace the mock-data imports in each page with calls like:
//      const { data } = await supabase.from("division_standings").select("*")
// -----------------------------------------------------------------------------

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
