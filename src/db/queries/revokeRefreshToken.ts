import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { refresh_tokens } from "../schema.js";

export async function revokeRefreshToken(refresh_token: string) {
  await db.update(refresh_tokens)
    .set({ revoked_at: new Date()})
    .where(eq(refresh_tokens.token, refresh_token));
}
    