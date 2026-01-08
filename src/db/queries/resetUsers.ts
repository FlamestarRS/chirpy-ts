import { db } from "../index.js";
import { users } from "../schema.js";

export async function resetUsers() {
  await db.delete(users);
}