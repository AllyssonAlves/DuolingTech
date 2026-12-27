import { createServerClient } from "@supabase/ssr";
import { cookies, headers } from "next/headers";

import { getSupabaseConfig } from "./supabase-admin";

// The browser never talks to Supabase, so its scripts cannot read the session
export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
} as const;

// Session of the person making the request. Use it for sign-in only, never to
// read tables: the secret key would skip the database access rules.
export const createSessionClient = async () => {
  const { url, secretKey } = getSupabaseConfig();
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const ip = headerStore.get("x-forwarded-for")?.split(",")[0].trim();

  return createServerClient(url, secretKey, {
    cookieOptions,
    global: { headers: ip ? { "Sb-Forwarded-For": ip } : {} },
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (cookiesToSet) => {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Pages cannot write cookies; the middleware already renewed them
        }
      },
    },
  });
};
