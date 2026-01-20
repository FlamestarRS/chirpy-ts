import { Request, Response } from "express";
import { getBearerToken, validateJWT } from "./jwt.js";
import { deleteChirp } from "../db/queries/deleteChirp.js";
import { getChirp } from "../db/queries/getChirps.js";
import { respondWithJSON } from "./json.js";
import { ForbiddenError, NotFoundError, UnauthorizedError } from "../errors.js";
import { config } from "../config.js";

export async function handlerDeleteChirp(req: Request, res: Response) {
    const auth = getBearerToken(req);
    const verified = await validateJWT(auth, config.secret);
    if (!verified) {
        throw new UnauthorizedError("Invalid refresh token");
    }
    const chirp = await getChirp(req.params.chirpID);
    if (!chirp) {
        throw new NotFoundError("Chirp does not exist");
    }
    if (chirp.user_id != verified) {
        throw new ForbiddenError("Chirps can only be deleted by their author");
    }
    await deleteChirp(req.params.chirpID);
    respondWithJSON(res, 204, {});
}