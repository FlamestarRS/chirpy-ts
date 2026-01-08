import { NextFunction, Request, Response } from "express";
import { config } from "../config.js";
import { respondWithError } from "./json.js";
import * as errors from "../errors.js";

export function middlewareLogging(req: Request, res: Response, next: NextFunction) {
    res.on("finish", () => {
        let code = res.statusCode;
        if (code != 200) {
            console.log(`[NON-OK] ${req.method} ${req.url} - Status: ${code}`);
        }
    });
    next();
}

export function middlewareMetricsInc(req: Request, res: Response, next: NextFunction) {
    config.apiConfig.fileServerHits += 1;
    next();
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
    if (err instanceof errors.BadRequestError) { 
        respondWithError(res, 400, err.message);
    } else if (err instanceof errors.UnauthorizedError) {
        respondWithError(res, 401, err.message);
    } else if (err instanceof errors.ForbiddenError) {
        respondWithError(res, 403, err.message);
    } else if (err instanceof errors.NotFoundError) {
        respondWithError(res, 404, err.message);
    } else {
        respondWithError(res, 500, "Something went wrong on our end");
    }
}
