import express from "express";
import { handlerReadiness } from "./api/readiness.js";
import { errorHandler, middlewareLogging, middlewareMetricsInc } from "./api/middleware.js"
import { handlerMetrics, handlerReset} from "./api/metrics.js";
import { handlerValidateChirp } from "./api/validateChirp.js";
import { handlerCreateUser } from "./api/createUser.js";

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
app.post("/admin/reset", (req, res, next) => {
  Promise.resolve(handlerReset(req, res)).catch(next);
});
app.post("/api/validate_chirp", (req, res, next) => {
  Promise.resolve(handlerValidateChirp(req, res)).catch(next);
});
app.post("/api/users", (req, res, next) => {
  Promise.resolve(handlerCreateUser(req, res)).catch(next);
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});