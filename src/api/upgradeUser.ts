import { Request, Response } from "express";
import { respondWithJSON } from "./json.js";
import { upgradeUser } from "../db/queries/upgradeUser.js";
import { getBearerToken } from "./jwt.js";
import { config } from "../config.js";
import { UnauthorizedError } from "../errors.js";

export async function handlerUpgradeUser(req: Request, res: Response) {
    type Params = {
        event: string,
        data: {
            userId: string,
        },
    }

    const params: Params = req.body;
    if (params.event == "user.upgraded") {
        await upgradeUser(params.data.userId);
    }

    const key = getBearerToken(req);
    if (key != config.apiConfig.polkaKey) {
        throw new UnauthorizedError("Invalid api key");
    }

    respondWithJSON(res, 204, {});
}