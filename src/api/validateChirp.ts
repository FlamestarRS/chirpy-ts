import { Request, Response } from "express";
import { respondWithJSON } from "./json.js";
import { ChildProcess } from "node:child_process";
import * as errors from "../errors.js"

export async function handlerValidateChirp(message: string) {
    if (message.length > 140) {
        throw new errors.BadRequestError("Chirp is too long. Max length is 140");
    }
    const cleanedBody = profanityCheck(message);
    return cleanedBody;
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