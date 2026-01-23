import { db } from "../index.js";
import { chirps } from "../schema.js";
import { asc, eq } from "drizzle-orm";

export async function getChirps() {
    const result = await db
        .select()
        .from(chirps)
        .orderBy(asc(chirps.createdAt));
    return result;
}

export async function getChirp(id: string) {
    const [result] = await db
        .select()
        .from(chirps)
        .where(eq(chirps.id, id));
    return result;
}

export async function getChirpsByAuthorID(id: string) {
    const result = await db
        .select()
        .from(chirps)
        .where(eq(chirps.user_id, id))
        .orderBy(asc(chirps.createdAt));
    return result;
}