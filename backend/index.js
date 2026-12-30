import "dotenv/config";   
import express from "express";
import connectDB from "./config/db.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import agentRouter from "./routes/agent.routes.js";
import chatRouter from "./routes/chat.routes.js";


const app = express();

const PORT = process.env.PORT || 8000;

app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(cookieParser())

app.use("/api/auth",authRouter)
app.use("/api/agent",agentRouter)
app.use("/api/chat",chatRouter)

// app.get('/',(req,res)=>{
//     res.json({hi:"i am abhi"})
// })

app.listen(PORT,()=>{
    connectDB()
    console.log(`Server is running on port http://localhost:${PORT}`)
})
