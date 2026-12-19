import express from "express";
import { login, logout, me } from "../controllers/auth.controller.js";
import protect from "../middlewares/protect.js";

const authRouter = express.Router()

authRouter.post("/login",login)
authRouter.post("/logout",logout)
authRouter.post("/me",protect,me)

export default authRouter;