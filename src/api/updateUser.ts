import { Request, Response } from "express";
import { hashPassword } from "./auth.js";
import { updateUserInfo } from "../db/queries/updateUserInfo.js";
import { respondWithJSON } from "./json.js";
import { getUserByEmail } from "../db/queries/getUserByEmail.js";
import { getBearerToken, validateJWT } from "./jwt.js";
import { config } from "../config.js";

export async function handlerUpdateUser(req: Request, res: Response) {
    const auth = getBearerToken(req);
    const verified = validateJWT(auth, config.secret);
    type Params = {
        password: string,
        email: string,
    }

    const params: Params = req.body;

    const hashed = await hashPassword(params.password);
    await updateUserInfo(verified, hashed, params.email);
    const updated = await getUserByEmail(params.email);

    respondWithJSON(res, 200, { email: updated.email });
}