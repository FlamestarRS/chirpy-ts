import express from "express";
import { handlerReadiness } from "./readiness.js";
import { middlewareLogging, middlewareMetricsInc } from "./middleware.js"
import { handlerMetrics, handlerReset} from "./metrics.js";

const app = express();
const PORT = 8080;

app.use("/app", middlewareMetricsInc, express.static("./src/app"));
app.use(middlewareLogging);


app.get("/api/healthz", handlerReadiness);
app.get("/api/metrics", handlerMetrics);
app.get("/api/reset", handlerReset);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});