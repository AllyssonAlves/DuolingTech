import "dotenv/config";
import type { Config } from "drizzle-kit";

export default {
  schema: "./src/db/schema.ts",
  out: "./src/drizzle",
  driver: "pg",
  dbCredentials: {
    // Schema changes use the session pooler (5432) instead of the transaction pooler (6543)
    connectionString: process.env.DATABASE_URL!.replace(":6543/", ":5432/"),
  },
  // Only manage this app's tables; leave any others in the database alone
  tablesFilter: [
    "admin",
    "students",
    "courses",
    "units",
    "lessons",
    "challenges",
    "challenge_options",
    "challenge_progress",
    "user_progress",
    "user_subscription",
  ],
} satisfies Config;
