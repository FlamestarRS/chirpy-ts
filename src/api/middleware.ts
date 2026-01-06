import { NextFunction, Request, Response } from "express";
import { config } from "../config.js";
import { respondWithError } from "./json.js";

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
    config.fileServerHits += 1;
    next();
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.log(err);
  respondWithError(res, 500, "Something went wrong on our end");
}
