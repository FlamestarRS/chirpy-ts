import { Request, Response } from "express";
import { UUID } from "node:crypto";
import { handlerValidateChirp } from "./validateChirp.js";
import { createChirp } from "../db/queries/chirp.js";
import { respondWithJSON } from "./json.js";

export async function handlerCreateChirp(req: Request, res: Response) {
    type Chirp = {
        body: string;
        userId: UUID;
    }

    const chirp: Chirp = req.body;

    const validated = await handlerValidateChirp(chirp.body);
    const newChirp = await createChirp({
        body: chirp.body,
        user_id: chirp.userId,
    });

    respondWithJSON(res, 201, {
        id: newChirp.id,
        createdAt: newChirp.createdAt,
        updatedAt: newChirp.updatedAt,
        body: validated,
        userId: newChirp.user_id,
    })
}