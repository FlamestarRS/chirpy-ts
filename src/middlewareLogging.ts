import { NextFunction, Request, Response } from "express";

export function middlewareLogging(req: Request, res: Response, next: NextFunction) {
    res.on("finish", () => {
        let code = res.statusCode;
        if (code != 200) {
            console.log(`[NON-OK] ${req.method} ${req.url} - Status: ${code}`);
        }
    });
    next();
}
