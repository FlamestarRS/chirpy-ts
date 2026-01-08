import { Request, Response } from "express";
import * as errors from "../errors.js"
import { respondWithJSON } from "./json.js";
import { createUser } from "../db/queries/users.js";

export async function handlerCreateUser(req: Request, res: Response) {
    type User = {
        email: string;
    };

    const user: User = req.body;

    if (!isValidEmail(user.email)) {
        throw new errors.BadRequestError("Malformed email address");
    }

    const createdUser = await createUser({ email: user.email });
    respondWithJSON(res, 201, {
        id: createdUser.id,
        createdAt: createdUser.createdAt,
        updatedAt: createdUser.updatedAt,
        email: createdUser.email,
    });
}

function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;    
    return emailRegex.test(email);
}
