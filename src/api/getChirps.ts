import { Request, Response } from "express";
import { getChirp, getChirps } from "../db/queries/getChirps.js";
import { respondWithJSON } from "./json.js";
import * as errors from "../errors.js";


export async function handlerGetChirps(req: Request, res: Response) {
    if (req.params.chirpID) {
        const uuid = req.params.chirpID;
        const chirp = await getChirp(uuid)
        respondWithJSON(res, 200, chirp);
    }

    const chirpList = await getChirps();
    if (!chirpList) {
        throw new errors.NotFoundError("No Chirps found");
    }
    respondWithJSON(res, 200, chirpList);
}

export async function handlerGetChirp(req: Request, res: Response) {
    const chirp = await getChirp(req.params.chirpID)
    if (!chirp) {
        throw new errors.NotFoundError("Chirp not found");
    }
    respondWithJSON(res, 200, chirp);
}