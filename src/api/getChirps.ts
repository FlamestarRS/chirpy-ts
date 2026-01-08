import { Request, Response } from "express";
import { getChirps } from "../db/queries/getChirps.js";
import { respondWithJSON } from "./json.js";


export async function handlerGetChirps(req: Request, res: Response) {
    const chirpList = await getChirps();
    respondWithJSON(res, 200, chirpList);
}