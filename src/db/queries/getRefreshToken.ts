import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { refresh_tokens } from "../schema.js";

export async function getRefreshToken(refresh_token: string) {
    const [result] = await db
        .select()
        .from(refresh_tokens)
        .where(eq(refresh_tokens.token, refresh_token));
    return result;
}