import { Request, Response } from "express";
import { respondWithError, respondWithJSON } from "./json.js";
import { ChildProcess } from "node:child_process";

export function handlerValidateChirp(req: Request, res: Response) {
    type Chirp = {
        body: string;
    };

    const chirp: Chirp = req.body;

    if (chirp.body.length > 140) {
        respondWithError(res, 400, "Chirp is too long");
        return
    }
    respondWithJSON(res, 200, {
        valid: true,
    });
}
