import express from "express";
import {Getconversation, Createconversation} from "../controllers/chat.controllers.js"
import { verifyJWT } from "../Middleware/auth.Middleware.js";


const router = express.Router()

router.route("/").get(verifyJWT,Getconversation)
router.route("/").post(verifyJWT,Createconversation)

export default router;
