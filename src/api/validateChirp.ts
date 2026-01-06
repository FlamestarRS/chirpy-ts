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

    const cleanedBody = profanityCheck(chirp.body);
    respondWithJSON(res, 200, {
        cleanedBody: cleanedBody,
    });
}

export function profanityCheck(message: string) {
    const wordList = message.split(" ");
    const bannedWords = ["kerfuffle", "sharbert", "fornax"];
    const replacement = "****"
    for (let i = 0; i < wordList.length; i++) {
        if (bannedWords.includes(wordList[i].toLowerCase())) {
            wordList[i] = replacement;
        }
    }
    return wordList.join(" ");
}