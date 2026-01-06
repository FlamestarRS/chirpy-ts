import express from "express";
import { handlerReadiness } from "./readiness.js";
import { middlewareLogging, middlewareMetricsInc } from "./middleware.js"
import { handlerMetrics, handlerReset} from "./metrics.js";

const app = express();
const PORT = 8080;

app.use("/app", middlewareMetricsInc, express.static("./src/app"));
app.use(middlewareLogging);


app.get("/healthz", handlerReadiness);
app.get("/metrics", handlerMetrics);
app.get("/reset", handlerReset);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});