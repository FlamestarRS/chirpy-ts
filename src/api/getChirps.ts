import { Request, Response } from "express";
import { getChirp, getChirps, getChirpsByAuthorID } from "../db/queries/getChirps.js";
import { respondWithJSON } from "./json.js";
import * as errors from "../errors.js";

export async function handlerGetChirps(req: Request, res: Response) {
    const chirpList = await getChirps();
    if (!chirpList) {
        throw new errors.NotFoundError("No Chirps found");
    }
    let authorId = "";
    let authorIdQuery = req.query.authorId;

    let sort = "";
    let sortQuery = req.query.sort;

    if (typeof authorIdQuery === "string") {
        authorId = authorIdQuery;
    }
    if (typeof sortQuery === "string") {
        sort = sortQuery;
        if (sort == "desc") {
            chirpList.reverse();
        }
    }

    const filteredChirps = chirpList.filter(
        (chirp) => chirp.user_id === authorId || authorId === "",
    );

    respondWithJSON(res, 200, filteredChirps);
}

export async function handlerGetChirp(req: Request, res: Response) {
    const chirp = await getChirp(req.params.chirpID)
    if (!chirp) {
        throw new errors.NotFoundError("Chirp not found");
    }
    respondWithJSON(res, 200, chirp);
}

export async function handlerGetChirpsByAuthorID(req: Request, res: Response) {
    const chirps = await getChirpsByAuthorID(req.params.authorID);
    if (!chirps) {
        throw new errors.NotFoundError("Chirp not found");
    }
    respondWithJSON(res, 200, chirps);
}