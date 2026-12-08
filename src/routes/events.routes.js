import express from "express"
import {getEvents, getEventById}  from "../controller/events.controller.js"

const router = express.Router();

router.get("/events",getEvents)

router.get("/events/:id",getEventById)

export default router;

