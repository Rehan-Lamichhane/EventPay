import express from "express"
import "dotenv/config.js" //importing dotenv to get sensitive data from .env file
import systemRouter from "./routes/system.routes.js"
import eventRouter from "./routes/events.routes.js "
import {loggerMiddleware} from "./middleware/logger.middleware.js"
import { notFoundMiddleware } from "./middleware/404NotFound.middleware.js"


const app = express();

app.use(loggerMiddleware)
//Midlleware takes three parameters, request, response and next.
// Next is a function that will be called to move to the next middleware or route handler.

app.use("/api/v1/system", systemRouter)
app.use("/api/v1/events",eventRouter)

app.use(notFoundMiddleware)

export default app;
