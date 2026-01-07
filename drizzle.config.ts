import { defineConfig } from "drizzle-kit";
import { connectionString } from "./credentials.ts";

export default defineConfig({
  schema: "src/db/schema.ts",
  out: "src/db",
  dialect: "postgresql",
  dbCredentials: {
    url: connectionString,
  },
});