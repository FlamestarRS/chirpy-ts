import { Request, Response } from "express";
import { config } from "../config.js";
import * as errors from "../errors.js"
import { resetUsers } from "../db/queries/resetUsers.js";

export function handlerMetrics(_: Request, res: Response) {
    res.set("Content-Type", "text/html; charset=utf-8")
    res.send(`<html>
  <body>
    <h1>Welcome, Chirpy Admin</h1>
    <p>Chirpy has been visited ${config.apiConfig.fileServerHits} times!</p>
  </body>
</html>`);
}

export async function handlerReset(_: Request, res: Response) {
  if (config.apiConfig.platform != "dev") {
    throw new errors.ForbiddenError("Forbidden");
  }
  config.apiConfig.fileServerHits = 0;
  await resetUsers();
  res.write("OK");
  res.end();
}