import * as argon2 from "argon2";

export async function hashPassword(password: string): Promise<string> {
    try {
        const hashed = await argon2.hash(password);
        return hashed;
    } catch (err) {
        console.log("Error hashing password", err);
        throw new Error("Could not hash password");
    }
}

export async function checkPasswordHash(password: string, hash: string): Promise<boolean> {
    try {
        const verified = await argon2.verify(hash, password);
        return verified;
    } catch (err) {
        console.log("Error verifying password", err);
        throw new Error("Could not verify password");
    }
}
