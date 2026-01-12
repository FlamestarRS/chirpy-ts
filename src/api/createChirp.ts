import { Request, Response } from "express";
import { handlerValidateChirp } from "./validateChirp.js";
import { createChirp } from "../db/queries/chirp.js";
import { respondWithJSON } from "./json.js";
import { getBearerToken, validateJWT } from "./jwt.js";
import { UnauthorizedError } from "../errors.js";
import { config } from "../config.js";

export async function handlerCreateChirp(req: Request, res: Response) {
    type Chirp = {
        body: string;
    }

    const chirp: Chirp = req.body;

    const bearerToken = getBearerToken(req);
    if (!bearerToken) {
        throw new UnauthorizedError("Invalid bearer token");
    }
    const validatedUser = validateJWT(bearerToken, config.secret);
    if (!validatedUser) {
        throw new UnauthorizedError("Invalid jwt");
    }

    const validated = await handlerValidateChirp(chirp.body);
    const newChirp = await createChirp({
        body: chirp.body,
        user_id: validatedUser,
    });

    respondWithJSON(res, 201, {
        id: newChirp.id,
        createdAt: newChirp.createdAt,
        updatedAt: newChirp.updatedAt,
        body: validated,
        userId: newChirp.user_id,
    })
}