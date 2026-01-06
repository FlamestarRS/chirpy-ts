import { NextFunction, Request, Response } from "express";
import { config } from "./config.js";

export function handlerMetrics(_: Request, res: Response) {
    res.send(`Hits: ${config.fileServerHits}`);
}

export function handlerReset(_: Request, res: Response) {
    config.fileServerHits = 0;
    res.send("OK");
}