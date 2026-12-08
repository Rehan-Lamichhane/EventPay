import express from "express"
import "dotenv/config.js" //importing dotenv to get sensitive data from .env file
import systemRouter from "./routes/system.routes.js"
import eventRouter from "./routes/events.routes.js "


const app = express();

app.use("/api/v1/system", systemRouter)
app.use("/api/v1/events",eventRouter)

export default app;
