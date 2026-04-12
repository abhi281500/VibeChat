import dotenv from "dotenv"
dotenv.config()
import mongoose from "mongoose" ;
import express from "express"
import cors from "cors"
import { connectDB } from "./config/VibeChat.config";

const app = express()

app.use(cors());
app.use(express.json())

const PORT =process.env.PORT || 5000

connectDB()


app.listen(PORT ,()=>{
    console.log(`server is listenning at http://localhost:${PORT}`);
    
})