import { Request, Response } from "express";
import * as errors from "../errors.js"
import { respondWithJSON } from "./json.js";
import { createUser } from "../db/queries/createUser.js";
import { hashPassword } from "./auth.js";

export async function handlerCreateUser(req: Request, res: Response) {
    type User = {
        password: string;
        email: string;
    };

    const user: User = req.body;

    if (!isValidEmail(user.email)) {
        throw new errors.BadRequestError("Malformed email address");
    }

    const hashed = await hashPassword(user.password);

    const createdUser = await createUser({ 
        email: user.email,
        hashed_password: hashed,
    });
    
    if (!createdUser) {
        throw new Error("Could not create user");
    }

    respondWithJSON(res, 201, {
        id: createdUser.id,
        createdAt: createdUser.createdAt,
        updatedAt: createdUser.updatedAt,
        email: createdUser.email,
        isChirpyRed: createdUser.is_chirpy_red,
    });
}

function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;    
    return emailRegex.test(email);
}
