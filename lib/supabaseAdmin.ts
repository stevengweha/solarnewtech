// ──────────────────────────────────────────────────────────────────────────────
//  Client ADMIN — SERVER SIDE UNIQUEMENT (contourne le RLS)
//  N'importez CE fichier QUE dans des Server Components, API Routes ou
//  des Server Actions. Ne jamais l'importer dans un "use client".
// ──────────────────────────────────────────────────────────────────────────────
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

export const supabaseAdmin = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  
  { auth: { autoRefreshToken: false, persistSession: false } }
);