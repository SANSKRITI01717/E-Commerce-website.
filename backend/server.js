import express from "express";
import "dotenv/config"
import connectDB from "./database/db.js";
import userRoute from "./routes/userRoute.js"
const app=express()
const PORT=process.env.PORT || 3000
//middleware
app.use(express.json())
//routes
app.use('/api/v1/user',userRoute)

// api https://localhost:8000/api/v1/user/register
app.listen(PORT,()=>{
    connectDB();
    console.log(`app is listing at port ${PORT}`)
})