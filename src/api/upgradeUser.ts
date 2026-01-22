import { Request, Response } from "express";
import { respondWithJSON } from "./json.js";
import { upgradeUser } from "../db/queries/upgradeUser.js";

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

    respondWithJSON(res, 204, {});
}