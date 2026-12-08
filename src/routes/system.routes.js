import express from "express"
import {getStatus, getAbout}  from "../controller/system.controller.js"

const router = express.Router();

router.get("/status",getStatus)

router.get("/about",getAbout)

export default router;
