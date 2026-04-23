import dotenv from "dotenv"
dotenv.config()
import mongoose from "mongoose" ;
import express from "express"
import cors from "cors"
import { connectDB } from "./config/VibeChat.config.js";
import authRoutes from "./routes/auth.routes.js"
import uploadRoutes from "./routes/upload.routes.js"
import cookieParser from "cookie-parser";
import { Server } from "socket.io";
import { createServer } from "http";
import chatRoutes from "./routes/chat.routes.js"
import messageRoutes from "./routes/message.routes.js"

const app = express()

const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: { origin: "*" } 
});

io.on("connection",(socket)=>{
   
})

app.set("socketio", io);



app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes)
app.use("/api/upload", uploadRoutes)
app.use("/api/chat", chatRoutes)
app.use("/api/message", messageRoutes)
app.get("/",(req,res)=>{
    res.send("Welcome to VibeChat API")
})


const PORT =process.env.PORT || 4000

connectDB()


httpServer.listen(PORT,()=>{
    console.log(`Socket.io  and  server is running on port ${PORT}`);
})