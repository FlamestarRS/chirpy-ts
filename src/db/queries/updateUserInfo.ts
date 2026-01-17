import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { users } from "../schema.js";

export async function updateUserInfo(userID: string, password: string, email: string) {
  await db.update(users)
    .set({ 
        hashed_password: password,
        email: email,
    })
    .where(eq(users.id, userID))
}
    