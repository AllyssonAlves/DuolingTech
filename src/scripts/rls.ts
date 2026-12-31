import "dotenv/config";
import postgres from "postgres";

// Supabase exposes the "public" schema through its Data API. The app only uses
// the direct Postgres connection, so enabling RLS without policies keeps these
// tables closed to the public API keys.
const tables = [
  "admin",
  "students",
  "courses",
  "classes",
  "class_courses",
  "student_courses",
  "units",
  "lessons",
  "challenges",
  "challenge_options",
  "challenge_progress",
  "user_progress",
  "user_subscription",
];

const sql = postgres(process.env.DATABASE_URL!, {
  prepare: false,
  ssl: "prefer",
  max: 1,
});

const main = async () => {
  for (const table of tables) {
    await sql`alter table public.${sql(table)} enable row level security`;
  }
  console.log("RLS enabled");
};

main().finally(() => sql.end());
