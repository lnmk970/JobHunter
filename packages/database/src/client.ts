import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

export function createDatabaseClient(databaseUrl: string) {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required for database operations");
  }

  return drizzle(postgres(databaseUrl, { prepare: false }));
}
