import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Signed out users can access these routes; everything else requires a session
const isPublicRoute = createRouteMatcher(["/", "/api/webhooks/stripe"]);

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|.+\\.[\\w]+$).*)",
    // Always run for API routes and Clerk's own paths
    "/(api|trpc|__clerk)(.*)",
  ],
};
