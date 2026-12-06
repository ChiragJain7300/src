import express from "express";
import cors from 'cors'
import swaggerUi from "swagger-ui-express";
import router from "./routes/index.route.js";
import { swaggerSpec } from "./config/swagger.js";
import type { NextFunction, Request, Response } from "express";

export const app = express();

app.use(express.json());

app.use(cors({ origin: "*" }))

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/api-docs.json", (_req: Request, res: Response) => {
    res.json(swaggerSpec);
});

app.use('/api/v1', router);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    const errStatus = (err as { status?: number }).status || 500
    const errMessage = err.message || "Something went wrong"
    return res.status(errStatus).json({
        success: false,
        status: errStatus,
        message: errMessage,
        stack: err.stack,
    })
})