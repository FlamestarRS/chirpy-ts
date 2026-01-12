import { Request, Response } from "express";
import { checkPasswordHash } from "../auth.js";
import { getUserByEmail } from "../db/queries/getUserByEmail.js";
import * as errors from "../errors.js";
import { respondWithJSON } from "./json.js";

export async function handlerLogin(req: Request, res: Response) {
    type User = {
        password: string;
        email: string;
    };

    const user: User = req.body;

    const exists = await getUserByEmail(user.email);
    if (!exists) {
        throw new errors.UnauthorizedError("Incorrect email or password");
    }

    const verified = await checkPasswordHash(user.password, exists.hashed_password);
    if (!verified) {
        throw new errors.UnauthorizedError("Incorrect email or password");
    }

    respondWithJSON(res, 200, {
        id: exists.id,
        createdAt: exists.createdAt,
        updatedAt: exists.updatedAt,
        email: exists.email,
    });
}