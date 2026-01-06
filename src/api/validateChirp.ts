import { Request, Response } from "express";
import { respondWithError, respondWithJSON } from "./json.js";
import { ChildProcess } from "node:child_process";

export function handlerValidateChirp(req: Request, res: Response) {
    type Chirp = {
        body: string;
    };

    let body = "";

    req.on("data", (chunk) => {
        body += chunk;
    });

    let chirp: Chirp;
    req.on("end", () => {
        try {
            chirp = JSON.parse(body);
        } catch (error) {
            respondWithError(res, 400, "Something went wrong");
            return;
        }
        if (chirp.body.length > 140) {
            respondWithError(res, 400, "Chirp is too long");
            return
        }
        respondWithJSON(res, 200, {
            valid: true,
        });
    });
}
