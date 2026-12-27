import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Open to everyone. Pages and API routes still check who is asking.
const publicPaths = ["/", "/entrar", "/api/webhooks/stripe"];

export default async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    {
      cookieOptions: {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      },
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Also renews the session when it is about to expire
  const { data } = await supabase.auth.getClaims();
  const { pathname } = request.nextUrl;

  if (data?.claims || publicPaths.includes(pathname)) return response;

  const denied = pathname.startsWith("/api/")
    ? NextResponse.json({ message: "Acesso negado" }, { status: 401 })
    : NextResponse.redirect(new URL("/entrar", request.url));

  // Keeps the cookies that were cleared or renewed above
  response.cookies.getAll().forEach((cookie) => denied.cookies.set(cookie));

  return denied;
}

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|.+\\.[\\w]+$).*)",
    "/api/(.*)",
  ],
};
