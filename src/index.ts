import express from "express";
import { handlerReadiness } from "./api/readiness.js";
import { errorHandler, middlewareLogging, middlewareMetricsInc } from "./api/middleware.js"
import { handlerMetrics, handlerReset} from "./api/metrics.js";
import { handlerCreateChirp } from "./api/createChirp.js";
import { handlerCreateUser } from "./api/createUser.js";
import { handlerGetChirp, handlerGetChirps, handlerGetChirpsByAuthorID } from "./api/getChirps.js";
import { handlerLogin } from "./api/login.js";
import { handlerRefresh, handlerRevoke } from "./api/refresh.js";
import { handlerUpdateUser } from "./api/updateUser.js";
import { handlerDeleteChirp } from "./api/deleteChirp.js";
import { handlerUpgradeUser } from "./api/upgradeUser.js";

const app = express();
const PORT = 8080;

app.use("/app", middlewareMetricsInc, express.static("./src/app"));
app.use(middlewareLogging);
app.use(express.json());

app.get("/api/healthz",  (req, res, next) => {
  Promise.resolve(handlerReadiness(req, res)).catch(next);
});
app.get("/admin/metrics", (req, res, next) => {
  Promise.resolve(handlerMetrics(req, res)).catch(next);
});
app.get("/api/chirps", (req, res, next) => {
  Promise.resolve(handlerGetChirps(req, res)).catch(next);
});
app.get("/api/chirps/:chirpID", (req, res, next) => {
  Promise.resolve(handlerGetChirp(req, res)).catch(next);
});

app.post("/admin/reset", (req, res, next) => {
  Promise.resolve(handlerReset(req, res)).catch(next);
});
app.post("/api/users", (req, res, next) => {
  Promise.resolve(handlerCreateUser(req, res)).catch(next);
});
app.post("/api/chirps", (req, res, next) => {
  Promise.resolve(handlerCreateChirp(req, res)).catch(next);
});
app.post("/api/login", (req, res, next) => {
  Promise.resolve(handlerLogin(req, res)).catch(next);
});
app.post("/api/refresh", (req, res, next) => {
  Promise.resolve(handlerRefresh(req, res)).catch(next);
});
app.post("/api/revoke", (req, res, next) => {
  Promise.resolve(handlerRevoke(req, res)).catch(next);
});
app.post("/api/polka/webhooks", (req, res, next) => {
  Promise.resolve(handlerUpgradeUser(req, res)).catch(next);
});

app.put("/api/users", (req, res, next) => {
  Promise.resolve(handlerUpdateUser(req, res)).catch(next);
});

app.delete("/api/chirps/:chirpID", (req, res, next) => {
  Promise.resolve(handlerDeleteChirp(req, res)).catch(next);
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});