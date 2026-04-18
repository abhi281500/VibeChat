import dotenv from "dotenv"
dotenv.config()
import mongoose from "mongoose" ;
import express from "express"
import cors from "cors"
import { connectDB } from "./config/VibeChat.config.js";
import authRoutes from "./routes/auth.routes.js"
import uploadRoutes from "./routes/upload.routes.js"
import cookieParser from "cookie-parser";

const app = express()

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes)
app.use("/api/upload", uploadRoutes)

app.get("/",(req,res)=>{
    res.send("Welcome to VibeChat API")
})


const PORT =process.env.PORT || 4000

connectDB()


app.listen(PORT ,()=>{
    console.log(`server is listenning at http://localhost:${PORT}`);
    
})