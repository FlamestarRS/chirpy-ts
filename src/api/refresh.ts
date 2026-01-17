import { Request, Response } from "express";
import { getRefreshToken } from "../db/queries/getRefreshToken.js";
import { UnauthorizedError } from "../errors.js";
import { respondWithJSON } from "./json.js";
import { revokeRefreshToken } from "../db/queries/revokeRefreshToken.js";
import { getBearerToken, makeJWT } from "./jwt.js";
import { config } from "../config.js";

export async function handlerRefresh(req: Request, res: Response) {
    const auth = getBearerToken(req);
    const verified = await getRefreshToken(auth);
    if (!verified || verified.revoked_at != null) {
        throw new UnauthorizedError("Invalid refresh token");
    }

    const newToken = makeJWT(verified.user_id, 3600, config.secret);

    respondWithJSON(res, 200, {
        token: newToken,
    })
}

export async function handlerRevoke(req: Request, res: Response) {
    const auth = getBearerToken(req);
    const verified = await getRefreshToken(auth);
    if (!verified) {
        throw new UnauthorizedError("Invalid refresh token");
    }
    await revokeRefreshToken(verified.token);

    respondWithJSON(res, 204, {})
}