import express from "express"

import protect from "../middlewares/protect.js";
import { chat } from "../controllers/chat.controller.js";

const chatRouter= express.Router()

chatRouter.post("/",protect,chat);


export default chatRouter