import { createClient } from "@supabase/supabase-js";

// Uses the secret key: only for code that runs on the server
export const getSupabaseConfig = () => {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY must be set");
  }

  return { url, secretKey };
};

export const createAdminClient = () => {
  const { url, secretKey } = getSupabaseConfig();

  return createClient(url, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
};
