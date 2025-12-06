import express from "express"
import { connectDB } from "./db/db"
import productRouter from "./routes/productRoutes"
 const app = express()
 app.use(express.json())
 connectDB()
 const PORT = 3000
 app.use("/products", productRouter);

 app.get("/",(req, res)=>{
    res.send("Connected with Mongodb")
 })
 app.listen(PORT,()=>{
    console.log(`Server running: http://localhost:${PORT}`);
    
 })