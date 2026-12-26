import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import cartRouter from "./routes/cartRoute.js"
import 'dotenv/config'


// app config
const app =express()
const port = process.env.PORT || 4000


// middleare
app.use(express.json())
app.use(cors({ origin: ["https://yum-hub-full-project-blue.vercel.app", "https://yum-hub-full-project.vercel.app", "http://localhost:5173", "http://localhost:5174"] }))
//db conection
connectDB();

//api endpoint
app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)

app.get("/",(req,res)=>{
    res.send("API Working")
})
app.listen(port,()=>{ 
    console.log(`Server Started on http://localhost:${port}`)
})
