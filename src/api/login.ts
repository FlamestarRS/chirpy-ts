import { Request, Response } from "express";
import { checkPasswordHash } from "./auth.js";
import { getUserByEmail } from "../db/queries/getUserByEmail.js";
import * as errors from "../errors.js";
import { respondWithJSON } from "./json.js";
import { makeJWT } from "./jwt.js";
import { config } from "../config.js";
import { makeRefreshToken } from "./makeRefreshToken.js";
import { createRefreshToken } from "../db/queries/createRefreshToken.js";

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

    const expiresIn = 3600;

    const token = makeJWT(exists.id, expiresIn, config.secret);
    const refreshToken = makeRefreshToken();
    createRefreshToken({
        user_id: exists.id,
        token: refreshToken,
        expires_at: new Date(new Date().setDate(new Date().getDate() + 60)),
    })

    respondWithJSON(res, 200, {
        id: exists.id,
        createdAt: exists.createdAt,
        updatedAt: exists.updatedAt,
        email: exists.email,
        isChirpyRed: exists.is_chirpy_red,
        token: token,
        refreshToken: refreshToken,
    });
}